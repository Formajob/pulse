# Choisir le backend — Supabase vs Firebase vs les autres

> Décision à prendre une fois, pour un produit **mobile-first**, avec une inscription par **téléphone**
> et un volume Beta (≤ 500 membres actifs). Contrainte : **gratuit tant que possible, fiable tout de suite**.

---

## 1. Le comparatif qui compte

| Critère | **Firebase** (Google) | **Supabase** | **Appwrite Cloud** | **PocketBase** (auto-hébergé) | **Cloudflare** (D1 + Workers) |
|---|---|---|---|---|---|
| Plan gratuit | Spark : 50 k lectures + 20 k écritures Firestore/**jour**, 1 Gio, 10 Go Hosting, ~50 k MAU — **sans carte** | 500 Mo Postgres, 50 k MAU, 2 projets — **pause auto après 7 jours d'inactivité** | ~1 projet, quotas généreux | illimité (tu paies l'hébergement : ~0–5 $/mois) | 100 k lectures D1/jour, 100 k requêtes Workers/jour |
| Modèle de données | documents/collections | SQL (Postgres) | documents | SQLite | SQLite (D1) |
| Auth | email, Google, Apple… + **téléphone (SMS)** | email, OAuth + **téléphone (SMS via Twilio)** | email, OAuth, téléphone | email, OAuth (pas de SMS) | à construire |
| Hors ligne / mobile | **excellent** : cache local + sync automatique dans le SDK | à coder | partiel | non | non |
| Temps réel | listeners Firestore | Realtime Postgres | oui | SSE | Durable Objects |
| Hébergement front | Firebase Hosting (CDN Google) | à part (Vercel/Netlify) | oui | non | Pages (excellent) |
| Requêtes analytiques | limitées (pas de SQL) | **illimitées** | limitées | SQL complet | SQL complet |
| Verrouillage | moyen (export Firestore = JSON) | **faible** (Postgres standard) | faible (open source) | **nul** (un fichier .db) | faible |
| Risque en 2026 | plan Spark = quotas **quotidiens** ; dépassement ⇒ service coupé jusqu'au lendemain | projet **mis en pause** si inactif 7 jours (beta = risque réel) | jeune sur le marché | tu deviens l'admin système | tout à construire (auth, offline) |

## 2. La recommandation

**Firebase**, pour Pulse, aujourd'hui. Trois raisons concrètes :

1. **L'application est mobile d'abord.** Le SDK Firestore gère le hors-ligne nativement (le métro, l'ascenseur, le mode avion) : c'est exactement le comportement attendu d'une app qui coche des tâches dans la journée. Avec Supabase, il faudrait l'écrire.
2. **Zéro serveur à administrer.** Pas de pause pour inactivité, pas de pool de connexions, pas de migrations à orchestrer : Auth + base + hébergement d'un seul bloc, avec SSL et CDN.
3. **Les quotas gratuits sont quotidiens et dimensionnés pour une beta.** Un membre actif = ~26 tâches cochées + ~10 lectures de journée ≈ **40 écritures et ~200 lectures par jour**. À 20 000 écritures/jour, on tient ~500 membres actifs quotidiens ; à 50 000 lectures/jour, ~250. Au-delà, on passe sur Blaze (facturation à l'usage, mêmes seuils offerts) — soit quelques dollars par mois à cette échelle.

**Supabase reste le bon choix si** : on veut du SQL (rapports, cohortes, analytics ACX), une base exportable sans friction, ou si l'on prévoit un back-office lourd. Le schéma est déjà écrit (`db/001_init.sql`), il ne coûte rien de le garder.

## 3. Le vrai coût, c'est le SMS

C'est le point à regarder en face : **l'OTP par SMS n'est gratuit nulle part**.

- Firebase : OTP SMS facturé par envoi, **10 gratuits par jour** ; nécessite le plan **Blaze** (carte bancaire).
- Supabase : OTP SMS via Twilio/Vonage, même tarif (~0,01–0,06 $ par message) + configuration du provider.
- Solutions sans SMS : lien magique email, OTP email, ou vérification WhatsApp Business.

**Parade recommandée pour la beta** : créer le compte par **email** (déjà collecté pour le rapport du soir), et garder le **téléphone comme identifiant vérifié plus tard** (WhatsApp/SMS), ou en proposant la connexion par numéro uniquement aux membres Pulse+ qui paient. On garde l'acquisition par téléphone chère à ACX sans brûler le budget en SMS dès le premier jour.

## 4. Ce qui est déjà en place dans le dépôt

| Chemin | Contenu |
|---|---|
| `db/firebase/firestore.rules` | sécurité complète : chaque membre n'accède qu'à `/users/{uid}/…`, catalogue en lecture seule |
| `db/firebase/firestore.indexes.json` | index composites (jours, tâches, ressources) |
| `firebase.json` | Hosting (sert `index.html`) + emulators |
| `db/firebase/README.md` | modèle de documents + correspondance ligne à ligne avec le SQL |
| `db/001_init.sql` → `003_seed.sql` | variante Supabase, prête aussi (RLS, triggers de score, vues, seed) |

Les deux chemins sont **déployables sans retoucher le prototype** : le prototype lit encore `localStorage`,
c'est voulu. Le branchement (auth, sync, score) est une étape séparée, décrite en fin de
[`deploiement.md`](deploiement.md).

## 5. Tests à faire avant de trancher (30 minutes)

1. `firebase emulators:start` → vérifier que les règles bloquent bien l'accès aux données d'un autre uid (le fichier de règles a des cas de test évidents à écrire).
2. Créer un projet Firebase, activer Auth email + Firestore, publier `index.html` sur Hosting, ouvrir sur un téléphone : mesurer le temps de chargement (CDN Google, depuis Casablanca).
3. Si l'on tient au SMS : activer Blaze, brancher un numéro de test, compter combien de temps met l'OTP et combien il coûte.
