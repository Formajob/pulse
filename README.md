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
├── firebase-auth.js        ← lien magique : envoi, finalisation, profil, déconnexion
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
