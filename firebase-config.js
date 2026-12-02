/* =============================================================================
   Pulse — configuration Firebase
   -----------------------------------------------------------------------------
   Console Firebase → ⚙️ Paramètres du projet → Général → Tes apps → pulse-web
   → Configuration du SDK, puis colle l'objet ci-dessous à la place des « … ».

   Ces valeurs sont PUBLIQUES (elles partent dans le navigateur). Ce qui protège
   les données : les règles Firestore (db/firebase/firestore.rules) et les
   domaines autorisés de la clé API (Google Cloud → Credentials → HTTP referrers).
   ============================================================================= */

export const firebaseConfig = {
  apiKey: "…",
  authDomain: "acx-pulse.firebaseapp.com",
  projectId: "acx-pulse",
  storageBucket: "acx-pulse.firebasestorage.app",
  messagingSenderId: "…",
  appId: "…"
};

/* Tant que la config n'est pas remplie, l'app continue de fonctionner en local
   (localStorage) : rien ne casse, le prototype reste démontrable hors ligne. */
export const estConfigure = !firebaseConfig.apiKey.includes('…') && firebaseConfig.apiKey.length > 20;

/* URL de retour du lien magique — doit figurer dans :
   Authentication → Settings → Authorized domains  */
export const URL_RETOUR = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ? location.origin + '/'
  : 'https://pulse.acx.ma/';
