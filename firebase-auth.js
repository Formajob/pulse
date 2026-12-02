/* =============================================================================
   Pulse — authentification par lien magique (Firebase Auth)
   -----------------------------------------------------------------------------
   Import uniquement en module ES :
     <script type="module" src="firebase-auth.js"></script>

   ⚠️ Version du SDK : reprends celle affichée par la console Firebase
      (« Ajouter Firebase à ton app »). Ici 11.6.0.
   ============================================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth, setPersistence, browserLocalPersistence,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink,
  onAuthStateChanged, signOut
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
import { firebaseConfig, estConfigure, URL_RETOUR } from './firebase-config.js';

const CLE_EMAIL = 'pulse.email';

let app = null, auth = null, db = null;

/** Initialise Firebase une seule fois. Renvoie null si la config n'est pas remplie. */
export function initFirebase() {
  if (!estConfigure) return null;
  if (app) return { app, auth, db };
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  auth.languageCode = 'fr';                 // emails en français
  setPersistence(auth, browserLocalPersistence).catch(() => {});
  db = getFirestore(app);
  return { app, auth, db };
}

/** 1) Envoie le lien magique. Renvoie true si l'email est parti. */
export async function envoyerLien(email, prenom) {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré (firebase-config.js)');
  const propre = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(propre)) throw new Error('invalid-email');

  await sendSignInLinkToEmail(f.auth, propre, {
    url: URL_RETOUR + '?mode=signin',
    handleCodeInApp: true
  });

  localStorage.setItem(CLE_EMAIL, propre);
  if (prenom) localStorage.setItem('pulse.prenom', prenom);
  return true;
}

/**
 * 2) À appeler au démarrage : si l'URL contient un oobCode, termine la connexion.
 *    Renvoie l'utilisateur connecté, ou null.
 */
export async function finaliserConnexion() {
  const f = initFirebase();
  if (!f) return null;
  if (!isSignInWithEmailLink(f.auth, location.href)) return f.auth.currentUser;

  let email = localStorage.getItem(CLE_EMAIL);
  if (!email) {
    // Lien ouvert sur un autre appareil / navigateur : Firebase exige l'email.
    email = window.prompt('Confirme l’adresse email utilisée pour recevoir le lien :') || '';
    if (!email) return null;
  }

  try {
    const res = await signInWithEmailLink(f.auth, email.trim().toLowerCase(), location.href);
    localStorage.removeItem(CLE_EMAIL);
    await creerProfilSiBesoin(res.user);
    // Nettoie l'URL (retire ?apiKey=…&oobCode=…)
    window.history.replaceState({}, document.title, location.pathname);
    return res.user;
  } catch (e) {
    console.error('[Pulse] lien magique :', e.code || e.message);
    throw e;
  }
}

/** Crée le document users/{uid} au premier passage (les règles autorisent ce create). */
export async function creerProfilSiBesoin(user) {
  const f = initFirebase();
  if (!f || !user) return;
  const ref = doc(f.db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return;
  await setDoc(ref, {
    prenom: localStorage.getItem('pulse.prenom') || '',
    nom: '',
    telephone: '',
    email: user.email || '',
    ville: 'Casablanca',
    timezone: 'Africa/Casablanca',
    createdAt: serverTimestamp()
  });
}

/** 3) Observer l'état de connexion. */
export function surConnexion(cb) {
  const f = initFirebase();
  if (!f) { cb(null); return () => {}; }
  return onAuthStateChanged(f.auth, cb);
}

/** 4) Se déconnecter. */
export async function deconnexion() {
  const f = initFirebase();
  if (f) await signOut(f.auth);
  localStorage.removeItem(CLE_EMAIL);
}

/** Raccourci pratique pour le reste de l'app. */
export function utilisateurCourant() {
  const f = initFirebase();
  return f ? f.auth.currentUser : null;
}

export function firestore() {
  const f = initFirebase();
  return f ? f.db : null;
}
