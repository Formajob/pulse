# db/ — base de données Pulse (Supabase / Postgres 17)

Trois fichiers, dans cet ordre :

| Fichier | Contenu |
|---|---|
| `001_init.sql` | schéma `pulse` : profils, réglages, journée type, jours, blocs, tâches, journal de validation, objectifs, ressources, rapports |
| `002_rls.sql` | triggers (`updated_at`, provisioning à l'inscription), fonction de score, vues, **RLS** (chaque ligne filtrée par `auth.uid()`) |
| `003_seed.sql` | catalogue des 12 ressources gratuites (+ 2 entrées Pulse+) — mêmes `id` que `const RESOURCES` dans `app.js` |

## Appliquer

### Option A — depuis le dashboard Supabase
SQL Editor → coller `001`, exécuter → `002` → `003`.

### Option B — en local avec la CLI
```bash
supabase link --project-ref <ref>
supabase db push          # joue db/*.sql dans l'ordre
```

### Option C — depuis un agent / script
Passer le contenu de chaque fichier à l'outil d'exécution SQL du projet.

## Ce qui est garanti par la base

- **Isolation** : `enable row level security` sur les 12 tables + une policy `user_id = auth.uid()` (ou `id = auth.uid()` pour `profiles`). Aucune requête cliente ne peut lire les données d'un autre membre.
- **Provisioning automatique** : `trg_on_auth_user_created` crée la ligne `profiles`, les `settings` par défaut et la `day_config` dès qu'un utilisateur s'inscrit (téléphone ou email).
- **Score honnête** : le score n'est jamais écrit à la main. On insère un `task_events` (`done` / `undone` / `skipped`) ; le trigger recalcule `days.done_count`, `total_count` et `score`. Le journal permet de rejouer ou d'auditer n'importe quelle journée.
- **Catalogue partagé** : `resources` est lisible par `anon` et `authenticated`, écriture réservée au `service_role` (curation côté back-office).

## Schéma relationnel (résumé)

```
auth.users ──1:1── profiles ──1:1── settings
                      │         └─1:1── day_config   (JSONB : sommeil, travail, prières, repas, sport)
                      ├──1:N── days (jour, score) ──1:N── blocks ──1:N── tasks
                      │                                        └──1:N── task_events (done/undone/skipped)
                      ├──1:N── goals ──1:N── goal_logs
                      ├──1:N── resource_done ──N:1── resources (catalogue global)
                      └──1:N── reports (email / sms / push)
```

## Vues de lecture

- `pulse.v_today_tasks` : la journée en cours, une ligne par tâche avec son dernier statut (exactement ce que le cercle affiche).
- `pulse.v_week_scores` : les 7 derniers jours (`score`, `done_count`, `total_count`) pour la sparkline de l'accueil.

## Après l'installation

1. **Auth par téléphone** : Dashboard → Authentication → Providers → Phone : activer + renseigner un provider SMS (Twilio / Vonage). L'inscription Pulse est d'abord un numéro, l'email ne sert qu'aux rapports.
2. **Exposition du schéma** : la migration exécute `alter role authenticator set pgrst.db_schemas = 'public, pulse'`. Si l'API ne voit pas encore `pulse`, ajouter le schéma dans Project Settings → API → Exposed schemas, puis recharger.
3. **Vérification** :
   ```sql
   select count(*) from pulse.resources;         -- 14
   select * from pulse.v_week_scores;            -- vide avant le premier jour
   ```
