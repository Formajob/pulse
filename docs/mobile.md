# Passer Pulse sur mobile — PWA, stores, coûts

> Réponse courte : **oui, c'est facile** — et on peut déjà le faire aujourd'hui, gratuitement.
> Il y a trois niveaux, du plus rapide au plus « natif ». Pulse est aujourd'hui au niveau 1 (fait),
> le niveau 2 est un chantier de quelques jours, le niveau 3 est un vrai projet.

---

## Niveau 1 — PWA installable ✅ *fait*

`index.html` est maintenant une **Progressive Web App** complète :

- `manifest.webmanifest` — nom, icônes 192/512 + maskable, `display: standalone`, thème `#FF5A46`
- `sw.js` — service worker : l'app entière est mise en cache → **elle fonctionne sans réseau**, y compris en avion
- icônes générées depuis le logo (`icons/`) + `apple-touch-icon` pour iOS
- bouton **« Installer Pulse »** dans Config, qui déclenche l'invite native du navigateur

**Installation** : Android/Chrome → menu → *Installer l'application* ; iPhone/Safari → Partager → *Sur l'écran d'accueil*.
L'app s'ouvre alors en plein écran, sans barre d'URL, avec son icône — l'expérience est déjà « app ».

| | |
|---|---|
| **Coût** | **0 €** — aucune boutique, aucun compte développeur |
| **Délai** | fait |
| **Distribution** | un lien (`pulse.acx.ma`) |
| **Mises à jour** | instantanées (tu déploies, tout le monde l'a) |
| **Limites** | pas de fiche App Store / Play Store, notifications limitées sur iOS (web push OK depuis iOS 16.4 pour les apps installées), pas d'accès aux capteurs natifs |

👉 **Pour une bêta ACX (20 à 100 membres), c'est le bon niveau.** Zéro friction, zéro frais, zéro revue.

## Niveau 2 — Capacitor (l'étape recommandée pour les stores)

[Capacitor](https://capacitorjs.com) emballe **le code existant** (HTML/CSS/JS) dans une coque native
iOS + Android. On garde tout le travail sur le cercle, la bulle et les animations ; on ajoute des
capacités natives : notifications push (FCM/APNs), barre de statut, splash screen, haptique, accès au
calendrier, widgets.

```bash
npm i @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init Pulse ma.acx.pulse --web-dir=.
npx cap add ios && npx cap add android
npx cap open android    # Android Studio
npx cap open ios        # Xcode (ou build cloud : Codemagic, GitHub Actions macOS)
```

| | |
|---|---|
| **Travail estimé** | 2 à 4 jours (coque, icônes, splash, push, signature, fiches stores) |
| **Coût** | Google Play **25 $ une fois** (~250 MAD) · Apple **99 $/an** (~990 MAD/an) |
| **Délai de mise en ligne** | Android : 1 à 3 jours · iOS : 1 à 3 jours de revue |
| **Bonus** | vraies push, démarrage plus rapide, présence dans les stores (crédibilité ACX) |

### Les deux pièges à connaître avant de payer

1. **Google Play : la règle des 12 testeurs.** Un **compte personnel** créé après le 13/11/2023 doit
   faire tourner un test fermé avec **au moins 12 testeurs opt-in pendant 14 jours consécutifs** avant
   de pouvoir publier en production (si l'un se désinscrit, le compteur repart à zéro) — prévois 16–20 testeurs.
   **Un compte *organisation* (avec numéro D-U-N-S) en est exempté.** ACX étant une société, ouvrez
   directement un compte organisation : ça supprime le problème et le nom affiché est celui de la marque.
2. **Apple : la règle 4.2 « Minimum Functionality ».** Une simple page web emballée dans un WebView est
   **refusée**. Il faut de la valeur native : notifications push, mode hors-ligne, haptique, widgets,
   intégration Santé/Calendrier. Pulse a de vrais arguments (push avant chaque prière/bloc, calendrier,
   minutes d'activité) — il faudra les brancher avant de soumettre.

## Niveau 3 — React Native / Expo (si le mobile devient le cœur du produit)

Réécriture de l'interface en composants natifs : meilleure fluidité, animations 60 fps, accès complet
aux API. Mais **on repart de zéro sur toute l'UI** (le cercle SVG, la bulle, les transitions).
Compte **3 à 6 semaines**. À envisager seulement si Pulse dépasse quelques milliers d'utilisateurs
ou si l'on veut des animations vraiment natives (Reanimated, Skia).

---

## Récapitulatif des frais

| Poste | Coût | Quand |
|---|---|---|
| PWA (aujourd'hui) | **0 €** | maintenant |
| Google Play (compte organisation) | **25 $ une fois** | avant la mise en ligne Android |
| Apple Developer Program | **99 $/an** | avant TestFlight / App Store |
| Firebase (Auth + Firestore + Hosting) | **0 €** en Spark (50 k lectures + 20 k écritures/jour) | maintenant |
| WhatsApp OTP (Maroc) | **≈ 0,023 $ par code** | quand on active la vérification par numéro |
| SMS OTP (Fallback) | ≈ 0,04–0,09 $ par code | idem |
| Domaine `pulse.acx.ma` | déjà chez ACX | — |
| **Total pour être sur les deux stores** | **≈ 124 $ la 1ʳᵉ année, puis 99 $/an** | |

À l'échelle d'une bêta (300 membres actifs), Firestore reste dans le gratuit : ~40 écritures et
~200 lectures par membre et par jour → 12 000 écritures et 60 000 lectures… c'est le plafond des
lectures (50 000/jour) qui tombe en premier, autour de 250 membres actifs quotidiens. Au-delà,
Blaze (facturation à l'usage) coûte quelques dollars par mois à cette échelle.

---

## Authentification sans SMS (ta question)

L'OTP par SMS est le seul poste vraiment coûteux et contraignant (carte bancaire obligatoire chez
Firebase comme chez Supabase). Trois options, par ordre de simplicité :

### A. Email + lien magique — **gratuit, mais 5 envois/jour sur Spark**

Firebase Auth → *Email/Password* + *Email link (passwordless)*. Aucune carte, aucun coût…
mais Firebase plafonne les emails de lien magique à **5 par jour** sur le plan gratuit
(25 000/jour dès qu'un moyen de paiement est ajouté, sans facturation à l'unité à cette échelle).
Pour une bêta à 50 membres, deux choix : passer sur Blaze (carte, ~0 € facturé) ou utiliser
l'option C (mot de passe, 150 emails de vérification/jour). Détail : [`firebase-pas-a-pas.md`](firebase-pas-a-pas.md) §G.

### B. Vérification du numéro par WhatsApp — ≈ 0,023 $/code au Maroc

Le flux technique (le seul qui tienne) :

1. L'app appelle une Cloud Function `waRequestCode(phone)`.
2. La fonction génère un code à 6 chiffres, stocke son **hash + expiration** dans Firestore,
   et envoie un **template d'authentification** via la **WhatsApp Cloud API** (Meta).
3. L'app appelle `waVerifyCode(phone, code)` → la fonction vérifie, récupère/crée l'utilisateur
   Firebase, puis renvoie `admin.auth().createCustomToken(uid)`.
4. L'app fait `signInWithCustomToken(token)`.

Coûts réels : tarif Meta Maroc **0,023 $ par message d'authentification** (barème depuis le
1ᵉʳ octobre 2026, identique pour *utility* et *service*), plus les éventuels frais de ton
fournisseur (Cloud API direct = 0). Il faut aussi une **vérification Meta Business** (quelques
jours) et des **templates approuvés**. Les Cloud Functions imposent le plan **Blaze** (carte
bancaire, mais 2 M d'invocations/mois offertes).

Autres avantages : taux d'ouverture WhatsApp ≈ 90 % au Maroc, et le même canal peut servir aux
rappels du soir (template *utility*, même prix).

### C. Email + mot de passe — l'option sans carte bancaire

Même écran, un champ de plus. Firebase envoie **150 emails de vérification/jour** sur Spark, ce qui
couvre largement une bêta. C'est le repli si tu ne veux mettre aucune carte bancaire et que tu
dépasses 5 connexions par jour.

### D. SMS classique — à éviter en bêta

≈ 0,04–0,09 $ par code au Maroc, plus le même parcours de configuration. C'est 2 à 4 fois plus cher
que WhatsApp pour un taux d'ouverture plus faible.

**Ma recommandation** : lance la bêta en **email (lien magique)** — zéro coût, zéro blocage — et
ajoute la vérification WhatsApp quand tu auras tes 50 premiers membres et que tu voudras
« identifier par le numéro » comme prévu dans la doc produit.

---

## Plan proposé

| Étape | Contenu | Coût | Délai |
|---|---|---|---|
| 1 | Bêta PWA par lien (fait) — 20 à 50 membres ACX | 0 € | maintenant |
| 2 | Projet Firebase (`acx-pulse`) : Auth email, Firestore, Hosting, règles déployées | 0 € | 1 jour |
| 3 | Compte Play **organisation** + clé Apple, build Capacitor, TestFlight + test fermé | 124 $ | 1 à 2 semaines |
| 4 | Vérification WhatsApp + Cloud Functions (custom token, score, rapport du soir) | 0,023 $/code + Blaze | 1 semaine |
| 5 | Publication stores (après les 14 jours de test Android) | — | +2 à 3 semaines |
