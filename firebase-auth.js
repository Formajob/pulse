/* =============================================================================
   Pulse — authentification Firebase
   -----------------------------------------------------------------------------
   Deux parcours, same account system:
     • email + mot de passe  (fonctionne sur le plan gratuit, sans carte)
     • lien magique          (5 envois/jour sur Spark, 25 000 sur Blaze)

   Chargé en module par firebase-boot.js, qui expose window.PulseCloud.
   ============================================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth, setPersistence, browserLocalPersistence,
  sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendPasswordResetEmail, updateProfile,
  onAuthStateChanged, signOut,
  GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
import { firebaseConfig, estConfigure, URL_RETOUR } from './firebase-config.js';

export { estConfigure };

const CLE_EMAIL = 'pulse.email';
let app = null, auth = null, db = null;

/** Initialise Firebase une seule fois. null si la config n'est pas remplie. */
export function initFirebase() {
  if (!estConfigure) return null;
  if (app) return { app, auth, db };
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  auth.languageCode = 'fr';
  setPersistence(auth, browserLocalPersistence).catch(() => {});
  db = getFirestore(app);
  return { app, auth, db };
}

/* ---------- messages d'erreur en francais ---------- */
const MSG = {
  'auth/invalid-email': 'Cette adresse email n’est pas valide.',
  'auth/missing-password': 'Entre un mot de passe.',
  'auth/weak-password': 'Mot de passe trop court : 6 caractères minimum.',
  'auth/email-already-in-use': 'Ce compte existe déjà — utilise « J’ai déjà un compte ».',
  'auth/invalid-credential': 'Email ou mot de passe incorrect.',
  'auth/wrong-password': 'Mot de passe incorrect.',
  'auth/user-not-found': 'Aucun compte avec cet email.',
  'auth/too-many-requests': 'Trop de tentatives. Réessaie dans quelques minutes.',
  'auth/network-request-failed': 'Pas de réseau. Réessaie quand la connexion revient.',
  'auth/unauthorized-continue-uri': 'Domaine non autorisé dans Firebase (Authorized domains).',
  'auth/invalid-action-code': 'Ce lien a déjà servi ou a expiré (1 h).',
  'auth/operation-not-allowed': 'Active « Email/Password » dans la console Firebase.',
  'auth/popup-blocked': 'La fenêtre Google a été bloquée. Autorise les pop-ups, ou réessaie : la connexion passera par une redirection.',
  'auth/popup-closed-by-user': 'Fenêtre Google fermée avant la fin de la connexion.',
  'auth/cancelled-popup-request': 'Connexion Google annulée.',
  'auth/account-exists-with-different-credential': 'Cet email est déjà utilisé avec un mot de passe. Connecte-toi par email + mot de passe.'
};
export function messageErreur(e) {
  const code = (e && (e.code || e.message)) || '';
  return MSG[code] || 'Erreur : ' + (e && e.message ? e.message : code);
}

/* ============================ COMPTE GOOGLE =============================== */

/** Connexion avec le compte Google de l'appareil. Popup, puis redirection en secours. */
export async function connexionGoogle() {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    const res = await signInWithPopup(f.auth, provider);
    return res.user;
  } catch (e) {
    const code = (e && e.code) || '';
    /* popup bloquée / navigateur mobile : on passe par une redirection */
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/popup-closed-by-user' || /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
      await signInWithRedirect(f.auth, provider);
      return null;
    }
    throw e;
  }
}

/** Au démarrage : termine une éventuelle connexion Google par redirection. */
export async function resultatRedirection() {
  const f = initFirebase();
  if (!f) return null;
  try {
    const r = await getRedirectResult(f.auth);
    return r && r.user ? r.user : null;
  } catch (e) {
    return null;
  }
}

/* ============================ EMAIL + MOT DE PASSE ======================== */

export async function creerCompte(email, mdp, prenom) {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré');
  const mail = String(email || '').trim().toLowerCase();
  const res = await createUserWithEmailAndPassword(f.auth, mail, mdp);
  if (prenom) await updateProfile(res.user, { displayName: prenom }).catch(() => {});
  await creerProfil(res.user, prenom);
  return res.user;
}

export async function connexion(email, mdp) {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré');
  const res = await signInWithEmailAndPassword(f.auth, String(email || '').trim().toLowerCase(), mdp);
  await creerProfil(res.user);
  return res.user;
}

export async function motDePasseOublie(email) {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré');
  await sendPasswordResetEmail(f.auth, String(email || '').trim().toLowerCase());
  return true;
}

/* ================================ LIEN MAGIQUE ============================ */

export async function envoyerLien(email, prenom) {
  const f = initFirebase();
  if (!f) throw new Error('Firebase non configuré');
  const propre = String(email || '').trim().toLowerCase();
  await sendSignInLinkToEmail(f.auth, propre, {
    url: URL_RETOUR + '?mode=signin',
    handleCodeInApp: true
  });
  localStorage.setItem(CLE_EMAIL, propre);
  if (prenom) localStorage.setItem('pulse.prenom', prenom);
  return true;
}

/** À appeler au démarrage : termine la connexion si l'URL contient un oobCode. */
export async function finaliserConnexion() {
  const f = initFirebase();
  if (!f) return null;
  if (!isSignInWithEmailLink(f.auth, location.href)) return f.auth.currentUser;

  let email = localStorage.getItem(CLE_EMAIL);
  if (!email) {
    email = window.prompt('Confirme l’adresse email utilisée pour recevoir le lien :') || '';
    if (!email) return null;
  }
  const res = await signInWithEmailLink(f.auth, email.trim().toLowerCase(), location.href);
  localStorage.removeItem(CLE_EMAIL);
  await creerProfil(res.user);
  window.history.replaceState({}, document.title, location.pathname);
  return res.user;
}

/* ================================= PROFIL ================================= */

export async function creerProfil(user, prenom) {
  const f = initFirebase();
  if (!f || !user) return;
  const ref = doc(f.db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data();
  const data = {
    prenom: prenom || localStorage.getItem('pulse.prenom') || '',
    nom: '', telephone: '', email: user.email || '',
    ville: 'Casablanca', timezone: 'Africa/Casablanca',
    createdAt: serverTimestamp()
  };
  await setDoc(ref, data);
  return data;
}

export async function profil(uid) {
  const f = initFirebase();
  if (!f) return null;
  const snap = await getDoc(doc(f.db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

/* ============================ SESSION & SORTIE ============================ */

export function surConnexion(cb) {
  const f = initFirebase();
  if (!f) { cb(null); return () => {}; }
  return onAuthStateChanged(f.auth, cb);
}

export async function deconnexion() {
  const f = initFirebase();
  if (f) await signOut(f.auth);
  localStorage.removeItem(CLE_EMAIL);
}

export function utilisateurCourant() {
  const f = initFirebase();
  return f ? f.auth.currentUser : null;
}

export function firestore() {
  const f = initFirebase();
  return f ? f.db : null;
}
