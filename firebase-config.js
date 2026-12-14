/* =============================================================================
   Pulse — configuration Firebase
   -----------------------------------------------------------------------------
   Console Firebase → ⚙️ Paramètres du projet → Général → Tes apps → pulse-web.

   Ces valeurs sont PUBLIQUES : elles partent dans le navigateur de chaque
   visiteur. Ce qui protège les données, ce sont les règles Firestore
   (db/firebase/firestore.rules) et la restriction de la clé API
   (Google Cloud → Credentials → HTTP referrers).

   `databaseURL` n'est pas reprise ici : Pulse n'utilise QUE Firestore.
   ============================================================================= */

export const firebaseConfig = {
  apiKey: "AIzaSyAX8LKns-KPoJkibZglitXS_-PWYpwDG6E",
  authDomain: "acx-pulse.firebaseapp.com",
  projectId: "acx-pulse",
  storageBucket: "acx-pulse.firebasestorage.app",
  messagingSenderId: "159811625333",
  appId: "1:159811625333:web:b39b9381ad214b952b733c"
};

/* L'app bascule en mode local si la config n'est pas remplie : rien ne casse. */
export const estConfigure = !firebaseConfig.apiKey.includes('…') && firebaseConfig.apiKey.length > 20;

/* URL de retour du lien magique — doit figurer dans :
   Authentication → Settings → Authorized domains  */
export const URL_RETOUR = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ? location.origin + '/'
  : 'https://pulse.acx.ma/';
