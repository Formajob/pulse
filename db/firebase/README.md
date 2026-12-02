# db/firebase/ — variante Firebase (Firestore + Auth + Hosting)

Alternative gratuite à Supabase pour Pulse. Même modèle de données que `db/*.sql`,
transposé en collections Firestore. **On garde les deux** : le SQL reste la référence
relationnelle, Firebase est l'option « zéro serveur à administrer ».

| Fichier | Rôle |
|---|---|
| `firestore.rules` | sécurité : chaque membre n'accède qu'à `/users/{uid}/…`, le catalogue est en lecture seule |
| `firestore.indexes.json` | index composites (jours par score, tâches par statut, ressources par compétence/niveau) |
| `../../firebase.json` | config Hosting (sert `index.html`) + emulators |

## Déployer

```bash
npm i -g firebase-tools
firebase login
firebase use --add                     # choisir / créer le projet (ex. acx-pulse)
firebase deploy --only firestore:rules,firestore:indexes
firebase deploy --only hosting         # publie index.html sur acx-pulse.web.app
```

Puis domaine personnalisé : Hosting → Add custom domain → `pulse.acx.ma`
(Firebase fournit les enregistrements A/TXT à créer chez le registrar ACX, SSL inclus).

## Modèle de données

```
users/{uid}                              profil (prenom, nom, telephone, email, ville, timezone)
  settings/main                          rappels + heure du rapport email
  dayConfig/main                          « journée type » (sleep, work, prayers, meals, gym, custom)

  days/{YYYY-MM-DD}                      score, doneCount, totalCount, createdAt
      blocks/{blockId}                   label, icon, color, skill, startMin, endMin, position
          tasks/{taskId}                 label, minutes, position, status: todo|done|skipped, at

  goals/{goalId}                         refKey, title, weekly, level, global, horizon, actions[]
      logs/{logId}                       week, at
  resourceDone/{resourceId}              at
  reports/{YYYY-MM-DD}                   payload, sentAt, channel   (écrit par la Cloud Function)

resources/{resourceId}                   catalogue partagé — lecture seule côté client
```

Correspondance avec le SQL :

| SQL (`db/001_init.sql`) | Firestore |
|---|---|
| `pulse.profiles` | `users/{uid}` |
| `pulse.settings` | `users/{uid}/settings/main` |
| `pulse.day_config` | `users/{uid}/dayConfig/main` |
| `pulse.days` + `blocks` + `tasks` | `users/{uid}/days/{date}/blocks/{id}/tasks/{id}` |
| `pulse.task_events` | `tasks.status` + `at` (+ Cloud Function si l'on veut l'historique complet) |
| `pulse.goals` + `goal_logs` | `users/{uid}/goals/{id}` + `goals/{id}/logs/{id}` |
| `pulse.resources` / `resource_done` | `resources/{id}` / `users/{uid}/resourceDone/{id}` |
| `pulse.reports` | `users/{uid}/reports/{date}` |
| RLS `user_id = auth.uid()` | `allow read, write: if request.auth.uid == uid` |

## Ce que Firebase fait mieux / moins bien que Supabase

| | Firebase | Supabase |
|---|---|---|
| Plan gratuit | Spark : 50 000 lectures + 20 000 écritures Firestore/jour, 1 Gio, ~50 000 MAU, 10 Go de Hosting | 2 projets, 500 Mo Postgres, 50 000 MAU, pause après 7 jours d'inactivité |
| Hors ligne | **SDK offline natif** (cache local, sync auto) — idéal pour une app mobile | à coder |
| Temps réel | listeners Firestore (simple) | Realtime Postgres (puissant mais plus complexe) |
| Modèle | documents/collections dénormalisés | SQL, jointures, vues, migrations |
| Auth téléphone | OTP SMS **facturé** (10 SMS/jour offerts), carte requise (Blaze) | OTP SMS via Twilio : même coût, même contrainte |
| Requêtes analytiques | limitées (pas de SQL) | illimitées (Postgres) |
| Verrouillage | Google Cloud | Postgres standard, exportable |
| Écosystème mobile | excellent (React Native, Flutter) | bon |

**Coût réel du point sensible** : l'inscription Pulse commence par un **numéro de téléphone**.
Sur Firebase comme sur Supabase, l'OTP SMS est payant (≈ 0,01–0,06 $ par envoi) et exige un
plan avec carte bancaire. Deux parades : garder le **téléphone comme identifiant secondaire**
(email OTP ou lien magique pour créer le compte, numéro vérifié plus tard en WhatsApp/SMS),
ou assumer ~1 SMS par inscription et par mois de reconnexion.

## Cloud Functions (Blaze requis)

Deux fonctions utiles, à écrire quand on branchera le prototype :

1. `onTaskWrite` — recalcule `days/{date}.score` après chaque changement de `status` (l'équivalent du trigger SQL `refresh_day_score`).
2. `dailyReport` — planifiée (cron `0 20 * * *`), lit les tâches du jour, compose l'email et l'écrit dans `users/{uid}/reports/{date}` (envoi via Resend).

Tant que ces fonctions n'existent pas, le score se calcule **côté client** (comme dans le prototype
actuel) — c'est acceptable en bêta, à ne pas laisser en production.
