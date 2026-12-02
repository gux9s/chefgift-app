'use strict';

const depositPage=(modal=false)=>`<div class="deposit-page">
 <div class="deposit-head">${modal
  ? '<h2 id="deposit-dialog-title">Пополнение</h2><button type="button" class="deposit-close" aria-label="Закрыть пополнение" autofocus>'+icon('close')+'</button>'
  : '<a href="#profile" aria-label="Назад в профиль">'+backGlyph+'</a><h1>Пополнение</h1>'}</div>
 <section class="profile-card deposit-form-card" aria-label="Депозит GRAM">
  <div class="deposit-wallet-row"><span>TON-кошелёк</span><span id="deposit-network" hidden></span></div>
  <button type="button" id="deposit-wallet" disabled>${icon('wallet')}<span id="deposit-wallet-label">Подключить кошелёк</span></button>
  <form id="deposit-form">
   <label class="sr-only" for="deposit-amount">Сумма депозита в GRAM</label>
   <div class="deposit-amount"><input id="deposit-amount" type="text" inputmode="decimal" maxlength="16" autocomplete="off" placeholder="0" required disabled><span>GRAM</span></div>
   <div class="deposit-presets" role="group" aria-label="Быстрый выбор суммы">
    ${['1','5','10','25'].map(value=>'<button type="button" data-deposit-amount="'+value+'" aria-label="'+value+' GRAM" aria-pressed="false" disabled>'+coin(value)+'</button>').join('')}
   </div>
   <button type="submit" class="cta goldbtn" id="deposit-send" disabled>Депозит</button>
  </form>
  <p class="deposit-status" id="deposit-status" role="status">Загружаем настройки TON…</p>
  <p class="deposit-rate" id="deposit-rate" hidden>Средства зачисляются на баланс после подтверждения</p>
  <p class="deposit-unlock" id="deposit-unlock" hidden></p>
 </section>
 <details class="profile-card deposit-history" id="deposit-history-card">
  <summary><span>История депозитов</span><strong id="deposit-total" aria-label="Подтверждено">—</strong></summary>
  <ol class="history-list" id="deposit-history"></ol><p id="deposit-empty">Депозитов пока нет.</p>
  <p class="deposit-history-note">Подтверждённый депозит зачисляется на баланс GRAM.</p>
 </details>
 ${tiktokMode?'<button type="button" class="cta outline" data-demo-balance>Настроить демобаланс GRAM</button>':''}
</div>`;

let depositConfig,depositWallet,depositSdk,depositBusy=false,depositWalletBusy=false;
let depositSnapshot={total:'0',deposits:[],unlock:null};
let depositPollId,depositPollUntil=0,depositPollTimer;
const depositFields=()=>document.querySelector('.deposit-page');
const depositWalletRoot=document.createElement('div');
depositWalletRoot.id='deposit-wallet-root';
document.body.append(depositWalletRoot);

function openDepositModal(trigger){
 if(document.querySelector('.deposit-dialog'))return;
 const dialog=document.createElement('dialog');
 dialog.className='deposit-dialog';
 dialog.setAttribute('aria-labelledby','deposit-dialog-title');
 dialog.innerHTML=depositPage(true);
 dialog.append(depositWalletRoot);
 document.body.append(dialog);
 dialog.querySelector('.deposit-close').onclick=()=>dialog.close();
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('cancel',event=>{
  if(depositWallet?.modalState?.status==='opened'){
   event.preventDefault();
   depositWallet.closeModal();
  }
 });
 dialog.addEventListener('close',()=>{
  clearTimeout(depositPollTimer);
  depositWallet?.closeModal();
  document.body.append(depositWalletRoot);
  dialog.remove();
  trigger.focus({preventScroll:true});
 });
 dialog.showModal();
 initDepositPage();
}
const telegramDepositData=()=>gameAuthenticated;

async function depositRequest(path,method='GET',body){
 const response=await fetch('/api/ton/'+path,{
  method,headers:body?{'Content-Type':'application/json'}:{},
  body:body?JSON.stringify(body):undefined
 });
 const data=await response.json().catch(()=>null);
 if(!response.ok||!data)throw Object.assign(new Error(data?.error||'Сервис депозитов пока недоступен.'),{status:response.status});
 return data;
}

function depositStatus(text){
 const field=document.getElementById('deposit-status');
 if(field)field.textContent=text;
}
function depositNano(text){
 const match=/^(\d{1,4})(?:[.,](\d{1,2}))?$/.exec(text.trim());
 if(!match)return null;
 return BigInt(match[1])*1_000_000_000n+BigInt((match[2]||'').padEnd(9,'0'));
}
function depositFormat(nano){
 const value=BigInt(nano);
 const fraction=String(value%1_000_000_000n).padStart(9,'0').replace(/0+$/,'');
 return (value/1_000_000_000n).toLocaleString('ru')+(fraction?','+fraction:'')+' GRAM';
}
function paintDeposit(){
 const page=depositFields();
 if(!page)return;
 const account=depositWallet?.account;
 const ready=Boolean(depositConfig?.enabled&&telegramDepositData());
 const accepted=ready&&depositConfig.acceptingDeposits!==false&&account?.chain===depositConfig.chain;
 const button=page.querySelector('#deposit-wallet');
 button.disabled=(!ready&&!account)||depositBusy||depositWalletBusy;
 page.querySelector('#deposit-wallet-label').textContent=account?account.address.slice(0,8)+'…'+account.address.slice(-6)+' · Отключить':'Подключить кошелёк';
 for(const el of page.querySelectorAll('#deposit-amount, #deposit-send, [data-deposit-amount]'))el.disabled=!accepted||depositBusy;
 const network=page.querySelector('#deposit-network');
 network.hidden=!depositConfig?.enabled;
 network.textContent=depositConfig?.chain==='-239'?'Mainnet':'Testnet';
 page.querySelector('#deposit-total').textContent=ready?depositFormat(depositSnapshot.total):'—';
 page.querySelector('#deposit-rate').hidden=!ready;
 const unlock=depositSnapshot.unlock,unlockLine=page.querySelector('#deposit-unlock');
 unlockLine.hidden=!ready||!unlock||unlock.required==='0';
 if(unlock)unlockLine.textContent=unlock.unlocked?'Призы из бесплатных кейсов разблокированы.'
  :'Призы из бесплатных кейсов откроются для продажи и вывода после депозитов от '+depositFormat(unlock.required)+' с вашего кошелька. Внесено: '+depositFormat(unlock.counted)+'.';
 const rows=depositSnapshot.deposits.map(entry=>{
  const row=document.createElement('li');
  row.className='history-entry';
  const line=document.createElement('div');
  line.className='history-line';
  const value=document.createElement('b');
  value.textContent=depositFormat(entry.amount);
  const date=document.createElement('time');
  date.dateTime=new Date(entry.created*1000).toISOString();
  date.textContent=activityTime.format(new Date(date.dateTime));
  line.append(value,date);
  const info=document.createElement('p');
  info.textContent={confirmed:'Подтверждён',pending:'Ожидает перевода',expired:'Время отправки истекло'}[entry.status]
   +(entry.status==='confirmed'&&entry.credited!=null?' · +'+(entry.credited/100).toLocaleString('ru',{minimumFractionDigits:2})+' GRAM на баланс':'');
  row.append(line,info);
  if(entry.status!=='confirmed'){
   const check=document.createElement('button');
   check.type='button';
   check.className='deposit-check';
   check.dataset.depositCheck=entry.id;
   check.textContent='Проверить перевод';
   row.append(check);
  }
  return row;
 });
 page.querySelector('#deposit-history').replaceChildren(...rows);
 page.querySelector('#deposit-empty').hidden=rows.length>0;
}
async function refreshDeposits(){
 depositSnapshot=await depositRequest('deposits');
 paintDeposit();
}
function scheduleDepositCheck(){
 clearTimeout(depositPollTimer);
 if(depositFields()&&depositPollId&&Date.now()<depositPollUntil)
  depositPollTimer=setTimeout(()=>checkDeposit(depositPollId,true),11000);
}
async function checkDeposit(id,automatic=false){
 try{
  if(!automatic)depositStatus('Проверяем перевод в TON…');
  const result=await depositRequest('deposits/'+id+'/check','POST');
  await refreshDeposits();
  if(result.status==='confirmed'){
   if(depositPollId===id)depositPollId=null;
   depositStatus('Подтверждено: '+depositFormat(result.amount)+' зачислено на баланс GRAM.');
   if(gameOnline()&&gameMode==='standard'&&!gameBusy)try{
    const revision=gameStateRevision;
    const fresh=await gameHttp('game/standard');
    if(gameMode==='standard'&&!gameBusy&&revision===gameStateRevision)applyGameState(fresh);
   }catch{}
  }else if(!automatic)depositStatus('Перевод ещё не найден. Если вы отправили TON, повторите проверку через несколько секунд.');
 }catch(error){if(!automatic)depositStatus(error.message);}
 finally{scheduleDepositCheck();}
}
async function initDepositPage(){
 try{
  await Promise.resolve();
  await gameReady;
  depositConfig=await depositRequest('config');
  paintDeposit();
  if(!depositConfig.enabled)return depositStatus('Приём TON ещё не настроен.');
  if(!telegramDepositData())return depositStatus('Для депозита откройте ChefGift из Telegram.');
  await refreshDeposits();
  if(depositConfig.acceptingDeposits===false){scheduleDepositCheck();return depositStatus('Новые депозиты временно недоступны.');}
  await getDepositWallet();
  if(!depositWallet.connected)depositStatus('Подключите кошелёк, чтобы отправить TON.');
  else if(depositWallet.account?.chain!==depositConfig.chain&&depositWallet.account)
   depositStatus('Переключите кошелёк на сеть '+(depositConfig.chain==='-239'?'Mainnet':'Testnet')+'.');
  else depositStatus('Проверьте сумму и подтвердите перевод в кошельке.');
  scheduleDepositCheck();
 }catch(error){depositStatus(error.message);}
}
async function getDepositWallet(){
 if(depositWallet)return depositWallet;
 if(!depositSdk)depositSdk=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='/vendor/tonconnect-ui.js';
  script.onload=resolve;
  script.onerror=()=>{script.remove();reject(new Error('Не удалось загрузить TON Connect.'));};
  document.head.append(script);
 }).catch(error=>{depositSdk=null;throw error;});
 await depositSdk;
 if(depositWallet)return depositWallet;
 depositWallet=new window.TON_CONNECT_UI.TonConnectUI({manifestUrl:depositConfig.manifestUrl,widgetRootId:depositWalletRoot.id});
 depositWallet.setConnectionNetwork(depositConfig.chain);
 depositWallet.onStatusChange(wallet=>{
  paintDeposit();
  if(!wallet)return depositStatus('Подключите кошелёк, чтобы отправить TON.');
  depositStatus(wallet.account.chain===depositConfig.chain?'Введите сумму депозита.':'Выберите в кошельке сеть '+(depositConfig.chain==='-239'?'Mainnet':'Testnet')+'.');
 });
 await depositWallet.connectionRestored;
 return depositWallet;
}
function updateDepositAmount(input){
 input.style.setProperty('--amount-chars',Math.max(1,input.value.length));
 const amount=depositNano(input.value);
 for(const preset of input.form.querySelectorAll('[data-deposit-amount]')){
  preset.setAttribute('aria-pressed',String(amount===depositNano(preset.dataset.depositAmount)));
 }
}
document.addEventListener('input',e=>{
 if(e.target.id==='deposit-amount')updateDepositAmount(e.target);
});
document.addEventListener('click',async e=>{
 const target=e.target.closest('#deposit-wallet,[data-deposit-amount],[data-deposit-check]');
 if(!target)return;
 if(target.dataset.depositAmount){
  const input=document.getElementById('deposit-amount');
  input.value=target.dataset.depositAmount;
  updateDepositAmount(input);
  return;
 }
 if(target.dataset.depositCheck){await checkDeposit(target.dataset.depositCheck);return;}
 if(depositWalletBusy)return;
 depositWalletBusy=true;
 paintDeposit();
 try{
  const wasConnected=Boolean(depositWallet?.connected);
  const wallet=await getDepositWallet();
  if(wasConnected)await wallet.disconnect();
  else if(!wallet.connected)await wallet.openModal();
 }catch(error){depositStatus(error.message);}
 finally{depositWalletBusy=false;paintDeposit();}
});
document.addEventListener('submit',async e=>{
 if(e.target.id!=='deposit-form')return;
 e.preventDefault();
 const account=depositWallet?.account;
 if(depositBusy||!account||depositConfig?.acceptingDeposits===false||account.chain!==depositConfig?.chain)return;
 const amount=depositNano(e.target.querySelector('input').value);
 if(amount===null||amount<10_000_000n||amount>1_000_000_000_000n)
  return depositStatus('Введите сумму от 0,01 до 1 000 GRAM.');
 depositBusy=true;
 paintDeposit();
 try{
  const id=crypto.randomUUID(),payload={id,amount:String(amount),sender:account.address};
  let invoice;
  try{invoice=await depositRequest('deposits','POST',payload);}
  catch(error){if(error.status&&error.status<500)throw error;invoice=await depositRequest('deposits','POST',payload);}
  depositStatus('Подтвердите перевод в кошельке.');
  await depositWallet.sendTransaction(invoice.transaction);
  depositStatus('Перевод отправлен. GRAM придут на баланс сами, экран можно закрыть.');
  const history=document.getElementById('deposit-history-card');
  if(history)history.open=true;
  depositPollId=invoice.id;
  depositPollUntil=Date.now()+90_000;
  scheduleDepositCheck();
 }catch(error){depositStatus(error.message);}
 finally{
  depositBusy=false;
  paintDeposit();
  try{await refreshDeposits();}catch{}
 }
});
