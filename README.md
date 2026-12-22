# Pulse — `pulse.acx.ma`

> **Ta journée. Ton niveau.**
> Un produit **ACX** — prototype cliquable + schéma de données prêts à déployer.

Pulse transforme une journée en trajectoire : il place les tâches dans les vraies disponibilités du membre
(sommeil, travail/shift, prières, repas, sport), y greffe les ressources qui font monter une compétence,
et mesure ce qui a été accompli — un cercle qui bat comme un pouls, un score honnête, un rapport le soir.

| | |
|---|---|
| **Prototype** | `index.html` — fichier unique, autonome, aucune dépendance réseau |
| **Doc produit** | [`docs/doc-produit.md`](docs/doc-produit.md) — positionnement, parcours, moteur, SQL, roadmap |
| **Mise en ligne** | [`docs/deploiement.md`](docs/deploiement.md) — GitHub → Vercel → Supabase, pas à pas |
| **Choix du backend** | [`docs/choix-backend.md`](docs/choix-backend.md) — Firebase vs Supabase vs autres (quotas, coût réel du SMS) |
| **Passer sur mobile** | [`docs/mobile.md`](docs/mobile.md) — PWA (fait), Capacitor, stores, coûts réels, auth sans SMS |
| **Mise en route Firebase** | [`docs/firebase-pas-a-pas.md`](docs/firebase-pas-a-pas.md) — 17 étapes : projet, lien magique, Firestore, domaine |
| **Base de données** | [`db/`](db/) — schéma Postgres `pulse` (RLS, triggers, seed) **ou** [`db/firebase/`](db/firebase/) — Firestore rules + index |

---

## Démarrer en 30 secondes

```bash
open index.html          # ou : npx serve . -l 3000
```

Dans l'app : **« Remplir l'exemple »** → **« Générer ma journée »** → cliquer un segment du cercle.
Tout est en français, tout fonctionne hors ligne (état en `localStorage`).

## Rituel de mise à jour (règle du projet)

**Toute modification majeure se publie avec la même commande** — le dépôt GitHub
et le site ne doivent jamais diverger :

```powershell
cd $HOME\Desktop\PULSE\pulse
.\deploy.cmd -Message "feat: ce que j'ai changé"
```

`deploy.cmd` est un simple lanceur : il appelle `deploy.ps1` avec
`-ExecutionPolicy Bypass`, donc **Windows ne bloque plus** avec l'erreur
« fichier non signé numériquement ». Double-clic = déploiement avec message par défaut.
`deploy.ps1` reste utilisable directement si ta stratégie autorise les scripts locaux.

Le script enchaîne : reconstruction de `index.html`, contrôle de syntaxe,
`git add -A` + commit, `git push`, puis `firebase deploy --only hosting`.

| Option | Effet |
|---|---|
| `-Message "..."` | message de commit (défaut : « maj Pulse ») |
| `-SansDeploy` | commit + push seulement, le site n'est pas publié |

Sous macOS / Linux : `./deploy.sh "feat: ..."` (ou `./deploy.sh "..." --sans-deploy`).

### Si Windows refuse le script

| Erreur | Solution |
|---|---|
| `PSSecurityException` / « non signé numériquement » | lance `deploy.cmd` (contournement ponctuel, rien n'est modifié sur le système) |
| tu veux autoriser durablement les scripts locaux | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` |
| « cannot be loaded because running scripts is disabled » | même chose : `-Scope Process -ExecutionPolicy Bypass` dans la fenêtre en cours |
| le fichier vient d'un zip téléchargé | `Unblock-File .\deploy.ps1` (retire la marque « vient d'Internet ») |

Branche unique `main`, dépôt privé : <https://github.com/Formajob/pulse>.
Le workflow `.github/workflows/ci.yml` revérifie à chaque push que `index.html`
est bien à jour par rapport à `src.html` + `app.js`.

## Structure du dépôt

```
pulse/
├── index.html              ← le prototype buildé (c'est ce que Vercel sert)
├── manifest.webmanifest    ← PWA : nom, icônes, standalone
├── sw.js                   ← service worker (hors-ligne)
├── icons/                  ← icônes 192 / 512 / maskable / apple-touch
├── src.html                ← structure + design system (CSS)
├── app.js                  ← toute la logique (état, moteur de journée, vues, interactions)
├── build.sh                ← src.html + app.js → index.html
├── vercel.json             ← cleanUrls, en-têtes de sécurité, cache
├── package.json            ← scripts (build, check, db:push)
├── .env.example            ← Supabase / Resend / Twilio
├── firebase.json           ← Hosting + Firestore (variante Firebase)
├── firebase-config.js      ← à remplir avec les clés du projet (étape 2 du guide)
├── firebase-auth.js        ← comptes : email+mot de passe, lien magique, profil
├── firebase-sync.js        ← synchronisation Firestore (users/{uid}/…)
├── firebase-boot.js        ← pont ESM → app.js (window.PulseCloud)
├── deploy.ps1 / deploy.sh  ← build + commit + push + deploy en une commande
├── db/
│   ├── 001_init.sql        ← schéma pulse (12 tables)
│   ├── 002_rls.sql         ← RLS + triggers (provisioning, score) + vues
│   ├── 003_seed.sql        ← catalogue de ressources
│   ├── README.md           ← comment appliquer, schéma relationnel
│   └── firebase/           ← variante Firebase : rules, index, modèle de documents
├── docs/
│   ├── doc-produit.md      ← note de cadrage produit
│   └── deploiement.md      ← GitHub / Vercel / Supabase / domaine
├── .github/workflows/ci.yml← syntaxe + build à jour à chaque push
└── shots/                  ← captures de référence (desktop, mobile, onboarding)
```

## Modifier puis reconstruire

```bash
node --check app.js       # syntaxe
./build.sh                # régénère index.html
```

Le CI échoue si `index.html` committé ne correspond pas au build : lancer `./build.sh` avant de pousser.

---

## Ce que fait le prototype (v5)

**Journée**
- Onboarding en 9 étapes : identité (téléphone + email), sommeil, travail, prières, repas, sport, objectifs, blocs d'apprentissage, récapitulatif.
- Moteur de répartition réel : les prières et les repas sont non négociables, le travail est découpé autour, le sport se décale, et un bloc qui ne rentre pas est signalé.
- **Cercle du jour** : un anneau = une journée. Graduations horaires, libellés toutes les 2 h (06h → 22h), trois états lisibles — *fait*, *manqué* (hachures), *à venir* —, aiguille de l'heure actuelle.
- **Le cercle bat** : deux battements légers toutes les 4,4 s (neutralisés si `prefers-reduced-motion`).
- **Bulle de tâche** : un clic sur un segment le fait **sortir de l'anneau** (halo de sa couleur, le reste s'estompe) et une bulle ancrée éclot depuis la partie cliquée, pointe colorée calée sur le segment ; le cercle s'écarte pour lui laisser la place. Tâches cochables, ressource suggérée, « Tout fait », fermeture par croix / `Échap` / second clic.
- **Rattrapage** : les tâches dépassées remontent en cartes en haut du cercle avec **Fait / Non** → score, cercle et liste à jour instantanément.
- **Félicitation** : confettis + toast large quand une tâche est faite ou un objectif atteint, score en compteur animé.
- Liste du jour à deux colonnes (une sur mobile), barre de couleur, progression, marque ✔ / ✕ / point live.

**Au-delà de la journée**
- Objectifs avec anneaux de progression hebdomadaire, niveaux (A1→C2) et échéances.
- Bibliothèque de ressources filtrable (podcasts, quiz, vidéos, programmes) par compétence et par niveau.
- Suivi : graphe 7 jours, historique, moyenne, série ; rapport de journée par email (aperçu + envoi simulé).
- Config : toute la journée type est paramétrable, y compris les horaires de prière par ville.
- **Mobile d'abord** : barre d'onglets fixe en bas, accueil repensé pour 390 px.

## Refonte mobile — le cercle d'abord

Sur téléphone, l'écran d'accueil **est** le cercle : la carte occupe la première hauteur
d'écran (`min-height:100dvh - en-tête - barre d'onglets`), les graduations horaires et la
légende sont masquées, et les alertes / le suivi passent sous le pli.

Manipulation directe :

| Geste | Effet |
|---|---|
| **toucher** un segment | ouvre sa bulle (tâches, ±15 min, tout fait) |
| **glisser** un segment | le déplace dans la journée, accroche 5 min, info-bulle du nouvel horaire |
| toucher un **créneau vide** | formulaire prérempli pour y poser une tâche |
| bouton **Réel** | affiche/masque l'anneau extérieur |

Un bloc déplacé à la main est **ancré** (`anchor`) : il garde sa place au recalcul suivant,
au lieu d'être replacé par le moteur. L'ancre tombe dès qu'on change son heure dans Config.

## Le cercle du réel : trois couleurs, une question

L'anneau extérieur ne raconte plus une progression, il répond à une seule question :
**le plan a-t-il été respecté ?**

| Couleur | Signification |
|---|---|
| **Vert** | bloc fait, à l'heure, sans déplacement |
| **Jaune** | bloc déplacé, ou fait **après** l'heure prévue |
| **Rouge** | créneau passé, bloc non terminé |
| Béton clair | en cours, pas encore terminé |

Le « fait en retard » vient de `state.doneAt` : chaque tâche cochée est horodatée, et si la
coche arrive après la fin du bloc, le bloc passe en jaune. Le statut est aussi écrit dans
l'infobulle de chaque arc, et une légende sous le cercle rappelle les trois couleurs.

## Lire l'heure, pas seulement le score

Le centre du cercle affiche **l'heure courante** (« IL EST 20:16 »), le score en dessous
(« 54 % du jour ») et le bloc en cours. Le score est aussi dessiné en **arc dégradé** autour
du hub : orange → rose → violet, dans le sens des aiguilles.

Les **heures du cadran** (toutes les 2 h) restent visibles sur téléphone, pour situer un bloc
dans la vraie journée. Les petits traits de graduation, eux, restent masqués sur mobile.

## Ce qui est stocké dans Firestore

Projet **acx-pulse**. Le local (localStorage) reste la source de vérité ; Firestore reçoit une
copie à chaque sauvegarde, avec un anti-rebond de 1,2 s et un envoi différentiel (seuls les
documents modifiés partent, dans un `writeBatch`).

| Chemin | Contenu |
|---|---|
| `users/{uid}` | prénom, nom, téléphone, email, ville, timezone, `createdAt` |
| `users/{uid}/settings/main` | rappels, rapports, **historique 60 jours** (scores + minutes par activité) |
| `users/{uid}/dayConfig/main` | réveil/sommeil, travail, prières, repas, sport, blocs, tâches perso |
| `users/{uid}/days/{AAAA-MM-JJ}` | blocs du jour, `done` / `skipped` / `resDone` (tableaux d'ids), score |
| `users/{uid}/goals/{clé}` | objectifs, cible hebdomadaire, échéance |

Lecture au démarrage : profil, réglages, config, journée du jour, objectifs. Compte neuf →
l'appareil pousse son contenu ; compte existant → l'appareil récupère et affiche
« Journée synchronisée depuis ton compte ».

### Piège corrigé : une règle Firestore qui bloque toute la lecture

```js
// FAUX : request.resource est null en lecture -> permission-denied sur la liste
match /goals/{goalId} {
  allow read, write: if isOwner(uid) && request.resource.data.title is string ...
```

Les lectures sont désormais des règles **séparées** des écritures, et `charger()` isole chaque
document : un document refusé n'annule plus la récupération des autres. Le client retente
trois fois (le jeton Firestore arrive parfois juste après la connexion).

## Gestes et bulle

- **Toucher** un segment ouvre la bulle (le clic fonctionne à nouveau : la capture du pointeur
  n'est plus prise au `pointerdown`, elle l'est seulement quand le glissement démarre).
- **Glisser** un segment n'applique plus rien directement : une fenêtre demande confirmation
  (« Déplacer de 07:50–08:20 vers 21:30 ? »), avec annulation.
- Dans la bulle : `Déplacer` (nouvelle heure + durée) et `Non fait` (marque tout le bloc comme
  non fait, pour un score honnête).

## Ressources et profil

- La vue Ressources classe les contenus selon tes **objectifs actifs** (échéance la plus proche
  d'abord) et affiche un bloc « Recommandé pour toi » + un badge « objectif » sur les cartes liées.
- À l'étape 7 de l'inscription, un choix de **profil** (Étudiant, Salarié, Indépendant,
  Parent) coche d'un coup les objectifs et les blocs qui vont avec.

## Connexion

La vue **Compte** n'affiche qu'une chose à la fois :

- **non connecté** → un écran de connexion avec deux onglets, `Se connecter` (email + mot de
  passe) et `Créer un compte` (prénom facultatif, email, mot de passe). Une seule action
  principale, `Mot de passe oublié ?`, puis un lien magique en secours. Les champs de profil
  ne sont **pas** affichés avant la connexion.
- **connecté** → email du compte, état de synchronisation, `Synchroniser`, `Se déconnecter`,
  et seulement là les informations personnelles.

La touche Entrée valide le formulaire ; les erreurs de saisie s'affichent dans la carte.

## Un historique qui est vrai

`state.history` enregistre chaque jour un instantané : score, tâches faites, et **minutes
réalisées par activité**. Il est écrit à chaque `save()`, conservé 60 jours dans le cloud
(`settings.history`), et réconcilié au chargement (la version la plus récente gagne).

Il alimente :

| Élément | Ce qu'il montre |
|---|---|
| Série | jours consécutifs à ≥ 55 % (aujourd'hui inclus s'il est réussi) |
| Moyenne 7 jours | moyenne réelle, uniquement sur les jours qui ont des données |
| 7 derniers jours | barres ; **hachures** = journée sans donnée (jamais 0 % inventé) |
| 5 dernières semaines | calendrier de chaleur, une case par jour |
| Temps par activité | minutes réellement faites, par domaine, sur 7 jours |
| Historique | tableau jour par jour |

Les fausses données de démonstration (`SEED_HISTORY`) ont été supprimées.

## Le cercle : planifié et réel

Deux anneaux concentriques :

- **anneau intérieur (épais)** : la journée planifiée — un segment par bloc, cliquable
  (ouvre la bulle du bloc). Les créneaux libres sont cliquables pour y poser une tâche.
- **anneau extérieur (fin)** : ce qui a été **réellement vécu**. Il ne couvre que le temps
  déjà écoulé — de l'heure de réveil à maintenant — et s'arrête sur un point noir à l'heure
  actuelle. Le reste de la journée n'est pas dessiné : il n'a pas encore eu lieu.

Code couleur du réel : segment plein = bloc entièrement fait · semi-transparent = partiel
(l'opacité suit la progression) · **rouge pointillé = créneau passé sans rien faire**.

Affichage/masquage : bouton **« Réel affiché / masqué »** dans l'en-tête du cercle
(réglage conservé dans `state.showReal`).

## Direction visuelle

Fond **dégradé multi-halos** (ambre → indigo → menthe → corail) avec grain fin, cartes en **verre dépoli**
(`backdrop-filter`), texte encre. Une teinte = une famille de blocs : travail `#3B4FBF`, anglais `#4B63E8`,
prières `#2F9E68`, repas `#C98246`, sport `#F2603C`, communication `#C238B0`, routine `#F5A623`.
Le dégradé chaud (`#FFAE33 → #FF4D5A`) est réservé à l'action et à la récompense.

---

## Centre du cercle

Le cadran de score et le filet circulaire qui entouraient l'heure ont ete retires (v16.2) :
le pourcentage est deja ecrit sous l'heure, le cercle interieur n'apportait rien. Le centre
ne garde que l'heure, le score, l'avancement des taches et le bloc en cours ; la main de
l'heure actuelle a ete raccourcie pour ne pas entrer dans la zone de texte.


---

## Notifications (etape 1 : autorisation + abonnement)

Pulse peut notifier le telephone. Trois briques, livrees par etapes.

**Etape 1 — faite (v17.2)**

- `sw.js` : handlers `push` et `notificationclick`. Regle Apple respectee : **chaque push affiche
  une notification**, avec un repli minimal si le payload est illisible (sinon Safari revoque
  l'abonnement). Le tap ramene dans l'app (`postMessage` puis `clients.openWindow`).
- `app.js` : `PUSH.vapid` (cle publique), `notifEtat()`, `estIOS()`, `estInstallee()`,
  `activerPush()` (permission demandee **dans le tap**), `desactiverPush()`, `testerNotification()`.
- `index.html` / Config : carte **Notifications du telephone** avec l'etat
  (pas encore activees / permission accordee / activees / bloquees / installation requise sur
  iPhone) et deux boutons : *Activer les notifications*, *Envoyer un test*.
- L'abonnement (endpoint + cles) est garde dans `state.push` et donc dans `localStorage` ;
  il partira vers l'emetteur a l'etape 2.

Regles de plateforme : Android (Chrome) fonctionne installe ou en onglet ; **iPhone uniquement
dans l'app ajoutee a l'ecran d'accueil** (iOS 16.4+), permission depuis un tap, chaque push doit
afficher une notification. Rien de tout cela ne demande de compte Apple payant.

**Etape 2 — a faire : l'emetteur Cloudflare Worker (gratuit, precision 1 minute)**

1. Cle privee VAPID : `worker/vapid-private.txt` (ignore par git, present dans le zip).
2. `npx wrangler login`, puis `npx wrangler kv namespace create PULSE_KV`.
3. Secrets : `npx wrangler secret put VAPID_PRIVATE` et `VAPID_PUBLIC`.
4. Cron `* * * * *` : l'app envoie au Worker les **horodatages exacts** des 7 prochains jours,
   le Worker tire quand l'heure est passee. Aucun calcul de fuseau cote serveur
   (Casablanca, Ramadan, blocs deplaces sont deja resolus dans l'app).

**Etape 3 — les regles produit** : brancher les 4 reglages existants (matin, bloc suivant -10 min,
prieres -5 min, revue du soir), plafond ~6 notifications par jour, silence la nuit, message dans la
langue active.
---

## Style du cercle : deux directions visuelles

Le cercle se presente de deux facons, au choix dans **Config -> Style du cercle**
(`state.ringStyle`, memorise avec le reste, `body.ring-plat`) :

- **Relief doux** (defaut) — piste en degrade (`#F5F0E6 -> #E4DACA`), un vernis
  lumineux en haut a gauche et une ombre legere en bas a droite (`ring-gloss`),
  segments qui pulsent (`pulseBeat`), halo sur le bloc en cours.
- **Net et plat** — aplats purs, chaque bloc separe par un filet blanc de 1,8 px,
  pas de vernis, pas de pulsation, selection soulignee par un contour encre.
  Plus lisible de loin, plus « tableau de bord ».

Le hub (heure, score, taches, bloc en cours) est identique dans les deux styles.

## Bulle : annuler tache par tache

Chaque ligne de tache de la bulle porte sa propre sortie, a droite (a gauche en arabe) :

- tache **faite** ou **non faite** -> bouton `↻` **Annuler** : `state.done`, `state.skipped`
  et `state.doneAt` sont effaces, la tache repasse « a faire », le score et l'anneau du
  reel se recalculent, la bulle **reste ouverte** pour enchainer.
- tache **a faire** -> bouton `✕` **Non fait** : la tache passe en `skipped` sans fermer la bulle.

Les actions de bloc (`Deplacer`, `Non fait`, `Tout fait`) restent en bas de la bulle.
Messages : « Tache annulee — a refaire », « Tache marquee non faite — le score reste honnete ».
---

## Langue : francais / arabe

Pulse parle **francais** et **arabe**. Le bouton rond en haut a droite (`FR` / `ع`) bascule
l'interface d'un clic, l'ecran Compte et l'etape 7 de l'onboarding proposent le meme choix
(`Francais` / `العربية`). Le choix est memorise dans `localStorage` (`pulse.lang`) : il survit
au rechargement, a la reinitialisation et au premier lancement, avant meme que le compte existe.

- `document.documentElement` recoit `lang` et `dir` (`rtl` en arabe) et `body.ar` change la
  typographie (Naskh / Segoe UI) et les alignements.
- La traduction s'applique **apres le rendu**, sur les nœuds de texte (`traduireDOM()`), via le
  dictionnaire `AR` et les regles `AR_REGLES` (formats dynamiques : `3 / 5 taches`, `J-90`,
  `06:30 -> 07:00`, `1 bloc(s) ne rentrent pas aujourd'hui`...). Une chaine absente du dictionnaire
  reste en francais : rien ne casse, on peut enrichir le dictionnaire sans toucher au reste.
- Les nombres, heures, fractions et pourcentages sont isoles en Unicode (LRI/PDI) pour rester
  lisibles de gauche a droite dans une phrase arabe.
- Les modales et les toasts passent aussi par `tradTexte()` : deplacer un bloc, marquer non fait,
  ajouter une tache s'affichent en arabe.
- Les dates suivent la locale `ar-MA` (`الجمعة، 18 دجنبر`).

Ecrans verifies en arabe : aujourd'hui, cercle + bulle + legende du reel, deplacement de bloc,
objectifs, ressources, suivi, config, compte / connexion / creation de compte, onboarding 1 a 9.
Captures : `shots/D1-ar-desk.png`, `D2-ar-mob.png`, `D3-ar-suivi.png`, `D4-ar-config.png`,
`D5-ar-onboarding.png`, `D6-ar-compte.png`, `D7-ar-modale.png`, `D8-ar-jour-genere.png`.


---

## Données & sécurité

Le schéma isolé `pulse` (12 tables) est prêt dans `db/` : **RLS sur toutes les tables** (`user_id = auth.uid()`),
provisioning automatique du profil à l'inscription, et **score calculé par la base** depuis le journal
`task_events` — jamais saisi à la main. Détails et schéma relationnel : [`db/README.md`](db/README.md).

Le prototype, lui, tourne encore en `localStorage` : c'est volontaire, il se démontre sans backend.
Les 4 gestes pour le brancher sur Supabase sont listés en fin de [`docs/deploiement.md`](docs/deploiement.md).

## Limites assumées (prototype)

Pas de backend branché, envoi d'email simulé, OTP SMS simulé, catalogue de ressources statique,
historique de démonstration. Le multi-membre (cohortes ACX, tableau de bord coach) est spécifié mais pas implémenté.
