'use strict';
/* =========================================================================
   Pulse — prototype ACX · pulse.acx.ma
   Journée personnalisée (travail, prières, repas, sport, apprentissages),
   cercle animé avec repère de l'heure actuelle, alertes + suivi en haut.
   Front-only : aucune dépendance externe.
   ========================================================================= */

/* ---------- 1. Icônes ---------- */
const ICONS = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  book:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v14H5.5A1.5 1.5 0 0 0 4 18.5z"/><path d="M4 18.5V21h15"/><path d="M8 7h7"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
  dumbbell:'<path d="M6.5 6.5v11M3 9v6M17.5 6.5v11M21 9v6M6.5 12h11"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3M8 21h8"/>',
  coffee:'<path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 9h2.5a2.5 2.5 0 0 1 0 5H16"/><path d="M4 21h12"/>',
  bowl:'<path d="M3 11h18"/><path d="M4 11a8 8 0 0 0 16 0"/><path d="M8 7c0-1.4 1-1.9 1-3M12 7c0-1.4 1-1.9 1-3M16 7c0-1.4 1-1.9 1-3"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  mosque:'<path d="M3.5 20.5V11a8.5 8.5 0 0 1 17 0v9.5"/><path d="M12 2.5v2.2"/><path d="M9.6 20.5V17a2.4 2.4 0 0 1 4.8 0v3.5"/><path d="M2 20.5h20"/>',
  briefcase:'<rect x="3" y="7.5" width="18" height="12" rx="2.2"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5"/><path d="M3 13h18"/>',
  inbox:'<path d="M4 13h4l1.5 2.5h5L16 13h4"/><path d="M4 13V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7"/><path d="M4 13v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  check:'<path d="M4 12.5l5 5L20 6.5"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  flame:'<path d="M12 3c3.5 4 5 6.5 5 9.5a5 5 0 0 1-10 0C7 10 8.5 8 8.5 8S9 10 10 10.5C10 9 10.5 6.5 12 3z"/>',
  spark:'<path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7z"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  phone:'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 19h3"/>',
  download:'<path d="M12 3v12"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 20h16"/>',
  mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.5 2"/>',
  headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.6" y="14" width="4.4" height="7" rx="2.1"/><rect x="17" y="14" width="4.4" height="7" rx="2.1"/>',
  utensils:'<path d="M7 2.8v8a2.2 2.2 0 0 0 4.4 0v-8"/><path d="M9.2 11v10.2"/><path d="M16.5 2.8c2.2 1 3 3 3 5.2s-.9 3.4-3 3.4v9.8"/>',
  trophy:'<path d="M8 3.5h8v5.2a4 4 0 0 1-8 0z"/><path d="M8 5.6H5.2v1.8a3 3 0 0 0 3 3M16 5.6h2.8v1.8a3 3 0 0 1-3 3"/><path d="M12 12.9v3.6M9.2 20.5h5.6M10 17.5h4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  send:'<path d="M4 12l16-7-7 16-2.6-6.4z"/>',
  chart:'<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
  drag:'<path d="M8 7 4 12l4 5M16 7l4 5-4 5M4 12h16"/>',
  pin:'<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  minus:'<path d="M5 12h14"/>',
  trash:'<path d="M4 7h16M9 7V5h6v2M6.5 7l1 13h9l1-13"/><path d="M10 11v6M14 11v6"/>',
  edit:'<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>'
};
function icon(name, size){
  const s = size || 20;
  return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||ICONS.spark)+'</svg>';
}
function brandMark(){
  return '<div class="mark"><svg viewBox="0 0 24 24" width="22" height="22" fill="none">' +
    '<path d="M4.2 18.4A8.6 8.6 0 0 1 19.2 10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' +
    '<circle cx="19.4" cy="7.6" r="2.5" fill="#fff"/></svg></div>';
}

/* ---------- 2. Constantes produit ---------- */
const APP = { name:'Pulse', tagline:'Ta journée. Ton niveau.', domain:'pulse.acx.ma', brand:'ACX' };
const DAYS = [{i:1,l:'Lun'},{i:2,l:'Mar'},{i:3,l:'Mer'},{i:4,l:'Jeu'},{i:5,l:'Ven'},{i:6,l:'Sam'},{i:0,l:'Dim'}];
const PRAYERS = [
  { k:'fajr',    l:'Fajr',    icon:'moon' },
  { k:'dhuhr',   l:'Dhuhr',   icon:'sun' },
  { k:'asr',     l:'Asr',     icon:'sun' },
  { k:'maghrib', l:'Maghrib', icon:'sun' },
  { k:'isha',    l:'Isha',    icon:'moon' }
];
/* horaires indicatifs (hiver) — ajustables par le membre */
const CITY_PRESETS = {
  Casablanca: { fajr:370, dhuhr:755, asr:910, maghrib:1065, isha:1145 },
  Rabat:      { fajr:368, dhuhr:754, asr:908, maghrib:1063, isha:1143 },
  Marrakech:  { fajr:362, dhuhr:760, asr:918, maghrib:1072, isha:1152 },
  Tanger:     { fajr:378, dhuhr:750, asr:900, maghrib:1055, isha:1135 },
  'Fès':      { fajr:372, dhuhr:756, asr:912, maghrib:1066, isha:1146 },
  Agadir:     { fajr:364, dhuhr:762, asr:920, maghrib:1074, isha:1154 },
  Paris:      { fajr:390, dhuhr:780, asr:930, maghrib:1050, isha:1120 },
  Autre:      { fajr:375, dhuhr:755, asr:910, maghrib:1065, isha:1145 }
};
const C_PRAYER = '#2F9E68', C_WORK = '#3B4FBF', C_MEAL = '#C98246', C_GYM = '#F2603C';

/* blocs « flexibles » : placés par le moteur dans les trous de la journée */
const CATALOG = [
  { id:'routine', label:'Routine du matin', icon:'sun', color:'#F5A623', dur:30, pref:390, skill:'habitudes',
    tasks:[{id:'routine.water', t:"Verre d’eau + étirements 5 min", d:5},{id:'routine.breath', t:"Respiration 4-7-8 (3 min)", d:3},{id:'routine.intent', t:"Écrire l’intention du jour", d:5}]},
  { id:'anglais', label:'Anglais — vocabulaire & écoute', icon:'book', color:'#4B63E8', dur:30, pref:430, skill:'anglais',
    tasks:[{id:'anglais.deck', t:"15 cartes de vocabulaire (Quizlet)", d:10},{id:'anglais.podcast', t:"1 épisode « 6 Minute English »", d:6},{id:'anglais.speak', t:"Répéter 5 phrases à voix haute", d:5}]},
  { id:'pause', label:'Pause respiration', icon:'coffee', color:'#7CB518', dur:15, pref:660, skill:'habitudes',
    tasks:[{id:'pause.walk', t:"Marcher 10 min sans écran", d:10}]},
  { id:'admin', label:'Admin & messages', icon:'inbox', color:'#9AA3AE', dur:30, pref:900, skill:'business',
    tasks:[{id:'admin.mail', t:"Boîte mail à zéro (25 min)", d:25}]},
  { id:'deepwork', label:'Deep work — projet ACX', icon:'laptop', color:'#0E8F84', dur:90, pref:930, skill:'business',
    tasks:[{id:'dw.one', t:"Bloc 1 · priorité n°1 (45 min)", d:45},{id:'dw.two', t:"Bloc 2 · seconde priorité (45 min)", d:45}]},
  { id:'comm', label:'Communication — prise de parole', icon:'mic', color:'#C238B0', dur:45, pref:1150, skill:'communication',
    tasks:[{id:'comm.warm', t:"Échauffement vocal + articulation (5 min)", d:5},{id:'comm.drill', t:"Expliquer une idée en 60 s (enregistré)", d:15},{id:'comm.review', t:"Réécoute + 1 point à améliorer", d:10}]},
  { id:'anglais_soir', label:'Anglais du soir', icon:'headphones', color:'#8892FF', dur:30, pref:1215, skill:'anglais',
    tasks:[{id:'as.quiz', t:"Quiz de niveau (10 min)", d:10},{id:'as.video', t:"1 vidéo VO + 3 notes", d:15}]},
  { id:'journal', label:'Journal du soir', icon:'moon', color:'#6A4BE0', dur:20, pref:1320, skill:'habitudes',
    tasks:[{id:'jr.lines', t:"3 lignes : fierté / friction / demain", d:6},{id:'jr.goals', t:"Cocher les objectifs de la semaine", d:4}]}
];

const GOAL_PRESETS = [
  { key:'anglais', title:'Anglais professionnel', sub:'parler en réunion sans hésiter', icon:'book', color:'#4B63E8',
    weekly:5, unit:'sessions', global:35, weekBase:2, levels:['A2','B1','B2','C1'],
    actions:["30 min vocabulaire + écoute chaque matin","1 quiz de niveau par semaine","2 min d’enregistrement à voix haute"] },
  { key:'workout', title:'Forme & énergie', sub:'progresser en force et en endurance', icon:'dumbbell', color:'#F2603C',
    weekly:3, unit:'séances', global:42, weekBase:1, levels:['Débutant','Intermédiaire','Avancé'],
    actions:["Séance full body","Objectif 10 000 pas","Étirements 10 min le soir"] },
  { key:'communication', title:'Communication & impact', sub:'prise de parole claire et structurée', icon:'mic', color:'#C238B0',
    weekly:3, unit:'drills', global:22, weekBase:1, levels:['Débutant','À l’aise','Confirmé'],
    actions:["1 drill d’articulation","1 explication en 60 s (enregistrée)","1 TED + notes de structure"] },
  { key:'business', title:'Projet & business ACX', sub:'faire avancer le produit chaque jour', icon:'target', color:'#0E8F84',
    weekly:5, unit:'blocs', global:28, weekBase:2, levels:['Idéation','Lancement','Croissance'],
    actions:["1 bloc de deep work non négociable","1 livrable visible par jour","Revue hebdo du pipeline"] }
];

const RESOURCES = [
  { id:'r1', skill:'anglais', type:'Podcast', title:"BBC Learning English — 6 Minute English", level:'B1 – C1', mins:6,
    desc:"Un épisode par jour : écoute active, vocabulaire et transcription.", url:'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', tc:'#4B63E8' },
  { id:'r2', skill:'anglais', type:'Quiz', title:"Test de niveau Cambridge (gratuit)", level:'A2 – C2', mins:15,
    desc:"Évalue ton niveau réel et mesure ta progression toutes les 4 semaines.", url:'https://www.cambridgeenglish.org/test-your-english/', tc:'#F5A623' },
  { id:'r3', skill:'anglais', type:'Vidéos', title:"English with Lucy — prononciation", level:'B1 – C1', mins:12,
    desc:"Chaîne YouTube : accent britannique, expressions pro, erreurs fréquentes.", url:'https://www.youtube.com/@EnglishwithLucy', tc:'#F2603C' },
  { id:'r4', skill:'anglais', type:'Vidéos', title:"Rachel’s English — American accent", level:'B1 – C1', mins:10,
    desc:"Travail de la prononciation et du rythme de phrase.", url:'https://www.youtube.com/@rachelsenglish', tc:'#0E8F84' },
  { id:'r5', skill:'communication', type:'Formation', title:"TED Masterclass — public speaking", level:'Tous', mins:45,
    desc:"Structure d’un discours, présence, gestion du trac.", url:'https://www.ted.com/playlists/574/masterclass', tc:'#C238B0' },
  { id:'r6', skill:'communication', type:'Exercice', title:"Drill : expliquer une idée en 60 secondes", level:'Tous', mins:10,
    desc:"Méthode PREP (Point, Raison, Exemple, Point) + enregistrement au téléphone.", url:'https://www.toastmasters.org/', tc:'#C98246' },
  { id:'r7', skill:'communication', type:'Vidéos', title:"Vinh Giang — voix & impact", level:'Tous', mins:14,
    desc:"Techniques de voix, pauses et respiration pour être écouté.", url:'https://www.youtube.com/@askvinh', tc:'#4B63E8' },
  { id:'r8', skill:'workout', type:'Programme', title:"Nike Training Club — full body 3×/sem", level:'Intermédiaire', mins:45,
    desc:"Programme guidé, séances de 30 à 45 min, sans matériel ou presque.", url:'https://www.nike.com/ntc-app', tc:'#F2603C' },
  { id:'r9', skill:'workout', type:'Vidéos', title:"MadFit — séances courtes", level:'Débutant +', mins:20,
    desc:"Séances 15–30 min à la maison, idéales les jours chargés.", url:'https://www.youtube.com/@MadFit', tc:'#F5A623' },
  { id:'r10', skill:'workout', type:'Guide', title:"Protocole étirements 10 min", level:'Tous', mins:10,
    desc:"Routine du soir pour la récupération et le sommeil.", url:'https://www.nike.com/ntc-app', tc:'#0E8F84' },
  { id:'r11', skill:'habitudes', type:'Méthode', title:"Atomic Habits — fiche de mise en œuvre", level:'Tous', mins:12,
    desc:"Empiler les habitudes sur des déclencheurs existants.", url:'https://jamesclear.com/atomic-habits', tc:'#7CB518' },
  { id:'r12', skill:'business', type:'Méthode', title:"Deep Work — planification par blocs", level:'Tous', mins:15,
    desc:"Définir 1 priorité par bloc, protéger 2 blocs de 50 min.", url:'https://calnewport.com/books/deep-work/', tc:'#0E8F84' }
];
const SKILL_LABEL = { all:'Tout', anglais:'Anglais', communication:'Communication', workout:'Sport', habitudes:'Habitudes', business:'Focus & travail' };

/* ---------- 3. Stockage ---------- */
const store = (function(){
  let ok = true, mem = {};
  try { window.localStorage.setItem('__evo_t','1'); window.localStorage.removeItem('__evo_t'); }
  catch(e){ ok = false; }
  return {
    get(k){ try { return ok ? window.localStorage.getItem(k) : (mem[k] || null); } catch(e){ return mem[k] || null; } },
    set(k,v){ try { if(ok) window.localStorage.setItem(k,v); else mem[k]=v; } catch(e){ mem[k]=v; } },
    del(k){ try { if(ok) window.localStorage.removeItem(k); else delete mem[k]; } catch(e){ delete mem[k]; } }
  };
})();
const STORE_KEY = 'pulse.state.v1';

/* ---------- 4. Utilitaires ---------- */
const pad2 = n => (n < 10 ? '0' : '') + n;
function dateKey(d){ d = d || new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); }
function dayKeyBack(n){ const d = new Date(); d.setDate(d.getDate()-n); return dateKey(d); }
const nowMins = () => { const d = new Date(); return d.getHours()*60 + d.getMinutes(); };
/* Le coucher peut tomber apres minuit (00:30) : on l'exprime en minutes > 1440
   (1470) pour que la journee aille de 06:30 a 00:30 et non 06:30 a 08:30. */
function nightNormalize(wakeRaw, sleepRaw){
  const w = clamp(Math.round(num(wakeRaw, 390)), 0, 1439);
  let s = Math.round(num(sleepRaw, w + 960));
  if(s <= w) s += 1440;
  return { wake:w, sleep:clamp(s, w + 60, w + 1440) };
}
const hm = m => pad2(Math.floor(((m%1440)+1440)%1440/60)) + ':' + pad2(Math.round(((m%1440)+1440)%1440%60));
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
/* toute valeur venue d'un formulaire peut etre une chaine : on la ramene a un nombre sur */
function num(v, dflt){
  if(typeof v === 'number') return isFinite(v) ? v : (dflt||0);
  if(typeof v === 'string'){
    const t = v.trim().replace(',', '.');
    if(t === '') return dflt||0;
    const hm = t.match(/^(\d{1,2})\s*[:hH]\s*(\d{2})$/);     // "06:10" ou "6h10" -> minutes
    if(hm) return (+hm[1]) * 60 + (+hm[2]);
    const n = parseFloat(t.replace(/[^0-9.+-]/g, '')); return isFinite(n) ? n : (dflt||0);
  }
  return dflt||0;
}
const uid = () => Math.random().toString(36).slice(2,8);
function frLong(d){
  const s = (d||new Date()).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  return s.charAt(0).toUpperCase()+s.slice(1);
}
function frShort(d){ return (d||new Date()).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}); }
const addMonths = (d,n) => { const x = new Date(d); x.setMonth(x.getMonth()+n); return x; };
function daysUntil(iso){
  const t = new Date(iso+'T00:00:00'), n = new Date(); n.setHours(0,0,0,0);
  return Math.max(0, Math.round((t-n)/86400000));
}
const pct = (a,b) => b ? Math.round(a/b*100) : 0;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function parseTime(v){ const m = /^(\d{1,2}):(\d{2})$/.exec(String(v||'').trim()); return m ? (+m[1])*60 + (+m[2]) : null; }
function fmtDur(m){ return m >= 60 ? (Math.floor(m/60) + ' h' + (m%60 ? ' ' + pad2(m%60) : '')) : m + ' min'; }
/* soustrait un intervalle d'une liste d'intervalles */
function subtract(arr, s, e){
  const out = [];
  arr.forEach(function(iv){
    const [a,b] = iv;
    if(e <= a || s >= b){ out.push([a,b]); return; }
    if(s > a) out.push([a, s]);
    if(e < b) out.push([e, b]);
  });
  return out;
}
function complement(arr, from, to){
  const sorted = arr.slice().sort((x,y) => x[0]-y[0]);
  const out = []; let cur = from;
  sorted.forEach(function(iv){
    if(iv[0] > cur) out.push([cur, Math.min(iv[0], to)]);
    cur = Math.max(cur, iv[1]);
  });
  if(cur < to) out.push([cur, to]);
  return out.filter(iv => iv[1] - iv[0] >= 15);
}

/* ---------- 5. État ---------- */
function defaultConfig(){
  return {
    city:'Casablanca',
    sleep:{ wake:390, sleep:1350 },
    work:{ on:true, label:'Travail', start:540, end:1020, brkStart:780, brkEnd:840, days:[1,2,3,4,5] },
    prayers:{ on:true, dur:15, items:{
      fajr:{on:false, t:370}, dhuhr:{on:true, t:755}, asr:{on:true, t:910}, maghrib:{on:true, t:1065}, isha:{on:true, t:1145}
    }},
    meals:{ breakfast:{on:true, t:450, d:20}, lunch:{on:true, t:780, d:45}, dinner:{on:true, t:1230, d:45} },
    gym:{ on:true, label:'Salle de sport', days:[1,3,5], t:1110, d:60 },
    custom:[],
    blocks:['routine','anglais','pause','comm','anglais_soir','journal']
  };
}
function freshState(){
  return {
    view:'today', onboarded:false, sel:null, bub:null, intro:false, resFilter:'all', showReal:true,
    user:{ prenom:'', nom:'', tel:'', email:'', ville:'Casablanca' },
    config: defaultConfig(),
    goals:[], blocks:[], done:{}, skipped:{}, resDone:{}, reports:[], history:{},
    settings:{ remMorning:true, remNext:true, remPrayer:true, remEvening:true, emailDaily:true, emailWeekly:true, emailHour:'21:00' },
    ob: freshOb()
  };
}
function freshOb(){
  const c = defaultConfig();
  return {
    step:1, prenom:'', nom:'', tel:'', email:'', ville:'Casablanca',
    wake:c.sleep.wake, sleep:c.sleep.sleep, chrono:'matin',
    workOn:true, workLabel:'Travail', workStart:c.work.start, workEnd:c.work.end,
    brkStart:c.work.brkStart, brkEnd:c.work.brkEnd, workDays:c.work.days.slice(),
    prayOn:true, prayDur:15,
    prayers:JSON.parse(JSON.stringify(c.prayers.items)),
    meals:JSON.parse(JSON.stringify(c.meals)),
    gymOn:true, gymDays:c.gym.days.slice(), gymTime:c.gym.t, gymDur:c.gym.d,
    goals:['anglais','workout','communication'], horizons:{anglais:3,workout:3,communication:2},
    levels:{anglais:'B2',workout:'Intermédiaire',communication:'Débutant'},
    blocks:c.blocks.slice(), custom:[]
  };
}
let state = freshState();
(function load(){
  const raw = store.get(STORE_KEY);
  if(!raw) return;
  try {
    const s = JSON.parse(raw);
    if(s && s.onboarded){ state = Object.assign(freshState(), s); state.onboarded = true; state.intro = false; state.bub = null; state.sel = null; sanitizeState(); }
  } catch(e){}
})();
/* Remet l'etat dans un domaine valide : tout ce qui vient d'un formulaire ou d'une
   version precedente est ramene a un nombre, les blocs sont ordonnes et bornes.
   Corrige les valeurs "chaine" qui produisaient des totaux absurdes (ex. 1.49e+32 h). */
function sanitizeState(){
  if(!state || typeof state !== 'object') return;
  if(!state.history || typeof state.history !== 'object' || Array.isArray(state.history)) state.history = {};
  const cfg = state.config = (state.config && typeof state.config === 'object') ? state.config : {};
  const sl = (cfg.sleep && typeof cfg.sleep === 'object') ? cfg.sleep : {};
  cfg.sleep = nightNormalize(sl.wake, sl.sleep);

  /* --- config : tous les champs numeriques viennent de formulaires (chaines) --- */
  if(cfg.prayers && typeof cfg.prayers === 'object'){
    cfg.prayers.dur = clamp(Math.round(num(cfg.prayers.dur, 15)), 1, 120);
    const items = cfg.prayers.items || {};
    Object.keys(items).forEach(function(k){
      if(items[k] && typeof items[k] === 'object'){
        items[k].t = clamp(Math.round(num(items[k].t, 600)), 0, 2879);
        items[k].on = !!items[k].on;
      }
    });
  }
  if(cfg.meals && typeof cfg.meals === 'object'){
    ['breakfast','lunch','dinner'].forEach(function(k){
      const m = cfg.meals[k];
      if(m && typeof m === 'object'){
        m.t = clamp(Math.round(num(m.t, 780)), 0, 2879);
        m.d = clamp(Math.round(num(m.d, 30)), 5, 240);
        m.on = !!m.on;
      }
    });
  }
  if(cfg.gym && typeof cfg.gym === 'object'){
    cfg.gym.t = clamp(Math.round(num(cfg.gym.t, 720)), 0, 2879);
    cfg.gym.d = clamp(Math.round(num(cfg.gym.d, 60)), 10, 300);
    cfg.gym.days = Array.isArray(cfg.gym.days) ? cfg.gym.days.map(Number).filter(function(d){ return d >= 0 && d <= 6; }) : [];
  }
  if(cfg.work && typeof cfg.work === 'object'){
    ['start','end','brkStart','brkEnd'].forEach(function(k){ cfg.work[k] = clamp(Math.round(num(cfg.work[k], 0)), 0, 2879); });
    cfg.work.days = Array.isArray(cfg.work.days) ? cfg.work.days.map(Number).filter(function(d){ return d >= 0 && d <= 6; }) : [];
  }
  if(Array.isArray(cfg.custom)){
    cfg.custom = cfg.custom.filter(function(cu){ return cu && typeof cu === 'object'; }).map(function(cu){
      return Object.assign({}, cu, {
        t: clamp(Math.round(num(cu.t, 900)), 0, 2879),
        dur: clamp(Math.round(num(cu.dur, 30)), 5, 480),
        label: (typeof cu.label === 'string' && cu.label) ? cu.label : 'Mon bloc'
      });
    });
  }
  cfg.blocks = Array.isArray(cfg.blocks) ? cfg.blocks.filter(function(x){ return typeof x === 'string'; }) : [];

  state.done = (state.done && typeof state.done === 'object') ? state.done : {};
  const src = Array.isArray(state.blocks) ? state.blocks : [];
  const blocks = [];
  src.forEach(function(b, i){
    if(!b || typeof b !== 'object') return;
    const s0 = clamp(Math.round(num(b.start, -1)), 0, 2880);
    if(s0 < 0) return;                                   // bloc illisible : on l'ecarte
    const e0 = clamp(Math.round(num(b.end, s0 + 30)), s0 + 1, 2880);
    const tasks = (Array.isArray(b.tasks) ? b.tasks : []).map(function(t, j){
      const o = (t && typeof t === 'object') ? t : {};
      return Object.assign({}, o, {
        id: o.id || ('t' + (i+1) + '.' + (j+1)),
        t: (typeof o.t === 'string' && o.t) ? o.t : 'Tâche',
        d: clamp(Math.round(num(o.d, 15)), 1, 480)
      });
    });
    blocks.push(Object.assign({}, b, {
      id: b.id || ('b' + (i+1)),
      start: s0, end: e0, tasks: tasks,
      color: b.color || '#4B63E8',
      icon: (b.icon && ICONS[b.icon]) ? b.icon : 'spark',
      label: (typeof b.label === 'string' && b.label) ? b.label : 'Bloc'
    }));
  });
  blocks.sort(function(a,b){ return a.start - b.start; });
  state.blocks = blocks;

}

function recordHistory(){
  if(!state.onboarded || !state.blocks.length) return;
  if(!state.history || typeof state.history !== 'object') state.history = {};
  const t = todayTotals();
  const min = {};
  state.blocks.forEach(function(b){
    b.tasks.forEach(function(tk){
      if(!state.done[tk.id]) return;
      min[b.skill] = Math.round((min[b.skill] || 0) + clamp(num(tk.d), 0, 480));
    });
  });
  const prev = state.history[dateKey()] || {};
  if(prev.score === t.score && prev.done === t.done && prev.total === t.total) return;
  state.history[dateKey()] = { score:t.score, done:t.done, total:t.total, min:min, upd:Date.now() };
}
function save(){
  recordHistory();
  try { const c = Object.assign({}, state, { bub:null, sel:null }); store.set(STORE_KEY, JSON.stringify(c)); } catch(e){}
  if(typeof CLOUD !== 'undefined' && CLOUD.user){
    const c = cloud();
    if(c) c.synchroniser(CLOUD.user.uid, paquetEtat());
  }
}

/* ---------- 6. Moteur de journée ---------- */
function mkTasks(prefix, list){ return list.map((t,i) => ({ id:prefix+'.'+i, t:t.t, d:t.d })); }

function fixedBlocks(){
  const c = state.config;
  const wd = new Date().getDay();
  const slotLabel = h => (h < 12 ? 'matin' : (h < 17 ? 'après-midi' : 'soir'));

  /* --- 1. blocs prioritaires : prières > repas > sport --- */
  const prio = [];
  if(c.prayers.on){
    PRAYERS.forEach(function(p){
      const it = c.prayers.items[p.k];
      if(!it || !it.on) return;
      prio.push({ id:'pray_'+p.k, label:'Prière · '+p.l, icon:p.icon, color:C_PRAYER, skill:'habitudes',
        start:it.t, end:it.t + c.prayers.dur, prio:1,
        tasks: mkTasks('pray_'+p.k, [{ t:"Se lever, se préparer et prier", d:c.prayers.dur }]) });
    });
  }
  [['breakfast','Petit-déjeuner'],['lunch','Déjeuner'],['dinner','Dîner']].forEach(function(m){
    const it = c.meals[m[0]];
    if(!it || !it.on) return;
    prio.push({ id:'meal_'+m[0], label:m[1], icon:'bowl', color:C_MEAL, skill:'habitudes',
      start:it.t, end:it.t + it.d, prio:2,
      tasks: mkTasks('meal_'+m[0], [{ t:"Repas complet, sans écran", d:it.d }]) });
  });
  if(c.gym.on && c.gym.days.indexOf(wd) !== -1){
    prio.push({ id:'gym', label:c.gym.label || 'Salle de sport', icon:'dumbbell', color:C_GYM, skill:'workout',
      start:c.gym.t, end:c.gym.t + c.gym.d, prio:3,
      tasks: mkTasks('gym', [{ t:"Échauffement 8 min", d:8 },{ t:"Séance principale", d:Math.max(15,c.gym.d-18) },{ t:"Étirements 10 min", d:10 }]) });
  }
  /* placement sans chevauchement : on décale le bloc le moins prioritaire, sinon on le découpe */
  prio.sort((a,b) => a.prio - b.prio || a.start - b.start);
  const placedFixed = [];
  const dayW = daySpan();
  prio.forEach(function(cand){
    const dur = Math.max(1, cand.end - cand.start);
    let s = clamp(cand.start, dayW.t0, dayW.t1 - 1);
    let e = s + dur;
    if(e > dayW.t1){ e = dayW.t1; s = Math.max(dayW.t0, e - dur); }
    let guard = 0, moved = true;
    while(moved && guard++ < 8){
      moved = false;
      for(let i=0;i<placedFixed.length;i++){
        const f = placedFixed[i];
        if(s < f.end && e > f.start){ s = f.end; e = s + (cand.end - cand.start); moved = true; break; }
      }
    }
    let ivs = [[s,e]];
    placedFixed.forEach(f => { ivs = subtract(ivs, f.start, f.end); });
    const mini = Math.min(12, Math.max(1, cand.end - cand.start));
    ivs.filter(iv => iv[1] - iv[0] >= mini).forEach(iv => {
      placedFixed.push(Object.assign({}, cand, { start:iv[0], end:iv[1] }));
    });
  });

  /* --- 2. travail : découpé autour de tout le reste --- */
  let workIv = [];
  if(c.work.on && c.work.days.indexOf(wd) !== -1){
    workIv = (c.work.brkEnd > c.work.brkStart)
      ? [[c.work.start, c.work.brkStart], [c.work.brkEnd, c.work.end]]
      : [[c.work.start, c.work.end]];
  }
  placedFixed.forEach(f => { workIv = subtract(workIv, f.start, f.end); });
  workIv = workIv.filter(iv => iv[1] - iv[0] >= 20);

  const used = {};
  const workBlocks = workIv.map(function(iv,i){
    const dur = iv[1] - iv[0];
    const base = slotLabel(Math.floor(iv[0]/60));
    used[base] = (used[base]||0) + 1;
    const label = (c.work.label||'Travail') + ' — ' + base + (used[base] > 1 ? ' ' + used[base] : '');
    const tk = dur >= 100
      ? [{ t:"Priorité n°1", d:Math.round(dur/2) },{ t:"Priorité n°2 + messages", d:Math.floor(dur/2) }]
      : [{ t:"Priorité du bloc", d:dur }];
    return { id:'work'+i, label:label, icon:'briefcase', color:C_WORK, skill:'business', start:iv[0], end:iv[1], tasks: mkTasks('work'+i, tk) };
  });

  return workBlocks.concat(placedFixed).sort((a,b) => a.start - b.start);
}

function buildDay(opts){
  opts = opts || {};
  const c = state.config;
  const fixed = fixedBlocks();
  const occupied = fixed.map(b => [b.start, b.end]);
  const free = complement(occupied, c.sleep.wake, c.sleep.sleep);

  let items = CATALOG.filter(t => c.blocks.indexOf(t.id) !== -1).slice();
  (c.custom||[]).forEach(function(cu){
    items.push({ id:cu.id, label:cu.label, icon:cu.icon||'spark', color:cu.color||'#9AA3AE', dur:cu.dur||30,
      pref:cu.t||900, skill:cu.skill||'perso',
      tasks:[{ id:cu.id+'.0', t:cu.label+' — '+fmtDur(cu.dur||30), d:cu.dur||30 }] });
  });
  items.sort((a,b) => a.pref - b.pref);

  const wins = free.map(w => w.slice());
  const placed = [];

  /* 1. les blocs que l'utilisateur a déplacés à la main passent en premier */
  const anchored = items.filter(function(it){
    const o = configItem(it.id);
    return o && typeof o.anchor === 'number' && isFinite(o.anchor);
  });
  anchored.forEach(function(it){
    const T = configItem(it.id).anchor;
    /* a) la fenêtre contient exactement l'heure demandée */
    for(let i=0;i<wins.length;i++){
      const w = wins[i];
      if(T >= w[0] && T + it.dur <= w[1]){
        placed.push(Object.assign({}, it, { start:T, end:T + it.dur }));
        const morceaux = [[w[0], T - 10], [T + it.dur + 10, w[1]]].filter(function(x){ return x[0] <= x[1] - 5; });
        wins.splice.apply(wins, [i, 1].concat(morceaux));
        return;
      }
    }
    /* b) sinon : la première place libre après l'heure demandée */
    for(let i=0;i<wins.length;i++){
      const w = wins[i];
      if(w[0] >= T && w[0] + it.dur <= w[1]){
        placed.push(Object.assign({}, it, { start:w[0], end:w[0] + it.dur }));
        const morceaux = [[w[0] + it.dur + 10, w[1]]].filter(function(x){ return x[1] - x[0] >= 5; });
        wins.splice.apply(wins, [i, 1].concat(morceaux));
        return;
      }
    }
  });
  items = items.filter(function(it){ return anchored.indexOf(it) === -1; });

  items.forEach(function(it){
    for(let i=0;i<wins.length;i++){
      const w = wins[i];
      const start = Math.max(w[0], it.pref);
      if(start + it.dur <= w[1]){
        placed.push(Object.assign({}, it, { start:start, end:start+it.dur }));
        w[0] = start + it.dur + 10;
        return;
      }
    }
    /* repli : à la suite du dernier bloc flexible si la place existe */
    const last = placed.length ? placed[placed.length-1] : null;
    const st = last ? last.end + 10 : it.pref;
    if(st + it.dur <= c.sleep.sleep) placed.push(Object.assign({}, it, { start:st, end:st+it.dur }));
  });

  return fixed.concat(placed).sort((a,b) => a.start - b.start);
}
function rebuild(showToast){
  state.blocks = buildDay();
  const placedIds = {};
  state.blocks.forEach(b => { placedIds[b.id] = true; });
  state.unplaced = CATALOG.filter(c => state.config.blocks.indexOf(c.id) !== -1 && !placedIds[c.id])
    .map(c => ({ id:c.id, label:c.label }));
  if(state.done) Object.keys(state.done).forEach(k => { if(!state.blocks.some(b => b.tasks.some(t => t.id === k))) delete state.done[k]; });
  if(!state.blocks.some(b => b.id === state.sel)) state.sel = state.blocks.length ? state.blocks[0].id : null;
  save();
  if(showToast) toast('Journée recalculée · ' + state.blocks.length + ' blocs');
}

/* ---------- 7. Sélecteurs ---------- */
const blockStats = b => { const d = b.tasks.filter(t => state.done[t.id]).length; return { d:d, n:b.tasks.length, all:d===b.tasks.length }; };
function todayTotals(){
  let d = 0, n = 0;
  state.blocks.forEach(b => { const s = blockStats(b); d += s.d; n += s.n; });
  return { done:d, total:n, score:pct(d,n) };
}
function skillDoneToday(skill){
  let c = 0;
  state.blocks.forEach(b => { if(b.skill === skill) c += b.tasks.filter(t => state.done[t.id]).length; });
  return c;
}
const goalWeekDone = g => clamp((g.weekBase||0) + skillDoneToday(g.key), 0, 99);
function nowInDay(){ const m = nowMins(); const { t0, t1 } = daySpan(); return (t1 > 1440 && m < t0) ? m + 1440 : m; }
function nextBlock(){ const m = nowInDay(); return state.blocks.find(b => b.end > m) || null; }
function currentBlock(){ const m = nowInDay(); return state.blocks.find(b => b.start <= m && b.end > m) || null; }
function selectedBlock(){ return state.blocks.find(b => b.id === state.sel) || currentBlock() || nextBlock() || state.blocks[0] || null; }
function histFor(key){ return (state.history && state.history[key]) || null; }
function streak(){
  /* jours consécutifs à ≥ 55 %, en partant d'aujourd'hui (ou d'hier si la journée commence) */
  const seuil = 55;
  let s = 0, i = 0;
  const todayScore = todayTotals();
  if(todayScore.total && todayScore.score >= seuil) s = 1;
  else if(todayScore.total) i = 1;   /* aujourd'hui raté : la série s'arrête, on regarde à partir d'hier */
  for(; i < 120; i++){
    const h = histFor(i === 0 ? dateKey() : dayKeyBack(i));
    if(!h || !h.total) break;
    if(h.score >= seuil){ if(i > 0) s++; } else break;
  }
  return s;
}
function moyenneJours(n){
  let sum = 0, c = 0;
  for(let i = 0; i < (n || 7); i++){
    const k = i === 0 ? dateKey() : dayKeyBack(i);
    const h = i === 0 ? Object.assign({}, todayTotals()) : histFor(k);
    if(h && h.total){ sum += h.score; c++; }
  }
  return c ? Math.round(sum / c) : 0;
}
function historyRows(){
  const rows = [];
  for(let i = 6; i >= 0; i--){
    const key = i === 0 ? dateKey() : dayKeyBack(i);
    const h = i === 0 ? Object.assign({}, todayTotals()) : histFor(key);
    const d = new Date(); d.setDate(d.getDate() - i);
    rows.push({ key:key, label:frShort(d), done:h ? h.done : 0, total:h ? h.total : 0,
                score:h && h.total ? h.score : 0, vide:!(h && h.total), today:i === 0 });
  }
  return rows;
}
/* temps réalisé par activité sur les n derniers jours */
function tempsParActivite(n){
  const tot = {};
  for(let i = 0; i < (n || 7); i++){
    const key = i === 0 ? dateKey() : dayKeyBack(i);
    let h = histFor(key);
    if(i === 0){ recordHistory(); h = histFor(key); }
    if(!h || !h.min) continue;
    Object.keys(h.min).forEach(function(k){ tot[k] = (tot[k] || 0) + h.min[k]; });
  }
  return Object.keys(tot).map(function(k){ return { skill:k, min:tot[k] }; })
    .sort(function(a,b){ return b.min - a.min; });
}
function heatmapHTML(){
  /* 5 semaines x 7 jours, du lundi au dimanche */
  const cells = [];
  const today = new Date();
  const decal = (today.getDay() + 6) % 7;            /* 0 = lundi */
  const debut = new Date(today); debut.setDate(today.getDate() - decal - 28);
  for(let i = 0; i < 35; i++){
    const d = new Date(debut); d.setDate(debut.getDate() + i);
    const key = dateKey(d);
    const futur = d > today;
    const h = key === dateKey() ? Object.assign({}, todayTotals()) : histFor(key);
    const sc = h && h.total ? h.score : null;
    cells.push({ key:key, d:d, futur:futur, score:sc });
  }
  const coul = function(sc){
    if(sc === null) return '#F3EDE2';
    if(sc >= 80) return '#0E8F84';
    if(sc >= 65) return '#5FA34C';
    if(sc >= 55) return '#F5A623';
    if(sc >= 30) return '#F2915C';
    return '#F2603C';
  };
  return '<div class="heat">' +
    cells.map(function(c){
      const op = c.futur ? '.35' : '1';
      const bg = c.futur ? '#F7F2E9' : coul(c.score);
      return '<span class="heat-c" style="background:'+bg+';opacity:'+op+'" title="'+
        (c.d.getDate()+'/'+(c.d.getMonth()+1)) + ' · ' + (c.score === null ? 'aucune donnée' : c.score+' %')+'"></span>';
    }).join('') + '</div>' +
    '<div class="heat-lg"><span><i style="background:#F2603C"></i>&lt; 30 %</span>' +
      '<span><i style="background:#F5A623"></i>55 %</span>' +
      '<span><i style="background:#5FA34C"></i>65 %</span>' +
      '<span><i style="background:#0E8F84"></i>80 % +</span></div>';
}
function planStats(){
  const planned = state.blocks.reduce((a,b) => a + Math.max(0, num(b.end) - num(b.start)), 0);
  const { t0, t1 } = daySpan();
  const free = Math.max(0, (t1 - t0) - planned);
  const doneMin = state.blocks.reduce((a,b) => a + b.tasks.filter(t => state.done[t.id])
    .reduce((x,t) => x + clamp(num(t.d), 0, 480), 0), 0);
  return '<span><b>'+fmtDur(planned)+'</b> planifiées</span><span class="sep"></span>' +
         '<span><b>'+fmtDur(free)+'</b> libres</span><span class="sep"></span>' +
         '<span><b>'+fmtDur(doneMin)+'</b> réalisées</span>';
}

/* ---------- 7 quater. Vue Compte : connexion + profil ---------- */
function pfField(label, key, val, type){
  return '<label class="f" style="margin:0"><span>'+label+'</span>' +
    '<input class="f" type="'+(type||'text')+'" data-prof="'+key+'" value="'+esc(val||'')+'"/></label>';
}
function profilFormHTML(){
  const u = state.user;
  return '<p class="kicker">Mes informations</p>' +
    '<p class="muted" style="margin:0 0 12px;font-size:12px">Ces informations personnalisent tes blocs et tes rapports. Elles sont enregistrées sur ton compte.</p>' +
    '<div class="pick-grid" style="margin-bottom:12px">' +
      pfField('Prénom','prenom',u.prenom) + pfField('Nom','nom',u.nom) +
      pfField('Téléphone','tel',u.tel,'tel') + pfField('Email des rapports','email',u.email,'email') +
    '</div>' +
    '<label class="f" style="margin:0 0 12px"><span>Ville</span><select class="f" data-prof="ville">' +
      Object.keys(CITY_PRESETS).map(function(v){ return '<option value="'+v+'"'+(u.ville===v?' selected':'')+'>'+v+'</option>'; }).join('') +
    '</select></label>' +
    '<button class="btn dark" data-act="prof:save">'+icon('check',14)+' Enregistrer mes informations</button>';
}
function authSegHTML(){
  return '<div class="auth-seg">' +
    '<button class="'+(AUTH.mode !== 'creer' ? 'on' : '')+'" data-act="auth:mode" data-id="connexion">Se connecter</button>' +
    '<button class="'+(AUTH.mode === 'creer' ? 'on' : '')+'" data-act="auth:mode" data-id="creer">Créer un compte</button>' +
  '</div>';
}
function authPanelHTML(){
  const creer = AUTH.mode === 'creer';
  return '<div class="auth-wrap">' +
    '<div class="auth-brand">'+brandMark() +
      '<div><div class="auth-t">Ton compte Pulse</div>' +
        '<div class="auth-s">'+(creer ? 'Quelques secondes, et ta journée est sauvegardée.' : 'Retrouve ta journée sur tous tes appareils.')+'</div>' +
      '</div></div>' +
    authSegHTML() +
    '<form class="auth-form" data-form="auth" novalidate>' +
      (creer ? '<label class="f"><span>Prénom <i style="font-style:normal;color:var(--ink3)">(facultatif)</i></span>' +
        '<input class="f" type="text" data-auth="prenom" value="'+esc(AUTH.prenom || state.user.prenom || '')+'" placeholder="Yasmine" autocomplete="given-name"/></label>' : '') +
      '<label class="f"><span>Email</span>' +
        '<input class="f" type="email" inputmode="email" data-auth="email" value="'+esc(AUTH.email || '')+'" placeholder="prenom@exemple.com" autocomplete="email" autocapitalize="none" spellcheck="false"/></label>' +
      '<label class="f"><span>Mot de passe</span>' +
        '<input class="f" type="password" data-auth="mdp" value="'+esc(AUTH.mdp || '')+'" placeholder="'+(creer ? '6 caractères minimum' : 'ton mot de passe')+'" autocomplete="'+(creer ? 'new-password' : 'current-password')+'"/></label>' +
      (AUTH.msg ? '<div class="auth-msg '+(AUTH.err ? 'err' : 'ok')+'">'+esc(AUTH.msg)+'</div>' : '') +
      '<button class="btn dark auth-go" type="button" data-act="'+(creer ? 'auth:creer' : 'auth:connexion')+'">' +
        (AUTH.busy ? 'Patiente un instant…' : (creer ? 'Créer mon compte' : 'Se connecter')) + '</button>' +
    '</form>' +
    (creer ? '' : '<div class="auth-links"><button class="auth-link" data-act="auth:reset">Mot de passe oublié ?</button></div>') +
    '<div class="auth-or"><span>ou</span></div>' +
    '<button class="auth-magic" data-act="auth:magic">'+icon('mail',14)+' Recevoir un lien de connexion</button>' +
    '<p class="auth-legal">Sans compte, Pulse continue de fonctionner : ta journée reste sur cet appareil.</p>' +
  '</div>';
}
function compteViewHTML(){
  const connecte = !!(CLOUD && CLOUD.user);
  let s = '<div class="auth-page">';
  if(!connecte){
    if(state.firstRun){
      s += '<p class="auth-welcome">Bienvenue ' + esc(state.user.prenom || '') +
           ' — il ne reste qu’à créer ton compte pour ne rien perdre.</p>';
    }
    s += authPanelHTML();
  } else {
    s += '<div class="card pad" style="margin-bottom:16px"><p class="kicker">Mon compte</p>' +
      '<div class="acc-row"><span class="acc-av">'+esc((CLOUD.user.email || 'P').slice(0,1).toUpperCase())+'</span>' +
      '<div style="flex:1;min-width:0"><div class="acc-mail">'+esc(CLOUD.user.email || '')+'</div>' +
      '<div class="g-sub" id="syncLine">'+esc(syncLineHTML())+'</div></div>' +
      '<span class="acc-ok">'+icon('check',12)+' connecté</span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
        '<button class="btn dark" data-act="sync:now">'+icon('refresh',14)+' Synchroniser</button>' +
        '<button class="btn ghost" data-act="auth:out">Se déconnecter</button>' +
      '</div></div>' +
      '<div class="card pad">' + profilFormHTML() + '</div>';
  }
  s += '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
       (!connecte && state.firstRun ? '<button class="btn ghost" data-act="firstrun:later">Plus tard — voir mon cercle</button>' : '') +
       (state.onboarded
         ? '<button class="btn ghost" data-act="view" data-id="today">← Retour à aujourd’hui</button>'
         : '<button class="btn ghost" data-act="view" data-id="ob">← Retour à l’inscription</button>') + '</div>';
  s += '</div>';
  return s;
}

/* ---------- 7 ter. Compte & synchronisation ---------- */
const CLOUD = { pret:false, user:null, statut:null, chargement:false };
const AUTH  = { email:'', mdp:'', prenom:'', mode:'connexion', msg:'', err:false, busy:false };

function cloud(){ return (typeof window !== 'undefined' && window.PulseCloud && window.PulseCloud.pret) ? window.PulseCloud : null; }
function cloudActif(){ const c = cloud(); return !!(c && c.estConfigure); }

/* Ce qui part vers Firestore. Le profil n'envoie que les champs autorises
   par les regles (users/{uid} a une liste blanche : pas de updatedAt). */
/* on ne pousse que 60 jours d'historique, compactes */
function tailleHistorique(h){
  const out = {}, keys = Object.keys(h || {}).sort().slice(-60);
  keys.forEach(function(k){ out[k] = h[k]; });
  return out;
}
function paquetEtat(){
  return {
    profile: { prenom:state.user.prenom||'', nom:state.user.nom||'', telephone:state.user.tel||'',
               email:state.user.email||'', ville:state.user.ville||'', timezone:'Africa/Casablanca' },
    settings: Object.assign({}, state.settings, { updatedAt:Date.now(),
                history: tailleHistorique(state.history) }),
    config:   Object.assign({}, state.config,   { updatedAt:Date.now() }),
    day: { blocks:state.blocks,
           done:    Object.keys(state.done||{}).filter(function(k){ return state.done[k]; }),
           skipped: Object.keys(state.skipped||{}).filter(function(k){ return state.skipped[k]; }),
           resDone: Object.keys(state.resDone||{}).filter(function(k){ return state.resDone[k]; }),
           score:todayTotals().score, updatedAt:Date.now() },
    goals: state.goals.map(function(g){ return Object.assign({}, g, { updatedAt:Date.now() }); })
  };
}
function heureCourte(ts){
  try { return new Date(ts).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' }); }
  catch(e){ return '—'; }
}
function syncLineHTML(){
  const c = cloud();
  if(!c) return 'Mode local · données sur cet appareil';
  if(!c.estConfigure) return 'Mode local · Firebase non configuré';
  if(!CLOUD.user) return 'Non connecté · données sur cet appareil';
  if(CLOUD.chargement) return 'Chargement de ta journée…';
  const s = CLOUD.statut || (c.statut && c.statut());
  if(!s) return 'Connecté · en attente d’enregistrement';
  if(!s.ok) return 'Hors ligne · les données restent en local (' + (s.err||'réseau') + ')';
  return 'Enregistré à ' + heureCourte(s.at);
}
function compteHTML(){
  const c = cloud();
  let s = '<p class="kicker">Compte & sauvegarde</p>';
  if(!c || !c.estConfigure){
    s += '<p class="muted" style="margin:0 0 10px;font-size:12px">Tes données sont enregistrées <b>sur cet appareil uniquement</b>. Pour les retrouver sur un autre appareil, remplis <code>firebase-config.js</code> (étape 14 du guide Firebase).</p>' +
         '<div class="g-sub" style="border-top:1px solid var(--line);padding-top:10px">'+esc(syncLineHTML())+'</div>';
    return s;
  }
  if(!CLOUD.user){
    s += '<p class="muted" style="margin:0 0 10px;font-size:12px">Crée ton compte pour sauvegarder ta journée et la retrouver sur ton téléphone. Elle reste aussi disponible hors connexion.</p>' +
      '<div class="pick-grid" style="margin-bottom:10px">' +
        '<label class="f" style="margin:0"><span>Email</span><input class="f" type="email" data-auth="email" value="'+esc(AUTH.email || state.user.email || '')+'" placeholder="prenom@exemple.com" autocomplete="email"/></label>' +
        '<label class="f" style="margin:0"><span>Mot de passe</span><input class="f" type="password" data-auth="mdp" value="'+esc(AUTH.mdp)+'" placeholder="6 caractères minimum" autocomplete="current-password"/></label>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn dark" data-act="auth:creer">'+icon('user',14)+' Créer mon compte</button>' +
        '<button class="btn ghost" data-act="auth:connexion">J’ai déjà un compte</button>' +
        '<button class="btn ghost" data-act="auth:reset" style="font-size:12px">Mot de passe oublié ?</button>' +
      '</div>' +
      (AUTH.msg ? '<div class="g-sub" style="margin-top:10px;font-weight:700;color:'+(AUTH.err?'#C0392B':'#0E8F84')+'">'+esc(AUTH.msg)+'</div>' : '') +
      (AUTH.busy ? '<div class="g-sub" style="margin-top:6px">Patiente un instant…</div>' : '');
    return s;
  }
  s += '<div class="cfg-row" style="border-top:none"><div style="flex:1"><div style="font-size:13.5px;font-weight:700">'+esc(CLOUD.user.email)+'</div>' +
       '<div class="g-sub" id="syncLine">'+esc(syncLineHTML())+'</div></div></div>' +
       '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
         '<button class="btn dark" data-act="sync:now">'+icon('refresh',14)+' Synchroniser</button>' +
         '<button class="btn ghost" data-act="auth:out">Se déconnecter</button>' +
       '</div>' +
       '<p class="g-sub" style="margin:10px 0 0">Sur un autre appareil, connecte-toi avec le même email pour retrouver ta journée.</p>';
  return s;
}
async function authAction(kind){
  const c = cloud();
  if(!c){ AUTH.err = true; AUTH.msg = 'Firebase n’est pas configuré sur cette version.'; render(); return; }
  const mail = String(AUTH.email || '').trim();
  if(!mail || mail.indexOf('@') === -1){ AUTH.err = true; AUTH.msg = 'Entre une adresse email valide.'; render(); focusAuth('email'); return; }
  if(kind !== 'reset' && String(AUTH.mdp || '').length < 6){
    AUTH.err = true; AUTH.msg = 'Le mot de passe doit faire au moins 6 caractères.'; render(); focusAuth('mdp'); return;
  }
  AUTH.busy = true; AUTH.err = false; AUTH.msg = ''; render();
  try{
    if(kind === 'creer') await c.creerCompte(mail, AUTH.mdp, AUTH.prenom || state.user.prenom || '');
    else if(kind === 'connexion') await c.connexion(mail, AUTH.mdp);
    else await c.motDePasseOublie(mail);
    AUTH.busy = false; AUTH.err = false; AUTH.mdp = '';
    if(kind === 'reset') AUTH.msg = 'Email envoyé — vérifie ta boîte (et les indésirables).';
    else { AUTH.msg = ''; state.firstRun = false; if(state.onboarded) state.view = 'today'; }
  } catch(e){
    AUTH.busy = false; AUTH.err = true;
    AUTH.msg = c.messageErreur ? c.messageErreur(e) : String(e.message || e);
  }
  render();
}
function focusAuth(champ){
  const sel = '[data-auth="' + (champ || 'email') + '"]';
  setTimeout(function(){ const el = document.querySelector(sel); if(el) el.focus(); }, 60);
}
async function chargerCloud(uid, essai){
  const c = cloud(); if(!c) return;
  essai = essai || 1;
  CLOUD.chargement = true; render();
  /* le jeton Firestore peut arriver juste apres la connexion : on retente une fois */
  let d = await c.charger(uid);
  if(d === null && essai < 3){
    await new Promise(function(r){ setTimeout(r, 1200); });
    CLOUD.chargement = false;
    return chargerCloud(uid, essai + 1);
  }
  CLOUD.chargement = false;
  if(d === null){
    /* lecture impossible : on ne perd rien, on pousse ce qu'il y a sur l'appareil */
    c.oublierEmpreintes();
    c.synchroniserMaintenant(uid, paquetEtat()).catch(function(){});
    render();
    return;
  }
  if(d && d.vide === false){
    if(d.config)   state.config = Object.assign({}, state.config, d.config);
    if(d.settings){
      const hCloud = d.settings.history && typeof d.settings.history === 'object' ? d.settings.history : null;
      state.settings = Object.assign({}, state.settings, d.settings);
      if(hCloud){
        state.history = state.history || {};
        Object.keys(hCloud).forEach(function(k){
          const loc = state.history[k], dist = hCloud[k];
          if(!dist || typeof dist !== 'object') return;
          if(!loc || (dist.upd || 0) > (loc.upd || 0)) state.history[k] = dist;
        });
      }
    }
    if(d.day && Array.isArray(d.day.blocks) && d.day.blocks.length){
      const versMap = function(v){
        if(Array.isArray(v)){ const o = {}; v.forEach(function(k){ o[k] = true; }); return o; }
        return (v && typeof v === 'object') ? Object.assign({}, v) : {};
      };
      state.blocks = d.day.blocks;
      state.done = versMap(d.day.done); state.skipped = versMap(d.day.skipped); state.resDone = versMap(d.day.resDone);
    }
    if(d.goals && d.goals.length) state.goals = d.goals;
    if(d.profile) state.user = { prenom:d.profile.prenom||state.user.prenom, nom:d.profile.nom||state.user.nom,
                                 tel:d.profile.telephone||state.user.tel, email:d.profile.email||state.user.email,
                                 ville:d.profile.ville||state.user.ville };
    if(d.config){ state.onboarded = true; state.view = 'today'; }
    sanitizeState(); save();
    toast('Journée synchronisée depuis ton compte');
  } else if(d && d.vide !== false){
    /* compte neuf : on pousse ce qui est deja sur l'appareil */
    c.oublierEmpreintes();
    c.synchroniserMaintenant(uid, paquetEtat()).catch(function(){});
  }
  render();
}
window.addEventListener('pulse:cloud-pret', function(){
  CLOUD.pret = true;
  const c = cloud();
  if(!c || !c.estConfigure){ render(); return; }
  c.surConnexion(function(user){
    if(user){ CLOUD.user = { uid:user.uid, email:user.email }; chargerCloud(user.uid); }
    else { CLOUD.user = null; render(); }
  });
});
window.addEventListener('pulse:sync', function(e){
  CLOUD.statut = e.detail;
  const el = document.getElementById('syncLine');
  if(el) el.textContent = syncLineHTML();
});

/* ---------- 8. Shell ---------- */
const NAV = [
  { id:'today', label:"Aujourd’hui", ico:'target' },
  { id:'goals', label:'Objectifs', ico:'flame' },
  { id:'res', label:'Ressources', ico:'layers' },
  { id:'track', label:'Suivi', ico:'chart' },
  { id:'cfg', label:'Config', ico:'settings' }
];
function render(){
  const app = document.getElementById('app');
  if(!state.onboarded && state.view !== 'compte'){ app.innerHTML = '<div id="topbar"></div>' + onboardingHTML(); return; }
  const u = state.user;
  const initials = ((u.prenom||'E').slice(0,1) + (u.nom? u.nom.slice(0,1) : '')).toUpperCase();
  let body = '';
  if(state.view === 'today') body = todayHTML();
  else if(state.view === 'goals') body = goalsHTML();
  else if(state.view === 'res') body = resHTML();
  else if(state.view === 'track') body = trackHTML();
  else if(state.view === 'compte') body = compteViewHTML();
  else body = cfgHTML();

  app.innerHTML =
    '<div id="topbar"></div>' +
    '<div class="shell">' +
      '<div class="top">' +
        '<div class="brand">' + brandMark() +
          '<div class="brand-txt"><b>'+APP.name+'</b><i>'+APP.domain+'</i></div></div>' +
        '<div class="top-right">' +
          '<div class="pill-date">' + frLong(new Date()) + '</div>' +
          '<div class="avatar" title="Mon compte" data-act="auth:open" style="cursor:pointer">'+esc(initials || 'E')+'</div></div>' +
      '</div>' +
      '<div class="tabs">' + NAV.map(n =>
        '<button class="tab'+(state.view===n.id?' on':'')+'" data-act="view" data-id="'+n.id+'">'+icon(n.ico,15)+n.label+'</button>').join('') + '</div>' +
      body +
      '<div class="footer-note"><b>'+APP.name+'</b> · '+APP.domain+' · prototype — un produit <b>'+APP.brand+'</b></div>' +
    '</div>';

  if(state.view === 'today') initRingDrag();
  if(state.view === 'today' && !state.intro){
    const wrap = document.querySelector('.circle-wrap');
    if(wrap){ wrap.classList.add('ring-intro'); state.intro = true; }
  }
  if(state.view === 'today' && state.bub){
    followBubble();
    if(state.bubFresh){
      const bub = document.getElementById('bubble');
      if(bub) bub.classList.add('pop');
      state.bubFresh = false;
      clearTimeout(render.__bubT);
      render.__bubT = setTimeout(function(){ const b2 = document.getElementById('bubble'); if(b2) b2.classList.remove('pop'); }, 520);
    }
  }
  tickNow();
}

/* ---------- 9. Cercle ---------- */
function polar(cx,cy,r,a){ const rad = (a-90)*Math.PI/180; return [cx + r*Math.cos(rad), cy + r*Math.sin(rad)]; }
function arcPath(cx,cy,r,a0,a1){
  const [x0,y0] = polar(cx,cy,r,a0), [x1,y1] = polar(cx,cy,r,a1);
  return 'M'+x0.toFixed(2)+' '+y0.toFixed(2)+' A'+r+' '+r+' 0 '+((a1-a0)>180?1:0)+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2);
}
function sector(cx,cy,r1,r2,a0,a1){
  const [x0,y0] = polar(cx,cy,r2,a0), [x1,y1] = polar(cx,cy,r2,a1);
  const [x2,y2] = polar(cx,cy,r1,a1), [x3,y3] = polar(cx,cy,r1,a0);
  const large = (a1-a0) > 180 ? 1 : 0;
  return 'M'+x0.toFixed(2)+' '+y0.toFixed(2)+' A'+r2+' '+r2+' 0 '+large+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2)+
         ' L'+x2.toFixed(2)+' '+y2.toFixed(2)+' A'+r1+' '+r1+' 0 '+large+' 0 '+x3.toFixed(2)+' '+y3.toFixed(2)+' Z';
}
function daySpan(){ const c = state.config || {}; const n = nightNormalize((c.sleep||{}).wake, (c.sleep||{}).sleep);
  return { t0:n.wake, t1:n.sleep }; }
function circleHTML(){
  const cx = 210, cy = 210, R = 150, rIn = R - 15, rOut = R + 15;
  const R_REEL = 201, W_REEL = 11;   /* anneau extérieur : ce qui est réellement vécu */
  const { t0, t1 } = daySpan();
  const span = Math.max(30, t1 - t0);
  const ang = m => clamp(((num(m) - t0) / span) * 360, -0.5, 360.5);
  const mNow = nowMins();
  const cur = currentBlock();
  let s = '<svg class="dayring'+(state.bub?' has-sel':'')+'" viewBox="0 0 420 420" role="img" aria-label="Cercle de la journée">' +
    '<defs><pattern id="hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
    '<line x1="0" y1="0" x2="0" y2="9" stroke="#fff" stroke-width="2.4" opacity=".5"/></pattern>' +
    '<linearGradient id="hubGrad" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#FF9A2E"/><stop offset="52%" stop-color="#FF4D6A"/><stop offset="100%" stop-color="#7B4DFF"/>' +
    '</linearGradient></defs>';

  /* graduations + libellés (toutes les 2 h) */
  for(let m = Math.ceil(t0/60)*60; m <= t1; m += 60){
    const a = ang(m);
    const big = m % 120 === 0;
    const [xa,ya] = polar(cx,cy,R+(big?20:21),a), [xb,yb] = polar(cx,cy,R+(big?26:24),a);
    s += '<line class="hr-tick" x1="'+xa.toFixed(1)+'" y1="'+ya.toFixed(1)+'" x2="'+xb.toFixed(1)+'" y2="'+yb.toFixed(1)+'" stroke="'+(big?'#CFC5B4':'#DED5C6')+'" stroke-width="'+(big?1.6:1.2)+'" stroke-linecap="round"/>';
    if(big){
      const [lx,ly] = polar(cx,cy,R+37,a);
      s += '<text class="hr-lbl" x="'+lx.toFixed(1)+'" y="'+(ly+3.5).toFixed(1)+'" text-anchor="middle" font-size="9.5" fill="#A79D8C" letter-spacing=".02em" font-family="ui-sans-serif,system-ui">'+((m/60)%24)+'h</text>';
    }
  }
  /* piste + temps libres */
  s += '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#EFE8DB" stroke-width="30"/>';
  const ordered = state.blocks.slice().sort((a,b) => num(a.start) - num(b.start));
  const gaps = complement(ordered.map(b => [num(b.start), num(b.end)]), t0, t1);
  gaps.forEach(function(g){
    const a0 = ang(g[0]) + 2.6, a1 = ang(g[1]) - 2.6;
    if(a1 - a0 < 2) return;
    const isPast = g[1] <= mNow;
    /* creneau libre : cliquable pour y poser une tache */
    s += '<g class="gap" data-act="gap" data-id="'+Math.round(g[0])+'-'+Math.round(g[1])+'">' +
           '<title>Libre '+hm(g[0])+'–'+hm(g[1])+' · cliquer pour ajouter une tâche</title>' +
           '<path d="'+arcPath(cx,cy,R,a0,a1)+'" fill="none" stroke="'+(isPast?'#E7DFD0':'#ECE5D7')+'" stroke-width="30"/>' +
           '<path d="'+arcPath(cx,cy,R,a0,a1)+'" fill="none" stroke="#DED4C2" stroke-width="1.2" stroke-dasharray="1 6" stroke-linecap="round" opacity=".8"/>' +
         '</g>';
  });

  /* blocs */
  ordered.forEach(function(b,i){
    const rawA0 = ang(b.start), rawA1 = ang(b.end);
    let a0 = rawA0 + 0.75, a1 = rawA1 - 0.75;
    if(a1 - a0 < 2.6){ const mid = (rawA0 + rawA1)/2; a0 = mid - 1.3; a1 = mid + 1.3; }
    if(a1 <= a0) return;
    const st = blockStats(b);
    const isPast = b.end <= mNow;
    const isNow = b.start <= mNow && b.end > mNow;
    const late = isPast && !st.all;
    const isSel = !!state.bub && state.bub === b.id;
    const cls = 'seg' + (isSel ? ' sel' : ' dim') + (st.all ? ' done' : '') +
                (isPast ? ' past' : '') + (late ? ' late' : '') + (isNow ? ' now' : '');
    const aMidRad = (((a0+a1)/2) - 90) * Math.PI/180;
    const popOff = isSel ? 7 : 0;
    const offX = (Math.cos(aMidRad) * popOff).toFixed(2), offY = (Math.sin(aMidRad) * popOff).toFixed(2);
    const [ix,iy] = polar(cx,cy,R,(a0+a1)/2);
    const wide = (a1 - a0) >= 7.5;
    const d = sector(cx,cy,rIn,rOut,a0,a1);
    s += '<g class="'+cls+'" data-act="seg" data-id="'+b.id+'" style="animation-delay:'+(i*45)+'ms;--ox:'+offX+'px;--oy:'+offY+'px;--c:'+b.color+'">' +
           '<title>'+esc(b.label)+' · '+hm(b.start)+'–'+hm(b.end)+' · '+st.d+'/'+st.n+' tâches</title>' +
           '<path class="seg-path" d="'+d+'" fill="'+b.color+'"/>' +
           (late ? '<path d="'+d+'" fill="url(#hatch)" pointer-events="none" opacity=".62"/>' : '') +
           (late ? '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="1" opacity=".35" pointer-events="none"/>' : '') +
           (wide
             ? '<svg x="'+(ix-9)+'" y="'+(iy-9)+'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" ' +
               'stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">'+(ICONS[b.icon]||ICONS.spark)+'</svg>'
             : '') +
         '</g>';
  });

  /* ---------- anneau extérieur : ce qui est RÉELLEMENT vécu ----------
     Il ne couvre que le temps déjà écoulé (de l'heure de réveil à maintenant).
     Le reste de la journée n'est pas encore dessiné : il n'a pas eu lieu. */
  if(state.showReal !== false){
    const limite = Math.min(mNow, t1);
    /* la piste ne couvre QUE le temps écoulé : l'anneau s'arrête à l'heure actuelle */
    const aDeb = ang(t0) + 0.4, aFin = ang(limite) - 0.4;
    if(aFin > aDeb) s += '<path d="'+arcPath(cx,cy,R_REEL,aDeb,aFin)+'" fill="none" stroke="#F2ECE0" stroke-width="'+W_REEL+'" stroke-linecap="round"/>';
    ordered.forEach(function(b){
      if(b.start >= limite) return;                       /* pas encore vécu */
      const st = blockStats(b);
      let a0 = ang(b.start) + 0.8, a1 = ang(Math.min(b.end, limite)) - 0.8;
      if(a1 - a0 < 0.6) return;
      const frac = st.n ? (st.d / st.n) : 0;
      const fini = b.end <= mNow;
      let c1 = b.color, extra = '';
      if(frac >= 1) c1 = b.color;
      else if(fini && frac === 0){ c1 = '#F2603C'; extra = ' stroke-dasharray="3 5"'; }
      else if(fini){ c1 = b.color; }
      else { c1 = b.color; }
      s += '<g class="real"><title>'+esc(b.label)+' · '+st.d+'/'+st.n+' fait'+(st.n>1?'es':'e')+
           ' · '+hm(b.start)+'–'+hm(Math.min(b.end, limite))+(frac<1 && fini ? ' · incomplet' : '')+'</title>' +
           '<path d="'+arcPath(cx,cy,R_REEL,a0,a1)+'" fill="none" stroke="'+c1+'" stroke-width="'+W_REEL+'"'+
             (frac > 0 && frac < 1 ? ' opacity="'+(0.35 + 0.65*frac).toFixed(2)+'"' : '') + extra + ' stroke-linecap="butt"/>';
      if(frac > 0 && frac < 1){
        const aD = a0 + (a1 - a0) * frac;
        s += '<path d="'+arcPath(cx,cy,R_REEL,a0,aD)+'" fill="none" stroke="'+b.color+'" stroke-width="'+W_REEL+'" stroke-linecap="butt"/>';
      }
      s += '</g>';
    });
    /* repère de l'heure actuelle sur l'anneau extérieur */
    if(mNow > t0 && mNow < t1){
      const an = ang(mNow);
      const [px,py] = polar(cx,cy,R_REEL + W_REEL/2 + 4, an);
      s += '<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="3.4" fill="#0F151B" opacity=".8"/>';
    }
  }
  /* ---------- hub : cadran du score ---------- */
  const tot = todayTotals();
  const rHub = 106, wHub = 8;
  s += '<circle cx="'+cx+'" cy="'+cy+'" r="'+rHub+'" fill="none" stroke="#F1EADD" stroke-width="'+wHub+'"/>';
  const aScore = Math.max(1.5, 360 * tot.score / 100);
  if(tot.total){
    s += '<path d="'+arcPath(cx,cy,rHub,0.6,aScore-0.6)+'" fill="none" stroke="url(#hubGrad)" stroke-width="'+wHub+
         '" stroke-linecap="round"><title>'+tot.score+' % de la journée</title></path>';
  }
  s += '<circle cx="'+cx+'" cy="'+cy+'" r="98" fill="none" stroke="#EFE8DB" stroke-width="1.2" opacity=".8"/>';

  /* séparateur « maintenant » : la main + le point pulsant */
  const aNow = ang(mNow);
  s += '<g class="nowhand" id="nowhand" style="transform:rotate('+aNow.toFixed(2)+'deg)">' +
         '<line x1="'+cx+'" y1="'+(cy-96)+'" x2="'+cx+'" y2="'+(cy-rOut+2)+'" stroke="#0F151B" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>' +
         '<circle cx="'+cx+'" cy="'+(cy-R)+'" r="7" fill="#fff"/>' +
         '<circle cx="'+cx+'" cy="'+(cy-R)+'" r="4.2" fill="#0F151B"/>' +
         '<circle cx="'+cx+'" cy="'+(cy-R)+'" r="6" fill="none" stroke="#0F151B" stroke-width="1.6">' +
           '<animate attributeName="r" values="6;18" dur="2.6s" repeatCount="indefinite"/>' +
           '<animate attributeName="opacity" values=".5;0" dur="2.6s" repeatCount="indefinite"/>' +
         '</circle>' +
       '</g>';
  s += '</svg>';
  return s;
}
function hubHTML(){
  const t = todayTotals();
  const cur = currentBlock(), nb = nextBlock();
  const line = cur ? ('En cours · ' + esc(cur.label.split('—')[0].trim()) + ' jusqu’à ' + hm(cur.end))
    : (nb ? ('Suivant · ' + esc(nb.label.split('—')[0].trim()) + ' ' + hm(nb.start)) : 'Journée terminée');
  return '<div class="hub">' +
    '<div class="hub-k">Il est</div>' +
    '<div class="hub-time" id="hubTime">'+hm(nowMins())+'</div>' +
    '<div class="hub-score">'+t.score+'<i> %</i><em> du jour</em></div>' +
    '<div class="hub-s">'+t.done+' / '+t.total+' tâches</div>' +
    '<div class="hub-next" id="nowlabel">'+line+'</div>' +
  '</div>';
}
/* ---------- 11 quater. Glisser un segment du cercle pour le déplacer ---------- */
function initRingDrag(){
  const svg = document.querySelector('.dayring');
  if(!svg || svg.dataset.dragReady) return;
  svg.dataset.dragReady = '1';
  const VB = 420, C = 210, SNAP = 5;
  let drag = null;
  const toPt = function(ev){
    const r = svg.getBoundingClientRect();
    return { x:(ev.clientX - r.left) / r.width * VB, y:(ev.clientY - r.top) / r.height * VB };
  };
  const angleOf = function(p){
    const a = Math.atan2(p.y - C, p.x - C) * 180 / Math.PI + 90;
    return (a + 360) % 360;
  };
  /* trouver le segment sous le doigt, même si le point tombe dans un interstice */
  const segAt = function(ev){
    const g = ev.target.closest ? ev.target.closest('.seg') : null;
    if(g) return g;
    const p = toPt(ev);
    const rad = Math.hypot(p.x - C, p.y - C);
    if(rad < 112 || rad > 186) return null;
    const sp = daySpan(), span = Math.max(30, sp.t1 - sp.t0);
    const m = sp.t0 + (angleOf(p) / 360) * span;
    const b = state.blocks.find(function(x){ return m >= x.start && m < x.end; });
    return b ? svg.querySelector('.seg[data-id="' + b.id + '"]') : null;
  };
  svg.addEventListener('pointerdown', function(ev){
    const g = segAt(ev);
    if(!g) return;
    const b = state.blocks.find(function(x){ return x.id === g.dataset.id; });
    if(!b) return;
    drag = { g:g, b:b, src:blocDeConfig(b.id), a0:angleOf(toPt(ev)),
             x:ev.clientX, y:ev.clientY, moved:false, newStart:b.start };
    try{ svg.setPointerCapture(ev.pointerId); }catch(e){}
  });
  svg.addEventListener('pointermove', function(ev){
    if(!drag) return;
    const d = Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y);
    if(!drag.moved && d < 8) return;
    if(!drag.src) return;
    drag.moved = true;
    svg.classList.add('dragging');
    const a1 = angleOf(toPt(ev));
    let delta = a1 - drag.a0;
    if(delta > 180) delta -= 360;
    if(delta < -180) delta += 360;
    const sp = daySpan(), span = Math.max(30, sp.t1 - sp.t0);
    const dur = drag.b.end - drag.b.start;
    let ns = drag.b.start + Math.round((delta / 360 * span) / SNAP) * SNAP;
    ns = clamp(ns, sp.t0, Math.max(sp.t0, 1440 - dur));
    drag.newStart = ns;
    drag.g.style.transition = 'none';
    drag.g.style.transform = 'rotate(' + ((ns - drag.b.start) / span * 360) + 'deg) scale(1.03)';
    drag.g.style.filter = 'drop-shadow(0 12px 18px rgba(12,18,28,.35))';
    let tip = document.getElementById('dragTip');
    if(!tip){ tip = document.createElement('div'); tip.id = 'dragTip'; tip.className = 'drag-tip'; document.body.appendChild(tip); }
    tip.style.display = 'block';
    tip.style.left = ev.clientX + 'px';
    tip.style.top = (ev.clientY - 42) + 'px';
    tip.innerHTML = hm(ns) + ' <i>→</i> ' + hm(ns + dur);
  });
  const fin = function(){
    if(!drag) return;
    const dd = drag; drag = null;
    svg.classList.remove('dragging');
    const tip = document.getElementById('dragTip'); if(tip) tip.style.display = 'none';
    dd.g.style.transition = ''; dd.g.style.transform = ''; dd.g.style.filter = '';
    if(state.dragHint !== false){ state.dragHint = false; save(); }
    if(!dd.moved){ return; }                        /* simple tap : le clic gère la bulle */
    state._noClick = true;
    if(!dd.src){ toast('Ce bloc suit tes préférences — change-le dans Config', 3000); return; }
    if(dd.newStart === dd.b.start) return;
    dd.src.t(dd.newStart);
    const oCfg = configItem(dd.b.id);
    if(oCfg) oCfg.anchor = dd.newStart;
    rebuild();
    const nb2 = state.blocks.find(function(x){ return x.id === dd.b.id; });
    save(); render();
    const nom = esc(dd.b.label.split('—')[0].trim());
    if(nb2 && nb2.start !== dd.newStart) toast(nom + ' placé à ' + hm(nb2.start) + ' — le créneau ' + hm(dd.newStart) + ' était pris');
    else toast(nom + ' déplacé à ' + hm(nb2 ? nb2.start : dd.newStart));
  };
  svg.addEventListener('pointerup', fin);
  svg.addEventListener('pointercancel', fin);
}
function tickNow(){
  const hand = document.getElementById('nowhand');
  if(hand){
    const { t0, t1 } = daySpan();
    const a = ((nowMins() - t0) / (t1 - t0)) * 360;
    hand.style.transform = 'rotate(' + a.toFixed(2) + 'deg)';
  }
  const ht = document.getElementById('hubTime');
  if(ht) ht.textContent = hm(nowMins());
  const lbl = document.getElementById('nowlabel');
  if(lbl){
    const cur = currentBlock(), nb = nextBlock();
    const line = cur ? ('En cours · ' + cur.label.split('—')[0].trim() + ' jusqu’à ' + hm(cur.end))
      : (nb ? ('Suivant · ' + nb.label.split('—')[0].trim() + ' ' + hm(nb.start)) : 'Journée terminée');
    lbl.innerHTML = esc(line);
  }
}
setInterval(tickNow, 30000);

/* ---------- 10. Bandeau haut : alertes + suivi ---------- */
function alertsList(){
  const list = [];
  const m = nowMins(), t = todayTotals();
  const cur = currentBlock(), nb = nextBlock();
  if(cur) list.push({ ico:'clock', c:'#0E8F84', txt:'<b>En cours</b> · '+esc(cur.label)+' jusqu’à '+hm(cur.end) });
  else if(nb) list.push({ ico:'clock', c:'#0E8F84', txt:'<b>Prochain bloc</b> à '+hm(nb.start)+' · '+esc(nb.label) });
  const missed = state.blocks.filter(b => b.end < m && !blockStats(b).all);
  if(missed.length) list.push({ ico:'bell', c:'#F2603C', txt:'<b>'+missed.length+' bloc(s)</b> non terminé(s) · '+esc(missed[0].label.split('—')[0].trim())+' rattrapable en 10 min' });
  state.goals.forEach(function(g){
    const w = goalWeekDone(g);
    if(w < g.weekly) list.push({ ico:'flame', c:g.color, txt:esc(g.title)+' · <b>'+w+'/'+g.weekly+'</b> '+esc(g.unit)+' · J-'+daysUntil(g.horizon) });
  });
  if(state.unplaced && state.unplaced.length){
    list.unshift({ ico:'x', c:'#F2603C', txt:'<b>'+state.unplaced.length+' bloc(s)</b> ne rentrent pas aujourd’hui · '+esc(state.unplaced.map(u=>u.label.split('—')[0].trim()).join(', ')) });
  }
  const s = streak();
  if(s >= 2) list.push({ ico:'spark', c:'#F5A623', txt:'Série de <b>'+s+' jours</b> — garde le rythme' });
  if(t.total && t.score >= 80) list.push({ ico:'check', c:'#0F151B', txt:'Journée à <b>'+t.score+' %</b> · rapport prêt' });
  return list;
}
function bandHTML(){
  const alerts = alertsList();
  const t = todayTotals();
  const rows = historyRows();
  const g = state.goals.slice().sort((a,b) => daysUntil(a.horizon) - daysUntil(b.horizon))[0];
  return '<div class="band">' +
    '<div class="card band-card">' +
      '<div class="band-head"><p class="kicker">Alertes du jour</p><span class="badge">'+alerts.length+'</span></div>' +
      '<div class="band-list">' + alerts.slice(0,3).map(a =>
        '<div class="band-alert" style="--tint:'+a.c+'"><span class="ba-dot" style="background:'+a.c+'"></span><p>'+a.txt+'</p></div>'
      ).join('') + '</div>' +
    '</div>' +
    '<div class="card band-card">' +
      '<div class="band-head"><p class="kicker">Suivi</p><span class="badge">7 jours</span></div>' +
      '<div class="band-stats">' +
        '<div><span class="bs-k">Score</span><b>'+t.score+'<i>%</i></b></div>' +
        '<div><span class="bs-k">Série</span><b>'+streak()+'<i> j</i></b></div>' +
        '<div><span class="bs-k">Moyenne</span><b>'+Math.round(rows.reduce((a,r)=>a+r.score,0)/rows.length)+'<i>%</i></b></div>' +
        (g ? '<div><span class="bs-k">Échéance</span><b>J-'+daysUntil(g.horizon)+'</b><span class="bs-s">'+esc(g.title.split(' ')[0])+'</span></div>' : '') +
      '</div>' +
      '<div class="spark">' + rows.map(function(r){
        const on = r.today;
        const g1 = r.score>=75 ? 'linear-gradient(180deg,#A9D65C,#7CB518)' : r.score>=40 ? 'linear-gradient(180deg,#FFC86F,#F5A623)' : 'linear-gradient(180deg,#FFA88F,#F2603C)';
        if(r.vide) return '<span class="sp-bar vide" title="'+esc(r.label)+' · pas de donnée"></span>';
        return '<span class="sp-bar'+(on?' now':'')+'" style="height:'+clamp(r.score,6,100)+'%;background:'+g1+'" title="'+esc(r.label)+' · '+r.score+'%"></span>';
      }).join('') + '</div>' +
      '<div class="sp-days">' + rows.map(function(r){
        const lb = r.today ? 'auj.' : r.label.split(' ')[0].replace('.','');
        return '<span'+(r.today?' class="now"':'')+'>'+esc(lb)+'</span>';
      }).join('') + '</div>' +
    '</div>' +
  '</div>';
}

/* ---------- 11. Détail d'un bloc ---------- */
function detailHTML(b){
  if(!b) return '<div class="card pad"><p class="muted">Aucun bloc aujourd’hui. Ajoute des blocs dans l’onglet Config.</p></div>';
  const st = blockStats(b), mins = Math.max(0, num(b.end) - num(b.start));
  const suggested = RESOURCES.filter(r => r.skill === b.skill)[0];
  const isNow = currentBlock() && currentBlock().id === b.id;
  return '<div class="card detail slidein">' +
    '<div class="detail-head">' +
      '<div class="dh-ico" style="background:'+b.color+'">'+icon(b.icon,22)+'</div>' +
      '<div style="flex:1"><div class="dh-t">'+esc(b.label)+(isNow?' <span class="nowtag">maintenant</span>':'')+'</div>' +
        '<div class="dh-m"><span>'+hm(b.start)+' – '+hm(b.end)+'</span><span>·</span><span>'+fmtDur(mins)+'</span>' +
          '<span class="badge'+(st.all?' solid':'')+'">'+st.d+'/'+st.n+' faites</span></div></div>' +
    '</div>' +
    '<div class="tasks">' + b.tasks.map(function(t,i){
      return '<div class="task'+(state.done[t.id]?' done':'')+'" data-act="task" data-id="'+t.id+'" style="animation-delay:'+(i*45)+'ms">' +
        '<div class="chk"><svg viewBox="0 0 24 24">'+ICONS.check+'</svg></div>' +
        '<div class="task-tx">'+esc(t.t)+'</div><div class="task-d">'+t.d+' min</div></div>';
    }).join('') + '</div>' +
    (suggested ? '<div style="padding:14px 20px 0"><button class="lg" data-act="res:go" data-id="'+suggested.id+'" style="width:100%;justify-content:flex-start;gap:9px">' +
      '<span class="dot" style="background:'+suggested.tc+'"></span><span>Ressource suggérée · '+esc(suggested.title)+'</span>' +
      icon('arrow',13).replace('<svg','<svg style="margin-left:auto"') + '</button></div>' : '') +
    '<div class="detail-foot">' +
      '<button class="btn dark" data-act="block:all" data-id="'+b.id+'"'+(st.all?' disabled':'')+'>'+icon('check',15)+' Tout marquer fait</button>' +
      '<button class="btn" data-act="block:later" data-id="'+b.id+'">'+icon('clock',15)+' Reporter</button>' +
    '</div></div>';
}
function overdueTasks(){
  const m = nowMins(), out = [];
  state.blocks.forEach(function(b){
    if(b.end > m) return;
    b.tasks.forEach(function(t){
      if(!state.done[t.id] && !state.skipped[t.id]) out.push({ t:t, b:b });
    });
  });
  return out.sort((x,y) => y.b.end - x.b.end);
}
function catchupHTML(){
  const list = overdueTasks();
  if(!list.length){
    return '<div class="catchup empty"><span class="cu-ok">'+icon('check',14)+'</span><span>Aucune tâche en retard</span></div>';
  }
  const ouvert = state.catchupOpen === true;
  if(!ouvert){
    return '<button class="cu-bar" data-act="catchup:toggle">' +
      '<span class="cu-bar-ico">'+icon('clock',14)+'</span>' +
      '<span class="cu-bar-txt"><b>'+list.length+'</b> tâche'+(list.length>1?'s':'')+' en retard</span>' +
      '<span class="cu-bar-go">Rattraper '+icon('arrow',12)+'</span></button>';
  }
  const items = list.slice(0,2);
  return '<div class="catchup">' +
    '<div class="cu-head"><span class="kicker">Tâches dépassées</span><span class="badge">'+list.length+'</span>' +
      '<button class="cu-fold" data-act="catchup:toggle" title="Replier">'+icon('x',11)+'</button></div>' +
    '<div class="cu-list">' + items.map(function(it){
      return '<div class="cu-card" style="--c:'+it.b.color+'">' +
        '<div class="cu-meta"><span class="cu-time">'+hm(it.b.start)+'</span><span class="cu-blk">'+esc(it.b.label.split('—')[0].trim())+'</span></div>' +
        '<div class="cu-task">'+esc(it.t.t)+'</div>' +
        '<div class="cu-acts">' +
          '<button class="cu-btn ok" data-act="task:done" data-id="'+it.t.id+'">'+icon('check',14)+'<span>Fait</span></button>' +
          '<button class="cu-btn no" data-act="task:skip" data-id="'+it.t.id+'">'+icon('x',14)+'<span>Non</span></button>' +
        '</div></div>';
    }).join('') + '</div>' +
    (list.length > 2 ? '<p class="cu-more">+'+(list.length-2)+' autre(s) dans la liste du jour</p>' : '') +
  '</div>';
}
function legendHTML(){
  const m = nowMins();
  return '<div class="daylist">' + state.blocks.map(function(b){
    const st = blockStats(b);
    const isPast = b.end <= m, isNow = b.start <= m && b.end > m;
    const late = isPast && !st.all;
    const isSel = selectedBlock() && selectedBlock().id === b.id;
    const stateTxt = st.all ? 'fait' : (late ? 'manqué' : (isNow ? 'maintenant' : (isPast ? 'en cours de rattrapage' : 'à venir')));
    const cls = 'dayrow' + (isSel ? ' sel' : '') + (isNow ? ' now' : '') + (late ? ' late' : '') + (isPast && !late ? ' past' : '');
    const mark = st.all ? icon('check',13) : (late ? icon('x',13) : (isNow ? '<span class="live-dot"></span>' : ''));
    return '<button class="'+cls+'" data-act="seg" data-id="'+b.id+'" style="--c:'+b.color+'">' +
      '<span class="dl-bar"></span>' +
      '<span class="dl-time">'+hm(b.start)+'</span>' +
      '<span class="dl-lbl">'+esc(b.label)+'</span>' +
      '<span class="dl-prog">'+st.d+'/'+st.n+'</span>' +
      '<span class="dl-mark">'+mark+'</span>' +
    '</button>';
  }).join('') + '</div>';
}

/* ---------- 11 ter. Ajouter et gérer des tâches dans la journée ---------- */
let TACHE_ATTENTE = null;

function configItem(id){
  const c = state.config;
  if(id.indexOf('pray_') === 0) return c.prayers && c.prayers.items ? c.prayers.items[id.slice(5)] : null;
  if(id.indexOf('meal_') === 0) return c.meals ? c.meals[id.slice(5)] : null;
  if(id === 'gym') return c.gym || null;
  if(id.indexOf('work') === 0) return c.work || null;
  return (c.custom || []).find(function(x){ return x.id === id; }) || null;
}
function clearAnchors(){
  const c = state.config;
  const list = [];
  if(c.gym) list.push(c.gym);
  if(c.work) list.push(c.work);
  Object.keys(c.prayers && c.prayers.items || {}).forEach(function(k){ list.push(c.prayers.items[k]); });
  Object.keys(c.meals || {}).forEach(function(k){ list.push(c.meals[k]); });
  (c.custom || []).forEach(function(x){ list.push(x); });
  list.forEach(function(o){ if(o) delete o.anchor; });
}
function blocDeConfig(id){
  const o = configItem(id);
  if(!o) return null;
  const poser = function(v){ o.t = v; delete o.anchor; };
  if(id.indexOf('work') === 0) return { t:function(v){ const d = state.config.work.end - state.config.work.start; state.config.work.start = v; state.config.work.end = v + d; } };
  return { t:poser };
}
function conflitsAvec(t, dur, ignorerId){
  return state.blocks.filter(function(b){
    if(b.id === ignorerId) return false;
    return t < b.end && (t + dur) > b.start;
  }).map(function(b){ return { id:b.id, label:b.label, start:b.start, end:b.end, color:b.color }; });
}
function decalerConflits(t, dur, liste){
  const apres = Math.min(1439, t + dur + 5);
  liste.forEach(function(x){
    const src = blocDeConfig(x.id);
    if(src) src.t(apres);
  });
  rebuild();
}
function modalAjoutTache(start, end){
  const dispo = Math.max(10, (end || start + 30) - start);
  const dur = Math.min(60, dispo);
  openModal(
    '<div style="padding:20px 18px">' +
      '<p class="kicker">Nouvelle tâche</p>' +
      '<h3 class="serif" style="font-size:20px;margin:4px 0 14px">Créneau libre ' + hm(start) + ' → ' + hm(end || start + dur) + '</h3>' +
      '<label class="f" style="margin-bottom:10px"><span>Intitulé</span><input class="f" id="ntLabel" placeholder="Appeler le client, réviser…" autofocus/></label>' +
      '<div class="pick-grid" style="margin-bottom:12px">' +
        '<label class="f" style="margin:0"><span>Heure de début</span><input class="f" type="time" id="ntStart" step="300" value="' + hm(start) + '"/></label>' +
        '<label class="f" style="margin:0"><span>Durée (min)</span><input class="f" type="number" id="ntDur" min="5" max="240" step="5" value="' + dur + '"/></label>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn dark" data-act="task:add">' + icon('plus',14) + ' Ajouter au cercle</button>' +
        '<button class="btn ghost" data-act="modal:close">Annuler</button>' +
      '</div>' +
      '<p class="g-sub" style="margin:12px 0 0">La tâche apparaît dans le cercle et dans ta liste. Tu pourras la décaler à tout moment.</p>' +
    '</div>');
}
function modalConflitTache(label, t, dur, liste){
  TACHE_ATTENTE = { label:label, t:t, dur:dur };
  openModal(
    '<div style="padding:20px 18px">' +
      '<p class="kicker">Créneau déjà réservé</p>' +
      '<h3 class="serif" style="font-size:19px;margin:4px 0 10px">« ' + esc(label) + ' » à ' + hm(t) + ' (' + dur + ' min)</h3>' +
      '<p class="muted" style="margin:0 0 8px;font-size:13px">Ce créneau est déjà occupé par :</p>' +
      '<ul style="margin:0 0 14px 18px;font-size:13px;line-height:1.7">' +
        liste.map(function(b){ return '<li><b>' + esc(b.label) + '</b> · ' + hm(b.start) + '–' + hm(b.end) + '</li>'; }).join('') +
      '</ul>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn dark" data-act="task:add-shift">' + icon('refresh',14) + ' Décaler après ma tâche</button>' +
        '<button class="btn ghost" data-act="modal:close">Annuler l’ajout</button>' +
      '</div>' +
      '<p class="g-sub" style="margin:12px 0 0">« Décaler » repousse le bloc existant juste après le tien (' + hm(Math.min(1439, t + dur + 5)) + '), puis recalcule la journée.</p>' +
    '</div>');
}
function creerTache(label, t, dur){
  state.config.custom = state.config.custom || [];
  const id = 'c_' + Date.now().toString(36);
  state.config.custom.push({ id:id, label:label, t:t, dur:dur, icon:'spark', color:'#9AA3AE', skill:'perso' });
  rebuild();
  state.sel = id; state.bub = id; state.bubFresh = true;
  save(); render(); closeModal();
  toast('« ' + label + ' » ajoutée à ' + hm(t));
}

/* ---------- 11 bis. Bulle ancrée au cercle ---------- */
function bubbleHTML(){
  const b = state.blocks.find(x => x.id === state.bub);
  if(!b) return '';
  const st = blockStats(b);
  const isNow = currentBlock() && currentBlock().id === b.id;
  const suggested = RESOURCES.filter(r => r.skill === b.skill)[0];
  const pct = Math.round(st.d / Math.max(1, st.n) * 100);
  return '<div class="bubble" id="bubble" data-side="right" style="--c:'+b.color+'">' +
    '<span class="bub-tail"></span>' +
    '<div class="bub-head">' +
      '<span class="bub-ico" style="background:'+b.color+'">'+icon(b.icon,15)+'</span>' +
      '<div class="bub-tt"><b>'+esc(b.label)+'</b>' +
        '<span>'+hm(b.start)+'–'+hm(b.end)+' · '+fmtDur(b.end-b.start)+(isNow?' · maintenant':'')+'</span></div>' +
      '<button class="bub-x" data-act="bub:close" aria-label="Fermer">'+icon('x',13)+'</button>' +
    '</div>' +
    '<div class="bub-bar"><i style="width:'+pct+'%;background:'+b.color+'"></i></div>' +
    '<div class="bub-tasks">' + b.tasks.map(function(t){
      return '<button class="bub-task'+(state.done[t.id]?' done':'')+'" data-act="task" data-id="'+t.id+'">' +
        '<span class="bub-chk">'+icon('check',10)+'</span>' +
        '<span class="bub-tx">'+esc(t.t)+'</span>' +
        '<span class="bub-d">'+t.d+'′</span>' +
      '</button>';
    }).join('') + '</div>' +
    (suggested ? '<button class="bub-res" data-act="res:go" data-id="'+suggested.id+'">' +
      '<span class="dot" style="background:'+suggested.tc+'"></span><span>'+esc(suggested.title)+'</span>'+icon('arrow',12)+'</button>' : '') +
    '<div class="bub-move">' +
      '<button class="bub-mv" data-act="block:shift" data-id="'+b.id+'" data-n="-15" title="Avancer de 15 min">−15</button>' +
      '<span>'+hm(b.start)+' → '+hm(b.end)+'</span>' +
      '<button class="bub-mv" data-act="block:shift" data-id="'+b.id+'" data-n="15" title="Repousser de 15 min">+15</button>' +
    '</div>' +
    '<div class="bub-foot"><span><b>'+st.d+'/'+st.n+'</b> tâches faites</span>' +
      '<button class="bub-all" data-act="block:all" data-id="'+b.id+'"'+(st.all?' disabled':'')+'>'+icon('check',11)+'Tout fait</button></div>' +
  '</div>';
}
function positionBubble(){
  var card = document.querySelector('.circle-card');
  var bub = document.getElementById('bubble');
  var wrap = document.querySelector('.circle-wrap');
  if(!card || !bub || !wrap) return;
  var b = state.blocks.find(function(x){ return x.id === state.bub; });
  if(!b) return;
  var mobile = window.innerWidth <= 720;
  var cr = card.getBoundingClientRect();
  if(!cr.width) return;
  var cw = cr.width;

  /* le cercle « s'écarte » pour laisser la place à la bulle */
  if(mobile){
    wrap.style.maxWidth = Math.min(300, cw - 60) + 'px';
    wrap.style.marginLeft = 'auto';
    wrap.style.marginRight = 'auto';
  } else {
    var inner = cw - 44;
    var ringW = Math.min(440, Math.max(258, inner - 322));
    wrap.style.maxWidth = ringW + 'px';
    wrap.style.marginLeft = '0';
    wrap.style.marginRight = 'auto';
  }
  bub.style.width = mobile ? Math.min(cw - 24, 430) + 'px' : '296px';

  var wr = wrap.getBoundingClientRect();
  var chh = card.offsetHeight;
  var k = wr.width / 380;
  var sp = daySpan(), span = sp.t1 - sp.t0;
  var aMid = (((b.start + b.end)/2 - sp.t0) / span) * 360;
  var rad = (aMid - 90) * Math.PI/180;
  var ax = (wr.left - cr.left) + (190 + 158 * Math.cos(rad)) * k;
  var ay = (wr.top - cr.top) + (190 + 158 * Math.sin(rad)) * k;
  var W = bub.offsetWidth, H = bub.offsetHeight;
  var left, top, side, tailX = 0, tailY = 0;

  if(mobile){
    bub.style.left = '';
    bub.style.top = '';
    bub.dataset.side = 'down';
    left = bub.getBoundingClientRect().left - cr.left;
    tailX = Math.max(22, Math.min(W - 22, ax - left));
  } else {
    left = (wr.left - cr.left) + wr.width + 18;
    top = Math.max(6, Math.min(chh - H - 8, ay - H / 2));
    side = 'left';
    tailY = Math.max(24, Math.min(H - 24, ay - top));
    card.style.minHeight = (top + H + 16) + 'px';
  }
  if(!mobile){
    bub.style.left = left + 'px';
    bub.style.top = top + 'px';
    bub.dataset.side = side;
  }
  bub.style.setProperty('--ty', tailY + 'px');
  bub.style.setProperty('--tx', tailX + 'px');
  bub.style.transformOrigin = (side === 'left' ? '0px ' + tailY + 'px' : tailX + 'px 0px');
  card.classList.add('bub-open');
  bub.classList.add('on');
}
function followBubble(){
  var t0 = performance.now();
  (function step(){
    if(!state.bub || !document.getElementById('bubble')) return;
    positionBubble();
    if(performance.now() - t0 < 420) requestAnimationFrame(step);
  })();
}
function clearBubbleLayout(){
  const card = document.querySelector('.circle-card');
  if(!card) return;
  card.classList.remove('bub-open');
  card.style.paddingBottom = '';
  card.style.minHeight = '';
  const w = document.querySelector('.circle-wrap');
  if(w) w.classList.remove('shrink');
}

function installCardHTML(){
  if(state.installSeen) return '';
  if(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return '';
  if(navigator.standalone) return '';
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(!deferredInstall && !ios) return '';
  return '<div class="card pad install-mini" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;border:1px solid rgba(255,255,255,.9)">' +
    '<span style="width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:linear-gradient(135deg,#FFAE33,#FF4D5A);color:#fff;flex:none">'+icon('download',18)+'</span>' +
    '<div style="flex:1;min-width:180px"><div style="font-weight:700;font-size:13.5px">Installe Pulse sur ton téléphone</div>' +
    '<div class="g-sub">'+(ios ? 'Safari → Partager → « Sur l’écran d’accueil »' : 'Icône sur l’écran d’accueil, plein écran, accessible hors réseau')+'</div></div>' +
    '<button class="btn dark" data-act="app:install">'+icon('download',14)+' Installer</button>' +
    '<button class="btn ghost" data-act="app:later">Plus tard</button>' +
  '</div>';
}
function todayHTML(){
  const t = todayTotals();
  return '<div class="today-flow">' + installCardHTML() + bandHTML() +
    '<div class="grid-today">' +
      '<div class="card circle-card">' +
        '<div class="circle-head">' +
          '<div class="ch-left"><p class="kicker">Ton cercle du jour</p><h2 class="serif">'+frLong(new Date())+'</h2>' +
            '<span class="badge">'+t.done+' / '+t.total+' tâches</span>' +
            '<button class="chip" style="margin-left:8px" data-act="gap-now">'+icon('plus',13)+' Ajouter une tâche</button>' +
            '<button class="chip '+(state.showReal !== false ? 'on' : '')+'" style="margin-left:6px" data-act="real:toggle" ' +
              'title="Cercle extérieur : ce qui est réellement vécu">' +
              icon('target',13) + ' Réel ' + (state.showReal !== false ? 'affiché' : 'masqué') + '</button></div>' +
          catchupHTML() +
        '</div>' +
        '<div class="circle-wrap">'+circleHTML()+hubHTML()+'</div>' +
        bubbleHTML() +
        (state.dragHint === false ? '' : '<p class="ring-hint" id="ringHint">'+icon('drag',12)+' Glisse un segment pour le déplacer · touche-le pour ouvrir le détail</p>') +
        '<div class="statline">'+planStats()+'</div>' +
        '<div class="legend">'+legendHTML()+'</div>' +
      '</div>' +
      '<div>' + goalsMiniHTML() +
        '<div class="card pad" style="margin-top:20px">' +
          '<p class="kicker">Ma journée type</p>' +
          '<p class="muted" style="margin:0 0 12px">Sommeil, travail, prières, repas, sport : tout est paramétrable.</p>' +
          '<button class="btn" data-act="view" data-id="cfg" style="width:100%;justify-content:center">'+icon('settings',15)+' Configurer ma journée</button>' +
        '</div>' +
      '</div>' +
    '</div></div>';
}

/* ---------- 12. Objectifs ---------- */
function ringSmall(p, color, size){
  const s = size || 64, r = s/2 - 5, c = 2*Math.PI*r;
  return '<div class="ring-s" style="width:'+s+'px;height:'+s+'px">' +
    '<svg width="'+s+'" height="'+s+'"><circle cx="'+s/2+'" cy="'+s/2+'" r="'+r+'" fill="none" stroke="#F1ECE2" stroke-width="5"/>' +
    '<circle cx="'+s/2+'" cy="'+s/2+'" r="'+r+'" fill="none" stroke="'+color+'" stroke-width="5" stroke-linecap="round" ' +
    'stroke-dasharray="'+(c*p/100).toFixed(1)+' '+c.toFixed(1)+'"/></svg><b>'+p+'%</b></div>';
}

function goalsMiniHTML(){
  if(!state.goals.length) return '<div class="card pad"><p class="kicker">Objectifs</p><p class="muted" style="margin:0">Aucun objectif pour l’instant.</p></div>';
  return '<div class="card pad">' +
    '<div class="band-head" style="margin-bottom:2px"><p class="kicker" style="margin:0">Objectifs en cours</p><span class="badge">'+state.goals.length+'</span></div>' +
    state.goals.slice(0,3).map(function(g){
      const w = goalWeekDone(g), p = clamp(Math.round(w / g.weekly * 100), 0, 100);
      return '<div class="gm">' + ringSmall(p, g.color, 46) +
        '<div class="gm-txt"><b>'+esc(g.title)+'</b><span>'+w+'/'+g.weekly+' cette semaine · dans '+daysUntil(g.horizon)+' j</span></div>' +
        '<button class="gm-btn" data-act="goal:log" data-id="'+g.key+'" aria-label="Logger">'+icon('plus',13)+'</button></div>';
    }).join('') +
    '<button class="btn ghost" data-act="view" data-id="goals" style="width:100%;justify-content:center;margin-top:12px">Voir mes objectifs</button>' +
  '</div>';
}

function goalsHTML(){
  return '<div class="goal-grid">' + state.goals.map(function(g){
    const w = goalWeekDone(g), p = clamp(Math.round(w/g.weekly*100),0,100);
    return '<div class="card goal">' +
      '<div class="goal-top">' + ringSmall(p, g.color) +
        '<div><div class="g-title">'+esc(g.title)+'</div><div class="g-sub">'+esc(g.sub)+'</div></div></div>' +
      '<div class="g-bar"><i style="width:'+(g.global||0)+'%;background:'+g.color+'"></i></div>' +
      '<div class="g-meta"><span>Niveau : '+esc(g.level||'—')+' · '+(g.global||0)+' %</span><span>dans '+daysUntil(g.horizon)+' jours</span></div>' +
      '<ul class="g-acts">' + g.actions.map(a => '<li>'+esc(a)+'</li>').join('') + '</ul>' +
      '<div style="display:flex;gap:8px;margin-top:16px">' +
        '<button class="btn" style="flex:1;justify-content:center" data-act="goal:log" data-id="'+g.key+'">'+icon('plus',14)+' Logger</button>' +
        '<button class="btn ghost" data-act="goal:del" data-id="'+g.key+'">'+icon('trash',15)+'</button>' +
      '</div></div>';
  }).join('') +
  '<button class="card goal add-card" data-act="goal:new">' +
    '<div style="display:grid;place-items:center;color:var(--ink3);margin-bottom:10px">'+icon('plus',22)+'</div>' +
    '<div style="font-size:14px;font-weight:700">Nouvel objectif</div>' +
    '<p class="muted" style="max-width:230px;margin:6px auto 0">Langue, sport, communication, business… Pulse ajoute les blocs et les ressources.</p>' +
  '</button></div>';
}

/* ---------- 13. Ressources ---------- */
function resHTML(){
  const f = state.resFilter;
  const items = RESOURCES.filter(r => f === 'all' || r.skill === f);
  return '<div class="chips">' + Object.keys(SKILL_LABEL).map(k =>
      '<button class="chip'+(f===k?' on':'')+'" data-act="res:filter" data-id="'+k+'">'+SKILL_LABEL[k]+'</button>').join('') + '</div>' +
    '<div class="res-grid">' + items.map(function(r){
      const done = !!state.resDone[r.id];
      return '<div class="card res'+(done?' done':'')+'">' +
        '<div class="res-top"><span class="type" style="background:'+r.tc+'1A;color:'+r.tc+'">'+esc(r.type)+'</span>' +
          '<span class="badge">'+r.mins+' min · '+esc(r.level)+'</span></div>' +
        '<h4>'+esc(r.title)+'</h4><p>'+esc(r.desc)+'</p>' +
        '<div class="res-foot"><a class="btn" href="'+r.url+'" target="_blank" rel="noopener">'+icon('arrow',14)+' Ouvrir</a>' +
        '<button class="btn '+(done?'dark':'')+'" data-act="res:done" data-id="'+r.id+'">'+(done?'Fait':'Marquer fait')+'</button></div></div>';
    }).join('') + '</div>' +
    '<p class="muted" style="margin-top:18px">Chaque ressource validée alimente ton suivi et peut apparaître dans le rapport envoyé par email.</p>';
}

/* ---------- 14. Suivi ---------- */
function trackHTML(){
  const rows = historyRows(), t = todayTotals();
  const avg = moyenneJours(7);
  const act = tempsParActivite(7);
  const blocksOk = state.blocks.filter(b => blockStats(b).all).length;
  return '<div class="stat-grid">' +
      '<div class="card stat" style="--tint:rgba(255,174,51,.16)"><div class="k">Score du jour</div><div class="v">'+t.score+'<i>%</i></div><div class="d">'+t.done+' / '+t.total+' tâches</div></div>' +
      '<div class="card stat" style="--tint:rgba(242,96,60,.14)"><div class="k">Série</div><div class="v">'+streak()+'<i> j</i></div><div class="d">jours ≥ 55 %</div></div>' +
      '<div class="card stat" style="--tint:rgba(75,95,224,.13)"><div class="k">Moyenne 7 jours</div><div class="v">'+avg+'<i>%</i></div><div class="d">objectif : 75 %</div></div>' +
      '<div class="card stat" style="--tint:rgba(14,143,132,.13)"><div class="k">Blocs complets</div><div class="v">'+blocksOk+'<i>/'+state.blocks.length+'</i></div><div class="d">aujourd’hui</div></div>' +
    '</div>' +
    '<div class="card pad" style="margin-bottom:20px"><p class="kicker">7 derniers jours</p>' +
      '<div class="chart-plot">' +
        '<div class="chart-line" style="bottom:'+avg+'%"><b>moyenne</b></div>' +
        rows.map(function(r){
          if(r.vide) return '<div class="bar-w"><div class="bar vide" title="'+esc(r.label)+' · pas de donnée"></div></div>';
          const gr = r.score>=75 ? 'linear-gradient(180deg,#A9D65C,#6FA915)' : r.score>=40 ? 'linear-gradient(180deg,#FFC86F,#F09A0C)' : 'linear-gradient(180deg,#FFA88F,#EC5330)';
          return '<div class="bar-w"><div class="bar'+(r.today?' today':'')+'" style="height:'+clamp(r.score,4,100)+'%;background:'+(r.today?'':gr)+'" title="'+esc(r.label)+' · '+r.score+' %"></div></div>';
        }).join('') +
      '</div>' +
      '<div class="chart-lbls">' + rows.map(r => '<span>'+esc(r.label.split(' ')[0])+'</span>').join('') + '</div>' +
    '</div>' +
    '<div class="card pad" style="margin-bottom:20px"><p class="kicker">5 dernières semaines</p>' +
      heatmapHTML() +
      '<p class="muted" style="margin:12px 0 0;font-size:12px">Chaque case est une journée : plus la couleur est dense, plus la journée a été tenue. Les cases pâles sont des jours sans donnée.</p>' +
    '</div>' +
    '<div class="card pad" style="margin-bottom:20px"><p class="kicker">Temps réalisé par activité · 7 jours</p>' +
      (act.length ? '<div class="act-list">' + act.slice(0,6).map(function(a){
        const p = Math.round(a.min / Math.max(1, act[0].min) * 100);
        return '<div class="act-row"><span class="act-l">'+esc(SKILL_LABEL[a.skill] || a.skill)+'</span>' +
          '<span class="act-b"><i style="width:'+Math.max(4,p)+'%"></i></span>' +
          '<b>'+fmtDur(a.min)+'</b></div>';
      }).join('') + '</div>'
        : '<p class="muted" style="margin:0">Rien encore : coche des tâches aujourd’hui et ce tableau se remplit.</p>') +
    '</div>' +
    '<div class="card pad" style="margin-bottom:20px"><p class="kicker">Historique</p>' +
      '<table><thead><tr><th>Jour</th><th>Tâches</th><th>Score</th><th>Statut</th></tr></thead><tbody>' +
      rows.slice().reverse().map(function(r){
        if(r.vide) return '<tr><td><b>'+esc(r.label)+'</b></td><td>—</td><td><span class="muted" style="font-size:12px">pas de donnée</span></td><td>—</td></tr>';
        const col = r.score >= 75 ? '#7CB518' : (r.score >= 55 ? '#F5A623' : '#F2603C');
        return '<tr><td><b>'+esc(r.label)+'</b></td><td>'+r.done+' / '+r.total+'</td>' +
          '<td><span class="mini-bar"><i style="width:'+r.score+'%;background:'+col+'"></i></span> <span style="margin-left:6px">'+r.score+'%</span></td>' +
          '<td>'+(r.score>=75?'Excellent':r.score>=55?'Correct':'À rattraper')+'</td></tr>';
      }).join('') + '</tbody></table></div>' +
    '<div class="card pad"><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center">' +
      '<div><p class="kicker">Rapport & alertes</p><div class="g-title">Ton récapitulatif de journée, par email</div>' +
      '<p class="muted" style="margin:4px 0 0">Envoyé à '+esc(state.user.email||'—')+' chaque soir à '+state.settings.emailHour+'.</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn" data-act="report:show">'+icon('mail',15)+' Prévisualiser</button>' +
        '<button class="btn dark" data-act="report:send">'+icon('send',15)+' Envoyer maintenant</button></div></div></div>';
}

/* ---------- 15. Config ---------- */
function timeField(label, field, value, step){
  return '<label class="f" style="margin:0"><span>'+label+'</span>' +
    '<input class="f" type="time" data-field="'+field+'" data-cfg="1" value="'+hm(value)+'" step="'+(step||300)+'"/></label>';
}
function numField(label, field, value, min, max, step){
  return '<label class="f" style="margin:0"><span>'+label+'</span>' +
    '<input class="f" type="number" min="'+(min||1)+'" max="'+(max||999)+'" step="'+(step||5)+'" data-field="'+field+'" data-cfg="1" value="'+value+'"/></label>';
}
function dayChips(field, days){
  return '<div class="chips" style="margin:0">' + DAYS.map(d =>
    '<button class="chip '+(days.indexOf(d.i)!==-1?'on':'')+'" data-act="cfg:day" data-field="'+field+'" data-id="'+d.i+'" style="padding:6px 11px;font-size:11.5px">'+d.l+'</button>').join('') + '</div>';
}
function cfgHTML(){
  const c = state.config;
  return '<div class="cfg-grid">' +
    /* identité */
    '<div class="card pad">' +
      '<p class="kicker">Profil</p>' +
      '<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px">' +
        '<div class="avatar" style="width:48px;height:48px;font-size:15px">'+esc((state.user.prenom||'E').slice(0,1).toUpperCase())+'</div>' +
        '<div><div class="g-title">'+esc(state.user.prenom)+' '+esc(state.user.nom||'')+'</div>' +
        '<div class="g-sub">'+esc(state.user.email||'—')+'</div></div></div>' +
      '<div class="g-sub" style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:14px">' +
        '<span>'+icon('phone',13)+' '+esc(state.user.tel||'—')+'</span>' +
        '<span>'+icon('pin',13)+' '+esc(state.user.ville||'—')+'</span>' +
        '<span>'+icon('clock',13)+' '+hm(c.sleep.wake)+' → '+hm(c.sleep.sleep)+'</span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn dark" data-act="auth:open">'+icon('user',14)+' Modifier mes informations</button>' +
        '<button class="btn ghost" data-act="ob:restart">'+icon('refresh',14)+' Refaire l’onboarding</button>' +
        '<button class="btn ghost" data-act="reset">Réinitialiser</button></div>' +
    '</div>' +
    /* sommeil */
    '<div class="card pad">' +
      '<p class="kicker">Sommeil</p>' +
      '<div class="cfg-2">' + timeField('Réveil','sleep.wake',c.sleep.wake) + timeField('Coucher','sleep.sleep',c.sleep.sleep) + '</div>' +
      '<p class="muted" style="margin:12px 0 0;font-size:12px">Nuit de <b>'+fmtDur((c.sleep.wake - c.sleep.sleep + 1440) % 1440)+'</b> · journée éveillée de <b>'+fmtDur((c.sleep.sleep - c.sleep.wake + 1440) % 1440)+'</b>. Le cercle se cale sur ces deux bornes.</p>' +
    '</div>' +
    /* travail */
    '<div class="card pad">' +
      '<div class="band-head"><p class="kicker">Travail / études</p>' +
        '<button class="sw'+(c.work.on?' on':'')+'" data-act="cfg:toggle" data-id="work.on"></button></div>' +
      (c.work.on ?
        '<div class="cfg-2">' +
          '<label class="f" style="margin:0"><span>Intitulé</span><input class="f" data-field="work.label" data-cfg="1" value="'+esc(c.work.label)+'"/></label>' +
          '<div></div>' +
          timeField('Début','work.start',c.work.start) + timeField('Fin','work.end',c.work.end) +
          timeField('Pause début','work.brkStart',c.work.brkStart) + timeField('Pause fin','work.brkEnd',c.work.brkEnd) +
        '</div>' +
        '<p class="kicker" style="margin-top:14px">Jours travaillés</p>' + dayChips('work.days', c.work.days)
        : '<p class="muted" style="margin:8px 0 0">Aucun bloc de travail dans ta journée.</p>') +
    '</div>' +
    /* prières */
    '<div class="card pad">' +
      '<div class="band-head"><p class="kicker">Prières</p>' +
        '<button class="sw'+(c.prayers.on?' on':'')+'" data-act="cfg:toggle" data-id="prayers.on"></button></div>' +
      (c.prayers.on ?
        '<label class="f" style="margin:0 0 12px"><span>Ville (horaires indicatifs)</span>' +
          '<select class="f" data-field="city" data-cfg="1">' + Object.keys(CITY_PRESETS).map(v =>
            '<option value="'+v+'"'+(c.city===v?' selected':'')+'>'+v+'</option>').join('') + '</select></label>' +
        PRAYERS.map(function(p){
          const it = c.prayers.items[p.k];
          return '<div class="cfg-row">' +
            '<button class="sw sm'+(it.on?' on':'')+'" data-act="cfg:prayer" data-id="'+p.k+'"></button>' +
            '<span class="cfg-lbl">'+p.l+'</span>' +
            '<input class="f" type="time" data-field="prayers.items.'+p.k+'.t" data-cfg="1" value="'+hm(it.t)+'" step="300"/>' +
          '</div>';
        }).join('') +
        '<div style="margin-top:12px">' + numField('Durée de chaque prière (min)', 'prayers.dur', c.prayers.dur, 5, 60, 5) + '</div>'
        : '<p class="muted" style="margin:8px 0 0">Les prières ne sont pas bloquées dans ta journée.</p>') +
    '</div>' +
    /* repas */
    '<div class="card pad">' +
      '<p class="kicker">Repas</p>' +
      [['breakfast','Petit-déjeuner'],['lunch','Déjeuner'],['dinner','Dîner']].map(function(m){
        const it = c.meals[m[0]];
        return '<div class="cfg-row">' +
          '<button class="sw sm'+(it.on?' on':'')+'" data-act="cfg:meal" data-id="'+m[0]+'"></button>' +
          '<span class="cfg-lbl">'+m[1]+'</span>' +
          '<input class="f" type="time" data-field="meals.'+m[0]+'.t" data-cfg="1" value="'+hm(it.t)+'" step="300"/>' +
        '</div>';
      }).join('') +
    '</div>' +
    /* sport */
    '<div class="card pad">' +
      '<div class="band-head"><p class="kicker">Sport</p>' +
        '<button class="sw'+(c.gym.on?' on':'')+'" data-act="cfg:toggle" data-id="gym.on"></button></div>' +
      (c.gym.on ?
        '<div class="cfg-2">' +
          '<label class="f" style="margin:0"><span>Lieu / type</span><input class="f" data-field="gym.label" data-cfg="1" value="'+esc(c.gym.label)+'"/></label>' +
          '<div></div>' +
          timeField('Heure','gym.t',c.gym.t) +
          '<label class="f" style="margin:0"><span>Durée (min)</span><input class="f" type="number" min="20" max="150" step="5" data-field="gym.d" data-cfg="1" value="'+c.gym.d+'"/></label>' +
        '</div>' +
        '<p class="kicker" style="margin-top:14px">Jours de sport</p>' + dayChips('gym.days', c.gym.days)
        : '') +
    '</div>' +
    /* blocs d'apprentissage */
    '<div class="card pad">' +
      '<p class="kicker">Blocs d’apprentissage & habitudes</p>' +
      '<div class="pick-grid" style="margin-top:4px">' + CATALOG.map(function(b){
        const on = c.blocks.indexOf(b.id) !== -1;
        return '<button class="pick'+(on?' on':'')+'" data-act="cfg:block" data-id="'+b.id+'">' +
          '<span class="pi" style="background:'+b.color+'">'+icon(b.icon,16)+'</span>' +
          '<span><span class="pick-t">'+esc(b.label)+'</span><span class="pick-s">'+fmtDur(b.dur)+' · '+b.tasks.length+' tâches</span></span></button>';
      }).join('') + '</div>' +
      (c.custom.length ? '<div class="chips" style="margin-top:12px">' + c.custom.map(function(cu){
        return '<button class="chip on" data-act="cfg:rmcustom" data-id="'+cu.id+'">'+esc(cu.label)+' ✕</button>';
      }).join('') + '</div>' : '') +
      '<button class="btn" style="margin-top:14px;width:100%;justify-content:center" data-act="block:new">'+icon('plus',15)+' Ajouter un bloc personnalisé</button>' +
    '</div>' +
    /* objectifs */
    '<div class="card pad">' +
      '<p class="kicker">Objectifs</p>' +
      (state.goals.length ? '<div style="display:grid;gap:10px;margin-bottom:12px">' + state.goals.map(g =>
        '<div class="cfg-row" style="border:none;padding:6px 0"><span class="cfg-lbl" style="flex:1">' +
          '<span class="dot" style="display:inline-block;background:'+g.color+';margin-right:8px"></span>'+esc(g.title)+'</span>' +
        '<span class="badge">'+g.weekly+'×/sem · J-'+daysUntil(g.horizon)+'</span>' +
        '<button class="btn ghost" data-act="goal:del" data-id="'+g.key+'" style="padding:6px">'+icon('minus',14)+'</button></div>').join('') + '</div>'
        : '<p class="muted">Aucun objectif.</p>') +
      '<button class="btn dark" style="width:100%;justify-content:center" data-act="goal:new">'+icon('plus',15)+' Ajouter un objectif</button>' +
    '</div>' +
    /* compte */
    '<div class="card pad" id="accountCard">' + compteHTML() + '</div>' +
    /* application */
    '<div class="card pad" id="appCard">' +
      '<p class="kicker">Application</p>' +
      '<p class="muted" style="margin:0 0 12px;font-size:12px">Pulse s’installe sur ton téléphone (Android, iPhone) : icône sur l’écran d’accueil, plein écran, et ça marche sans réseau.</p>' +
      '<button class="btn dark" id="installBtn" style="width:100%;justify-content:center" data-act="app:install">'+icon('download',15)+' Installer Pulse</button>' +
      '<p class="g-sub" id="installHint" style="margin:10px 0 0;font-size:11.5px">' +
        'Sur iPhone : Safari → Partager → « Sur l’écran d’accueil ».<br>Sur Android : Chrome → menu → « Installer l’application ».</p>' +
      '<div class="g-sub" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px;border-top:1px solid var(--line);padding-top:10px">' +
        '<span>v5 · prototype</span><span>Firebase · Firestore</span><span>'+(location.protocol==='file:'?'mode fichier':'mode web')+'</span></div>' +
    '</div>' +
    /* rappels */
    '<div class="card pad">' +
      '<p class="kicker">Rappels & rapports</p>' +
      [['remMorning','Rappel du matin','Résumé de ta journée à 06:25'],
       ['remNext','Rappel du bloc suivant','10 min avant chaque bloc'],
       ['remPrayer','Rappel des prières','5 min avant chaque prière'],
       ['remEvening','Revue du soir','Bilan et intention à 21:30'],
       ['emailDaily','Rapport quotidien par email','Récapitulatif chaque soir'],
       ['emailWeekly','Résumé hebdomadaire','Objectifs et progression le dimanche']].map(function(r){
        return '<div class="toggle"><div><div style="font-size:13.5px;font-weight:600">'+r[1]+'</div>' +
          '<div class="g-sub">'+r[2]+'</div></div>' +
          '<button class="sw'+(state.settings[r[0]]?' on':'')+'" data-act="set:toggle" data-id="'+r[0]+'"></button></div>';
      }).join('') +
    '</div>' +
  '</div>';
}

/* ---------- 16. Onboarding ---------- */
const OB_STEPS = 9;
function obField(label, field, value, type, extra){
  return '<label class="f" style="margin:0"><span>'+label+'</span>' +
    '<input class="f" '+(type==='time' ? 'type="time" step="300"' : '')+' '+(extra||'') +
    ' data-field="'+field+'" value="'+esc(value)+'"/></label>';
}
function onboardingHTML(){
  const ob = state.ob;
  const dots = Array.apply(null, {length:OB_STEPS}).map((_,i) => '<i class="'+(i <= ob.step-1 ? 'on' : '')+'"></i>').join('');
  let body = '';

  if(ob.step === 1){
    body = '<h2 class="serif" style="font-size:28px">Fais connaissance avec Pulse.</h2>' +
      '<p class="muted" style="max-width:560px;margin:8px 0 20px">9 étapes rapides pour construire une journée qui te ressemble : tes horaires, ton travail, tes prières, tes repas, ton sport, tes objectifs. Tout reste modifiable ensuite.</p>' +
      '<div class="pick-grid" style="margin-bottom:14px">' +
        obField('Prénom','prenom',ob.prenom,'text','placeholder="Yasmine"') +
        obField('Nom','nom',ob.nom,'text','placeholder="El Amrani"') +
      '</div>' +
      '<div class="pick-grid" style="margin-bottom:14px">' +
        obField('Téléphone','tel',ob.tel,'tel','placeholder="+212 6 12 34 56 78"') +
        obField('Email (rapports)','email',ob.email,'email','placeholder="prenom@exemple.com"') +
      '</div>' +
      '<label class="f" style="margin:0"><span>Ville</span><select class="f" data-field="ville">' +
        Object.keys(CITY_PRESETS).map(v => '<option value="'+v+'"'+(ob.ville===v?' selected':'')+'>'+v+'</option>').join('') +
      '</select></label>' +
      (cloudActif() ? '<p class="muted" style="margin-top:16px;font-size:12.5px">Tu as déjà un compte Pulse ? ' +
        '<button class="chip" data-act="auth:open" style="margin-left:6px">Se connecter</button></p>' : '');
  }

  if(ob.step === 2){
    const night = (ob.wake - ob.sleep + 1440) % 1440;
    body = '<h2 class="serif" style="font-size:26px">Ton rythme & ton sommeil</h2>' +
      '<p class="muted" style="margin:8px 0 18px">Le cercle se cale sur ton réveil et ton coucher. C’est la base de la répartition.</p>' +
      '<div class="pick-grid" style="margin-bottom:16px">' +
        obField('Heure de réveil','wake',hm(ob.wake),'time') +
        obField('Heure de coucher','sleep',hm(ob.sleep),'time') +
      '</div>' +
      '<div class="alert" style="box-shadow:none;background:#FBF8F2"><div class="ai" style="background:#F2A63B1A"><span style="color:#F2A63B">'+icon('moon',15)+'</span></div>' +
        '<p>Nuit prévue : <b>'+fmtDur(night)+'</b>' + (night < 420 ? ' — un peu court, Pulse privilégiera des blocs légers le soir.' : ' — bon équilibre.') + '</p></div>' +
      '<p class="kicker" style="margin-top:18px">Tu es plutôt…</p>' +
      '<div class="chips">' + [['matin','Du matin'],['neutre','Variable'],['soir','Du soir']].map(function(c){
        return '<button class="chip '+(ob.chrono===c[0]?'on':'')+'" data-act="ob:chrono" data-id="'+c[0]+'">'+c[1]+'</button>';
      }).join('') + '</div>';
  }

  if(ob.step === 3){
    body = '<h2 class="serif" style="font-size:26px">Ton travail ou tes études</h2>' +
      '<p class="muted" style="margin:8px 0 18px">Ces heures deviennent des blocs non négociables. Pulse placera le reste autour.</p>' +
      '<div class="band-head" style="padding:12px 0;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)">' +
        '<div><div style="font-size:13.5px;font-weight:600">J’ai des horaires de travail / cours</div>' +
        '<div class="g-sub">Shift, télétravail, indépendant, étudiant…</div></div>' +
        '<button class="sw'+(ob.workOn?' on':'')+'" data-act="ob:toggle" data-id="workOn"></button></div>' +
      (ob.workOn ?
        '<div style="margin-top:16px">' +
          '<div class="pick-grid" style="margin-bottom:14px">' +
            obField('Intitulé (ex. Bureau, Cours, Freelance)','workLabel',ob.workLabel,'text','') +
            obField('Début','workStart',hm(ob.workStart),'time') +
            obField('Fin','workEnd',hm(ob.workEnd),'time') +
            obField('Pause déjeuner — début','brkStart',hm(ob.brkStart),'time') +
            obField('Pause déjeuner — fin','brkEnd',hm(ob.brkEnd),'time') +
          '</div>' +
          '<p class="kicker">Jours travaillés</p>' +
          '<div class="chips">' + DAYS.map(d =>
            '<button class="chip '+(ob.workDays.indexOf(d.i)!==-1?'on':'')+'" data-act="ob:day" data-field="workDays" data-id="'+d.i+'">'+d.l+'</button>').join('') + '</div>' +
        '</div>' : '') ;
  }

  if(ob.step === 4){
    body = '<h2 class="serif" style="font-size:26px">Tes prières</h2>' +
      '<p class="muted" style="margin:8px 0 16px">Pulse les bloque dans ta journée (et découpe les blocs de travail autour). Horaires indicatifs pour '+esc(ob.ville)+' — ajuste-les à ta mosquée.</p>' +
      '<div class="band-head" style="padding:12px 0;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)">' +
        '<div><div style="font-size:13.5px;font-weight:600">Bloquer les prières dans ma journée</div></div>' +
        '<button class="sw'+(ob.prayOn?' on':'')+'" data-act="ob:toggle" data-id="prayOn"></button></div>' +
      (ob.prayOn ? PRAYERS.map(function(p){
        const it = ob.prayers[p.k];
        return '<div class="cfg-row"><button class="sw sm'+(it.on?' on':'')+'" data-act="ob:prayer" data-id="'+p.k+'"></button>' +
          '<span class="cfg-lbl">'+p.l+'</span>' +
          '<input class="f" type="time" step="300" data-field="prayers.'+p.k+'.t" value="'+hm(it.t)+'"/></div>';
      }).join('') + '<div style="margin-top:14px">' + obField('Durée (min)','prayDur',ob.prayDur,'number','min="5" max="45" step="5"') + '</div>' : '') +
      '<p class="muted" style="margin-top:16px;font-size:11.5px">Villes disponibles : '+Object.keys(CITY_PRESETS).join(', ')+'. Horaires calculés pour l’hiver — l’app les ajustera automatiquement en V1.</p>';
  }

  if(ob.step === 5){
    body = '<h2 class="serif" style="font-size:26px">Tes repas</h2>' +
      '<p class="muted" style="margin:8px 0 18px">Pulse protège tes repas : ils ne seront jamais écrasés par une tâche.</p>' +
      [['breakfast','Petit-déjeuner'],['lunch','Déjeuner'],['dinner','Dîner']].map(function(m){
        const it = ob.meals[m[0]];
        return '<div class="cfg-row"><button class="sw sm'+(it.on?' on':'')+'" data-act="ob:meal" data-id="'+m[0]+'"></button>' +
          '<span class="cfg-lbl">'+m[1]+'</span>' +
          '<input class="f" type="time" step="300" data-field="meals.'+m[0]+'.t" value="'+hm(it.t)+'"/></div>';
      }).join('') +
      '<p class="muted" style="margin-top:14px;font-size:11.5px">Durées : 20 min (petit-déjeuner), 45 min (déjeuner et dîner). Modifiable dans Config.</p>';
  }

  if(ob.step === 6){
    body = '<h2 class="serif" style="font-size:26px">Ta salle de sport</h2>' +
      '<p class="muted" style="margin:8px 0 18px">Dis-moi quand tu t’entraînes : Pulse bloque le créneau et suit tes séances.</p>' +
      '<div class="band-head" style="padding:12px 0;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)">' +
        '<div><div style="font-size:13.5px;font-weight:600">J’ai un créneau sport</div></div>' +
        '<button class="sw'+(ob.gymOn?' on':'')+'" data-act="ob:toggle" data-id="gymOn"></button></div>' +
      (ob.gymOn ?
        '<div class="pick-grid" style="margin:16px 0 14px">' +
          obField('Heure','gymTime',hm(ob.gymTime),'time') +
          obField('Durée (min)','gymDur',ob.gymDur,'number','min="20" max="150" step="5"') +
        '</div>' +
        '<p class="kicker">Jours d’entraînement</p>' +
        '<div class="chips">' + DAYS.map(d =>
          '<button class="chip '+(ob.gymDays.indexOf(d.i)!==-1?'on':'')+'" data-act="ob:day" data-field="gymDays" data-id="'+d.i+'">'+d.l+'</button>').join('') + '</div>' : '') +
      '<div class="alert" style="box-shadow:none;background:#FBF8F2;margin-top:18px"><div class="ai" style="background:#F2603C1A"><span style="color:#F2603C">'+icon('dumbbell',15)+'</span></div>' +
        '<p>Ton objectif « Forme & énergie » se remplira automatiquement quand tu valides une séance.</p></div>';
  }

  if(ob.step === 7){
    body = '<h2 class="serif" style="font-size:26px">Tes objectifs</h2>' +
      '<p class="muted" style="margin:8px 0 18px">C’est ce qui transforme un agenda en progression. Niveau actuel + échéance.</p>' +
      '<div class="pick-grid">' + GOAL_PRESETS.map(function(g){
        const on = ob.goals.indexOf(g.key) !== -1;
        return '<div class="pick'+(on?' on':'')+'" style="cursor:default;align-items:flex-start">' +
          '<button class="pi" data-act="ob:goal" data-id="'+g.key+'" style="background:'+g.color+';border:none;cursor:pointer">'+icon(g.icon,16)+'</button>' +
          '<div style="flex:1"><div class="pick-t">'+esc(g.title)+'</div><div class="pick-s">'+esc(g.sub)+'</div>' +
          (on ? '<div class="cfg-mini"><span class="cfg-lbl">Niveau</span><select class="f mini" data-field="levels.'+g.key+'">' +
              g.levels.map(l => '<option'+(ob.levels[g.key]===l?' selected':'')+'>'+l+'</option>').join('') + '</select></div>' +
            '<div class="chips" style="margin-top:8px;gap:5px">' + [1,2,3,6,12].map(m =>
              '<button class="chip'+(ob.horizons[g.key]===m?' on':'')+'" data-act="ob:horizon" data-id="'+g.key+'" data-m="'+m+'" style="padding:5px 9px;font-size:10.5px">'+m+' mois</button>').join('') + '</div>' : '') +
          '</div></div>';
      }).join('') + '</div>';
  }

  if(ob.step === 8){
    body = '<h2 class="serif" style="font-size:26px">Tes blocs d’apprentissage</h2>' +
      '<p class="muted" style="margin:8px 0 18px">Pulse les placera dans les trous de ta journée (autour du travail et des prières).</p>' +
      '<div class="pick-grid">' + CATALOG.map(function(b){
        const on = ob.blocks.indexOf(b.id) !== -1;
        return '<button class="pick'+(on?' on':'')+'" data-act="ob:block" data-id="'+b.id+'">' +
          '<span class="pi" style="background:'+b.color+'">'+icon(b.icon,16)+'</span>' +
          '<span><span class="pick-t">'+esc(b.label)+'</span><span class="pick-s">'+fmtDur(b.dur)+' · '+b.tasks.length+' tâches</span></span></button>';
      }).join('') + '</div>' +
      (ob.custom.length ? '<div class="chips" style="margin-top:14px">' + ob.custom.map(c =>
        '<button class="chip on" data-act="ob:rmcustom" data-id="'+c.id+'">'+esc(c.label)+' ✕</button>').join('') + '</div>' : '') +
      '<div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap">' +
        '<input class="f" id="customInput" placeholder="Ajouter une tâche (ex. cours de piano)" style="flex:1;min-width:220px"/>' +
        '<button class="btn" data-act="ob:addcustom">'+icon('plus',15)+' Ajouter</button></div>';
  }

  if(ob.step === 9){
    const P = [];
    P.push(['Membre', esc(ob.prenom)+' '+esc(ob.nom)+' · '+esc(ob.tel)+'<div class="g-sub">'+esc(ob.email)+' · '+esc(ob.ville)+'</div>']);
    P.push(['Rythme', hm(ob.wake)+' → '+hm(ob.sleep)+' · plutôt '+esc(ob.chrono)]);
    P.push([ob.workOn ? 'Travail' : 'Travail', ob.workOn ? (esc(ob.workLabel)+' · '+hm(ob.workStart)+'–'+hm(ob.workEnd)+' · pause '+hm(ob.brkStart)+'–'+hm(ob.brkEnd)+' · '+ob.workDays.length+' j/sem') : 'désactivé']);
    P.push(['Prières', ob.prayOn ? (PRAYERS.filter(p => ob.prayers[p.k].on).map(p => p.l+' '+hm(ob.prayers[p.k].t)).join(' · ') || 'aucune sélectionnée') : 'désactivées']);
    P.push(['Repas', ['breakfast','lunch','dinner'].filter(k => ob.meals[k].on).map(k => hm(ob.meals[k].t)).join(' · ') || 'aucun']);
    P.push(['Sport', ob.gymOn ? (hm(ob.gymTime)+' · '+fmtDur(ob.gymDur)+' · '+ob.gymDays.length+' j/sem') : 'désactivé']);
    P.push(['Objectifs', ob.goals.map(k => { const g = GOAL_PRESETS.find(x => x.key === k); return esc(g.title)+' ('+esc(ob.levels[k]||'')+', '+ob.horizons[k]+' mois)'; }).join('<br/>') || '—']);
    P.push(['Blocs', esc(ob.blocks.map(id => (CATALOG.find(c=>c.id===id)||{label:''}).label).concat(ob.custom.map(c => c.label)).join(' · ')) || '—']);
    body = '<h2 class="serif" style="font-size:26px">Tout est prêt, '+esc(ob.prenom||'toi')+'.</h2>' +
      '<p class="muted" style="margin:8px 0 16px">Vérifie, puis Pulse construit ta journée.</p>' +
      '<div class="card pad" style="box-shadow:none;background:#FBF8F2;border-color:var(--line2)"><div style="display:grid;gap:13px">' +
        P.map(p => '<div><div class="kicker">'+p[0]+'</div><div style="font-size:13.5px">'+p[1]+'</div></div>').join('') +
      '</div></div>';
  }

  if(ob.step === 10){
    body = '<div class="gen"><div style="display:grid;place-items:center;color:var(--ink);margin-bottom:12px">'+icon('spark',26)+'</div>' +
      '<h2 class="serif" style="font-size:24px;margin:0 0 6px">Construction de ta journée…</h2>' +
      '<p class="muted" id="genmsg">Lecture de tes disponibilités</p>' +
      '<div class="gen-bar"><i id="genbar"></i></div></div>';
  }

  const isGen = ob.step === 10;
  return '<div class="ob-wrap">' +
    '<div class="top" style="padding-bottom:20px"><div class="brand">' + brandMark() +
      '<div class="brand-txt"><b>'+APP.name+'</b><i>'+APP.tagline+'</i></div></div>' +
      '<div class="pill-date">'+APP.domain+'</div></div>' +
    '<div class="card ob-card">' +
      (isGen ? '' : '<div class="dots">'+dots+'</div>') + body +
      (isGen ? '' : '<div class="ob-foot">' +
        '<button class="btn ghost" data-act="ob:back"'+(ob.step===1?' style="visibility:hidden"':'')+'>← Retour</button>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button class="btn" data-act="ob:demo">Remplir l’exemple</button>' +
          '<button class="btn dark" data-act="ob:next">'+(ob.step===9?'Générer ma journée':'Continuer')+' '+icon('arrow',14)+'</button>' +
        '</div></div>') +
    '</div>' +
    '<p class="footer-note">Étape '+Math.min(ob.step,9)+' / 9 · <b>'+APP.name+'</b> · un produit '+APP.brand+'</p>' +
  '</div>';
}

/* ---------- 17. Actions ---------- */
function toast(msg, ms){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(t.__t); t.__t = setTimeout(() => t.classList.remove('on'), ms || 2800);
}
function celebrate(level){
  const host = document.getElementById('celebrate');
  if(!host) return;
  const colors = ['#F5A623','#F2603C','#4B63E8','#2F9E68','#C238B0','#0E8F84','#8892FF'];
  const n = level >= 2 ? 56 : 22;
  for(let i=0;i<n;i++){
    const el = document.createElement('i');
    const w = 6 + Math.random()*9;
    el.style.cssText = 'position:fixed;left:'+(45+Math.random()*30)+'%;top:'+(level>=2?42:38)+'%;width:'+w+'px;height:'+(w*0.55)+'px;' +
      'background:'+colors[i%colors.length]+';border-radius:'+(Math.random()<0.4?'50%':'2px')+';pointer-events:none;will-change:transform,opacity';
    host.appendChild(el);
    const dx = (Math.random()*2-1)*240;
    const dy = -(70 + Math.random()*220);
    const rot = Math.random()*760-380;
    if(el.animate){
      el.animate([
        {transform:'translate(0,0) rotate(0deg)', opacity:1},
        {transform:'translate('+dx+'px,'+dy+'px) rotate('+rot+'deg)', opacity:1, offset:.45},
        {transform:'translate('+(dx*1.3)+'px,'+(dy+460)+'px) rotate('+(rot*1.5)+'deg)', opacity:0}
      ], {duration: 1000 + Math.random()*800, easing:'cubic-bezier(.2,.6,.35,1)'});
    }
    setTimeout(() => el.remove(), 2000);
  }
  const hs = document.querySelector('.hub-score');
  if(hs && hs.animate) hs.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}], {duration:540, easing:'cubic-bezier(.2,.8,.2,1)'});
}
function toastBig(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on','big');
  clearTimeout(t.__t); t.__t = setTimeout(() => t.classList.remove('on','big'), 3200);
}
function blockOfTask(tid){ return state.blocks.find(b => b.tasks.some(t => t.id === tid)); }
function snapshotGoals(){ return state.goals.map(g => goalWeekDone(g) >= g.weekly); }
function checkGoalReached(prev){
  let hit = null;
  state.goals.forEach(function(g,i){
    if(!prev[i] && goalWeekDone(g) >= g.weekly) hit = g;
  });
  if(hit){ celebrate(2); toastBig('Objectif hebdo atteint · ' + hit.title); return true; }
  return false;
}

function openModal(html){
  document.getElementById('modal').innerHTML = '<div class="modal-wrap" data-act="modal:close"><div class="modal">'+html+'</div></div>';
}
function closeModal(){ document.getElementById('modal').innerHTML = ''; }

function finishOnboarding(){
  const ob = state.ob;
  state.user = { prenom:ob.prenom, nom:ob.nom, tel:ob.tel, email:ob.email, ville:ob.ville };
  state.config = {
    city: ob.ville,
    sleep: nightNormalize(ob.wake, ob.sleep),
    work:{ on:ob.workOn, label:ob.workLabel, start:ob.workStart, end:ob.workEnd, brkStart:ob.brkStart, brkEnd:ob.brkEnd, days:ob.workDays.slice() },
    prayers:{ on:ob.prayOn, dur:ob.prayDur, items:JSON.parse(JSON.stringify(ob.prayers)) },
    meals:JSON.parse(JSON.stringify(ob.meals)),
    gym:{ on:ob.gymOn, label:'Salle de sport', days:ob.gymDays.slice(), t:ob.gymTime, d:ob.gymDur },
    custom:ob.custom.slice(),
    blocks:ob.blocks.slice()
  };
  state.goals = ob.goals.map(function(k){
    const g = GOAL_PRESETS.find(x => x.key === k);
    return { key:g.key, title:g.title, sub:g.sub, icon:g.icon, color:g.color, weekly:g.weekly, unit:g.unit,
      global:g.global, weekBase:g.weekBase, actions:g.actions, level:ob.levels[k]||g.levels[0],
      horizon: dateKey(addMonths(new Date(), ob.horizons[k]||3)) };
  });
  state.onboarded = true;
  state.intro = false;
  state.rev = 2;
  rebuild();
  sanitizeState();
  if(ob.demo){
    const m = nowMins();
    state.blocks.forEach(function(b){
      if(b.end > m) return;
      const missed = /Asr|Pause|Maghrib/.test(b.label);
      if(!missed) b.tasks.forEach(t => { state.done[t.id] = true; });
    });
  }
  state.sel = state.blocks.length ? state.blocks[0].id : null;
  /* nouveau compte : on propose la creation AVANT d'afficher le cercle */
  if(cloudActif() && !CLOUD.user){
    state.view = 'compte';
    state.firstRun = true;
    AUTH.email = state.user.email || '';
    AUTH.msg = ''; AUTH.err = false;
  }
  save(); render();
  toast('Ta journée est prête, ' + (state.user.prenom||'') + ' !');
}
function startGeneration(){
  state.ob.step = 10; render();
  const msgs = ['Lecture de tes disponibilités','Blocage du travail, des prières et des repas','Placement de tes blocs d’apprentissage','Calcul des rappels et du suivi'];
  let i = 0;
  const bar = document.getElementById('genbar'), msg = document.getElementById('genmsg');
  const tick = setInterval(function(){
    i++;
    if(bar) bar.style.width = Math.min(100, i*26) + '%';
    if(msg) msg.textContent = msgs[Math.min(i, msgs.length-1)];
    if(i >= 4){ clearInterval(tick); setTimeout(finishOnboarding, 420); }
  }, 420);
}
function demoFill(){
  state.ob = freshOb();
  state.ob.demo = true;
  const wd = new Date().getDay();
  state.ob.gymDays = [wd, (wd+2)%7, (wd+4)%7];
  Object.assign(state.ob, {
    step:9, prenom:'Yasmine', nom:'El Amrani', tel:'+212 6 61 42 87 05', email:'yasmine@acx.ma', ville:'Casablanca'
  });
  render();
  toast('Exemple rempli — vérifie puis génère ta journée');
}

/* helpers de saisie */
function setPath(obj, path, value){
  const parts = path.split('.');
  let o = obj;
  for(let i=0;i<parts.length-1;i++){ o = o[parts[i]]; if(!o) return; }
  o[parts[parts.length-1]] = value;
}
function getCfgTarget(el){
  const f = el.dataset.field;
  if(el.dataset.cfg) return state.config;
  return null;
}

document.addEventListener('click', function(e){
  const el = e.target.closest('[data-act]');
  if(!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  if(act === 'modal:close' && e.target !== el) return;

  if(act === 'view'){ state.view = id; state.bub = null; if(id !== 'today') state.intro = true; save(); render(); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if(act === 'seg'){
    state.sel = id;
    if(state.bub === id){ state.bub = null; }
    else { state.bub = id; state.bubFresh = true; }
    save(); render();
    if(state.bub){
      setTimeout(function(){
        const el = document.getElementById('bubble');
        if(!el) return;
        const r = el.getBoundingClientRect();
        const over = r.bottom - (window.innerHeight - 110);
        if(over > 0) window.scrollBy({ top: over, behavior:'smooth' });
        else if(r.top < 70) window.scrollBy({ top: r.top - 80, behavior:'smooth' });
      }, 120);
    }
    return;
  }
  if(state._noClick){ state._noClick = false; return; }
  if(act === 'bub:close'){ state.bub = null; state.sel = null; render(); return; }
  if(act === 'gap-now'){
    const { t0, t1 } = daySpan();
    const m = Math.max(t0, nowInDay());
    let debut = null;
    for(let x = m; x < t1 - 10; x += 10){
      if(!state.blocks.some(function(b){ return x < b.end && x + 30 > b.start; })){ debut = x; break; }
    }
    modalAjoutTache(debut === null ? m : debut, (debut === null ? m : debut) + 30);
    return;
  }
  if(act === 'gap'){
    const parts = String(id||'').split('-');
    const a = parseInt(parts[0],10), b2 = parseInt(parts[1],10);
    if(isFinite(a) && isFinite(b2) && b2 > a) modalAjoutTache(a, b2);
    return;
  }
  if(act === 'task:add'){
    const champ = function(k){ const e = document.getElementById(k); return e ? e.value : ''; };
    const label = (champ('ntLabel')||'').trim();
    const dur = clamp(parseInt(champ('ntDur'),10) || 30, 5, 240);
    const t = parseTime(champ('ntStart'));
    if(!label){ toast('Donne un intitulé à la tâche'); return; }
    if(t === null){ toast('Heure de début invalide'); return; }
    if(t + dur > 1440){ toast('La tâche dépasserait minuit'); return; }
    const doublon = state.blocks.find(function(b){ return b.tasks.some(function(x){ return x.t.trim().toLowerCase() === label.toLowerCase(); }); });
    if(doublon){
      openModal('<div style="padding:20px 18px"><p class="kicker">Tâche déjà présente</p>' +
        '<h3 class="serif" style="font-size:19px;margin:6px 0 10px">« '+esc(label)+' » existe déjà</h3>' +
        '<p class="muted" style="margin:0 0 14px;font-size:13px">Elle est prévue dans <b>'+esc(doublon.label)+'</b> ('+hm(doublon.start)+'–'+hm(doublon.end)+'). Inutile de la planifier deux fois dans la journée.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn dark" data-act="seg" data-id="'+doublon.id+'">Voir ce bloc</button>' +
        '<button class="btn ghost" data-act="task:add-force">Ajouter quand même</button></div></div>');
      TACHE_ATTENTE = { label:label, t:t, dur:dur };
      return;
    }
    const conf = conflitsAvec(t, dur);
    if(conf.length){ modalConflitTache(label, t, dur, conf); return; }
    creerTache(label, t, dur);
    return;
  }
  if(act === 'task:add-force'){
    if(!TACHE_ATTENTE) return;
    const a = TACHE_ATTENTE; TACHE_ATTENTE = null;
    const conf = conflitsAvec(a.t, a.dur);
    if(conf.length){ modalConflitTache(a.label, a.t, a.dur, conf); return; }
    creerTache(a.label, a.t, a.dur);
    return;
  }
  if(act === 'task:add-shift'){
    if(!TACHE_ATTENTE) return;
    const a = TACHE_ATTENTE; TACHE_ATTENTE = null;
    const conf = conflitsAvec(a.t, a.dur);
    decalerConflits(a.t, a.dur, conf);
    creerTache(a.label, a.t, a.dur);
    return;
  }
  if(act === 'block:shift'){
    const n = parseInt(el.dataset.n, 10) || 0;
    const src = blocDeConfig(id);
    if(!src){ toast('Ce bloc est placé automatiquement — ajuste tes préférences dans Config', 3200); return; }
    const b3 = state.blocks.find(function(x){ return x.id === id; });
    const t0 = b3 ? b3.start : 600;
    const nt = clamp(t0 + n, 0, 1439);
    if(nt === t0) return;
    src.t(nt); rebuild(); save(); render();
    toast((n > 0 ? '+' : '') + n + ' min · ' + hm(nt));
    return;
  }
  if(act === 'task' || act === 'task:done'){
    const b = blockOfTask(id);
    if(!b) return;
    const wasAll = blockStats(b).all;
    const prevGoals = snapshotGoals();
    if(act === 'task:done'){ state.done[id] = true; delete state.skipped[id]; }
    else { state.done[id] = !state.done[id]; delete state.skipped[id]; }
    save();
    const isDone = !!state.done[id];
    const nowAll = blockStats(b).all;
    render();
    if(isDone){
      if(nowAll && !wasAll){ celebrate(2); toastBig('Bloc terminé · ' + b.label.split('—')[0].trim()); }
      else celebrate(1);
    }
    checkGoalReached(prevGoals);
    return;
  }
  if(act === 'task:skip'){
    state.skipped[id] = true; delete state.done[id];
    save(); render();
    toast('Marquée non faite — le score reste honnête');
    return;
  }
  if(act === 'block:all'){
    const b = state.blocks.find(x => x.id === id); if(!b) return;
    const st = blockStats(b);
    const prevGoals = snapshotGoals();
    b.tasks.forEach(t => { state.done[t.id] = !st.all; delete state.skipped[t.id]; });
    save(); render();
    if(!st.all){ celebrate(2); toastBig('Bloc terminé · ' + b.label.split('—')[0].trim()); checkGoalReached(prevGoals); }
    else toast('Bloc réouvert');
    return;
  }
  if(act === 'block:later'){ toast('Bloc reporté — Pulse le replacera demain matin'); return; }
  if(act === 'goal:log'){
    const g = state.goals.find(x => x.key === id);
    if(g){
      const wasReached = goalWeekDone(g) >= g.weekly;
      g.weekBase = (g.weekBase||0) + 1;
      save(); render();
      if(!wasReached && goalWeekDone(g) >= g.weekly){ celebrate(2); toastBig('Objectif hebdo atteint · ' + g.title); }
      else { celebrate(1); toast('Session enregistrée · ' + g.title); }
    }
    return;
  }
  if(act === 'goal:del'){
    state.goals = state.goals.filter(g => g.key !== id); save(); render(); toast('Objectif retiré'); return;
  }
  if(act === 'goal:new'){
    openModal('<p class="kicker">Nouvel objectif</p><h2 class="serif" style="margin:0 0 14px;font-size:22px">Sur quoi veux-tu monter d’un niveau ?</h2>' +
      '<label class="f"><span>Intitulé</span><input class="f" id="ngTitle" placeholder="ex. Espagnol conversationnel"/></label>' +
      '<div class="pick-grid" style="margin-bottom:14px">' +
        '<label class="f" style="margin:0"><span>Compétence</span><select class="f" id="ngSkill">' +
          '<option value="anglais">Anglais</option><option value="workout">Sport</option>' +
          '<option value="communication">Communication</option><option value="business">Focus & travail</option>' +
          '<option value="perso">Autre</option></select></label>' +
        '<label class="f" style="margin:0"><span>Sessions / semaine</span><input class="f" type="number" id="ngWeekly" value="3" min="1" max="14"/></label>' +
      '</div>' +
      '<label class="f"><span>Échéance</span><select class="f" id="ngHorizon">' +
        '<option value="1">1 mois</option><option value="2">2 mois</option><option value="3" selected>3 mois</option>' +
        '<option value="6">6 mois</option><option value="12">12 mois</option></select></label>' +
      '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn" data-act="modal:close" style="flex:1;justify-content:center">Annuler</button>' +
      '<button class="btn dark" data-act="goal:create" style="flex:1;justify-content:center">'+icon('plus',14)+' Créer</button></div>');
    return;
  }
  if(act === 'goal:create'){
    const title = (document.getElementById('ngTitle').value || '').trim();
    if(!title){ toast('Donne un intitulé à ton objectif'); return; }
    const skill = document.getElementById('ngSkill').value;
    const weekly = parseInt(document.getElementById('ngWeekly').value,10) || 3;
    const hz = parseInt(document.getElementById('ngHorizon').value,10) || 3;
    const colors = { anglais:'#4B63E8', workout:'#F2603C', communication:'#C238B0', business:'#0E8F84', perso:'#9AA3AE' };
    const icons = { anglais:'book', workout:'dumbbell', communication:'mic', business:'target', perso:'spark' };
    state.goals.push({ key:'g_'+uid(), title:title, sub:'objectif personnalisé', icon:icons[skill]||'spark',
      color:colors[skill]||'#9AA3AE', weekly:weekly, unit:'sessions', global:0, weekBase:0,
      actions:['1 session planifiée par jour','Suivi automatique dans le cercle'], level:'—',
      horizon: dateKey(addMonths(new Date(), hz)) });
    save(); closeModal(); render(); toast('Objectif ajouté'); return;
  }
  if(act === 'block:new'){
    openModal('<p class="kicker">Nouveau bloc</p><h2 class="serif" style="margin:0 0 14px;font-size:22px">Ajouter à ma journée</h2>' +
      '<label class="f"><span>Intitulé</span><input class="f" id="nbLabel" placeholder="ex. Cours de piano, révision, trajet…"/></label>' +
      '<div class="pick-grid" style="margin-bottom:14px">' +
        '<label class="f" style="margin:0"><span>Heure souhaitée</span><input class="f" type="time" id="nbTime" step="300" value="18:00"/></label>' +
        '<label class="f" style="margin:0"><span>Durée (min)</span><input class="f" type="number" id="nbDur" value="45" min="10" max="240" step="5"/></label>' +
      '</div>' +
      '<p class="muted" style="font-size:12px">Pulse le placera au plus proche de l’heure demandée, en respectant travail, prières et repas.</p>' +
      '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-act="modal:close" style="flex:1;justify-content:center">Annuler</button>' +
      '<button class="btn dark" data-act="block:create" style="flex:1;justify-content:center">'+icon('plus',14)+' Ajouter</button></div>');
    return;
  }
  if(act === 'block:create'){
    const label = (document.getElementById('nbLabel').value || '').trim();
    if(!label){ toast('Donne un intitulé'); return; }
    const t = parseTime(document.getElementById('nbTime').value) || 900;
    const d = parseInt(document.getElementById('nbDur').value,10) || 45;
    state.config.custom.push({ id:'c_'+uid(), label:label, t:t, dur:d, icon:'spark', color:'#9AA3AE' });
    rebuild(true); closeModal(); render(); return;
  }
  if(act === 'res:filter'){ state.resFilter = id; render(); return; }
  if(act === 'res:done'){
    state.resDone[id] = !state.resDone[id]; save(); render();
    toast(state.resDone[id] ? 'Ressource validée — ajoutée à ton suivi' : 'Ressource retirée du suivi'); return;
  }
  if(act === 'res:go'){
    const r = RESOURCES.find(x => x.id === id);
    state.resFilter = r ? r.skill : 'all'; state.view = 'res'; state.intro = true; render();
    window.scrollTo({top:0,behavior:'smooth'}); return;
  }
  if(act === 'report:show' || act === 'report:send'){
    const txt = buildReport();
    openModal('<p class="kicker">Rapport du '+frLong(new Date()).toLowerCase()+'</p>' +
      '<h2 class="serif" style="margin:0 0 14px;font-size:22px">'+(act==='report:send'?'Envoi du rapport':'Aperçu du rapport')+'</h2>' +
      '<div class="report">'+esc(txt)+'</div>' +
      '<div style="display:flex;gap:8px;margin-top:16px"><button class="btn" data-act="modal:close" style="flex:1;justify-content:center">Fermer</button>' +
      (act==='report:send' ? '<button class="btn dark" data-act="report:confirm" style="flex:1;justify-content:center">'+icon('send',14)+' Confirmer l’envoi</button>' : '') + '</div>');
    return;
  }
  if(act === 'report:confirm'){
    state.reports.push({ at:new Date().toISOString(), to:state.user.email, channel:'email' });
    save(); closeModal(); render(); toast('Rapport envoyé à ' + (state.user.email || 'ton email')); return;
  }
  if(act === 'modal:close'){ closeModal(); return; }
  if(act === 'set:toggle'){ state.settings[id] = !state.settings[id]; save(); render(); toast('Réglage mis à jour'); return; }
  if(act === 'ob:restart'){
    state.onboarded = false; state.ob = freshOb();
    Object.assign(state.ob, { prenom:state.user.prenom, nom:state.user.nom, tel:state.user.tel, email:state.user.email, ville:state.user.ville });
    save(); render(); return;
  }
  if(act === 'app:install'){
    if(deferredInstall){ deferredInstall.prompt(); deferredInstall = null; }
    else toast('Utilise le menu du navigateur : « Installer » / « Sur l’écran d’accueil »', 3600);
    return;
  }
  if(act === 'auth:open'){ state.view = 'compte'; state.bub = null; AUTH.msg = ''; AUTH.err = false; render(); return; }
  if(act === 'auth:mode'){ AUTH.mode = (id === 'creer' ? 'creer' : 'connexion'); AUTH.msg = ''; AUTH.err = false; render(); focusAuth(); return; }
  if(act === 'auth:magic'){
    const c0 = cloud(); if(!c0){ toast('Firebase n’est pas configuré'); return; }
    const mail = String(AUTH.email || '').trim();
    if(!mail || mail.indexOf('@') === -1){ AUTH.err = true; AUTH.msg = 'Entre ton adresse email d’abord.'; render(); return; }
    AUTH.busy = true; render();
    c0.envoyerLien(mail, state.user.prenom).then(function(){
      AUTH.busy = false; AUTH.err = false;
      AUTH.msg = 'Lien envoyé à ' + mail + ' — ouvre-le sur cet appareil (vérifie les indésirables).';
      render();
    }).catch(function(e){
      AUTH.busy = false; AUTH.err = true;
      AUTH.msg = c0.messageErreur ? c0.messageErreur(e) : String(e.message || e);
      render();
    });
    return;
  }
  if(act === 'firstrun:later'){ state.firstRun = false; state.view = 'today'; save(); render(); return; }
  if(act === 'catchup:toggle'){
    state.catchupOpen = (state.catchupOpen !== true);
    render(); return;
  }
  if(act === 'real:toggle'){
    state.showReal = (state.showReal === false);
    save(); render();
    toast(state.showReal ? 'Cercle du réel affiché' : 'Cercle du réel masqué');
    return;
  }
  if(act === 'app:later'){ state.installSeen = true; save(); render(); return; }
  if(act === 'prof:save'){
    const val = function(k){ const el = document.querySelector('[data-prof="'+k+'"]'); return el ? el.value.trim() : undefined; };
    ['prenom','nom','tel','email','ville'].forEach(function(k){
      const v = val(k === 'tel' ? 'tel' : k);
      if(v !== undefined){ state.user[k] = v; if(state.ob && k in state.ob) state.ob[k] = v; }
    });
    if(state.user.ville) state.config.city = state.user.ville;
    save(); render(); toast('Informations enregistrées');
    return;
  }
  if(act === 'auth:creer'){ authAction('creer'); return; }
  if(act === 'auth:connexion'){ authAction('connexion'); return; }
  if(act === 'auth:reset'){ authAction('reset'); return; }
  if(act === 'auth:out'){
    const c = cloud();
    if(c) c.deconnexion().then(function(){ CLOUD.user = null; AUTH.msg = 'Déconnecté. Tes données restent sur cet appareil.'; render(); })
                     .catch(function(){ toast('Déconnexion impossible'); });
    return;
  }
  if(act === 'sync:now'){
    const c = cloud();
    if(!c || !CLOUD.user){ toast('Connecte-toi d’abord'); return; }
    c.oublierEmpreintes();
    c.synchroniserMaintenant(CLOUD.user.uid, paquetEtat())
      .then(function(){ toast(CLOUD.statut && CLOUD.statut.ok ? 'Synchronisé' : 'Synchronisation impossible'); render(); })
      .catch(function(){ toast('Synchronisation impossible'); });
    return;
  }
  if(act === 'reset'){ store.del(STORE_KEY); state = freshState(); render(); toast('Démo réinitialisée'); return; }

  /* ---- config ---- */
  if(act === 'cfg:toggle'){ setPath(state.config, id, !getPath(state.config,id)); rebuild(true); render(); return; }
  if(act === 'cfg:prayer'){
    const it = state.config.prayers.items[id]; it.on = !it.on; rebuild(true); render(); return;
  }
  if(act === 'cfg:meal'){
    const it = state.config.meals[id]; it.on = !it.on; rebuild(true); render(); return;
  }
  if(act === 'cfg:day'){
    const days = getPath(state.config, el.dataset.field);
    const i = days.indexOf(parseInt(id,10));
    if(i === -1) days.push(parseInt(id,10)); else days.splice(i,1);
    rebuild(true); render(); return;
  }
  if(act === 'cfg:block'){
    const i = state.config.blocks.indexOf(id);
    if(i === -1) state.config.blocks.push(id); else state.config.blocks.splice(i,1);
    rebuild(true); render(); return;
  }
  if(act === 'cfg:rmcustom'){
    state.config.custom = state.config.custom.filter(cu => cu.id !== id);
    rebuild(true); render(); return;
  }

  /* ---- onboarding ---- */
  if(act === 'ob:toggle'){ state.ob[id] = !state.ob[id]; render(); return; }
  if(act === 'ob:chrono'){ state.ob.chrono = id; render(); return; }
  if(act === 'ob:prayer'){ state.ob.prayers[id].on = !state.ob.prayers[id].on; render(); return; }
  if(act === 'ob:meal'){ state.ob.meals[id].on = !state.ob.meals[id].on; render(); return; }
  if(act === 'ob:goal'){
    const i = state.ob.goals.indexOf(id);
    if(i === -1) state.ob.goals.push(id); else state.ob.goals.splice(i,1);
    render(); return;
  }
  if(act === 'ob:horizon'){ state.ob.horizons[id] = parseInt(el.dataset.m,10); render(); return; }
  if(act === 'ob:day'){
    const days = state.ob[el.dataset.field];
    const i = days.indexOf(parseInt(id,10));
    if(i === -1) days.push(parseInt(id,10)); else days.splice(i,1);
    render(); return;
  }
  if(act === 'ob:block'){
    const i = state.ob.blocks.indexOf(id);
    if(i === -1) state.ob.blocks.push(id); else state.ob.blocks.splice(i,1);
    render(); return;
  }
  if(act === 'ob:addcustom'){
    const inp = document.getElementById('customInput');
    const v = inp && inp.value.trim();
    if(!v){ toast('Écris d’abord le nom de la tâche'); return; }
    state.ob.custom.push({ id:'c_'+uid(), label:v, t:1080, dur:45 });
    render(); return;
  }
  if(act === 'ob:rmcustom'){ state.ob.custom = state.ob.custom.filter(c => c.id !== id); render(); return; }
  if(act === 'ob:demo'){ demoFill(); return; }
  if(act === 'ob:back'){ state.ob.step = Math.max(1, state.ob.step-1); render(); window.scrollTo({top:0}); return; }
  if(act === 'ob:next'){
    const ob = state.ob;
    if(ob.step === 1){
      if(!ob.prenom.trim()){ toast('Ajoute ton prénom'); return; }
      if(ob.tel.replace(/\D/g,'').length < 9){ toast('Numéro de téléphone invalide'); return; }
      if(ob.email.indexOf('@') === -1){ toast('Email invalide — il reçoit tes rapports'); return; }
    }
    if(ob.step === 7 && ob.goals.length === 0){ toast('Choisis au moins un objectif'); return; }
    if(ob.step === 9){ startGeneration(); return; }
    ob.step++; render(); window.scrollTo({top:0,behavior:'smooth'}); return;
  }
});

function getPath(obj, path){
  const parts = path.split('.');
  let o = obj;
  for(let i=0;i<parts.length;i++){ o = o ? o[parts[i]] : undefined; }
  return o;
}

document.addEventListener('submit', function(e){
  const f = e.target.closest ? e.target.closest('[data-form="auth"]') : null;
  if(!f) return;
  e.preventDefault();
  const btn = f.querySelector('.auth-go');
  if(btn) btn.click();
});
document.addEventListener('input', function(e){
  const a = e.target.closest('[data-auth]');
  if(a){ AUTH[a.dataset.auth] = a.value; return; }
  const el = e.target.closest('[data-field]');
  if(!el) return;
  const f = el.dataset.field;
  if(el.type === 'time' || el.type === 'number') return;
  if(el.dataset.cfg){ setPath(state.config, f, el.value); return; }
  if(f.indexOf('.') !== -1){ setPath(state.ob, f, el.value); return; }
  state.ob[f] = el.value;
});
document.addEventListener('change', function(e){
  const el = e.target.closest('[data-field]');
  if(!el) return;
  const f = el.dataset.field;
  let v = el.value;
  if(el.type === 'time'){ const m = parseTime(v); if(m === null) return; v = m; }
  else if(el.type === 'number'){ v = parseInt(v,10) || 0; }
  if(el.dataset.cfg){
    setPath(state.config, f, v);
    if(f === 'city'){
      const preset = CITY_PRESETS[v] || CITY_PRESETS.Autre;
      Object.keys(preset).forEach(k => { state.config.prayers.items[k].t = preset[k]; });
    }
    rebuild(true); render(); return;
  }
  if(f.indexOf('.') !== -1){
    setPath(state.ob, f, v);
    if(f.indexOf('levels.') === 0) state.ob.levels[f.split('.')[1]] = v;
    render();
    return;
  }
  if(el.type === 'time' || el.type === 'number'){ state.ob[f] = v; render(); }
});
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){
    if(state.bub){ state.bub = null; render(); return; }
    closeModal();
  }
  if(e.key === 'Enter' && document.activeElement && document.activeElement.id === 'customInput'){
    const v = document.activeElement.value.trim();
    if(v){ state.ob.custom.push({ id:'c_'+uid(), label:v, t:1080, dur:45 }); render(); }
  }
});

window.addEventListener('resize', function(){ if(state.bub) positionBubble(); });

/* ---------- 17 bis. PWA : service worker + installation ---------- */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  deferredInstall = e;
});
window.addEventListener('appinstalled', function(){
  deferredInstall = null;
  toast('Pulse installé sur ton écran d’accueil');
});
if('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
}

/* ---------- 18. Rapport ---------- */
function buildReport(){
  const t = todayTotals();
  const okBlocks = state.blocks.filter(b => blockStats(b).all).length;
  const miss = state.blocks.filter(b => !blockStats(b).all);
  const L = [];
  L.push('RAPPORT ' + APP.name + ' — ' + frLong(new Date()));
  L.push('Membre : ' + (state.user.prenom||'—') + ' ' + (state.user.nom||'') + ' · ' + (state.user.email||'—') + ' · ' + (state.user.tel||'—'));
  L.push('');
  L.push('RÉSUMÉ DU JOUR');
  L.push('• Score : ' + t.score + ' %   (' + t.done + '/' + t.total + ' tâches)');
  L.push('• Blocs terminés : ' + okBlocks + '/' + state.blocks.length);
  L.push('• Série en cours : ' + streak() + ' jour(s)');
  L.push('• Journée : ' + hm(state.config.sleep.wake) + ' → ' + hm(state.config.sleep.sleep));
  L.push('');
  L.push('OBJECTIFS');
  state.goals.forEach(function(g){
    L.push('• ' + g.title + ' — niveau ' + (g.level||'—'));
    L.push('   ' + goalWeekDone(g) + '/' + g.weekly + ' ' + g.unit + ' cette semaine · échéance dans ' + daysUntil(g.horizon) + ' jours · ' + (g.global||0) + ' % de progression');
  });
  if(miss.length){
    L.push(''); L.push('POINTS D’ATTENTION');
    miss.slice(0,4).forEach(function(b){
      const s = blockStats(b);
      L.push('• ' + b.label + ' — ' + (s.n-s.d) + ' tâche(s) restante(s) (' + hm(b.start) + '–' + hm(b.end) + ')');
    });
  }
  const nb = nextBlock();
  if(nb){ L.push(''); L.push('PROCHAIN BLOC'); L.push('• ' + hm(nb.start) + ' — ' + nb.label); }
  L.push('');
  L.push('— ' + APP.name + ' · ' + APP.domain + ' · un produit ' + APP.brand);
  return L.join('\n');
}

/* ---------- 19. Boot ---------- */
/* Reparation unique des etats enregistres par les versions precedentes :
   coucher apres minuit mal converti (journee de 2 h), blocs ecrases a 00:00. */
(function repairOnce(){
  if(!state.onboarded || num(state.rev, 0) >= 2) return;
  state.rev = 2;
  sanitizeState();
  const sp = daySpan();
  if(sp.t1 - sp.t0 < 240 && state.ob && state.ob.sleep !== undefined){
    state.config.sleep = nightNormalize(num(state.ob.wake, sp.t0), state.ob.sleep);
  }
  rebuild();
})();
/* Firebase arrive apres coup (module ES) : l'app affiche d'abord le mode local. */
if(!cloud()){
  setTimeout(function(){
    if(!CLOUD.pret){ CLOUD.pret = false; const c = cloud(); if(c) window.dispatchEvent(new CustomEvent('pulse:cloud-pret')); }
  }, 2500);
}
render();
