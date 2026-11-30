'use strict';

const RELEASE = '8.1.0';
const shopGoods=[
  ['snow-cat','Snøleopard','Episk','avatar',140],
  ['copper-bird','Kobberfugl','Sjelden','pet',105],
  ['astrolabe','Stjerneastrolabium','Sjelden','item',70],
  ['circlet','Iskrone','Episk','gear',125],
  ['lantern','Skogslykt','Sjelden','item',55],
  ['star-cloak','Stjernekappe','Episk','gear',150]
];
const chestPrizeCount=prizes.length;
prizes.push(...shopGoods);
const bonusGames=[
  {id:'pair', name:'Ordjakten', at:3, cost:35, xp:24, instructions:'Dra et ord til oversettelsen. Du kan også trykke på ordet og deretter oversettelsen.'},
  {id:'order', name:'Setningssmeden', at:6, cost:65, xp:35, instructions:'Bygg setningen i riktig rekkefølge ved å trykke på ordbrikkene.'},
  {id:'memory', name:'Minnekammeret', at:9, cost:95, xp:45, instructions:'Snu to kort. Finn parene som betyr det samme på de to språkene.'}
];
function cleanExtras(g, clean) {
  clean.shop=[...new Set((Array.isArray(g.shop)?g.shop:[]).filter(i=>Number.isInteger(i)&&i>=chestPrizeCount&&i<prizes.length))];
  clean.bonus={};
  for(const game of bonusGames) {
    const claim=g.bonus?.[game.id];
    if (claim && typeof claim==='object') clean.bonus[game.id]={early:claim.early===true,complete:claim.complete===true};
  }
}
function shopOwned(profile=P()) {
  return [...new Set(profile.targets.flatMap(key=>profile.progress[key].shop))];
}
function xpWallet(g=G()) {
  const purchases=g.shop.reduce((sum,i)=>sum+prizes[i][4],0);
  const entries=bonusGames.reduce((sum,game)=>sum+(g.bonus[game.id]?.early?game.cost:0),0);
  return Math.max(0,g.xp-purchases-entries);
}
function xpShop() {
  const balance=xpWallet(), ownedGoods=shopOwned();
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]} · ${balance} XP til bruk</span><h1>Belønningsbod</h1>
    <p>Bruk XP fra dette språksporet på valgfrie premier til garderoben og troférommet.</p></div>
    <div class="shop-grid">${shopGoods.map(([sprite,name,rarity,type,cost],i)=>{
      const index=chestPrizeCount+i, have=ownedGoods.includes(index), afford=balance>=cost;
      return `<section class="shop-item">${art(sprite)}<h2>${name}</h2><p>${rarity} · ${{gear:'Tilbehør',avatar:'Avatar',pet:'Følgesvenn',item:'Samleobjekt'}[type]}</p>
      <button data-buy="${index}" class="${afford&&!have?'primary':''}" ${have||!afford?'disabled':''} onclick="buyPrize(${index})">${have?'I samlingen':cost+' XP'}</button></section>`;
    }).join('')}</div>
    <section><p>Opptjent totalt <strong>${G().xp} XP</strong> · Tilgjengelig <strong>${balance} XP</strong></p>
    <div class="actions"><button onclick="wardrobe()">Garderobe</button><button onclick="bonusHub()">Bonusspill</button></div></section>`,true,'rewards');
}
function buyPrize(index) {
  const cost=prizes[index]?.[4];
  const g=G();
  if (!cost || shopOwned().includes(index) || xpWallet()<cost) return;
  if (!confirm(`Låse opp ${prizes[index][1]} for ${cost} XP fra ${L[lang]}?`)) return;
  g.shop.push(index);
  if (!save()) { g.shop.pop(); return; }
  xpShop();
  announce(`${prizes[index][1]} er lagt i samlingen.`);
}

let bonus=null;
let bonusTimer=0;
let drag=null;
function bonusHub() {
  clearTimeout(bonusTimer);
  cancelBonusDrag();
  bonus=null;
  view(`<div class="page-intro"><span class="eyebrow">${L[lang]} · ${xpWallet()} XP til bruk</span><h1>Bonusspill</h1>
    <p>Spill gratis når du når bonusstoppet, eller bruk XP for å åpne spillet tidligere. Første seier gir XP.</p></div>
    <div class="settings-grid">${bonusGames.map(game=>{
      const g=G(), done=g.bonus[game.id]?.complete;
      const open=g.sessions>=game.at-1||g.bonus[game.id];
      return `<section><span class="eyebrow">Stopp ${game.at} · ${done?'Fullført':game.xp+' XP ved første seier'}</span>
        <h2>${game.name}</h2><p>${game.instructions}</p>
        <button class="${open?'primary':''}" onclick="startBonus('${game.id}')" ${!open&&xpWallet()<game.cost?'disabled':''}>${done?'Spill igjen':open?'Spill':`Åpne tidlig · ${game.cost} XP`}</button></section>`;
    }).join('')}</div><button onclick="home()">Til kartet</button>`,true,'bonus');
}
function bonusPairs(count) {
  const base=P().base;
  const lv=progressNum(lang);
  const bank=pools.word.filter(w=>w.lv<=lv && w[lang].length<22 && w[base].length<24);
  const group=shuffle(bank.filter(matchesInterest));
  const chosen=[];
  for (const word of [...group,...shuffle(bank)]) {
    if (chosen.some(x=>norm(x[lang])===norm(word[lang])||norm(x[base])===norm(word[base]))) continue;
    chosen.push(word);
    if (chosen.length===count) break;
  }
  return chosen;
}
function startBonus(id) {
  const game=bonusGames.find(item=>item.id===id);
  if (!game) return;
  const g=G();
  if (!g.bonus[id]&&g.sessions<game.at-1) {
    if (xpWallet()<game.cost || !confirm(`Åpne ${game.name} tidlig for ${game.cost} XP?`)) return;
    g.bonus[id]={early:true,complete:false};
    if (!save()) { delete g.bonus[id]; return; }
  }
  clearTimeout(bonusTimer);
  bonus={game,language:lang,profile:P().id, selected:null,message:'',ended:false};
  if (id==='pair') {
    bonus.words=bonusPairs(4);
    bonus.order=shuffle(bonus.words.map((_,i)=>i));
    bonus.done=new Set();
  } else if (id==='order') {
    bonus.sentences=shuffle(pools.sentence.filter(item=>{
      const parts=item[lang].replace(/[.!?…:;]+$/,'').split(/\s+/);
      return item.lv<=progressNum(lang)&&parts.length>=4&&parts.length<=14;
    })).slice(0,3);
    bonus.round=0;
    nextScramble();
  } else {
    bonus.cards=shuffle(bonusPairs(5).flatMap(({[lang]:target,[P().base]:base},pair)=>[{pair,text:target,language:lang},{pair,text:base,language:P().base}]));
    bonus.open=[];
    bonus.done=new Set();
  }
  renderBonus();
}
function nextScramble() {
  const item=bonus.sentences[bonus.round];
  let text=item[lang].trim().replace(/\s+([!?])$/,'$1').replace(/[.!?…:;]+$/,'');
  bonus.tokens=text.split(/\s+/);
  bonus.order=shuffle(bonus.tokens.map((_,i)=>i));
  bonus.chosen=[];
}
function renderBonus() {
  const {game}=bonus;
  let content='';
  if (game.id==='pair') {
    content=`<div class="pair-grid" aria-label="Ord og oversettelser">
      <div><h3>${L[lang]}</h3>${bonus.words.map((word,i)=>`<button class="drag-word" data-drag="${i}" aria-pressed="${bonus.selected===i}" ${bonus.done.has(i)?'disabled':''} onclick="pickBonusWord(${i})">${E(word[lang])}</button>`).join('')}</div>
      <div><h3>${L[P().base]}</h3>${bonus.order.map(i=>`<button data-drop="${i}" ${bonus.done.has(i)?'disabled':''} onclick="dropBonusWord(${i})">${bonus.done.has(i)?'✓ ':''}${E(bonus.words[i][P().base])}</button>`).join('')}</div></div>`;
  } else if (game.id==='order') {
    const active=bonus.sentences[bonus.round];
    content=`<p class="question-text">${E(active[P().base])}</p><p>Setning ${bonus.round+1} av ${bonus.sentences.length}</p>
      <div class="word-line" aria-label="Setningen din">${bonus.chosen.map(i=>`<button onclick="moveToken(${i},false)">${E(bonus.tokens[i])}</button>`).join('')}</div>
      <div class="word-line" aria-label="Ledige ord">${bonus.order.map(i=>bonus.chosen.includes(i)?'':`<button onclick="moveToken(${i},true)">${E(bonus.tokens[i])}</button>`).join('')}</div>
      <button id="bonus-check" class="primary" ${bonus.chosen.length!==bonus.tokens.length?'disabled':''} onclick="checkScramble()">Sjekk setningen</button>`;
  } else {
    content=`<div class="memory-grid">${bonus.cards.map((card,i)=>{
      const solved=bonus.done.has(card.pair), showing=solved||bonus.open.includes(i);
      return `<button class="${showing?'chosen':''}" data-card="${i}" aria-label="${showing?E(card.text):'Kort '+(i+1)}" ${solved||bonus.open.length===2?'disabled':''} onclick="flipBonus(${i})">${showing?`<small>${L[card.language]}</small>${E(card.text)}`:'✦'}</button>`;
    }).join('')}</div>`;
  }
  const focused=document.activeElement;
  const selector=focused?.dataset?.drag!==undefined?`[data-drag="${focused.dataset.drag}"]`:focused?.dataset?.drop!==undefined?`[data-drop="${focused.dataset.drop}"]`:focused?.dataset?.card!==undefined?`[data-card="${focused.dataset.card}"]`:'';
  if ($('bonus-content')&&pageName==='bonus-play') {
    $('bonus-content').innerHTML=content;
    $('bonus-status').textContent=bonus.message;
    if (selector) document.querySelector(selector)?.focus();
  } else {
    view(`<div class="page-intro"><span class="eyebrow">Bonus · ${L[lang]}</span><h1>${game.name}</h1></div>
      <section><p>${game.instructions}</p><div id="bonus-content">${content}</div><p id="bonus-status" class="inline-status" role="status">${bonus.message}</p></section>
      <button onclick="bonusHub()">Til bonusspillene</button>`,false,'bonus-play');
  }
  document.querySelectorAll('[data-drag]').forEach(el=>el.addEventListener('pointerdown',beginBonusDrag));
}
function pickBonusWord(i) {
  if (!bonus||bonus.done.has(i)) return;
  bonus.selected=i;
  bonus.message='Velg oversettelsen.';
  renderBonus();
}
function dropBonusWord(i) {
  if (!bonus||bonus.done.has(i)||bonus.selected===null) return;
  if (i===bonus.selected) { bonus.done.add(i); bonus.selected=null; bonus.message='Riktig par!'; }
  else bonus.message='Prøv en annen oversettelse.';
  if (bonus.done.size===bonus.words.length) return finishBonus();
  renderBonus();
}
function beginBonusDrag(event) {
  if (!event.isPrimary||event.button!==0||!bonus) return;
  cancelBonusDrag();
  const origin=event.currentTarget;
  drag={x:event.clientX,y:event.clientY,id:event.pointerId,word:Number(origin.dataset.drag),origin,ghost:null};
  origin.setPointerCapture?.(event.pointerId);
  origin.addEventListener('pointermove',moveBonusDrag);
  origin.addEventListener('pointerup',endBonusDrag);
  origin.addEventListener('pointercancel',cancelBonusDrag);
}
function moveBonusDrag(event) {
  if (!drag||drag.id!==event.pointerId) return;
  if (!drag.ghost&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<7) return;
  if (!drag.ghost) {
    drag.ghost=document.createElement('div');
    drag.ghost.className='drag-ghost';
    drag.ghost.textContent=drag.origin.textContent;
    document.body.append(drag.ghost);
  }
  drag.ghost.style.left=event.clientX+'px';
  drag.ghost.style.top=event.clientY+'px';
}
function endBonusDrag(event) {
  if (!drag||drag.id!==event.pointerId) return;
  const moved=Boolean(drag.ghost);
  const word=drag.word;
  const target=moved?document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-drop]:not(:disabled)'):null;
  cancelBonusDrag();
  if (!moved||!bonus) return;
  bonus.selected=word;
  if (target) dropBonusWord(Number(target.dataset.drop));
  else renderBonus();
}
function cancelBonusDrag() {
  if (!drag) return;
  const {origin,ghost}=drag;
  origin.removeEventListener('pointermove',moveBonusDrag);
  origin.removeEventListener('pointerup',endBonusDrag);
  origin.removeEventListener('pointercancel',cancelBonusDrag);
  ghost?.remove();
  drag=null;
}
function moveToken(i,add) {
  if (!bonus||bonus.game.id!=='order') return;
  if (add&&!bonus.chosen.includes(i)) bonus.chosen.push(i);
  if (!add) bonus.chosen=bonus.chosen.filter(value=>value!==i);
  bonus.message='';
  renderBonus();
  $('bonus-check')?.focus();
}
function checkScramble() {
  if (!bonus||bonus.game.id!=='order'||bonus.chosen.length!==bonus.tokens.length) return;
  const text=bonus.chosen.map(i=>bonus.tokens[i]).join(' ');
  if (norm(text)!==norm(bonus.tokens.join(' '))) {
    bonus.message='Prøv å flytte på ordene. En brikke kan tas ut ved å trykke på den.';
    return renderBonus();
  }
  bonus.round++;
  if (bonus.round===bonus.sentences.length) return finishBonus();
  nextScramble();
  bonus.message='Riktig! Prøv neste setning.';
  renderBonus();
}
function flipBonus(i) {
  if (!bonus||bonus.game.id!=='memory'||bonus.open.includes(i)||bonus.open.length>=2||bonus.done.has(bonus.cards[i].pair)) return;
  const round=bonus;
  round.open.push(i);
  round.message='';
  if (round.open.length===2) {
    const [a,b]=round.open.map(index=>round.cards[index]);
    if (a.pair===b.pair) {
      round.done.add(a.pair);
      round.open=[];
      round.message='Du fant et par!';
      if (round.done.size===round.cards.length/2) return finishBonus();
    } else {
      round.message='Ulike ord. Husk hvor de ligger.';
      bonusTimer=setTimeout(()=>{
        if(bonus!==round||pageName!=='bonus-play') return;
        round.open=[];
        renderBonus();
      },950);
    }
  }
  renderBonus();
}
function finishBonus() {
  if (!bonus||bonus.ended||bonus.language!==lang||bonus.profile!==P().id) return;
  const {game}=bonus, g=G();
  bonus.ended=true;
  const previous=g.bonus[game.id];
  const earned=previous?.complete?0:game.xp;
  if (earned) {
    g.bonus[game.id]={early:previous?.early===true,complete:true};
    g.xp+=earned;
    if (!save()) {
      g.xp-=earned;
      if (previous) g.bonus[game.id]=previous; else delete g.bonus[game.id];
      bonus.ended=false;
      view(`<section><h1>Bonusspillet er fullført</h1><p>Fremgangen kunne ikke lagres.</p><button onclick="finishBonus()">Prøv å lagre igjen</button><button onclick="bonusHub()">Til bonusspillene</button></section>`,false,'bonus-save');
      return;
    }
  }
  view(`<div class="page-intro"><span class="eyebrow">Bonus</span><h1>${game.name} fullført</h1></div>
    <section class="session-result">${art('compass')}<p>${earned?`Du fikk ${earned} XP. Du har ${xpWallet()} XP til bruk.`:'Bonusspillet er gjennomført igjen.'}</p>
    <button class="primary" onclick="bonusHub()">Til bonusspillene</button><button onclick="home()">Til kartet</button></section>`,true,'bonus');
}
