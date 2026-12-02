-- =============================================================================
-- Pulse — 003 : catalogue de ressources (seed)
-- Mêmes identifiants que dans app.js (const RESOURCES) pour que le prototype
-- et la base parlent le même langage.
-- =============================================================================

insert into pulse.resources (id, title, kind, skill, level_min, level_max, minutes, url, description, tier) values
  ('r1',  'BBC Learning English — 6 Minute English', 'podcast', 'anglais', 'B1', 'C1', 6,
   'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
   'Un épisode par jour : écoute active, vocabulaire et transcription.', 'free'),
  ('r2',  'Test de niveau Cambridge (gratuit)', 'quiz', 'anglais', 'A2', 'C2', 15,
   'https://www.cambridgeenglish.org/test-your-english/',
   'Évalue ton niveau réel et mesure ta progression toutes les 4 semaines.', 'free'),
  ('r3',  'English with Lucy — prononciation', 'video', 'anglais', 'B1', 'C1', 12,
   'https://www.youtube.com/@EnglishwithLucy',
   'Accent britannique, expressions pro, erreurs fréquentes.', 'free'),
  ('r4',  'Rachel’s English — American accent', 'video', 'anglais', 'B1', 'C1', 10,
   'https://www.youtube.com/@rachelsenglish',
   'Travail de la prononciation et du rythme de phrase.', 'free'),
  ('r5',  'TED Masterclass — public speaking', 'formation', 'communication', null, null, 45,
   'https://www.ted.com/playlists/574/masterclass',
   'Structure d’un discours, présence, gestion du trac.', 'free'),
  ('r6',  'Drill : expliquer une idée en 60 secondes', 'exercice', 'communication', null, null, 10,
   'https://www.toastmasters.org/',
   'Méthode PREP (Point, Raison, Exemple, Point) + enregistrement au téléphone.', 'free'),
  ('r7',  'Vinh Giang — voix & impact', 'video', 'communication', null, null, 14,
   'https://www.youtube.com/@askvinh',
   'Techniques de voix, pauses et respiration pour être écouté.', 'free'),
  ('r8',  'Nike Training Club — full body 3×/sem', 'programme', 'workout', null, null, 45,
   'https://www.nike.com/ntc-app',
   'Programme guidé, séances de 30 à 45 min, sans matériel ou presque.', 'free'),
  ('r9',  'MadFit — séances courtes', 'video', 'workout', null, null, 20,
   'https://www.youtube.com/@MadFit',
   'Séances 15–30 min à la maison, idéales les jours chargés.', 'free'),
  ('r10', 'Protocole étirements 10 min', 'guide', 'workout', null, null, 10,
   'https://www.nike.com/ntc-app',
   'Routine du soir pour la récupération et le sommeil.', 'free'),
  ('r11', 'Atomic Habits — fiche de mise en œuvre', 'methode', 'habitudes', null, null, 12,
   'https://jamesclear.com/atomic-habits',
   'Empiler les habitudes sur des déclencheurs existants.', 'free'),
  ('r12', 'Deep Work — planification par blocs', 'methode', 'business', null, null, 15,
   'https://calnewport.com/books/deep-work/',
   'Définir 1 priorité par bloc, protéger 2 blocs de 50 min.', 'free')
on conflict (id) do update set
  title       = excluded.title,
  kind        = excluded.kind,
  skill       = excluded.skill,
  level_min   = excluded.level_min,
  level_max   = excluded.level_max,
  minutes     = excluded.minutes,
  url         = excluded.url,
  description = excluded.description,
  tier        = excluded.tier;

-- Catalogue « Pulse+ » (payant) : à étoffer lors de la phase de curation.
insert into pulse.resources (id, title, kind, skill, level_min, level_max, minutes, url, description, tier) values
  ('p1', 'Parcours B2 → C1 en 90 jours', 'parcours', 'anglais', 'B2', 'C1', 90,
   'https://pulse.acx.ma/plus/anglais-b2-c1',
   '12 semaines, 3 séances/semaine, quiz de niveau toutes les 4 semaines.', 'plus'),
  ('p2', 'Programme force & mobilité 12 semaines', 'programme', 'workout', null, null, 45,
   'https://pulse.acx.ma/plus/force-12-semanes',
   'Progression charge/durée, test de départ et test final.', 'plus')
on conflict (id) do nothing;
