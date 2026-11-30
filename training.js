'use strict';

let q=[], pos=0, mode='', activeMode='', locked=false, started=0;
let score=0, attempted=0, hintStep=0, selectedAnswer=-1, options=[], test=false, testLevel=0, testResults=[];
let taught=new Set(), solo=false, sessionLevel=0, skillResults={}, lastLesson='';
const intervals=[0,1,3,7,14,30,60,120];
const vocabularyArt={hest:'horse',hund:'dog',katt:'cat',rev:'fox',bjørn:'bear',ugle:'owl',ekorn:'squirrel',
  kanin:'rabbit',ulv:'wolf',drage:'dragon',panda:'panda',kompass:'compass',krystall:'emerald',egg:'egg',ryggsekk:'pack'};
const formats=['word','listen','speak','write','grammar','passage','dialogue'];
const speechLabels={
  uk:'а бе ве ге ґе де е є же зе и і ї йот ка ел ем ен о пе ер ес те у еф ха це че ша ща м’який_знак ю я',
  ru:'а бэ вэ гэ дэ е ё жэ зэ и и_краткое ка эль эм эн о пэ эр эс тэ у эф ха цэ че ша ща твёрдый_знак ы мягкий_знак э ю я'
};
const extendedAnswers={
  'courgette':['zucchini'],'aubergine':['eggplant'],'torch':['flashlight'],'timetable':['schedule'],
  'pushchair':['stroller'],'biscuit':['cookie'],'chilli pepper':['chili pepper'],'trousers':['pants']
};
const itemGroup=item=>item.id.startsWith('g')?'grammar':item.id.startsWith('r')?'passage':item.id.startsWith('d')?'dialogue':item.id.startsWith('s')?'sentence':'word';

function shuffle(arr) {
  const copy=[...arr];
  for (let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

function norm(value) {
  return String(value??'').normalize('NFC').toLowerCase().replace(/[’ʼ‘`']/g,'').replace(/[.,!?…:;()«»"“”]/g,' ').trim().replace(/\s+/g,' ');
}
function accepted(value, expected) {
  const normalize = x => norm(x)
    .replace(/\b(i am|im)\b/g,'i am').replace(/\b(we are|were) going\b/g,'we are going')
    .replace(/\bdo not\b/g,'dont').replace(/\bdoes not\b/g,'doesnt').replace(/\bdid not\b/g,'didnt')
    .replace(/\b(can not|cannot)\b/g,'cant').replace(/\bwill not\b/g,'wont')
    .replace(/\b(colour|favour|realise|organise|centre)(s|ed|ing)?\b/g,(_,x,tail='')=>({colour:'color',favour:'favor',realise:'realize',organise:'organize',centre:'center'}[x]+tail));
  const choices=[expected,...(Object.prototype.hasOwnProperty.call(alternatives,expected)?alternatives[expected]:[]),...(Object.prototype.hasOwnProperty.call(extendedAnswers,expected)?extendedAnswers[expected]:[])];
  if (lang==='en' && activeMode!=='listen' && activeMode!=='read' && /^to /i.test(expected)) choices.push(expected.slice(3));
  return choices.some(x=>normalize(value)===normalize(x));
}

function reviewItems() {
  const entries=G().words;
  const now=Date.now();
  return Object.keys(entries).filter(id=>entries[id].seen&&entries[id].due<=now&&allItems.has(id))
    .sort((a,b)=>entries[a].due-entries[b].due||entries[a].stage-entries[b].stage)
    .map(id=>allItems.get(id));
}
function choiceLevel(activity) {
  const base=progressNum(lang);
  if (!P().adaptive || base===0) return base;
  const runs=G().skill[activity]||[];
  const recent=runs.slice(-3);
  return recent.length===3 && recent.reduce((sum,x)=>sum+x,0)/3<0.48 ? base-1 : base;
}
function poolFor(activity, lv) {
  if (['grammar','passage','dialogue'].includes(activity)) return pools[activity];
  if (activity==='read'||activity==='write'||(lv>=2&&['listen','speak'].includes(activity))) return pools.sentence;
  return pools.word;
}
function patternId(item) {
  return item.id.startsWith('w8_') ? item.id.split('_').pop()+':'+item.cat
    : /^[sgrd]8_/.test(item.id) ? item.id.split('_').slice(0,2).join('_') : item.id;
}
function selectItem(activity, used, seeded) {
  const lv=choiceLevel(activity);
  const entries=G().words;
  const now=Date.now();
  const pool=poolFor(activity,lv).filter(x=>!used.has(x.id));
  const maxLv=pool.some(x=>x.lv===lv)?lv:Math.max(...pool.filter(x=>x.lv<=lv).map(x=>x.lv),0);
  const close=pool.filter(x=>x.lv<=maxLv&&x.lv>=Math.max(0,maxLv-1));
  const candidates=close.length?close:pool;
  const unfamiliar=candidates.filter(x=>!entries[x.id]?.seen);
  const scheduled=candidates.filter(x=>entries[x.id]?.seen&&entries[x.id].due<=now);
  const withoutRepeat=candidates.filter(x=>!seeded.has(patternId(x)));
  const ranked=shuffle(withoutRepeat.length?withoutRepeat:candidates).map(item=>{
    const h=entries[item.id];
    const due=h?.seen&&h.due<=now;
    const quality=(item.lv===maxLv?3:0)+(matchesInterest(item)?2:0)
      +(due?5:!h?.seen?4:0)+(item.id.startsWith('w8_')&&/^w8_\d+$/.test(item.id)&&lv===0?0.4:0);
    return {item,quality};
  });
  // When the schedule is crowded, leave space in the session for new content.
  const spaced = scheduled.length&&unfamiliar.length
    ? ranked.filter(({item})=>used.size%3===0 ? entries[item.id]?.seen&&entries[item.id].due<=now : !entries[item.id]?.seen)
    : [];
  const available=spaced.length?spaced:ranked;
  return available.sort((a,b)=>b.quality-a.quality)[0]?.item;
}
function reviewMode(item) {
  const kind=itemGroup(item);
  return ({grammar:'grammar',passage:'passage',dialogue:'dialogue',sentence:'read',word:'word'})[kind];
}
function resetSession(activity) {
  q=[];pos=0;score=0;attempted=0;test=false;solo=false;mode=activity;started=Date.now();
  taught=new Set();skillResults={};sessionLevel=choiceLevel(activity);lastLesson=activity;
}
function begin(activity) {
  if (!modesFor().includes(activity)) return choose();
  resetSession(activity);
  const used=new Set(), seeded=new Set();
  if (activity==='alphabet') q=alphabetBatch().map(item=>({item,kind:'alphabet'}));
  else if (activity==='review') {
    const due=reviewItems();
    const seen=Object.keys(G().words).filter(id=>allItems.has(id)).map(id=>allItems.get(id));
    q=(due.length?due:shuffle(seen)).slice(0,8).map(item=>({item,kind:reviewMode(item)}));
    if (!q.length) {
      view(`<div class="page-intro"><h1>Repetisjon</h1></div><section><p>Etter første økt kan du repetere alle oppgaver du har øvd på.</p><button class="primary" onclick="begin('word')">Øv på ord og uttrykk</button></section><button onclick="choose()">Til treningsmenyen</button>`,true,'train');
      return;
    }
  } else {
    const plan = activity==='mixed' ? [...formats,'read']
      : Array(['passage','dialogue'].includes(activity)?4:8).fill(activity);
    for (const kind of plan) {
      const item=selectItem(kind,used,seeded);
      if (!item) continue;
      q.push({item,kind});
      used.add(item.id);
      seeded.add(patternId(item));
    }
    if (!q.length) return choose();
  }
  question();
}
function repeatMode() { begin(lastLesson); }
function openItem(id, category) {
  const item=allItems.get(id);
  if (!item) return;
  const kind=category==='sentence'?'read':category;
  resetSession(kind);
  solo=true;
  q=[{item,kind}];
  question();
}

function placement() {
  resetSession('mixed');
  test=true;
  testLevel=0;
  testResults=[];
  nextTest();
}
function nextTest() {
  const kind=['word','read','listen','grammar','write'][pos%5];
  const available=poolFor(kind,testLevel).filter(item=>item.lv===testLevel&&!q.some(x=>x.item.id===item.id));
  const item=shuffle(available)[0]||shuffle(pools.sentence.filter(w=>w.lv===testLevel))[0];
  q.push({item,kind});
  question();
}

function activeQuestion() { return q[pos]?.item; }
function sayCurrent(rate) {
  const item=activeQuestion();
  if (!item) return;
  say(item.passage?.[lang]||item.note?.[lang]||item[lang],rate);
}
function sayLetter() {
  const letters=alph[lang].split(' ');
  const letter=activeQuestion();
  const name=speechLabels[lang].split(' ')[letters.indexOf(letter)]?.split('_').join(' ');
  say(name||letter);
}
function sayTurn(i) { const turn=activeQuestion()?.turns[i]; if (turn) say(turn[lang]); }
function sayDialogue() {
  const turns=activeQuestion()?.turns.filter(Boolean);
  if (turns) say(turns.map(part=>part[lang]).join(' '));
}

function audioButtons(fn='sayCurrent') {
  return `<div class="actions audio-actions"><button onclick="${fn}()"><span aria-hidden="true">◖))</span> Spill av</button>
    ${fn==='sayCurrent'?'<button onclick="sayCurrent(0.72)">Sakte</button>':''}</div>`;
}
function expectedAnswer(item, kind) {
  return kind==='alphabet'?item.toLowerCase():['listen','read'].includes(kind)?item[P().base]:item[lang];
}
function distractors(item, kind, key) {
  const answer=item[key];
  const similar=pools[itemGroup(item)].filter(x=>Math.abs(x.lv-item.lv)<=1&&x.id!==item.id);
  const rival=similar.filter(x=>x.cat===item.cat);
  const picked=[...shuffle(rival).slice(0,30),...shuffle(similar).slice(0,55)].map(x=>x[key]);
  const safe=[...new Set(picked)].filter(x=>x&&!accepted(x,answer));
  return shuffle([answer,...safe.slice(0,3)]);
}
function optionList() {
  return options.length?`<div class="answers">${options.map((x,i)=>`<button class="answer-option" aria-pressed="false" onclick="chooseAnswer(${i})">${E(x)}</button>`).join('')}</div>
    <button id="checkChoice" class="primary" disabled onclick="checkChoice()">Sjekk svar</button>`:'';
}
function question() {
  hintStep=0;selectedAnswer=-1;locked=false;options=[];roleTurn=-1;roleIntent=-1;roleDraft='';
  const item=activeQuestion();
  activeMode=q[pos].kind;
  const kind=activeMode;
  const base=P().base;
  const banner=`<div class="exercise-top"><div><span class="eyebrow">${test?'Nivåtest':modes[kind]}</span>
    <strong>${pos+1} av ${test?10:q.length}</strong></div><progress max="${test?10:q.length}" value="${pos}" aria-label="Oppgavefremgang"></progress></div>`;

  if (!test&&!solo&&mode!=='review'&&!taught.has(item.id||item)
      && (kind==='alphabet'||(kind!=='listen'&&item.lv<2&&itemGroup(item)==='word'&&!G().words[item.id]?.seen))) {
    taught.add(item.id||item);
    const introduced = kind==='alphabet'
      ? `<h1>Ny bokstav</h1><p class="teaching-word" lang="${locale[lang]}">${E(item)} ${E(item.toLowerCase())}</p>${audioButtons('sayLetter')}`
      : `<h1>Nytt ord eller uttrykk</h1><p class="teaching-word" lang="${locale[lang]}">${E(item[lang])}</p><p>${E(item[base])}</p>${vocabularyArt[item.no]?art(vocabularyArt[item.no],'','vocab-figure'):''}${audioButtons()}`;
    view(`${banner}<section class="exercise teaching">${introduced}<button class="primary" onclick="question()">Jeg er klar til å øve</button></section><button class="exit" onclick="home()">Avslutt økten</button>`,false,'exercise');
    return;
  }

  const target=item[lang], source=item[base];
  const prompt = (text, language=lang) => `<p class="question-text" lang="${locale[language]}">${E(text)}</p>`;
  let content='';
  if (kind==='alphabet') {
    const letters=alph[lang].split(' ');
    options=shuffle([item,...shuffle(letters.filter(x=>x!==item)).slice(0,3)].map(x=>x.toLowerCase()));
    content=pos<Math.ceil(q.length/2)?`<h1>Finn den lille bokstaven</h1>${prompt(item)}`:`<h1>Hvilken bokstav hører du?</h1>${audioButtons('sayLetter')}`;
  } else if (kind==='listen') {
    content=`<h1>Hva hører du?</h1>${audioButtons()}${test?'':`<button class="subtle" onclick="showListeningText()">Vis teksten</button><p id="listening-text" lang="${locale[lang]}"></p>`}`;
    options=distractors(item,kind,base);
  } else if (kind==='speak') {
    content=`<h1>Si dette høyt</h1>${prompt(target)}<p class="translation" lang="${locale[base]}">${E(source)}</p>${audioButtons()}<div class="actions"><button id="mic" onclick="mic()">Bruk mikrofon</button><button onclick="answer(null)">Øv uten mikrofon</button></div><p id="mic-status" class="fineprint" role="status"></p>`;
  } else if (kind==='write'||kind==='grammar') {
    content = kind==='grammar'? `<span class="eyebrow">${E(item.concept)}</span><h1>Fyll inn det som mangler</h1>${prompt(item.prompt[lang])}`
      : `<h1>Oversett til ${L[lang].toLowerCase()}</h1>${prompt(source,base)}`;
    content+=`<form onsubmit="event.preventDefault();answer($('typed').value)"><label for="typed">Ditt svar</label><input id="typed" maxlength="500" lang="${locale[lang]}" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="go" required><button class="primary" id="checkTyped" type="submit">Sjekk svar</button></form>`;
  } else if (kind==='dialogue') {
    content=`<h1 lang="${locale[lang]}">${E(item.title[lang])}</h1>${dialogueText(item)}`;
  } else if (kind==='passage') {
    content=`<h1 lang="${locale[lang]}">${E(item.title[lang])}</h1>`;
    content+=`<p class="reading" lang="${locale[lang]}">${E(item.passage[lang])}</p>${audioButtons()}`;
    content+=`<h2 class="comprehension" lang="${locale[lang]}">${E(item.prompt[lang])}</h2>`;
    options=shuffle([item[lang],...shuffle(item.options.map(x=>x[lang]).filter(x=>!accepted(x,item[lang]))).slice(0,3)]);
  } else {
    content=`<h1>${kind==='read'?'Hva betyr setningen?':'Velg oversettelsen'}</h1>${kind==='word'?`<span class="eyebrow">Tema · ${E(item.cat)}</span>`:''}${prompt(kind==='read'?target:source,kind==='read'?lang:base)}`;
    options=distractors(item,kind,kind==='word'?lang:base);
  }
  view(`${banner}<section class="exercise">${content}${optionList()}
    <div id="feedback" aria-live="polite"></div>
    ${test?'<button id="skipTest" class="subtle" onclick="skipTest()">Hopp over</button>':!['alphabet','speak','dialogue'].includes(kind)?'<button class="subtle" id="hintButton" onclick="hint()">Vis hint</button>':''}
    </section><button class="exit" onclick="${solo?'showCatalog':'home'}()">${solo?'Tilbake':'Avslutt økten'}</button>`,false,'exercise');
}
function showListeningText() {
  if (locked || test) return;
  hintStep=Math.max(1,hintStep);
  $('listening-text').textContent=activeQuestion()[lang];
}
function chooseAnswer(i) {
  if (locked||!options[i]) return;
  selectedAnswer=i;
  document.querySelectorAll('.answer-option').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  $('checkChoice').disabled=false;
}
function checkChoice() { if (!locked&&selectedAnswer>=0) answer(options[selectedAnswer]); }

function stopRecognition() {
  if (recognition) {
    const current=recognition;
    recognition=null;
    current.onresult=null;
    current.onerror=null;
    current.onend=null;
    try { current.abort(); } catch {}
  }
}
function mic() {
  if (locked||recognition) return;
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  const status=$('mic-status');
  if (!Recognition) { status.textContent='Talegjenkjenning er utilgjengelig her. Du kan øve høyt uten mikrofon.'; return; }
  try {
    stopAudio();
    const r=new Recognition();
    recognition=r;
    r.lang=chosenDialect();
    r.maxAlternatives=3;
    r.interimResults=false;
    const item=activeQuestion();
    const position=pos;
    r.onresult=event=>{
      if (recognition!==r||item!==activeQuestion()||pos!==position||locked) return;
      const candidates=Array.from(event.results[0]).map(result=>result.transcript);
      if (candidates.length) {
        const transcript=candidates.find(t=>accepted(t,item[lang]))||candidates[0];
        answer(transcript);
      }
    };
    r.onerror=()=>{if (recognition===r&&status.isConnected) status.textContent='Mikrofonen fikk ikke gjenkjent tale. Prøv igjen, eller øv høyt uten mikrofon.';};
    r.onend=()=>{
      if (recognition===r) recognition=null;
      if ($('mic')) $('mic').disabled=locked;
      if (status.textContent==='Lytter …') status.textContent='Ingen tale registrert. Du kan prøve på nytt.';
    };
    r.start();
    $('mic').disabled=true;
    status.textContent='Lytter …';
  } catch { recognition=null;status.textContent='Mikrofonen kunne ikke starte. Du kan øve høyt uten mikrofon.'; }
}
function record(item, kind, ok, value) {
  const g=G();
  g.xp+=ok?10:value===null?3:2;
  g.counts[kind]=(g.counts[kind]||0)+1;
  if (value!==null) {
    skillResults[kind]=skillResults[kind]||[];
    skillResults[kind].push(ok&&hintStep===0?1:0);
  }
  if (kind==='alphabet') {
    if (ok&&!g.letters.includes(item)) g.letters.push(item);
  } else {
    const h=g.words[item.id]||{days:[],seen:0,spoken:0,correct:0,interval:0,due:0,stage:0};
    h.seen++;
    if (kind==='speak'&&value!==null) h.spoken++;
    const now=new Date();
    const date=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    if (ok) {
      h.correct++;
      if (hintStep===0&&!h.days.includes(date)) h.days.push(date);
    }
    if (value!==null) {
      if (!ok||hintStep>0) {
        h.stage=Math.max(0,h.stage-1);
        h.interval=0;
        h.due=now.getTime();
      } else if (h.lastDay!==date || h.due<=now.getTime()) {
        if (h.lastDay!==date||h.stage===0) h.stage=Math.min(intervals.length-1,h.stage+1);
        h.interval=intervals[h.stage];
        h.due=now.getTime()+h.interval*day;
        h.lastDay=date;
      }
    }
    g.words[item.id]=h;
  }
  save();
}
function answer(value) {
  if (locked||!activeQuestion()||(value!==null&&!String(value).trim())) return;
  locked=true;
  stopRecognition();
  const item=activeQuestion(), kind=activeMode;
  const expect=expectedAnswer(item,kind);
  const correct=value!==null&&accepted(value,expect);
  if (correct) score++;
  if (value!==null) attempted++;
  if (test) {
    testResults.push({lv:testLevel,ok:correct});
    testLevel=clamp(testLevel+(correct?1:-1),0,5);
  } else record(item,kind,correct,value);
  document.querySelectorAll('.answer-option,#checkChoice,#checkTyped,#typed,#hintButton,#skipTest,#mic').forEach(el=>{el.disabled=true;});
  document.querySelectorAll('.answer-option').forEach((button,i)=>{
    if (!test&&accepted(options[i],expect)) button.classList.add('correct');
    if (!test&&i===selectedAnswer&&!correct) button.classList.add('wrong');
  });
  let text='';
  if (!test) {
    if (value===null) text=kind==='dialogue'?'<p>Du har fullført en åpen dialog. Du kan lytte til eksempeldialogen og sammenligne ulike måter å svare på.</p>':'<p>Du har øvd høyt.</p>';
    else if (correct) text='<p><strong>Riktig!</strong></p>';
    else if (kind==='write'||kind==='speak') text=`<p>Automatisk vurdering fant ingen treff. Forslag til svar: <strong>${E(expect)}</strong></p>`;
    else text=`<p>Riktig svar: <strong>${E(expect)}</strong></p>`;
    if (kind==='grammar') text+=`<p lang="${locale[lang]}">${E(item.note[lang])}</p><p class="fineprint" lang="${locale[P().base]}">${E(item.note[P().base])}</p>`;
  }
  $('feedback').innerHTML=`<div class="feedback ${correct?'success':''}">${text}<button id="nextQuestion" class="primary" onclick="advance()">${pos+1===(test?10:q.length)?'Se resultat':'Neste oppgave'}</button></div>`;
  $('nextQuestion').focus();
}
function hint() {
  if (locked) return;
  const item=activeQuestion(), expect=expectedAnswer(item,activeMode);
  hintStep=Math.min(4,hintStep+1);
  G().hints++;
  save();
  const masked=Array.from(expect).map((c,i)=>i&&/\p{L}/u.test(c)?'·':c).join('');
  const text=[activeMode==='grammar'?item.note[P().base]:`${item.cat} · ${expect.trim().split(/\s+/).length} ord`,
    'Første bokstav: '+(expect.match(/\p{L}/u)?.[0]||''),masked,expect][hintStep-1];
  $('feedback').innerHTML=`<div class="feedback"><strong>${hintStep===4?'Fasit':'Hint '+hintStep}</strong><p>${E(text)}</p></div>`;
  $('hintButton').textContent=hintStep===3?'Vis fasit':hintStep===4?'Fasit vist':'Neste hint';
  $('hintButton').disabled=hintStep===4;
}
function advance() {
  if (!locked) return;
  pos++;
  if (test&&pos<10) return nextTest();
  if (!test&&pos<q.length) return question();
  if (test) {
    const passed=testResults.filter(result=>result.ok).map(x=>x.lv);
    const counts=passed.reduce((m,lv)=>(m[lv]=(m[lv]||0)+1,m),{});
    const repeated=Object.keys(counts).map(Number).filter(lv=>counts[lv]>=2);
    const suggested=passed.length?(repeated.length?Math.max(...repeated):Math.max(0,Math.max(...passed)-1)):0;
    if (testResults.length) setLevel(suggested);
    view(`<div class="page-intro"><span class="eyebrow">Nivåtest</span><h1>${testResults.length?`Veiledende nivå ${levels[suggested]}`:'Ingen oppgaver vurdert'}</h1>
      <p>${testResults.length?`${score} riktige av ${testResults.length} besvarte oppgaver. Testen gir et anslag på startnivå.`:'Du kan prøve igjen eller velge startnivå fra Profil.'}</p></div>
      <button class="primary" onclick="home()">Til kartet</button>`,true,'train');
    return;
  }
  const g=G();
  if (!solo) {
    g.sessions++;
    lastWalk={lang,n:g.sessions};
    g.seconds+=Math.max(0,Math.round((Date.now()-started)/1000));
    for (const [kind,grades] of Object.entries(skillResults)) {
      if (grades.length<2) continue;
      g.skill[kind]=[...(g.skill[kind]||[]),grades.reduce((sum,n)=>sum+n,0)/grades.length].slice(-8);
    }
  }
  save();
  const reward=pending().length;
  const description=attempted?`${score} riktige av ${attempted} vurderte oppgaver`:mode==='dialogue'?'Åpen dialogøving gjennomført':'Muntlig egenøving gjennomført';
  const runs=g.skill[mode]||[];
  const mayAdvance=P().adaptive&&progressNum(lang)<5&&progressNum(lang)===sessionLevel&&runs.length>=3&&runs.slice(-3).every(x=>x>=0.85);
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]}</span><h1>${solo?'Oppgaven er ferdig':'Økt fullført'}</h1></div>
    <section class="session-result">${art(reward?'chest':'compass')}<h2>${description}</h2><p>Totalt ${g.xp} XP</p>
    ${mayAdvance?`<button onclick="acceptLevel()">Prøv neste nivå, ${levels[progressNum(lang)+1]}</button>`:''}
    ${reward?'<button class="primary" onclick="rewardInfo()">Åpne opptjent skatt</button>':''}
    <button class="${reward?'':'primary'}" onclick="${solo?'showCatalog':'repeatMode'}()">${solo?'Til språkbanken':'Ny økt'}</button><button onclick="home()">Til kartet</button></section>`,true,'train');
}
function acceptLevel() {
  setLevel(progressNum(lang)+1);
  choose();
}

function init() {
  try {
    const loaded=JSON.parse(localStorage.getItem(storageKey)||'[]');
    profiles=(Array.isArray(loaded)?loaded:[]).map(cleanProfile).filter(Boolean);
    if (profiles.length) save();
  } catch { storedBlocked=true; }
  start();
  if ('serviceWorker' in navigator && ['https:','http:'].includes(location.protocol)) {
    const workers=navigator.serviceWorker;
    let controller=workers.controller;
    workers.addEventListener('controllerchange',()=>{
      const incoming=workers.controller;
      if (controller&&incoming!==controller) $('app-update').hidden=false;
      controller=incoming;
    });
    workers.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
  }
}
init();
