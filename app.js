'use strict';
const paths={star:'m12 3 2.8 5.8 6.4.9-4.6 4.5 1 6.4-5.6-3-5.6 3 1-6.4L3.8 9.7l6.4-.9L12 3Z',trophy:'M8 21h8m-4-4v4M7 4h10v7a5 5 0 0 1-10 0V4ZM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4',box:'M7.7 5.8h8.6A3.4 3.4 0 0 1 19.7 9.2v6.6a3.4 3.4 0 0 1-3.4 3.4H7.7a3.4 3.4 0 0 1-3.4-3.4V9.2a3.4 3.4 0 0 1 3.4-3.4ZM9 5.8V4M15 5.8V4M4.3 12.5h5.3m4.8 0h5.3M11 10.7h2a1.1 1.1 0 0 1 1.1 1.1v1.4a1.1 1.1 0 0 1-1.1 1.1h-2a1.1 1.1 0 0 1-1.1-1.1v-1.4a1.1 1.1 0 0 1 1.1-1.1ZM12 12.3v.4',boost:'m4 11 8-7 8 7M4 19l8-7 8 7',music:'M14 4v11a4 4 0 1 1-4-4h1m3-7c1 3 3 5 6 5v3c-2 0-4-1-6-2',users:'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m17 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3a3.5 3.5 0 0 1 0 7',chev:'m9 5 7 7-7 7',plus:'M12 5v14M5 12h14',close:'m6 6 12 12M6 18 18 6',eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',link:'m10 13 4-4m-6 6-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m2 8a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1',wallet:'M3 6h16v13H3zM3 9h18v6h-7v-4h7',chefhat:'M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-3.314-7.247 4 4 0 0 0-7.826 0 4 4 0 0 0-3.314 7.247c.411.197.727.584.727 1.041V20a1 1 0 0 0 1 1ZM6 17h12',info:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM12 16v-4M12 8h.01',refresh:'M23 4v6h-6M20.49 15a9 9 0 1 1-2.12-9.36L23 10',sort:'M7.5 20V5.5M7.5 5.5 4.5 8.5M7.5 5.5l3 3M16.5 4v14.5M16.5 18.5l-3-3M16.5 18.5l3-3',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16.5 16.5 20.5 20.5',bolt:'M13 2 4 14h6l-1 8 9-12h-6l1-8Z',snd:'M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11',mute:'M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5ZM16 9.5l5 5m0-5-5 5'};
const tiktokGlyph='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.65 2h-3.42v13.68a2.82 2.82 0 1 1-2.82-2.82c.3 0 .6.05.88.14V9.53a6.24 6.24 0 1 0 5.36 6.15V8.73a8.06 8.06 0 0 0 4.76 1.56V6.88A4.83 4.83 0 0 1 15.65 2Z"/></svg>';
const gramGlyph='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M73.4 79.9Q81 67 96 67L155 67Q168 67 174.6 78.2L189.9 104.5Q199 120 186.2 132.6L134 184.2Q124 194 114.1 184.1L62.7 132.7Q50 120 59.1 104.5ZM143.5 87Q149 108.5 170.5 114Q149 119.5 143.5 141Q138 119.5 116.5 114Q138 108.5 143.5 87Z" transform="translate(0 -0.53) scale(0.096)"/></svg>';
const icon=(name)=>name==='music'?tiktokGlyph:name==='gram'?gramGlyph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
const webp=name=>'media/'+name+'.webp';
const art=(name,cls='',eager=false)=>'<img class="'+cls+'" src="'+webp(name)+'" alt="" loading="'+(eager?'eager':'lazy')+'" decoding="async">';
const coin=(amt='')=>'<span class="amount"><span class="coin">'+icon('gram')+'</span>'+amt+'<span class="sr-only"> GRAM</span></span>';
const avatar=()=>art('avatar','avatar',true);
const preview=(text,cls='')=>'<button type="button" class="'+cls+'" disabled title="Недоступно в предпросмотре">'+text+'</button>';
const sections=[['tournament','trophy','Турнир'],['cases','box','Кейсы'],['upgrade','boost','Апгрейд'],['tiktok','music','TikTok'],['profile','avatar','Профиль']];
const cards=[['Фьюжн','case-fusion','0.1'],['Печка','case-oven','0.5'],['Вишнёвый','case-strawberry','1'],['Пекарня','case-bakery','2'],['Вулкан','case-volcano','4'],['Фарфор','case-gzhel','6'],['Деревенский','case-village','10'],['Неоновый Повар','case-neon-chef','15'],['Кухня Шефа','case-chef-kitchen','25']];
const winterCases=[
 ['Зимний подарок','case-winter-gift','0.2','webp'],
 ['Снежный дом','case-winter-lodge','2','webp'],
 ['Ледяной король','case-winter-ice','6','webp']
];
const gtaCases=[
 ['GTA VI · Закат','case-gta-sunset','0.3','webp'],
 ['GTA VI · Неон','case-gta-neon','3','webp'],
 ['GTA VI · Вилла','case-gta-villa','9','webp']
];
const newYearCases=[
 ['Хлопушка','case-newyear-popper','0.5','webp'],
 ['Куранты','case-newyear-chimes','5','webp'],
 ['Полночь','case-newyear-midnight','12','webp']
];
const NEW_YEAR_END='2027-01-08T00:00:00Z';
const newYearActive=()=>Date.now()<Date.parse(NEW_YEAR_END);
const caseEnded=key=>gameOnline()?!Object.hasOwn(gameCatalog.cases,key):!newYearActive()&&newYearCases.some(card=>card[1]===key);
const fridayCases=[
 ['Обсидиан','case-friday-obsidian','0.4','webp'],
 ['Красный ценник','case-friday-scarlet','4','webp'],
 ['Золотой люкс','case-friday-gold','10','webp']
];
const freeCases=[
 ['Зелёный бонус','case-free-green','0','webp'],
 ['FREE NFT','case-free-gold','0','webp']
];
const claimedFreeCases=new Set();
const caseImage=([,key,,ext='svg'])=>'media/cases/'+key+'.'+ext;
const CASE_TONES={'case-fusion':'96,150,255','case-oven':'255,140,64','case-strawberry':'255,98,166','case-bakery':'236,168,62','case-volcano':'255,96,40','case-gzhel':'70,128,255','case-village':'126,198,90','case-neon-chef':'184,84,255','case-chef-kitchen':'255,92,112','case-friday-obsidian':'162,103,255','case-friday-scarlet':'255,78,106','case-friday-gold':'250,184,72','case-newyear-popper':'255,112,36','case-newyear-chimes':'255,134,42','case-newyear-midnight':'255,156,52'};
const caseCard=(card,fresh=false,eager=false)=>{
 const [name,key,localPrice]=card;
 const price=gameOnline()&&gameCatalog.cases[key]?String(gameCatalog.cases[key].price/100):localPrice;
 const label=Number(price)>0?coin(price):claimedFreeCases.has(key)?'Открыт':'Бесплатно';
 return '<article class="case"><h2>'+name+'</h2>'
 +'<div class="case-stage"><img class="case-art" src="'+caseImage(card)+'" alt="" loading="'+(eager?'eager':'lazy')+'" decoding="async"></div>'
 +'<div class="case-price">'+label+'</div>'
 +'<a href="#opening" class="case-link" data-case="'+key+'" aria-label="Открыть кейс '+name+'"></a>'
 +(fresh?'<span class="new" aria-hidden="true">NEW</span>':'')+'</article>';
};
const banner=(mode='paid')=>{
 const link=mode==='free';
 const tag=link?'a':'aside';
 return '<'+tag+' class="banner '+(mode==='paid'?'':mode)+'"'
  +(link?' href="#opening" data-case="case-free-gold"':'')+'>'
  +(link?art('free-helmet','',true):'')+(mode==='upgrade'?art('pod-boost-v3'):'')
  +'<div><strong>'+(link?'Бесплатный NFT Кейс':mode==='upgrade'?(tiktokMode?'ChefGift — поднимай до 8!':'ChefGift — поднимай X до ×8!'):'Вам нужно подписаться')+'</strong>'
  +(mode==='paid'?'<p>Новости, раздачи подарков, промокоды на бесплатные кейсы у нас в канале</p>':'')+'</div>'
  +(mode==='paid'?art('crystal'):'')+icon('chev')+'</'+tag+'>';
};
const giftSlugs=["algorithmcup","artisanbrick","astralshard","bdaycandle","berrybox","bigyear","blingbinky","bondedring","bowtie","bunnymuffin","candycane","chillflame","cloverpin","cookieheart","crystalball","cupidcharm","deskcalendar","diamondring","durovscap","durovsglasses","easteregg","electricskull","eternalcandle","eternalrose","evileye","faithamulet","finepen","flyingbroom","freshsocks","gemsignet","genielamp","gingercookie","hangingstar","happybrownie","heartlocket","heroichelmet","hexpot","hoarsehorse","holidaydrink","homemadecake","hypnolollipop","icecream","inputkey","instantramen","intelligencecup","iongem","ionicdryer","jackinthebox","jellybunny","jesterhat","jinglebells","jollychimp","joyfulbundle","khabibspapakha","kissedfrog","libertyfigure","lightsword","lolpop","lootbag","lovecandle","lovepotion","lowrider","luckylocket","lunarsnake","lushbouquet","madpumpkin","magicpotion","mightyarm","minioscar","miragelamp","moneypot","moodpack","moonpendant","moussecake","mythmask","nailbracelet","nekohelmet","partysparkler","perfumebottle","petsnake","plushpepe","poolfloat","preciouspeach","prettyposy","rarebird","recordplayer","resistancedog","restlessjar","sakuraflower","santahat","scaredcat","sharptongue","signetring","skullflower","skystilettos","sleighbell","snakebox","snoopcigar","snoopdogg","snowglobe","snowmittens","spicedwine","springbasket","spyagaric","starnotepad","stellarrocket","surgeboard","swagbag","swisswatch","tamagadget","timelessbook","tophat","toybear","trappedheart","ufcstrike","valentinebox","vicecream","victorymedal","vintagecigar","voodoodoll","westsidesign","whipcupcake","winterwreath","witchhat","xmasstocking"];
// Floor prices in GRAM: Portals snapshot, 29 Nov 2026 (telegram_gifts_portals_floors.txt)
const FLOORS={"plushpepe":6700,"algorithmcup":1690,"heartlocket":1600,"intelligencecup":1430,"resistancedog":520,"durovscap":423,"preciouspeach":298,"scaredcat":250,"heroichelmet":210,"hoarsehorse":174,"durovsglasses":156,"nailbracelet":156,"lootbag":155,"astralshard":154,"westsidesign":153,"mightyarm":145,"perfumebottle":95.89,"lowrider":95.59,"iongem":93.99,"artisanbrick":88.92,"gemsignet":80,"minioscar":79.4,"magicpotion":77.39,"swisswatch":74.08,"sharptongue":58.74,"kissedfrog":57.84,"bondedring":52.95,"vintagecigar":50.86,"voodoodoll":48.98,"nekohelmet":46.75,"diamondring":46.09,"toybear":43.5,"signetring":43,"genielamp":42.13,"electricskull":36.68,"eternalrose":34.54,"khabibspapakha":34.32,"blingbinky":33.62,"rarebird":32.9,"cupidcharm":28.13,"skystilettos":26.08,"ufcstrike":21.94,"trappedheart":20.97,"lovepotion":20,"ionicdryer":19.85,"snoopcigar":19.39,"luckylocket":17.12,"crystalball":16.32,"recordplayer":15.75,"valentinebox":15.71,"flyingbroom":15,"skullflower":14.59,"madpumpkin":13.99,"lovecandle":13.78,"sakuraflower":12.88,"jinglebells":12.62,"tophat":12.32,"hangingstar":11.95,"sleighbell":11.9,"berrybox":11.6,"jellybunny":11.53,"bunnymuffin":11.49,"evileye":10.88,"joyfulbundle":10.04,"snowmittens":10,"jollychimp":9.99,"mythmask":9.93,"finepen":9.92,"santahat":9.7,"snowglobe":9.39,"spyagaric":9,"surgeboard":8.52,"moonpendant":8.31,"lightsword":7.96,"inputkey":7.92,"faithamulet":7.72,"snoopdogg":7.46,"eternalcandle":7.46,"swagbag":7.4,"witchhat":7.39,"springbasket":7.38,"lushbouquet":7.28,"libertyfigure":7,"bowtie":7,"restlessjar":6.98,"deskcalendar":6.94,"cloverpin":6.8,"stellarrocket":6.68,"cookieheart":6.56,"gingercookie":6.5,"prettyposy":6.45,"spicedwine":6.35,"hexpot":6.3,"bdaycandle":6.29,"partysparkler":6.24,"winterwreath":6.22,"moussecake":6.18,"homemadecake":6.16,"starnotepad":6.13,"holidaydrink":6.1,"moneypot":6,"victorymedal":5.98,"freshsocks":5.94,"timelessbook":5.92,"jackinthebox":5.82,"hypnolollipop":5.8,"lolpop":5.78,"moodpack":5.76,"tamagadget":5.75,"jesterhat":5.74,"happybrownie":5.68,"petsnake":5.65,"candycane":5.59,"icecream":5.54,"easteregg":5.5,"snakebox":5.48,"instantramen":5.47,"bigyear":5.46,"chillflame":5.45,"xmasstocking":5.45,"whipcupcake":5.42,"lunarsnake":5.41,"miragelamp":5.4,"poolfloat":5.39,"vicecream":5.37};
const FLOOR_NAMES={"plushpepe":"Plush Pepe","algorithmcup":"Algorithm Cup","heartlocket":"Heart Locket","intelligencecup":"Intelligence Cup","resistancedog":"Resistance Dog","durovscap":"Durov's Cap","preciouspeach":"Precious Peach","scaredcat":"Scared Cat","heroichelmet":"Heroic Helmet","hoarsehorse":"Hoarse Horse","durovsglasses":"Durov's Glasses","nailbracelet":"Nail Bracelet","lootbag":"Loot Bag","astralshard":"Astral Shard","westsidesign":"Westside Sign","mightyarm":"Mighty Arm","perfumebottle":"Perfume Bottle","lowrider":"Low Rider","iongem":"Ion Gem","artisanbrick":"Artisan Brick","gemsignet":"Gem Signet","minioscar":"Mini Oscar","magicpotion":"Magic Potion","swisswatch":"Swiss Watch","sharptongue":"Sharp Tongue","kissedfrog":"Kissed Frog","bondedring":"Bonded Ring","vintagecigar":"Vintage Cigar","voodoodoll":"Voodoo Doll","nekohelmet":"Neko Helmet","diamondring":"Diamond Ring","toybear":"Toy Bear","signetring":"Signet Ring","genielamp":"Genie Lamp","electricskull":"Electric Skull","eternalrose":"Eternal Rose","khabibspapakha":"Khabib's Papakha","blingbinky":"Bling Binky","rarebird":"Rare Bird","cupidcharm":"Cupid Charm","skystilettos":"Sky Stilettos","ufcstrike":"UFC Strike","trappedheart":"Trapped Heart","lovepotion":"Love Potion","ionicdryer":"Ionic Dryer","snoopcigar":"Snoop Cigar","luckylocket":"Lucky Locket","crystalball":"Crystal Ball","recordplayer":"Record Player","valentinebox":"Valentine Box","flyingbroom":"Flying Broom","skullflower":"Skull Flower","madpumpkin":"Mad Pumpkin","lovecandle":"Love Candle","sakuraflower":"Sakura Flower","jinglebells":"Jingle Bells","tophat":"Top Hat","hangingstar":"Hanging Star","sleighbell":"Sleigh Bell","berrybox":"Berry Box","jellybunny":"Jelly Bunny","bunnymuffin":"Bunny Muffin","evileye":"Evil Eye","joyfulbundle":"Joyful Bundle","snowmittens":"Snow Mittens","jollychimp":"Jolly Chimp","mythmask":"Myth Mask","finepen":"Fine Pen","santahat":"Santa Hat","snowglobe":"Snow Globe","spyagaric":"Spy Agaric","surgeboard":"Surge Board","moonpendant":"Moon Pendant","lightsword":"Light Sword","inputkey":"Input Key","faithamulet":"Faith Amulet","snoopdogg":"Snoop Dogg","eternalcandle":"Eternal Candle","swagbag":"Swag Bag","witchhat":"Witch Hat","springbasket":"Spring Basket","lushbouquet":"Lush Bouquet","libertyfigure":"Liberty Figure","bowtie":"Bow Tie","restlessjar":"Restless Jar","deskcalendar":"Desk Calendar","cloverpin":"Clover Pin","stellarrocket":"Stellar Rocket","cookieheart":"Cookie Heart","gingercookie":"Ginger Cookie","prettyposy":"Pretty Posy","spicedwine":"Spiced Wine","hexpot":"Hex Pot","bdaycandle":"B-Day Candle","partysparkler":"Party Sparkler","winterwreath":"Winter Wreath","moussecake":"Mousse Cake","homemadecake":"Homemade Cake","starnotepad":"Star Notepad","holidaydrink":"Holiday Drink","moneypot":"Money Pot","victorymedal":"Victory Medal","freshsocks":"Fresh Socks","timelessbook":"Timeless Book","jackinthebox":"Jack-in-the-Box","hypnolollipop":"Hypno Lollipop","lolpop":"Lol Pop","moodpack":"Mood Pack","tamagadget":"Tama Gadget","jesterhat":"Jester Hat","happybrownie":"Happy Brownie","petsnake":"Pet Snake","candycane":"Candy Cane","icecream":"Ice Cream","easteregg":"Easter Egg","snakebox":"Snake Box","instantramen":"Instant Ramen","bigyear":"Big Year","chillflame":"Chill Flame","xmasstocking":"Xmas Stocking","whipcupcake":"Whip Cupcake","lunarsnake":"Lunar Snake","miragelamp":"Mirage Lamp","poolfloat":"Pool Float","vicecream":"Vice Cream"};
const FLOOR_DATE='29 ноября 2026';
// Обычные подарки Telegram за звёзды (не NFT): [название, цена в звёздах]. Цена в GRAM = звёзды × STAR_GRAM,
// курс Fragment $0.0141 за звезду / $0.9895 за TON (1 декабря 2026). Тот же список и курс — в backend/star-gifts.ts.
const STAR_GRAM=0.0141/0.9895;
const STAR_GIFTS={"starheart":["Сердечко",15],"starbear":["Плюшевый мишка",15],"stargiftbox":["Подарочная коробка",25],"starrose":["Роза",25],"starcake":["Торт",50],"starbouquet":["Букет цветов",50],"starrocket":["Ракета",50],"starchampagne":["Бутылка шампанского",50],"startrophy":["Кубок",100],"starring":["Кольцо с бриллиантом",100],"stargem":["Самоцвет",100]};
const isStar=s=>Object.hasOwn(STAR_GIFTS,s);
for(const [s,[,stars]] of Object.entries(STAR_GIFTS))FLOORS[s]=Math.round(stars*STAR_GRAM*100)/100;
const marketSlugs=[...giftSlugs,...Object.keys(STAR_GIFTS)].filter(s=>FLOORS[s]!==undefined).sort((a,b)=>FLOORS[b]-FLOORS[a]);
// Состав кейсов: цена и подарки. Шансы не хранятся — их считает caseTable() из floor-цен так, чтобы средний возврат был CASE_RTP.
const LOOT={"case-fusion":{"price":0.1,"items":["vicecream","lolpop","moodpack","inputkey","tamagadget","iongem","stellarrocket","skystilettos","scaredcat"]},"case-oven":{"price":0.5,"items":["instantramen","gingercookie","cookieheart","happybrownie","eternalcandle","chillflame","hexpot","electricskull"]},"case-strawberry":{"price":1,"items":["icecream","berrybox","vicecream","moussecake","bunnymuffin","heartlocket","lovepotion","valentinebox","diamondring"]},"case-bakery":{"price":2,"items":["gingercookie","cookieheart","happybrownie","homemadecake","whipcupcake","moussecake","lolpop","jackinthebox"]},"case-volcano":{"price":4,"items":["chillflame","electricskull","madpumpkin","witchhat","spyagaric","hexpot","lightsword","restlessjar","plushpepe"]},"case-gzhel":{"price":6,"items":["perfumebottle","moonpendant","gemsignet","nailbracelet","signetring","swisswatch","diamondring","snoopdogg"]},"case-village":{"price":10,"items":["freshsocks","sakuraflower","prettyposy","lushbouquet","toybear","recordplayer","hoarsehorse","timelessbook","snoopcigar"]},"case-neon-chef":{"price":15,"items":["electricskull","iongem","stellarrocket","surgeboard","lowrider","lightsword","libertyfigure","khabibspapakha","plushpepe"]},"case-chef-kitchen":{"price":25,"items":["magicpotion","heroichelmet","ufcstrike","swisswatch","diamondring","snoopdogg","plushpepe","snoopcigar"]}};
let balance=0,tiktokMode=false,tiktokBoost=false;
const inventory=[];
try{
 tiktokMode=localStorage.getItem('cg-tiktok-mode')==='1';
 tiktokBoost=localStorage.getItem('cg-tiktok-boost')==='1';
}catch(_){}
const tiktokBoostActive=()=>tiktokMode&&tiktokBoost;
const numberLabel=text=>tiktokMode?String(text).replace(/[×%]/g,''):text;
const giftName=s=>s.replace(/\d+$/,'').replace(/^./,c=>c.toUpperCase());
const GIFT_NAMES={lolpop:'Lol Pop',moodpack:'Mood Pack',inputkey:'Input Key',tamagadget:'Tama Gadget',iongem:'Ion Gem',stellarrocket:'Stellar Rocket',skystilettos:'Sky Stilettos',plushpepe:'Plush Pepe',instantramen:'Instant Ramen',gingercookie:'Ginger Cookie',cookieheart:'Cookie Heart',happybrownie:'Happy Brownie',eternalcandle:'Eternal Candle',chillflame:'Chill Flame',hexpot:'Hex Pot',electricskull:'Electric Skull',icecream:'Ice Cream',berrybox:'Berry Box',moussecake:'Mousse Cake',bunnymuffin:'Bunny Muffin',heartlocket:'Heart Locket',lovepotion:'Love Potion',valentinebox:'Valentine Box',diamondring:'Diamond Ring',homemadecake:'Homemade Cake',whipcupcake:'Whipped Cupcake',jackinthebox:'Jack-in-the-Box',madpumpkin:'Mad Pumpkin',witchhat:'Witch Hat',spyagaric:'Spy Agaric',lightsword:'Light Sword',restlessjar:'Restless Jar',perfumebottle:'Perfume Bottle',moonpendant:'Moon Pendant',gemsignet:'Gem Signet',nailbracelet:'Nail Bracelet',signetring:'Signet Ring',swisswatch:'Swiss Watch',snoopdogg:'Snoop Dogg',freshsocks:'Fresh Socks',sakuraflower:'Sakura Flower',prettyposy:'Pretty Posy',lushbouquet:'Lush Bouquet',toybear:'Toy Bear',recordplayer:'Record Player',hoarsehorse:'Hoarse Horse',timelessbook:'Timeless Book',snoopcigar:'Snoop Cigar',surgeboard:'Surge Board',lowrider:'Low Rider',libertyfigure:'Liberty Figure',khabibspapakha:'Khabib’s Papakha',magicpotion:'Magic Potion',heroichelmet:'Heroic Helmet',ufcstrike:'UFC Strike'};
const giftTitle=s=>(isStar(s)?STAR_GIFTS[s][0]:'')||GIFT_NAMES[s]||FLOOR_NAMES[s]||giftName(s);
// NFT-модели подарков, использованные как обложки в media/gifts: [название модели, шанс выпадения в ‰]. Источник — cdn.changes.tg/gifts/models. В интерфейсе не выводятся.
const GIFT_MODELS={"algorithmcup": ["Gold", 170], "artisanbrick": ["Gold Bar", 5], "astralshard": ["Dark Soul", 8], "bdaycandle": ["On Fire", 2], "berrybox": ["Berrific", 5], "bigyear": ["Gold Mine", 5], "blingbinky": ["Diamond", 10], "bondedring": ["Asteroid", 4], "bowtie": ["Velvet Gold", 5], "bunnymuffin": ["Gold", 3], "candycane": ["Goldium", 10], "chillflame": ["Triumph", 10], "cloverpin": ["Kelly Green", 5], "cookieheart": ["Gold Bar", 5], "crystalball": ["Femme Fatale", 5], "cupidcharm": ["Ice Glass", 5], "deskcalendar": ["Helios", 0], "diamondring": ["Diamond", 5], "durovscap": ["Asterix", 5], "durovsglasses": ["Kamina", 10], "easteregg": ["Faberge", 10], "electricskull": ["Starman", 5], "eternalcandle": ["Honeycomb", 10], "eternalrose": ["Golden Lock", 13], "evileye": ["Ice Sight", 5], "faithamulet": ["Golden Lace", 5], "finepen": ["Firebird", 10], "flyingbroom": ["Fire Flight", 15], "freshsocks": ["Goldfinger", 10], "gemsignet": ["El Dorado", 5], "genielamp": ["Aladdin", 2], "gingercookie": ["Golden Boy", 2], "hangingstar": ["Sparkles", 1], "happybrownie": ["Gold Nugget", 5], "heartlocket": ["Golden", 10], "heroichelmet": ["King Leonidas", 15], "hexpot": ["Felix Felicis", 3], "hoarsehorse": ["Amber Sunstone", 0], "holidaydrink": ["Gold Dust", 1], "homemadecake": ["Blue Depth", 2], "hypnolollipop": ["Reward", 5], "icecream": ["Emperor", 10], "inputkey": ["Champion", 10], "instantramen": ["Bitcoins", 5], "intelligencecup": ["Gold", 167], "iongem": ["King Midas", 15], "ionicdryer": ["Gold Rush", 10], "jackinthebox": ["Treasure", 5], "jellybunny": ["Firefruit", 5], "jesterhat": ["Flirty", 5], "jinglebells": ["Festive Night", 0], "jollychimp": ["Golden Monkey", 5], "joyfulbundle": ["Pure Gold", 5], "khabibspapakha": ["Legendary Item", 1], "kissedfrog": ["Prince Ribbit", 15], "libertyfigure": ["Columbia", 15], "lightsword": ["Wrath of Vader", 1], "lolpop": ["Angelina", 5], "lootbag": ["Money Bag", 5], "lovecandle": ["Golden Glow", 10], "lovepotion": ["Molten Gold", 5], "lowrider": ["Gold Rush", 10], "luckylocket": ["Beauty Beast", 15], "lunarsnake": ["Gold Quartz", 5], "lushbouquet": ["Million Roses", 5], "madpumpkin": ["Oh-Laa-Laa", 5], "magicpotion": ["Bloodlust", 15], "mightyarm": ["Colossus", 5], "minioscar": ["Molten Gold", 5], "miragelamp": ["Amber Alcove", 10], "moneypot": ["Gold Miner", 10], "moodpack": ["Golden Dragon", 10], "moonpendant": ["Obsidian", 5], "moussecake": ["Imperial", 5], "mythmask": ["Helios", 0], "nailbracelet": ["Diamond", 5], "nekohelmet": ["Road Queen", 10], "partysparkler": ["Bitcoin", 2], "perfumebottle": ["Golden Elixir", 5], "petsnake": ["Portal", 1], "plushpepe": ["Midas Pepe", 10], "poolfloat": ["Pool King", 10], "preciouspeach": ["Caramel Red", 2], "prettyposy": ["Clown Flowers", 10], "rarebird": ["Royal Pavo", 5], "recordplayer": ["High-End", 2], "resistancedog": ["Aura", 0], "restlessjar": ["Neon Crystals", 15], "sakuraflower": ["Heartbeat", 4], "santahat": ["Royal Gleam", 10], "scaredcat": ["Garfield", 5], "sharptongue": ["Sweety", 15], "signetring": ["Ring of Power", 10], "skullflower": ["Ghost Rider", 5], "skystilettos": ["Fortuna", 5], "sleighbell": ["Disco Blast", 5], "snakebox": ["Gold Award", 4], "snoopcigar": ["Infinity Stoned", 5], "snoopdogg": ["Goldizzle", 5], "snowglobe": ["Cherry Duck", 5], "snowmittens": ["Fortune", 4], "spicedwine": ["Over Ice", 5], "springbasket": ["Midas Bunny", 15], "spyagaric": ["Radiance", 2], "starnotepad": ["Grimoire", 5], "stellarrocket": ["Bitcoin", 5], "surgeboard": ["TON Shard", 10], "swagbag": ["Cashback", 5], "swisswatch": ["Day Trader", 15], "tamagadget": ["Diamond Ton", 3], "timelessbook": ["The Ledger", 2], "tophat": ["Hat Toss", 5], "toybear": ["Golden Cub", 4], "trappedheart": ["Goldie", 10], "ufcstrike": ["Gold O’Malley", 5], "valentinebox": ["Golden Bear", 10], "vicecream": ["Viceroy", 15], "victorymedal": ["First Finisher", 2], "vintagecigar": ["The Gentleman", 10], "voodoodoll": ["Jellousy", 5], "westsidesign": ["Big Fan", 20], "whipcupcake": ["Sweetheart", 15], "winterwreath": ["Holly Leaves", 7], "witchhat": ["Alchemy", 5], "xmasstocking": ["Gold Mine", 5]};
const fmtAmt=v=>v>=100?String(Math.round(v)):v.toFixed(2);
let spinning=false;
const pickWin=items=>{let r=Math.random()*items.reduce((t,i)=>t+i.ch,0);for(const i of items){r-=i.ch;if(r<=0)return i;}return items[items.length-1];};
// Соседи в ленте рулетки — с весом √шанса: видно в основном то, что реально падает, редкие подарки мелькают изредка.
const makeStripPicker=items=>{
 let total=0;
 const weights=items.map(item=>total+=Math.sqrt(item.ch));
 return ()=>{
  const roll=Math.random()*total;
  const index=weights.findIndex(weight=>roll<weight);
  return items[index<0?items.length-1:index];
 };
};
const rItem=(it,win=false)=>'<div class="r-item'+(win?' r-win':'')+(it.coin?' is-coin':'')+'" style="'+itemVars(it)+'">'+itemArt(it)+'<small>'+gemAmt(it.v)+'</small></div>';
const startSpin=async fast=>{
 if(spinning||!gameGuard())return;
 if(caseEnded(curCase)){render(false);toast('Новогодняя ночь завершилась');return;}
 const stage=document.getElementById('case-stage');
 if(!stage)return;
 const [name,key,price]=curCard(),qty=Number(price)?Math.min(quantity,5):1,boosted=Number(price)>0&&tiktokBoostActive();
 if(key==='case-free-gold'&&(!gameOnline()||gameMode!=='standard')){toast('FREE NFT доступен в обычном режиме ChefGift в Telegram.');return;}
 const cost=Number(price)*qty;
 if(!cost&&claimedFreeCases.has(curCase))return;
 if(cost>balance){toast('Недостаточно средств — нужно '+coin(fmtAmt(cost)));return;}
 spinning=true;
 let receipt=null;
 if(gameOnline()){
  receipt=await gameAction('open',{key,quantity:qty,...(gameMode==='demo'?{boost:boosted}:{})});
  if(!receipt){spinning=false;return;}
 }else{
  if(!cost)claimedFreeCases.add(key);
  balance-=cost;syncBalance();
 }
 stage.closest('.op')?.classList.add('spinning');
 stage.classList.add('is-opening');
 if(stage.isConnected)caseChargeFx(stage,fast);
 setTimeout(()=>{
  stage.classList.remove('is-opening');stage.classList.add('has-roulette');
  stage.innerHTML='<div class="roulettes" data-q="'+qty+'">'+[...Array(qty)].map((_,i)=>'<div class="roulette" style="animation-delay:'+(i*60)+'ms"><div class="roulette-strip" id="rs-'+i+'"></div><i class="r-fx"></i><i class="roulette-pin"></i></div>').join('')+'</div>';
  doSpin(stage,fast,qty,boosted,receipt,{name,key,cost});
 },fast?220:620);
};
const doSpin=(stage,fast,qty,boosted,receipt,box)=>{
 const {key,name,cost}=box;
 if(!stage.isConnected&&receipt){spinning=false;toast('Выигрыш сохранён. Проверьте профиль.');return;}
 const items=caseLoot(key),wins=[];
 const premium=boosted?items.filter(item=>!item.coin).sort((a,b)=>b.v-a.v).slice(0,3):[];
 const pickPreview=makeStripPicker(items);
 const duration=fast?1500:5200,gap=fast?60:170;
 const slots=qty>=3?26:58,winnerIndex=slots-8;
 const fx=caseSpinFx(fast,qty,duration/1000,gap);
 let pending=qty,total=0;
 const reels=[...stage.querySelectorAll('.roulette-strip')].map((strip,index)=>{
  const confirmed=receipt?.wins[index];
  const win=confirmed?{...confirmed,v:confirmed.value/100}:premium.length?premium[Math.floor(Math.random()*premium.length)]:pickWin(items);
  const html=Array.from({length:slots},(_,i)=>rItem(i===winnerIndex?win:pickPreview(),i===winnerIndex)).join('');
  return {strip,win,html};
 });
 for(const reel of reels)reel.strip.innerHTML=reel.html;
 const positions=reels.map(({strip,win})=>{
  const cont=strip.parentElement,wEl=strip.children[winnerIndex];
  const jitter=(Math.random()-.5)*wEl.offsetWidth*.7;
  const target=cont.clientWidth/2-wEl.offsetLeft-wEl.offsetWidth/2+jitter;
  return {strip,win,cont,wEl,target,jitter};
 });
 positions.forEach(({strip,win,cont,wEl,target,jitter},q)=>{
  const animation=strip.animate([{transform:'translateX(0px)'},{transform:'translateX('+target+'px)'}],
   {duration,delay:30+q*gap,easing:'cubic-bezier(.08,.62,.1,1)',fill:'forwards'});
  fx.add(strip,cont,animation,target);
  animation.onfinish=()=>{
   const landing=cont.clientWidth/2-wEl.offsetLeft-wEl.offsetWidth/2+jitter;
   strip.style.transform='translateX('+landing+'px)';
   animation.cancel();
   wEl.classList.add('landed');
   cont.classList.add('stopped');
   fx.land(q,wEl,win);
   total=Math.round((total+win.v)*100)/100;
   wins.push(win);
   if(--pending===0){
    fx.stop();
    setTimeout(()=>{
     spinning=false;
     reveal={wins,total,name,qty,cost,receipt:receipt?.id,locked:Boolean(receipt?.locked)&&prizeLocked(),held:(receipt?.held||0)/100,nftLocked:receipt?.case==='case-free-gold'||Boolean(receipt?.nftLocked)};
     const nftGift=reveal.nftLocked&&serverInventory.find(gift=>gift.id===wins[0]?.id&&gift.nftLocked);
     if(nftGift&&startNftUpgrade(nftGift))return;
     if(document.body.dataset.page==='opening'&&curCase===key)showReveal();
     else{keepWins();reveal=null;toast('Выигрыш добавлен в инвентарь');}
    },fast?350:750);
   }
  };
 });
 fx.run();
};
const live=(big=false,noTag=false)=>'<div class="live'+(big?' live-big':'')+'" aria-label="Лента подарков">'+'<svg class="live-defs" aria-hidden="true"><defs><linearGradient id="gold-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#f5b64a"/><stop offset="1" stop-color="#c97f1e"/></linearGradient></defs></svg>'+(noTag?'':'<div class="live-head"><i></i>Live</div>')+'<div class="live-viewport"><div class="live-track">'+('<div class="live-set">'+giftSlugs.map(s=>'<svg class="live-chip" viewBox="0 0 56 56" aria-hidden="true">'+'<rect x="1.5" y="1.5" width="53" height="53" rx="17" fill="#151022" stroke="url(#gold-ring)" stroke-width="2"/>'+'<image href="media/gifts/'+s+'.webp" x="6" y="6" width="44" height="44"/></svg>').join('')+'</div>').repeat(2)+'</div></div></div></div>';
const dropUsers=['Mistltey','Fiopik@Farm','NeoChef','taya_tree','Ch1ppa01','gg_kirill','anon_nom','kriss777','deva','vova','IneII','Dens','angel1','Alena'];
Object.assign(LOOT,{
 'case-newyear-popper':{price:.5,items:['partysparkler','bdaycandle','holidaydrink','gingercookie','hangingstar','lovecandle']},
 'case-newyear-chimes':{price:5,items:['holidaydrink','winterwreath','sleighbell','jinglebells','tophat','swisswatch']},
 'case-newyear-midnight':{price:12,items:['holidaydrink','partysparkler','stellarrocket','jinglebells','swisswatch','gemsignet','heroichelmet']},
 'case-friday-obsidian':{price:.4,items:['moodpack','tamagadget','vicecream','hexpot','moonpendant']},
 'case-friday-scarlet':{price:4,items:['partysparkler','chillflame','lovecandle','vintagecigar','electricskull','voodoodoll']},
 'case-friday-gold':{price:10,items:['moneypot','swagbag','signetring','swisswatch','gemsignet','lootbag','algorithmcup']},
 'case-winter-gift':{price:.2,items:['xmasstocking','gingercookie','snowmittens','santahat','snowglobe']},
 'case-winter-lodge':{price:2,items:['gingercookie','snowglobe','winterwreath','sleighbell','jinglebells','khabibspapakha']},
 'case-winter-ice':{price:6,items:['snowmittens','sleighbell','jinglebells','icecream','khabibspapakha','heroichelmet']},
 'case-gta-sunset':{price:.3,items:['poolfloat','snoopdogg','snoopcigar','skystilettos','lowrider']},
 'case-gta-neon':{price:3,items:['partysparkler','surgeboard','snoopdogg','vintagecigar','electricskull','lowrider']},
 'case-gta-villa':{price:9,items:['snoopdogg','snoopcigar','vintagecigar','lowrider','swisswatch','lootbag']},
 'case-free-green':{price:0,items:[],coins:[[.01,70],[.03,25],[.10,5]]},
 'case-free-gold':{price:0,items:['vicecream','freshsocks','cloverpin','snoopdogg','lightsword']}
});
const tierSolid=(p,s)=>isStar(s)?'#ffffff':p>=500?'#f2b93b':p>=100?'#e04545':p>=10?'#e14fb8':'#5270f0';
const tierTint=p=>p>=500?'rgba(242,185,59,.2)':p>=100?'rgba(224,69,69,.2)':p>=10?'rgba(225,79,184,.2)':'rgba(82,112,240,.22)';
const drops=(big=false)=>{const tiles=dropUsers.map(u=>{const g=giftSlugs[Math.floor(Math.random()*giftSlugs.length)];const p=FLOORS[g]||0;return '<div class="drop" style="--t:'+tierSolid(p)+';--tb:'+tierTint(p)+'"><img class="d-g" src="media/gifts/'+g+'.webp" alt=""><b>'+u+'</b></div>';}).join('');return '<div class="drops'+(big?' big':'')+'" aria-label="Последние выигрыши"><div class="drops-head"><span class="flag" title="Live" aria-label="Live"><i></i></span><span class="t">Лайв дропы</span></div><div class="drops-viewport"><div class="drops-track">'+tiles+tiles+'</div></div></div>';};
const caseGroup=(series,title,list,{featured=false}={})=>
 '<section class="case-collection" data-series="'+series+'"><h2 tabindex="-1">'+title+'</h2>'
 +'<div class="case-grid'+(list.length===3?' case-grid-series':'')+'">'+list.map((card,i)=>caseCard(card,i===0&&featured,series==='free')).join('')+'</div></section>';
const cases=()=>{
 const seasonal=gameOnline()?Object.hasOwn(gameCatalog.cases,'case-newyear-popper'):newYearActive();
 const jumps=[['all','Все'],['free','Бесплатные'],...(seasonal?[['newyear','Новогодняя ночь']]:[]),['friday','Чёрная пятница'],['winter','Зимние'],['gta','GTA VI'],['classic','Классические']];
 return '<div class="case-overview">'+banner('free')+uliveHtml('cases')+'</div>'
  +'<div class="case-jumps" role="group" aria-label="Разделы кейсов">'
  +jumps.map(([key,label])=>'<button type="button" data-case-jump="'+key+'"'+(key==='all'?' aria-current="true"':'')+'>'+label+'</button>').join('')
  +'</div>'+caseGroup('free','Бесплатные кейсы',freeCases)
  +(seasonal?caseGroup('newyear','Новогодняя ночь',newYearCases,{end:NEW_YEAR_END}):'')
  +caseGroup('friday','Чёрная пятница',fridayCases)+caseGroup('winter','Зимняя коллекция',winterCases)
  +caseGroup('gta','GTA VI',gtaCases)+caseGroup('classic','Классические кейсы',cards,{featured:true});
};
const rankedPlayer=row=>row.me?'Вы':'Игрок '+row.position;
const winterLeaders=[
 [1,'first','player-first'],[2,'second',null],[3,'third','player-third']
];
function tournamentRanking(){
 const leaders=winterLeaders.map(([position,place,portrait])=>{
  const row=gameRanking.find(entry=>entry.position===position);
  if(!row)return '';
  const player=portrait?art(portrait,'',true):'<span class="initial" aria-hidden="true">'+position+'</span>';
  return '<div class="place '+place+'" aria-label="'+position+' место"><div class="player">'
   +(position===1?'<i class="santa" aria-hidden="true"></i>':'')+player+'<strong>'+rankedPlayer(row)+'</strong>'
   +'<span class="score">'+gemAmt(Number(row.volume)/100)+'</span></div></div>';
 }).join('');
 const rows=gameRanking.filter(row=>row.position>3).map(row=>
  '<div class="row'+(row.me?' me':'')+'"><span class="rank">'+row.position+'</span>'
  +(row.position===4?art('player-fourth','avatar'):'<span class="initial" aria-hidden="true">❄</span>')
  +'<div><b>'+rankedPlayer(row)+'</b>'+(row.me?'<small>Ваше место</small>':'')+'</div>'
  +'<span class="r-flake" aria-hidden="true">❄</span>'+gemAmt(Number(row.volume)/100)+'</div>').join('');
 return '<section class="podium'+(leaders?'':' empty-podium')+'" aria-label="Лидеры турнира">'
  +art('tree-winter','tree-img',true)+art('podium-winter','podium-img',true)+leaders+'</section>'
  +'<div class="board">'+(gameRanking.length?rows:'<p class="sub">'+
   (gameOnline()?'Пока нет данных о ставках.':'Откройте ChefGift в Telegram, чтобы посмотреть рейтинг.')+'</p>')+'</div>';
}
const tournament=()=>'<section class="tourney live-board">'+art('garland-chefgift-winter','garland-img',true)
 +'<h1>Лидерборд апгрейдов</h1><p class="sub">Сумма ставок за последние 7 дней</p>'
 +'<div class="winter-ranking">'+tournamentRanking()+'</div></section>';

const heartGlyph='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 20.3S5 15.7 5 10.4a3.9 3.9 0 0 1 7-2.4 3.9 3.9 0 0 1 7 2.4c0 5.3-7 9.9-7 9.9Z"/></svg>';
const ucols=[['#4a7be0','#2c4fa8'],['#d96a4a','#a83d2a'],['#e2a23c','#b06f1e'],['#2fae8f','#1d7a63'],['#8d5ce8','#5b32b6'],['#4a9fe0','#2a6fa8'],['#d95a8a','#a83660'],['#5ac06a','#2f8f3d'],['#e05a5a','#a82f2f']];
// Звёздные подарки — белый градиент вместо цвета по цене.
const STAR_COLS=['rgba(255,255,255,.2)','rgba(255,255,255,.74)','rgba(255,255,255,.45)'];
const tierCols=(p,s)=>isStar(s)?STAR_COLS:p>=500?['rgba(242,185,59,.32)','rgba(242,185,59,.8)','rgba(242,185,59,.55)']:p>=100?['rgba(224,69,69,.32)','rgba(224,69,69,.8)','rgba(224,69,69,.55)']:p>=10?['rgba(225,79,184,.28)','rgba(225,79,184,.75)','rgba(225,79,184,.5)']:['rgba(82,112,240,.28)','rgba(82,112,240,.72)','rgba(82,112,240,.5)'];
const uCard=(slug,i,price,buy=false)=>{const star=isStar(slug),[c1,c2,glow]=tierCols(price,slug);return '<figure class="u-card'+(star?' star':'')+'"'+(buy?' tabindex="0" role="button" aria-label="Купить '+giftTitle(slug)+(star?'':' (Random)')+' за '+fmtAmt(price)+' GRAM"':'')+' data-slug="'+slug+'" style="--c1:'+c1+';--c2:'+c2+';--glow:'+glow+'"><span class="badge">'+coin(fmtAmt(price))+'</span>'+art('gifts/'+slug)+'<figcaption>'+giftTitle(slug)+(star?'':'<small class="rnd">Random</small>')+'</figcaption></figure>';};
const MARKET_PAGE=6;
const marketPages=list=>{let html='';for(let i=0;i<list.length;i+=MARKET_PAGE){html+='<div class="u-market-page">'+list.slice(i,i+MARKET_PAGE).map((s,j)=>uCard(s,i+j,FLOORS[s],true)).join('')+'</div>';}return html;};
const marketSlider=(list,pages=marketPages)=>'<div class="u-market-slider" id="u-market-slider">'+pages(list)+'</div><div class="u-market-nav"><button type="button" class="u-mnav prev" data-market-prev aria-label="Предыдущие подарки">'+icon('chev')+'</button><span class="u-mpage" id="u-market-page">1 / '+Math.max(1,Math.ceil(list.length/MARKET_PAGE))+'</span><button type="button" class="u-mnav next" data-market-next aria-label="Следующие подарки">'+icon('chev')+'</button></div>';
const marketGrid=()=>'<div class="u-market-note"><span>Цены Portals</span><time datetime="2026-11-29">'+FLOOR_DATE+'</time></div>'+marketSlider(upList())+'<p class="u-none" hidden>Ничего не найдено</p>';
const mineGrid=()=>inventory.length?'<div class="u-grid owned">'+upOwned()+'</div>':'<div class="u-grid">'+LOOT['case-fusion'].items.map((sl,i)=>'<figure class="u-card" style="--c1:'+ucols[i%ucols.length][0]+';--c2:'+ucols[i%ucols.length][1]+'"><span class="badge">'+coin(fmtAmt(FLOORS[sl]||0))+'</span>'+art('gifts/'+sl)+'<figcaption>'+giftTitle(sl)+'</figcaption></figure>').join('')+'</div><div class="u-empty"><p>Пустой инвентарь? Купи подарки в магазине.</p><button type="button" class="u-send" data-invtab="market">Купить в магазине</button></div>';
const syncBalance=()=>document.querySelectorAll('#top .top-right>.amount,.profile-balance>.amount').forEach(el=>{el.outerHTML=coin(balance.toFixed(2));});
let toastTimer=null;const toast=text=>{let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.append(el);}el.innerHTML=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);};
const buyGift=async slug=>{if(!gameGuard())return;const name=giftTitle(slug),price=FLOORS[slug];if(price>balance){toast('Недостаточно средств — нужно '+coin(fmtAmt(price)));return;}if(gameOnline()){if(!await gameAction('buy',{slug}))return;render(false);}else{balance-=price;inventory.push(slug);syncBalance();}toast('Куплено: '+name+' за '+coin(fmtAmt(price)));};
const closeBuy=()=>{const el=document.querySelector('.buy-pop');if(el)el.classList.remove('show');};
const confirmBuy=slug=>{const name=giftTitle(slug),price=FLOORS[slug];if(price>balance){toast('Недостаточно средств — нужно '+coin(fmtAmt(price)));return;}let el=document.querySelector('.buy-pop');if(!el){el=document.createElement('div');el.className='buy-pop';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Подтверждение покупки');document.body.append(el);}el.innerHTML='<div class="buy-card">'+art('gifts/'+slug)+(isStar(slug)?'<h3>'+name+'</h3><p class="buy-note">Обычный подарок Telegram</p>':'<h3>'+name+' <span class="buy-rnd">Random</span></h3><p class="buy-note">Модель NFT определяется случайно при выводе</p>')+'<p class="buy-price">'+coin(fmtAmt(price))+'</p><div class="buy-row"><button type="button" class="buy-no">Отмена</button><button type="button" class="buy-yes">Купить</button></div></div>';el.classList.add('show');el.querySelector('.buy-no').onclick=closeBuy;el.querySelector('.buy-yes').onclick=()=>{closeBuy();buyGift(slug);};el.onclick=e=>{if(e.target===el)closeBuy();};el.querySelector('.buy-yes').focus({preventScroll:true});};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const el=document.querySelector('.buy-pop');if(el&&el.classList.contains('show'))el.classList.remove('show');});
const crownGlyph='<svg class="ul-crown" viewBox="0 0 24 16" aria-hidden="true"><path d="M2 14h20l1.2-10.5-6 4.2L12 1 6.8 7.7.8 3.5z" fill="#ffc83d" stroke="#b9760f" stroke-width="1.1" stroke-linejoin="round"/><circle cx="12" cy="1.6" r="1.4" fill="#fff3b0"/></svg>';
const ULIVE_FEED_SIZE=4,ULIVE_WINDOW=16;
let uliveSeq=0;
const caseDropSlugs=[...new Set(Object.values(LOOT).flatMap(({items})=>items))].filter(s=>FLOORS[s]!==undefined);
const ulivePick=(pool,withChance)=>{
 const s=pool[Math.floor(Math.random()*pool.length)];
 return {id:++uliveSeq,s,v:FLOORS[s],ch:withChance?30+Math.floor(Math.random()*46):null};
};
const uliveFeeds={
 upgrade:{label:'Live апгрейды',pool:marketSlugs,history:Array.from({length:ULIVE_WINDOW},()=>ulivePick(marketSlugs,true))},
 cases:{label:'Live дропы',pool:caseDropSlugs,history:[]}
};
const uliveBest=history=>history.reduce((best,d)=>d.v>best.v?d:best,history[0]);
const uliveGifts=history=>{
 const top=uliveBest(history);
 return [top,...history.filter(d=>d!==top).slice(0,ULIVE_FEED_SIZE)];
};
function refillCaseDrops(){
 const upgradeGifts=new Set(uliveGifts(uliveFeeds.upgrade.history).map(d=>d.s));
 const feed=uliveFeeds.cases;
 feed.history=feed.history.filter(d=>!upgradeGifts.has(d.s));
 const used=new Set(feed.history.map(d=>d.s));
 const pool=feed.pool.filter(s=>!upgradeGifts.has(s)&&!used.has(s));
 while(feed.history.length<ULIVE_WINDOW&&pool.length){
  const next=ulivePick(pool,false);
  feed.history.push(next);
  pool.splice(pool.indexOf(next.s),1);
 }
}
const uliveTile=(d,top=false,enter=false)=>{
 const [c1,c2,glow]=tierCols(d.v,d.s);
 const title=giftTitle(d.s)+(tiktokMode?'':' · '+fmtAmt(d.v)+' GRAM');
 const price=tiktokMode?'':'<span class="ul-val"><span class="coin">'+icon('gram')+'</span>'+fmtAmt(d.v)+'</span>';
 return '<div class="ul-item'+(top?' top':'')+(enter?' enter':'')+'" data-ulid="'+d.id+'" data-slug="'+d.s+'" style="--c1:'+c1+';--c2:'+c2+';--glow:'+glow+'">'+(top?crownGlyph:'')+'<div class="ul-tile" title="'+title+'">'+price+'<img src="media/gifts/'+d.s+'.webp" alt="" decoding="async">'+'</div><i class="ul-bar"></i></div>';
};
const uliveRow=(history,enterTop=false)=>{
 const [top,...gifts]=uliveGifts(history);
 return uliveTile(top,true,enterTop)+'<div class="ul-feed">'+gifts.map(d=>uliveTile(d)).join('')+'</div>';
};
const uliveHtml=(kind='upgrade')=>{
 if(kind==='cases')refillCaseDrops();
 const {history}=uliveFeeds[kind];
 const label='Демо-лента';
 return '<section class="ulive" id="ulive" title="Демонстрационные результаты" data-feed="'+kind+'" aria-label="'+label+'"><div class="ul-row">'+uliveRow(history)+'</div></section>';
};
function uliveTick(kind,item){
 const feed=uliveFeeds[kind],oldTop=uliveBest(feed.history);
 if(!item){
  const excluded=kind==='cases'?new Set([...feed.history,...uliveGifts(uliveFeeds.upgrade.history)].map(d=>d.s)):null;
  const pool=excluded?feed.pool.filter(s=>!excluded.has(s)):feed.pool;
  if(!pool.length)return;
  item=ulivePick(pool,kind==='upgrade');
 }
 feed.history.unshift(item);
 feed.history.length=Math.min(feed.history.length,ULIVE_WINDOW);
 const box=document.querySelector('#ulive');
 if(box?.dataset.feed!==kind)return;
 if(uliveBest(feed.history)!==oldTop){box.querySelector('.ul-row').innerHTML=uliveRow(feed.history,true);return;}
 const tiles=box.querySelector('.ul-feed');
 tiles.insertAdjacentHTML('afterbegin',uliveTile(item,false,true));
 while(tiles.children.length>ULIVE_FEED_SIZE)tiles.lastElementChild.remove();
}
setInterval(()=>{
 const kind=document.querySelector('#ulive')?.dataset.feed;
 if(kind&&!document.hidden)uliveTick(kind);
},3200);
const upgrade=()=>uliveHtml()+art('logo','screen-logo')+'<div class="upgrade-controls"><div id="u-head">'+upHead()+'</div>'+upStakeRow()+'<div id="u-ctrl">'+upCtrl()+'</div><div class="fair-entry">'+fairGuideButton('upgrade')+'</div></div><div class="upgrade-inventory">'+'<div class="u-seg2" role="tablist" aria-label="Режим апгрейда">'+[['stake','Мой инвентарь'],['target','Желаемые подарки']].map(([m,l])=>'<button type="button" role="tab" data-upmode="'+m+'" class="'+(upMode===m?'on':'')+'" aria-selected="'+(upMode===m)+'">'+l+'</button>').join('')+'</div>'+(upMode==='stake'?'<div class="u-seg3" role="tablist" aria-label="Подарки">'+'<button type="button" role="tab" data-invtab="mine" class="'+(invTab==='mine'?'on':'')+'" aria-selected="'+(invTab==='mine')+'">Мои подарки</button>'+'<button type="button" role="tab" data-invtab="market" class="'+(invTab==='market'?'on':'')+'" aria-selected="'+(invTab==='market')+'">Магазин</button>'+'</div>':'')+'<div class="u-tools"><button type="button" class="u-tool'+(upSort==='asc'?' asc':'')+'" id="u-sort" aria-label="Сортировка по цене: '+(upSort==='desc'?'сначала дорогие':'сначала дешёвые')+'">'+icon('sort')+'</button>'+(upMode==='target'||invTab==='market'?'<label class="u-search">'+icon('search')+'<input id="u-search" type="search" placeholder="Поиск..." aria-label="Поиск подарков"></label>':'<span class="u-search">'+icon('search')+'Поиск...</span>')+(upMode==='target'?'<span class="u-total" aria-label="Выбрано целей"><b>'+upTargets.length+'/'+UP_MAX_TARGETS+'</b></span>':invTab==='mine'?'<span class="u-total" aria-label="Всего подарков"><b>'+inventory.length+'</b><i class="hrt">'+heartGlyph+'</i></span>':'')+'</div>'+'<div class="u-inv">'+(upMode==='target'?upTargetGrid():invTab==='market'?marketGrid():mineGrid())+'</div></div>';
const tiktok=()=>{
 const tiers=[
  {views:'10 000',reward:'$50',mark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>'},
  {views:'100 000',reward:'$500',mark:'<path d="M13 3c1 5-2 6-1 9 2-1 3-3 4-5 3 3 5 7 3 11-2 4-11 5-14 0-2-4 0-8 3-10 0 3 1 4 2 5-1-4 3-6 3-10z"/>'},
  {views:'500 000',reward:'$2500',mark:'<path d="m3 7 5 4 4-7 4 7 5-4-2 10H5zM6 20h12"/>'}
 ];
 const rows=tiers.map(({views,reward,mark})=>'<tr><th scope="row"><span class="tt-tier"><svg viewBox="0 0 24 24" aria-hidden="true">'+mark+'</svg>'+views+'</span></th><td>'+reward+'</td></tr>').join('');
 return '<div class="tt-page">'
  +'<section class="tt-intro"><h1 class="sr-only">TikTok</h1>'
  +'<img class="tt-banner" src="media/tiktok-banner.webp" fetchpriority="high" decoding="async" width="1100" height="279" alt="Снимай ролики и зарабатывай">'
  +'<p>Сними ролик про ChefGift, выложи его в TikTok и отправь ссылку.</p></section>'
  +'<section class="tt-payouts profile-card"><h2>Выплаты за просмотры</h2>'
  +'<table class="tt-rates"><thead><tr><th scope="col">Просмотры</th><th scope="col">Выплата</th></tr></thead><tbody>'+rows+'</tbody></table></section>'
  +'<div class="tt-action">'+preview(icon('link')+' Отправить ролик','cta graybtn')+'<small>Приём роликов недоступен в демоверсии</small></div></div>';
};
const profileToggle=(id,label,enabled)=>'<button type="button" id="'+id+'" class="profile-setting" aria-pressed="'+enabled+'"><span>'+label+'</span><strong>'+(enabled?'Включён':'Выключен')+'</strong></button>';
const activityHistory=[];
const activityTime=new Intl.DateTimeFormat('ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const activityAmount=new Intl.NumberFormat('ru',{maximumFractionDigits:2});
const historyGram=value=>activityAmount.format(value)+' GRAM';
const historyRows=kind=>{
 const entries=activityHistory.filter(entry=>entry.kind===kind);
 if(!entries.length){
  if(kind==='upgrade'&&gameStatus==='loading')return '<p role="status">Загружаем историю…</p>';
  if(kind==='upgrade'&&gameStatus==='blocked')return '<p>История недоступна. Откройте ChefGift в Telegram или попробуйте позже.</p>';
  return '<p>'+(kind==='upgrade'?'Здесь появятся результаты твоих апгрейдов.':'Здесь появятся открытия кейсов.')+'</p>';
 }
 return '<ol class="history-list">'+entries.map(entry=>{
  const {kind,name,qty,cost,wins,credit,sold,time}=entry;
  const gifts=wins.filter(w=>!w.coin).map(w=>giftTitle(w.slug));
  const result=kind==='upgrade'?(wins.length?'Успех':'Неудача'):'Открытие';
  const title=kind==='upgrade'?'Апгрейд':name+(qty>1?' ×'+qty:'');
  const spend=kind==='upgrade'?'Ставка '+historyGram(cost):cost?'Цена '+historyGram(cost):'Бесплатно';
  const destinations=[
   credit>0?(sold?'Продано на баланс: ':'На баланс: ')+historyGram(credit):'',
   gifts.length&&!sold?'В инвентарь: '+gifts.join(', '):''
  ].filter(Boolean);
  return '<li class="history-entry"><div class="history-line"><b>'+title+'</b><time datetime="'+time.toISOString()+'">'+activityTime.format(time)+'</time></div>'
   +'<p>'+result+' · '+spend+'</p>'
   +(sold&&gifts.length?'<p>Подарки: '+gifts.join(', ')+'</p>':'')
   +(destinations.length?destinations.map(text=>'<p class="history-destination">'+text+'</p>').join(''):'<p>Ставка списана</p>')
   +fairProofButton(entry.proof?.id)+'</li>';
 }).join('')+'</ol>';
};
function refreshActivityHistory(){
 const list=document.querySelector('[data-activity-history]');
 if(list)list.innerHTML=historyRows(list.dataset.activityHistory);
}
const recordActivity=entry=>{
 entry.time=new Date();
 activityHistory.unshift(entry);
 if(activityHistory.length>20)activityHistory.pop();
 refreshActivityHistory();
 return entry;
};
const upgradeHistory=()=>'<div class="profile-history-page">'
 +'<div class="profile-history-head"><a href="#profile" aria-label="Назад в профиль">'+backGlyph+'</a><h1>История апгрейдов</h1></div>'
 +'<section class="profile-card" data-activity-history="upgrade">'+historyRows('upgrade')+'</section></div>';
const profile=()=>{
 const nextLevel=levelThresholds[level];
 const inventoryPreview=inventory.slice(-6).reverse().map(slug=>'<li title="'+giftTitle(slug)+'">'+art('gifts/'+slug)+'<span class="sr-only">'+giftTitle(slug)+'</span></li>').join('');
 return '<div class="profile-page">'
  +'<section class="profile-head">'+avatar()+'<div class="profile-identity"><h1>Профиль ChefGift</h1><p class="level-sub"><span class="profile-level">Уровень '+level+'</span><button type="button" class="info-toggle" aria-expanded="false" aria-label="Пороги уровней">'+icon('info')+'</button>'+levelsPop()+'</p></div></section>'
  +'<div class="profile-progress"><span>До следующего уровня</span><strong>0 / '+nextLevel+' GRAM</strong>'+chefHats()+'</div>'
  +'<section class="profile-card profile-wallet"><h2>Баланс</h2><div class="profile-balance">'+coin(balance.toFixed(2))+' <span>GRAM</span></div><div class="profile-actions">'+topUpButton(icon('plus')+' Пополнить','cta goldbtn')+(gameOnline()&&gameMode==='standard'&&gameWithdrawalEnabled?'<button type="button" class="cta outline" id="game-withdraw">Вывод</button>':preview('Вывод','cta outline'))+'</div></section>'
  +'<section class="profile-card profile-settings"><h2>Настройки</h2>'+profileToggle('tiktok-mode','ТикТок-режим',tiktokMode)+(tiktokMode?profileToggle('tiktok-boost','Подкрутка для TikTok',tiktokBoost):'')+'</section>'
  +'<section class="profile-card profile-inventory"><h2>Инвентарь <span>'+inventory.length+'</span></h2>'+(inventoryPreview?'<ul>'+inventoryPreview+'</ul>':'<p>Здесь появятся твои подарки.</p>')
  +(gameOnline()&&gameMode==='standard'&&serverInventory.some(gift=>gift.nftLocked)?'<button type="button" class="cta outline fair-proof" data-nft-progress>Прогресс FREE NFT</button>':'')+'</section>'
  +'<section class="profile-card profile-history"><a class="profile-setting profile-history-link" href="#upgrade-history"><span>'+icon('boost')+' История апгрейдов</span>'+icon('chev')+'</a>'
  +'<h2>История кейсов</h2><div data-activity-history="case">'+historyRows('case')+'</div></section>'
  +'<section class="profile-card profile-referrals"><h2>Рефералы</h2>'+referralMarkup()+'</section></div>';
};
const maxLevel=6,level=1;
const levelThresholds=[0,10,50,100,500,1000];
const chefHats=()=>'<div class="chef-hats" role="img" aria-label="Уровень '+level+' из '+maxLevel+'">'+Array.from({length:maxLevel},(_,i)=>'<span class="'+(i<level?'lit':'')+'">'+icon('chefhat')+'</span>').join('')+'</div>';
const levelsPop=()=>'<span class="levels-pop" hidden role="dialog" aria-label="Пороги уровней">'+levelThresholds.map((t,i)=>'<span class="lv-row'+(i<level?' lit':'')+'">'+icon('chefhat')+' Уровень '+(i+1)+'<b>от '+t+' GRAM</b></span>').join('')+'</span>';
let quantity=1;const targetStrip=[['×2',{m:2}],['×4',{m:4}],['×8',{m:8}],['35%',{c:.35}],['55%',{c:.55}],['75%',{c:.75}]];let fastBoost=false;let reveal=null;let invTab='mine';
let curCase='case-fusion';
const allCases=[...cards,...winterCases,...gtaCases,...fridayCases,...newYearCases,...freeCases];
const curCard=()=>{
 const card=allCases.find(c=>c[1]===curCase)||cards[0];
 const data=gameOnline()?gameCatalog.cases[card[1]]:null;
 return data?[data.name,card[1],String(data.price/100),card[3]]:card;
};
const caseTone=()=>CASE_TONES[curCard()[1]]||'140,92,232';
// ── Экономика кейсов ──────────────────────────────────────────────────────
// Средний возврат каждого кейса = CASE_RTP (85%) его цены. Ценность подарка — его floor-цена (FLOORS), по ней же он продаётся.
// Монетные призы свыше COIN_PRIZE_MAX убираются, доля подарков пересчитывается под CASE_RTP.
// Подарки дают COIN_GIFT_SHARE ожидаемого возврата (шанс ∝ цена^-GIFT_BETA), монеты — остальное.
// Монеты распределены «колоколом» вокруг среднего (bellFit): чаще всего ×0.5–×0.75, реже ×0.25 и ×1, изредка ×2 и ×5 —
// а не «почти всегда минимум». Кейсы только с подарками: шанс ∝ ценность^-a (powFit). Подбор — бинпоиском под нужное среднее.
const CASE_RTP=.85,COIN_CASE_MAX=10,COIN_PRIZE_MAX=4,COIN_MULTS=[.25,.5,.75,1,2,5],COIN_GIFT_SHARE=.35,GIFT_BETA=1.6,COIN_SPREAD=.5;
const normW=w=>{const t=w.reduce((a,b)=>a+b,0);return w.map(x=>x/t);};
// Колокол в лог-шкале с «тяжёлым» хвостом (t-распределение, ν=2): пик около mu, крупные множители не обнуляются.
const bellFit=(vals,P,target)=>{
 const at=mu=>normW(vals.map(v=>1/(1+Math.pow((Math.log(v/P)-mu)/COIN_SPREAD,2)/2)**1.5));
 const mean=weights=>vals.reduce((sum,v,i)=>sum+v*weights[i],0);
 let lo=-6,hi=3;
 for(let k=0;k<80;k++){
  const mid=(lo+hi)/2;
  if(mean(at(mid))>target)hi=mid;else lo=mid;
 }
 const base=at((lo+hi)/2);
 if(Math.abs(mean(base)-target)<1e-9)return base;
 // У тяжёлого хвоста есть предел: монотонно перевзвешиваем монеты, если сдвига пика недостаточно.
 const weighted=tilt=>{
  const scores=vals.map((v,i)=>Math.log(base[i])+tilt*v/P);
  const max=Math.max(...scores);
  return normW(scores.map(score=>Math.exp(score-max)));
 };
 lo=-128;hi=128;
 for(let k=0;k<80;k++){
  const mid=(lo+hi)/2;
  if(mean(weighted(mid))>target)hi=mid;else lo=mid;
 }
 return weighted((lo+hi)/2);
};
const powFit=(vals,target)=>{const at=a=>normW(vals.map(v=>Math.pow(v,-a))),mean=w=>vals.reduce((t,v,i)=>t+v*w[i],0);let lo=-20,hi=40;for(let k=0;k<80;k++){const a=(lo+hi)/2;if(mean(at(a))>target)lo=a;else hi=a;}return at((lo+hi)/2);};
// Часть монетных призов заменяется звёздными подарками (так же, как swapCoins в backend/star-gifts.ts):
// подарок ближайшей цены (не дальше ×STAR_SWAP_RATIO) занимает слот монеты, его шанс подобран так, чтобы ценность слота
// не изменилась, а разницу шанса забирает или отдаёт самая дешёвая монета. Монеты дешевле самого дешёвого подарка остаются.
const STAR_SWAP_RATIO=1.5;
const starHash=t=>[...t].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const starFor=(value,key,used)=>{
 const list=Object.keys(STAR_GIFTS).map(slug=>({slug,value:Math.round(FLOORS[slug]*100)})),gap=v=>Math.abs(Math.log(v/value));
 const best=Math.min(...list.map(g=>gap(g.value)));
 if(Math.exp(best)>STAR_SWAP_RATIO)return null;
 const near=list.filter(g=>gap(g.value)===best).sort((a,b)=>a.value-b.value);
 const same=near.filter(g=>g.value===near[0].value),fresh=same.filter(g=>!used.has(g.slug)),pool=fresh.length?fresh:same;
 return pool[starHash(key+':'+value)%pool.length];
};
const swapStarCoins=(key,items)=>{
 const out=items.map(it=>({...it})),cents=it=>Math.round(it.v*100);
 const min=Math.min(...Object.keys(STAR_GIFTS).map(s=>Math.round(FLOORS[s]*100))),used=new Set(out.filter(it=>!it.coin).map(it=>it.slug));
 for(const coin of out.filter(it=>it.coin&&cents(it)>=min).sort((a,b)=>b.v-a.v)){
  const gift=starFor(cents(coin),key,used);
  if(!gift)continue;
  const partner=out.filter(it=>it.coin&&cents(it)<Math.min(cents(coin),gift.value)).sort((a,b)=>a.v-b.v)[0];
  if(!partner)continue;
  const v=gift.value/100,ch=coin.ch*(coin.v-partner.v)/(v-partner.v);
  if(partner.ch+coin.ch-ch<=0)continue;
  partner.ch+=coin.ch-ch;
  const same=out.find(it=>it.slug===gift.slug);
  if(same)same.ch+=ch;else out.push({slug:gift.slug,v,ch});
  out.splice(out.indexOf(coin),1);
  used.add(gift.slug);
 }
 return out;
};
const lootCache={};
const caseTable=key=>{if(lootCache[key])return lootCache[key];const L=LOOT[key]||LOOT['case-fusion'],P=L.price,T=CASE_RTP*P,gifts=L.items.filter(s=>FLOORS[s]!==undefined).map(s=>({slug:s,v:FLOORS[s]}));let items;
 if(L.coins)items=L.coins.map(([v,ch],i)=>({slug:'coin',coin:true,v,ch,m:[.5,2,5][i]}));
 else if(P===0)items=gifts.map(g=>({...g,ch:100/gifts.length}));
 else if(P<=COIN_CASE_MAX){
  const values=gifts.map(g=>g.v);
  const mean=weights=>values.reduce((sum,value,i)=>sum+value*weights[i],0);
  let giftWeights=normW(values.map(value=>Math.pow(value,-GIFT_BETA)));
  let giftMean=mean(giftWeights);
  if(giftMean<=T){
   // Дорогие подарки позволяют удержать RTP, когда среднее монет и базовое среднее подарков слишком низкие.
   giftWeights=powFit(values,Math.min(T+P*.1,Math.max(...values)));
   giftMean=mean(giftWeights);
  }
  const baseGiftChance=Math.min(.9,COIN_GIFT_SHARE*T/giftMean);
  const coins=COIN_MULTS.map(m=>({slug:'coin',coin:true,m,v:Math.max(.01,Math.round(P*m*100)/100)}));
  const baseWeights=bellFit(coins.map(c=>c.v),P,(T-baseGiftChance*giftMean)/(1-baseGiftChance));
  const allowed=coins.map((coin,i)=>({coin,weight:baseWeights[i]})).filter(({coin})=>coin.v<=COIN_PRIZE_MAX);
  const coinWeights=normW(allowed.map(({weight})=>weight));
  const coinMean=allowed.reduce((sum,{coin},i)=>sum+coin.v*coinWeights[i],0);
  // Сохраняем форму распределения монет. Разницу в среднем возврате покрывают подарки.
  const giftChance=allowed.length===coins.length?baseGiftChance:(T-coinMean)/(giftMean-coinMean);
  items=[
   ...allowed.map(({coin},i)=>({...coin,ch:coinWeights[i]*(1-giftChance)*100})),
   ...gifts.map((gift,i)=>({...gift,ch:giftWeights[i]*giftChance*100}))
  ];
 }
 else{const w=powFit(gifts.map(g=>g.v),T);items=gifts.map((g,i)=>({...g,ch:w[i]*100}));}
 if(P>0)items=swapStarCoins(key,items);
 return lootCache[key]=items.sort((x,y)=>y.v-x.v);};
const caseLoot=(key=curCard()[1])=>{
 const box=gameCatalog?.cases[key];
 if(!gameOnline())return caseTable(key);
 if(!box)return [];
 const total=box.rewards.reduce((sum,w)=>sum+w.weight,0);
 return box.rewards.map(w=>({...w,v:w.value/100,ch:100*w.weight/total}));
};
const caseRtp=key=>{const {price}=LOOT[key]||LOOT['case-fusion'];return price?caseTable(key).reduce((t,i)=>t+i.ch/100*i.v,0)/price:null;};
// Монеты на баланс: своя карточка — стопка монет (чем больше множитель, тем больше монет и блеска).
const COIN_VARS='--c1:rgba(56,182,255,.24);--c2:rgba(56,182,255,.72);--glow:rgba(56,182,255,.55);--lip:#38b6ff';
const coinArt=it=>{const n=it.m>=5?5:it.m>=2?4:it.m>=1?3:it.m>=.5?2:1;return '<span class="cn-art" data-n="'+n+'" aria-hidden="true">'+'<i class="cn"></i>'.repeat(n-1)+'<i class="cn cn-f">'+gramGlyph+'</i>'+(n>=4?'<em></em><em></em>':'')+'</span>';};
const itemVars=it=>it.coin?COIN_VARS:tierVars(it.v,it.slug);
const itemArt=(it,lazy=false)=>it.coin?coinArt(it):'<img src="media/gifts/'+it.slug+'.webp" alt=""'+(lazy?' loading="lazy" decoding="async"':'')+'>';
const plAward=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'награда':a>=2&&a<=4&&(b<12||b>14)?'награды':'наград';};
const giftFull=s=>{const m=(GIFT_MODELS[s]||[])[0];return giftTitle(s)+(m?' · '+m:'');};
const tierVars=(v,s)=>{const [c1,c2,glow]=tierCols(v,s);return '--c1:'+c1+';--c2:'+c2+';--glow:'+glow+';--lip:'+tierSolid(v,s);};
const gemAmt=v=>'<span class="gem-amt">'+fmtAmt(v)+'<span class="coin">'+icon('gram')+'</span><span class="sr-only"> GRAM</span></span>';
const rwCard=(it,cls='rw',giftLabel=giftFull)=>'<figure class="'+(it.coin?'is-coin ':'')+cls+'" style="'+itemVars(it)+'">'+itemArt(it,true)+'<figcaption><b>'+(it.coin?'На баланс':giftLabel(it.slug))+'</b>'+gemAmt(it.v)+'</figcaption></figure>';
const caseRewardCard=(it,cls)=>rwCard(it,cls,slug=>giftTitle(slug)+(isStar(slug)?'':' (Random)'));
const rewardsHtml=items=>'<section class="op-rewards" aria-label="Возможные награды"><div class="op-rw-head"><h2>Возможные награды</h2><span>'+items.length+' '+plAward(items.length)+'</span></div><div class="rw-grid">'+items.map(it=>caseRewardCard(it)).join('')+'</div></section>';
const backGlyph='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
const recordCase=(credit,sold=false)=>{
 const {name,qty,cost,wins}=reveal;
 recordActivity({kind:'case',name,qty,cost,wins,credit,sold});
};
const keepWins=()=>{
 if(!reveal||reveal.receipt)return;
 let credit=0;
 for(const win of reveal.wins){
  if(win.coin)credit+=win.v;
  else inventory.push(win.slug);
 }
 if(credit){balance=Math.round((balance+credit)*100)/100;syncBalance();}
 recordCase(credit);
};
const closeReveal=()=>{const el=document.querySelector('.rv-pop');if(el)el.remove();document.body.classList.remove('rv-open');reveal=null;};
const showReveal=()=>{
 const coins=reveal.wins.filter(w=>w.coin),gifts=reveal.wins.filter(w=>!w.coin);
 const cTot=Math.round(coins.reduce((total,w)=>total+w.v,0)*100)/100;
 const merged=coins.length>1,allC=gifts.length===0,nGift=gifts.length;
 const coinWin=merged?{...coins[0],v:cTot,m:Math.max(3,...coins.map(w=>w.m))}:coins[0];
 const wins=(coinWin?[...gifts,coinWin]:gifts).sort((x,y)=>y.v-x.v);
 const one=wins.length===1;
 const [,,price]=curCard();let el=document.querySelector('.rv-pop');if(!el){el=document.createElement('div');el.className='rv-pop';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Ваш выигрыш');document.body.append(el);}el.style.setProperty('--rgb',caseTone());el.innerHTML='<div class="rv-card"><p class="rv-kicker">Ваш выигрыш</p>'+(one?'<div class="rv-one"><i class="rv-rays"></i>'+caseRewardCard(wins[0],'rw rw-big')+'</div>':'<div class="rv-grid" data-n="'+wins.length+'">'+wins.map((w,i)=>caseRewardCard(w,'rw rw-mini" data-i="'+i)).join('')+'</div>')+(one?'':'<p class="rv-total">Итого '+gemAmt(reveal.total)+'</p>')+(allC?'<div class="rv-actions one"><button type="button" class="cta rv-sell">Зачислить '+gemAmt(reveal.total)+'</button></div>':'<div class="rv-actions"><button type="button" class="cta rv-sell">Продать за '+gemAmt(reveal.total)+'</button><button type="button" class="cta rv-keep">Забрать</button></div>'+(cTot?'<p class="rv-note">'+gemAmt(cTot)+' монетами — сразу на баланс</p>':''))+(!allC?'<button type="button" class="cta outline rv-upgrade">В апгрейд</button>':'')+(Number(price)&&!caseEnded(curCase)?'<button type="button" class="rv-again">'+icon('refresh')+'<span>Открыть ещё за '+fmtAmt(Number(price)*quantity)+'</span></button>':'')+fairProofButton(reveal.receipt)+'</div>';document.body.classList.add('rv-open');revealFx(el,reveal.wins,Number(price),allC,wins.length);
 if(merged&&!fxRM())mergeRevealCoins(el,coins,cTot);
 const sell=el.querySelector('.rv-sell');
 if(reveal.receipt&&allC)sell.textContent='Готово';
 if(reveal.receipt&&!allC)sell.innerHTML='Продать за '+gemAmt(reveal.total-cTot);
 if(reveal.nftLocked){
  el.setAttribute('aria-label','Приз FREE NFT заблокирован');
  el.querySelector('.rv-kicker').textContent='Приз FREE NFT заблокирован';
  sell.textContent=gameNftUnlocked?'Апгрейд · 75%':'Пригласить 6 друзей';
  el.querySelector('.rv-keep').textContent='Закрыть';
  el.querySelector('.rv-upgrade')?.remove();
 }else if(reveal.locked&&!allC)sell.textContent='Продать после депозита';
 sell.onclick=async e=>{
  if(gameBusy)return;
  if(reveal.nftLocked){if(!startNftUpgrade())void openNftProgress();return;}
  const {receipt,total,locked,held}=reveal;
  if(locked&&!allC){keepWins();closeReveal();render(false);toast('Приз в инвентаре. Продажа и вывод — после депозита от '+unlockTonLabel());openDepositModal(document.querySelector('[data-deposit-open],a[href="#deposit"]')||document.body);return;}
  if(held){closeReveal();render(false);toast(coin(fmtAmt(held))+' зачислятся после депозита от '+unlockTonLabel());return;}
  let credit=total;
  if(receipt&&!allC){
   const sold=await gameAction('sell',{receipt});
   if(!sold)return;
   credit=sold.credit/100;
  }else if(!receipt){
   balance=Math.round((balance+total)*100)/100;recordCase(total,!allC);
  }
  fxCoinsTo(e.target.closest('button'),allC?7:10);caseSfx.cash();
  closeReveal();syncBalance();render(false);toast((allC?'Зачислено на баланс ':'Продано за ')+coin(fmtAmt(credit)));
 };
 const kp=el.querySelector('.rv-keep');if(kp)kp.onclick=()=>{if(reveal.nftLocked){closeReveal();render(false);return;}if(cTot){fxCoinsTo(kp,5);caseSfx.coins(4);}else caseSfx.keep();keepWins();closeReveal();render(false);toast((nGift>1?'Подарки добавлены в инвентарь':'Подарок добавлен в инвентарь')+(cTot?' · на баланс '+coin(fmtAmt(cTot)):''));};
 const upgradeWin=el.querySelector('.rv-upgrade');
 if(upgradeWin)upgradeWin.onclick=()=>{
  if(gameBusy)return;
  const offset=inventory.length;
  keepWins();
  upStake=(reveal.receipt?gifts.map(gift=>serverInventory.findIndex(owned=>owned.id===gift.id)):gifts.map((_,i)=>offset+i))
   .filter(i=>i>=0).slice(0,UP_MAX_STAKE);
  upTargets=[];upPct=0;upPreset=null;upResult=null;upMode='target';
  closeReveal();location.hash='upgrade';
 };
 const again=el.querySelector('.rv-again');
 if(again)again.onclick=()=>{keepWins();closeReveal();render(false);startSpin(false);};
 el.querySelector('.rv-sell').focus({preventScroll:true});};
const opening=()=>{
 const card=curCard(),[name,key,price]=card;
 const free=Number(price)===0,claimed=free&&claimedFreeCases.has(key),ended=caseEnded(key);
 const nftCase=key==='case-free-gold',nftAvailable=gameOnline()&&gameMode==='standard';
 const label=nftCase&&!nftAvailable?'Откройте в обычном режиме Telegram':ended?'Событие завершилось':claimed?'Уже открыт':free?'Открыть бесплатно':'Открыть за '+coin(fmtAmt(Number(price)*quantity));
 const quantities=free?'':'<div class="quantity" role="group" aria-label="Количество кейсов">'+[1,2,3,4,5].map(n=>'<button type="button" data-quantity="'+n+'" aria-pressed="'+(n===quantity)+'">'+(tiktokMode?n:'x'+n)+'</button>').join('')+'</div>';
 return uliveHtml('cases')+'<section class="op" style="--rgb:'+caseTone()+'">'
  +'<div class="op-head"><a class="op-back" href="#cases" aria-label="Назад к кейсам">'+backGlyph+'</a><h1>'+name+'</h1>'+(free?'Бесплатно':coin(price))+sndBtn('op-snd')+'</div>'
  +'<div class="op-stage" id="case-stage"><i class="op-rays"></i><img class="op-art" src="'+caseImage(card)+'" alt="Кейс '+name+'"></div>'
  +quantities+'<div class="op-actions'+(free?' free':'')+'"><button type="button" class="cta op-open" id="spin-btn" '+(claimed||ended||nftCase&&!nftAvailable?'disabled':'')+'>'+label+'</button>'
  +(nftCase&&nftAvailable?
   (claimed?'<button type="button" class="cta outline" data-nft-progress>Прогресс FREE NFT</button>':'<a class="cta outline" href="https://t.me/ChefGift">Подписаться на @ChefGift</a>')
    +'<p class="rv-note">Пригласите 6 друзей, затем выиграйте апгрейд приза с шансом 75%. После этого подарок можно продать или вывести.</p>':'')
  +(free||ended?'':'<button type="button" class="cta op-fast" id="spin-fast">'+icon('bolt')+'<span>Быстро</span></button>')+'</div><div class="fair-entry">'+fairGuideButton(key)+'</div></section>'+rewardsHtml(caseLoot());
};

// ── Апгрейд по модели Upgrader ─────────────────────────────────────────────
// Ставка (подарки из инвентаря и/или GRAM с баланса) → цель (1–4 подарка из каталога) →
// шанс = UP_RTP × ставка / цель (house edge 15%) → один ролл.
// Выигрыш: ставка меняется на цель. Проигрыш: ставка сгорает. Частичного исхода нет.
// Колесо: зона выигрыша шириной «шанс × 360°»; ролл r∈[0,1) ставит указатель на r×360° от начала зоны,
// поэтому попадание в зону ⇔ r < шанс. Демо: Math.random в браузере; в проде ролл должен считать сервер (provably fair).
const UP_RTP=.85,UP_DISPLAY_RTP=.96,UP_MIN=0.01,UP_MAX=0.8,UP_MAX_STAKE=6,UP_MAX_TARGETS=4;
const TIKTOK_UP_CHANCE=0.95;
let upMode='stake',upStake=[],upPct=0,upTargets=[],upPreset=null,upSort='desc',upSpinning=false,upResult=null,upRot=0;
const plGift=n=>{const a=n%10,b=n%100;return a===1&&b!==11?'подарок':a>=2&&a<=4&&(b<12||b>14)?'подарка':'подарков';};
const upList=()=>upSort==='desc'?marketSlugs:[...marketSlugs].reverse();
const upGram=()=>Math.floor(Math.round(balance*100)*upPct/100)/100;
const upStakeItems=()=>upStake.map(i=>inventory[i]).filter(Boolean);
const upStakeVal=()=>upStakeItems().reduce((t,s)=>t+(FLOORS[s]||0),0)+upGram();
const upTargetVal=()=>upTargets.reduce((t,s)=>t+(FLOORS[s]||0),0);
const upChanceOf=(st,tv)=>activeNftUpgrade()&&st===tv?0.75:st>0&&tv>0?(gameOnline()?gameCatalog.upgradeRtp:UP_RTP)*st/tv:0;
const upOk=c=>c>=UP_MIN&&c<=UP_MAX;
const shownUpgradeChance=chance=>tiktokBoostActive()&&upOk(chance)?TIKTOK_UP_CHANCE:chance;
const fmtPct=c=>numberLabel((c*100).toFixed(2)+'%');
const upChTxt=c=>c>UP_MAX?numberLabel('>90%'):c<UP_MIN?numberLabel('<1%'):fmtPct(upDisplayChance(c));
// Витрина показывает шанс как при RTP 96% (×2 → 48%), реальный бросок остаётся на RTP 85%.
const upDisplayChance=chance=>{
 if(!(chance>0))return 0;
 if(activeNftUpgrade())return chance;
 if(tiktokBoostActive()&&upOk(chance))return TIKTOK_UP_CHANCE;
 return Math.min(1,chance*UP_DISPLAY_RTP/(gameOnline()?gameCatalog.upgradeRtp:UP_RTP));
};
function upRoll(chance){
 const roll=Math.random();
 return {roll,win:roll<shownUpgradeChance(chance)};
}
const upWhy=c=>c>UP_MAX?'Выберите подарок дороже':'Цель слишком дорогая для этой ставки';
const upReady=()=>{const st=upStakeVal(),tv=upTargetVal();return !upSpinning&&st>0&&tv>0&&upOk(upChanceOf(st,tv));};
const upTouch=()=>{upResult=null;upRot=Math.ceil(upRot/360-1e-9)*360;};
// Короткие аудиосэмплы для кейсов и апгрейда.
let upSnd=true;
try{upSnd=localStorage.getItem('cg-snd')!=='0';}catch(_){}
let upAC=null,sfxMaster=null;
const sfxNames=['tick','tick-alt','latch','impact','sweep','coin','coins'];
const sfxBuffers=new Map();
const upAudio=()=>{
 if(!upSnd)return null;
 try{
  if(!upAC){
   upAC=new(window.AudioContext||window.webkitAudioContext)();
   sfxMaster=upAC.createGain();
   sfxMaster.gain.value=.85;
   sfxMaster.connect(upAC.destination);
   for(const name of sfxNames){
    const sample=fetch('media/sfx/'+name+'.mp3').then(response=>{
     if(!response.ok)throw new Error('Audio unavailable');
     return response.arrayBuffer();
    }).then(data=>upAC.decodeAudioData(data)).catch(()=>null);
    sfxBuffers.set(name,sample);
   }
  }
  if(upAC.state==='suspended'||upAC.state==='interrupted')upAC.resume().catch(()=>{});
  return upAC;
 }catch(_){return null;}
};
const sfxPlay=(name,volume,rate=1,delay=0)=>{
 const ac=upAudio();
 if(!ac)return;
 const start=ac.currentTime+delay;
 sfxBuffers.get(name).then(buffer=>{
  if(!buffer||!upSnd||ac.currentTime>start+.14)return;
  const source=ac.createBufferSource(),gain=ac.createGain();
  source.buffer=buffer;
  source.playbackRate.value=rate;
  gain.gain.value=volume;
  source.connect(gain).connect(sfxMaster);
  source.onended=()=>{source.disconnect();gain.disconnect();};
  source.start(Math.max(start,ac.currentTime));
 });
};
const sfxTick=(volume,rate)=>{
 const take=fxR()<.55?'tick':'tick-alt';
 sfxPlay(take,volume*(take==='tick'?1.1:1),rate*(.92+fxR()*.17));
};
const upSfx={
 tick:()=>sfxTick(.20,1.04),
 win:()=>{sfxPlay('impact',.42,1.04);sfxPlay('coins',.42,1.08,.09);sfxPlay('coin',.38,1.18,.25);},
 lose:()=>{sfxPlay('impact',.36,.74);sfxPlay('latch',.16,.81,.065);}
};
const upHap=k=>{try{const h=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.HapticFeedback;if(h){if(k==='tick')h.selectionChanged();else if(k==='land'||k==='tap')h.impactOccurred(k==='land'?'heavy':'light');else h.notificationOccurred(k==='win'?'success':'error');}else if(navigator.vibrate&&k!=='tick'&&k!=='tap')navigator.vibrate(k==='win'?[25,60,25,60,40]:k==='land'?30:90);}catch(_){}};
const sndBtn=cls=>'<button type="button" class="'+cls+(upSnd?' on':'')+'" aria-pressed="'+upSnd+'" aria-label="Звук">'+icon(upSnd?'snd':'mute')+'</button>';
const sndToggle=t=>{
 upSnd=!upSnd;
 try{localStorage.setItem('cg-snd',upSnd?'1':'0');}catch(_){}
 if(sfxMaster)sfxMaster.gain.value=upSnd?.85:0;
 t.classList.toggle('on',upSnd);
 t.setAttribute('aria-pressed',String(upSnd));
 t.innerHTML=icon(upSnd?'snd':'mute');
 if(upSnd)caseSfx.deal(1);
};

// ===== Кейсы: анимации и звук =====
// Эффекты берут случайность из своего генератора, а не из Math.random: на Math.random держится бросок (и подмены в тестах).
let fxSeed=(Date.now()%2147483646)+1;const fxR=()=>(fxSeed=fxSeed*16807%2147483647)/2147483647;
const fxRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const fxLvl=(w,P)=>P<=0?0:w.v>=P*3?2:w.v>=P?1:0; // 0 — дешевле кейса, 1 — окупился, 2 — крупный (×3 и больше)
const caseSfx={
 charge:d=>{sfxPlay('latch',.34,.9);sfxPlay('sweep',.50,d<.3?1.18:.82,Math.max(0,d-.25));},
 whoosh:()=>sfxPlay('sweep',.55,.88),
 tick:()=>sfxTick(.29,.93),
 riser:d=>sfxPlay('sweep',.18,Math.max(.7,1.28-d*.15)),
 land:lvl=>{
  sfxPlay('impact',lvl>=2?.68:.49,lvl>=2?.89:1.04);
  if(lvl>=1)sfxPlay('coin',lvl>=2?.48:.31,1.02,.08);
 },
 coins:n=>{
  sfxPlay('coins',n>=7?.58:.43,n>=7?.96:1.15);
  if(n>=5)sfxPlay('coin',.37,1.10,.18+fxR()*.08);
 },
 reveal:(lvl,coins)=>{
  if(coins){caseSfx.coins(lvl?8:4);return;}
  sfxPlay('latch',.40,lvl>=2?.92:1.10);
  sfxPlay('coin',lvl?.47:.28,lvl>=2?.99:1.20,.12);
  if(lvl>=2)sfxPlay('coins',.48,.93,.20);
 },
 deal:i=>sfxTick(.25,.87+i*.045),
 keep:()=>{sfxPlay('sweep',.35,1.11);sfxPlay('latch',.20,1.24,.09);},
 cash:()=>{sfxPlay('latch',.33,1.15);sfxPlay('coins',.56,1.04,.05);}
};
const fxLayer=()=>{let l=document.getElementById('fx-layer');if(!l){l=document.createElement('div');l.id='fx-layer';l.setAttribute('aria-hidden','true');document.body.append(l);}return l;};
const fxAdd=(cls,style,life)=>{const e=document.createElement('i');e.className=cls;e.setAttribute('style',style);fxLayer().append(e);setTimeout(()=>e.remove(),life);return e;};
const fxCenter=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];};
// Искры (или монетки, cls 'fx-cn') разлетаются из точки.
const fxBurst=(x,y,{n=18,cols=['#ffd371','#fff'],dist=[60,140],size=[4,9],dur=[550,900],cls='fx-sp'}={})=>{if(fxRM())return;for(let i=0;i<n;i++){const a=fxR()*Math.PI*2,d=dist[0]+fxR()*(dist[1]-dist[0]),z=size[0]+fxR()*(size[1]-size[0]),t=dur[0]+fxR()*(dur[1]-dur[0]);fxAdd(cls,'left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px;--dx:'+(Math.cos(a)*d).toFixed(1)+'px;--dy:'+(Math.sin(a)*d).toFixed(1)+'px;--s:'+z.toFixed(1)+'px;--c:'+cols[i%cols.length]+';--t:'+t.toFixed(0)+'ms',t+80);}};
const fxRing=(x,y,col='#ffd371',size=120)=>{if(fxRM())return;fxAdd('fx-ring','left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px;--c:'+col+';--z:'+size+'px',760);};
const fxConfetti=(n,cols)=>{if(fxRM())return;const W=innerWidth;for(let i=0;i<n;i++){const t=1700+fxR()*1500,dl=fxR()*300;fxAdd('fx-cf','left:'+(fxR()*W).toFixed(0)+'px;--dx:'+((fxR()-.5)*180).toFixed(0)+'px;--r:'+((fxR()-.5)*1440).toFixed(0)+'deg;--c:'+cols[i%cols.length]+';--t:'+t.toFixed(0)+'ms;--w:'+(5+fxR()*5).toFixed(1)+'px;animation-delay:'+dl.toFixed(0)+'ms',t+dl+100);}};
// Монеты летят от кнопки к балансу в шапке, баланс «подпрыгивает».
const fxCoinsTo=(from,n=8)=>{const bal=document.querySelector('#top .top-right>.amount .coin')||document.querySelector('#top .top-right>.amount');if(!from||!bal||fxRM())return;const [x1,y1]=fxCenter(bal),fr=from.getBoundingClientRect();for(let i=0;i<n;i++){const x0=fr.left+fr.width*(.25+fxR()*.5),y0=fr.top+fr.height/2,d=i*55,t=620+fxR()*220;fxAdd('fx-cw','left:'+x0.toFixed(0)+'px;top:'+y0.toFixed(0)+'px;--dx:'+(x1-x0).toFixed(0)+'px;--dy:'+(y1-y0).toFixed(0)+'px;--t:'+t.toFixed(0)+'ms;animation-delay:'+d+'ms',t+d+80).innerHTML='<b>'+gramGlyph+'</b>';}
 setTimeout(()=>{const a=document.querySelector('#top .top-right>.amount');if(a){a.classList.remove('fx-bump');void a.offsetWidth;a.classList.add('fx-bump');}caseSfx.coins(3);},700);};
// Перед рулеткой: кейс трясётся под нарастающий звук и взрывается искрами.
const caseChargeFx=(stage,fast)=>{const d=fast?.22:.62;caseSfx.charge(d);upHap('tap');const art=stage.querySelector('.op-art')||stage,[x,y]=fxCenter(art),col='rgb('+caseTone()+')';setTimeout(()=>{fxRing(x,y,col,190);fxBurst(x,y,{n:fast?14:28,cols:[col,'#ffd371','#fff'],dist:[80,190],size:[4,10]});},d*720);};
// Рулетка: один requestAnimationFrame на все ленты — щелчок и «удар» по стрелке на каждом предмете, подсветка центра, полосы скорости.
const caseSpinFx=(fast,qty,dur,gap)=>{const rm=fxRM(),fullEffects=qty<3&&!rm,S=[],P=Number(curCard()[2]);let raf=0,lastTick=-1e9,lastHap=-1e9,riserT=0;
 const frame=now=>{let live=0;S.forEach(s=>{if(s.done)return;if(!s.strip.isConnected){s.done=true;return;}live++;const tx=s.target*(s.animation.effect.getComputedTiming().progress??0),idx=Math.round((s.half-tx-s.c0)/s.pitch);
   if(idx!==s.idx){const el=s.strip.children[idx];if(s.el)s.el.classList.remove('r-center');if(el)el.classList.add('r-center');s.el=el;
    if(s.idx!==undefined&&now-lastTick>26){lastTick=now;caseSfx.tick();if(fullEffects){s.kick?.cancel();s.kick=s.pin.animate([{transform:'translateX(-3px) scaleY(1.05)'},{transform:'none'}],{duration:150,easing:'ease-out'});}if(now-lastHap>70){lastHap=now;upHap('tick');}}s.idx=idx;}
   if(fullEffects){const v=s.lt?Math.abs(tx-s.lx)/Math.max(1,now-s.lt):0;s.lx=tx;s.lt=now;s.spd=s.spd*.75+Math.min(1,v/2.4)*.25;s.speed.style.opacity=(s.spd*.95).toFixed(2);}});
  raf=live?requestAnimationFrame(frame):0;};
 return {
  add:(strip,cont,animation,target)=>{const a=strip.children[0],b=strip.children[1];S.push({strip,animation,target,speed:cont.querySelector('.r-fx'),pin:cont.querySelector('.roulette-pin'),c0:a.offsetLeft+a.offsetWidth/2,pitch:(b.offsetLeft-a.offsetLeft)||1,half:cont.clientWidth/2,spd:0,lt:0});},
  run:()=>{caseSfx.whoosh();raf=requestAnimationFrame(frame);if(!fast){const len=dur*.5+.06;riserT=setTimeout(()=>{if(document.body.dataset.page==='opening')caseSfx.riser(len);},30+(qty-1)*gap+dur*500);}},
  land:(q,wEl,win)=>{const s=S[q];if(s){s.done=true;s.speed.style.opacity='0';if(s.el&&s.el!==wEl)s.el.classList.remove('r-center');wEl.classList.add('r-center');}
   if(!wEl.isConnected||document.body.dataset.page!=='opening')return;const lvl=fxLvl(win,P);caseSfx.land(lvl);upHap(lvl>=2?'win':'land');if(rm)return;
   const [x,y]=fxCenter(wEl),col=win.coin?'#38b6ff':'#ffd371';fxRing(x,y,col,lvl?180:120);fxBurst(x,y,{n:(qty>=3?[4,8,14]:[8,18,32])[lvl],cols:lvl>=2?['#ffd371','#fff','#ffe9a8']:[col,'#fff'],dist:[40,lvl?160:90],size:[3,lvl?9:6]});
   if(lvl>=2){wEl.classList.add('rare');const r=wEl.closest('.roulettes');if(r){r.classList.remove('fx-shake');void r.offsetWidth;r.classList.add('fx-shake');}}},
  stop:()=>{if(raf)cancelAnimationFrame(raf);raf=0;clearTimeout(riserT);S.forEach(s=>{s.done=true;});}
 };};
const mergeRevealCoins=async(el,coins,total)=>{
 const card=el.querySelector('.rw.is-coin');
 const stack=card.querySelector('.cn-f');
 const amount=card.querySelector('.gem-amt').firstChild;
 const lane=document.createElement('div');
 lane.className='rv-merge-lane';
 lane.setAttribute('aria-hidden','true');
 lane.innerHTML=coins.map(w=>'<span class="rv-merge-coin">'+gemAmt(w.v)+'</span>').join('');
 el.querySelector('.rv-kicker').after(lane);
 amount.nodeValue=fmtAmt(0);

 const tokens=[...lane.children];
 const entrance=lane.animate([{opacity:0,translate:'0 -8px'},{opacity:1,translate:'0 0'}],{
  duration:260,delay:140,easing:'ease-out',fill:'backwards'
 });
 await entrance.finished.catch(()=>{});
 await Promise.allSettled(card.getAnimations().map(anim=>anim.finished));
 if(!lane.isConnected)return;

 const [targetX,targetY]=fxCenter(stack);
 let sum=0,pulse;
 await Promise.all(tokens.map(async(token,i)=>{
  const [x,y]=fxCenter(token),dx=targetX-x,dy=targetY-y;
  const flight=token.animate([
   {transform:'translate(0,0) scale(1)',opacity:1},
   {transform:'translate('+dx*.45+'px,'+dy*.18+'px) scale(.9)',offset:.42,opacity:1},
   {transform:'translate('+dx+'px,'+dy+'px) scale(.28)',opacity:0}
  ],{duration:380,delay:i*120,easing:'cubic-bezier(.42,0,.7,1)',fill:'forwards'});
  try{await flight.finished;}catch{return;}
  if(!lane.isConnected)return;
  token.style.visibility='hidden';
  sum+=Math.round(coins[i].v*100);
  amount.nodeValue=fmtAmt(sum/100);
  sfxPlay('coin',.20,1+i*.06);
  pulse?.cancel();
  pulse=stack.animate([
   {scale:1,filter:'brightness(1)'},
   {scale:1.24,filter:'brightness(1.7)',offset:.3},
   {scale:1,filter:'brightness(1)'}
  ],{duration:300,easing:'ease-out'});
 }));
 if(!lane.isConnected)return;
 amount.nodeValue=fmtAmt(total);
 const collapse=lane.animate([{height:lane.offsetHeight+'px'},{height:'0px'}],{
  duration:220,easing:'ease-in-out',fill:'forwards'
 });
 await collapse.finished.catch(()=>{});
 lane.remove();
};
// Окно выигрыша: карточки «раздаются» со щелчками, затем звук и эффект по уровню выигрыша.
const revealFx=(el,wins,P,allC,n)=>{const lvl=Math.max(...wins.map(w=>fxLvl(w,P)));el.classList.add('lvl'+lvl);const k=el.querySelector('.rv-kicker');if(lvl>=2&&k)k.textContent='Крупный выигрыш!';
 for(let i=0;i<n&&n>1;i++)setTimeout(()=>{if(el.isConnected)caseSfx.deal(i);},60+i*80);
 setTimeout(()=>{if(!el.isConnected)return;caseSfx.reveal(lvl,allC);if(lvl>=1)upHap('win');if(fxRM())return;const c=el.querySelector('.rw-big,.rv-grid')||el,[x,y]=fxCenter(c);
  if(allC)fxBurst(x,y,{n:lvl?26:12,cls:'fx-cn',dist:[60,lvl?190:120],size:[12,20],dur:[1000,1400],cols:['#38b6ff']});
  else fxBurst(x,y,{n:lvl?30:14,cols:['#ffd371','#fff','rgb('+caseTone()+')'],dist:[90,210]});
  if(lvl>=2)fxConfetti(80,['#ffd371','#ffffff','#7cc8ff','#ff7ab6','rgb('+caseTone()+')']);},n>1?n*80+140:260);};
// Пресеты: ×N — цель ≈ ставка × N; X% — цель с витринным шансом ≈ X%. Берём один подарок с ближайшей ценой в допустимом диапазоне шанса.
const upPick=want=>{const st=upStakeVal();let best=null,bd=Infinity;for(const s of marketSlugs){if(!upOk(upChanceOf(st,FLOORS[s])))continue;const d=Math.abs(Math.log(FLOORS[s]/want));if(d<bd){bd=d;best=s;}}return best;};
const upApplyPreset=()=>{if(upPreset===null)return;const p=targetStrip[upPreset][1],st=upStakeVal();if(!st){upTargets=[];toast('Сначала выберите подарки или GRAM для ставки');return;}const s=upPick(p.m?st*p.m:UP_DISPLAY_RTP*st/p.c);upTargets=s?[s]:[];if(!s)toast('Нет подходящего подарка для этой ставки');};
// Кольцо с зоной выигрыша неподвижно (зона по центру внизу: 0% внизу, 100% — полный круг); вращается только стрелка.
// Бросок r ∈ [0,1): стрелка останавливается на угле «начало зоны + r × 360°», поэтому попадание в зону ⇔ r < шанс.
const upArcCss=z=>'stroke-dasharray:'+(z*360).toFixed(2)+' 360;transform:rotate('+(90-z*180).toFixed(2)+'deg)';
const upEdgeCss=(a,on)=>'transform:rotate('+a.toFixed(2)+'deg);opacity:'+(on?.9:0);
const upWheelSvg=z=>{const e=z>0&&z<1;
 return '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="u-rim-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4d2987"/><stop offset=".3" stop-color="#a576f8"/><stop offset=".55" stop-color="#e0a2c0"/><stop offset=".78" stop-color="#ffd291"/><stop offset="1" stop-color="#906043"/></linearGradient><linearGradient id="u-gold-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#ffc94d"/><stop offset="1" stop-color="#f08c12"/></linearGradient><radialGradient id="u-face-g"><stop offset=".55" stop-color="#0b0814"/><stop offset="1" stop-color="#241a31"/></radialGradient></defs>'
 +'<circle cx="100" cy="100" r="93" fill="url(#u-face-g)"/><circle class="u-rim" cx="100" cy="100" r="96" fill="none" stroke="url(#u-rim-g)" stroke-width="7"/><circle class="u-lights" cx="100" cy="100" r="96" fill="none" pathLength="360" stroke-dasharray="0 15" stroke-linecap="round" stroke-width="2.6"/>'
 +'<circle class="u-band" cx="100" cy="100" r="78" fill="none" stroke-width="22"/><circle class="u-segs" cx="100" cy="100" r="78" fill="none" stroke-width="22" pathLength="360" stroke-dasharray="0.7 9.3"/>'
 +'<circle class="u-arc" cx="100" cy="100" r="78" fill="none" stroke-width="22" pathLength="360" style="'+upArcCss(z)+'"/>'
 +'<line class="u-edge" x1="100" y1="34" x2="100" y2="10" style="'+upEdgeCss(180-z*180,e)+'"/><line class="u-edge" x1="100" y1="34" x2="100" y2="10" style="'+upEdgeCss(180+z*180,e)+'"/>'
 +'<circle cx="100" cy="100" r="89.5" fill="none" stroke="#0000007a" stroke-width="1.5"/><circle cx="100" cy="100" r="66.5" fill="none" stroke="#0000007a" stroke-width="1.5"/><circle cx="100" cy="100" r="62" fill="none" stroke="#ffffff12" stroke-width="1"/></svg>';};
const upNeedle=()=>'<div class="u-needle" id="u-needle" data-rot="'+upRot+'" style="transform:rotate('+upRot+'deg)"><span class="u-trail"></span><svg class="u-arm" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="u-nd-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffcf5a"/><stop offset="1" stop-color="#b8670c"/></linearGradient><linearGradient id="u-nd-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0fff5"/><stop offset=".45" stop-color="#4ade80"/><stop offset="1" stop-color="#15803d"/></linearGradient><linearGradient id="u-nd-bad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe4e4"/><stop offset=".45" stop-color="#ff7a7a"/><stop offset="1" stop-color="#a51d1d"/></linearGradient></defs><path class="u-arm-body" d="M96.8 52 93.4 26 100 5l6.6 21-3.4 26Z"/><path class="u-arm-line" d="M100 50V11"/><circle class="u-arm-dot" cx="100" cy="13" r="1.9"/></svg></div>';
const upView=()=>{const st=upStakeVal(),tv=upTargetVal(),has=st>0&&tv>0,R=upResult,base=upChanceOf(st,tv),c=R?R.c:shownUpgradeChance(base),z=R||has?Math.min(c,1):0;
 const state=R?(R.win?' win':' lose'):upSpinning?' spin':has&&!upOk(base)?' bad':'';
 const head=R?(R.win?'Успех!':'Мимо'):has?fmtPct(upDisplayChance(c)):'Апгрейд';
 const sub=R?'Результат':activeNftUpgrade()?'FREE NFT':has?'×'+(tv/st).toFixed(2):'Выберите подарки';
 const label=head+', '+sub;
 const thumb=R?R.slug:upTargets.length?[...upTargets].sort((a,b)=>FLOORS[b]-FLOORS[a])[0]:'';
 return {c,z,state,head,sub,label,thumb};};
const upThumb=s=>s?'<img class="u-hub-img" src="media/gifts/'+s+'.webp" alt="">':'';
const upSndBtn=()=>'<button type="button" class="u-snd'+(upSnd?' on':'')+'" aria-pressed="'+upSnd+'" aria-label="Звук">'+icon(upSnd?'snd':'mute')+'</button>';
const upDial=()=>{const v=upView();
 return '<div class="dial'+v.state+'" id="u-dial">'+upSndBtn()+'<div class="ring u-wh" role="img" aria-label="'+v.label+'"><div class="u-wheel" id="u-wheel">'+upWheelSvg(v.z)+'</div>'+upNeedle()+'<div class="u-hub" data-thumb="'+v.thumb+'">'+upThumb(v.thumb)+'<strong>'+v.head+'</strong><small>'+v.sub+'</small></div></div></div>';};
const upPatch=()=>{const d=screen.querySelector('#u-dial');if(!d||upSpinning)return false;const v=upView(),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,e=v.z>0&&v.z<1;
 d.className='dial'+v.state;d.querySelector('.ring').setAttribute('aria-label',v.label);
 d.querySelector('.u-arc').style.cssText=upArcCss(v.z);const [e1,e2]=d.querySelectorAll('.u-edge');e1.style.cssText=upEdgeCss(180-v.z*180,e);e2.style.cssText=upEdgeCss(180+v.z*180,e);
 const hub=d.querySelector('.u-hub');if(hub.dataset.thumb!==v.thumb){hub.querySelector('.u-hub-img')?.remove();if(v.thumb)hub.insertAdjacentHTML('afterbegin',upThumb(v.thumb));hub.dataset.thumb=v.thumb;}
 hub.querySelector('small').textContent=v.sub;hub.querySelector('strong').textContent=v.head;
 const nd=d.querySelector('#u-needle'),from=Number(nd.dataset.rot)||0;
 if(from!==upRot){nd.getAnimations().forEach(x=>x.cancel());nd.style.transform='rotate('+upRot+'deg)';nd.dataset.rot=upRot;if(!rm)nd.animate([{transform:'rotate('+from+'deg)'},{transform:'rotate('+upRot+'deg)'}],{duration:700,easing:'cubic-bezier(.3,.7,.2,1)'});}
 return true;};
// Во время вращения: стрелка зелёная, когда она над зоной; щелчок (звук + вибро) на каждом секторе; шлейф по скорости.
const upWatch=(nd,c,dur)=>{const dial=nd.closest('.dial'),arm=nd.querySelector('.u-arm'),s0=180-c*180,end=performance.now()+dur*1000+60,rm=fxRM();let seg=null,last=0,lastH=0,prev=null,tick;
 const step=t=>{if(!nd.isConnected||!upSpinning||!dial)return;const m=new DOMMatrixReadOnly(getComputedStyle(nd).transform),ang=(Math.atan2(m.b,m.a)*180/Math.PI+360)%360;
  dial.classList.toggle('hot',((ang-s0)%360+360)%360<c*360);
  if(prev!==null){let v=ang-prev;if(v>180)v-=360;if(v<-180)v+=360;nd.style.setProperty('--spd',Math.min(1,Math.abs(v)/10).toFixed(2));}prev=ang;
  const k=Math.floor(ang/10);if(seg!==null&&k!==seg&&t-last>45){if(!rm){tick?.cancel();tick=arm.animate([{transform:'rotate(0)'},{transform:'rotate(-2.5deg)',offset:.35},{transform:'rotate(0)'}],{duration:140,easing:'ease-out'});}upSfx.tick();if(t-lastH>80){upHap('tick');lastH=t;}last=t;}seg=k;
  if(t<end)requestAnimationFrame(step);else nd.style.setProperty('--spd','0');};
 requestAnimationFrame(step);};
const upPod=key=>{const stake=key==='gift',list=stake?upStakeItems():upTargets,g=stake?upGram():0,val=stake?upStakeVal():upTargetVal(),on=upMode===(stake?'stake':'target'),filled=list.length>0||g>0;
 const name=list.length===1&&!g?giftTitle(list[0]):list.length?list.length+' '+plGift(list.length)+(g?' + GRAM':''):'GRAM';
 const body=filled?'<div class="pod-stack" data-n="'+(list.length?Math.min(list.length,3):1)+'">'+(list.length?list.slice(0,3).map(s=>'<img src="media/gifts/'+s+'.webp" alt="">').join(''):'<span class="pod-gram">'+icon('gram')+'</span>')+'</div><p><b>'+name+'</b>'+coin(fmtAmt(val))+'</p>':art(stake?'pod-gift-v3':'pod-boost-v3','',true)+'<p>'+(stake?'Выберите подарки для использования':'Выберите подарки для буста')+'</p>';
 return '<article class="pod'+(filled?' picked':'')+(on?' on':'')+'" data-pod="'+key+'" role="button" tabindex="0" aria-pressed="'+on+'" aria-label="'+(stake?'Ставка':'Цель')+(filled?': '+name+', '+fmtAmt(val)+' GRAM':'')+'">'+body+'</article>';};
const upHead=()=>upDial()+'<div class="upgrade-pair" id="u-pair">'+upPod('gift')+upPod('boost')+'</div>';
const upStakeRow=()=>{const g=upGram();return '<div class="stake"><div><small>Ставка</small><span id="u-stake-amt">'+coin(fmtAmt(upStakeVal()))+'</span></div><input class="track" id="u-gram" type="range" min="0" max="100" step="1" value="'+upPct+'" style="--p:'+upPct+'%" aria-label="GRAM из баланса в ставку" aria-valuetext="'+numberLabel(upPct+'%')+' баланса, '+fmtAmt(g)+' GRAM"'+(upSpinning||activeNftUpgrade()?' disabled':'')+'><span class="percent" id="u-pct">'+numberLabel(upPct+'%')+'</span></div>';};
const upCtrl=()=>activeNftUpgrade()?'<p class="rv-note">Чтобы вывести приз, выиграйте апгрейд. Шанс 75%. При проигрыше подарок сгорит.</p><div class="u-boostrow"><button type="button" id="u-go" class="cta goldbtn"'+(upSpinning?' disabled':'')+'>'+(upSpinning?'Крутим…':'Апгрейд · 75%')+'</button><button type="button" class="cta outline" data-nft-upgrade-cancel>Отложить</button></div>':'<div class="u-boostrow"><button type="button" class="u-bolt'+(fastBoost?' on':'')+'" aria-pressed="'+fastBoost+'" aria-label="Быстрый буст">'+icon('bolt')+'</button><button type="button" id="u-go" class="cta '+(upReady()?'goldbtn':'graybtn')+'"'+(upSpinning?' disabled':'')+'>'+(upSpinning?'Крутим…':'Забустить')+'</button></div><div class="targets" role="group" aria-label="Выберите цель"><small>Выберите цель</small><div class="target-row">'+targetStrip.map(([label,p],i)=>'<button type="button" class="seg'+(p.c===.35?' p':p.c===.55?' g':p.c===.75?' gr':'')+'" data-upreset="'+i+'" aria-pressed="'+(upPreset===i)+'">'+numberLabel(label)+'</button>').join('')+'</div></div>';
const upOwnedCard=(s,i)=>{const v=FLOORS[s]||0,sel=upStake.includes(i),[c1,c2,glow]=tierCols(v,s);return '<figure class="u-card u-pick'+(sel?' sel':'')+'" data-idx="'+i+'" tabindex="0" role="button" aria-pressed="'+sel+'" aria-label="'+giftTitle(s)+', '+fmtAmt(v)+' GRAM" style="--c1:'+c1+';--c2:'+c2+';--glow:'+glow+'"><span class="badge">'+coin(fmtAmt(v))+'</span>'+art('gifts/'+s)+'<figcaption>'+giftTitle(s)+'</figcaption></figure>';};
const upOwned=()=>inventory.map((s,i)=>[s,i]).sort((a,b)=>((FLOORS[b[0]]||0)-(FLOORS[a[0]]||0))*(upSort==='desc'?1:-1)).map(([s,i])=>upOwnedCard(s,i)).join('');
// Шанс и множитель на карточке — с учётом уже выбранных целей (для невыбранной: «если добавить её»).
const upTargetCardState=(s,stake,target)=>{
 const selected=upTargets.includes(s),total=target+(selected?0:FLOORS[s]);
 const chance=upChanceOf(stake,total),multiplier=stake>0?total/stake:0;
 const chanceText=stake>0?'шанс '+(upOk(chance)?fmtPct(upDisplayChance(chance)):upChTxt(chance)):'';
 return {
  selected,
  locked:!selected&&stake>0&&!upOk(chance),
  multiplier:stake>0?numberLabel('×'+(multiplier>=100?Math.round(multiplier):multiplier.toFixed(multiplier>=10?1:2))):'',
  chanceText:chanceText||'Random',
  label:giftTitle(s)+', '+fmtAmt(FLOORS[s])+' GRAM'+(chanceText?', '+chanceText:'')
 };
};
const upTCard=(s,stake,target)=>{
 const v=FLOORS[s],[c1,c2,glow]=tierCols(v,s);
 const state=upTargetCardState(s,stake,target);
 return '<figure class="u-card u-tcard'+(state.selected?' sel':'')+(state.locked?' lock':'')+'" data-tslug="'+s+'" tabindex="0" role="button" aria-pressed="'+state.selected+'" aria-label="'+state.label+'" style="--c1:'+c1+';--c2:'+c2+';--glow:'+glow+'"><span class="badge">'+coin(fmtAmt(v))+'</span><span class="u-x"'+(state.multiplier?'':' hidden')+'>'+state.multiplier+'</span>'+art('gifts/'+s)+'<figcaption>'+giftTitle(s)+'<small class="rnd">'+state.chanceText+'</small></figcaption></figure>';
};
const upTPages=list=>{
 const stake=upStakeVal(),target=upTargetVal();
 let html='';
 for(let i=0;i<list.length;i+=MARKET_PAGE)html+='<div class="u-market-page">'+list.slice(i,i+MARKET_PAGE).map(s=>upTCard(s,stake,target)).join('')+'</div>';
 return html;
};
function updateTargetCards(){
 const stake=upStakeVal(),target=upTargetVal();
 for(const card of screen.querySelectorAll('.u-tcard')){
  const state=upTargetCardState(card.dataset.tslug,stake,target);
  card.classList.toggle('sel',state.selected);
  card.classList.toggle('lock',state.locked);
  if(card.getAttribute('aria-pressed')!==String(state.selected))card.setAttribute('aria-pressed',String(state.selected));
  if(card.getAttribute('aria-label')!==state.label)card.setAttribute('aria-label',state.label);
  const multiplier=card.querySelector('.u-x'),chance=card.querySelector('.rnd');
  multiplier.hidden=!state.multiplier;
  if(multiplier.textContent!==state.multiplier)multiplier.textContent=state.multiplier;
  if(chance.textContent!==state.chanceText)chance.textContent=state.chanceText;
 }
}
const upTargetGrid=()=>'<div class="u-market-note"><span>Желаемые подарки</span><span class="u-note-r">до '+UP_MAX_TARGETS+' шт. · шанс '+numberLabel('1–90%')+'</span></div>'+marketSlider(upList(),upTPages)+'<p class="u-none" hidden>Ничего не найдено</p>';
const upRefresh=()=>{const h=screen.querySelector('#u-head');if(!h)return;const pr=h.querySelector('#u-pair');if(pr&&upPatch())pr.innerHTML=upPod('gift')+upPod('boost');else h.innerHTML=upHead();const c=screen.querySelector('#u-ctrl');if(c)c.innerHTML=upCtrl();
 const a=screen.querySelector('#u-stake-amt');if(a)a.innerHTML=coin(fmtAmt(upStakeVal()));
 const r=screen.querySelector('#u-gram');if(r){r.value=upPct;r.style.setProperty('--p',upPct+'%');r.disabled=upSpinning;r.setAttribute('aria-valuetext',numberLabel(upPct+'%')+' баланса, '+fmtAmt(upGram())+' GRAM');}
 const p=screen.querySelector('#u-pct');if(p)p.textContent=numberLabel(upPct+'%');
 updateTargetCards();
 screen.querySelectorAll('.u-pick').forEach(el=>{const sel=upStake.includes(Number(el.dataset.idx));el.classList.toggle('sel',sel);el.setAttribute('aria-pressed',String(sel));});
 const tot=screen.querySelector('.u-total b');if(tot&&upMode==='target')tot.textContent=upTargets.length+'/'+UP_MAX_TARGETS;};
const closeUpWin=()=>{const el=document.querySelector('.rv-pop.up-win');if(el){el.remove();document.body.classList.remove('rv-open');}};
const showUpWin=(targets,tv,c,from,entry,receipt,nftUpgrade)=>{const wins=targets.map(s=>({slug:s,v:FLOORS[s]})).sort((a,b)=>b.v-a.v),one=wins.length===1;closeUpWin();
 const el=document.createElement('div');el.className='rv-pop up-win';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Апгрейд удался');el.style.setProperty('--rgb','74,222,128');
 el.innerHTML='<div class="rv-card"><p class="rv-kicker">Апгрейд удался · шанс '+fmtPct(nftUpgrade?c:upDisplayChance(c))+'</p>'+(one?'<div class="rv-one"><i class="rv-rays"></i>'+rwCard(wins[0],'rw rw-big')+'</div>':'<div class="rv-grid" data-n="'+wins.length+'">'+wins.map((w,i)=>rwCard(w,'rw rw-mini" data-i="'+i)).join('')+'</div><p class="rv-total">Итого '+gemAmt(tv)+'</p>')+'<div class="rv-actions"><button type="button" class="cta rv-sell">Продать за '+gemAmt(tv)+'</button><button type="button" class="cta rv-keep">Забрать</button></div>'+fairProofButton(receipt)+'</div>';
 document.body.append(el);document.body.classList.add('rv-open');
 el.querySelector('.rv-sell').onclick=async e=>{
  if(gameBusy)return;
  if(receipt){if(!await gameAction('sell',{receipt}))return;}
  else{
   inventory.splice(from,targets.length);balance=Math.round((balance+tv)*100)/100;entry.credit=tv;entry.sold=true;
  }
  fxCoinsTo(e.target.closest('button'),10);caseSfx.cash();closeUpWin();syncBalance();
  if(document.body.dataset.page==='upgrade')render(false);
  toast('Продано за '+coin(fmtAmt(tv)));
 };
 el.querySelector('.rv-keep').onclick=()=>{closeUpWin();toast(one?'Подарок в инвентаре':'Подарки в инвентаре');};
 el.querySelector('.rv-keep').focus({preventScroll:true});};
const upGo=async()=>{if(upSpinning||!gameGuard())return;const st=upStakeVal(),tv=upTargetVal();let c=upChanceOf(st,tv);
 if(!st){toast('Выберите подарки или GRAM для ставки');return;}
 if(!tv){toast('Выберите желаемый подарок');if(upMode!=='target'){upMode='target';render(false);}return;}
 if(!upOk(c)){toast(upWhy(c));return;}
 const gram=upGram(),idx=[...upStake],targets=[...upTargets],nftUpgrade=Boolean(activeNftUpgrade());
 upSpinning=true;
 let receipt=null;
 if(gameOnline()){
  const items=idx.map(index=>serverInventory[index]?.id);
  if(items.some(id=>!id)){
   upSpinning=false;
   toast('Список подарков изменился. Выберите ставку заново.');
   return;
  }
  receipt=await gameAction('upgrade',{stake:Math.round(gram*100),items,targets,
   ...(gameMode==='demo'?{boost:tiktokBoostActive()}:{})});
  if(!receipt){upSpinning=false;return;}
  c=receipt.chance;
 }else{balance=Math.round((balance-gram)*100)/100;syncBalance();}
 const {roll,win}=receipt||upRoll(c);
 if(!receipt)c=shownUpgradeChance(c);
 upResult=null;document.body.classList.add('up-busy');upAudio();
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,dur=rm?.4:fastBoost?1.4:5.2;
 const th=((180-c*180+roll*360)%360+360)%360,r0=upRot;upRot=Math.ceil(upRot/360-1e-9)*360+360*(rm?0:fastBoost?3:6)+th;
 const nd=screen.querySelector('#u-needle'),dial=screen.querySelector('#u-dial');
 if(nd){
  const from='rotate('+r0+'deg)',to='rotate('+upRot+'deg)';
  nd.getAnimations().forEach(x=>x.cancel());
  nd.animate([{transform:from},{transform:to}],{
   duration:dur*1000,fill:'forwards',easing:rm?'cubic-bezier(.17,.62,.1,1)':'cubic-bezier(.14,.65,.28,1)'
  });
  nd.style.transform=to;nd.dataset.rot=upRot;dial?.classList.add('spin');upWatch(nd,c,dur);
 }
 const go=screen.querySelector('#u-go');if(go){go.disabled=true;go.textContent='Крутим…';}const r=screen.querySelector('#u-gram');if(r)r.disabled=true;
 setTimeout(()=>{const from=receipt?null:inventory.length-idx.length;
  if(!receipt){idx.sort((a,b)=>b-a).forEach(i=>inventory.splice(i,1));if(win)inventory.push(...targets);}
  const entry=receipt?null:recordActivity({kind:'upgrade',cost:st,wins:win?targets.map(slug=>({slug})):[],credit:0,sold:false});
  upStake=[];upPct=0;upSpinning=false;upRot=upRot%360;document.body.classList.remove('up-busy');upHap(win?'win':'lose');upResult={win,c,roll,slug:[...targets].sort((a,b)=>FLOORS[b]-FLOORS[a])[0]};
  if(win){upTargets=[];upPreset=null;uliveTick('upgrade',{id:++uliveSeq,s:[...targets].sort((a,b)=>FLOORS[b]-FLOORS[a])[0],v:tv,ch:Math.max(1,Math.round(c*100))});}
  if(document.body.dataset.page==='upgrade'){upSfx[win?'win':'lose']();render(false);if(win)showUpWin(targets,tv,c,from,entry,receipt?.id,nftUpgrade);else toast('Мимо — ставка '+coin(fmtAmt(st))+' сгорела');}
  else toast(win?'Апгрейд удался — '+giftTitle(targets[0])+' в инвентаре':'Апгрейд не удался');
 },dur*1000+120);};

const offlineModes={standard:{balance:0,inventory:[],claims:[],history:[]},demo:{balance:0,inventory:[],claims:[],history:[]}};
const views={cases,opening,tournament,upgrade,tiktok,profile,'upgrade-history':upgradeHistory,deposit:depositPage};
const screen=document.querySelector('#screen');
// Апгрейд: обработчики регистрируются раньше общих и перехватывают свои элементы.
screen.addEventListener('click',e=>{if(document.body.dataset.page!=='upgrade')return;const t=e.target.closest('[data-upmode],[data-pod],[data-upreset],[data-nft-upgrade-cancel],#u-go,#u-sort,.u-bolt,.u-snd,.u-pick,.u-tcard');if(!t)return;e.stopImmediatePropagation();
 if(t.matches('.u-snd')){sndToggle(t);return;}
 if(upSpinning)return;
 if(t.matches('#u-go')){upGo();return;}
 if(t.matches('[data-nft-upgrade-cancel]')){upStake=[];upTargets=[];upTouch();render(false);return;}
 if(activeNftUpgrade())return;
 if(t.matches('.u-bolt')){fastBoost=!fastBoost;t.classList.toggle('on',fastBoost);t.setAttribute('aria-pressed',String(fastBoost));return;}
 if(t.matches('[data-upmode],[data-pod]')){const m=t.dataset.upmode||(t.dataset.pod==='gift'?'stake':'target');if(m!==upMode){upMode=m;render(false);}if(t.dataset.pod)screen.querySelector('.u-seg2')?.scrollIntoView({behavior:'smooth',block:'start'});else screen.querySelector('[data-upmode="'+m+'"]')?.focus({preventScroll:true});return;}
 if(t.matches('#u-sort')){upSort=upSort==='desc'?'asc':'desc';render(false);screen.querySelector('#u-sort')?.focus({preventScroll:true});return;}
 if(t.matches('[data-upreset]')){const i=Number(t.dataset.upreset);upTouch();upPreset=upPreset===i?null:i;if(upPreset!==null)upApplyPreset();upRefresh();screen.querySelector('[data-upreset="'+i+'"]')?.focus({preventScroll:true});return;}
 if(t.matches('.u-pick')){const i=Number(t.dataset.idx),k=upStake.indexOf(i);if(serverInventory[i]?.nftLocked){if(!startNftUpgrade(serverInventory[i]))void openNftProgress();return;}if(k>=0)upStake.splice(k,1);else{if(upStake.length>=UP_MAX_STAKE){toast('В ставку можно положить до '+UP_MAX_STAKE+' подарков');return;}upStake.push(i);}upTouch();upPreset=null;upRefresh();return;}
 if(t.matches('.u-tcard')){const s=t.dataset.tslug,k=upTargets.indexOf(s);if(k>=0)upTargets.splice(k,1);else{if(upTargets.length>=UP_MAX_TARGETS){toast('Можно выбрать до '+UP_MAX_TARGETS+' подарков');return;}const st=upStakeVal(),nc=upChanceOf(st,upTargetVal()+FLOORS[s]);if(st>0&&!upOk(nc)){toast(upWhy(nc));return;}upTargets.push(s);}upTouch();upPreset=null;upRefresh();return;}
});
screen.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('[data-pod],.u-pick,.u-tcard');if(!t||document.body.dataset.page!=='upgrade')return;e.preventDefault();e.stopImmediatePropagation();t.click();});
screen.addEventListener('input',e=>{if(document.body.dataset.page!=='upgrade')return;
 if(e.target.id==='u-gram'){e.stopImmediatePropagation();if(upSpinning||activeNftUpgrade()){e.target.value=upPct;return;}upPct=Number(e.target.value);upTouch();upPreset=null;upRefresh();return;}
 if(e.target.id==='u-search'&&upMode==='target'){e.stopImmediatePropagation();const q=e.target.value.trim().toLowerCase();const list=q?upList().filter(s=>giftTitle(s).toLowerCase().includes(q)):upList();const sl=screen.querySelector('#u-market-slider');if(sl){sl.innerHTML=upTPages(list);sl.scrollLeft=0;updateMarketNav();}const nav=screen.querySelector('.u-market-nav');if(nav)nav.style.display=list.length?'':'none';const none=screen.querySelector('.u-none');if(none)none.hidden=list.length>0;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.rv-pop.up-win'))document.querySelector('.up-win .rv-keep')?.click();});
const updateMarketNav=()=>{const sl=screen.querySelector('#u-market-slider');if(!sl)return;const pages=sl.querySelectorAll('.u-market-page');const step=sl.clientWidth+8;const i=step?Math.round(sl.scrollLeft/step):0;const label=screen.querySelector('#u-market-page');if(label)label.textContent=pages.length?(i+1)+' / '+pages.length:'0 / 0';const prev=screen.querySelector('[data-market-prev]');const next=screen.querySelector('[data-market-next]');if(prev)prev.disabled=i<=0;if(next)next.disabled=!pages.length||i>=pages.length-1;};
const topUpButton=(label,cls)=>'<a href="#deposit" class="'+cls+'">'+label+'</a>';
const walletActions=()=>'<button type="button" class="top-up" aria-haspopup="dialog" data-deposit-open>'+icon('plus')+' Пополнить</button>'+'<a href="#profile" aria-label="Профиль">'+avatar()+'</a>';
function openDemoBalance(trigger){
 const dialog=document.createElement('dialog');
 dialog.className='demo-balance';
 dialog.setAttribute('aria-labelledby','demo-balance-title');
 dialog.innerHTML='<form class="demo-balance-form"><h2 id="demo-balance-title">Демобаланс</h2><p>Сейчас: '+balance.toFixed(2)+' GRAM</p><label>Сумма в GRAM<input name="amount" type="text" inputmode="decimal" autocomplete="off" required autofocus></label><p class="demo-balance-error" role="alert"></p><div class="buy-row"><button type="submit" class="outline" value="subtract">Отнять</button><button type="submit" class="goldbtn" value="add">Добавить</button></div><button type="button" class="demo-balance-cancel">Отмена</button></form>';
 const form=dialog.querySelector('form');
 const error=dialog.querySelector('.demo-balance-error');
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!tiktokMode||!gameGuard())return;
  const raw=form.elements.amount.value.trim();
  const amount=Math.round(Number(raw.replace(',','.'))*100);
  if(!/^\d+(?:[.,]\d{1,2})?$/.test(raw)||!Number.isSafeInteger(amount)||amount<=0){
   error.textContent='Введите сумму больше нуля с точностью до двух знаков.';
   return;
  }
  const current=Math.round(balance*100);
  const next=current+(e.submitter?.value==='subtract'?-amount:amount);
  if(next<0){error.textContent='На балансе недостаточно GRAM.';return;}
  if(!Number.isSafeInteger(next)){error.textContent='Сумма слишком большая.';return;}
  const previousStake=upGram();
  if(gameOnline()){if(!await gameAction('demo-credit',{amount:next-current}))return;}
  else{balance=next/100;syncBalance();}
  if(!upSpinning&&upGram()!==previousStake){
   upTouch();
   upPreset=null;
   if(document.body.dataset.page==='upgrade')upRefresh();
  }
  dialog.close();
 });
 dialog.querySelector('.demo-balance-cancel').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{dialog.remove();trigger.focus({preventScroll:true});});
 document.body.append(dialog);
 dialog.showModal();
}
document.addEventListener('click',async e=>{
 const deposit=e.target.closest('[data-deposit-open]');
 if(deposit){openDepositModal(deposit);return;}
 const button=e.target.closest('[data-demo-balance],#tiktok-mode,#tiktok-boost');
 if(!button)return;
 if(button.hasAttribute('data-demo-balance')){
  if(tiktokMode)openDemoBalance(button);
  return;
 }
 if(button.id==='tiktok-mode'){
  if(spinning||upSpinning||!gameGuard())return;
  if(gameOnline()&&!await loadGameMode(!tiktokMode)){toast('Этот режим недоступен.');return;}
  if(gameStatus==='sandbox'){
   const snapshot=offlineModes[tiktokMode?'demo':'standard'];
   Object.assign(snapshot,{balance,inventory:[...inventory],claims:[...claimedFreeCases],history:[...activityHistory]});
   const nextMode=offlineModes[tiktokMode?'standard':'demo'];
   balance=nextMode.balance;inventory.splice(0,inventory.length,...nextMode.inventory);
   claimedFreeCases.clear();nextMode.claims.forEach(key=>claimedFreeCases.add(key));
   activityHistory.splice(0,activityHistory.length,...nextMode.history);
   upStake=[];upPct=0;upPreset=null;upResult=null;
  }
  tiktokMode=!tiktokMode;
  try{localStorage.setItem('cg-tiktok-mode',tiktokMode?'1':'0');}catch(_){}
 }else if(tiktokMode){
  tiktokBoost=!tiktokBoost;
  try{localStorage.setItem('cg-tiktok-boost',tiktokBoost?'1':'0');}catch(_){}
 }
 render(false);
 screen.querySelector('#'+button.id)?.focus({preventScroll:true});
});
const dock=document.querySelector('#dock');
dock.innerHTML='<div class="nav-inner"><span class="nav-indicator" aria-hidden="true"></span>'+sections.map(([slug,img,label])=>'<a href="#'+slug+'" aria-label="'+label+'">'+(img==='avatar'?avatar():icon(img))+'<span class="nav-label">'+label+'</span></a>').join('')+'</div>';
const dockLinks=[...dock.querySelectorAll('a')];

const tabImages={
 cases:[...freeCases.map(caseImage),webp('free-helmet')],
 tournament:['podium-winter','garland-chefgift-winter','tree-winter','player-first','player-third','player-fourth','gifts/santahat'].map(webp),
 upgrade:['pod-gift-v3','pod-boost-v3'].map(webp),
 tiktok:[webp('tiktok-banner')],
 profile:[webp('avatar')]
};
const warmedAssets=new Set();
const pendingImages=new Map();
function warmImage(src,priority='low'){
 if(warmedAssets.has(src))return Promise.resolve();
 const cached=pendingImages.get(src);
 if(cached){
  if(priority==='auto')cached.image.fetchPriority='auto';
  return cached.ready;
 }
 const image=new Image();
 image.fetchPriority=priority;
 const ready=new Promise(resolve=>{
  const finish=()=>{pendingImages.delete(src);resolve();};
  image.onload=()=>{warmedAssets.add(src);finish();};
  image.onerror=finish;
 });
 pendingImages.set(src,{image,ready});
 image.src=src;
 return ready;
}
function warmTabOnIntent(event){
 const tab=event.target.closest('a')?.hash.slice(1);
 if(!tab||tab===document.body.dataset.page)return;
 for(const src of tabImages[tab]||[])void warmImage(src,'auto');
}
for(const event of ['pointerover','pointerdown','focusin'])dock.addEventListener(event,warmTabOnIntent);
async function warmAsset(src){
 if(warmedAssets.has(src))return;
 if(!src.endsWith('.mp3'))return warmImage(src);
 try{
  const response=await fetch(src,{priority:'low'});
  if(!response.ok)return;
  await response.arrayBuffer();
  warmedAssets.add(src);
 }catch{
  // Playback can retry a sound if the background request failed.
 }
}
async function warmAssetQueue(files){
 const queue=new Set(files).values();
 await Promise.all(Array.from({length:6},async()=>{
  for(const src of queue)await warmAsset(src);
 }));
}
async function preloadMedia(){
 const manifest=fetch('./media-manifest.json',{priority:'low'})
  .then(response=>response.ok?response.json():[])
  .catch(()=>[]);
 await warmAssetQueue(Object.values(tabImages).flat());
 const files=await manifest;
 if(Array.isArray(files))await warmAssetQueue(files);
}

function updateDock(page){
 const tab=page==='opening'?'cases':(page==='deposit'||page==='upgrade-history')?'profile':page;
 const index=sections.findIndex(([slug])=>slug===tab);
 const active=dockLinks[index];
 if(active.hasAttribute('aria-current'))return;
 dock.querySelector('[aria-current]')?.removeAttribute('aria-current');
 active.setAttribute('aria-current','page');
 dock.style.setProperty('--tab-index',index);
}
const inactiveScreenImages=new Map();
function takeLoadedImages(root){
 const loaded=new Map();
 for(const image of root.querySelectorAll('img[src]')){
  if(!image.complete||!image.naturalWidth)continue;
  const signature=image.outerHTML;
  if(!loaded.has(signature))loaded.set(signature,[]);
  loaded.get(signature).push(image);
  image.remove();
 }
 return loaded;
}
function replaceScreenMarkup(root,html,loaded){
 const template=document.createElement('template');
 template.innerHTML=html;
 // Reinsert the loaded image elements while rebuilding the controls from current state.
 for(const placeholder of template.content.querySelectorAll('img[src]')){
  const image=loaded?.get(placeholder.outerHTML)?.shift();
  if(image)placeholder.replaceWith(image);
 }
 root.replaceChildren(template.content);
}
const topBar=document.querySelector('#top');
function render(reset=true){
 const key=location.hash.slice(1);
 const page=Object.hasOwn(views,key)?key:'cases';
 if(page!=='opening'&&reveal){keepWins();closeReveal();}
 if(page!=='upgrade')closeUpWin();
 const previousPage=document.body.dataset.page;
 const isReturning=previousPage===page||inactiveScreenImages.has(page);
 const previousImages=takeLoadedImages(screen);
 if(previousPage&&previousPage!==page)inactiveScreenImages.set(previousPage,previousImages);
 const loaded=previousPage===page?previousImages:inactiveScreenImages.get(page);
 inactiveScreenImages.delete(page);
 document.body.dataset.page=page;
 screen.toggleAttribute('data-returning',isReturning);
 const header='<span class="online">'+presenceMarkup()+'</span><a class="desktop-brand" href="#cases" aria-label="ChefGift — кейсы">'+art('logo')+'</a><button type="button" class="tg-fullscreen-retry">На весь экран</button>'+(['profile','deposit','upgrade-history'].includes(page)?'':'<div class="top-right">'+coin(balance.toFixed(2))+walletActions()+'</div>');
 replaceScreenMarkup(topBar,header,takeLoadedImages(topBar));
 document.title=(page==='opening'?curCard()[0]:page==='deposit'?'Пополнение':page==='upgrade-history'?'История апгрейдов':sections.find(([slug])=>slug===page)[2])+' — ChefGift';
 replaceScreenMarkup(screen,views[page](),loaded);
 if(page==='deposit')initDepositPage();
 if(page==='upgrade'&&(upMode==='target'||invTab==='market')){
  screen.querySelector('#u-market-slider')?.addEventListener('scroll',updateMarketNav,{passive:true});
  updateMarketNav();
 }
 updateDock(page);
 if(reset)window.scrollTo(0,0);
}
window.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-case]');if(!c)return;if(spinning)e.preventDefault();else{curCase=c.dataset.case;upAudio();}},true);
window.addEventListener('hashchange',()=>{document.querySelector('.deposit-dialog[open]')?.close();render();screen.focus({preventScroll:true});});
screen.addEventListener('click',e=>{const info=e.target.closest('.info-toggle');const pop=screen.querySelector('.levels-pop');
 if(info){const willOpen=pop.hasAttribute('hidden');if(willOpen)pop.removeAttribute('hidden');else pop.setAttribute('hidden','');info.setAttribute('aria-expanded',String(willOpen));return;}
 if(pop&&!pop.hasAttribute('hidden')&&!e.target.closest('.levels-pop')){pop.setAttribute('hidden','');screen.querySelector('.info-toggle')?.setAttribute('aria-expanded','false');}
 const sb=e.target.closest('.op-snd');if(sb){sndToggle(sb);return;}if(e.target.closest('#spin-btn')){startSpin(false);return;}if(e.target.closest('#spin-fast')){startSpin(true);return;}const buy=e.target.closest('.u-market-slider .u-card');if(buy){confirmBuy(buy.dataset.slug);return;}const mnav=e.target.closest('[data-market-prev],[data-market-next]');if(mnav){const sl=screen.querySelector('#u-market-slider');if(sl){const dir=mnav.hasAttribute('data-market-next')?1:-1;sl.scrollBy({left:dir*(sl.clientWidth+8),behavior:'smooth'});}return;}const inv=e.target.closest('[data-invtab]');if(inv){invTab=inv.dataset.invtab;render(false);screen.querySelector('[data-invtab="'+invTab+'"]').focus({preventScroll:true});return;}const jump=e.target.closest('[data-case-jump]');
 if(jump){
  const behavior=fxRM()?'auto':'smooth';
  const series=jump.dataset.caseJump;
  jump.parentElement.querySelector('[aria-current]')?.removeAttribute('aria-current');
  jump.setAttribute('aria-current','true');
  if(series==='all')window.scrollTo({top:0,behavior});
  else{
   const heading=screen.querySelector('[data-series="'+series+'"] > h2');
   heading.focus({preventScroll:true});
   heading.scrollIntoView({block:'start',behavior});
  }
  return;
 }
 const option=e.target.closest('[data-quantity]');
 if(!option||spinning)return;
 quantity=Number(option.dataset.quantity);
 render(false);
 screen.querySelector('[data-quantity="'+quantity+'"]').focus({preventScroll:true});
});
screen.addEventListener('input',e=>{if(e.target.id!=='u-search')return;const q=e.target.value.trim().toLowerCase();const list=q?upList().filter(s=>giftTitle(s).toLowerCase().includes(q)):upList();const sl=screen.querySelector('#u-market-slider');if(sl){sl.innerHTML=marketPages(list);sl.scrollLeft=0;updateMarketNav();}const nav=screen.querySelector('.u-market-nav');if(nav)nav.style.display=list.length?'':'none';const none=screen.querySelector('.u-none');if(none)none.hidden=list.length>0;});
screen.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const card=e.target.closest('.u-market-slider .u-card');if(!card)return;e.preventDefault();confirmBuy(card.dataset.slug);});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const pop=screen.querySelector('.levels-pop');if(pop&&!pop.hasAttribute('hidden')){pop.setAttribute('hidden','');const btn=screen.querySelector('.info-toggle');if(btn)btn.setAttribute('aria-expanded','false');btn?.focus({preventScroll:true});}});
function finishLaunch(){
 const splash=document.getElementById('launch-screen');
 if(!splash)return;
 const minimumDuration=3000;
 const paintTime=()=>performance.getEntriesByName('first-contentful-paint','paint')[0]?.startTime;
 const fallbackStart=performance.now();
 const styles=document.getElementById('app-styles');
 const bar=splash.querySelector('progress');
 const percentage=splash.querySelector('.launch-progress span');
 const reducedMotion=fxRM();
 let progressFrame=0;
 const updateProgress=value=>{
  if(bar.value===value)return;
  bar.value=value;
  percentage.textContent=value+'%';
 };
 const dismiss=()=>{
  cancelAnimationFrame(progressFrame);
  updateProgress(100);
  document.querySelector('.app')?.removeAttribute('inert');
  splash.setAttribute('aria-hidden','true');
  splash.style.pointerEvents='none';
  if(reducedMotion||!splash.animate){splash.remove();return;}
  const fade=splash.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards',easing:'ease-out'});
  fade.finished.then(()=>splash.remove(),()=>splash.remove());
 };
 const dismissWhenReady=()=>{
  const remaining=(paintTime()??fallbackStart)+minimumDuration-performance.now();
  if(remaining>0)setTimeout(dismissWhenReady,Math.ceil(remaining));
  else dismiss();
 };
 const animateProgress=now=>{
  const elapsed=Math.max(0,now-fallbackStart);
  const fraction=Math.min(elapsed/minimumDuration,1);
  const value=Math.floor(96*(1-(1-fraction)**2.4));
  updateProgress(reducedMotion?Math.floor(value/20)*20:value);
  if(fraction<1)progressFrame=requestAnimationFrame(animateProgress);
 };
 progressFrame=requestAnimationFrame(animateProgress);
 if(!styles||styles.sheet||document.readyState==='complete'){dismissWhenReady();return;}
 styles.addEventListener('load',dismissWhenReady,{once:true});
 styles.addEventListener('error',dismissWhenReady,{once:true});
}
render();
finishLaunch();
void preloadMedia();
const gameReady=initGame();
function initTelegramUi(){
const telegramApp=window.Telegram?.WebApp;
if(telegramApp?.platform&&telegramApp.platform!=='unknown'){
 document.documentElement.setAttribute('data-tg-app','');
 if(telegramApp.isVersionAtLeast('7.7'))telegramApp.disableVerticalSwipes();
 telegramApp.ready();
 if(telegramApp.isVersionAtLeast('8.0')){
  const root=document.documentElement;
  let replyTimer,launchTimer,manualRequest=false;
  const syncFullscreen=()=>{
   const fullscreen=telegramApp.isFullscreen;
   root.toggleAttribute('data-tg-fullscreen',fullscreen);
   root.toggleAttribute('data-tg-fullscreen-retry',!fullscreen);
   if(fullscreen)clearTimeout(replyTimer);
  };
  const recoverFullscreen=()=>{
   clearTimeout(replyTimer);
   syncFullscreen();
   if(telegramApp.isFullscreen)return;
   telegramApp.expand();
   if(manualRequest)toast('Telegram не включил полный экран. Попробуйте обновить приложение Telegram.');
   manualRequest=false;
  };
  const requestFullscreen=(manual=false)=>{
   if(telegramApp.isFullscreen)return;
   manualRequest=manual;
   clearTimeout(replyTimer);
   replyTimer=setTimeout(recoverFullscreen,1400);
   telegramApp.requestFullscreen();
  };
  telegramApp.setHeaderColor('#161028');
  telegramApp.onEvent('fullscreenChanged',syncFullscreen);
  telegramApp.onEvent('fullscreenFailed',recoverFullscreen);
  document.querySelector('#top').addEventListener('click',e=>{
   if(!e.target.closest('.tg-fullscreen-retry'))return;
   if(telegramApp.platform==='ios'){
    telegramApp.openTelegramLink('https://t.me/zemili_bot?startapp&mode=fullscreen');
   }else{
    requestFullscreen(true);
   }
  });
  if(telegramApp.isFullscreen){
   syncFullscreen();
  }else if(telegramApp.platform==='ios'){
   const afterExpansion=event=>{
    if(event&&!event.isStateStable)return;
    clearTimeout(launchTimer);
    telegramApp.offEvent('viewportChanged',afterExpansion);
    requestFullscreen();
   };
   launchTimer=setTimeout(afterExpansion,650);
   telegramApp.onEvent('viewportChanged',afterExpansion);
   telegramApp.expand();
  }else{
   requestFullscreen();
  }
 }else{
  telegramApp.expand();
 }
}
}

if(window.Telegram?.WebApp)initTelegramUi();
else document.getElementById('telegram-sdk')?.addEventListener('load',initTelegramUi,{once:true});
