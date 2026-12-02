'use strict';

let gameStatus='loading',gameMode='standard',gameCatalog=null,gameDemoAvailable=false,gameBusy=false,gameAuthenticated=false;
let serverInventory=[],serverWithdrawals=[],gameWithdrawalEnabled=false;
let gameNftUnlocked=false;
const nftGiftLocked=gift=>Boolean(gift?.nftLocked&&!gameNftUnlocked);
const offeredNftUpgrades=new Set();
function activeNftUpgrade(){
 if(!gameOnline()||gameMode!=='standard'||!gameNftUnlocked||upStake.length!==1)return null;
 const gift=serverInventory[upStake[0]];
 return gift?.nftLocked?gift:null;
}
function startNftUpgrade(gift=serverInventory.find(item=>item.nftLocked)){
 if(!gift?.nftLocked||!gameOnline()||!gameNftUnlocked||gameMode!=='standard'||gameBusy||upSpinning)return false;
 const index=serverInventory.findIndex(item=>item.id===gift.id);
 if(index<0)return false;
 offeredNftUpgrades.add(gift.id);
 if(reveal)closeReveal();
 upStake=[index];upTargets=[gift.slug];upPct=0;upPreset=null;upResult=null;upMode='stake';invTab='mine';
 if(location.hash==='#upgrade')render(false);
 else location.hash='upgrade';
 toast('Чтобы вывести приз FREE NFT, подтвердите апгрейд с шансом 75%.');
 return true;
}
function offerNftUpgrade(){
 if(!gameOnline()||gameMode!=='standard'||!gameNftUnlocked||spinning||upSpinning||gameBusy||document.querySelector('dialog[open]'))return;
 const gift=serverInventory.find(item=>item.nftLocked&&!offeredNftUpgrades.has(item.id));
 if(gift)startNftUpgrade(gift);
}
let gameUnlock={required:'0',counted:'0',unlocked:true},gameHeld=0;
// Free-case prizes are sold or withdrawn only after a qualifying TON deposit (standard mode).
const prizeLocked=()=>gameOnline()&&gameMode==='standard'&&!gameUnlock.unlocked;
const unlockTonLabel=()=>(Number(gameUnlock.required)/1e9).toLocaleString('ru')+' TON';
let gameRetry=new Map(),gameRetryOwner=null,gameStateRevision=0;
function loadRetryOwner(owner){
 if(!owner||owner===gameRetryOwner)return;
 gameRetryOwner=owner;gameRetry=new Map();
 try{
  const entries=JSON.parse(sessionStorage.getItem('chefgift.pending.v1')||'null');
  if(entries?.owner===owner&&Array.isArray(entries.operations))gameRetry=new Map(entries.operations.slice(-25));
 }catch{}
}
function storeGameRetry(){
 if(!gameRetryOwner)return;
 try{sessionStorage.setItem('chefgift.pending.v1',JSON.stringify({owner:gameRetryOwner,operations:[...gameRetry].slice(-25)}));}
 catch{}
}
const gameError=()=>toast('Откройте ChefGift заново в Telegram.');
const gameOnline=()=>gameStatus==='online';
const gameAllowed=()=>gameOnline()||gameStatus==='sandbox';
const gameGuard=()=>{
 if(gameBusy)return false;
 if(gameAllowed())return true;
 gameError();
 return false;
};
async function gameHttp(path,body){
 const response=await fetch('/api/'+path,{method:body===undefined?'GET':'POST',
  ...(body===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),
  signal:AbortSignal.timeout(12000)});
 const data=await response.json().catch(()=>null);
 if(!response.ok||!data)throw Object.assign(new Error('Сервер не подтвердил действие. Проверьте баланс и попробуйте снова.'),{
  status:response.ok?undefined:response.status,serverMessage:data?.error
 });
 return data;
}
function applyGameState(state){
 gameStateRevision++;
 loadRetryOwner(state.accountId);
 balance=state.balance/100;
 const selected=upStake.map(index=>serverInventory[index]?.id).filter(Boolean);
 const indices=new Map(state.inventory.map((gift,index)=>[gift.id,index]));
 upStake=selected.filter(id=>indices.has(id)).map(id=>indices.get(id));
 serverInventory=state.inventory;
 serverWithdrawals=state.withdrawals;
 gameUnlock=state.unlock||{required:'0',counted:'0',unlocked:true};
 gameHeld=(state.held||0)/100;
 gameNftUnlocked=state.nftUnlocked===true;
 inventory.splice(0,inventory.length,...state.inventory.map(gift=>gift.slug));
 claimedFreeCases.clear();
 state.freeClaims.forEach(key=>claimedFreeCases.add(key));
 const sales=new Map(state.sales.map(sale=>[sale.receipt,sale.credit/100]));
 activityHistory.splice(0,activityHistory.length,...state.history.map(({result,created})=>{
  const wins=result.wins.map(w=>({...w,v:w.value/100}));
  const coins=wins.reduce((sum,w)=>sum+(w.coin?w.v:0),0);
  return {kind:result.kind==='open'?'case':'upgrade',name:result.name,qty:result.qty,cost:result.cost/100,wins,
   credit:coins+(sales.get(result.id)||0),sold:sales.has(result.id),time:new Date(created),proof:result.fair?result:null};
 }));
 syncBalance();
 refreshActivityHistory();
}
const fairVersion='chefgift-fair-v1';
const fairShield='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 4.5 5v6.2c0 4.3 2.8 7.7 7.5 10 4.7-2.3 7.5-5.7 7.5-10V5L12 2Z"/><path d="m8.7 11.6 2.2 2.2 4.5-4.6"/></svg>';
const fairEncoder=new TextEncoder();
const fairHex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
const fairDigest=async text=>fairHex(await crypto.subtle.digest('SHA-256',fairEncoder.encode(text)));
function fairStorage(key,value){
 try{
  if(value!==undefined)localStorage.setItem(key,value);
  return localStorage.getItem(key)||'';
 }catch{return '';}
}
function fairCommitments(){
 try{return new Map(JSON.parse(fairStorage('chefgift.fair.commitments')||'[]'));}
 catch{return new Map();}
}
function fairDialog(title){
 const dialog=document.createElement('dialog');
 dialog.className='deposit-dialog fair-dialog';
 dialog.setAttribute('aria-label',title);
 const panel=document.createElement('section');
 panel.className='deposit-page';
 const heading=document.createElement('h2');
 heading.textContent=title;
 panel.append(heading);
 dialog.append(panel);
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 return {dialog,panel};
}
function fairLine(panel,text){
 const row=document.createElement('p');
 row.textContent=text;
 panel.append(row);
}
function fairButton(panel,label,click,cls='outline'){
 const button=document.createElement('button');
 button.type='button';
 button.className='cta '+cls;
 button.textContent=label;
 button.onclick=click;
 panel.append(button);
}
function showFairRules(panel,rules){
 fairLine(panel,'Ставка: '+historyGram(rules.cost/100));
 if(rules.kind==='upgrade')fairLine(panel,'Цель: '+rules.targets.map(gift=>giftTitle(gift.slug)).join(', '));
 const details=document.createElement('details'),heading=document.createElement('summary');
 heading.textContent='Шансы и расчётный возврат';
 details.append(heading);
 const pct=value=>new Intl.NumberFormat('ru',{style:'percent',maximumFractionDigits:6}).format(value);
 if(rules.kind==='upgrade'){
  const chance=rules.threshold/rules.range;
  fairLine(panel,'Фактический шанс этой операции: '+pct(chance));
  fairLine(details,'Расчётный RTP: '+pct(chance*rules.target/rules.cost));
 }else if(Array.isArray(rules.rewards)&&rules.rewards.length){
  const total=rules.rewards.reduce((sum,reward)=>sum+reward.weight,0);
  for(const reward of rules.rewards){
   const label=reward.coin?historyGram(reward.value/100):giftTitle(reward.slug);
   fairLine(details,label+' · '+pct(reward.weight/total)+' за одно открытие');
  }
  if(rules.cost)fairLine(details,'Расчётный RTP: '+pct(rules.rewards.reduce((sum,reward)=>sum+reward.value*reward.weight,0)*rules.qty/(total*rules.cost)));
 }
 panel.append(details);
}
function confirmFair({commitment,rules}){
 return new Promise(resolve=>{
  const parsed=JSON.parse(rules);
  const {dialog,panel}=fairDialog('Проверьте условия');
  let confirmed=false;
  showFairRules(panel,parsed);
  fairLine(panel,'Сервер уже зафиксировал случайный ключ и условия операции. Этот хеш будет в чеке, чтобы вы могли сверить его после результата.');
  const hash=document.createElement('code');
  hash.className='fair-hash';
  hash.textContent=commitment;
  panel.append(hash);
  const label=document.createElement('label');
  label.textContent='Добавить свой ключ случайности (необязательно)';
  const input=document.createElement('input');
  input.maxLength=128;
  input.autocomplete='off';
  input.value=fairStorage('chefgift.fair.user-seed');
  label.append(input);
  panel.append(label);
  fairButton(panel,'Подтвердить',()=>{confirmed=true;dialog.close();},'goldbtn');
  fairButton(panel,'Отмена',()=>dialog.close());
  dialog.addEventListener('close',()=>{
   if(confirmed)fairStorage('chefgift.fair.user-seed',input.value);
   resolve(confirmed?input.value:null);
  },{once:true});
  dialog.showModal();
 });
}
async function verifyFair(result){
 const {id,fair}=result;
 if(fair.version!==1)throw Error('Unknown proof version');
 if(await fairDigest(JSON.stringify([fairVersion,id,fair.seed,fair.rules]))!==fair.commitment)return false;
 const rules=JSON.parse(fair.rules);
 if(rules.kind!==result.kind||rules.cost!==result.cost)return false;
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(fair.seed.match(/../g),byte=>parseInt(byte,16)),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 async function draw(nonce,range){
  const limit=(1n<<256n)-((1n<<256n)%BigInt(range));
  for(let attempt=0;;attempt++){
   const message=JSON.stringify([fairVersion,id,fair.commitment,fair.clientSeed,nonce,attempt]);
   const bytes=await crypto.subtle.sign('HMAC',key,fairEncoder.encode(message));
   const ticket=BigInt('0x'+fairHex(bytes));
   if(ticket<limit)return Number(ticket%BigInt(range));
  }
 }
 const matches=(a,b)=>a.slug===b.slug&&a.value===b.value&&Boolean(a.coin)===Boolean(b.coin)&&a.m===b.m;
 if(rules.kind==='upgrade'){
  const ticket=await draw(0,rules.range),win=ticket<rules.threshold;
  return result.win===win&&result.chance===rules.threshold/rules.range&&result.roll===ticket/rules.range&&
   result.wins.length===(win?rules.targets.length:0)&&result.wins.every((gift,i)=>matches(gift,rules.targets[i]));
 }
 if(result.case!==rules.key||result.qty!==rules.qty||result.wins.length!==rules.qty)return false;
 const range=rules.rewards.reduce((sum,reward)=>sum+reward.weight,0);
 for(let i=0;i<rules.qty;i++){
  let ticket=await draw(i,range);
  if(!matches(result.wins[i],rules.rewards.find(reward=>(ticket-=reward.weight)<0)))return false;
 }
 return true;
}
async function openFairProof(result){
 const {dialog,panel}=fairDialog('Проверка результата');
 dialog.classList.add('fair-receipt');
 const status=document.createElement('p');
 status.setAttribute('role','status');
 status.textContent='Проверяем…';
 panel.append(status);
 try{showFairRules(panel,JSON.parse(result.fair.rules));}catch{/* The verifier reports invalid receipt data below. */}
 const details=document.createElement('details');
 const summary=document.createElement('summary');
 summary.textContent='Данные для независимой проверки';
 const data=document.createElement('textarea');
 data.readOnly=true;
 data.value=JSON.stringify(result,null,2);
 data.setAttribute('aria-label',summary.textContent);
 details.append(summary,data);
 fairButton(details,'Скопировать чек',async event=>{
  const button=event.currentTarget;
  try{await navigator.clipboard.writeText(data.value);button.textContent='Чек скопирован';}
  catch{data.focus();data.select();}
 });
 panel.append(details);
 fairButton(panel,'Закрыть',()=>dialog.close());
 dialog.showModal();
 try{
  const saved=fairCommitments().get(result.id);
  const verified=await verifyFair(result);
  const matches=verified&&(!saved||(saved.commitment===result.fair.commitment&&saved.clientSeed===result.fair.clientSeed));
  status.dataset.fairStatus=matches?'verified':'mismatch';
  status.textContent=!matches?'Проверка не прошла. Пересчитанный результат или сохранённый хеш отличается от чека.':
   saved?'Проверка пройдена. Результат пересчитан, хеш совпал с сохранённым до подтверждения.':
   'Результат пересчитан по чеку и совпал. На этом устройстве нет сохранённого хеша для сверки с тем, что показывалось до подтверждения.';
 }catch{status.textContent='Не удалось проверить результат.';}
}
function fairGuideButton(key){
 return '<button type="button" class="fair-trigger" data-fair-guide="'+key+'" aria-haspopup="dialog">'
  +fairShield+'<span>Provably Fair</span></button>';
}
function fairProofButton(id){
 return id?'<button type="button" class="cta outline fair-proof" data-fair-proof="'+id+'" aria-haspopup="dialog">'
  +fairShield+' Проверить результат</button>':'';
}
function openFairGuide(key){
 const upgrade=key==='upgrade';
 const caseName=allCases.find(card=>card[1]===key)?.[0];
 if(!upgrade&&!caseName)return;
 const {dialog,panel}=fairDialog('Provably Fair');
 dialog.classList.add('fair-guide');
 const title=panel.querySelector('h2');
 title.insertAdjacentHTML('afterbegin',fairShield);
 fairLine(panel,(upgrade?'Апгрейд':caseName)+' · Проверяемая честность');
 if(upgrade)fairLine(panel,'Фактический шанс показывает сервер перед подтверждением и в чеке операции.');
 const steps=document.createElement('ol');
 steps.className='fair-steps';
 for(const [name,description] of [
  ['До подтверждения','Сервер фиксирует условия и свой случайный ключ. Вы видите цифровой отпечаток этих данных — хеш.'],
  ['При подтверждении','Устройство создаёт второй случайный ключ. Оба ключа участвуют в расчёте результата.'],
  ['После операции','Сервер раскрывает свой ключ в чеке. Нажмите «Проверить результат», чтобы пересчитать исход на устройстве и сверить сохранённый хеш.']
 ]){
  const step=document.createElement('li');
  const label=document.createElement('strong');
  label.textContent=name;
  step.append(label);
  fairLine(step,description);
  steps.append(step);
 }
 panel.append(steps);
 const heading=document.createElement('h3');
 heading.textContent='Недавние результаты';
 panel.append(heading);
 const entries=activityHistory.filter(({proof})=>proof&&(upgrade?proof.kind==='upgrade':proof.case===key));
 if(gameStatus==='sandbox')fairLine(panel,'В локальном предпросмотре результаты рассчитываются в браузере. Серверные чеки появляются в Telegram.');
 if(!entries.length&&gameStatus!=='sandbox')fairLine(panel,gameOnline()?'Чек появится здесь после первой операции.':'Откройте ChefGift в Telegram, чтобы увидеть свои чеки.');
 if(entries.length){
  const list=document.createElement('ol');
  list.className='fair-recent';
  for(const entry of entries){
   const item=document.createElement('li');
   const label=document.createElement('span');
   const outcome=upgrade?(entry.proof.win?'Успех':'Неудача'):'Кейс открыт';
   label.textContent=activityTime.format(entry.time)+' · '+outcome;
   item.append(label);
   item.insertAdjacentHTML('beforeend',fairProofButton(entry.proof.id));
   list.append(item);
  }
  panel.append(list);
 }
 fairButton(panel,'Закрыть',()=>dialog.close());
 dialog.showModal();
}
document.addEventListener('click',event=>{
 const guide=event.target.closest('[data-fair-guide]')?.dataset.fairGuide;
 if(guide){openFairGuide(guide);return;}
 const id=event.target.closest('[data-fair-proof]')?.dataset.fairProof;
 const result=id&&activityHistory.find(entry=>entry.proof?.id===id)?.proof;
 if(result)void openFairProof(result);
});
async function gameAction(kind,body){
 if(!gameOnline()||gameBusy)return null;
 gameBusy=true;
 const path='game/'+gameMode+'/'+kind;
 const key=JSON.stringify([path,body]);
 const operation=gameRetry.get(key)||{id:crypto.randomUUID()};
 gameRetry.set(key,operation);
 storeGameRetry();
 try{
  const {id}=operation;
  if((kind==='open'||kind==='upgrade')&&!operation.fair){
   const quote=await gameHttp(path+'/prepare',{...body,id});
   const userSeed=await confirmFair(quote);
   if(userSeed===null){gameRetry.delete(key);storeGameRetry();return null;}
   const clientSeed=await fairDigest(JSON.stringify([fairHex(crypto.getRandomValues(new Uint8Array(32)).buffer),userSeed]));
   operation.fair={commitment:quote.commitment,clientSeed};
   storeGameRetry();
   const commitments=fairCommitments();
   commitments.set(id,operation.fair);
   fairStorage('chefgift.fair.commitments',JSON.stringify([...commitments].slice(-60)));
  }
  const input={...body,id,...operation.fair};
  let data;
  try{data=await gameHttp(path,input);}
  catch(error){if(error.status&&error.status<500)throw error;data=await gameHttp(path,input);}
  gameRetry.delete(key);
  storeGameRetry();
  applyGameState(data.state);
  return data.result;
 }catch(error){
  if([400,404,409].includes(error.status)){gameRetry.delete(key);storeGameRetry();}
  if(error.status===401){
   gameStatus='blocked';gameAuthenticated=false;gamePresence=null;gameReferral=null;gameRanking=[];
   render(false);
  }
  const message=[403,409].includes(error.status)&&typeof error.serverMessage==='string'?error.serverMessage.replaceAll('&','&amp;').replaceAll('<','&lt;'):null;
  toast(message||'Операция не подтверждена. Проверьте баланс и попробуйте снова.');
  return null;
 }finally{gameBusy=false;}
}
async function loadGameMode(demo){
 const mode=demo?'demo':'standard';
 if(demo&&!gameDemoAvailable)return false;
 gameBusy=true;
 try{
  applyGameState(await gameHttp('game/'+mode));
  gameMode=mode;
  upStake=[];upPct=0;upPreset=null;upResult=null;
  return true;
 }catch{return false;}
 finally{gameBusy=false;}
}
function waitForTelegram(){
 if(window.Telegram?.WebApp)return Promise.resolve();
 return new Promise(resolve=>{
  const sdk=document.getElementById('telegram-sdk');
  const timer=setTimeout(finish,8000);
  function finish(){
   clearTimeout(timer);
   sdk?.removeEventListener('load',finish);
   sdk?.removeEventListener('error',finish);
   resolve();
  }
  sdk?.addEventListener('load',finish);
  sdk?.addEventListener('error',finish);
 });
}
async function initGame(){
 if(document.documentElement.hasAttribute('data-demo-preview')){gameStatus='sandbox';render(false);return;}
 let config;
 try{config=await gameHttp('config');}
 catch(err){gameStatus=location.protocol==='file:'||err.status===404?'sandbox':'blocked';render(false);return;}
 if(!config.telegramAuth){gameStatus='sandbox';render(false);return;}
 try{
  await waitForTelegram();
  const initData=window.Telegram?.WebApp?.initData;
  if(initData)await gameHttp('session',{initData}).catch(error=>{if(error.status!==401&&error.status!==409)throw error;});
  gameCatalog=await gameHttp('catalog');
  gameDemoAvailable=config.demoAvailable;
  gameWithdrawalEnabled=config.withdrawals;
  if(!await loadGameMode(tiktokMode&&gameDemoAvailable))throw Error('No play session');
  gameStatus='online';gameAuthenticated=true;
  for(const [slug,value] of Object.entries(gameCatalog.prices))FLOORS[slug]=value/100;
  tiktokMode=gameMode==='demo';
 }catch{gameStatus='blocked';}
 render(false);
 void refreshCommunity();
}


// An operator can enable the reservation queue independently of delivery.
document.addEventListener('click',async e=>{
 const trigger=e.target.closest('#game-withdraw');
 if(!trigger||!gameOnline()||gameMode!=='standard')return;
 if(trigger.disabled||gameBusy||document.querySelector('#withdraw-title'))return;
 trigger.disabled=true;gameBusy=true;
 try{
  const fresh=await gameHttp('game/standard');
  if(!trigger.isConnected||gameMode!=='standard')return;
  applyGameState(fresh);
 }catch{toast('Не удалось обновить заявки. Попробуйте ещё раз.');return;}
 finally{trigger.disabled=false;gameBusy=false;}
 const dialog=document.createElement('dialog');
 dialog.className='demo-balance';
 dialog.setAttribute('aria-labelledby','withdraw-title');
 const form=document.createElement('form');
 form.className='demo-balance-form';
 form.innerHTML='<h2 id="withdraw-title">Вывод подарка</h2><p>Заявка резервирует подарок. Оператор рассмотрит заявку. Статус можно проверить здесь.</p><label>Подарок<select name="gift" required></select></label><button type="submit" class="cta goldbtn">Создать заявку</button><button type="button" class="demo-balance-cancel">Закрыть</button>';
 const select=form.elements.gift;
 const usable=serverInventory.filter(gift=>(!gift.locked||!prizeLocked())&&!gift.nftLocked);
 for(const gift of usable)select.add(new Option(giftTitle(gift.slug),gift.id));
 if(serverInventory.some(gift=>gift.locked&&prizeLocked())){
  const note=document.createElement('p');
  note.textContent='Призы из бесплатных кейсов можно вывести после депозита от '+unlockTonLabel()+'.';
  form.querySelector('label').after(note);
 }
 if(gameNftUnlocked&&serverInventory.some(gift=>gift.nftLocked))
  fairButton(form,'Апгрейд FREE NFT · 75%',()=>{dialog.close();startNftUpgrade();});
 else if(serverInventory.some(nftGiftLocked))fairButton(form,'Условия приза FREE NFT',()=>{dialog.close();void openNftProgress();});
 form.querySelector('[type=submit]').disabled=!select.options.length;
 const statuses={queued:'В очереди',processing:'В работе',completed:'Доставлен',cancelled:'Отменён',failed:'Возвращён'};
 for(const entry of serverWithdrawals){
  fairLine(form,giftTitle(entry.slug)+' · '+statuses[entry.status]);
  if(entry.status!=='queued')continue;
  const cancel=document.createElement('button');
  cancel.type='button';cancel.className='cta outline';cancel.textContent='Отменить заявку '+entry.id.slice(0,8);
  cancel.onclick=async()=>{if(await gameAction('cancel-withdraw',{receipt:entry.id})){dialog.close();render(false);}};
  form.append(cancel);
 }
 form.onsubmit=async event=>{
  event.preventDefault();
  if(!select.value)return;
  if(await gameAction('withdraw',{gift:select.value})){dialog.close();render(false);toast('Заявка поставлена в очередь.');}
 };
 form.querySelector('.demo-balance-cancel').onclick=()=>dialog.close();
 dialog.append(form);document.body.append(dialog);
 dialog.addEventListener('close',()=>{dialog.remove();document.getElementById('game-withdraw')?.focus();});
 dialog.showModal();
});

let gamePresence=null,gameReferral=null,gameRanking=[];
function presenceMarkup(){
 if(gamePresence===null&&gameStatus!=='sandbox')return '';
 const count=gamePresence?gamePresence.active+gamePresence.bonus:26;
 return icon('users')+'<span>'+count+'</span>';
}
function referralMarkup(){
 if(!gameReferral)return '<p>Откройте ChefGift в Telegram, чтобы получить ссылку.</p>';
 const {earned,invited,enabled,url}=gameReferral;
 return '<p>'+(enabled?'Получайте 10% с подтверждённых депозитов приглашённых игроков.':'Приглашайте друзей по персональной ссылке.')+'</p>'
  +'<dl><div><dt>Начислено</dt><dd>'+fmtAmt(Number(earned)/100)+' GRAM</dd></div><div><dt>Приглашено</dt><dd>'+invited+'</dd></div></dl>'
  +'<div class="referral-actions"><a class="cta quiet" href="'+url+'">Открыть ссылку</a><button class="cta outline" type="button" id="copy-invite">Копировать</button></div>';
}
document.addEventListener('click',async e=>{
 if(!e.target.closest('#copy-invite')||!gameReferral)return;
 try{await navigator.clipboard.writeText(gameReferral.url);toast('Ссылка скопирована');}
 catch{toast('Откройте персональную ссылку, чтобы поделиться ей.');}
});
async function refreshCommunity(){
 if(document.hidden||gameStatus==='sandbox')return;
 try{
  gamePresence=await gameHttp('presence',gameAuthenticated&&gameMode==='standard'?{}:undefined);
  const el=document.querySelector('#top .online');if(el)el.innerHTML=presenceMarkup();
 }catch{}
 if(gameOnline()&&gameMode==='standard'&&!gameNftUnlocked&&serverInventory.some(gift=>gift.nftLocked)){
  try{
   const state=await gameHttp('free-nft');
   if(gameMode==='standard')gameNftUnlocked=state.unlocked;
  }catch{}
 }
 offerNftUpgrade();
 const page=document.body.dataset.page;
 if(!gameAuthenticated||!['profile','tournament'].includes(page))return;
 try{
  const path=page==='profile'?'referrals':'leaderboard';
  const data=await gameHttp(path);
  if(page==='profile')gameReferral=data;else gameRanking=data;
  if(document.body.dataset.page!==page)return;
  const block=document.querySelector(page==='profile'?'.profile-referrals':'.winter-ranking');
  const dialog=document.querySelector('dialog[open]');
  if(block&&!dialog&&!(page==='profile'&&block.contains(document.activeElement))){
   if(page==='profile')block.innerHTML='<h2>Рефералы</h2>'+referralMarkup();
   else replaceScreenMarkup(block,tournamentRanking(),takeLoadedImages(block));
  }
 }catch{}
}
document.addEventListener('visibilitychange',refreshCommunity);
window.addEventListener('hashchange',()=>setTimeout(refreshCommunity,0));
window.addEventListener('load',()=>{
 refreshCommunity();setInterval(refreshCommunity,45_000);
});

document.addEventListener('click',e=>{
 if(e.target.closest('[data-nft-progress]'))void openNftProgress();
});
async function openNftProgress(){
 if(!gameOnline()||gameMode!=='standard'||document.getElementById('nft-progress'))return;
 const {dialog,panel}=fairDialog('FREE NFT');
 dialog.id='nft-progress';
 function display(state,message=''){
  panel.replaceChildren();
  const heading=document.createElement('h2');heading.textContent='FREE NFT';panel.append(heading);
  if(state){
   fairLine(panel,'Пригласите 6 друзей, чтобы разблокировать приз. Засчитано: '+state.invited+' / '+state.required+'.');
   fairLine(panel,'Друг должен открыть FREE NFT, иметь Telegram Premium, показывать хотя бы один подарок в профиле.');
   if(state.unlocked&&state.hasPrize){
    fairLine(panel,'Шесть приглашений подтверждены. Чтобы вывести приз, выиграйте обязательный апгрейд с шансом 75%. При проигрыше подарок сгорит.');
    fairButton(panel,'Перейти в апгрейд',()=>{dialog.close();startNftUpgrade();},'goldbtn');
   }
   if(state.opened&&state.eligible)fairLine(panel,'Ваш профиль соответствует условиям приглашения.');
   if(state.opened)fairButton(panel,'Проверить мой профиль',async()=>{
    for(const button of panel.querySelectorAll('button'))button.disabled=true;
    try{
     const updated=await gameHttp('free-nft/verify-profile',{});
     if(dialog.isConnected)display(updated,updated.eligible?'':'Убедитесь, что у вас есть Telegram Premium и хотя бы один открытый подарок в профиле.');
    }
    catch(error){
     display(state,error.status===403?'Подпишитесь на @ChefGift и повторите проверку.':'Не удалось проверить профиль. Попробуйте позже.');
    }
   });
   fairButton(panel,'Копировать ссылку',async()=>{
    try{await navigator.clipboard.writeText(state.inviteUrl);toast('Ссылка скопирована');}
    catch{toast('Не удалось скопировать ссылку.');}
   });
   const link=document.createElement('a');link.className='cta outline';link.href=state.inviteUrl;link.textContent='Открыть ссылку';panel.append(link);
  }
  if(message)fairLine(panel,message);
  fairButton(panel,'Закрыть',()=>dialog.close());
 }
 fairLine(panel,'Загружаем прогресс…');
 dialog.showModal();
 try{
  const state=await gameHttp('free-nft');
  if(!dialog.isConnected)return;
  gameNftUnlocked=state.unlocked;
  display(state);
  const gift=serverInventory.find(gift=>gift.nftLocked&&!offeredNftUpgrades.has(gift.id));
  if(state.unlocked&&state.hasPrize&&gift){
   dialog.close();startNftUpgrade(gift);
  }
 }catch{if(dialog.isConnected)display(null,'Не удалось загрузить прогресс.');}
}
