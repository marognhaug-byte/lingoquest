'use strict';

const modes = {
  word:'Ord og uttrykk', listen:'Lytteforståelse', speak:'Muntlig trening', read:'Leseforståelse',
  write:'Skriving', mixed:'Blandet økt', alphabet:'Alfabet', grammar:'Grammatikk',
  passage:'Lesetekster', dialogue:'Dialoger', review:'Repetisjon'
};
const modeNotes = {
  word:'Bygg ordforråd', listen:'Forstå det du hører', speak:'Lytt og svar høyt', read:'Forstå setninger',
  write:'Oversett med egne ord', mixed:'Kombiner flere ferdigheter', alphabet:'Lær bokstavene',
  grammar:'Fullfør setninger', passage:'Les og svar', dialogue:'Lytt, les og ta en rolle', review:'Øv på det du har lært'
};
const modeIcons = {word:'Aa',listen:'◖))',speak:'•••',read:'≡',write:'✎',mixed:'✦',alphabet:'АБ',grammar:'[ ]',passage:'▤',dialogue:'◇',review:'↻'};
const regionNames = {
  magic:['Den fortryllede skogen','Krystallgrottene','Drageslottet','De svevende hagene','Månedalen','Skjellpalasset','Soppbyen','Nordlysslottet','Urverksbyen','Rosenkvartsørkenen'],
  real:['Alpelandsbyen','Norske fjorder','Langs Seinen','Det skotske høylandet','Middelhavskysten','Japanske kirsebærhager','De kanadiske Rocky Mountains','Atlasfjellene','De ukrainske Karpatene','Islands basaltkyst']
};
const worldNames = {magic:'Fantasiverden', real:'Virkelighetsbasert verden', classic:'Klassisk'};
const symbols = {
  '🦊':'fox','🐱':'cat','🐶':'dog','🐴':'horse','🐉':'dragon','🦄':'unicorn','🐼':'panda',
  '🧙':'wizard','🧑‍🚀':'astronaut','🐸':'frog','🦉':'owl','🐧':'penguin','🐲':'dragon',
  '🌟':'stardust','💎':'emerald','👑':'crown','🧭':'compass','🎩':'hat','🥚':'egg',
  '🦋':'butterfly','🏺':'vase','🦚':'peacock','🎒':'pack','🪶':'feather','🦭':'seal','🐚':'moon','✨':'cape','🐿️':'squirrel','🐻':'bear','🐇':'rabbit','🐺':'wolf','🔴':'ruby'
};
const artNames = {'snow-cat':'Snøleopard','🦊':'Rev','🐱':'Katt','🐶':'Hund','🐴':'Hest','🐉':'Drage','🦄':'Enhjørning','🐼':'Panda','🧙':'Trollmann','🧑‍🚀':'Astronaut','🐸':'Frosk','🦉':'Ugle','🐧':'Pingvin','🐲':'Drage','🦚':'Påfugl','🦭':'Sel','🐻':'Bjørn','🐺':'Ulv'};
const modesFor = () => Object.keys(modes).filter(k=>k!=='alphabet'||alph[lang]);
const scenePath = (world, page) => {
  const area = page % 10;
  return area === 0 ? `grafikk/${world}.jpg` : `grafikk/${world}-${area}.webp`;
};
const spritePath = value => `grafikk/sprites/${symbols[value] || value || 'fox'}.webp`;
const art = (value, name='', css='') => `<img class="sprite ${css}" src="${spritePath(value)}" alt="${E(name)}" draggable="false">`;
const avatarArt = p => {
  const face = art(p.avatar||'🦊', artNames[p.avatar]||'Rev', 'avatar-body');
  const gear = p.gear ? art(p.gear, '', 'avatar-gear') : '';
  const pet = p.pet ? art(p.pet, '', 'avatar-pet') : '';
  return `<span class="avatar-stack">${face}${gear}${pet}</span>`;
};

const pools = {word:bank.concat(Curriculum.words), sentence:sentences.concat(Curriculum.sentences), grammar:Curriculum.grammar, passage:Curriculum.readings, dialogue:Curriculum.dialogues};
bank.push(...Curriculum.words);
sentences.push(...Curriculum.sentences);
const allItems = new Map(Object.values(pools).flat().map(item=>[item.id,item]));
const day = 86400000;
const storageKey = 'lq2';
const MAX_PAGE = 199;
const STOPS = 12;
const kv = obj => obj && typeof obj==='object' && !Array.isArray(obj) ? obj : {};
const clamp = (n, min, max) => Math.min(max, Math.max(min, Number(n) || 0));
const natural = (n, max=100000000) => Math.round(clamp(n,0,max));
const uid = () => globalThis.crypto?.randomUUID?.() || `lq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
const emptyProgress = () => ({xp:0,words:{},counts:{},sessions:0,seconds:0,letters:[],skill:{},hints:0,shop:[],bonus:{},professional:{}});
let pageName = '';
let mapPage = 0;
let lastWalk = null;
let catalog = {category:'word', level:'all', term:'', offset:0, learned:false};
let storedBlocked = false;

function cleanProgress(raw, key) {
  const g = kv(raw);
  const clean = emptyProgress();
  for (const field of ['xp','seconds','hints']) clean[field] = natural(g[field]);
  clean.sessions = natural(g.sessions,100000);
  cleanExtras(g,clean);
  cleanProfessional(g,clean,key);
  clean.letters = [...new Set((Array.isArray(g.letters)?g.letters:[]).filter(x=>alph[key]?.split(' ').includes(x)))];
  for (const k of Object.keys(modes)) {
    if (g.counts?.[k]) clean.counts[k] = natural(g.counts[k]);
    if (Array.isArray(g.skill?.[k])) clean.skill[k]=g.skill[k].filter(x=>Number.isFinite(x)).slice(-8).map(n=>clamp(n,0,1));
  }
  for (const [id, h] of Object.entries(kv(g.words))) {
    if (!allItems.has(id)) continue;
    const dates = Array.isArray(h?.days) ? h.days : [];
    clean.words[id] = {
      days:[...new Set(dates.filter(d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)))].slice(-365),
      seen:natural(h?.seen),correct:natural(h?.correct),spoken:natural(h?.spoken),
      interval:clamp(h?.interval,0,120),due:clamp(h?.due,0,8640000000000000),stage:natural(h?.stage,7)
    };
    if (h?.lastDay && dates.includes(h.lastDay)) clean.words[id].lastDay = h.lastDay;
    if (!Number.isInteger(h?.stage) && h?.interval>=1) clean.words[id].stage = Math.min(7,1+Math.floor(Math.log2(h.interval)));
  }
  return clean;
}

function cleanProfile(raw) {
  const p = kv(raw);
  if (typeof p.name !== 'string' || !p.name.trim() || !Curriculum.keys.includes(p.base)) return null;
  const targets = [...new Set((Array.isArray(p.targets)?p.targets:[]).filter(k=>Curriculum.keys.includes(k)&&k!==p.base))];
  if (!targets.length) return null;
  const clean = {
    id:typeof p.id==='string'&&/^[\w-]{6,100}$/.test(p.id)?p.id:uid(),
    name:p.name.trim().slice(0,50),base:p.base,targets,
    interests:[...new Set((Array.isArray(p.interests)?p.interests:[]).filter(k=>interestNames.has(k)))],
    world:Object.prototype.hasOwnProperty.call(worldNames,p.world)?p.world:'magic', levels:{}, progress:{}, voice:{},
    accents:{}, rates:{}, rewards:{}, gear:'',pet:'',avatar:'🦊',
    lastLanguage:targets.includes(p.lastLanguage)?p.lastLanguage:targets[0],
    adaptive:p.adaptive!==false
  };
  for (const key of targets) {
    clean.progress[key] = cleanProgress(p.progress?.[key],key);
    clean.levels[key] = p.levels?.[key]==='test' ? 'test' : natural(p.levels?.[key],5);
    if (typeof p.voice?.[key]==='string') clean.voice[key]=p.voice[key].slice(0,300);
    if (dialects[key].some(x=>x[0]===p.accents?.[key])) clean.accents[key]=p.accents[key];
    if (p.rates?.[key]) clean.rates[key] = clamp(p.rates[key],0.65,1.1);
  }
  for (const [key, value] of Object.entries(kv(p.rewards))) {
    const [language, n] = key.split('-');
    if (targets.includes(language)&&/^\d+$/.test(n)&&+n%3===0&&+n>=3&&+n<=clean.progress[language].sessions&&Number.isInteger(value)&&value>=0&&value<chestPrizeCount) {
      clean.rewards[language+'-'+Number(n)]=value;
    }
  }
  const uniqueGoods=new Set();
  for (const key of targets) clean.progress[key].shop=clean.progress[key].shop.filter(i=>{
    if (uniqueGoods.has(i)) return false;
    uniqueGoods.add(i); return true;
  });
  const won = [...Object.values(clean.rewards),...uniqueGoods].map(i=>prizes[i]);
  if (avatars.includes(p.avatar)||won.some(x=>x[0]===p.avatar&&x[3]==='avatar')) clean.avatar=p.avatar;
  for (const type of ['gear','pet']) if (won.some(x=>x[0]===p[type]&&x[3]===type)) clean[type]=p[type];
  return clean;
}

function save() {
  try { localStorage.setItem(storageKey,JSON.stringify(profiles)); storedBlocked=false; return true; }
  catch { storedBlocked=true; announce('Nettleseren lagrer ikke fremgangen. Last ned en sikkerhetskopi fra Profil.'); return false; }
}

let statusTimer;
function announce(msg) {
  clearTimeout(statusTimer);
  $('status').textContent=msg;
  statusTimer=setTimeout(()=>{$('status').textContent='';},6500);
}

function view(html, nav=true, active='') {
  pageName=active;
  stopRecognition();
  stopAudio();
  document.body.dataset.page=active;
  $('app').innerHTML=html;
  const links=[['home','Kart','◎','map'],['choose','Tren','✦','train'],['stats','Fremgang','▤','stats'],['settings','Profil','♙','profile']];
  $('nav').innerHTML=nav&&ix>=0?links.map(([fn,label,icon,page])=>`<button onclick="${fn}()" ${page===active?'aria-current="page"':''}><span aria-hidden="true">${icon}</span>${label}</button>`).join(''):'';
  document.body.classList.toggle('has-nav',nav&&ix>=0);
  $('app').focus({preventScroll:true});
  window.scrollTo(0,0);
}

function landscapeOffset() { return (progressNum(lang)+Math.floor(G().sessions/3))%10; }
function landscapeIndex(page) { return (page+landscapeOffset())%10; }
function progressNum(k) { return P().levels[k]==='test' ? 0 : natural(P().levels[k],5); }
const interestNames = new Set(Object.entries(cats).flatMap(([k, arr])=>[k,...arr]));
function matchesInterest(item) {
  const group = Object.keys(cats).find(k=>cats[k].includes(item.cat));
  const interests = P().interests;
  return interests.includes(item.cat) || (group && interests.includes(group)) || (cats[item.cat]?.some(x=>interests.includes(x)));
}

function start() {
  ix=-1;
  view(`<div class="cover">
    <div class="cover-caption"><span class="eyebrow">Ditt språkeventyr</span><h1>LingoQuest</h1>
    <p>Velg en eventyrer, finn ditt neste stopp og lær et språk underveis.</p></div>
  </div>
  <section class="welcome"><h2>Hvem skal spille?</h2>
    <div class="profile-list">${profiles.map((p,i)=>`<button class="profile-entry" onclick="openP(${i})">${avatarArt(p)}<span><strong>${E(p.name)}</strong><small>${p.targets.map(k=>L[k]).join(' · ')}</small></span><span aria-hidden="true">›</span></button>`).join('')}</div>
    <div class="actions"><button class="primary" onclick="setup()">Ny profil</button><button onclick="showBackup()">Gjenopprett fra fil</button></div>
    ${storedBlocked?'<p class="notice">Lokal lagring er utilgjengelig i denne visningen. Du kan lagre fremgangen som en fil.</p>':''}
  </section>`,false,'welcome');
}

function create() {
  const profile = cleanProfile({...draft,world:$('world').value});
  if (!profile) return announce('Fyll ut profil og språk før du starter.');
  profiles.push(profile);
  save();
  openP(profiles.length-1);
}

function switchLanguage(k) {
  if (!P().targets.includes(k)) return;
  lang=k;
  P().lastLanguage=k;
  save();
  if (pageName==='profile') settings();
  else if (pageName==='stats') stats();
  else if (pageName==='train') choose();
  else home();
}

function languageSelect(id='language') {
  return `<label for="${id}">Språkspor</label><select id="${id}" onchange="switchLanguage(this.value)">${P().targets.map(k=>`<option value="${k}" ${k===lang?'selected':''}>${L[k]}</option>`).join('')}</select>`;
}

function mapInfo(j) {
  const n=G().sessions;
  if (j>n) return announce(`Stopp ${j+1} åpnes etter ${j-n} økter.`);
  if (j===n) return choose();
  announce(`Stopp ${j+1} er gjennomført. Velg en økt for å øve videre.`);
}

function mapMove(d) { mapPage=clamp(mapPage+d,0,MAX_PAGE); home(true); }

function mapArt(page, world, n) {
  const first=page*STOPS;
  const points = Array.from({length:STOPS},(_,i)=>({x:194+105*Math.sin(i*0.94+page*0.5),y:65+i*55}));
  const path = points.map(({x,y},i)=>i?`C ${points[i-1].x} ${y-24}, ${x} ${y-29}, ${x} ${y}`:`M ${x} ${y}`).join(' ');
  const current=points[Math.min(n,MAX_PAGE*STOPS+STOPS-1)-first];
  const previous=lastWalk?.lang===lang&&lastWalk.n===n ? points[n-first-1] : null;
  const p=P();
  const player = current ? `<g pointer-events="none" transform="translate(${current.x} ${current.y})">
    ${previous&&!matchMedia('(prefers-reduced-motion: reduce)').matches?`<animateTransform attributeName="transform" type="translate" from="${previous.x} ${previous.y}" to="${current.x} ${current.y}" dur=".55s" fill="freeze"/>`:''}
    <image href="${spritePath(p.avatar||'fox')}" x="-27" y="-77" width="54" height="54"/>
    ${p.gear?`<image href="${spritePath(p.gear)}" x="-14" y="-87" width="28" height="28"/>`:''}
    ${p.pet?`<image href="${spritePath(p.pet)}" x="18" y="-60" width="34" height="34"/>`:''}</g>`:'';
  return `<div class="mapframe" id="mapScroll">
    <img class="map-landscape" src="${scenePath(world,landscapeIndex(page))}" alt="" draggable="false">
    <svg class="map-art" viewBox="0 0 390 722" xmlns="http://www.w3.org/2000/svg" aria-label="${regionNames[world][landscapeIndex(page)]} med tolv stopp">
      <path d="${path}" class="trail-outline"/><path d="${path}" class="trail"/><path d="${path}" class="trail-dashes"/>
      ${player}
    </svg>
    ${points.map(({x,y},i)=>{
      const j=first+i, done=j<n, at=j===n;
      const game=bonusGames.find(b=>b.at===j+1);
      const badge=game?`<button class="bonus-pin" type="button" aria-label="Bonus ved stopp ${game.at}: ${game.name}" style="--x:${x/390*100}%;--y:${y/722*100}%" onclick="bonusHub()">✦</button>`:'';
      return `<button type="button" class="map-node ${done?'visited':at?'here':'locked'}" style="--x:${x/390*100}%;--y:${y/722*100}%" onclick="mapInfo(${j})" aria-label="Stopp ${j+1}${done?', gjennomført':at?', ditt neste stopp':', låst'}" ${at?'aria-current="step"':''}>${done?'✓':j+1}</button>${badge}`;
    }).join('')}
    <button class="map-chest" onclick="rewardInfo()" aria-label="Se skattekister">${art('chest')}</button>
  </div>`;
}

function home(keep=false) {
  const p=P(), g=G(), n=g.sessions;
  const currentPage=Math.min(MAX_PAGE,Math.floor(n/STOPS));
  if (!keep) mapPage=currentPage;
  const world=p.world==='real'?'real':'magic';
  const chests=pending().length;
  document.body.style?.setProperty('--map-backdrop', `url('${scenePath(world,landscapeIndex(mapPage))}')`);
  const area=regionNames[world][landscapeIndex(mapPage)];
  const map=p.world==='classic' ? '' : `<section class="map-card">
    <div class="map-heading"><div><span class="eyebrow">${worldNames[world]}</span><h2>${area}</h2></div>
    <button class="small" onclick="atlas()">Alle landskap</button></div>
    ${mapArt(mapPage,world,n)}
    <div class="map-controls"><button aria-label="Forrige kartside" onclick="mapMove(-1)" ${mapPage===0?'disabled':''}>←</button>
    <button onclick="home()">Mitt stopp</button><button aria-label="Neste kartside" onclick="mapMove(1)" ${mapPage===MAX_PAGE?'disabled':''}>→</button></div>
    <p class="map-count">Kartside ${mapPage+1} av ${MAX_PAGE+1} · Stopp ${mapPage*STOPS+1}–${(mapPage+1)*STOPS}</p></section>`;
  const due=reviewItems().length;
  view(`<div class="home-layout ${map?'':'classic-layout'}">
    <aside class="home-side">
      <section class="traveller" style="--scene:url('${scenePath(world,landscapeIndex(mapPage))}')">
        <div class="greeting">${avatarArt(p)}<div><span class="eyebrow">Eventyrer</span><h1>Hei, ${E(p.name)}!</h1></div></div>
        ${languageSelect()}
        <div class="metrics"><span><strong>${xpWallet()}</strong>XP til bruk</span><span><strong>${p.levels[lang]==='test'?'–':levels[progressNum(lang)]}</strong>Nivå</span><span><strong>${g.sessions}</strong>Økter</span></div>
      </section>
      <section class="route-card">
        <span class="eyebrow">Neste økt</span>
        <h2>${map ? (n>=2400?'Kartet er fullført':`Stopp ${n+1}`):'Fortsett å øve'}</h2>
        <p>${due ? `${due} oppgaver er klare til repetisjon.` : 'Velg en ferdighet du vil øve på.'}</p>
        <button class="primary" onclick="choose()">Velg trening <span aria-hidden="true">→</span></button>
        ${p.levels[lang]==='test'?'<button onclick="placement()">Finn startnivået mitt</button>':''}
        ${due?'<button onclick="begin(\'review\')">Repeter nå</button>':''}
      </section>
      <div class="actions map-extras"><button onclick="bonusHub()">Bonusspill</button><button onclick="xpShop()">XP-bod</button></div>
      <button class="reward-link" onclick="rewardInfo()">${art('chest')}<span><strong>Skattekister</strong><small>${chests?`${chests} klare til å åpnes`:`Neste kiste etter ${3-n%3} økter`}</small></span><span aria-hidden="true">›</span></button>
    </aside>
    ${map}
    </div>`,true,'map');
  if (!keep) {
    const node=document.querySelector('.map-node.here');
    const scroller=$('mapScroll');
    if (node && scroller) scroller.scrollTop=Math.max(0,node.offsetTop-scroller.clientHeight*0.45);
  }
  lastWalk=null;
}

function atlas(world=P().world==='real'?'real':'magic') {
  const n=G().sessions;
  const max=Math.min(MAX_PAGE,Math.floor(n/STOPS));
  const cycle=Math.floor(max/10)*10;
  const pageOf=i=>cycle+(i-landscapeOffset()+10)%10;
  view(`<div class="page-intro"><span class="eyebrow">Kart</span><h1>Alle landskap</h1></div>
    <div class="actions"><button ${world==='magic'?'class="chosen"':''} onclick="atlas('magic')">Fantasiverden</button><button ${world==='real'?'class="chosen"':''} onclick="atlas('real')">Virkelighetsbasert verden</button></div>
    <div class="atlas-grid">${regionNames[world].map((name,i)=>`<button class="landscape" onclick="visitAtlas('${world}',${pageOf(i)})" style="--scene:url('${scenePath(world,i)}')"><span>${name}<small>${pageOf(i)<=max?'Åpnet':'Forhåndsvisning'}</small></span></button>`).join('')}</div>
    <button onclick="home()">Til kartet</button>`,true,'atlas');
}

function visitAtlas(world,page) {
  P().world=world;
  save();
  mapPage=clamp(page,0,MAX_PAGE);
  home(true);
}

function choose() {
  const due=reviewItems().length;
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]} · ${levels[progressNum(lang)]}</span><h1>Velg trening</h1><p>Ta en kort økt og fortsett kartreisen.</p></div>
    <div class="mode-grid">${modesFor().map(k=>`<button class="mode-card" onclick="begin('${k}')"><span class="mode-icon" aria-hidden="true">${modeIcons[k]}</span><span><strong>${modes[k]}</strong><small>${k==='review'&&due?due+' klare til repetisjon':modeNotes[k]}</small></span></button>`).join('')}</div>
    <div class="actions training-extra">${lang==='en'?'<button class="primary" onclick="professionalHub()">Fagengelsk B2–C2</button>':''}<button onclick="bonusHub()">Bonusspill</button><button onclick="openCatalog()">Språkbanken</button></div>`,true,'train');
}

function showBackup() {
  view(`<div class="page-intro"><span class="eyebrow">Profiler</span><h1>Sikkerhetskopi</h1></div>
    <section><h2>Lagre alle profiler</h2><p>Last ned en JSON-fil med språkspor, fremgang, innstillinger og belønninger. Du kan flytte filen til en annen enhet.</p>
    <button class="primary" onclick="exportBackup()" ${!profiles.length?'disabled':''}>Last ned sikkerhetskopi</button></section>
    <section><h2>Importer en kopi</h2><p>Profiler fra filen legges til. Hvis en profil allerede finnes, får den importerte profilen et eget navn.</p>
    <label for="backup">Velg JSON-fil</label><input id="backup" type="file" accept=".json,application/json" onchange="importBackup(this)">
    <p id="backup-message" class="inline-status" role="status"></p></section>
    <button onclick="ix<0?start():settings()">Tilbake</button>`,ix>=0,'backup');
}

function exportBackup() {
  const content=JSON.stringify({format:'lingoquest-progress',version:2,createdAt:new Date().toISOString(),profiles},null,2);
  const url=URL.createObjectURL(new Blob([content],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download=`LingoQuest-fremgang-${new Date().toISOString().slice(0,10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  announce('Sikkerhetskopien er klar til nedlasting.');
}

async function importBackup(input) {
  const file=input.files?.[0], message=$('backup-message');
  if (!file) return;
  input.disabled=true;
  try {
    if (file.size>16000000) throw Error('Filen er større enn 16 MB.');
    const data=JSON.parse(await file.text());
    const array=Array.isArray(data) ? data : data?.format==='lingoquest-progress'&&[1,2].includes(data.version) ? data.profiles : null;
    if (!Array.isArray(array)||!array.length||array.length>150) throw Error('Filen inneholder ingen gyldige LingoQuest-profiler.');
    const incoming=array.map(cleanProfile);
    if (incoming.some(p=>!p)) throw Error('En profil mangler navn, grunnspråk eller språkspor.');
    if (!message.isConnected) return;
    const knownIds=new Set(profiles.map(p=>p.id));
    const knownNames=new Set(profiles.map(p=>p.name));
    for (const p of incoming) {
      if (knownIds.has(p.id)) p.id=uid();
      if (knownNames.has(p.name)) {
        const root=p.name.slice(0,35);
        let suffix=1;
        do { p.name=`${root} (importert ${suffix++})`; } while(knownNames.has(p.name));
      }
      knownIds.add(p.id);
      knownNames.add(p.name);
    }
    const before=profiles.length;
    profiles.push(...incoming);
    if (!save()) {
      profiles.length=before;
      throw Error('Nettleseren kunne ikke lagre de importerte profilene.');
    }
    message.innerHTML=`${incoming.length} profil(er) importert. <button onclick="start()">Vis profiler</button>`;
  } catch (error) {
    if (message.isConnected) message.textContent=error instanceof SyntaxError?'Filen kunne ikke leses som JSON.':error.message;
  } finally { input.value=''; input.disabled=false; }
}

const dialects = {
  no:[['nb-NO','Norsk bokmål']],
  en:[['en-GB','Britisk engelsk'],['en-US','Amerikansk engelsk'],['en-AU','Australsk engelsk'],['en-CA','Kanadisk engelsk'],['en-IE','Irsk engelsk']],
  fr:[['fr-FR','Fransk fra Frankrike'],['fr-CA','Kanadisk fransk'],['fr-BE','Belgisk fransk'],['fr-CH','Sveitsisk fransk']],
  uk:[['uk-UA','Ukrainsk']],ru:[['ru-RU','Russisk']]
};
const rateOptions = [[0.75,'Sakte'],[0.9,'Rolig'],[1,'Normal'],[1.1,'Rask']];
let audioToken=0;
let utterance=null;
let recognition=null;
const synth=()=>window.speechSynthesis;
const belongs=(v,k)=> k==='no' ? /^(nb|no)(-|$)/i.test(v.lang) : v.lang.toLowerCase().split(/[-_]/)[0]===k;
const chosenDialect=()=>P().accents[lang]||locale[lang];

function availableVoices() {
  return (synth()?.getVoices()||[]).filter(v=>belongs(v,lang)).sort((a,b)=>voiceRank(b)-voiceRank(a)||a.name.localeCompare(b.name));
}
function voiceRank(voice) {
  return (voice.lang.replace('_','-').toLowerCase()===chosenDialect().toLowerCase()?60:0)
    + (voice.localService?20:0) + (/premium|enhanced|natural|neural/i.test(voice.name)?10:0) + (voice.default?1:0);
}
function stopAudio() {
  audioToken++;
  if (synth()?.speaking||synth()?.pending) synth().cancel();
  utterance=null;
}
function say(text, rate) {
  if (!synth()||!window.SpeechSynthesisUtterance) return announce('Opplesing er utilgjengelig i denne nettleseren.');
  if (!text) return;
  stopAudio();
  const token=audioToken;
  const voices = availableVoices();
  const voice = voices.find(v=>v.voiceURI===P().voice[lang])||voices[0];
  if (!voice && synth().getVoices().length) {
    return announce(`Ingen ${L[lang].toLowerCase()} stemmer tilgjengelig. Legg til en språkstemme i enhetens tilgjengelighetsinnstillinger.`);
  }
  const u=new SpeechSynthesisUtterance(text);
  u.lang=voice?.lang||chosenDialect();
  u.rate=rate||P().rates[lang]||0.9;
  if (voice) u.voice=voice;
  u.onend=()=>{if (token===audioToken) utterance=null;};
  u.onerror=event=>{
    if (token===audioToken && !['interrupted','canceled'].includes(event.error)) {
      announce('Opplesing kunne ikke starte. Prøv en annen stemme i Profil.');
    }
  };
  utterance=u;
  try { synth().speak(u); }
  catch { announce('Opplesing er utilgjengelig i denne visningen.'); }
}

function voiceOptions() {
  return '<option value="">Automatisk</option>'+availableVoices().map(v=>`<option value="${E(v.voiceURI)}" ${P().voice[lang]===v.voiceURI?'selected':''}>${E(v.name)} · ${E(v.lang)}${v.localService?' · på enheten':''}</option>`).join('');
}
synth()?.addEventListener('voiceschanged',()=>{if(ix>=0&&$('voice')) $('voice').innerHTML=voiceOptions();});

function setLevel(v) { P().levels[lang]=v==='test'?v:natural(v,5); save(); }
function setVoice(v) { P().voice[lang]=v; save(); }
function setDialect(v) { P().accents[lang]=v; P().voice[lang]=''; save(); $('voice').innerHTML=voiceOptions(); }
function setRate(v) { P().rates[lang]=clamp(v,0.65,1.1); save(); }
function testSound() {
  say({no:'Velkommen til LingoQuest. Klar for et nytt eventyr?',en:'Welcome to LingoQuest. Are you ready for a new adventure?',fr:'Bienvenue dans LingoQuest. Prêt pour une nouvelle aventure ?',uk:'Вітаємо в LingoQuest. Готові до нової пригоди?',ru:'Добро пожаловать в LingoQuest. Готовы к новому приключению?'}[lang]);
}
function setInterest(item,on) {
  const list=P().interests;
  if (on && !list.includes(item)) list.push(item);
  if (!on) P().interests=list.filter(x=>x!==item);
  save();
}

function settings() {
  const p=P();
  const unstudied=Object.entries(L).filter(([k])=>k!==p.base&&!p.targets.includes(k));
  view(`<div class="traveller profile-hero" style="--scene:url('${scenePath(p.world==='real'?'real':'magic',0)}')">${avatarArt(p)}<div><span class="eyebrow">Eventyrprofil</span><h1>${E(p.name)}</h1><p>Grunnspråk · ${L[p.base]}</p></div></div>
    <div class="actions"><button onclick="wardrobe()">Garderobe</button><button onclick="trophies()">Troférom</button><button onclick="showBackup()">Sikkerhetskopi</button></div>
    <div class="settings-grid"><section><h2>Språk og nivå</h2>${languageSelect('profile-language')}
    <label for="level">Startnivå og vanskelighet</label><select id="level" onchange="setLevel(this.value)"><option value="test" ${p.levels[lang]==='test'?'selected':''}>Ikke kartlagt</option>${descriptions.map((d,i)=>`<option value="${i}" ${p.levels[lang]!=='test'&&i===progressNum(lang)?'selected':''}>${E(d)}</option>`).join('')}</select>
    <label class="check"><input type="checkbox" ${p.adaptive?'checked':''} onchange="P().adaptive=this.checked;save()">Tilpass oppgavene til hvordan jeg svarer</label>
    <button onclick="placement()">Ta nivåtesten i ${L[lang].toLowerCase()}</button>
    ${unstudied.length?`<details><summary>Legg til språk</summary><label for="newlang">Nytt språk</label><select id="newlang"><option value="">Velg språk</option>${unstudied.map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
    <label for="newlevel">Startnivå for nytt språk</label><select id="newlevel"><option value="test">Finn mitt nivå</option>${descriptions.map((v,i)=>`<option value="${i}" ${i===0?'selected':''}>${E(v)}</option>`).join('')}</select><button onclick="addLanguage()">Legg til</button></details>`:''}</section>
    <section><h2>Stemme og uttale</h2>
    <label for="dialect">Uttalevariant</label><select id="dialect" onchange="setDialect(this.value)">${dialects[lang].map(([k,v])=>`<option value="${k}" ${chosenDialect()===k?'selected':''}>${v}</option>`).join('')}</select>
    <label for="voice">Stemme</label><select id="voice" onchange="setVoice(this.value)">${voiceOptions()}</select>
    <label for="rate">Tempo</label><select id="rate" onchange="setRate(this.value)">${rateOptions.map(([k,v])=>`<option value="${k}" ${k===(p.rates[lang]||0.9)?'selected':''}>${v}</option>`).join('')}</select>
    <button onclick="testSound()">Spill av stemmeprøve</button>
    <p class="fineprint">Stemmene er de som finnes på enheten. Valgt uttalevariant brukes når en passende stemme er tilgjengelig.</p></section>
    <section><h2>Eventyrinnstillinger</h2><label for="rename">Kallenavn</label><input id="rename" maxlength="50" value="${E(p.name)}"><button onclick="renameProfile()">Lagre navn</button>
    <label for="profile-world">Verden</label><select id="profile-world" onchange="P().world=this.value;save();home()">${Object.entries(worldNames).map(([k,v])=>`<option value="${k}" ${p.world===k?'selected':''}>${v}</option>`).join('')}</select>
    <details><summary>Rediger interesser</summary>${Object.entries(cats).map(([key, items])=>`<fieldset><legend>${key}</legend>${items.map(item=>`<label class="check"><input type="checkbox" ${p.interests.includes(item)?'checked':''} onchange="setInterest('${item}',this.checked)">${item}</label>`).join('')}</fieldset>`).join('')}</details></section>
    <section><h2>Administrer profil</h2><p class="fineprint">LingoQuest ${RELEASE}</p><button onclick="start()">Bytt profil</button><button class="danger" onclick="deleteProfile()">Slett profil</button></section></div>`,true,'profile');
}

function stats() {
  const g=G();
  const words=Object.entries(g.words).filter(([id])=>id.startsWith('w')).map(([,h])=>h);
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]}</span><h1>Din fremgang</h1></div>
    <section>${languageSelect('stat-language')}
    <div class="metrics paper"><span><strong>${g.sessions}</strong>Økter</span><span><strong>${Math.round(g.seconds/60)}</strong>Minutter</span><span><strong>${g.xp}</strong>XP</span></div></section>
    <div class="settings-grid"><section><h2>Ord og repetisjon</h2>
    <dl class="numbers"><div><dt>Unike ord og uttrykk øvd på</dt><dd>${words.length}</dd></div>
    <div><dt>Riktig på tre ulike dager</dt><dd>${words.filter(h=>h.days.length>=3).length}</dd></div>
    <div><dt>Registrert med mikrofon</dt><dd>${words.filter(h=>h.spoken).length}</dd></div>
    <div><dt>Klar til repetisjon</dt><dd>${reviewItems().length}</dd></div>
    ${alph[lang]?`<div><dt>Bokstaver</dt><dd>${g.letters.length}</dd></div>`:''}</dl><button onclick="dictionary()">Min ordbok</button></section>
    <section><h2>Ferdigheter</h2><dl class="numbers">${Object.entries(g.counts).map(([k,v])=>`<div><dt>${modes[k]}</dt><dd>${v}</dd></div>`).join('')||'<p>Ferdigheter vises etter den første oppgaven.</p>'}</dl><button onclick="choose()">Velg trening</button></section></div>`,true,'stats');
}

function rewardInfo() {
  const m=pending()[0];
  view(`<div class="page-intro"><span class="eyebrow">Belønninger</span><h1>Skattekister</h1></div>
    <section class="reward-room">
    <div id="cheststage" class="cheststage"><div class="rays" aria-hidden="true"></div>${art('chest','','chest') }<div class="loot" id="loot"></div></div>
    <div id="rewardtext"><h2>${m?'En skatt venter':'Eventyrkisten'}</h2><p>${m?`${L[m.k]} · ${m.n} fullførte økter`:`Neste skatt etter ${3-G().sessions%3} økter i ${L[lang].toLowerCase()}.`}</p></div>
    ${m?'<button class="primary" id="openchest" onclick="claimReward()">Åpne kisten</button>':''}</section>
    <div class="actions"><button onclick="trophies()">Troférom</button><button onclick="home()">Til kartet</button></div>`,true,'rewards');
}

function trophies() {
  const have=owned();
  view(`<div class="page-intro"><span class="eyebrow">Samling</span><h1>Troférom</h1><p>${new Set(have).size} av ${prizes.length} samleobjekter · ${Object.keys(rewardState()).length} åpnede kister</p></div>
    <div class="collect-grid">${prizes.map(([symbol,name,rarity],i)=>`<button class="collect ${have.includes(i)?'':'mystery'}" onclick="prizeDetails(${i})">${art(symbol)}<strong>${have.includes(i)?name:'Uoppdaget'}</strong><small>${have.includes(i)?rarity:i>=chestPrizeCount?'XP-bod':'Skattekiste'}</small></button>`).join('')}</div>
    <div class="actions"><button onclick="wardrobe()">Garderobe</button><button onclick="xpShop()">XP-bod</button><button onclick="rewardInfo()">Skattekister (${pending().length})</button></div>`,true,'rewards');
}
function prizeDetails(i) {
  const prize=prizes[i];
  if (!owned().includes(i)) return i>=chestPrizeCount?xpShop():announce('Finn dette samleobjektet i en skattekiste.');
  announce(`${prize[1]} · ${prize[2]} · ${owned().filter(x=>x===i).length} i samlingen.`);
}
function wardrobe() {
  const p=P();
  const have=owned();
  const characters=[...new Set([...avatars,...prizes.filter((x,i)=>x[3]==='avatar'&&have.includes(i)).map(x=>x[0])])];
  view(`<div class="traveller profile-hero">${avatarArt(p)}<div><span class="eyebrow">${E(p.name)}</span><h1>Garderobe</h1></div></div>
    <section><h2>Avatar</h2><div class="collect-grid">${characters.map((s,i)=>`<button class="collect ${s===p.avatar?'chosen':''}" onclick="selectCharacter(${i})" aria-pressed="${s===p.avatar}">${art(s)}<strong>${artNames[s]||'Eventyrer'}</strong></button>`).join('')}</div></section>
    <section><h2>Tilbehør og følgesvenner</h2><div class="collect-grid">${prizes.map(([s,n,r,t],i)=>have.includes(i)&&['gear','pet'].includes(t)?`<button class="collect ${p[t]===s?'chosen':''}" onclick="equipPrize(${i})" aria-pressed="${p[t]===s}">${art(s)}<strong>${n}</strong><small>${r}</small></button>`:'').join('')}</div>
    ${p.gear||p.pet?'<button onclick="clearGear()">Ta av tilbehør og følgesvenn</button>':''}
    ${!prizes.some((x,i)=>['gear','pet'].includes(x[3])&&have.includes(i))?'<p>Tilbehør og følgesvenner dukker opp når du åpner skattekister.</p>':''}</section><button onclick="settings()">Til profil</button>`,true,'profile');
}

function selectCharacter(i) {
  const available=[...new Set([...avatars,...prizes.filter((x,j)=>x[3]==='avatar'&&owned().includes(j)).map(x=>x[0])])];
  if (!available[i]) return;
  P().avatar=available[i];
  save();
  wardrobe();
}

function openCatalog() { catalog={category:'word',level:'all',term:'',offset:0,learned:false}; showCatalog(); }
function dictionary() { catalog={category:'word',level:'all',term:'',offset:0,learned:true}; showCatalog(); }
function filterCatalog(key,value) {catalog[key]=value;catalog.offset=0;renderCatalog();}
function moveCatalog(d) {catalog.offset=Math.max(0,catalog.offset+d*16);renderCatalog();$('catalogResults').scrollIntoView({block:'start'});}
function showCatalog() {
  const categories={word:'Ord og uttrykk',sentence:'Setninger',grammar:'Grammatikk',passage:'Lesetekster',dialogue:'Dialoger'};
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]}</span><h1>${catalog.learned?'Min ordbok':'Språkbanken'}</h1></div>
    <section class="catalog-filters">${catalog.learned?'':`<label for="category">Innhold</label><select id="category" onchange="filterCatalog('category',this.value)">${Object.entries(categories).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>`}
    <label for="catalogLevel">Nivå</label><select id="catalogLevel" onchange="filterCatalog('level',this.value)"><option value="all">Alle nivåer</option>${levels.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
    <label for="catalogSearch">Søk i språksporet eller grunnspråket</label><input id="catalogSearch" type="search" oninput="filterCatalog('term',this.value)" autocomplete="off"></section>
    <div id="catalogResults"></div><button onclick="${catalog.learned?'stats':'choose'}()">Tilbake</button>`,true,catalog.learned?'stats':'train');
  renderCatalog();
}
function renderCatalog() {
  const c=catalog, source=P().base;
  const query=norm(c.term), g=G();
  const lookup=(item,key)=>[item.title?.[key],item.prompt?.[key],item.note?.[key],item.passage?.[key],...(item.turns||[]).filter(Boolean).map(turn=>turn[key]),item[key]].filter(Boolean).join(' ');
  const results=pools[c.category].filter(item=>(!c.learned||g.words[item.id])&&(c.level==='all'||item.lv===+c.level)&&(!query||[lang,source].some(key=>norm(lookup(item,key)).includes(query))));
  $('catalogResults').innerHTML=`<p class="fineprint" role="status">${results.length} treff</p>
    <div class="catalog-list">${results.slice(c.offset,c.offset+16).map(item=>{
      const title=item.title?.[lang]||item.prompt?.[lang]||item[lang];
      return `<article><div><small>${levels[item.lv]} · ${E(item.cat)}</small><strong>${E(title)}</strong>${c.category==='word'||c.category==='sentence'?`<span>${E(item[source])}</span>`:''}${c.learned?`<small>${g.words[item.id].days.length>=3?'Riktig på minst tre dager':'Under innlæring'}</small>`:''}</div>
      ${['word','sentence'].includes(c.category)?`<button onclick="sayWord('${item.id}')" aria-label="Les opp ${E(title)}">Lytt</button>`:`<button onclick="openItem('${item.id}','${c.category}')">Åpne</button>`}</article>`;
    }).join('')}</div>
    ${results.length>16?`<div class="map-controls"><button onclick="moveCatalog(-1)" ${c.offset===0?'disabled':''}>←</button><span>${1+Math.floor(c.offset/16)} / ${Math.ceil(results.length/16)}</span><button onclick="moveCatalog(1)" ${c.offset+16>=results.length?'disabled':''}>→</button></div>`:''}`;
}

function sayWord(id) { const w=allItems.get(id); if(w) say(w[lang]); }
