'use strict';

const Curriculum = (() => {
  const keys = ['no', 'en', 'fr', 'uk', 'ru'];
  const parallel = values => Object.fromEntries(keys.map((key, i) => [key, values[i]]));
  const lines = raw => raw.trim().split('\n').map(line => line.trim().split('|'));
  // French articles and Slavic object forms are stored alongside the headword.
  const lexicon = lines(`
Matlaging|eple|apple|une pomme|яблуко|яблоко
Matlaging|pære|pear|une poire|груша>грушу|груша>грушу
Matlaging|appelsin|orange|une orange|апельсин|апельсин
Matlaging|banan|banana|une banane|банан|банан
Matlaging|sitron|lemon|un citron|лимон|лимон
Matlaging|lime|lime|un citron vert|лайм|лайм
Matlaging|fersken|peach|une pêche|персик|персик
Matlaging|plomme|plum|une prune|слива>сливу|слива>сливу
Matlaging|aprikos|apricot|un abricot|абрикос|абрикос
Matlaging|melon|melon|un melon|диня>диню|дыня>дыню
Matlaging|vannmelon|watermelon|une pastèque|кавун|арбуз
Matlaging|mango|mango|une mangue|манго|манго
Matlaging|ananas|pineapple|un ananas|ананас|ананас
Matlaging|avokado|avocado|un avocat|авокадо|авокадо
Matlaging|kokosnøtt|coconut|une noix de coco|кокос|кокос
Matlaging|jordbær|strawberry|une fraise|полуниця>полуницю|клубника>клубнику
Matlaging|tomat|tomato|une tomate|помідор|помидор
Matlaging|agurk|cucumber|un concombre|огірок|огурец
Matlaging|gulrot|carrot|une carotte|морквина>морквину|морковка>морковку
Matlaging|potet|potato|une pomme de terre|картоплина>картоплину|картофелина>картофелину
Matlaging|løk|onion|un oignon|цибулина>цибулину|луковица>луковицу
Matlaging|purre|leek|un poireau|порей|лук-порей
Matlaging|paprika|bell pepper|un poivron|солодкий перець|сладкий перец
Matlaging|chili|chilli pepper|un piment|перець чилі|перец чили
Matlaging|reddik|radish|un radis|редиска>редиску|редиска>редиску
Matlaging|nepe|turnip|un navet|ріпа>ріпу|репа>репу
Matlaging|squash|courgette|une courgette|кабачок|кабачок
Matlaging|aubergine|aubergine|une aubergine|баклажан|баклажан
Matlaging|gresskar|pumpkin|une citrouille|гарбуз|тыква>тыкву
Matlaging|brokkoli|head of broccoli|un brocoli|головка броколі>головку броколі|головка брокколи>головку брокколи
Matlaging|blomkål|cauliflower|un chou-fleur|цвітна капуста>цвітну капусту|цветная капуста>цветную капусту
Matlaging|kål|cabbage|un chou|качан капусти|кочан капусты
Matlaging|fiken|fig|une figue|інжир|инжир
Matlaging|daddel|date fruit|une datte|фінік|финик
Matlaging|egg|egg|un œuf|яйце|яйцо
Matlaging|bagett|baguette|une baguette|багет|багет
Baking|brød|loaf of bread|un pain|хлібина>хлібину|буханка хлеба>буханку хлеба
Baking|rundstykke|bread roll|un petit pain|булочка>булочку|булочка>булочку
Baking|bolle|bun|une brioche|здобна булочка>здобну булочку|сдобная булочка>сдобную булочку
Baking|kjeks|biscuit|un biscuit|печиво|печенье
Baking|vaffel|waffle|une gaufre|вафля>вафлю|вафля>вафлю
Baking|pannekake|pancake|une crêpe|млинець|блин
Baking|pai|pie|une tourte|пиріг|пирог
Baking|muffin|muffin|un muffin|мафін|маффин
Baking|flettebrød|braided loaf|un pain tressé|плетений хліб|плетёный хлеб
Baking|pepperkake|gingerbread biscuit|un biscuit au pain d’épices|імбирне печиво|имбирное печенье
Restaurant|omelett|omelette|une omelette|омлет|омлет
Restaurant|burger|burger|un hamburger|бургер|бургер
Restaurant|smørbrød|sandwich|un sandwich|сендвіч|сэндвич
Restaurant|suppe|soup|une soupe|суп|суп
Restaurant|salat|salad|une salade|салат|салат
Restaurant|pizza|pizza|une pizza|піца>піцу|пицца>пиццу
Restaurant|taco|taco|un taco|тако|тако
Restaurant|iskrem|ice cream|une glace|морозиво|мороженое
Restaurant|dessert|dessert|un dessert|десерт|десерт
Restaurant|smoothie|smoothie|un smoothie|смузі|смузи
Restaurant|milkshake|milkshake|un milk-shake|молочний коктейль|молочный коктейль
Restaurant|kopp te|cup of tea|une tasse de thé|чашка чаю>чашку чаю|чашка чая>чашку чая
Restaurant|kopp kaffe|cup of coffee|une tasse de café|чашка кави>чашку кави|чашка кофе>чашку кофе
Restaurant|glass vann|glass of water|un verre d’eau|склянка води>склянку води|стакан воды
Restaurant|flaske juice|bottle of juice|une bouteille de jus|пляшка соку>пляшку соку|бутылка сока>бутылку сока
Restaurant|sjokoladeplate|bar of chocolate|une tablette de chocolat|плитка шоколаду>плитку шоколаду|плитка шоколада>плитку шоколада
Generelt|kopp|cup|une tasse|чашка>чашку|чашка>чашку
Generelt|glass|drinking glass|un verre|склянка>склянку|стакан
Generelt|tallerken|plate|une assiette|тарілка>тарілку|тарелка>тарелку
Generelt|skål|bowl|un bol|миска>миску|миска>миску
Generelt|skje|spoon|une cuillère|ложка>ложку|ложка>ложку
Generelt|gaffel|fork|une fourchette|виделка>виделку|вилка>вилку
Generelt|kniv|knife|un couteau|ніж|нож
Generelt|stekepanne|frying pan|une poêle|пательня>пательню|сковорода>сковороду
Generelt|kjele|saucepan|une casserole|каструля>каструлю|кастрюля>кастрюлю
Generelt|saks|pair of scissors|une paire de ciseaux|ножиці|ножницы
Generelt|nøkkel|key|une clé|ключ|ключ
Generelt|klokke|clock|une horloge|годинник|часы
Generelt|lampe|lamp|une lampe|лампа>лампу|лампа>лампу
Generelt|pute|pillow|un oreiller|подушка>подушку|подушка>подушку
Generelt|teppe|blanket|une couverture|ковдра>ковдру|одеяло
Generelt|håndkle|towel|une serviette|рушник|полотенце
Generelt|speil|mirror|un miroir|дзеркало|зеркало
Generelt|bøtte|bucket|un seau|відро|ведро
Generelt|kurv|basket|un panier|кошик|корзина>корзину
Generelt|eske|box|une boîte|коробка>коробку|коробка>коробку
Generelt|plante|plant|une plante|рослина>рослину|растение
Generelt|blomsterpotte|flowerpot|un pot de fleurs|квітковий горщик|цветочный горшок
Generelt|vase|vase|un vase|ваза>вазу|ваза>вазу
Generelt|paraply|umbrella|un parapluie|парасоля>парасолю|зонт
Generelt|sko|shoe|une chaussure|туфля>туфлю|туфля>туфлю
Generelt|jakke|jacket|une veste|куртка>куртку|куртка>куртку
Generelt|genser|sweater|un pull|светр|свитер
Generelt|skjerf|scarf|une écharpe|шарф|шарф
Generelt|hanske|glove|un gant|рукавичка>рукавичку|перчатка>перчатку
Generelt|hatt|hat|un chapeau|капелюх|шляпа>шляпу
Generelt|belte|belt|une ceinture|ремінь|ремень
Generelt|skjorte|shirt|une chemise|сорочка>сорочку|рубашка>рубашку
Generelt|kjole|dress|une robe|сукня>сукню|платье
Generelt|vott|mitten|une moufle|рукавиця>рукавицю|варежка>варежку
Generelt|lue|beanie|un bonnet|шапка>шапку|шапка>шапку
Friluftsliv|ryggsekk|backpack|un sac à dos|рюкзак|рюкзак
Friluftsliv|telt|tent|une tente|намет|палатка>палатку
Friluftsliv|sovepose|sleeping bag|un sac de couchage|спальний мішок|спальный мешок
Friluftsliv|kompass|compass|une boussole|компас|компас
Friluftsliv|kart|map|une carte|мапа>мапу|карта>карту
Friluftsliv|lykt|torch|une lampe torche|ліхтар|фонарь
Friluftsliv|kikkert|pair of binoculars|une paire de jumelles|бінокль|бинокль
Friluftsliv|drikkeflaske|water bottle|une gourde|пляшка для води>пляшку для води|бутылка для воды>бутылку для воды
Friluftsliv|termos|thermos flask|un thermos|термос|термос
Friluftsliv|regnjakke|rain jacket|une veste imperméable|дощовик|дождевик
Friluftsliv|tau|rope|une corde|мотузка>мотузку|верёвка>верёвку
Friluftsliv|liggeunderlag|sleeping mat|un tapis de sol|каремат|туристический коврик
Transport|sykkel|bicycle|un vélo|велосипед|велосипед
Transport|hjelm|helmet|un casque|шолом|шлем
Transport|bil|car|une voiture|автомобіль|автомобиль
Transport|skuter|scooter|un scooter|скутер|скутер
Transport|barnevogn|pushchair|une poussette|дитячий візок|детская коляска>детскую коляску
Transport|koffert|suitcase|une valise|валіза>валізу|чемодан
Transport|billett|ticket|un billet|квиток|билет
Transport|båt|boat|un bateau|човен|лодка>лодку
Sport|ball|ball|un ballon|м’яч|мяч
Sport|racket|racket|une raquette|ракетка>ракетку|ракетка>ракетку
Sport|fløyte|whistle|un sifflet|свисток|свисток
Sport|medalje|medal|une médaille|медаль|медаль
Sport|pokal|trophy|un trophée|кубок|кубок
Sport|stoppeklokke|stopwatch|un chronomètre|секундомір|секундомер
Ski|skistav|ski pole|un bâton de ski|лижна палиця>лижну палицю|лыжная палка>лыжную палку
Ridesport|sal|saddle|une selle|сідло|седло
Ridesport|stigbøyle|stirrup|un étrier|стремено|стремя
Teknologi|telefon|phone|un téléphone|телефон|телефон
Teknologi|datamaskin|computer|un ordinateur|комп’ютер|компьютер
Teknologi|tastatur|keyboard|un clavier|клавіатура>клавіатуру|клавиатура>клавиатуру
Teknologi|mus|computer mouse|une souris d’ordinateur|комп’ютерна миша>комп’ютерну мишу|компьютерная мышь
Teknologi|skjerm|monitor|un écran|монітор|монитор
Teknologi|mikrofon|microphone|un micro|мікрофон|микрофон
Teknologi|lader|charger|un chargeur|зарядний пристрій|зарядное устройство
Teknologi|batteri|battery|une pile|батарейка>батарейку|батарейка>батарейку
Teknologi|kabel|cable|un câble|кабель|кабель
Teknologi|minnepinne|USB flash drive|une clé USB|флешка>флешку|флешка>флешку
Fotografi|kamera|camera|un appareil photo|фотоапарат|фотоаппарат
Fotografi|stativ|tripod|un trépied|штатив|штатив
Tegning|blyant|pencil|un crayon|олівець|карандаш
Tegning|penn|pen|un stylo|ручка>ручку|ручка>ручку
Tegning|viskelær|eraser|une gomme|гумка>гумку|ластик
Tegning|linjal|ruler|une règle|лінійка>лінійку|линейка>линейку
Tegning|notatbok|notebook|un carnet|блокнот|блокнот
Tegning|tusj|felt-tip pen|un feutre|фломастер|фломастер
Maling|pensel|paintbrush|un pinceau|пензель|кисть
Maling|lerret|canvas|une toile|полотно|холст
Maling|palett|palette|une palette|палітра>палітру|палитра>палитру
Håndarbeid|nål|needle|une aiguille|голка>голку|игла>иглу
Håndarbeid|knapp|button|un bouton|ґудзик|пуговица>пуговицу
Håndarbeid|garnnøste|ball of yarn|une pelote de laine|клубок пряжі|клубок пряжи
Instrumenter|gitar|guitar|une guitare|гітара>гітару|гитара>гитару
Instrumenter|fiolin|violin|un violon|скрипка>скрипку|скрипка>скрипку
Instrumenter|tromme|drum|un tambour|барабан|барабан
Instrumenter|trompet|trumpet|une trompette|труба>трубу|труба>трубу
Instrumenter|fløyte|flute|une flûte|флейта>флейту|флейта>флейту
Instrumenter|trekkspill|accordion|un accordéon|акордеон|аккордеон
Generelt|bok|book|un livre|книга>книгу|книга>книгу
Generelt|brev|letter|une lettre|лист|письмо
Generelt|konvolutt|envelope|une enveloppe|конверт|конверт
Generelt|frimerke|postage stamp|un timbre|поштова марка>поштову марку|почтовая марка>почтовую марку
Generelt|postkort|postcard|une carte postale|листівка>листівку|открытка>открытку
Generelt|avis|newspaper|un journal|газета>газету|газета>газету
Generelt|magasin|magazine|un magazine|журнал|журнал
Generelt|plakat|poster|une affiche|плакат|плакат
Generelt|foto|photograph|une photographie|фотографія>фотографію|фотография>фотографию
Generelt|kalender|calendar|un calendrier|календар|календарь
Generelt|timeplan|timetable|un emploi du temps|розклад|расписание
Generelt|kvittering|receipt|un reçu|квитанція>квитанцію|квитанция>квитанцию
Generelt|pass|passport|un passeport|паспорт|паспорт
Akademisk engelsk|rapport|report|un rapport|звіт|отчёт
Akademisk engelsk|artikkel|article|un article|стаття>статтю|статья>статью
Akademisk engelsk|skjema|form|un formulaire|бланк|бланк
Akademisk engelsk|sertifikat|certificate|un certificat|сертифікат|сертификат
Medisin|bandasje|bandage|un bandage|бинт|бинт
Medisin|termometer|thermometer|un thermomètre|термометр|термометр
Medisin|maske|mask|un masque|маска>маску|маска>маску
Teknikk|hammer|hammer|un marteau|молоток|молоток
Teknikk|skrutrekker|screwdriver|un tournevis|викрутка>викрутку|отвёртка>отвёртку
Teknikk|sag|saw|une scie|пилка>пилку|пила>пилу
Teknikk|vater|spirit level|un niveau à bulle|будівельний рівень|строительный уровень
Teknikk|målebånd|tape measure|un mètre ruban|рулетка>рулетку|рулетка>рулетку
Teknikk|bor|drill bit|un foret|свердло|сверло
Teknikk|spiker|nail|un clou|цвях|гвоздь
Teknikk|skrue|screw|une vis|шуруп|шуруп
Teknikk|bolt|bolt|un boulon|болт|болт
Teknikk|mutter|nut|un écrou|гайка>гайку|гайка>гайку
`);
  const neuters = new Set(['eple','jordbær','brød','sal','gresskar','egg','rundstykke','flettebrød','smørbrød','glass vann','glass','teppe','håndkle','speil','skjerf','belte','telt','kompass','kart','tau','liggeunderlag','','tastatur','batteri','kamera','stativ','viskelær','lerret','garnnøste','trekkspill','brev','frimerke','postkort','magasin','foto','pass','skjema','sertifikat','vater','målebånd','bor']);
  const useAn = /^(apple|orange|apricot|avocado|aubergine|egg|ice cream|omelette|umbrella|eraser|accordion|envelope|article)\b/i;
  const objects = lexicon.map(([cat, no, en, fr, uk, ru], i) => {
    const noun = [no, en, fr.replace(/^un[e]? /,'') , uk.split('>')[0], ru.split('>')[0]];
    const object = [(neuters.has(no) ? 'et ' : 'en ') + no, (/^USB /.test(en) ? 'a' : useAn.test(en) ? 'an' : 'a') + ' ' + en, fr, uk.split('>').pop(), ru.split('>').pop()];
    return {i, cat, noun, object};
  });
  const expressions = lines(`
0|å se @|to see @|voir @|бачити @|видеть @
0|å få @|to get @|recevoir @|отримати @|получить @
0|å ville ha @|to want @|vouloir @|хотіти @|хотеть @
0|å trenge @|to need @|avoir besoin d’@|потребувати @|нуждаться в покупке: @
0|å finne @|to find @|trouver @|знайти @|найти @
0|å kjøpe @|to buy @|acheter @|купити @|купить @
0|å vise fram @|to show @|montrer @|показати @|показать @
0|å ta med @|to bring @|apporter @|принести @|принести @
1|å lete etter @|to look for @|chercher @|шукати @|искать @
1|å ta bilde av @|to photograph @|photographier @|сфотографувати @|сфотографировать @
1|å velge @|to choose @|choisir @|вибрати @|выбрать @
1|å legge bort @|to put away @|ranger @|відкласти @|отложить @
1|å få øye på @|to spot @|apercevoir @|помітити @|заметить @
1|å gi bort @|to give away @|offrir @|подарувати @|подарить @
1|å pakke inn @|to wrap @|emballer @|загорнути @|завернуть @
1|å legge igjen @|to leave behind @|laisser @|залишити @|оставить @
2|å beskrive @|to describe @|décrire @|описати @|описать @
2|å bestille @|to order @|commander @|замовити @|заказать @
2|å be om @|to ask for @|demander @|попросити @|попросить @
2|å vente med å kjøpe @|to put off buying @|remettre à plus tard l’achat d’@|відкласти купівлю: @|отложить покупку: @
2|å sjekke om de selger @|to see if they sell @|vérifier s’ils vendent @|перевірити, чи продають @|проверить, продают ли @
2|å foreslå å kjøpe @|to suggest buying @|proposer d’acheter @|запропонувати купити @|предложить купить @
3|å finne plass til @|to make room for @|faire de la place pour @|знайти місце, щоб покласти @|найти место, чтобы положить @
`).filter(([level, no]) => !['å trenge @','å vente med å kjøpe @','å finne plass til @'].includes(no));
  const expand = (templates, object) => templates.map((template, i) => template.split('@').join(object[i]));
  const words = objects.flatMap(({i, cat, noun, object}) => [
    {id:'w8_' + i, cat, lv:0, ...parallel(noun)},
    ...expressions.map(([lv, ...templates], j) => ({id:`w8_${i}_${j}`, cat, lv:+lv, ...parallel(expand(templates, object))}))
  ]);
  words.push(...lines(`
3|Fotball|å sentre ballen|to pass the ball|faire une passe|віддати передачу|отдать передачу
3|Fotball|skudd på mål|shot on target|tir cadré|удар у площину воріт|удар в створ ворот
3|Fotball|å spille på bortebane|to play away|jouer à l’extérieur|грати на виїзді|играть на выезде
3|Håndball|å redde et straffekast|to save a penalty throw|arrêter un jet de sept mètres|відбити семиметровий кидок|отразить семиметровый бросок
3|Håndball|å bryte gjennom forsvaret|to break through the defence|percer la défense|прорвати захист|прорвать оборону
3|Ridesport|å holde et jevnt tempo|to keep a steady pace|garder une allure régulière|тримати рівний темп|держать ровный темп
3|Ridesport|å gi etter på tøylen|to yield the rein|céder dans les rênes|пом’якшити контакт із поводом|смягчить контакт с поводом
3|Hester|å børste hestens pels|to groom a horse’s coat|brosser la robe d’un cheval|вичісувати шерсть коня|чистить шерсть лошади
3|Dyr i skogen|å kjenne igjen dyrespor|to recognise animal tracks|reconnaître des traces d’animaux|розпізнавати сліди тварин|распознавать следы животных
3|Gårdsdyr|å fôre dyrene|to feed the animals|nourrir les animaux|годувати тварин|кормить животных
3|Kjæledyr|å venne seg til et nytt hjem|to settle into a new home|s’habituer à un nouveau foyer|звикати до нового дому|привыкать к новому дому
3|Mysterier|å følge opp et spor|to follow up on a lead|approfondir une piste|перевірити зачіпку|проверить зацепку
3|Mysterier|en troverdig forklaring|a credible explanation|une explication crédible|правдоподібне пояснення|правдоподобное объяснение
3|Generelt|å komme til poenget|to get to the point|aller droit au but|перейти до суті|перейти к сути
3|Generelt|å miste tråden|to lose the thread|perdre le fil|втратити нитку розмови|потерять нить разговора
3|Generelt|å utsette en avgjørelse|to put off a decision|reporter une décision|відкласти рішення|отложить решение
3|Generelt|å ta høyde for noe|to allow for something|tenir compte de quelque chose|врахувати щось|учесть что-либо
3|Generelt|å endre mening|to change one’s mind|changer d’avis|передумати|передумать
3|Teknologi|å finne en midlertidig løsning|to find a workaround|trouver une solution de contournement|знайти обхідне рішення|найти обходное решение
3|Forretninger|å komme fram til en avtale|to reach an agreement|parvenir à un accord|досягти згоди|достичь соглашения
3|Forretninger|en realistisk tidsfrist|a realistic deadline|un délai réaliste|реалістичний кінцевий термін|реалистичный срок
3|Medisin|sykehistorie|medical history|antécédents médicaux|медичний анамнез|медицинский анамнез
3|Medisin|overlevering til mottaksteamet|handover to the receiving team|transmission à l’équipe d’accueil|передача пацієнта приймальній команді|передача пациента принимающей команде
4|Medisin|symptomdebut|onset of symptoms|apparition des symptômes|початок симптомів|начало симптомов
4|Medisin|opplysninger fra pårørende|history from relatives|informations fournies par les proches|відомості від близьких|сведения от близких
4|Medisin|klinisk helhetsvurdering|overall clinical assessment|évaluation clinique globale|загальна клінічна оцінка|общая клиническая оценка
4|Medisin|endring i bevissthetsnivå|change in level of consciousness|modification de l’état de conscience|зміна рівня свідомості|изменение уровня сознания
4|Arbeidsliv|å avklare ansvarsfordelingen|to clarify who is responsible for what|préciser la répartition des responsabilités|уточнити розподіл обов’язків|уточнить распределение обязанностей
4|Akademisk engelsk|å skille samvariasjon fra årsakssammenheng|to distinguish correlation from causation|distinguer corrélation et causalité|розрізняти кореляцію та причинність|различать корреляцию и причинность
4|Akademisk engelsk|å ta forbehold om måleusikkerhet|to acknowledge measurement uncertainty|reconnaître l’incertitude de mesure|враховувати невизначеність вимірювання|учитывать неопределённость измерения
4|Akademisk engelsk|underliggende antakelse|underlying assumption|hypothèse sous-jacente|вихідне припущення|исходное допущение
4|Akademisk engelsk|sammenligningsgrunnlag|basis for comparison|base de comparaison|основа для порівняння|основа для сравнения
4|Akademisk engelsk|å underbygge en påstand|to substantiate a claim|étayer une affirmation|обґрунтувати твердження|обосновать утверждение
4|Akademisk engelsk|å utelukke en alternativ forklaring|to rule out an alternative explanation|écarter une autre explication|виключити альтернативне пояснення|исключить альтернативное объяснение
4|Akademisk engelsk|å være forenlig med funnene|to be consistent with the findings|être compatible avec les résultats|узгоджуватися з отриманими результатами|согласовываться с полученными результатами
4|Generelt|å være for rask med konklusjonen|to jump to conclusions|tirer des conclusions hâtives|робити поспішні висновки|делать поспешные выводы
4|Generelt|å lese mellom linjene|to read between the lines|lire entre les lignes|читати між рядками|читать между строк
4|Generelt|å gå rundt grøten|to beat around the bush|tourner autour du pot|ходити колами замість сказати прямо|ходить вокруг да около
4|Generelt|å sitte på gjerdet|to sit on the fence|rester indécis|не наважуватися визначитися|не решаться занять чью-либо сторону
4|Generelt|å ta det med en klype salt|to take it with a pinch of salt|prendre cela avec des pincettes|поставитися до цього зі скепсисом|отнестись к этому с долей скепсиса
4|Generelt|å trekke i samme retning|to pull in the same direction|aller dans le même sens|діяти в одному напрямку|действовать сообща в одном направлении
4|Forretninger|å komme inn under budsjettet|to come in under budget|rester en dessous du budget prévu|вкластися в суму, меншу за заплановану|уложиться в сумму ниже запланированной
4|Forretninger|å binde seg til en kontrakt|to commit to a contract|s’engager par contrat|взяти на себе договірні зобов’язання|принять на себя договорные обязательства
5|Akademisk engelsk|en tilsynelatende selvmotsigelse|an apparent contradiction|une contradiction apparente|позірна суперечність|кажущееся противоречие
5|Akademisk engelsk|et nødvendig vilkår|a necessary condition|une condition nécessaire|необхідна умова|необходимое условие
5|Akademisk engelsk|begrepsmessig avgrensning|conceptual delimitation|délimitation conceptuelle|концептуальне розмежування|понятийное разграничение
5|Akademisk engelsk|å gi inntrykk av falsk presisjon|to imply spurious precision|donner une fausse impression de précision|створювати хибне враження точності|создавать ложное впечатление точности
5|Akademisk engelsk|å overføre bevisbyrden|to shift the burden of proof|déplacer la charge de la preuve|перекласти тягар доказування|переложить бремя доказывания
5|Akademisk engelsk|å trekke en slutning på sviktende grunnlag|to draw an inference from insufficient evidence|tirer une conclusion à partir d’éléments insuffisants|зробити висновок на підставі недостатніх доказів|сделать вывод на основании недостаточных доказательств
5|Akademisk engelsk|å nyansere et tidligere standpunkt|to qualify an earlier position|nuancer une position antérieure|уточнити раніше висловлену позицію|уточнить ранее высказанную позицию
5|Akademisk engelsk|å tillegge funnet for stor vekt|to give undue weight to the finding|accorder trop de poids au résultat|надати результату надмірної ваги|придать результату чрезмерный вес
5|Akademisk engelsk|å holde vurderingen åpen|to suspend judgement|suspendre son jugement|утриматися від остаточного судження|воздержаться от окончательного суждения
5|Historie|å tilskrive noen et verk|to attribute a work to someone|attribuer une œuvre à quelqu’un|приписати комусь авторство твору|приписать кому-либо авторство произведения
5|Historie|en ufullstendig proveniens|an incomplete provenance record|un historique de provenance incomplet|неповні відомості про походження|неполные сведения о происхождении
5|Generelt|en stilltiende overenskomst|a tacit understanding|un accord tacite|мовчазна домовленість|молчаливая договорённость
5|Generelt|å ta et prinsipielt forbehold|to enter a reservation on principle|émettre une réserve de principe|висловити принципове застереження|высказать принципиальную оговорку
5|Generelt|å rokke ved grunnlaget for argumentet|to undermine the premise of the argument|ébranler la prémisse du raisonnement|поставити під сумнів вихідну тезу аргументу|поставить под сомнение исходную посылку довода
5|Generelt|et forbehold med vidtrekkende følger|a qualification with far-reaching consequences|une réserve aux conséquences considérables|застереження з далекосяжними наслідками|оговорка с далеко идущими последствиями
5|Generelt|å ha en utilsiktet terskeleffekt|to have an unintended threshold effect|produire un effet de seuil imprévu|мати непередбачений пороговий ефект|вызвать непредвиденный пороговый эффект
5|Generelt|en innvending mot selve premisset|an objection to the premise itself|une objection à la prémisse elle-même|заперечення проти самої передумови|возражение против самой предпосылки
5|Forretninger|å velte kostnadene over på andre|to pass the costs on to others|répercuter les coûts sur d’autres acteurs|перекласти витрати на інших|переложить расходы на других
5|Forretninger|en uforutsett interessekonflikt|an unforeseen conflict of interest|un conflit d’intérêts imprévu|непередбачений конфлікт інтересів|непредвиденный конфликт интересов
`).map(([lv,cat,...values],i)=>({id:`w8_upper_${i}`,lv:+lv,cat,...parallel(values)})));
  const patterns = lines(`
0|Negasjon|Jeg [ser] ikke @.|I don’t [see] @.|Je ne [parviens] pas à voir @.|Я не [бачу] @.|Я не [вижу] @.
0|Spørsmål|[Ser] du @?|[Do] you see @?|Est-ce que tu [vois] @ ?|Ти [бачиш] @?|Ты [видишь] @?
0|Modalverb|Vi [kan] kjøpe @.|We [can] buy @.|Nous [pouvons] acheter @.|Ми [можемо] купити @.|Мы [можем] купить @.
0|Presens|Hun [viser] fram @.|She [shows] us @.|Elle nous [montre] @.|Вона [показує] нам @.|Она [показывает] нам @.
0|Infinitiv|Jeg vil [ha] @.|I [want] @.|Je [veux] @.|Я [хочу] @.|Я [хочу] @.
1|Framtid|I morgen [skal] vi bestille @.|We [are] going to order @ tomorrow.|Nous [allons] commander @ demain.|Завтра ми [замовимо] @.|Завтра мы [закажем] @.
1|Fortid|I går [kjøpte] jeg @.|I [bought] @ yesterday.|Hier, j’[ai] acheté @.|Учора я [купив] @.|Вчера я [купил] @.
1|Høflig forespørsel|[Kunne] du vise meg @?|[Could] you show me @?|[Pourriez]-vous me montrer @ ?|Ви не [могли] б показати мені @?|Не [могли] бы вы показать мне @?
1|Rekkefølge|[Først] må vi finne @.|[First], we need to find @.|D’[abord], il faut trouver @.|[Спочатку] треба знайти @.|[Сначала] нужно найти @.
1|Verb og infinitiv|Hun prøver [å] finne @.|She is [trying] to find @.|Elle [essaie] de trouver @.|Вона [намагається] знайти @.|Она [пытается] найти @.
2|Leddsetning|Si fra [hvis] du finner @.|Let me know [if] you find @.|Préviens-moi [si] tu trouves @.|Дай знати, [якщо] знайдеш @.|Дай знать, [если] найдёшь @.
2|Perfektum|Vi [har] allerede bestilt @.|We [have] already ordered @.|Nous [avons] déjà commandé @.|Ми [вже] замовили @.|Мы [уже] заказали @.
2|Hensikt|Ta med @ [slik] at vi kan sammenligne.|Bring @ [so] that we can compare.|Apporte @ [pour] que nous puissions comparer.|Принеси @, [щоб] ми могли порівняти.|Принеси @, [чтобы] мы могли сравнить.
2|Indirekte spørsmål|Jeg lurer på [om] de selger @.|I wonder [whether] they sell @.|Je me demande [si] on vend @ ici.|Цікаво, [чи] продають тут @.|Интересно, продают [ли] здесь @.
2|Grunn|Jeg ble igjen [fordi] jeg ville kjøpe @.|I stayed behind [because] I wanted to buy @.|Je suis resté [parce] que je voulais acheter @.|Я залишився, [тому] що хотів купити @.|Я остался, [потому] что хотел купить @.
3|Hypotese|Jeg [ville] bestilt @ hvis jeg kunne.|I [would] order @ if I could.|Je [commanderais] @ si je le pouvais.|Я [б] замовив @, якби міг.|Я [бы] заказал @, если бы мог.
3|Innrømmelse|[Selv] om vi har dårlig tid, kan vi se etter @.|[Although] we’re short of time, we can look for @.|[Bien] que nous manquions de temps, nous pouvons chercher @.|[Хоча] в нас мало часу, ми можемо пошукати @.|[Хотя] у нас мало времени, мы можем поискать @.
3|Før og etter|Sjekk prisen [før] du kjøper @.|Check the price [before] you buy @.|Vérifie le prix [avant] d’acheter @.|Перевір ціну, [перш] ніж купувати @.|Проверь цену, [прежде] чем покупать @.
3|Avgrensning|Vi trenger [bare] å finne @.|We [only] need to find @.|Il [suffit] de trouver @.|Треба [лише] знайти @.|Нужно [лишь] найти @.
3|Konsekvens|Butikken var stengt, [derfor] kunne vi ikke kjøpe @.|The shop was closed, [so] we couldn’t buy @.|La boutique était fermée, [donc] nous n’avons pas pu acheter @.|Крамниця була зачинена, [тому] ми не змогли купити @.|Магазин был закрыт, [поэтому] мы не смогли купить @.
4|Forbehold|Vi kan skaffe @, [forutsatt] at leverandøren fortsatt har varen på lager.|We can obtain @, [provided] that the supplier still has the item in stock.|Nous pouvons obtenir @, [pourvu] que le fournisseur l’ait encore en stock.|Ми можемо придбати @ за [умови], що товар ще є на складі постачальника.|Мы можем приобрести @ при [условии], что товар ещё есть на складе поставщика.
4|Kontrafaktisk fortid|[Hadde] vi undersøkt prisene tidligere, kunne vi ha kjøpt @ for mindre.|[Had] we checked prices earlier, we could have bought @ for less.|Si nous [avions] comparé les prix plus tôt, nous aurions pu acheter @ moins cher.|[Якби] ми порівняли ціни раніше, то змогли б купити @ дешевше.|[Если] бы мы сравнили цены раньше, то могли бы купить @ дешевле.
4|Innvending|Å kjøpe @ er riktignok praktisk; [likevel] bør vi vurdere alternativene.|Buying @ is admittedly convenient; [nevertheless], we should consider the alternatives.|Acheter @ est certes pratique ; [néanmoins], nous devrions examiner les autres options.|Купити @, безперечно, зручно, [однак] варто розглянути інші варіанти.|Купить @, безусловно, удобно, [однако] стоит рассмотреть другие варианты.
4|Alternativ|Vi bør undersøke om vi kan låne @ [fremfor] å kjøpe det vi bare trenger én gang.|We should see whether we can borrow @ [rather] than buy something we only need once.|Nous devrions voir s’il est possible d’emprunter @ [plutôt] que d’acheter un objet dont nous n’avons besoin qu’une fois.|Варто з’ясувати, чи можна позичити @, [замість] того щоб купувати річ для одноразового використання.|Стоит выяснить, можно ли одолжить @, [вместо] того чтобы покупать вещь для одноразового использования.
4|Avveining|Prisen spiller en rolle, [men] den avgjør ikke alene om vi bør velge @.|Price matters, [but] it alone cannot determine whether we should choose @.|Le prix compte, [mais] il ne suffit pas à déterminer s’il faut choisir @.|Ціна важлива, [але] не лише вона визначає, чи варто вибрати @.|Цена важна, [но] не только она определяет, стоит ли выбрать @.
5|Implikasjon|At vi har råd til å kjøpe @, [innebærer] ikke at kjøpet er berettiget.|Being able to afford @ does not [entail] that the purchase is justified.|Avoir les moyens d’acheter @ n’[implique] pas que l’achat soit justifié.|Те, що ми можемо дозволити собі купити @, не [означає], що ця покупка виправдана.|То, что мы можем позволить себе купить @, не [означает], что эта покупка оправданна.
5|Retorisk innrømmelse|[Uansett] hvor overbevisende argumentet kan virke, forklarer det knapt hvorfor vi bør velge @.|[However] convincing the argument may seem, it scarcely explains why we should choose @.|[Si] convaincant que puisse paraître l’argument, il n’explique guère pourquoi nous devrions choisir @.|[Хоч] би яким переконливим видавався аргумент, він навряд чи пояснює, чому варто вибрати @.|[Каким] бы убедительным ни казался довод, он едва ли объясняет, почему следует выбрать @.
5|Underforstått forbehold|Det er tvilsomt [om] et løfte om rabatt i seg selv er tilstrekkelig til å forsvare å kjøpe @.|It is doubtful [whether] the promise of a discount is in itself sufficient to justify buying @.|Il est douteux [que] la promesse d’une remise suffise à elle seule à justifier la décision d’acheter @.|Сумнівно, [чи] достатньо самої обіцянки знижки, щоб виправдати рішення купити @.|Сомнительно, достаточно [ли] одного обещания скидки, чтобы оправдать решение купить @.
5|Kontrast og fokus|[Snarere] enn å avgjøre saken på stedet, bør vi klargjøre hvem som ba om å få @.|[Rather] than settle the matter on the spot, we should clarify who asked to receive @.|[Plutôt] que de trancher sur-le-champ, nous devrions établir qui a demandé à recevoir @.|[Замість] того щоб вирішувати питання на місці, варто з’ясувати, хто попросив видати @.|[Вместо] того чтобы решать вопрос на месте, следует выяснить, кто попросил выдать @.
5|Konsesjon og inversjon|[Selv] om det foreligger gode grunner til å bestille @, er det fortsatt rom for tvil om tidspunktet.|[Notwithstanding] the sound reasons for ordering @, doubts remain about the timing.|[Nonobstant] les bonnes raisons de commander @, des doutes subsistent quant au moment choisi.|[Попри] вагомі підстави замовити @, щодо вибору часу все ще є сумніви.|[Несмотря] на веские основания заказать @, выбор момента по-прежнему вызывает сомнения.
`);
  const sentences = [];
  const grammar = [];
  const clear = value => value.replace(/[\[\]]/g,'');
  patterns.forEach(([lv, concept, ...templates], j) => {
    const candidates = objects.filter(x => j < 25 || ![ 'Matlaging', 'Baking', 'Restaurant'].includes(x.cat));
    for (let i=0; i<44; i++) {
      const item = candidates[(i*7 + j*11) % candidates.length];
      const full = expand(templates, item.object);
      sentences.push({id:`s8_${j}_${i}`, lv:+lv, cat:item.cat, ...parallel(full.map(clear))});
      if (i<20) {
        grammar.push({id:`g8_${j}_${i}`, lv:+lv, cat:item.cat, concept, prompt:parallel(full.map(s=>s.replace(/\[[^\]]+\]/,'_____'))), ...parallel(full.map(s=>s.match(/\[([^\]]+)\]/)[1])), note:parallel(full.map(clear))});
      }
    }
  });

  // Reading and dialogue scenes share a topic, but provide separate prompts and tasks.
  // Each scene has ten editions with different objects, balanced across interests.
  const scenes = [
    {level:0, topic:'Matlaging', select:[0,1,2,4,6,8,12,18,20,28], data:`
På markedet|At the market|Au marché|На ринку|На рынке
Iben går på markedet med en venn. De vil kjøpe @. De betaler kontant. Så går de hjem.|Iben goes to the market with a friend. They want to buy @. They pay in cash. Then they go home.|Iben va au marché avec un ami. Ils veulent acheter @. Ils paient en espèces. Puis ils rentrent.|Ібен іде на ринок із другом. Вони хочуть купити @. Вони платять готівкою. Потім ідуть додому.|Ибен идёт на рынок с другом. Они хотят купить @. Они платят наличными. Потом идут домой.
Hva vil de kjøpe?|What do they want to buy?|Que veulent-ils acheter ?|Що вони хочуть купити?|Что они хотят купить?
Hei! Hva vil du ha?|Hello! What would you like?|Bonjour ! Qu’est-ce que vous voulez ?|Добрий день! Що ви бажаєте?|Здравствуйте! Что вы хотите?
Kan jeg få @, takk?|Could I have @, please?|Je voudrais @, s’il vous plaît.|Можна мені @, будь ласка?|Можно мне @, пожалуйста?
Ja. Vil du ha en pose?|Yes. Would you like a bag?|Oui. Voulez-vous un sac ?|Так. Вам пакет?|Да. Вам пакет?
Nei takk, jeg har en veske.|No, thanks. I have a bag.|Non merci, j’ai un sac.|Ні, дякую, у мене є сумка.|Нет, спасибо, у меня есть сумка.
Hva ber kunden først om?|What does the customer ask for first?|Que demande d’abord le client ?|Що спочатку просить покупець?|Что сначала просит покупатель?
`},
    {level:0, topic:'Tegning', filter:['Tegning','Maling','Håndarbeid'], data:`
I klasserommet|In the classroom|En classe|У класі|В классе
Ada er tidlig ute. Hun sitter ved vinduet og ser etter @. Det ligger mange ting på bordet. Læreren hjelper henne.|Ada is early. She is sitting by the window and looking for @. There are lots of things on the table. The teacher helps her.|Ada est en avance. Elle est assise près de la fenêtre et cherche @. Il y a beaucoup de choses sur la table. Le professeur l’aide.|Ада прийшла рано. Вона сидить біля вікна й шукає @. На столі багато речей. Учитель їй допомагає.|Ада пришла рано. Она сидит у окна и ищет @. На столе много вещей. Учитель ей помогает.
Hva ser Ada etter?|What is Ada looking for?|Que cherche Ada ?|Що шукає Ада?|Что ищет Ада?
Har du @?|Do you have @?|Tu as @ ?|У тебе є така річ: @?|У тебя есть такая вещь: @?
Ja, det har jeg. Vil du låne det?|Yes, I do. Would you like to borrow it?|Oui. Tu veux l’emprunter ?|Так. Хочеш позичити?|Да. Хочешь взять на время?
Gjerne! Du får det tilbake etter timen.|Yes, please! I’ll give it back after class.|Oui, merci ! Je te le rends après le cours.|Так, дякую! Поверну після уроку.|Да, спасибо! Верну после урока.
Hva vil den første eleven låne?|What does the first student want to borrow?|Que veut emprunter le premier élève ?|Що хоче позичити перший учень?|Что хочет одолжить первый ученик?
`},
    {level:1, topic:'Restaurant', filter:['Restaurant'], data:`
To forskjellige bord|Two different tables|Deux tables différentes|Два різні столики|Два разных столика
Mina sitter ved vinduet. Da kelneren kommer, bestiller hun @. Fra vinduet ser hun at det har begynt å regne. Hun blir sittende til regnet har gitt seg.|Mina sits by the window. When the waiter comes, she orders @. From the window she sees that it has started raining. She stays until the rain stops.|Mina est assise près de la fenêtre. Quand le serveur arrive, elle commande @. Par la fenêtre, elle voit qu’il a commencé à pleuvoir. Elle reste jusqu’à la fin de l’averse.|Міна сидить біля вікна. Коли підходить офіціант, вона замовляє @. З вікна видно, що почався дощ. Вона залишається, доки дощ не вщухне.|Мина сидит у окна. Когда подходит официант, она заказывает @. Из окна она видит, что пошёл дождь. Она остаётся, пока дождь не прекратится.
Hva bestiller Mina?|What does Mina order?|Que commande Mina ?|Що замовляє Міна?|Что заказывает Мина?
Har du sett på menyen?|Have you looked at the menu?|Vous avez regardé le menu ?|Ви вже переглянули меню?|Вы уже посмотрели меню?
Ja. Jeg tar @.|Yes. I’ll have @.|Oui. Je prendrai @.|Так. Я візьму @.|Да. Я возьму @.
Skal jeg ta med regningen med en gang?|Shall I bring the bill straight away?|Je vous apporte l’addition tout de suite ?|Принести рахунок одразу?|Принести счёт сразу?
Nei takk, vi har god tid.|No, thanks. We’re in no hurry.|Non merci, nous avons le temps.|Ні, дякую, ми не поспішаємо.|Нет, спасибо, мы не спешим.
Hva skal kelneren ta med først?|What should the waiter bring first?|Que doit apporter le serveur d’abord ?|Що офіціант має принести спочатку?|Что официант должен принести сначала?
`},
    {level:1, topic:'Friluftsliv', filter:['Friluftsliv'], data:`
Klar for tur|Ready to go hiking|Prêts à partir en randonnée|Готові до походу|Готовы к походу
Sofia og Lina skal gå opp til en hytte. Før de drar, sjekker de været og pakker @. De avtaler å snu hvis stien blir glatt. Begge vil være tilbake før det blir mørkt.|Sofia and Lina are hiking up to a cabin. Before they leave, they check the weather and pack @. They agree to turn back if the trail gets slippery. Both want to be back before dark.|Sofia et Lina vont monter jusqu’à un refuge. Avant de partir, elles vérifient la météo et emportent @. Elles décident de faire demi-tour si le sentier devient glissant. Elles veulent toutes les deux être de retour avant la nuit.|Софія та Ліна йдуть до гірської хатини. Перед виходом вони перевіряють прогноз і пакують @. Вони домовляються повернутися, якщо стежка стане слизькою. Обидві хочуть повернутися до темряви.|София и Лина идут к горной хижине. Перед выходом они проверяют прогноз и берут @. Они решают повернуть назад, если тропа станет скользкой. Обе хотят вернуться до темноты.
Hva pakker de før de drar?|What do they pack before they leave?|Qu’emportent-elles avant de partir ?|Що вони пакують перед виходом?|Что они берут перед выходом?
Kan du pakke @ før vi går?|Could you pack @ before we go?|Tu peux prendre @ avant qu’on parte ?|Можеш спакувати @ перед виходом?|Можешь взять @ перед выходом?
Ja. Trenger vi mat også?|Sure. Do we need food as well?|Oui. On a aussi besoin de nourriture ?|Так. Їжа теж потрібна?|Да. Еда тоже нужна?
Ja, men jeg har allerede pakket maten.|Yes, but I’ve already packed the food.|Oui, mais j’ai déjà préparé le repas.|Так, але я вже спакувала їжу.|Да, но я уже упаковала еду.
Da kan vi gå så snart jeg er klar.|Then we can go as soon as I’m ready.|Alors on pourra partir dès que je serai prête.|Тоді зможемо вирушати, щойно я буду готова.|Тогда можно идти, как только я буду готова.
Hva blir den andre turgåeren bedt om å pakke?|What is the second hiker asked to pack?|Que demande-t-on à la deuxième randonneuse d’emporter ?|Що просять спакувати другу учасницю походу?|Что просят взять вторую участницу похода?
`},
    {level:2, topic:'Teknologi', filter:['Teknologi','Fotografi'], data:`
Glemt på kafé|Left at the café|Oublié au café|Забуте в кафе|Забытое в кафе
Noah er på vei hjem da han oppdager at han har glemt @. Han ringer kafeen og beskriver hvor han satt. En ansatt finner det han leter etter, men ber ham komme innom med legitimasjon.|Noah is on his way home when he realises he has left @ behind. He calls the café and describes where he was sitting. An employee finds the item, but asks him to come in with proof of identity.|Noah rentre chez lui quand il se rend compte qu’il a oublié @. Il appelle le café et décrit l’endroit où il était assis. Une employée retrouve l’objet, mais lui demande de passer avec une pièce d’identité.|Дорогою додому Ноа помічає, що забув @. Він телефонує до кафе й описує, де сидів. Працівниця знаходить річ, але просить прийти з посвідченням особи.|По дороге домой Ноа замечает, что забыл @. Он звонит в кафе и описывает, где сидел. Сотрудница находит вещь, но просит прийти с удостоверением личности.
Hva har Noah glemt?|What did Noah leave behind?|Qu’est-ce que Noah a oublié ?|Що забув Ноа?|Что забыл Ноа?
Hei, jeg tror jeg glemte @ hos dere.|Hello, I think I left @ at your café.|Bonjour, je crois que j’ai oublié @ chez vous.|Добрий день, здається, я забув у вас @.|Здравствуйте, кажется, я забыл у вас @.
Hvor satt du?|Where were you sitting?|Où étiez-vous assis ?|Де ви сиділи?|Где вы сидели?
Ved vinduet. Jeg kan komme tilbake etter jobb.|By the window. I can come back after work.|Près de la fenêtre. Je peux repasser après le travail.|Біля вікна. Можу зайти після роботи.|У окна. Могу зайти после работы.
Vi har åpent til åtte. Jeg legger det til side for deg.|We’re open until eight. I’ll set it aside for you.|Nous sommes ouverts jusqu’à huit heures. Je vous le mets de côté.|Ми працюємо до восьмої. Я відкладу для вас цю річ.|Мы работаем до восьми. Я отложу для вас эту вещь.
Hva ringer kunden om?|What is the customer calling about?|Pour quel objet le client appelle-t-il ?|З приводу якої речі телефонує клієнт?|По поводу какой вещи звонит клиент?
`},
    {level:2, topic:'Tegning', filter:['Tegning','Maling','Håndarbeid'], data:`
Annonse på nett|The online listing|L’annonce en ligne|Оголошення в інтернеті|Объявление в интернете
Amira har funnet @ i en bruktannonse. Bildet er uklart, så hun ber selgeren om et nytt. Da selgeren svarer, ser hun at beskrivelsen stemmer. Hun avtaler å hente varen på lørdag.|Amira has found @ in a second-hand listing. The picture is unclear, so she asks the seller for a new one. When the seller replies, she sees that the description is accurate. She arranges to collect the item on Saturday.|Amira a trouvé @ dans une annonce d’occasion. La photo est floue, alors elle en demande une autre au vendeur. Lorsqu’il répond, elle constate que la description est exacte. Elle convient de venir chercher l’objet samedi.|Аміра знайшла @ в оголошенні про продаж уживаних речей. Фото нечітке, тому вона просить продавця надіслати інше. Після відповіді вона бачить, що опис точний. Вона домовляється забрати річ у суботу.|Амира нашла @ в объявлении о продаже подержанных вещей. Снимок нечёткий, поэтому она просит продавца прислать другой. Когда он отвечает, она убеждается, что описание верно. Она договаривается забрать вещь в субботу.
Hva vil Amira kjøpe brukt?|What does Amira want to buy second-hand?|Qu’est-ce qu’Amira veut acheter d’occasion ?|Що Аміра хоче купити вживаним?|Что Амира хочет купить с рук?
Jeg så at du selger @. Er annonsen fortsatt aktuell?|I saw that you were selling @. Is it still available?|J’ai vu que vous vendiez @. L’annonce est-elle toujours d’actualité ?|Я бачу, що ви продаєте @. Оголошення ще актуальне?|Я вижу, что вы продаёте @. Объявление ещё актуально?
Ja, men noen andre vurderer også å kjøpe.|Yes, but someone else is also thinking about buying it.|Oui, mais une autre personne envisage aussi de l’acheter.|Так, але ще одна людина думає купити.|Да, но ещё один человек думает купить.
Kan vi avtale at jeg svarer innen i kveld?|Could we agree that I’ll let you know by this evening?|Puis-je vous donner ma réponse d’ici ce soir ?|Можна я дам відповідь до вечора?|Можно я дам ответ до вечера?
Det går fint. Send en melding når du har bestemt deg.|That’s fine. Send me a message once you’ve decided.|Ça marche. Envoyez-moi un message quand vous aurez décidé.|Домовилися. Напишіть, коли вирішите.|Договорились. Напишите, когда решите.
Hva gjelder annonsen?|What item is listed for sale?|Quel objet est vendu dans l’annonce ?|Що продають в оголошенні?|Что продают в объявлении?
`},
    {level:3, topic:'Teknikk', filter:['Teknikk'], data:`
Låne eller eie?|Borrow or own?|Emprunter ou acheter ?|Позичати чи купувати?|Одолжить или купить?
Verkstedgruppen trenger @ til et engangsprosjekt. En frivillig foreslår å kjøpe det, siden det kan være nyttig senere. Koordinatoren er skeptisk: lageret er allerede fullt av utstyr ingen lenger bruker. Gruppen bestemmer seg for å undersøke utlån før de bestiller noe.|The workshop group needs @ for a one-off project. A volunteer suggests buying it because it might come in handy later. The coordinator is sceptical: the storeroom is already full of equipment nobody uses any more. The group decides to look into borrowing before ordering anything.|Le groupe de l’atelier doit se procurer @ pour un projet ponctuel. Une bénévole propose de l’acheter, car l’objet pourrait servir plus tard. Le coordinateur est sceptique : la réserve déborde déjà de matériel inutilisé. Le groupe décide d’étudier la possibilité d’un prêt avant de commander quoi que ce soit.|Майстерні потрібно дістати @ для разового проєкту. Волонтерка пропонує купити цю річ, бо вона може знадобитися пізніше. Координатор сумнівається: на складі вже повно спорядження, яким ніхто не користується. Група спочатку з’ясує, чи можна взяти річ у когось на час.|Мастерской нужно достать @ для разового проекта. Волонтёр предлагает купить эту вещь: она может пригодиться позже. Координатор сомневается: склад уже полон ненужного оборудования. Группа сначала узнает, можно ли взять вещь у кого-нибудь на время.
Hvilket utstyr er det uenighet om?|What equipment are they discussing?|De quel matériel est-il question ?|Яке обладнання обговорюють?|Какое оборудование обсуждают?
Hvorfor skal vi kjøpe @ når vi bare trenger det én gang?|Why should we buy @ when we only need it once?|Pourquoi acheter @ alors que nous n’en avons besoin qu’une fois ?|Навіщо купувати @, якщо це потрібно лише раз?|Зачем покупать @, если это нужно всего один раз?
Hvis vi låner fra naboen, må vi tilpasse oss tidspunktet deres.|If we borrow it from next door, we’ll have to work around their schedule.|Si nous l’empruntons aux voisins, nous devrons nous adapter à leurs horaires.|Якщо позичимо в сусідів, доведеться підлаштуватися під їхній графік.|Если возьмём у соседей, придётся подстроиться под их график.
Jeg kan sjekke om det passer denne uka.|I can check whether this week works for them.|Je peux vérifier si cela leur convient cette semaine.|Я можу уточнити, чи їм зручно цього тижня.|Я могу уточнить, удобно ли им на этой неделе.
Greit. Hvis ikke får vi vurdere å kjøpe.|All right. If not, we’ll consider buying it.|D’accord. Sinon, nous envisagerons un achat.|Гаразд. Якщо ні, подумаємо про купівлю.|Хорошо. Если нет, подумаем о покупке.
Hvilket utstyr kan de tenke seg å låne?|What equipment might they borrow?|Quel matériel pourraient-ils emprunter ?|Яке обладнання вони можуть взяти на час?|Какое оборудование они могут взять на время?
`},
    {level:3, topic:'Transport', filter:['Transport','Sport','Ski'], data:`
Sporbar kvalitet|Traceable quality|Une qualité vérifiable|Якість, яку можна перевірити|Качество, которое можно проверить
Da klubben annonserte at den ville kjøpe @, svarte en leverandør med et svært rimelig tilbud. Styret merket seg imidlertid at garantivilkårene var uklare. De ba derfor om dokumentasjon før de sammenlignet prisen med andre tilbud.|When the club announced that it intended to buy @, a supplier replied with a very low quote. The committee noticed, however, that the warranty terms were unclear. It therefore asked for documentation before comparing the price with other quotes.|Lorsque le club a annoncé son intention d’acheter @, un fournisseur a proposé un prix très bas. Le comité a toutefois relevé que les conditions de garantie étaient floues. Il a donc demandé des justificatifs avant de comparer les prix.|Коли клуб заявив, що хоче купити @, постачальник запропонував дуже низьку ціну. Проте правління помітило, що умови гарантії нечіткі. Тому воно запитало документи, перш ніж порівнювати ціни.|Когда клуб объявил, что хочет купить @, поставщик предложил очень низкую цену. Однако правление заметило, что условия гарантии неясны. Поэтому оно запросило документы, прежде чем сравнивать цены.
Hva gjelder tilbudet?|What is the quote for?|Sur quel article porte le devis ?|Якого товару стосується пропозиція?|Какого товара касается предложение?
Vi har fått tilbud om å kjøpe @ til halv pris.|We’ve had an offer to buy @ at half price.|On nous propose d’acheter @ à moitié prix.|Нам пропонують купити @ за пів ціни.|Нам предлагают купить @ за полцены.
Hvilken garanti følger med?|What warranty comes with it?|Quelle garantie est incluse ?|Яка на це гарантія?|Какая на это гарантия?
Det står ikke i tilbudet. Jeg ber om skriftlig bekreftelse.|The quote doesn’t say. I’ll ask for written confirmation.|Le devis ne le précise pas. Je vais demander une confirmation écrite.|У пропозиції цього немає. Попрошу підтвердження в письмовій формі.|В предложении этого нет. Попрошу письменное подтверждение.
God idé. Da har vi noe konkret å sammenligne.|Good idea. Then we’ll have something concrete to compare.|Bonne idée. Nous aurons alors des éléments concrets à comparer.|Гарна думка. Тоді матимемо що порівнювати.|Хорошая мысль. Тогда будет что сравнивать.
Hva vurderer de å kjøpe på tilbud?|What are they considering buying on offer?|Quel article envisagent-ils d’acheter à prix réduit ?|Що вони розглядають можливість купити зі знижкою?|Что они собираются купить со скидкой?
`},
    {level:4, topic:'Akademisk engelsk', filter:['Akademisk engelsk','Fotografi','Teknologi','Medisin'], data:`
Hva kan vi dokumentere?|What can we document?|Que pouvons-nous documenter ?|Що можна підтвердити документами?|Что можно подтвердить документами?
Prosjektgruppen ba om å få se @ før de godkjente utstillingen. Kuratoren sa at det ville forsinke åpningen, men erkjente at de besøkende måtte kunne skille det som var dokumentert, fra det som bare ble antatt. Utstillingen åpnet som planlagt med en foreløpig merknad, og gruppen fortsatte undersøkelsen.|The project team asked to see @ before approving the exhibition. The curator said this would delay the opening, but acknowledged that visitors needed to distinguish documented facts from assumptions. The exhibition opened on schedule with a provisional note, and the team continued its investigation.|L’équipe de projet a demandé à voir @ avant de valider l’exposition. La commissaire a estimé que cela retarderait l’ouverture, mais a reconnu que le public devait pouvoir distinguer les faits documentés des hypothèses. L’exposition a ouvert à la date prévue avec une note provisoire, et l’équipe a poursuivi ses recherches.|Проєктна група попросила показати @, перш ніж затвердити виставку. Кураторка сказала, що це затримає відкриття, але визнала, що відвідувачі мають відрізняти підтверджені факти від припущень. Виставку відкрили вчасно з тимчасовим поясненням, а група продовжила дослідження.|Проектная группа попросила показать @, прежде чем утвердить выставку. Куратор сказала, что это задержит открытие, но признала, что посетители должны отличать подтверждённые факты от предположений. Выставка открылась вовремя с временным примечанием, а группа продолжила исследование.
Hva ba gruppen om å få se?|What did the team ask to see?|Qu’est-ce que l’équipe a demandé à voir ?|Що група попросила показати?|Что группа попросила показать?
Kan vi få se @ før vi avslutter vurderingen?|Could we see @ before we conclude our review?|Pourrions-nous voir @ avant de conclure notre examen ?|Чи можемо ми побачити @ перед завершенням розгляду?|Можем ли мы увидеть @ до завершения рассмотрения?
Bare hvis vi får tillatelse til å vise det. Rekker vi å vente?|Only if we’re granted permission to show it. Can we afford to wait?|Seulement si nous obtenons l’autorisation de le montrer. Pouvons-nous nous permettre d’attendre ?|Лише якщо нам дозволять це показати. Чи можемо ми зачекати?|Только если нам разрешат это показать. Можем ли мы подождать?
Vi kan publisere en foreløpig vurdering med et tydelig forbehold.|We can publish a provisional assessment with an explicit caveat.|Nous pouvons publier une évaluation provisoire assortie d’une réserve explicite.|Можемо опублікувати попередню оцінку з чітким застереженням.|Мы можем опубликовать предварительную оценку с ясной оговоркой.
Det gjør vi, så lenge vi oppgir hva som fortsatt må undersøkes.|Let’s do that, provided we specify what still needs to be verified.|Faisons-le, à condition de préciser ce qui doit encore être vérifié.|Так і зробімо, якщо зазначимо, що ще треба перевірити.|Так и сделаем, если укажем, что ещё предстоит проверить.
Hva vil gruppen undersøke før den avslutter vurderingen?|What does the team want to inspect before finishing the review?|Que souhaite examiner l’équipe avant de conclure ?|Що група хоче оглянути перед завершенням розгляду?|Что группа хочет осмотреть до завершения рассмотрения?
`},
    {level:5, topic:'Forretninger', filter:['Teknologi','Fotografi','Teknikk'], data:`
En tilsynelatende besparelse|An apparent saving|Une économie apparente|Позірна економія|Кажущаяся экономия
Et utvalg ønsker å kjøpe @ på en rammeavtale. I saksframlegget regnes alle kostnader etter første år som uvesentlige, en avgrensning som gir en presis, men smal beregning. En innvending er at kostnadene bare er utsatt. På den andre siden ville det vært like misvisende å føre usikre utgifter som sikre. Utvalget bestiller derfor to regnestykker med ulike forutsetninger og utsetter vedtaket til begge er tilgjengelige.|A committee wants to buy @ under a framework agreement. Its briefing treats every cost after the first year as immaterial, a choice that yields a precise but narrowly scoped estimate. One objection is that the costs have merely been deferred. Conversely, presenting uncertain expenditure as guaranteed would be equally misleading. The committee therefore commissions two estimates with different assumptions and defers its decision until both are available.|Un comité souhaite acheter @ dans le cadre d’un accord-cadre. Le dossier traite comme négligeables tous les coûts postérieurs à la première année, un choix qui aboutit à un chiffrage précis mais de portée limitée. Selon une objection, ces coûts sont simplement différés. À l’inverse, présenter comme certaines des dépenses hypothétiques serait tout aussi trompeur. Le comité commande donc deux estimations fondées sur des hypothèses distinctes et reporte sa décision.|Комітет хоче купити @ за рамковою угодою. У доповідній записці всі витрати після першого року вважають несуттєвими, тому розрахунок точний, але вузький. Критики вважають, що витрати просто відкладено. Водночас подавати невизначені видатки як гарантовані було б так само оманливо. Тож комітет замовляє два розрахунки з різними припущеннями й відкладає рішення.|Комитет хочет купить @ по рамочному соглашению. В докладе все расходы после первого года считаются несущественными, поэтому расчёт точен, но охватывает лишь часть затрат. Критики считают, что расходы просто отложены. В то же время представлять неопределённые расходы как гарантированные было бы столь же ошибочно. Комитет заказывает два расчёта с разными допущениями и откладывает решение.
Hvilken anskaffelse vurderer utvalget?|What purchase is the committee considering?|Quel achat le comité envisage-t-il ?|Яку закупівлю розглядає комітет?|Какую закупку рассматривает комитет?
Vi kan kjøpe @ til en tilsynelatende lav pris. Men er hele levetiden med i beregningen?|We could buy @ at an apparently low price. But does the estimate cover its entire service life?|Nous pourrions acheter @ à un prix apparemment bas. Mais le calcul couvre-t-il l’intégralité de la durée de vie ?|Можемо придбати @ за начебто низькою ціною. Але чи враховано весь термін служби?|Можно приобрести @ по низкой на первый взгляд цене. Но охватывает ли расчёт весь срок службы?
Bare kostnadene vi kan anslå med rimelig sikkerhet. Et usikkert tall kan gi et falskt inntrykk av presisjon.|Only the costs we can estimate with reasonable confidence. An uncertain figure can imply a spurious degree of precision.|Seulement les coûts que nous pouvons estimer avec une fiabilité raisonnable. Un chiffre incertain peut donner une fausse impression de précision.|Лише витрати, які можемо оцінити з достатньою впевненістю. Непевна цифра може створити хибне враження точності.|Только расходы, которые можно оценить с достаточной уверенностью. Неточная цифра может создать ложное впечатление точности.
Likevel er det forskjell på å angi en usikker kostnad og å utelate den helt.|Even so, stating an uncertain cost differs from leaving it out entirely.|Il y a néanmoins une différence entre signaler un coût incertain et l’omettre entièrement.|Проте зазначити невизначену суму і зовсім її не врахувати — різні речі.|Но указать неопределённую сумму и полностью её исключить — разные вещи.
Da bør vi oppgi et intervall og forklare hvilke antakelser som driver resultatet.|Then we should give a range and explain which assumptions drive the outcome.|Nous devrions alors indiquer une fourchette et expliquer quelles hypothèses déterminent le résultat.|Тоді варто вказати діапазон і пояснити, які припущення визначають результат.|Тогда стоит указать диапазон и объяснить, какие допущения определяют результат.
Hvilket kjøp utløste diskusjonen om kostnader?|Which purchase prompted the discussion about costs?|Quel achat a déclenché la discussion sur les coûts ?|Яка закупівля спричинила обговорення витрат?|Какая закупка вызвала обсуждение расходов?
`},
    {level:5, topic:'Historie', filter:['Instrumenter','Fotografi','Maling','Håndarbeid'], data:`
Gjenstand eller fortelling?|Object or narrative?|Objet ou récit ?|Предмет чи оповідь?|Предмет или повествование?
Museet vil stille ut @ som et eksempel på lokal håndverkstradisjon. Etiketten omtaler eierskapet som sikkert, selv om det eldste belegget bare er en håndskrevet lapp. Hvis lappen gjengir en senere antakelse, kan museet ha forvekslet opphav med tilskrivning. Kuratoren vil likevel beholde fortellingen. Hun foreslår å oppgi hvor opplysningen kommer fra og la leseren forstå hvor mye vekt den tåler.|The museum intends to exhibit @ as an example of a local craft tradition. Its label treats ownership as established, although the earliest evidence is merely a handwritten note. If that note records a later assumption, the museum may have mistaken an attribution for provenance. The curator would nevertheless retain the story. She proposes identifying the source and leaving readers to judge how much weight it can bear.|Le musée compte exposer @ comme exemple d’un savoir-faire local. Le cartel présente la propriété comme établie, alors que le plus ancien témoignage se résume à un billet manuscrit. Si celui-ci reprend une supposition tardive, le musée pourrait avoir confondu attribution et provenance. La commissaire souhaite néanmoins conserver le récit en indiquant la source et en laissant le public en apprécier la portée.|Музей планує виставити @ як приклад місцевої ремісничої традиції. Етикетка подає відомості про власника як встановлені, хоча найдавнішим доказом є лише рукописна записка. Якщо записка відтворює пізніше припущення, музей міг сплутати приписуване походження з доведеним. Кураторка все ж хоче зберегти оповідь, назвати джерело й дати читачеві оцінити його вагу.|Музей намерен выставить @ как пример местной ремесленной традиции. Этикетка представляет сведения о владельце как установленные, хотя самое раннее свидетельство — лишь рукописная записка. Если записка передаёт более позднее предположение, музей мог принять приписываемое происхождение за достоверное. Куратор всё же хочет сохранить рассказ, указать источник и дать читателю оценить его вес.
Hvilken gjenstand vil museet stille ut?|What object does the museum plan to exhibit?|Quel objet le musée compte-t-il exposer ?|Який предмет музей планує виставити?|Какой предмет музей намерен выставить?
Hvis vi stiller ut @ med denne teksten, framstår eierhistorikken som dokumentert.|If we display @ with this label, its ownership history will appear settled.|Si nous exposons @ avec ce cartel, l’historique de propriété semblera établi.|Якщо ми виставимо @ з цією етикеткою, історія володіння здаватиметься доведеною.|Если мы выставим @ с этой этикеткой, история владения покажется установленной.
Å fjerne historien fullstendig vil også skjule hvordan gjenstanden ble forstått lokalt.|Removing the story altogether would also obscure how the object was understood locally.|Supprimer le récit ferait aussi disparaître la manière dont l’objet était perçu localement.|Повне вилучення оповіді також приховає те, як предмет сприймали на місці.|Полное удаление рассказа также скроет то, как предмет воспринимали на месте.
Kan vi gjengi historien som en tolkning og oppgi kilden?|Could we present the account as an interpretation and identify its source?|Pourrions-nous donner le récit comme une interprétation et en indiquer la source ?|Можемо подати оповідь як тлумачення й назвати джерело?|Можем изложить рассказ как интерпретацию и указать источник?
Ja. Da kan leseren se både hva vi vet, og hvordan vi har kommet dit.|Yes. That lets readers see both what we know and how we came to know it.|Oui. Le public pourra ainsi voir ce que nous savons et comment nous le savons.|Так. Тоді читач побачить і те, що ми знаємо, і те, звідки ми це знаємо.|Да. Тогда читатель увидит и то, что мы знаем, и то, откуда мы это знаем.
Hvilken gjenstand diskuterer kuratorene?|What object are the curators discussing?|De quel objet les commissaires discutent-ils ?|Який предмет обговорюють куратори?|Какой предмет обсуждают кураторы?
`}
  ];
  // At higher levels, ask for a conclusion or implication in the text.
  const inference = {
    6:`
Hvorfor vil koordinatoren undersøke utlån først?|Why does the coordinator want to check borrowing options first?|Pourquoi le coordinateur veut-il d’abord envisager un prêt ?|Чому координатор спочатку хоче з’ясувати, чи можна позичити обладнання?|Почему координатор сначала хочет узнать, можно ли взять оборудование на время?
Gruppen trenger utstyret én gang og har allerede mye ubrukt utstyr.|The group needs it only once and already has a lot of unused equipment.|Le groupe n’en a besoin qu’une fois et possède déjà beaucoup de matériel inutilisé.|Річ потрібна лише раз, а на складі вже багато невикористаного обладнання.|Вещь нужна один раз, а на складе уже много неиспользуемого оборудования.
En leverandør har tilbudt gratis levering.|A supplier has offered free delivery.|Un fournisseur a proposé la livraison gratuite.|Постачальник запропонував безкоштовну доставку.|Поставщик предложил бесплатную доставку.
De må vente til verkstedet åpner igjen.|They have to wait for the workshop to reopen.|Ils doivent attendre la réouverture de l’atelier.|Вони мають дочекатися відкриття майстерні.|Нужно дождаться, пока мастерская снова откроется.
Ingen av de frivillige vil delta.|None of the volunteers wants to take part.|Aucun bénévole ne souhaite participer.|Ніхто з волонтерів не хоче брати участі.|Никто из волонтёров не хочет участвовать.
`,
    7:`
Hvorfor ber styret om dokumentasjon?|Why does the committee request documentation?|Pourquoi le comité demande-t-il des justificatifs ?|Чому правління просить документи?|Почему правление просит документы?
For å kunne sammenligne tilbudene med klare garantivilkår.|To compare the offers with clear warranty terms.|Pour comparer les offres en connaissant les conditions de garantie.|Щоб порівняти пропозиції з урахуванням чітких умов гарантії.|Чтобы сравнить предложения с учётом ясных условий гарантии.
For å få leverandøren til å avslå bestillingen.|To make the supplier decline the order.|Pour que le fournisseur refuse la commande.|Щоб постачальник відхилив замовлення.|Чтобы поставщик отказался принять заказ.
For å bestille varen før prisen øker.|To order the item before the price rises.|Pour commander l’article avant la hausse des prix.|Щоб замовити товар до підвищення ціни.|Чтобы заказать товар до повышения цены.
For å dokumentere at tilbudet allerede er akseptert.|To document that the quote has already been accepted.|Pour prouver que le devis a déjà été accepté.|Щоб підтвердити, що пропозицію вже прийнято.|Чтобы подтвердить, что предложение уже принято.
`,
    8:`
Hva oppnår den foreløpige merknaden?|What does the provisional note achieve?|À quoi sert la note provisoire ?|Чого дає змогу досягти тимчасове пояснення?|Что даёт временное примечание?
Utstillingen kan åpne mens usikkerheten fortsatt er synlig.|The exhibition can open while making the uncertainty visible.|L’exposition peut ouvrir tout en signalant l’incertitude.|Виставку можна відкрити, водночас повідомивши про невизначеність.|Выставку можно открыть, при этом указав на неопределённость.
Kuratoren kan legge bort prosjektgruppens vurdering.|The curator can disregard the team’s appraisal.|La commissaire peut écarter l’évaluation de l’équipe.|Кураторка може відмовитися від оцінки групи.|Куратор может отказаться от оценки группы.
Den gjør alle tidligere antakelser til dokumenterte fakta.|It turns all prior assumptions into documented facts.|Elle transforme toutes les hypothèses en faits documentés.|Вона перетворює всі попередні припущення на підтверджені факти.|Она превращает все прежние предположения в подтверждённые факты.
Den flytter ansvaret for undersøkelsen til de besøkende.|It shifts responsibility for the investigation to visitors.|Elle confie au public la responsabilité de l’enquête.|Вона перекладає відповідальність за дослідження на відвідувачів.|Она перекладывает ответственность за исследование на посетителей.
`,
    9:`
Hvilken avveining forklarer de to regnestykkene?|What trade-off explains the two estimates?|Quel arbitrage explique le recours à deux estimations ?|Який компроміс пояснює потребу у двох розрахунках?|Какой компромисс объясняет необходимость двух расчётов?
Å få med mulige kostnader uten å gi dem en sikkerhet de mangler.|Accounting for possible costs without presenting them as certain.|Tenir compte des coûts possibles sans les présenter comme certains.|Урахувати можливі витрати, не подаючи їх як гарантовані.|Учесть возможные расходы, не представляя их гарантированными.
Å velge den korteste avtalen uavhengig av kostnadene.|Choosing the shortest contract regardless of costs.|Choisir le contrat le plus court quel qu’en soit le coût.|Вибрати найкоротшу угоду незалежно від витрат.|Выбрать самый короткий договор независимо от расходов.
Å regne med alle framtidige utgifter som om de allerede er betalt.|Counting all future expenses as though they had already been paid.|Comptabiliser toutes les dépenses futures comme si elles avaient déjà été payées.|Вважати всі майбутні витрати вже сплаченими.|Считать все будущие расходы уже оплаченными.
Å få fram hvilken leverandør som er mest populær.|Showing which supplier is the most popular.|Déterminer quel fournisseur est le plus populaire.|З’ясувати, який постачальник найпопулярніший.|Выяснить, какой поставщик наиболее популярен.
`,
    10:`
Hva skiller kuratorens forslag fra den første etiketten?|How does the curator’s proposal differ from the original label?|En quoi la proposition de la commissaire diffère-t-elle du cartel initial ?|Чим пропозиція кураторки відрізняється від першої етикетки?|Чем предложение куратора отличается от первоначальной этикетки?
Fortellingen beholdes, men grunnlaget for den oppgis tydelig.|The story is retained, and its evidential basis is made explicit.|Le récit est conservé et son fondement documentaire est indiqué.|Оповідь зберігають і чітко вказують, на чому вона ґрунтується.|Рассказ сохраняют и ясно указывают, на чём он основан.
Kilden utelates for at historien skal bli enklere å lese.|The source is omitted to make the story easier to read.|La source est supprimée pour faciliter la lecture.|Джерело вилучають, щоб оповідь було легше читати.|Источник убирают, чтобы рассказ было легче читать.
All omtale av eierskap og opphav fjernes.|Every mention of ownership and origin is removed.|Toute mention de propriété et d’origine est supprimée.|Усі згадки про власника й походження видаляють.|Все упоминания владельца и происхождения удаляют.
Den håndskrevne lappen blir presentert som et endelig bevis.|The handwritten note is presented as conclusive proof.|Le billet manuscrit est présenté comme une preuve définitive.|Рукописну записку подають як остаточний доказ.|Рукописную записку представляют как окончательное доказательство.
`};
  const readings = [], dialogues = [];
  scenes.forEach(({level, topic, select, filter, data}, j) => {
    const choices = (select ? select.map(i => objects[i]) : objects.filter(obj => filter.includes(obj.cat))).slice(0,10);
    choices.forEach(({object, noun}, i) => {
      const [title, passage, readQuestion, ...script] = lines(data).map(row => parallel(expand(row, object)));
      const dialogueQuestion = script.pop();
      const name = parallel(noun);
      const options = choices.filter((_, k) => k!==i).map(x => parallel(x.noun));
      const common = {cat:topic, lv:level, ...name, title, options};
      const higher = inference[j] ? lines(inference[j]).map(parallel) : null;
      const [question, correct, ...lures] = higher || [];
      readings.push({id:`r8_${j}_${i}`, ...common, ...(higher ? {...correct,options:lures} : {}), passage, prompt:question||readQuestion});
      dialogues.push({id:`d8_${j}_${i}`, ...common, turns:script, prompt:dialogueQuestion});
    });
  });

  // Stand-alone scenes cover interests and workplace situations independently of the substitution sets.
  const originals = [
    [0,'Gårdsdyr',`
Morgen i fjøset|Morning in the barn|Matin à l’étable|Ранок у хліві|Утро в хлеву
Mira gir hønene mat. Én høne står ved døra. Mira finner et egg i reiret. Hun tar det med inn.|Mira feeds the hens. One hen is by the door. Mira finds an egg in the nest. She takes it inside.|Mira nourrit les poules. Une poule est près de la porte. Mira trouve un œuf dans le nid. Elle l’emporte à l’intérieur.|Міра годує курей. Одна курка стоїть біля дверей. Міра знаходить яйце в гнізді. Вона забирає його до хати.|Мира кормит кур. Одна курица стоит у двери. Мира находит яйцо в гнезде. Она относит его в дом.
Hva finner Mira?|What does Mira find?|Que trouve Mira ?|Що знаходить Міра?|Что находит Мира?
et egg|an egg|un œuf|яйце|яйцо
en pose|a bag|un sac|сумку|сумку
en nøkkel|a key|une clé|ключ|ключ
en bok|a book|un livre|книжку|книгу
Hva har du i hånden?|What are you holding?|Qu’est-ce que tu tiens ?|Що в тебе в руці?|Что у тебя в руке?
Et egg. Det lå i reiret.|An egg. It was in the nest.|Un œuf. Il était dans le nid.|Яйце. Воно було в гнізді.|Яйцо. Оно было в гнезде.
Vil du ta det med inn?|Will you take it inside?|Tu l’emportes à l’intérieur ?|Віднесеш його до хати?|Отнесёшь его в дом?
Ja, jeg går inn nå.|Yes, I’m going inside now.|Oui, je rentre maintenant.|Так, я вже йду до хати.|Да, я уже иду в дом.
Hva har person 2 i hånden?|What is the second speaker holding?|Que tient la deuxième personne ?|Що друга людина тримає в руці?|Что второй собеседник держит в руке?
`],
    [1,'Håndball',`
Kamp på lørdag|Saturday’s match|Le match de samedi|Суботній матч|Субботний матч
Laget møtes klokka ti ved hallen. Nora skal stå i mål. Hun legger skoene i bagen fredag kveld. Kampen begynner en halvtime etter at laget møtes.|The team is meeting at ten by the sports hall. Nora is playing in goal. She puts her shoes in her bag on Friday evening. The match starts half an hour after the team meets.|L’équipe se retrouve à dix heures devant le gymnase. Nora sera dans les buts. Elle met ses chaussures dans son sac vendredi soir. Le match commence une demi-heure après le rendez-vous.|Команда зустрічається о десятій біля спортзалу. Нора стоятиме на воротах. У п’ятницю ввечері вона кладе взуття в сумку. Матч починається через пів години після збору команди.|Команда встречается в десять у спортзала. Нора будет стоять на воротах. В пятницу вечером она кладёт обувь в сумку. Матч начинается через полчаса после сбора команды.
Når begynner kampen?|When does the match start?|À quelle heure commence le match ?|Коли починається матч?|Когда начинается матч?
klokka halv elleve|at half past ten|à dix heures et demie|о пів на одинадцяту|в половине одиннадцатого
klokka ti|at ten o’clock|à dix heures|о десятій|в десять
klokka halv ti|at half past nine|à neuf heures et demie|о пів на десяту|в половине десятого
klokka elleve|at eleven o’clock|à onze heures|об одинадцятій|в одиннадцать
Når skal vi være ved hallen?|When should we be at the sports hall?|À quelle heure devons-nous être devant le gymnase ?|Коли нам бути біля спортзалу?|Когда нам быть у спортзала?
Klokka ti. Vi varmer opp før kampen.|At ten. We’ll warm up before the match.|À dix heures. On s’échauffe avant le match.|О десятій. Розімнемося перед матчем.|В десять. Разомнёмся перед матчем.
Så kampen starter halv elleve?|So the match starts at half past ten?|Le match commence donc à dix heures et demie ?|Отже, матч починається о пів на одинадцяту?|Значит, матч начинается в половине одиннадцатого?
Ja, det stemmer.|Yes, that’s right.|Oui, c’est ça.|Так, правильно.|Да, верно.
Når starter kampen ifølge dialogen?|When does the match start according to the dialogue?|À quelle heure commence le match d’après le dialogue ?|Коли починається матч за діалогом?|Когда, согласно диалогу, начинается матч?
`],
    [2,'Ridesport',`
En roligere runde|A steadier round|Un tour plus calme|Спокійніше коло|Более спокойный круг
Maia blir ivrig når ponnien ser hinderet. Ponnien øker farten, og Maia mister rytmen. Treneren foreslår at hun går tilbake til trav og rir en stor sirkel før neste forsøk. Da Maia prøver igjen, kommer de inn mot hinderet i jevn fart.|Maia gets excited when her pony sees the jump. The pony speeds up and Maia loses her rhythm. The coach suggests returning to trot and riding a large circle before trying again. On the next attempt, they approach the jump at a steady pace.|Maia s’enthousiasme quand son poney voit l’obstacle. Le poney accélère et Maia perd son rythme. L’entraîneuse lui conseille de repasser au trot et de faire un grand cercle avant de réessayer. À l’essai suivant, ils abordent l’obstacle à une allure régulière.|Мая хвилюється, коли поні бачить перешкоду. Поні прискорюється, і Мая втрачає ритм. Тренерка радить перейти на рись і зробити велике коло перед наступною спробою. Потім вони наближаються до перешкоди в рівному темпі.|Майя волнуется, когда пони видит препятствие. Пони ускоряется, и Майя теряет ритм. Тренер советует перейти на рысь и сделать большой круг перед следующей попыткой. Затем они приближаются к препятствию в ровном темпе.
Hva gjør Maia før neste forsøk?|What does Maia do before the next attempt?|Que fait Maia avant l’essai suivant ?|Що робить Мая перед наступною спробою?|Что делает Майя перед следующей попыткой?
Hun traver i en stor sirkel.|She trots in a large circle.|Elle fait un grand cercle au trot.|Вона їде риссю великим колом.|Она едет рысью по большому кругу.
Hun senker hinderet.|She lowers the jump.|Elle abaisse l’obstacle.|Вона робить перешкоду нижчою.|Она опускает препятствие.
Hun bytter ponni.|She changes ponies.|Elle change de poney.|Вона сідає на іншого поні.|Она меняет пони.
Hun avslutter økten.|She ends the session.|Elle termine la séance.|Вона завершує заняття.|Она заканчивает занятие.
Jeg mistet rytmen da hun satte opp farten.|I lost my rhythm when she sped up.|J’ai perdu le rythme quand elle a accéléré.|Я втратила ритм, коли вона прискорилася.|Я потеряла ритм, когда она ускорилась.
Gå tilbake til trav og ri en stor sirkel.|Come back to trot and ride a large circle.|Repasse au trot et fais un grand cercle.|Перейди на рись і зроби велике коло.|Перейди на рысь и сделай большой круг.
Skal jeg prøve hinderet igjen etterpå?|Should I try the jump again afterwards?|Je retente l’obstacle après ?|Потім ще раз спробувати перешкоду?|Потом снова попробовать препятствие?
Ja, når dere har funnet en jevn rytme.|Yes, once you’ve found a steady rhythm.|Oui, quand vous aurez retrouvé un rythme régulier.|Так, коли знайдете рівний ритм.|Да, когда найдёте ровный ритм.
Hvilken øvelse foreslår treneren først?|Which exercise does the coach suggest first?|Quel exercice l’entraîneuse propose-t-elle d’abord ?|Яку вправу тренерка радить першою?|Какое упражнение тренер советует сначала?
`],
    [3,'Dyr i skogen',`
Spor i nysnøen|Tracks in fresh snow|Des traces dans la neige fraîche|Сліди на свіжому снігу|Следы на свежем снегу
Da de kom til skogkanten, så de en rekke poteavtrykk i snøen. De gikk nesten rett fram, og det var ingen tydelige menneskespor ved siden av. Einar syntes det måtte være en rev. Liv tok et bilde med en pinne som målestokk. Hun påpekte at også en hund kan gå i en rett linje. De bestemte seg for å undersøke avtrykkene nærmere før de bestemte arten.|At the edge of the woods, they saw a line of paw prints in the snow. The tracks ran almost straight, with no obvious human footprints alongside. Einar thought it had to be a fox. Liv took a photo with a stick for scale. She pointed out that a dog can also walk in a straight line. They decided to examine the prints more closely before identifying the species.|À la lisière, ils ont vu une ligne d’empreintes de pattes dans la neige. Elle était presque droite, sans traces de pas humains visibles à côté. Einar a pensé qu’il s’agissait forcément d’un renard. Liv a pris une photo avec un bâton pour donner l’échelle. Elle a rappelé qu’un chien pouvait aussi marcher en ligne droite. Ils ont décidé de mieux examiner les empreintes avant d’identifier l’espèce.|На узліссі вони побачили ряд відбитків лап на снігу. Сліди йшли майже прямо, а поряд не було явних людських слідів. Ейнар вирішив, що це лисиця. Лів зробила фото, поклавши поруч паличку для масштабу. Вона зауважила, що собака теж може йти прямо. Вони вирішили уважніше оглянути відбитки, перш ніж визначати вид.|На опушке они увидели цепочку отпечатков лап на снегу. Следы шли почти прямо, а рядом не было заметных человеческих следов. Эйнар решил, что это лиса. Лив сфотографировала следы с палочкой для масштаба. Она заметила, что собака тоже может идти прямо. Они решили изучить отпечатки внимательнее, прежде чем определять вид.
Hvorfor venter de med å bestemme arten?|Why do they wait before identifying the species?|Pourquoi attendent-ils avant d’identifier l’espèce ?|Чому вони не поспішають визначати вид?|Почему они не спешат определять вид?
Flere dyr kan legge igjen en lignende rekke spor.|More than one animal can leave a similar pattern of tracks.|Plusieurs animaux peuvent laisser une suite de traces semblable.|Кілька різних тварин можуть залишати схожі сліди.|Разные животные могут оставлять похожую цепочку следов.
Sporene var allerede dekket av ny snø.|The tracks were already covered by fresh snow.|Les traces étaient déjà recouvertes de neige fraîche.|Сліди вже засипав новий сніг.|Следы уже занесло свежим снегом.
Det var for mørkt til å ta et bilde.|It was too dark to take a photo.|Il faisait trop sombre pour prendre une photo.|Було надто темно, щоб зробити фото.|Было слишком темно для фотографии.
De hadde bestemt seg for å følge dyret videre.|They had decided to follow the animal.|Ils avaient décidé de suivre l’animal.|Вони вирішили йти за твариною.|Они решили пойти за животным.
Ser du hvor rett den har gått? Jeg tror det er rev.|See how straight it walked? I think it’s a fox.|Tu vois comme la piste est droite ? Je pense que c’est un renard.|Бачиш, як прямо йдуть сліди? Гадаю, це лисиця.|Видишь, как прямо идут следы? Думаю, это лиса.
Det kan være det, men en hund kan gå like rett.|Possibly, but a dog can walk just as straight.|Peut-être, mais un chien peut marcher tout aussi droit.|Можливо, але собака може йти так само прямо.|Возможно, но собака может идти так же прямо.
Hva kan vi sjekke for å være sikrere?|What could we check to be more certain?|Que pourrions-nous vérifier pour en être plus sûrs ?|Що перевірити, щоб бути впевненішими?|Что проверить, чтобы быть увереннее?
La oss se på størrelsen og formen på hver pote.|Let’s look at the size and shape of each print.|Regardons la taille et la forme de chaque empreinte.|Подивімося на розмір і форму кожного відбитка.|Посмотрим на размер и форму каждого отпечатка.
Hva er Livs innvending mot å bestemme arten med en gang?|What is Liv’s objection to identifying the species immediately?|Quelle objection Liv oppose-t-elle à une identification immédiate ?|Чому Лів пропонує не визначати вид одразу?|Почему Лив предлагает не определять вид сразу?
`],
    [4,'Arbeidsliv',`
En tydelig overlevering|A clear handover|Une transmission claire|Чітка передача інформації|Чёткая передача информации
I et øvingsscenario medvirker to team i samme oppdrag. Den første rapporten er detaljert, men gir uklart inntrykk av hva teamet selv har sett. Ved neste gjennomgang skiller deltakerne systematisk mellom observasjoner, opplysninger fra andre og ubesvarte spørsmål. Mottakerteamet kan dermed prioritere hva det trenger å sjekke først.|In a training scenario, two teams are involved in the same assignment. The first report is detailed, but leaves it unclear what the team observed directly. In the next handover, participants explicitly separate observations, information from others and open questions. The receiving team can then prioritise what it needs to check first.|Lors d’un exercice, deux équipes participent à la même mission. Le premier compte rendu est détaillé, mais ne permet pas de savoir clairement ce que l’équipe a elle-même observé. Lors de la transmission suivante, les participants distinguent explicitement les observations, les informations rapportées et les questions en suspens. L’équipe qui prend le relais peut alors définir ses priorités de vérification.|Під час навчального сценарію дві команди виконують спільне завдання. Перша доповідь детальна, але з неї неясно, що команда спостерігала безпосередньо. Під час наступної передачі учасники чітко відділяють власні спостереження від чужих повідомлень і відкритих питань. Команда, яка приймає завдання, може визначити, що перевіряти насамперед.|В учебном сценарии две команды работают над общей задачей. Первый доклад подробен, но неясно, что команда наблюдала непосредственно. При следующей передаче участники разделяют собственные наблюдения, сведения от других и открытые вопросы. Принимающая команда может расставить приоритеты проверки.
Hvilken endring gjør den andre overleveringen tydeligere?|What change makes the second handover clearer?|Qu’est-ce qui rend la deuxième transmission plus claire ?|Яка зміна робить другу передачу чіткішою?|Какое изменение делает вторую передачу яснее?
Det går fram hvor hver opplysning kommer fra.|The source of each piece of information is clear.|La source de chaque information est claire.|Зрозуміло, звідки надійшла кожна відомість.|Понятно, откуда получены сведения.
Rapporten omfatter bare opplysninger begge team allerede kjenner.|The report contains only information both teams already know.|Le rapport se limite aux informations déjà connues des deux équipes.|У звіті є лише інформація, відома обом командам.|В докладе только то, что уже известно обеим командам.
Det første teamet utelater alle usikre opplysninger.|The first team leaves out all uncertain information.|La première équipe omet toutes les informations incertaines.|Перша команда вилучає всі непевні відомості.|Первая команда исключает все неопределённые сведения.
Teamene får mindre tid til å stille spørsmål.|The teams get less time to ask questions.|Les équipes ont moins de temps pour poser des questions.|Команди мають менше часу для запитань.|У команд меньше времени на вопросы.
Vi har tatt med alle opplysningene, men noen av dem kom fra den første meldingen.|We’ve included everything, but some of it came from the initial report.|Nous avons tout inclus, mais certains éléments viennent du premier signalement.|Ми включили всі відомості, але частина з них надійшла в першому повідомленні.|Мы включили все сведения, но часть поступила из первого сообщения.
Kan du merke hva dere selv har observert?|Can you mark what you observed directly?|Pouvez-vous indiquer ce que vous avez observé directement ?|Можеш позначити, що ви спостерігали безпосередньо?|Можешь отметить, что вы наблюдали непосредственно?
Ja. Så lister jeg opp det vi fortsatt trenger å avklare.|Yes. Then I’ll list the points still to be clarified.|Oui. Je noterai ensuite les points qui restent à clarifier.|Так. Потім перелічу те, що ще треба уточнити.|Да. Затем перечислю то, что ещё нужно уточнить.
Fint. Da kan vi prioritere sjekkene våre.|Good. That will help us prioritise our checks.|Parfait. Cela nous aidera à définir nos priorités de vérification.|Добре. Це допоможе нам визначити черговість перевірок.|Хорошо. Это поможет нам расставить приоритеты проверки.
Hva vil mottakerteamet oppnå med endringen?|What does the receiving team want the change to achieve?|Qu’attend de cette modification l’équipe qui prend le relais ?|Чого приймальна команда хоче досягти зміною?|Чего принимающая команда хочет добиться изменением?
`],
    [5,'Akademisk engelsk',`
To måter å lese et nullfunn|Two ways to read a null finding|Deux lectures d’un résultat nul|Два тлумачення нульового результату|Два толкования нулевого результата
En prosjektgruppe finner ingen tydelig forskjell mellom to målinger. Den første utkastversjonen omtaler metodene som likeverdige, men intervallene er brede nok til å romme forskjeller som ville hatt praktisk betydning. Prosjektgruppen omformulerer konklusjonen etter intern gjennomgang. Det de kan si, er at materialet gir begrenset grunnlag for å anslå forskjellens størrelse. En sammenligning av likeverdighet ville kreve en på forhånd fastsatt grense og et design tilpasset det spørsmålet.|A project team finds no clear difference between two measurements. Its initial draft calls the methods equivalent, yet the intervals are wide enough to accommodate differences that would matter in practice. The team rephrases its conclusion after internal review. It can say that the data offer limited grounds for estimating the size of the difference. An equivalence comparison would require a prespecified margin and a design suited to that question.|Une équipe de projet ne relève aucune différence nette entre deux mesures. La première version du rapport qualifie les méthodes d’équivalentes, alors que les intervalles sont assez larges pour inclure des écarts d’importance pratique. Après relecture interne, l’équipe reformule sa conclusion. Les données permettent seulement d’estimer l’écart avec une précision limitée. Une comparaison d’équivalence exigerait une marge définie à l’avance et un protocole adapté à cette question.|Проєктна група не виявила чіткої різниці між двома вимірюваннями. У першій версії звіту методи названі еквівалентними, хоча інтервали досить широкі, щоб охопити практично важливі відмінності. Після внутрішнього перегляду група переформульовує висновок. Дані дають обмежені підстави для оцінки величини різниці. Для перевірки еквівалентності потрібні заздалегідь визначена межа й дизайн, що відповідає цьому питанню.|Проектная группа не обнаружила явной разницы между двумя измерениями. В первом черновике методы названы эквивалентными, хотя интервалы достаточно широки, чтобы включать практически значимые различия. После внутренней проверки группа меняет формулировку вывода. Данные дают ограниченные основания для оценки величины разницы. Проверка эквивалентности потребовала бы заранее заданной границы и соответствующего дизайна.
Hvilken implisitt slutning trekkes tilbake?|What implicit inference is withdrawn?|Quelle inférence implicite est abandonnée ?|Від якого неявного висновку відмовилися?|От какого неявного вывода отказались?
At en uklar forskjell er tilstrekkelig evidens for likeverdighet.|That an inconclusive difference is sufficient evidence of equivalence.|Qu’une différence non concluante constitue une preuve suffisante d’équivalence.|Що відсутність чіткої різниці достатньо підтверджує еквівалентність.|Что отсутствие явной разницы достаточно подтверждает эквивалентность.
At intervallene bør inngå i tolkningen.|That the intervals should inform interpretation.|Que les intervalles doivent éclairer l’interprétation.|Що інтервали слід враховувати під час тлумачення.|Что интервалы следует учитывать при интерпретации.
At størrelsen på en forskjell kan være praktisk viktig.|That the magnitude of a difference can be practically important.|Que l’ampleur d’un écart peut avoir une importance pratique.|Що величина різниці може мати практичне значення.|Что величина различия может иметь практическое значение.
At formålet med sammenligningen påvirker studiedesignet.|That the purpose of the comparison affects the study design.|Que l’objectif de la comparaison influe sur le protocole.|Що мета порівняння впливає на дизайн дослідження.|Что цель сравнения влияет на дизайн исследования.
Vi fant ingen tydelig forskjell. Kan vi skrive at metodene er likeverdige?|We found no clear difference. Can we say the methods are equivalent?|Nous n’avons pas trouvé d’écart net. Pouvons-nous dire que les méthodes sont équivalentes ?|Ми не знайшли чіткої різниці. Чи можна назвати методи еквівалентними?|Мы не нашли явной разницы. Можно ли назвать методы эквивалентными?
Det ville gå lenger enn dataene tillater. Intervallet rommer forskjeller som kan ha praktisk betydning.|That would go beyond the data. The interval includes differences that could matter in practice.|Cela irait au-delà des données. L’intervalle englobe des écarts d’importance pratique possible.|Це виходило б за межі висновків із даних. Інтервал охоплює відмінності, які можуть бути практично важливими.|Это выходило бы за рамки данных. Интервал включает различия, которые могут иметь практическое значение.
Da bør vi beskrive hvor presist vi har anslått forskjellen.|Then we should describe how precisely we estimated the difference.|Nous devrions alors préciser avec quelle exactitude nous avons estimé l’écart.|Тоді варто описати, наскільки точно ми оцінили різницю.|Тогда стоит описать, насколько точно мы оценили разницу.
Ja, og si hva vi måtte undersøke for å besvare et spørsmål om likeverdighet.|Yes, and state what we would need to investigate to answer the equivalence question.|Oui, et préciser ce qu’il faudrait étudier pour répondre à la question de l’équivalence.|Так, і вказати, що слід дослідити, щоб відповісти на питання про еквівалентність.|Да, и указать, что нужно исследовать, чтобы ответить на вопрос об эквивалентности.
Hvilken slutning frarådes i dialogen?|Which inference does the dialogue caution against?|Quelle inférence le dialogue invite-t-il à éviter ?|Від якого висновку застерігає діалог?|От какого вывода предостерегает диалог?
`]
  ];
  originals.forEach(([lv,cat,data],i)=>{
    const [title,passage,readPrompt,answer,a,b,c,turn1,turn2,turn3,turn4,dialoguePrompt]=lines(data).map(parallel);
    const common={...answer,title,cat,lv,options:[a,b,c]};
    readings.push({...common,id:'r8_original_'+i,passage,prompt:readPrompt});
    dialogues.push({...common,id:'d8_original_'+i,turns:[turn1,turn2,turn3,turn4],prompt:dialoguePrompt});
  });

  return {keys, words, sentences, grammar, readings, dialogues};
})();
