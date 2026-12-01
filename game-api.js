'use strict';

let gameStatus='loading',gameMode='standard',gameCatalog=null,gameDemoAvailable=false,gameBusy=false,gameAuthenticated=false;
let serverInventory=[],serverWithdrawals=[],gameWithdrawalEnabled=false;
let gameUnlock={required:'0',counted:'0',unlocked:true},gameHeld=0;
// Free-case prizes are sold or withdrawn only after a qualifying TON deposit (standard mode).
const prizeLocked=()=>gameOnline()&&gameMode==='standard'&&!gameUnlock.unlocked;
const unlockTonLabel=()=>(Number(gameUnlock.required)/1e9).toLocaleString('ru')+' TON';
const gameRetry=new Map();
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
 if(!response.ok||!data)throw Object.assign(new Error('Сервер не подтвердил действие. Проверьте баланс и попробуйте снова.'),{status:response.status,serverMessage:data?.error});
 return data;
}
function applyGameState(state){
 balance=state.balance/100;
 serverInventory=state.inventory;
 serverWithdrawals=state.withdrawals;
 gameUnlock=state.unlock||{required:'0',counted:'0',unlocked:true};
 gameHeld=(state.held||0)/100;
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
}
const fairVersion='chefgift-fair-v1';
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
 fairLine(panel,'Ставка: '+historyGram((rules.stake??rules.cost)/100));
 const pct=value=>new Intl.NumberFormat('ru',{style:'percent',maximumFractionDigits:8}).format(value);
 if(rules.kind==='upgrade'){
  fairLine(panel,'Шанс успеха: '+pct(rules.threshold/rules.range));
  fairLine(panel,'Цель: '+rules.targets.map(gift=>giftTitle(gift.slug)).join(', '));
  fairLine(panel,'Расчётный RTP: '+pct(rules.threshold/rules.range*rules.target/rules.cost));
  return;
 }
 const range=rules.rewards.reduce((sum,reward)=>sum+reward.weight,0);
 if(rules.cost)fairLine(panel,'Расчётный RTP: '+pct(rules.qty*rules.rewards.reduce((sum,reward)=>sum+reward.value*reward.weight,0)/(range*rules.cost)));
 const details=document.createElement('details');
 const summary=document.createElement('summary');
 summary.textContent='Шансы выпадения';
 details.append(summary);
 for(const reward of rules.rewards)fairLine(details,(reward.coin?historyGram(reward.value/100):giftTitle(reward.slug))+' · '+pct(reward.weight/range));
 panel.append(details);
}
function confirmFair({commitment,rules}){
 return new Promise(resolve=>{
  const parsed=JSON.parse(rules);
  const {dialog,panel}=fairDialog('Условия операции');
  let confirmed=false;
  showFairRules(panel,parsed);
  fairLine(panel,'Хеш до ставки');
  fairLine(panel,commitment);
  const label=document.createElement('label');
  label.textContent='Свой ключ (необязательно)';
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
 const status=document.createElement('p');
 status.setAttribute('role','status');
 status.textContent='Проверяем…';
 panel.append(status);
 showFairRules(panel,JSON.parse(result.fair.rules));
 const details=document.createElement('details');
 const summary=document.createElement('summary');
 summary.textContent='Данные для независимой проверки';
 const data=document.createElement('textarea');
 data.readOnly=true;
 data.value=JSON.stringify(result,null,2);
 data.setAttribute('aria-label',summary.textContent);
 details.append(summary,data);
 panel.append(details);
 fairButton(panel,'Закрыть',()=>dialog.close());
 dialog.showModal();
 try{
  const saved=fairCommitments().get(result.id);
  const verified=await verifyFair(result);
  status.textContent=!verified||saved&&(saved.commitment!==result.fair.commitment||saved.clientSeed!==result.fair.clientSeed)?'Результат не совпал':
   saved?'Результат и хеш до ставки совпали':'Результат совпал с хешем в чеке. Хеш до ставки не сохранён на этом устройстве.';
 }catch{status.textContent='Не удалось проверить результат.';}
}
function fairProofButton(id){
 return id?'<button type="button" class="cta outline fair-proof" data-fair-proof="'+id+'">Проверить результат</button>':'';
}
document.addEventListener('click',event=>{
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
 try{
  const {id}=operation;
  if((kind==='open'||kind==='upgrade')&&!operation.fair){
   const quote=await gameHttp(path+'/prepare',{...body,id});
   const userSeed=await confirmFair(quote);
   if(userSeed===null){gameRetry.delete(key);return null;}
   const clientSeed=await fairDigest(JSON.stringify([fairHex(crypto.getRandomValues(new Uint8Array(32)).buffer),userSeed]));
   operation.fair={commitment:quote.commitment,clientSeed};
   const commitments=fairCommitments();
   commitments.set(id,operation.fair);
   fairStorage('chefgift.fair.commitments',JSON.stringify([...commitments].slice(-60)));
  }
  const input={...body,id,...operation.fair};
  let data;
  try{data=await gameHttp(path,input);}
  catch(error){if(error.status&&error.status<500)throw error;data=await gameHttp(path,input);}
  gameRetry.delete(key);
  applyGameState(data.state);
  return data.result;
 }catch(error){
  if(error.status&&error.status<500)gameRetry.delete(key);
  if(error.status===401)gameStatus='blocked';
  toast(error.status===409&&error.serverMessage?error.serverMessage:'Операция не подтверждена. Проверьте баланс и попробуйте снова.');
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
}


// An operator can enable the reservation queue independently of delivery.
document.addEventListener('click',e=>{
 if(!e.target.closest('#game-withdraw')||!gameOnline()||gameMode!=='standard')return;
 const dialog=document.createElement('dialog');
 dialog.className='demo-balance';
 dialog.setAttribute('aria-labelledby','withdraw-title');
 const form=document.createElement('form');
 form.className='demo-balance-form';
 form.innerHTML='<h2 id="withdraw-title">Вывод подарка</h2><p>Заявка резервирует подарок. Доставка появится после обработки.</p><label>Подарок<select name="gift" required></select></label><button type="submit" class="cta goldbtn">Создать заявку</button><button type="button" class="demo-balance-cancel">Закрыть</button>';
 const select=form.elements.gift;
 const usable=serverInventory.filter(gift=>!gift.locked||!prizeLocked());
 for(const gift of usable)select.add(new Option(giftTitle(gift.slug),gift.id));
 if(usable.length<serverInventory.length){
  const note=document.createElement('p');
  note.textContent='Призы из бесплатных кейсов можно вывести после депозита от '+unlockTonLabel()+'.';
  form.querySelector('label').after(note);
 }
 form.querySelector('[type=submit]').disabled=!select.options.length;
 for(const entry of serverWithdrawals.filter(w=>w.status==='queued')){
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
