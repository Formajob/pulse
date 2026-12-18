/* =============================================================================
   Pulse — pont entre le prototype (app.js, script classique) et Firebase (ESM)
   -----------------------------------------------------------------------------
   app.js ne peut pas importer de modules : ce fichier charge Firebase, expose
   window.PulseCloud, puis previent l'app avec l'evenement « pulse:cloud-pret ».

   Le SDK Firebase (≈100 Ko) n'est telecharge QUE si firebase-config.js est
   rempli : en mode local, l'app demarre sans reseau supplementaire.
   ============================================================================= */

(async function () {
  let cfg;
  try { cfg = await import('./firebase-config.js'); }
  catch (e) { cfg = { estConfigure: false }; }

  if (!cfg.estConfigure) {
    window.PulseCloud = { pret: true, estConfigure: false };
    window.dispatchEvent(new CustomEvent('pulse:cloud-pret'));
    console.info('[Pulse] mode local — firebase-config.js non rempli');
    return;
  }

  try {
    const auth = await import('./firebase-auth.js');
    const sync = await import('./firebase-sync.js');

    window.PulseCloud = {
      pret: true,
      estConfigure: true,
      /* compte */
      creerCompte: auth.creerCompte,
      connexion: auth.connexion,
      motDePasseOublie: auth.motDePasseOublié,
      envoyerLien: auth.envoyerLien,
      connexionGoogle: auth.connexionGoogle,
      resultatRedirection: auth.resultatRedirection,
      deconnexion: auth.deconnexion,
      surConnexion: auth.surConnexion,
      utilisateurCourant: auth.utilisateurCourant,
      messageErreur: auth.messageErreur,
      /* synchronisation */
      charger: sync.charger,
      synchroniser: sync.synchroniser,
      synchroniserMaintenant: sync.synchroniserMaintenant,
      oublierEmpreintes: sync.oublierEmpreintes,
      statut: sync.statut,
      cleJour: sync.cleJour
    };

    /* Retour d'un lien magique : on termine la connexion, puis on previent l'app. */
    try { await auth.finaliserConnexion(); }
    catch (e) { console.warn('[Pulse] lien magique :', e && (e.code || e.message)); }

    window.dispatchEvent(new CustomEvent('pulse:cloud-pret'));
  } catch (e) {
    console.warn('[Pulse] Firebase indisponible, mode local :', e && (e.message || e));
    window.PulseCloud = { pret: true, estConfigure: false, erreur: String(e) };
    window.dispatchEvent(new CustomEvent('pulse:cloud-pret'));
  }
})();
