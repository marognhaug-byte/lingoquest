'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const given={name:'Tester',base:'no',targets:['en','fr','uk','ru'],world:'magic',
  levels:{en:0,fr:1,uk:0,ru:5}, interests:['Ridesport','Teknologi'],
  avatar:'🐼',progress:{en:{xp:315,sessions:3,words:{w0:{seen:4,correct:3,spoken:1,days:['2026-11-13','2026-11-14','2026-11-15'],interval:1,due:1}}}},
  rewards:{'en-3':3},gear:'👑'
};
function harness(seed) {
  const elements=new Map();
  const writes=new Map();
  const exports=[];
  const spoken=[];
  let requestedVoice=null;
  let transport=null;
  if (seed) writes.set('lq2',JSON.stringify(seed));
  const element=id=>{
    if (!elements.has(id)) elements.set(id,{id,innerHTML:'',textContent:'',value:'',disabled:false,isConnected:true,
      style:{}, browserActions:[], classList:{add(){},toggle(){}},setAttribute(){},focus(){},click(){this.browserActions.push('click');},
      remove(){},scrollIntoView(){}});
    return elements.get(id);
  };
  const document={getElementById:element,querySelector:()=>null,querySelectorAll:()=>[],
    createElement:()=>({...element('_link'),click(){exports.push(this.download)}}),
    body:{dataset:{},classList:{toggle(){}},append(){}}};
  const voiceList=[
    {voiceURI:'uk-enhanced',name:'English Enhanced',lang:'en-GB',localService:true},
    {voiceURI:'us-premium',name:'English Premium',lang:'en-US',localService:true},
    {voiceURI:'us-basic',name:'English Basic',lang:'en-US',localService:true},
    {voiceURI:'fr-ca',name:'Français Canada',lang:'fr-CA',localService:true},
  ];
  const synthetic={
    speaking:false,pending:false,getVoices:()=>voiceList,
    addEventListener(){},cancel(){},speak(u){requestedVoice=u.voice;spoken.push(u);}
  };
  class MockUtterance {constructor(text){this.text=text;}}
  class MockRecognition {constructor(){transport=this;}start(){}abort(){this.aborted=true;}}
  const globals={
    document,localStorage:{getItem:k=>writes.get(k),setItem:(k,v)=>writes.set(k,v)},
    navigator:{},location:{protocol:'file:'},alert(){},confirm:()=>true,
    matchMedia:()=>({matches:false}),setTimeout(){},clearTimeout(){},Blob,
    URL:{createObjectURL:blob=>{exports.push(blob);return 'blob:mock';},revokeObjectURL(){}},
    SpeechSynthesisUtterance:MockUtterance,SpeechRecognition:MockRecognition,
    speechSynthesis:synthetic,scrollTo(){},console
  };
  globals.window=globals;
  const context=vm.createContext(globals);
  for (const file of ['sprakbank.js','curriculum.js','legacy.js','app.js','extras.js','professional.js','dialogue.js','training.js']) {
    vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
  }
  const run=cmd=>vm.runInContext(cmd,context);
  return {run, element, writes, exports, spoken, voice:()=>requestedVoice, mic:()=>transport};
}

const h=harness([given]);
const run=h.run;
let total=0;
const checks=[];
async function check(name, test) {
  await test();
  total++;
  checks.push(name);
  console.log('PASS',name);
}
const state=(expr)=>JSON.parse(run('JSON.stringify('+expr+')'));
const solveQuestion = (correct=true) => run(`{
  const expected=expectedAnswer(activeQuestion(),activeMode);
  if (activeMode==='dialogue') { rolePractice(); continueDialogue(); continueDialogue(); }
  else if (options.length) { chooseAnswer(options.indexOf(${correct?'expected':'options.find(v=>v!==expected)'})); checkChoice(); }
  else answer(${correct?'expected':'"?? wrong ??"'});
  advance();
}`);
function complete(activity, result=true) {
  run(`begin('${activity}')`);
  for (let i=0, count=run('q.length'); i<count; i++) {
    if (h.element('app').innerHTML.includes('Jeg er klar til å øve')) run('question()');
    solveQuestion(result);
  }
}

(async()=>{
await check('Pakken starter med profilvelger',()=>assert.match(h.element('app').innerHTML,/Tester/));
await check('V7-profil, XP, ordhistorikk og utstyr migreres',()=>{
  run('openP(0)');
  assert.equal(run('G().xp'),315);
  assert.equal(run('G().words.w0.spoken'),1);
  assert.equal(run('P().gear'),'👑');
  assert.equal(run('owned()[0]'),3);
});
await check('Alle poster har unike ID-er, fem språk og nivå A1–C2',()=>{
  const data=state('Object.fromEntries(Object.entries(pools))');
  const ids=new Set();
  const langs=['no','en','fr','uk','ru'];
  for (const entries of Object.values(data)){
    assert.deepEqual([...new Set(entries.map(x=>x.lv))].sort(),[0,1,2,3,4,5]);
    for (const item of entries) {
      assert(!ids.has(item.id),item.id);
      ids.add(item.id);
      for (const k of langs) {
        assert.equal(typeof item[k],'string',item.id+' '+k);
        assert(item[k].trim()&&!/[\[\]@]/.test(item[k]),item.id+' '+k);
        if (item.passage) assert(item.passage[k]?.trim());
        if (item.turns) assert(item.prompt[k]?.trim());
        if (item.turns) assert(item.turns.filter(Boolean).length>=3&&item.turns.filter(Boolean).every(t=>t[k]?.trim()));
        if (typeof item.prompt==='object') assert(item.prompt[k]?.trim());
        if (item.concept) {
          assert(item.prompt[k].includes('_____'));
          assert.equal(item.prompt[k].replace('_____',item[k]),item.note[k]);
        }
        if (item.options) assert(new Set(item.options.map(x=>x[k])).size>=3&&item.options.every(x=>x[k]!==item[k]),item.id+' '+k);
      }
    }
  }
  const unique=(arr,key,get=(item,k)=>item[k])=>new Set(arr.map(item=>get(item,key).normalize('NFC').trim().toLowerCase())).size;
  const table={};
  for (const k of langs) {
    table[k]={
      words:unique(data.word,k),sentences:unique(data.sentence,k),grammar:unique(data.grammar,k,(x,key)=>x.prompt[key]),
      texts:unique(data.passage,k,(x,key)=>x.passage[key]),dialogs:unique(data.dialogue,k,(x,key)=>x.turns.filter(Boolean).map(t=>t[key]).join('\n'))
    };
    const x=table[k];
    assert(x.words>=3000&&x.sentences>=1000&&x.grammar>=500&&x.texts>=100&&x.dialogs>=100,JSON.stringify(x));
  }
  console.log('CONTENT',JSON.stringify(table));
});
await check('Kartet har 20 individuelle bildefiler og 2 400 stopp',()=>{
  const list=state("['magic','real'].flatMap(world=>Array.from({length:10},(_,i)=>scenePath(world,i)))");
  assert.equal(new Set(list.map(n=>fs.readFileSync(path.join(root,n)).toString('base64'))).size,20);
  assert.equal(run('(MAX_PAGE+1)*STOPS'),2400);
  run('atlas("real")');assert.equal((h.element('app').innerHTML.match(/class="landscape"/g)||[]).length,10);
  run('visitAtlas("real",199)');
  assert.match(h.element('app').innerHTML,/2389–2400/);
  run('home()');
  assert.match(h.element('app').innerHTML,/Norske fjorder/);
});
await check('Alle avatarer, premier og kister har bildefiler',()=>{
  const names=state('[...avatars,...prizes.map(p=>p[0]),"chest"].map(spritePath)');
  assert(names.every(name=>fs.statSync(path.join(root,name)).size>0));
});
await check('Opprettelse av profil med to selvstendige språkspor',()=>{
  run('setup()');h.element('name').value='Eventyrer 2';h.element('base').value='no';run('step2()');
  run('pick($("enPick"),"en");pick($("frPick"),"fr");step3()');
  h.element('lven').value='0';h.element('lvfr').value='2';
  run('step4()');h.element('world').value='magic';run('interest($("cat"),"Hunder");create()');
  assert.equal(run('P().name'),'Eventyrer 2');
  assert.equal(run('G().sessions'),0);
  run('switchLanguage("fr")');
  assert.equal(run('progressNum(lang)'),2);
  run('switchLanguage("en")');
});
await check('Opplæring før første ord og bekreftelse av flervalg',()=>{
  run('begin("word")');assert.match(h.element('app').innerHTML,/Jeg er klar til å øve/);
  run('question();chooseAnswer(0)');
  assert.equal(run('selectedAnswer'),0);
  assert.equal(run('G().xp'),0);
  run('checkChoice()');
  assert(run('locked'));
  assert(run('G().xp')>0);
});
await check('Repetisjon gjør feilbesvarte ord tilgjengelige',()=>{
  run('begin("word"); if (!options.length) question();');
  const id=run('activeQuestion().id');
  solveQuestion(false);
  assert(state('reviewItems().map(x=>x.id)').includes(id));
  run('begin("review")');
  assert(state('q.map(x=>x.item.id)').includes(id));
});
await check('Riktige svar får repetisjonsdato og teller én øvedag',()=>{
  run('begin("write");');
  const id=run('activeQuestion().id');
  solveQuestion();
  const history=state(`G().words['${id}']`);
  assert(history.due>Date.now());
  assert.equal(history.days.length,1);
  assert.equal(history.interval,1);
});
await check('Svare igjen på samme spørsmål gir ingen doble poeng',()=>{
  run('begin("write"); answer(expectedAnswer(activeQuestion(),activeMode));');
  const xp=run('G().xp');
  run('answer(expectedAnswer(activeQuestion(),activeMode));');
  assert.equal(run('G().xp'),xp);
});
await check('Skrivevarianter, synonymer og tegnsetting',()=>{
  assert(run(`accepted("maybe","perhaps")`));
  assert(run(`accepted("I’ve got a dog","I have a dog.")`));
  assert(run(`accepted("colour","color")`));
  assert(!run(`accepted("horse","dog")`));
});
for (const mode of ['word','listen','speak','read','write','mixed','grammar','passage','dialogue','review']) {
  await check('Gjennomfører økt: '+mode,()=>{
    const n=run('G().sessions');
    complete(mode);
    assert.equal(run('G().sessions'),n+1);
    assert.match(h.element('app').innerHTML,/Økt fullført/);
  });
}
await check('Dialog viser replikk for rolle, skjuler og viser fasit',()=>{
  run('begin("dialogue");rolePractice();');assert.match(h.element('role-panel').innerHTML,/Din tur/);
  run('rolePractice(true);');assert.match(h.element('role-panel').innerHTML,/Skjul forslag/);
});
await check('Ukrainsk og russisk alfabet kan fullføres separat',()=>{
  run('openP(0);switchLanguage("uk")');
  complete('alphabet');
  assert.equal(run('G().letters.length'),3);
  run('switchLanguage("ru")');assert.equal(run('G().letters.length'),0);
  complete('alphabet');
  assert.equal(run('G().letters.length'),3);
  run('switchLanguage("en")');
});
await check('Nivåtest vurderer svar, men gir ingen XP for testen',()=>{
  const xp=run('G().xp');
  run('placement();skipTest()');
  for(let i=1;i<10;i++) solveQuestion();
  assert.equal(run('G().xp'),xp);
  assert.equal(run('testResults.length'),9);
  assert.match(h.element('app').innerHTML,/Veiledende nivå/);
});
await check('Adaptiv vanskelighet responderer på tre tidligere økter',()=>{
  run('setLevel(4);G().skill.grammar=[0,.25,.375];');
  assert.equal(run('choiceLevel("grammar")'),3);
  assert.equal(run('choiceLevel("passage")'),4);
  run('P().adaptive=false');assert.equal(run('choiceLevel("grammar")'),4);run('P().adaptive=true');
});
await check('Kiste opptjenes, premie beholdes og fremgår i troférom',()=>{
  run('openP(1); G().sessions=6; rewardInfo();');
  const before=run('owned().length');
  assert.match(h.element('app').innerHTML,/Åpne kisten/);
  run('claimReward();trophies()');
  assert.equal(run('owned().length'),before+1);
  assert.match(h.element('app').innerHTML,/Troférom/);
});
await check('Garderobe oppdaterer avataren og lagrer valget',()=>{
  run('wardrobe();selectCharacter(1)');
  assert.equal(run('P().avatar'),'🐱');
  assert.match(h.writes.get('lq2'),/🐱/);
});
await check('Stemmevalg, uttalevariant og tempo sendes til talesyntesen',()=>{
  run('settings();setDialect("en-US");setRate(1.1);testSound();');
  assert.equal(h.voice().voiceURI,'us-premium');
  assert.equal(h.spoken.at(-1).rate,1.1);
  run('setVoice("us-basic");testSound()');
  assert.equal(h.voice().voiceURI,'us-basic');
});
await check('Stemme tas imot fra mikrofon og kanselleres ved navigasjon',()=>{
  run('begin("speak");if (!($("app").innerHTML.includes("Bruk mikrofon"))) question();mic()');
  const answer=run('activeQuestion()[lang]');
  const recog=h.mic();
  assert(recog);
  recog.onresult({results:[[{transcript:answer}]]});
  assert(run('locked'));
  assert(recog.aborted);
  run('begin("speak");if (!($("app").innerHTML.includes("Bruk mikrofon"))) question();mic();home();');
  assert(h.mic().aborted);
});
await check('Egenøving uten mikrofon gir fremgang og separat resultat',()=>{
  run('begin("speak")');
  for(let i=0,n=run('q.length');i<n;i++){
    if(h.element('app').innerHTML.includes('Jeg er klar til å øve'))run('question()');
    run('answer(null);advance()');
  }
  assert.match(h.element('app').innerHTML,/Muntlig egenøving gjennomført/);
});
await check('Ordbok og filtrering på språk og nivå',()=>{
  run('dictionary()');assert.match(h.element('app').innerHTML,/Min ordbok/);
  run('openCatalog();filterCatalog("category","passage");filterCatalog("level","5");');
  assert.match(h.element('catalogResults').innerHTML,/21 treff/);
  run('filterCatalog("term","impossible-fake-query")');
  assert.match(h.element('catalogResults').innerHTML,/0 treff/);
});
await check('Eksport og import gjennomfører komplett rundtur med kollisjon',async()=>{
  run('showBackup();exportBackup()');
  const file=h.exports.find(x=>x instanceof Blob);
  const before=run('profiles.length');
  const contents=JSON.parse(await file.text());
  assert.equal(contents.version,2);
  const backup=h.element('backup');
  backup.files=[file];
  await h.run('importBackup($("backup"))');
  assert.equal(run('profiles.length'),before*2);
  assert(run('profiles[2].name.includes("importert")'));
  assert.equal(run('profiles[2].progress.en.xp'),contents.profiles[0].progress.en.xp);
  assert.equal(run('profiles[2].gear'),contents.profiles[0].gear);
});
await check('Avviser ugyldig sikkerhetskopi uten å endre profiler',async()=>{
  const before=run('profiles.length');
  const backup=h.element('backup');
  backup.files=[new Blob(['{invalid'])];
  await h.run('importBackup($("backup"))');
  assert.equal(run('profiles.length'),before);
  assert.match(h.element('backup-message').textContent,/JSON/);
});
await check('Profil kan bytte navn, slettes og lastes etter ny oppstart',()=>{
  const before=run('profiles.length');
  run('openP(0);settings();');
  h.element('rename').value='Ny navnetest';
  run('renameProfile()');assert.equal(run('P().name'),'Ny navnetest');
  run('deleteProfile()');
  assert.equal(run('profiles.length'),before-1);
  const reload=harness(JSON.parse(h.writes.get('lq2')));
  assert.equal(reload.run('profiles.length'),before-1);
});
await check('Installasjonsmanifest og frakoblet ressursliste peker på pakkede filer',()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  assert.equal(manifest.display,'standalone');
  assert(fs.existsSync(path.join(root,manifest.start_url)));
  const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
  const assets=JSON.parse(sw.match(/const ASSETS = ([\s\S]*?);/)[1]);
  for(const asset of assets) assert(fs.existsSync(path.join(root,asset.split('?')[0])),asset);
  assert.equal(assets.filter(x=>/magic|real/.test(x)).length,20);
  assert(manifest.icons.every(icon=>assets.includes('./'+icon.src)));
});

await check('Kartmål bytter bildefil ved CEFR-opprykk og hvert tredje stopp',()=>{
  run('openP(0);P().world="magic";G().sessions=0;setLevel(0);home()');
  assert.match(h.element('app').innerHTML,/class="map-landscape" src="grafikk\/magic.jpg"/);
  run('setLevel(1);home()');
  assert.match(h.element('app').innerHTML,/class="map-landscape" src="grafikk\/magic-1.webp"/);
  run('G().sessions=3;home()');
  assert.match(h.element('app').innerHTML,/class="map-landscape" src="grafikk\/magic-2.webp"/);
});
await check('Atlas fører til samme bilde som kortet viser etter opprykk',()=>{
  run('atlas("real")');
  const match=h.element('app').innerHTML.match(/visitAtlas\('real',(\d+)\)" style="--scene:url\('grafikk\/real-7.webp'\)"/);
  assert(match);
  run(`visitAtlas('real',${match[1]})`);
  assert.match(h.element('app').innerHTML,/Atlasfjellene/);
  assert.match(h.element('app').innerHTML,/class="map-landscape" src="grafikk\/real-7.webp"/);
});
await check('XP-kjøp reduserer saldo, bevarer opptjent XP og kjøpes bare én gang',()=>{
  run('G().xp=300;buyPrize(chestPrizeCount);');
  assert.equal(run('xpWallet()'),160);
  assert.equal(run('G().xp'),300);
  run('buyPrize(chestPrizeCount);');
  assert.equal(run('xpWallet()'),160);
  run('switchLanguage("fr");G().xp=300;buyPrize(chestPrizeCount);');
  assert.equal(run('xpWallet()'),300);
  assert(run('owned().includes(chestPrizeCount)'));
  run('switchLanguage("en");');
});
await check('For lite XP hindrer kjøp og butikken beholder saldoen',()=>{
  run('G().xp=141;buyPrize(chestPrizeCount+1)');
  assert.equal(run('xpWallet()'),1);
  assert(!run('owned().includes(chestPrizeCount+1)'));
});
await check('Bonus kan kjøpes tidlig og åpnes kostnadsfritt ved stoppet',()=>{
  run('G().xp=350;G().sessions=0;startBonus("pair")');
  assert.equal(run('xpWallet()'),175);
  assert(run('G().bonus.pair.early'));
  run('startBonus("pair")');
  assert.equal(run('xpWallet()'),175);
  run('G().sessions=5;startBonus("order")');
  assert(!run('G().bonus.order'));
  assert.equal(run('xpWallet()'),175);
});
await check('Ordjakten gir XP første gang og kan spilles igjen',()=>{
  run('startBonus("pair");pickBonusWord(0);dropBonusWord(1);');
  assert.equal(run('bonus.done.size'),0);
  run('for(let i=0;i<bonus.words.length;i++){pickBonusWord(i);dropBonusWord(i);}');
  assert.equal(run('G().xp'),374);
  run('startBonus("pair");for(let i=0;i<bonus.words.length;i++){pickBonusWord(i);dropBonusWord(i);}');
  assert.equal(run('G().xp'),374);
});
await check('Setningssmeden og Minnekammeret gjennomføres',()=>{
  run('G().sessions=8;startBonus("order");while(!bonus.ended){for(let i=0;i<bonus.tokens.length;i++)moveToken(i,true);checkScramble();}');
  assert(run('G().bonus.order.complete'));
  run('startBonus("memory");for(let n=0;n<5;n++){bonus.cards.forEach((card,i)=>{if(card.pair===n)flipBonus(i);});}');
  assert(run('G().bonus.memory.complete'));
  assert.equal(run('G().xp'),454);
});
await check('Dialogen tar egen tekst og gir ulike svarveier uten fasitsjekk',()=>{
  run('q=[{item:Curriculum.dialogues[0],kind:"dialogue"}]; pos=0;question();rolePractice();');
  run('pickRoleIntent(1);roleDraft="A completely different appropriate response.";continueDialogue();');
  assert.match(h.element('role-panel').innerHTML,/You can see what we have here/);
  assert(!h.element('role-panel').innerHTML.includes('completely different'));
  const xp=run('G().xp');
  run('roleDraft="Please tell me what else is on offer.";continueDialogue();');
  assert(run('locked'));
  assert.equal(run('G().xp'),xp+3);
  assert.match(h.element('feedback').innerHTML,/åpen dialog/);
});
await check('Fagengelsk har 295 termkort med egen kollokasjon, fordelt på åtte felt og tre nivåer',()=>{
  const data=state('ProfessionalEnglish');
  assert.equal(data.entries.length,295);
  assert.equal(new Set(data.entries.map(x=>x.en)).size,295);
  assert.equal(new Set(data.entries.map(x=>x.usage)).size,295);
  assert.equal(data.topics.length,8);
  assert.deepEqual([...new Set(data.entries.map(x=>x.lv))],[3,4,5]);
  assert.equal(run('professionalCases.length'),24);
  assert(data.entries.every(x=>x.definition&&x.no&&x.usage));
});
await check('Fagengelsk kan søkes, øves og repeteres med egen progresjon',()=>{
  run('professionalHub();filterProfessional("query","diagnostic momentum");');
  assert.equal(run('filteredProfessional().length'),1);
  run('beginProfessional();proSession.intro=true;professionalQuestion();answerProfessional(proSession.choices.findIndex(x=>x===proSession.entries[0]));');
  assert.equal(run('Object.values(G().professional)[0].correct'),1);
  run('nextProfessional();openProfessionalCase(23)');
  assert.match(h.element('app').innerHTML,/Separate score gain/);
});
await check('Sikkerhetskopi beholder XP-kjøp, bonusresultat, fagmodul og utstyr',async()=>{
  run('P().avatar="snow-cat";save();showBackup();exportBackup();');
  const file=h.exports.filter(x=>x instanceof Blob).pop();
  const clean=JSON.parse(await file.text());
  h.element('backup').files=[file];
  await h.run('importBackup($("backup"))');
  const index=run('profiles.length')-clean.profiles.length;
  const item=state(`profiles[${index}]`);
  assert.equal(item.avatar,'snow-cat');
  assert.equal(item.progress.en.shop.length,1);
  assert(item.progress.en.bonus.memory.complete);
  assert.equal(Object.values(item.progress.en.professional)[0].correct,1);
});

console.log('TOTAL',total);
})().catch(err=>{console.error(err);process.exitCode=1;});
