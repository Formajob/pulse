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

## Données & sécurité

Le schéma isolé `pulse` (12 tables) est prêt dans `db/` : **RLS sur toutes les tables** (`user_id = auth.uid()`),
provisioning automatique du profil à l'inscription, et **score calculé par la base** depuis le journal
`task_events` — jamais saisi à la main. Détails et schéma relationnel : [`db/README.md`](db/README.md).

Le prototype, lui, tourne encore en `localStorage` : c'est volontaire, il se démontre sans backend.
Les 4 gestes pour le brancher sur Supabase sont listés en fin de [`docs/deploiement.md`](docs/deploiement.md).

## Limites assumées (prototype)

Pas de backend branché, envoi d'email simulé, OTP SMS simulé, catalogue de ressources statique,
historique de démonstration. Le multi-membre (cohortes ACX, tableau de bord coach) est spécifié mais pas implémenté.
