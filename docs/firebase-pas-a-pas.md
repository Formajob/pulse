# Firebase pas à pas — projet, lien magique, base, hébergement

> Objectif : à la fin de ce guide, `https://pulse.acx.ma` sert la PWA, et la connexion se fait par
> **email + lien magique**, sans mot de passe, sans SMS.
> Durée : **45 à 60 minutes**. Aucune carte bancaire nécessaire (sauf si tu veux lever la limite des 5 emails/jour, voir §9).

Ce que l'on construit :

```
Utilisateur → saisit son email → Firebase envoie un lien → clic → connecté
                                    ↘ Firestore : /users/{uid}/… (données du membre)
```

---

> 🧭 **Deux consoles circulent.** L'ancienne a un menu **Build** ; la nouvelle (2026) regroupe par catégories :
> **Authentification** = *Sécurité → Authentication* · **Firestore** = *Bases de données et stockage → Firestore* ·
> **Hosting** = *Hébergement et sans serveur → Hosting*. Quand les deux libellés existent, ils sont donnés ci-dessous.

## Partie A — Créer le projet Firebase

### Étape 1 · Créer le projet
1. Va sur **https://console.firebase.google.com/** et connecte-toi avec le compte Google d'ACX.
2. **« Créer un projet »** (ou *Add project*).
3. Nom du projet : **`acx-pulse`** → l'identifiant devient `acx-pulse` (c'est lui qui apparaîtra dans les URL).
4. Google Analytics : **désactive-le** pour l'instant (on pourra l'activer plus tard, ça n'a aucun impact sur l'auth).
5. **Créer le projet** → attends ~30 s → **Continuer**.

> ⚠️ Le nom du projet ne peut plus changer ensuite. Si `acx-pulse` est déjà pris **dans ton compte** (pas dans le monde), choisis `acx-pulse-app` — les URL suivront.

### Étape 2 · Ajouter l'application web
1. Sur la page d'accueil du projet, clique sur l'icône **`</>`** (*Ajouter une application → Web*).
2. Surnom de l'app : **`pulse-web`** → **ne coche pas** « Configurer aussi Firebase Hosting » (on le fera à l'étape 14).
3. **Enregistrer l'application** → la console affiche un bloc `const firebaseConfig = { … }`.
4. **Copie ce bloc**, on s'en sert à l'étape 17. Il ressemble à :

```js
const firebaseConfig = {
  apiKey: "AIza…",
  authDomain: "acx-pulse.firebaseapp.com",
  projectId: "acx-pulse",
  storageBucket: "acx-pulse.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
```

> 🔓 Ces valeurs sont **publiques par conception** (elles partent dans le navigateur). Ce qui protège les données, ce sont les **règles Firestore** (étape 12) et les **domaines autorisés** de la clé (étape 18). On peut donc les committer.

---

## Partie B — Activer la connexion par lien magique

### Étape 3 · Activer la méthode « Email/Password »
1. Menu de gauche → **Build → Authentication** *(nouvelle console : Sécurité → Authentication)* → **Commencer** (*Get started*).
2. Onglet **Sign-in method** (*Méthode de connexion*).
3. Dans la liste, clique **Email/Password** → bascule **Activer** (*Enable*) → **Enregistrer**.
   (On n'utilise pas le mot de passe, mais Firebase l'exige comme base pour le fournisseur email.)

### Étape 4 · Activer « Email link (passwordless) »
1. Toujours dans **Sign-in method**, clique sur **Email link (passwordless sign-in)**
   (sur les anciennes consoles : la même ligne *Email/Password*, second interrupteur).
2. **Activer** → **Enregistrer**.
3. La méthode apparaît maintenant avec la mention *Enabled*.

### Étape 5 · Autoriser les domaines
Sans cette étape, le lien magique est **rejeté** avec `auth/unauthorized-continue-uri`.
1. **Authentication → Settings** (*Paramètres*) → **Authorized domains**.
2. Tu dois déjà voir `localhost` et `acx-pulse.firebaseapp.com` — **ne les supprime pas**.
3. **Ajouter un domaine** → `acx-pulse.web.app` → puis à nouveau → `pulse.acx.ma`.
4. (Plus tard, si tu ajoutes `www.pulse.acx.ma`, ajoute-le aussi.)

### Étape 6 · Personnaliser l'email (français, marque Pulse)
1. **Authentication → Templates** (*Modèles*).
2. Ouvre **Email link sign-in** (*Connexion par lien email*).
3. Renseigne :
   - **Nom de l'expéditeur** : `Pulse`
   - **Répondre à** : `bonjour@acx.ma`
   - **Langue** : Français (ou « utiliser la langue de l'appareil »)
   - **Objet** : `Ton lien de connexion Pulse`
   - **Message** : garde la variable `%link%` — c'est le bouton. Exemple :

```
Salut,

Clique ici pour ouvrir Pulse : %link%

Ce lien est valable une heure et ne fonctionne qu'une fois.
Si tu n'es pas à l'origine de cette demande, ignore cet email.

— Pulse · un produit ACX
```
4. **Enregistrer**.

> ℹ️ Sur le plan gratuit, l'expéditeur technique reste `noreply@acx-pulse.firebaseapp.com` (le nom affiché, lui, est bien « Pulse »). Un expéditeur `no-reply@pulse.acx.ma` demande un SMTP personnalisé (plan payant). Ça n'empêche rien : les **rapports du soir**, eux, partiront bien de `pulse.acx.ma` via Resend.

### Étape 7 · (Optionnel mais recommandé) Régler la langue des emails
Dans le code, une ligne suffit — elle est déjà prévue dans le snippet de l'étape 19 :
```js
auth.languageCode = 'fr';
```

---

## Partie C — La base de données

### Étape 8 · Créer Firestore
1. **Build → Firestore Database** *(nouvelle console : **Bases de données et stockage** → groupe **NoSQL** → **Firestore**, la ligne du milieu — surtout pas « Realtime Database », juste en dessous)* → **Créer une base de données**.
2. **Édition : Standard** (l'édition *Entreprise* est la variante MongoDB — inutile et facturée autrement).
3. **ID de la base : `(default)`** — ⚠️ **impératif** : `getFirestore(app)` du SDK vise `(default)`. Un autre nom obligerait à passer `databaseId` partout dans `firebase-auth.js`.
4. **Mode production** (les règles seront fermées par défaut : c'est voulu, on déploie les nôtres à l'étape 9).
5. Emplacement : **`eur3 (europe-west)`** → **Créer**. Si la console ne propose que des régions simples : `europe-west1` (Belgique) ou `europe-west3` (Francfort).
   ⚠️ L'emplacement **ne peut plus être changé** ensuite.
6. **Sauvegardes planifiées : désactiver** (facultatif, et lié à la facturation).

> 🪤 **Le piège n°1 de Firebase** : le menu de gauche contient **deux bases différentes**, « Realtime Database » et « Firestore Database ». Pulse n'utilise **que Firestore**. Les deux ont un onglet « Règles », mais elles n'attendent pas le même langage :
> - Firestore → `rules_version = '2'; service cloud.firestore { … }`
> - Realtime → du **JSON** : `{ "rules": { ".read": … } }`
>
> Coller les règles de Pulse dans Realtime Database donne **« Parse error - Line 1 »**, alors que les règles sont bonnes. Vérifie l'URL : elle doit contenir `/firestore/rules`, jamais `/database/`.
>
> Si tu as créé une instance Realtime Database par erreur : **supprime-la** (onglet ⋮ → Supprimer). Inutilisée, une instance en mode test reste ouverte en lecture/écriture pendant 30 jours — une porte d'entrée inutile.

### Étape 9 · Déployer les règles et les index du dépôt
Sur ta machine, dans le dossier `pulse/` :

```bash
npm i -g firebase-tools
firebase login                                   # ouvre le navigateur
firebase use --add                               # choisis acx-pulse, alias : default
firebase deploy --only firestore:rules,firestore:indexes
```

Sans CLI, en attendant : **Firestore → onglet Règles** → tout sélectionner → supprimer → coller le contenu de `db/firebase/firestore.rules` → **Publier**. (Les index peuvent attendre : ils ne bloquent pas l'authentification.)

Le dépôt contient déjà tout : `db/firebase/firestore.rules`, `db/firebase/firestore.indexes.json`
et le `firebase.json` qui pointe dessus.

Résultat attendu : `✔ firestore: released rules firestore.rules` puis `✔ Deploy complete!`.

### Étape 10 · Vérifier les règles dans la console
**Firestore Database → onglet Règles** : tu dois voir `rules_version = '2';` et la fonction `isOwner(uid)`.
Sinon, c'est que le déploiement a échoué — recopie le contenu de `db/firebase/firestore.rules` à la main dans l'éditeur, puis **Publier**.

### Étape 11 · Semer le catalogue de ressources
Le prototype contient 12 ressources. Le plus simple aujourd'hui : **Firestore → Démarrer une collection** →
ID de collection `resources` → premier document ID `r1` → puis copier les valeurs de
`db/003_seed.sql` (colonnes → champs : `title`, `kind`, `skill`, `levelMin`, `levelMax`, `minutes`, `url`, `description`, `tier`).

> 12 documents à créer à la main, c'est fastidieux : on peut le faire en une commande quand tu veux
> (script Admin SDK ou import JSON). Ce n'est **pas bloquant** pour tester l'authentification.

---

## Partie D — Mettre le site en ligne

### Étape 12 · Déployer l'app
Toujours dans `pulse/` :

```bash
firebase deploy --only hosting
```

Résultat : une URL `https://acx-pulse.web.app`. Ouvre-la : c'est Pulse, installable, hors-ligne.
(Le `firebase.json` du dépôt déclare `public: "."`, sert `index.html` et exclut `db/`, `docs/`, `shots/`.)

### Étape 13 · Brancher `pulse.acx.ma`
1. **Build → Hosting** *(nouvelle console : Hébergement et sans serveur → Hosting)* → **Ajouter un domaine personnalisé** (*Add custom domain*).
2. Saisis `pulse.acx.ma` → **Continuer**.
3. Firebase affiche **un enregistrement TXT** (preuve de propriété) et **un A record** (le site).
4. Chez le registrar d'`acx.ma`, crée :
   - `TXT` sur `pulse` → la valeur fournie (`hosting-site=…`)
   - `A` sur `pulse` → l'IP fournie (Firebase en donne souvent deux)
5. Reviens dans Firebase → **Vérifier** (*Verify*). Propagation : 10 min à 24 h.
6. Le certificat SSL est émis automatiquement une fois le domaine validé.

**Les deux enregistrements sont obligatoires, et ils ne servent pas à la même chose :**

| Type | Nom | Valeur | Rôle |
|---|---|---|---|
| `TXT` | `pulse.acx.ma` | `hosting-site=acx-pulse` | prouver que le domaine est à toi |
| `CNAME` | `pulse.acx.ma` | `acx-pulse.web.app` | amener le trafic vers Firebase |

⚠️ Le TXT seul ne suffit pas : Firebase continue d'afficher « Enregistrements pas encore
détectés ». Vérifie les deux depuis un terminal :

```bash
nslookup -type=TXT pulse.acx.ma
nslookup -type=CNAME pulse.acx.ma
```

**Si ton hébergeur refuse le CNAME** (impossible de le créer à côté du TXT sur le même nom) :
ouvre le mode **Avancé** dans la fenêtre Firebase, il affiche deux adresses `A` à créer à la
place du CNAME — typiquement `151.101.1.195` et `151.101.65.195`. Elles cohabitent sans
problème avec le TXT.

La fenêtre Firebase garde en cache le dernier contrôle : après avoir ajouté l'enregistrement,
attends 5 à 15 min, ferme la fenêtre et rouvre-la (« Valider » relance la vérification).
Le TXT doit rester en place ensuite : Firebase le revérifie périodiquement.

> Alternative : garder Vercel. Dans ce cas, saute l'étape 12-13 et déploie avec `vercel --prod`
> (le `vercel.json` est déjà là). **Mais** il faudra ajouter le domaine Vercel dans
> *Authorized domains* (étape 5), sinon le lien magique échouera.

---

## Partie E — Brancher Pulse sur Firebase

### Étape 14 · Renseigner la config
Le dépôt contient un fichier prêt : **`firebase-config.js`**. Colle-y l'objet copié à l'étape 2
(remplace les `…`). Rien d'autre à faire.

### Étape 15 · Le parcours de connexion (déjà écrit, à activer)
Le fichier `firebase-auth.js` du dépôt contient les quatre fonctions utiles :

| Fonction | Rôle |
|---|---|
| `envoyerLien(email)` | envoie le lien magique et mémorise l'email localement |
| `finaliserConnexion()` | appelée au chargement : si l'URL contient `oobCode`, connecte l'utilisateur |
| `surConnexion(cb)` | callback quand l'utilisateur se connecte / se déconnecte |
| `deconnexion()` | sortie |

Pour l'activer dans le prototype, il reste **un branchement** (je peux le faire) :
remplacer la validation du champ email de l'étape 1 de l'onboarding par un appel à `envoyerLien()`,
et afficher « Vérifie ta boîte mail » au lieu de passer directement à l'étape 2.

### Étape 16 · Tester le lien magique
1. Ouvre `https://acx-pulse.web.app`.
2. Onboarding → saisis ton email → **Recevoir mon lien**.
3. Tu reçois un email de « Pulse » avec un bouton.
4. **Clique depuis le même navigateur** que celui où tu t'es inscrit (c'est la contrainte de Firebase :
   le lien est lié au périphérique, sinon il faut ressaisir l'email).
5. Retour sur Pulse, connecté : `Authentication → Users` montre ton compte.

> Sur `localhost`, utilise `http://localhost:8080` (le serveur de test) — `localhost` est déjà un domaine autorisé.

---

## Partie F — Dépannage (les 6 erreurs qu'on rencontre vraiment)

| Message / symptôme | Cause | Solution |
|---|---|---|
| `auth/unauthorized-continue-uri` | l'URL de retour n'est pas dans les domaines autorisés | étape 5 : ajouter le domaine exact, **sans** `https://` |
| `auth/invalid-action-code` | lien déjà utilisé, ou expiré (1 h) | renvoyer un lien |
| `auth/invalid-email` / rien ne part | l'email est mal saisi, ou le template n'a pas `%link%` | étape 6 |
| Le lien s'ouvre mais rien ne se passe | le code ne lit pas `oobCode` au chargement | étape 15 : appeler `finaliserConnexion()` au démarrage |
| Ça marche sur PC, pas sur téléphone | lien ouvert dans un autre navigateur | rouvrir le lien là où la demande a été faite, ou ressaisir l'email |
| `Missing or insufficient permissions` (Firestore) | règles non déployées | étape 9-10 |

---

## Partie G — ⚠️ La limite à connaître avant de lancer

**Sur le plan gratuit (Spark), Firebase n'envoie que 5 emails de « lien magique » par jour.**
C'est une limite récente et volontairement basse ; au-delà, l'envoi échoue silencieusement côté app.
Sur le plan **Blaze** (carte bancaire requise), la limite passe à **25 000/jour**, et les emails
d'authentification ne sont pas facturés à l'unité — le coût réel reste ~0 € à ton échelle.

Trois options, à trancher maintenant :

| Option | Coût | Quand la choisir |
|---|---|---|
| **A. Spark + 5 liens/jour** | 0 € | tests, démos, 3-4 membres |
| **B. Blaze + lien magique** | carte requise, ~0 € facturé | bêta réelle (recommandé si le lien magique est le parcours cible) |
| **C. Email + mot de passe** | 0 € (150 emails de vérification/jour) | si tu ne veux aucune carte bancaire et une bêta à 50+ membres |

Si tu retiens **C**, le parcours change à peine : même écran, on ajoute juste un champ « mot de passe »
et un lien « Mot de passe oublié ». Je peux basculer le prototype sur C en une passe.

---

## Partie H — Sécuriser la clé (5 minutes, à faire avant la mise en prod)

1. **Google Cloud Console** → APIs & Services → Credentials → clique sur la clé API `Browser key`.
2. **Restrictions relatives aux applications** → *HTTP referrers* → ajoute :
   `https://pulse.acx.ma/*`, `https://acx-pulse.web.app/*`, `http://localhost:8080/*`.
3. **Restrictions relatives aux API** → limiter à *Identity Toolkit API* + *Cloud Firestore API*.
4. (Optionnel) **App Check** avec reCAPTCHA v3 : bloque les appels venant d'un script qui n'est pas ton site.

---

## Récapitulatif des étapes

| # | Action | Où |
|---|---|---|
| 1 | Créer le projet `acx-pulse` | Console Firebase |
| 2 | Ajouter l'app Web, copier `firebaseConfig` | Console → ⚙️ Paramètres |
| 3 | Activer **Email/Password** | Authentication → Sign-in method |
| 4 | Activer **Email link (passwordless)** | idem |
| 5 | Ajouter les domaines autorisés | Authentication → Settings |
| 6 | Personnaliser l'email en français | Authentication → Templates |
| 7 | `auth.languageCode = 'fr'` | code |
| 8 | Créer Firestore (`eur3`, mode production) | Bases de données et stockage → **Firestore** (pas Realtime) |
| 9 | `firebase deploy --only firestore:rules,firestore:indexes` | terminal |
| 10 | Vérifier les règles publiées | Firestore → Règles |
| 11 | Semer `resources` (12 docs) | Firestore → Données |
| 12 | `firebase deploy --only hosting` | terminal |
| 13 | Brancher `pulse.acx.ma` | Hosting → Domaine personnalisé |
| 14 | Remplir `firebase-config.js` | dépôt |
| 15 | Activer le parcours de connexion | `firebase-auth.js` + onboarding |
| 16 | Tester le lien magique | app |
| 17 | Restreindre la clé API | Google Cloud Console |
