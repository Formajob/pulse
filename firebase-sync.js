/* =============================================================================
   Pulse — synchronisation Firestore
   -----------------------------------------------------------------------------
   Le prototype garde tout son etat dans localStorage (mode hors ligne).
   Ici on le recopie dans Firestore des qu'un compte est connecte :

     users/{uid}                        profil (prenom, nom, ville, email…)
     users/{uid}/settings/main          reglages (rappels, rapports)
     users/{uid}/dayConfig/main         configuration de la journee
     users/{uid}/days/{YYYY-MM-DD}      blocs + taches cochees du jour
     users/{uid}/goals/{cle}            objectifs

   Les regles de securite declarent ces collections SOUS /users/{uid} :
   ecrire a la racine donnerait « permission-denied ».

   Ecriture differee (1,2 s) et differentielle : seuls les documents qui ont
   change sont envoyes. Toute erreur reseau laisse l'app fonctionner en local.
   ============================================================================= */

import {
  getFirestore, doc, getDoc, setDoc, collection, getDocs, writeBatch
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
import { firestore, estConfigure } from './firebase-auth.js';

let dernier = null;          // { at:number, ok:boolean, err:string|null }
let timer = null;
let enCours = false;
const empreintes = {};       // memo des derniers contenus envoyes

function emettre(ok, err) {
  dernier = { at: Date.now(), ok, err: err || null };
  try { window.dispatchEvent(new CustomEvent('pulse:sync', { detail: dernier })); } catch (e) {}
}

export function statut() { return dernier; }

export function cleJour(d) {
  const x = d || new Date();
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}

/* --------------------------------- LECTURE -------------------------------- */

export async function charger(uid) {
  const db = firestore();
  if (!db) return null;
  try {
    const [p, s, c, j, g] = await Promise.all([
      getDoc(doc(db, 'users', uid)),
      getDoc(doc(db, 'users', uid, 'settings', 'main')),
      getDoc(doc(db, 'users', uid, 'dayConfig', 'main')),
      getDoc(doc(db, 'users', uid, 'days', cleJour())),
      getDocs(collection(db, 'users', uid, 'goals'))
    ]);
    const goals = [];
    g.forEach(function (d) { goals.push(Object.assign({ key: d.id }, d.data())); });
    return {
      profile: p.exists() ? p.data() : null,
      settings: s.exists() ? s.data() : null,
      config: c.exists() ? c.data() : null,
      day: j.exists() ? j.data() : null,
      goals: goals.length ? goals : null,
      vide: !(c.exists() || j.exists())
    };
  } catch (e) {
    emettre(false, e.code || e.message);
    return null;
  }
}

/* -------------------------------- ECRITURE -------------------------------- */

/** Copie l'etat vers Firestore. `paquet` = { profile, settings, config, day, goals }. */
export function synchroniser(uid, paquet) {
  if (!estConfigure || !uid || !paquet) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(function () { envoyer(uid, paquet); }, 1200);
}

export async function synchroniserMaintenant(uid, paquet) {
  if (timer) { clearTimeout(timer); timer = null; }
  return envoyer(uid, paquet);
}

async function envoyer(uid, paquet) {
  const db = firestore();
  if (!db || enCours) return;
  enCours = true;
  try {
    const jour = cleJour();
    const docs = [];
    if (paquet.profile) docs.push(['users/' + uid, paquet.profile]);
    if (paquet.settings) docs.push(['users/' + uid + '/settings/main', paquet.settings]);
    if (paquet.config) docs.push(['users/' + uid + '/dayConfig/main', paquet.config]);
    if (paquet.day) docs.push(['users/' + uid + '/days/' + jour, paquet.day]);
    (paquet.goals || []).forEach(function (g) {
      const cle = g.key || g.id;
      if (cle) docs.push(['users/' + uid + '/goals/' + cle, g]);
    });

    const lot = writeBatch(db);
    let n = 0;
    docs.forEach(function (d) {
      const txt = JSON.stringify(d[1]);
      if (empreintes[d[0]] === txt) return;      // inchange : on n'envoie pas
      empreintes[d[0]] = txt;
      const seg = d[0].split('/');
      lot.set(doc(db, seg[0], seg.slice(1).join('/')), d[1], { merge: true });
      n++;
    });
    if (n) await lot.commit();
    emettre(true, null);
  } catch (e) {
    emettre(false, e.code || e.message);
  } finally {
    enCours = false;
  }
}

/** Force le renvoi complet (apres connexion, changement d'appareil). */
export function oublierEmpreintes() { Object.keys(empreintes).forEach(function (k) { delete empreintes[k]; }); }
