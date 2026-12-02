# Pulse — note de cadrage produit
**pulse.acx.ma · « Ta journée. Ton niveau. »**
Un produit **ACX** · prototype + spécifications · décembre 2026

---

## 1. Le nom

**Nom retenu : Pulse** — `pulse.acx.ma`
**Baseline : « Ta journée. Ton niveau. »**

*Pulse* = le pouls. Un mot court, international (identique en FR et en EN), qui dit exactement ce que le produit mesure : **le rythme de ta journée**. Il a trois lectures qui se renforcent :
- **le pouls de la journée** : le cercle bat doucement, comme un cœur qui tourne ;
- **le pouls de la progression** : un score quotidien, une série, une moyenne 7 jours ;
- **l'impulsion** : une tâche qui sort du cercle, un « Fait » qui envoie les confettis — le produit réagit, il est vivant.

Le nom est court, il tient dans une icône d'app mobile, et il est **déjà installé dans le prototype** : `const APP = { name:'Pulse', domain:'pulse.acx.ma', brand:'ACX' }` — une seule ligne à changer pour rebaptiser l'app entière (écran d'accueil, onboarding, en-têtes, footer).

**Candidats examinés (tous en 1–2 syllabes) :**

| Nom | Sous-domaine | Ce qu'il dit | Statut |
|---|---|---|---|
| **Pulse** | `pulse.acx.ma` | Le rythme, le battement, l'impulsion | **Retenu** : court, bilingue, raconte le cercle qui bat et l'énergie du produit |
| EVO | `evo.acx` | Évolution, niveau supérieur | Écarté (nom précédent) : plus « promesse », moins « rythme » |
| ARC | `arc.acx` | La courbe du jour + la trajectoire | Très fort visuellement (logo = un arc) ; mot courant, à vérifier côté marque |
| YALLA | `yalla.acx` | « Go ! » en darija | Énergie et identité marocaine, très viral, moins « produit pro » |
| APEX | `apex.acx` | Le sommet, la performance | Le plus premium, mot courant |
| GRIT | `grit.acx` | La ténacité qui fait progresser | Symbolique puissante, son plus rugueux |

> Le sous-domaine `pulse.acx.ma` s'installe en un CNAME chez le registrar ACX ; aucune dépendance à une place de marché. Le nom est centralisé dans `APP` : carte de visite, e-mail d'invitation, rapport quotidien et en-tête utilisent la même source.

**Positionnement en une phrase :** Pulse transforme ta journée en trajectoire — il place tes tâches dans tes vraies disponibilités, y greffe les ressources qui font monter tes compétences, et mesure ce que tu accomplis pour que chaque journée pousse ton profil d'un niveau.

**Ce qui différencie Pulse :** les concurrents (Notion, Todoist, TickTick, Habitica, Motion) sont soit des listes, soit des agendas, soit des jeux d'habitudes. Pulse part de **l'objectif** (anglais B2→C1, forme, prise de parole), en déduit **les blocs de la journée**, propose **la ressource du jour**, et **prouve la progression** (cercle + suivi + rapport). L'unité de valeur n'est pas la tâche cochée, c'est **le profil qui monte**.

### 1.2 Identité visuelle — direction « punchy »

Le prototype est passé d'une direction ivoire/serif à une identité plus **contrastée, colorée et « app mobile »** :

- **Logo** : un **arc** blanc sur carré à dégradé chaud `#FFAE33 → #FF4D5A` (la courbe du jour + l'ascension).
- **Typographie** : sans-serif en graisse 700–800, interlettrage serré (`-0.035em`) ; le score du jour en 58 px est le point focal de l'écran.
- **Palette des blocs — courbe chromatique v4** (une teinte = une famille de blocs, tenue dans toute l'app) :
  routine `#F5A623` (ambre) · travail `#3B4FBF` (bleu profond) · anglais `#4B63E8`/`#6A4BE0` (indigo/violet) ·
  prières `#2F9E68` (vert) · repas `#C98246` (argile) · sport `#F2603C` (corail) · communication `#C238B0` (magenta) ·
  ressources/focus `#0E8F84` (teal) · pause `#7CB518` (lime) · admin/journal `#8892FF`/`#9AA3AE`.
  Le travail, plus gros bloc de la journée, porte le bleu profond : c'est lui qui donne le rythme visuel du cercle.
- **Trois états lisibles au premier regard** : *fait / passé* (couleur conservée, 90 % d'opacité) · *manqué* (même teinte + **hachures** diagonales) · *à venir* (couleur pleine, légèrement plus claire). Le hachurage est le seul signal « raté » du cercle : pas de rouge agressif.
- **Dégradés réservés à l'action** : bouton primaire (encre → indigo), onglet actif, barre « aujourd'hui » du graphe. Le reste est plat : l'énergie visuelle est concentrée sur ce qui compte.
- **Détails « punchy »** : pastilles de légende teintées par bloc, cartes de stats avec halo coloré, filets de couleur sur les alertes, badges pleins.
- **Fond** : ivoire chaud avec trois halos radiaux (ambre / indigo / corail) — du relief sans bruit.

## 2. Persona de référence (celui du prototype)

**Yasmine, 29 ans, Casablanca — profil « équilibré »**
- Objectif 1 : **anglais professionnel, B2 → C1 en 3 mois** (parler en réunion sans hésiter)
- Objectif 2 : **forme & énergie, 3 séances/semaine** (full body)
- Objectif 3 : **communication & impact, 6 semaines** (prise de parole structurée)
- Journée : réveil 06:30, coucher 22:30, tranches libres : matin, fin de matinée, midi, 17–19 h, soirée
- Douleur actuelle : « je sais ce que je dois faire, mais ma journée ne ressemble jamais à mes objectifs »

Le prototype est **pré-rempli avec ce profil** (bouton « Remplir l'exemple ») pour que la démo raconte une histoire réelle dès la première seconde.

---

## 3. Parcours d'inscription — 9 étapes (implémenté)

L'objectif est de **rassembler le maximum d'informations dès l'inscription** pour que la journée soit réellement personnalisée (et non un modèle générique).

| # | Étape | Ce qu'on demande | Ce que ça produit |
|---|---|---|---|
| 1 | **Identité** | Prénom, nom, **téléphone** (OTP SMS), **email** (rapports), **ville** | Compte + horaires de prière de la ville |
| 2 | **Rythme & sommeil** | Heure de réveil, heure de coucher, chronotype (matin / variable / soir) | Bornes du cercle + durée de nuit calculée |
| 3 | **Travail / études** | Intitulé, jours travaillés, début, fin, pause déjeuner (début/fin) | Blocs de travail non négociables, découpés autour du reste |
| 4 | **Prières** | Activation, 5 prières (Fajr, Dhuhr, Asr, Maghrib, Isha) avec **heure ajustable** et durée | Blocs de prière + découpe automatique du travail |
| 5 | **Repas** | Petit-déjeuner, déjeuner, dîner : heure + activation | Blocs protégés (jamais écrasés) |
| 6 | **Sport** | Créneau (heure, durée) + jours d'entraînement | Bloc « salle de sport » + alimente l'objectif Forme |
| 7 | **Objectifs** | 4 objectifs catalogue, **niveau actuel** (A2 → C1, Débutant → Avancé) et **échéance** (1/2/3/6/12 mois) | Anneaux de progression, cibles hebdo, alertes d'échéance |
| 8 | **Blocs d'apprentissage** | 8 blocs (routine, anglais, pause, admin, deep work, communication, anglais du soir, journal) + **tâches personnalisées** | Blocs flexibles placés par le moteur |
| 9 | **Récapitulatif** | Synthèse complète, modifiable avant validation | Génération animée → cercle du jour |

Un bouton **« Remplir l'exemple »** (profil Yasmine, Casablanca) permet de voir le résultat en 2 clics pendant une démo commerciale.

**Après l'inscription**, tout reste modifiable dans l'onglet **Config** : heures, jours, prières, repas, sport, blocs, et **ajout de blocs ou d'objectifs à tout moment** (modales dédiées).

## 4. Le cercle du jour — la signature visuelle

**Un anneau = une journée.** Chaque bloc planifié est un segment coloré avec une icône ; le temps libre reste en pointillé clair (il fait partie du design, il n'est pas « un trou »).

- **Couleur + icône par type de bloc** : routine (ambre, soleil), anglais (indigo, livre), deep work (teal, laptop), pause (sauge, café), communication (prune, micro), déjeuner (argile, bol), workout (corail, haltère), journal (ardoise, lune).
- **Au centre (résumé condensé)** : score du jour en %, *x / y tâches*, et **prochain bloc** avec son horaire. C'est la règle « info condensée sur le cercle, détail au besoin ».
- **Clic sur un segment → une bulle sort de la partie cliquée.** Le segment **se détache du cercle** (translation radiale de 7 unités + scale + halo de sa propre couleur), le reste de l'anneau s'estompe, et une **bulle ancrée** apparaît à côté : elle « éclot » depuis le segment (scale 0,38 → 1,035 → 1, origine de transformation placée sur la pointe), sa **pointe est colorée à la teinte du bloc** et se cale à la hauteur exacte du segment cliqué. Le cercle **s'écarte** (max-width animée) pour lui laisser la place, et la bulle suit le mouvement image par image.
  Contenu de la bulle : bloc + horaire + durée, barre de progression, **tâches cochables** (la coche prend la couleur du bloc), ressource suggérée, compteur *x/y* et bouton « Tout fait ». Fermeture par la croix, par un second clic sur le segment, par `Échap`, ou en changeant d'onglet. Sur mobile la bulle se glisse **sous le cercle** (dans le flux, la carte s'allonge) et la page défile doucement jusqu'à elle.
- **Le cercle bat** : animation `pulseBeat` de 4,4 s — deux battements légers (×1,016 puis ×1,011) puis un repos, comme un pouls. Neutralisée si `prefers-reduced-motion`.
- **Détail du segment** (ancien panneau latéral) : (scale + trait épaissi + ombre), le reste s'atténue, et le **panneau de détail glisse** à droite : horaire, durée, tâches cochables, ressource suggérée, actions « tout marquer fait » / « reporter ».
- **Anneau intérieur** : arc de progression du score.
- **Graduations toutes les heures, libellés toutes les 2 h** (`06h…22h` en clair sur fond ivoire, chiffres tabulaires) : on se repère sans lire, même sur un écran de 390 px. Les heures de nuit restent hors anneau pour garder des secteurs lisibles.
- **Cartes « tâches dépassées » en haut à droite du cercle** (2 maximum + « +N autre(s) dans la liste du jour ») : chaque carte montre l'heure, le bloc, la tâche oubliée et deux boutons **Fait / Non**. « Fait » → coche, score + confettis, le secteur passe en « fait », la carte suivante remonte. « Non » → la tâche est marquée *skipped* (elle sort des rappels, reste comptée dans le total). C'est le rattrapage en un tap, sans quitter l'accueil.
- **Ligne de synthèse** sous le cercle : `6 h 30 planifiées · 9 h 30 libres · 16 min réalisées`.
- **Repère de l'heure actuelle** : une **aiguille** part de l'anneau intérieur, traverse le bandeau et se termine par un **point pulsant** (halo animé en SMIL, 2,6 s) exactement positionné sur l'heure courante. Elle pivote en douceur (transition 1,2 s) et se met à jour toutes les 30 s ; le bloc **en cours pulse** légèrement. Le centre affiche `18:31 · Suivant · Prière · Isha 19:05`.
- **Segments en secteurs pleins** (et non en traits épais) : indispensable dès qu'une journée contient 15 à 20 blocs (travail découpé, prières de 15 min, repas, sport) — pas de chevauchement des extrémités, arêtes nettes, icône affichée seulement si le secteur est assez large.
- **Animations** : tracé des segments en cascade au premier affichage (`segIn`, 45 ms/segment), coche animée (stroke-dashoffset), panneau en slide-up, tâches en stagger, survol qui éclaircit le secteur, sélection qui lève le secteur (échelle + liseré blanc + ombre).
- **Liste du jour repensée** (sous le cercle) : 2 colonnes sur desktop, 1 sur mobile. Chaque ligne = barre de couleur du bloc, heure, libellé, progression `x/y`, marque d'état (✔ fait · ✕ manqué · point pulsant live pour le bloc en cours) et fond teinté pour les blocs en retard. La ligne sélectionnée passe en encre foncée et pilote le panneau de détail.
- **Animation de félicitation** : 22 confettis + toast « Bloc terminé » quand une tâche est cochée ; 56 confettis + « Objectif atteint » (niveau qui monte, objectif hebdo atteint) pour les moments forts. Le score s'incrémente en compteur animé, et les confettis sont neutralisés si l'utilisateur a `prefers-reduced-motion`.
- **Mobile = priorité** : barre d'onglets **fixe en bas** (icône + libellé, pastille encre pour l'onglet actif), en-tête du cercle empilé, cartes de rappel en carrousel horizontal, liste du jour sur une colonne, toasts positionnés au-dessus de la barre, marges de 12 px et cibles tactiles ≥ 40 px.

> Choix de design : **ivoire chaud + encre**, titres sans-serif très gras, couleurs franches par bloc, dégradés chauds réservés aux actions. Objectif : lisible et « app », pas « dashboard d'analytics ».

---

## 5. Le moteur de répartition (cœur produit)

Entrées : sommeil (réveil/coucher), **travail** (jours, début, fin, pause), **prières** (5 horaires + durée), **repas** (3 horaires), **sport** (jours, heure, durée), blocs flexibles choisis (+ durées), et la date du jour.

**1. Chaîne de priorité des blocs fixes**
`prières > repas > sport > travail`

**2. Résolution des conflits sans chevauchement**
- un bloc de priorité plus faible est **décalé** après le bloc prioritaire (ex. salle de sport à 18:30 qui tombe sur Isha 19:05 → déplacée à 19:20) ;
- s'il reste une collision sur un bloc long, il est **découpé** (les miettes < 20 min sont supprimées) ;
- le **travail est toujours découpé** autour des prières, repas et sport (ex. « Travail — matin 09:00–12:35 », « Travail — après-midi 14:00–15:10 »).

**3. Placement des blocs flexibles**
Complément de la journée (réveil → coucher) moins tous les blocs fixes → on place chaque bloc flexible dans le premier trou où il tient, au plus près de son heure préférée, avec **10 min de respiration** entre blocs.

**4. Blocs qui ne rentrent pas**
Ils ne sont jamais supprimés silencieusement : une **alerte** les nomme (« 1 bloc ne rentre pas aujourd'hui · Anglais du soir »), et le membre peut alléger ou décaler depuis Config.

**5. Recalcul immédiat**
Toute modification de configuration relance le moteur et affiche « Journée recalculée · n blocs ». Les cases déjà cochées sont conservées.

### 5.2 Configuration & personnalisation (onglet Config)

Tout est modifiable, à tout moment :

- **Sommeil** : réveil, coucher, durée de nuit calculée.
- **Travail / études** : activation, intitulé libre (Bureau, Cours, Freelance…), début, fin, pause, **jours travaillés** (L→D).
- **Prières** : activation, **ville** (Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir, Paris, Autre — horaires indicatifs d'hiver, ajustables), heure de chaque prière, durée.
- **Repas** : heure + activation de chaque repas.
- **Sport** : activation, lieu/type, heure, durée, **jours d'entraînement**.
- **Blocs d'apprentissage** : activation des 8 blocs + **ajout de blocs personnalisés** (intitulé, heure souhaitée, durée) — le moteur les place au plus près de l'heure demandée.
- **Objectifs** : ajout (intitulé, compétence, sessions/semaine, échéance), suppression, log de session.
- **Rappels** : matin, bloc suivant, **prières**, revue du soir, rapport quotidien, résumé hebdo.

> V1 : horaires de prière calculés astronomiquement selon la position et la date (méthode Habous / MWL au choix), synchronisation calendrier, et proposition automatique d'allègement quand la journée dépasse un seuil de charge.

## 6. Suivi, alertes, rapports

**Suivi (écran « Suivi »)**
- Score du jour, **série** (jours consécutifs ≥ 55 %), moyenne 7 jours avec ligne de référence, blocs complets.
- Graphe 7 jours + **historique** table (jour, tâches, score, statut : Excellent / Correct / À rattraper).

**Bandeau haut de l'écran « Aujourd'hui »** — deux cartes côte à côte au-dessus du cercle :
- **à gauche, Alertes du jour** (3 max, pastille de couleur) : bloc en cours / prochain bloc, blocs passés non terminés, objectif en retard, blocs qui ne rentrent pas dans la journée, série en cours ;
- **à droite, Suivi** : score du jour, série, moyenne 7 jours, **prochaine échéance (J-…)** et un **sparkline 7 jours** (la barre du jour en dégradé).

**Alertes (règles)** — hiérarchisées :
1. prochain bloc & horaire,
2. bloc(s) passé(s) non terminé(s) + suggestion de rattrapage,
3. objectif en retard sur sa cible hebdomadaire, série en cours, journée ≥ 80 % → invite à envoyer le rapport.

**Rapport & email**
- Génération d'un **rapport texte** structuré : résumé du jour, objectifs (x/y sessions, échéance, % global), points d'attention, prochain bloc.
- Aperçu en modale puis **« Confirmer l'envoi »** → en production : email transactionnel (Resend / Postmark) à 21:00 + résumé hebdomadaire le dimanche.
- Rappels configurables dans « Réglages » : rappel du matin, bloc suivant, revue du soir, rapport quotidien, résumé hebdo.

---

## 7. Ressources & progression par compétence

Chaque bloc est **relié à une compétence**, et chaque compétence a sa bibliothèque de ressources filtrée par niveau et objectif :

| Compétence | Types de ressources (dans le prototype) |
|---|---|
| Anglais | Podcast BBC *6 Minute English*, test de niveau Cambridge, YouTube *English with Lucy*, *Rachel's English* |
| Communication | TED Masterclass, drill « expliquer en 60 s » (méthode PREP), Vinh Giang |
| Sport | Nike Training Club (programme 3×/sem), MadFit, protocole étirements 10 min |
| Habitudes / Focus | Atomic Habits, Deep Work |

- Bouton **« Ouvrir »** (lien externe) et **« Marquer fait »** → la ressource validée **alimente le suivi** et peut apparaître dans le rapport email.
- Une **ressource suggérée** apparaît directement dans le détail du bloc (ex. bloc Routine → Atomic Habits).
- V2 : bibliothèque alimentée par un LLM + curation humaine, recommandation **selon le niveau mesuré** (quiz de niveau → ajustement automatique des ressources), et quiz intégrés dans l'app (pas de sortie).

---

## 8. Architecture technique cible

**Web d'abord, sous-domaine ACX, mobile ensuite (non bloquant).**

| Couche | Choix | Notes |
|---|---|---|
| Front | **Next.js (App Router) + TypeScript + Tailwind** | Le prototype HTML est déjà la maquette haute fidélité : composants à porter 1:1 (`DayCircle`, `BlockDetail`, `GoalCard`, `ResourceCard`, `Onboarding`). |
| Hébergement | **Vercel** | `pulse.acx.ma` → CNAME `cname.vercel-dns.com` ; `www.pulse.acx.ma` → redirection. SSL auto. |
| Auth | **Supabase Auth — téléphone OTP (SMS)** + email | Fournisseur SMS : Twilio / Vonage. Session persistée, magic link email en secours. |
| Données | **Supabase Postgres + RLS** | 1 politique = 1 membre ne voit que ses lignes (`auth.uid()`). |
| Rappels | **Web Push (PWA)** via service worker + table `reminders` + cron Vercel | Fallback : email. V2 : WhatsApp Business API (très pertinent au Maroc). |
| Emails | **Resend** (ou Postmark) + React Email | Rapport quotidien 21:00, hebdo dimanche, via cron Vercel. |
| PWA | manifest + service worker + `display: standalone` | Installable dès le MVP, gros gain de rétention sans store. |
| Mobile V2 | **React Native (Expo)** ou Capacitor sur le même backend | Le design est déjà responsive ; notifications push natives. |
| Analytics | PostHog (events produit) + Sentry | KPIs ci-dessous. |

### Modèle de données (extrait SQL)

```sql
-- membres (profil applicatif, lié à auth.users)
create table members (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null,
  phone text not null,
  email text not null,
  timezone text not null default 'Africa/Casablanca',
  wake_at time not null default '06:30',
  sleep_at time not null default '22:30',
  report_hour time not null default '21:00',
  created_at timestamptz default now()
);

-- objectifs + horizon
create table goals (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  skill text not null,                    -- anglais | workout | communication | ...
  title text not null,
  target_level text,                      -- ex. 'C1'
  weekly_target int not null default 3,   -- sessions/semaine
  horizon date not null,                  -- échéance
  global_progress int not null default 0, -- %
  status text not null default 'active'
);

-- journée type : sommeil, travail, prières, repas, sport
create table day_templates (
  member_id uuid primary key references members(id) on delete cascade,
  city text not null default 'Casablanca',
  work_enabled boolean not null default true,
  work_label text default 'Travail',
  work_start int, work_end int,           -- minutes depuis minuit
  work_break_start int, work_break_end int,
  work_days int[] not null default '{1,2,3,4,5}',
  prayers_enabled boolean not null default true,
  prayer_duration int not null default 15,
  gym_enabled boolean not null default true,
  gym_label text default 'Salle de sport',
  gym_time int, gym_duration int default 60,
  gym_days int[] not null default '{1,3,5}',
  updated_at timestamptz default now()
);

create table prayers (
  member_id uuid not null references members(id) on delete cascade,
  key text not null check (key in ('fajr','dhuhr','asr','maghrib','isha')),
  at_min int not null, enabled boolean not null default true,
  primary key (member_id, key)
);

create table meals (
  member_id uuid not null references members(id) on delete cascade,
  key text not null check (key in ('breakfast','lunch','dinner')),
  at_min int not null, duration int not null default 45, enabled boolean not null default true,
  primary key (member_id, key)
);

-- tranches de disponibilité libres déclarées
create table availability_slots (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  weekday int,                            -- null = tous les jours
  start_min int not null,
  end_min int not null
);

-- blocs (instances planifiées par jour)
create table day_blocks (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  day date not null,
  kind text not null,                     -- routine | anglais | deepwork | work | prayer | meal | gym | custom
  skill text,
  label text not null,
  icon text, color text,
  start_min int not null, end_min int not null,
  locked boolean not null default false,  -- true = bloc fixe (travail, prière, repas, sport)
  status text not null default 'planned'  -- planned | done | partial | skipped
);

-- tâches d'un bloc + validation par le membre
create table block_tasks (
  id uuid primary key default gen_random_uuid(),
  block_id uuid not null references day_blocks(id) on delete cascade,
  label text not null,
  minutes int
);
create table task_checks (
  task_id uuid references block_tasks(id) on delete cascade,
  member_id uuid references members(id) on delete cascade,
  done_at timestamptz default now(),
  primary key (task_id, member_id)
);

-- ressources & progression
create table resources (
  id uuid primary key default gen_random_uuid(),
  skill text, level_min text, level_max text,
  title text, description text, url text,
  type text,        -- podcast | video | quiz | guide | programme
  minutes int, is_curated boolean default true
);
create table resource_completions (
  resource_id uuid references resources(id) on delete cascade,
  member_id uuid references members(id) on delete cascade,
  done_at timestamptz default now(),
  primary key (resource_id, member_id)
);

-- rappels & rapports
create table reminders (
  id uuid, member_id uuid, kind text,      -- morning | next_block | evening | weekly
  at_time time, channel text default 'push', enabled boolean default true
);
create table reports (
  id uuid, member_id uuid, day date, channel text,
  sent_at timestamptz default now(), payload jsonb
);
```

Row Level Security sur les 9 tables : `member_id = auth.uid()`.

### Sous-domaine & déploiement
1. Vercel : projet `pulse`, domaine `pulse.acx.ma` (CNAME chez le registrar ACX).
2. Supabase : projet `pulse-prod` + `pulse-staging`, migrations via CLI, OTP SMS activé.
3. Cron : `/api/cron/daily-report` 21:00 Africa/Casablanca ; `/api/cron/weekly` dimanche 18:00.
4. Environnements : `staging.pulse.acx.ma` protégé par mot de passe pour les retours internes ACX.

---

## 9. Roadmap 90 jours

**S0 — Cadrage (2 semaines)**
Validation du nom & de la promesse, tests utilisateurs sur le prototype (10 entretiens), figer les 8 blocs standards, valider le modèle de données.

**S1 — MVP utilisable (4 semaines)**
Auth téléphone OTP + email · onboarding 5 étapes · moteur de répartition v1 · cercle + détail + validation des tâches · écran Suivi (score, série, historique) · 20 ressources curées · PWA installable.

**S2 — Boucle de valeur (4 semaines)**
Rapports email quotidien/hebdo · rappels push (matin, bloc suivant, revue du soir) · objectifs avec échéance et cible hebdo · alertes de retard · quiz de niveau anglais (ajuste les ressources).

**S3 — Rétention & premium (4 semaines)**
Séries & jalons, rapport hebdo visuel, ré-optimisation glissante de la journée, « rattraper un bloc en 10 min », invitation d'un ami / accountability pair, version mobile (Capacitor) si la demande le justifie.

**V2 (au-delà)** — coach IA conversationnel (« j'ai 25 min, qu'est-ce que je fais ? »), synchronisation calendrier (Google/Outlook), WhatsApp Business, parcours multi-compétences (finance, leadership), espace coach ACX pour suivre des cohortes.

---

## 10. KPIs de succès

| Étape | KPI | Cible |
|---|---|---|
| Onboarding | % de membres qui terminent les 5 étapes | ≥ 70 % |
| Activation | % qui valident ≥ 3 tâches dans les 24 h | ≥ 55 % |
| Habitude | jours actifs / semaine | ≥ 4 |
| Rétention | J30 | ≥ 35 % |
| Preuve de valeur | progression d'objectif déclarée à 30 jours | ≥ 60 % des membres |
| Rapports | taux d'ouverture de l'email quotidien | ≥ 45 % |
| Premium | conversion freemium (V1) | 6–10 % |

**Modèle** : gratuit (3 blocs, 1 objectif, rapport hebdo) → **Pulse+ 49 MAD/mois** (blocs illimités, objectifs illimités, rapports quotidiens, ressources par niveau, WhatsApp) → offre ACX entreprises (cohortes, tableau de bord coach).

---

## 11. Ce que contient le prototype

`pulse-app.html` — fichier autonome (aucune dépendance, aucun réseau requis) :
- onboarding complet 5 étapes avec validation et **tâches personnalisées**,
- génération animée de la journée + moteur de répartition réel,
- **cercle interactif** (segments cliquables, agrandissement, panneau de détail, icônes, animations),
- validation des tâches, score, série, alertes hiérarchisées,
- **cartouches de rattrapage** (Fait / Non) au-dessus du cercle + **confettis** de félicitation,
- objectifs avec anneaux de progression et échéances,
- bibliothèque de ressources filtrable + validation,
- suivi (graphe 7 jours, historique, rapport email avec aperçu et envoi simulé),
- réglages (rappels, profil, refaire l'onboarding, réinitialiser),
- persistance locale (les données survivent au rechargement),
- **responsive priorité mobile** : barre d'onglets fixe en bas, accueil réorganisé pour 390 px.

**Limites assumées du prototype** : pas de backend (données locales), envoi d'email simulé, OTP SMS simulé, ressources statiques, pas de multi-jours réel (historique de démonstration).

---

### 11.1 Ce qui a changé en v5 (dernière itération)

| Axe | Avant | v5 |
|---|---|---|
| Nom | EVO (`evo.acx`) | **Pulse** (`pulse.acx.ma`), nom centralisé dans `APP` |
| Clic sur un segment | sélection + panneau latéral + ligne noircie dans la liste | **bulle ancrée** qui éclot du segment (pointe colorée, suit le cercle), le segment se détache et le reste s'estompe |
| Cercle | statique | **battement de pouls** (2 battements / 4,4 s), coupé si `prefers-reduced-motion` |
| Colonne de droite | panneau de détail | **objectifs en cours** (anneaux + logger) + « Ma journée type » |
| Liste du jour | ligne sélectionnée en encre noire | sélection discrète (filet de couleur + ombre), la bulle porte le détail |

### 11.2 Ce qui a changé en v4

| Axe | Avant | v4 |
|---|---|---|
| Couleurs du cercle | teintes proches, travail en ardoise terne | courbe chromatique franche, travail en **bleu profond**, 3 états (fait / manqué hachuré / à venir) |
| Repérage horaire | libellés 9h, 12h, 15h, 18h, 21h | graduations horaires + **libellés toutes les 2 h de 06h à 22h** |
| Rattrapage | liste du jour uniquement | **cartes « tâches dépassées » en haut à droite du cercle** avec Fait / Non |
| Liste du jour | lignes uniformes | 2 colonnes, barre de couleur, marque d'état, ligne live, sélection encre |
| Récompense | petit toast | **confettis** + toast large (tâche, objectif) + score animé |
| Mobile | onglets en haut, débordements | **barre d'onglets fixe en bas**, en-tête empilé, carrousel de rappels, 1 colonne |

---

## 12. Risques & parades

| Risque | Parade |
|---|---|
| Sur-planification → abandon | Plafond de blocs (max 6/jour en V1), « journée allégée » en un clic, 10 min de respiration obligatoires |
| Le cercle devient une jauge culpabilisante | Score = progression, jamais de rouge agressif ; message de rattrapage plutôt que de sanction |
| Contenu de ressources insuffisant | Curation manuelle des 20 meilleures ressources par compétence + quiz intégrés avant l'ouverture du catalogue LLM |
| Complexité du moteur de répartition | v1 volontairement glouton et explicable ; l'utilisateur peut déplacer un bloc à la main |
| Adoption mobile | PWA dès le MVP (installable, push), Capacitor/Expo seulement si les données le justifient |
