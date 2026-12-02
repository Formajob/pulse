# Déploiement — de zéro à `pulse.acx.ma`

Trois briques, dans cet ordre : **dépôt GitHub** → **Vercel** → **Supabase**.
Le prototype actuel est un fichier statique autonome : il se déploie tel quel en 2 minutes, sans build.

---

## 1. Dépôt GitHub

```bash
cd pulse
git init -b main                 # déjà fait dans cet espace de travail
git add -A && git commit -m "Pulse v5 — prototype + schéma Supabase"

# créer le dépôt distant (une des deux options)
gh repo create acx/pulse --private --source=. --remote=origin --push
#   ou : créer le dépôt vide sur github.com puis
# git remote add origin git@github.com:acx/pulse.git && git push -u origin main
```

Le workflow `.github/workflows/ci.yml` vérifie à chaque push que `app.js` est valide et que
`index.html` committé correspond bien au build de `src.html` + `app.js`.

> ℹ️ Un dépôt privé + Vercel nécessite d'autoriser l'app Vercel GitHub sur l'organisation `acx`.

---

## 2. Vercel (statique, zéro configuration)

```bash
npm i -g vercel
vercel link           # choisir l'équipe ACX, créer le projet "pulse"
vercel --prod
```

Ce qui est déjà prêt dans le dépôt :

- `index.html` = le prototype **buildé et committé** → Vercel le sert directement (`/`), aucune étape de build, aucune dépendance npm.
- `vercel.json` : `cleanUrls`, en-têtes de sécurité (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), cache long sur `/shots/*`, cache `must-revalidate` sur la page.
- Réécritures `/app` et `/aujourdhui` → `/index.html` pour les liens courts.

### Domaine `pulse.acx.ma`

1. Vercel → Project → Settings → Domains → ajouter `pulse.acx.ma` (et `www.pulse.acx.ma` en redirection).
2. Chez le registrar ACX, créer le CNAME :
   ```
   pulse        CNAME   cname.vercel-dns.com
   www.pulse    CNAME   cname.vercel-dns.com
   ```
3. SSL : automatique (Let's Encrypt) dès que le DNS répond.

### Variables d'environnement (Vercel → Settings → Environment Variables)

| Clé | Usage | Visible côté client ? |
|---|---|---|
| `SUPABASE_URL` | projet Supabase | oui |
| `SUPABASE_ANON_KEY` | clé publique (protégée par RLS) | oui |
| `SUPABASE_SERVICE_ROLE_KEY` | cron / Edge Functions uniquement | **non** |
| `RESEND_API_KEY` | envoi du rapport de journée | **non** |
| `REPORT_FROM` | expéditeur (`Pulse <rapport@pulse.acx.ma>`) | non |

Un fichier modèle `.env.example` liste tout le nécessaire.

---

## 3. Données — deux chemins possibles

| | **Supabase** (déjà prêt) | **Firebase** (variante prête aussi) |
|---|---|---|
| Fichiers | `db/001_init.sql`, `002_rls.sql`, `003_seed.sql` | `db/firebase/firestore.rules`, `firestore.indexes.json`, `firebase.json` |
| Modèle | SQL (12 tables, vues, triggers) | documents/collections sous `/users/{uid}` |
| Gratuit | 500 Mo Postgres, 50 k MAU, **pause après 7 jours d'inactivité** | 50 k lectures + 20 k écritures/jour, 1 Gio, 10 Go Hosting, pas de pause |
| Hors ligne | à coder | **natif dans le SDK** |
| Hébergement | Vercel | Firebase Hosting (même domaine, SSL inclus) |

Les deux demandent un **plan payant avec carte** pour l'OTP SMS (l'inscription Pulse commence par un
numéro) : c'est le seul vrai coût, et il est identique chez Twilio, Vonage ou Google.

### 3.A Supabase

```bash
supabase link --project-ref <ref>
supabase db push          # joue db/001_init.sql, 002_rls.sql, 003_seed.sql
```

Ou coller les trois fichiers dans le SQL Editor, dans l'ordre (voir `db/README.md`).

À faire ensuite dans le dashboard (Supabase) :

1. **Authentication → Providers → Phone** : activer, brancher un provider SMS (Twilio / Vonage). L'inscription Pulse commence par un numéro.
2. **Authentication → Emails** : personnaliser l'expéditeur (`Pulse <no-reply@pulse.acx.ma>`) et le template de confirmation.
3. **Project Settings → API → Exposed schemas** : vérifier que `pulse` apparaît (la migration tente de l'ajouter).
4. **Auth URL configuration** : `Site URL = https://pulse.acx.ma`, `Redirect URLs = https://pulse.acx.ma/**, http://localhost:3000/**`.

### 3.B Firebase

```bash
npm i -g firebase-tools
firebase login
firebase use --add                                   # projet acx-pulse
firebase deploy --only firestore:rules,firestore:indexes
firebase deploy --only hosting                       # https://acx-pulse.web.app
```

Puis Hosting → *Add custom domain* → `pulse.acx.ma`. Détails, modèle de documents et
comparatif complet : [`db/firebase/README.md`](../db/firebase/README.md).

---

## 4. Ce qui reste à coder (prochaine étape)

Le prototype lit aujourd'hui `localStorage`. Le passage à Supabase tient en 4 gestes :

1. **Auth** : `supabase.auth.signInWithOtp({ phone })` à l'étape 1 de l'onboarding (le champ téléphone existe déjà).
2. **Lecture au démarrage** : `profiles`, `settings`, `day_config` → reconstruire l'état local.
3. **Écriture des validations** : `insert into task_events (task_id, status)` — le trigger calcule le score, plus aucune logique de score côté client.
4. **Rapport de journée** : Edge Function `daily-report` déclenchée par un cron Vercel (`0 20 * * *` UTC) → lit `v_today_tasks`, compose l'email, l'envoie via Resend, écrit une ligne dans `reports`.

Tant que ces 4 points ne sont pas faits, **le prototype reste 100 % fonctionnel en démo**, sans backend : c'est volontaire, ça permet de montrer l'expérience avant d'engager l'infra.
