'use strict';

// These follow-ups describe the partner's next intention, independently of the
// sample dialogue and the learner's wording.
const RolePlay=(()=>{
  const keys=['no','en','fr','uk','ru'];
  const localized=line=>Object.fromEntries(line.split('|').map((text,i)=>[keys[i],text]));
  const branches=[
    ['Vil du betale kontant eller med kort?|Will you be paying by cash or by card?|Vous payez en espèces ou par carte ?|Ви платитимете готівкою чи карткою?|Вы будете платить наличными или картой?',
     'Du kan se utvalget her. Hva ser du etter?|You can see what we have here. What are you looking for?|Voici ce que nous avons. Que cherchez-vous ?|Ось наш асортимент. Що ви шукаєте?|Вот что у нас есть. Что вы ищете?',
     'Vi kan finne noe som passer. Fortell meg hva du trenger.|We can find something that works. Tell me what you need.|On peut trouver quelque chose qui vous convient. Dites-moi ce qu’il vous faut.|Ми можемо підібрати щось для вас. Скажіть, що вам потрібно.|Мы можем подобрать что-нибудь подходящее. Скажите, что вам нужно.'],
    ['Takk. Når kan jeg få det tilbake?|Thanks. When can I get it back?|Merci. Quand est-ce que je pourrai le récupérer ?|Дякую. Коли я зможу це забрати?|Спасибо. Когда я смогу получить это обратно?',
     'Jeg mente bare fram til slutten av timen.|I only meant until the end of class.|Je voulais dire seulement jusqu’à la fin du cours.|Я мав на увазі лише до кінця уроку.|Я имел в виду только до конца урока.',
     'Det kan også fungere. Hvor skal vi møtes etter timen?|That could work too. Where should we meet after class?|Ça peut marcher aussi. On se retrouve où après le cours ?|Так теж можна. Де зустрінемося після уроку?|Так тоже можно. Где встретимся после урока?'],
    ['Skal jeg ta med noe å drikke også?|Shall I bring something to drink as well?|Je vous apporte aussi quelque chose à boire ?|Принести вам також щось випити?|Принести вам ещё что-нибудь выпить?',
     'Jeg kan sjekke det med kjøkkenet. Er det noe du må unngå?|I can check with the kitchen. Is there anything you need to avoid?|Je peux demander en cuisine. Y a-t-il quelque chose que vous devez éviter ?|Я можу уточнити на кухні. Є щось, чого вам слід уникати?|Я могу уточнить на кухне. Есть что-то, чего вам нужно избегать?',
     'Det går fint. Vil du se resten av menyen først?|That’s fine. Would you like to see the rest of the menu first?|Bien sûr. Vous voulez d’abord voir le reste de la carte ?|Звичайно. Хочете спершу переглянути решту меню?|Конечно. Хотите сначала посмотреть остальное меню?'],
    ['Flott. Når skal vi gå?|Great. When are we setting off?|Parfait. On part à quelle heure ?|Чудово. О котрій вирушаємо?|Отлично. Во сколько выходим?',
     'Vi skal være tilbake før det blir mørkt. Hva annet trenger vi?|We’ll be back before dark. What else do we need?|On rentrera avant la nuit. De quoi d’autre a-t-on besoin ?|Повернемося до темряви. Що ще потрібно?|Вернёмся до темноты. Что ещё нужно?',
     'Det kan vi vurdere hvis været endrer seg. Hva er planen din?|We can consider that if the weather changes. What’s your plan?|On pourra y penser si le temps change. Qu’est-ce que tu proposes ?|Можемо це обміркувати, якщо зміниться погода. Який у тебе план?|Можно об этом подумать, если погода изменится. Какой у тебя план?'],
    ['Kan du beskrive hvordan gjenstanden ser ut?|Could you describe what the item looks like?|Pourriez-vous décrire l’objet ?|Можете описати, як виглядає річ?|Можете описать, как выглядит вещь?',
     'Vi legger hittegods til side ved disken. Når kan du komme?|We keep lost property by the counter. When can you come in?|Nous gardons les objets trouvés près du comptoir. Quand pouvez-vous passer ?|Знайдені речі зберігаємо біля стійки. Коли можете зайти?|Найденные вещи лежат у стойки. Когда сможете зайти?',
     'Vi kan også ringe tilbake. Hvilket tidspunkt passer?|We can call you back as well. What time works for you?|Nous pouvons aussi vous rappeler. Quel horaire vous convient ?|Можемо також передзвонити. Коли вам зручно?|Можем также перезвонить. Когда вам удобно?'],
    ['Når kunne du eventuelt hente varen?|When might you be able to collect it?|Quand pourriez-vous venir chercher l’objet ?|Коли ви могли б забрати річ?|Когда вы могли бы забрать вещь?',
     'Jeg kan sende flere bilder. Er det noe bestemt du vil se?|I can send more photos. Is there anything specific you’d like to see?|Je peux envoyer d’autres photos. Y a-t-il un détail que vous voulez voir ?|Можу надіслати ще фото. Що саме хочете побачити?|Могу прислать ещё фото. Что именно хотите увидеть?',
     'Jeg er åpen for et forslag. Hva hadde du tenkt?|I’m open to a suggestion. What did you have in mind?|Je suis ouvert à une proposition. À quoi pensiez-vous ?|Можемо обговорити вашу пропозицію. Що ви мали на увазі?|Можем обсудить ваше предложение. Что вы имели в виду?'],
    ['Hvem kan sjekke om vi får låne utstyret?|Who can check whether we can borrow the equipment?|Qui peut vérifier si l’on peut emprunter le matériel ?|Хто може з’ясувати, чи можна позичити обладнання?|Кто узнает, можно ли взять оборудование на время?',
     'Vi trenger det bare denne uka. Er det noe som må avklares først?|We only need it this week. Is there anything we should clarify first?|Nous n’en avons besoin que cette semaine. Y a-t-il un point à clarifier ?|Це потрібно лише цього тижня. Що треба спочатку з’ясувати?|Это нужно только на этой неделе. Что надо выяснить сначала?',
     'Da sammenligner vi alternativene. Hvilket vil du undersøke først?|Let’s compare the options. Which would you investigate first?|Comparons les options. Laquelle veux-tu examiner d’abord ?|Порівняймо варіанти. Який перевіримо першим?|Сравним варианты. Какой проверим первым?'],
    ['Hva bør vi be leverandøren bekrefte skriftlig?|What should we ask the supplier to confirm in writing?|Que demander au fournisseur de confirmer par écrit ?|Що попросимо постачальника підтвердити письмово?|Что попросим поставщика подтвердить письменно?',
     'Prisen er klar, men garantien er uklar. Hva vil du vite mer om?|The price is clear, but the warranty is unclear. What would you like to know?|Le prix est clair, mais pas la garantie. Que souhaitez-vous savoir ?|Ціна зрозуміла, а гарантія — ні. Що хочете дізнатися?|Цена ясна, а гарантия — нет. Что хотите узнать?',
     'Hvordan vil du sammenligne det med de andre tilbudene?|How would you compare that with the other quotes?|Comment compareriez-vous cela aux autres devis ?|Як порівняєте це з іншими пропозиціями?|Как сравните это с другими предложениями?'],
    ['Hva bør vi skrive før utstillingen åpner?|What should we say before the exhibition opens?|Que devrions-nous écrire avant l’ouverture de l’exposition ?|Що написати до відкриття виставки?|Что написать до открытия выставки?',
     'Vi har foreløpig bare delvis dokumentasjon. Hvilken opplysning trenger du?|Our documentation is incomplete. Which detail do you need?|Nos justificatifs sont encore incomplets. De quel détail avez-vous besoin ?|Наші документи поки неповні. Які відомості вам потрібні?|Документы пока неполные. Какие сведения вам нужны?',
     'Hvordan kan vi gjøre usikkerheten tydelig for de besøkende?|How can we make the uncertainty clear to visitors?|Comment faire comprendre cette incertitude aux visiteurs ?|Як пояснити відвідувачам, що лишається невідомим?|Как объяснить посетителям, что остаётся неизвестным?'],
    ['Hvilke kostnader ønsker du å se spesifisert?|Which costs would you like to see itemised?|Quels coûts souhaitez-vous voir détaillés ?|Які витрати слід навести окремо?|Какие затраты нужно указать отдельно?',
     'Vi har et budsjett for første år. Hvilken antakelse vil du undersøke?|We have a first-year budget. Which assumption would you probe?|Nous avons un budget pour la première année. Quelle hypothèse voulez-vous examiner ?|Є бюджет на перший рік. Яке припущення перевіримо?|Есть бюджет на первый год. Какое допущение проверим?',
     'Hvordan ville du presentere et usikkert anslag for utvalget?|How would you present an uncertain estimate to the committee?|Comment présenteriez-vous une estimation incertaine au comité ?|Як подати непевний розрахунок комітету?|Как представить неопределённую оценку комитету?'],
    ['Hvilket belegg bør vi vise på etiketten?|What evidence should we cite on the label?|Quelle source devrions-nous citer sur le cartel ?|Яке джерело варто вказати на етикетці?|Какой источник стоит указать на этикетке?',
     'Vi har en håndskrevet lapp. Hva er det du vil avklare?|We have a handwritten note. What would you like to clarify?|Nous avons une note manuscrite. Quel point souhaiteriez-vous éclaircir ?|У нас є рукописна записка. Що саме ви хочете з’ясувати?|У нас есть рукописная записка. Что именно вы хотите выяснить?',
     'Kan du formulere en etikett som lar leseren vurdere kilden?|Could you write a label that lets visitors assess the source?|Pourriez-vous rédiger un cartel qui permette au public de juger la source ?|Зможете написати етикетку так, щоб читачі оцінили джерело?|Можете написать этикетку так, чтобы читатели оценили источник?']
  ].map(row=>row.map(localized));
  const generic=[
    'Hva er viktigst for deg i denne situasjonen?|What matters most to you in this situation?|Qu’est-ce qui compte le plus pour vous dans cette situation ?|Що для вас найважливіше в цій ситуації?|Что для вас важнее всего в этой ситуации?',
    'Hvilken del vil du at vi avklarer først?|What would you like us to clarify first?|Quel point voulez-vous clarifier en premier ?|Що ви хочете з’ясувати насамперед?|Что вы хотите прояснить в первую очередь?',
    'Hva foreslår du at vi gjør nå?|What would you suggest we do next?|Que proposez-vous pour la suite ?|Що ви пропонуєте робити далі?|Что вы предлагаете делать дальше?'
  ].map(localized);
  const starters=[
    'Jeg tenker at …|I think that …|Je pense que…|Думаю, що…|Думаю, что…',
    'Kan du si litt mer om …?|Could you tell me a little more about …?|Pourriez-vous m’en dire plus sur… ?|Можете розповісти трохи більше про…?|Можете рассказать подробнее о…?',
    'Hva om vi …?|What if we …?|Et si on… ?|А що, якби ми…?|А что, если мы…?'
  ].map(localized);
  return {starters,followups:item=>branches[Number(item.id.split('_')[1])]||generic};
})();
let roleTurn=-1;
let roleIntent=-1;
let roleDraft='';
let roleExamples=false;
const dialogueIntents=['Svar direkte','Be om avklaring','Foreslå noe'];
function dialogueText(item) {
  return `<button class="primary" onclick="rolePractice()">Start samtalen</button>
    <div id="role-panel" hidden></div><details id="dialogue-script"><summary>Hør og les en eksempeldialog</summary>
    <button onclick="sayDialogue()">Spill av hele eksempelet</button>
    <div class="dialogue" lang="${locale[lang]}">${item.turns.filter(Boolean).map((turn,i)=>`<div class="turn"><div><small>Person ${i%2+1}</small><p>${E(turn[lang])}</p></div><button onclick="sayTurn(${i})" aria-label="Spill av replikk ${i+1}">▶</button></div>`).join('')}</div></details>`;
}
function rolePractice(showExamples=false) {
  const item=activeQuestion();
  if (!item?.turns||locked) return;
  if (roleTurn<0) { roleTurn=0; roleIntent=-1; roleDraft=''; }
  roleExamples=showExamples;
  const panel=$('role-panel');
  const partner=roleTurn===0?item.turns[0]:RolePlay.followups(item)[roleIntent];
  $('dialogue-script').hidden=true;
  panel.hidden=false;
  panel.innerHTML=`<div class="role-box">
    <div class="turn" lang="${locale[lang]}"><div><small>Person 1</small><p>${E(partner[lang])}</p></div><button onclick="playRoleLine()" aria-label="Spill av replikk">▶</button></div>
    <h3>Din tur · ${roleTurn+1} av 2</h3>
    <p>Svar med egne ord, høyt eller skriftlig. Velg hvordan du vil føre samtalen videre.</p>
    <div class="actions dialogue-intents">${dialogueIntents.map((intent,i)=>`<button class="small" onclick="pickRoleIntent(${i})" aria-pressed="${roleIntent===i&&roleTurn===0}">${intent}</button>`).join('')}</div>
    <label for="free-reply">Din replikk (valgfritt)</label>
    <textarea id="free-reply" lang="${locale[lang]}" rows="3" maxlength="1000" oninput="roleDraft=this.value">${E(roleDraft)}</textarea>
    <button class="subtle" onclick="rolePractice(!roleExamples)">${roleExamples?'Skjul forslag':'Vis forslag'}</button>
    ${roleExamples?`<ul class="role-examples" lang="${locale[lang]}">${RolePlay.starters.map(row=>`<li>${E(row[lang])}</li>`).join('')}${roleTurn===0?`<li>${E(item.turns[1][lang])}</li>`:''}</ul>`:''}
    ${roleTurn===1?'<p class="fineprint">Sjekk selv at replikken passer til spørsmålet, er lett å forstå og holder samtalen i gang.</p>':''}
    <div class="actions"><button class="primary" onclick="continueDialogue()">${roleTurn===0?'Fortsett samtalen':'Fullfør dialogen'}</button><button onclick="endRole()">Se eksempeldialog</button></div>
  </div>`;
}
function pickRoleIntent(intent) {
  if (roleTurn===0) {
    roleIntent=intent;
    const buttons=$('role-panel').querySelectorAll?.('.dialogue-intents button')||[];
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===intent)));
  } else {
    const input=$('free-reply');
    input.placeholder=RolePlay.starters[intent][lang];
    input.focus();
  }
}
function playRoleLine() {
  const item=activeQuestion();
  if (!item?.turns||roleTurn<0) return;
  say((roleTurn===0?item.turns[0]:RolePlay.followups(item)[roleIntent])[lang]);
}
function continueDialogue() {
  if (locked||activeMode!=='dialogue'||roleTurn<0) return;
  if (roleTurn===0) {
    if (roleIntent<0) roleIntent=0;
    roleTurn=1;
    roleDraft='';
    rolePractice(roleExamples);
  } else {
    roleDraft='';
    $('role-panel').hidden=true;
    answer(null);
  }
}
function endRole() { $('role-panel').hidden=true;$('dialogue-script').hidden=false;$('dialogue-script').open=true; }
