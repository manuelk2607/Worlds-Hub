import {clearStatus,errorKey,loadProfileLocale,status,text} from './i18n/browser.ts';

const identityRoot=document.querySelector<HTMLElement>('[data-identity]');
if(identityRoot){
 const root=identityRoot,message=root.querySelector<HTMLElement>('[data-identity-message]')!,csrf=root.querySelector<HTMLMetaElement>('meta[name="worlds-identity-csrf"]')!.content;
 const resetPage=root.dataset.mode==='reset',params=new URLSearchParams(location.search);
 let resetToken=resetPage?params.get('token'):null;
 if(resetPage&&params.has('token')){
  params.delete('token');
  const query=params.toString();
  history.replaceState(null,'',location.pathname+(query?'?'+query:'')+location.hash);
 }
 const rawQuery=resetPage?'':location.search.slice(1),oauth=!resetPage&&params.has('client_id');
 const forms=[...root.querySelectorAll<HTMLFormElement>('[data-identity-form]')];
 const deviceSignOut=root.querySelector<HTMLButtonElement>('[data-identity-device-sign-out]');
 const pilotDeletion=root.querySelector<HTMLButtonElement>('[data-identity-deletion-pilot]');
 const resetSignOutOption=root.querySelector<HTMLLabelElement>('[data-reset-sign-out-option]');
 const resetSignOutChoice=root.querySelector<HTMLInputElement>('[data-reset-sign-out-choice]');
 let busy=false,freshSignInRequired=false,resetSaved=false,currentUser:{id:string;name?:string;email:string;emailVerified:boolean}|undefined;
 function show(mode:string){forms.forEach(form=>{form.hidden=form.dataset.identityForm!==mode;});root.querySelectorAll<HTMLButtonElement>('.identity-tabs button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.identityAction===mode)));clearStatus(message);}
 async function api(path:string,body?:Record<string,unknown>){
  const response=await fetch('/api/identity/'+path,{method:body?'POST':'GET',headers:body?{'content-type':'application/json','x-worlds-identity-csrf':csrf}:{},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(20000)});
  const data=await response.json() as {message?:string;error?:string;code?:string;url?:string;status?:boolean;pending?:boolean;diagnostic?:string;hubSessionsRevoked?:boolean;projectSessionsEnded?:boolean;deviceSignOutAllowed?:boolean;deletionAllowed?:boolean;session?:{createdAt?:string};user?:{id:string;name?:string;email:string;emailVerified:boolean}};
  if(!response.ok)throw new Error(data.code??data.error??String(response.status));return data;
 }
 function navigate(url:string){const target=new URL(url,location.origin);if(target.protocol!=='https:')throw new Error('UNSAFE_REDIRECT');location.assign(target.href);}
 function renderUser(){const user=root.querySelector<HTMLElement>('[data-identity-user]'),greeting=root.querySelector<HTMLElement>('[data-identity-greeting]');if(user&&currentUser)user.textContent=text(currentUser.emailVerified?'status.emailVerified':'status.emailNeeded');if(greeting&&currentUser)greeting.textContent=currentUser.name?text('account.greeting',{name:currentUser.name}):text('identity.welcome');}
 async function refresh(){
  const data=await api('get-session');currentUser=data.user;
  const maxAge=params.get('max_age'),createdAt=Date.parse(data.session?.createdAt??'');
  freshSignInRequired=oauth&&maxAge!==null&&(!/^\d+$/.test(maxAge)||!Number.isSafeInteger(Number(maxAge))||!Number.isFinite(createdAt)||
   createdAt>Date.now()+5000||Date.now()-createdAt>=Number(maxAge)*1000);
  const active=!!currentUser?.emailVerified&&!freshSignInRequired;
  root.dataset.verified=String(active);
  if(deviceSignOut?.dataset.identityDeviceSignOut==='pilot')deviceSignOut.hidden=!active||data.deviceSignOutAllowed!==true;
  if(pilotDeletion)pilotDeletion.hidden=!active||data.deletionAllowed!==true;
  const panel=root.querySelector<HTMLElement>('[data-identity-session]');
  if(panel)panel.hidden=!currentUser||resetPage||freshSignInRequired;
  const anonymous=root.querySelector<HTMLElement>('[data-identity-anonymous]');
  if(anonymous)anonymous.hidden=active&&!resetPage;
  renderUser();pending(busy);return data;
 }
 function pending(value:boolean){busy=value;root.setAttribute('aria-busy',String(value));root.querySelectorAll<HTMLButtonElement>('button').forEach(button=>button.disabled=value||(button.matches('[data-identity-continue],[data-identity-verified-action]')&&root.dataset.verified!=='true'));}
 function showSignedOut(){
  currentUser=undefined;root.dataset.verified='false';
  if(pilotDeletion)pilotDeletion.hidden=true;
  const sessionPanel=root.querySelector<HTMLElement>('[data-identity-session]');
  const anonymous=root.querySelector<HTMLElement>('[data-identity-anonymous]');
  if(sessionPanel)sessionPanel.hidden=true;
  if(anonymous)anonymous.hidden=false;
  show('login');
  root.querySelector<HTMLInputElement>('[data-identity-form="login"] input')?.focus();
 }
 async function continueOAuth(){const next=await api('oauth2/continue',{selected:true,oauth_query:rawQuery});if(!next.url)throw new Error('CONTINUE_FAILED');navigate(next.url);}
 function showError(error:unknown){const code=error instanceof Error?error.message:error;status(message,code==='UNSAFE_REDIRECT'?'error.unsafeRedirect':code==='CONTINUE_FAILED'?'error.continueFailed':errorKey(code));}
 for(const button of root.querySelectorAll<HTMLButtonElement>('[data-identity-action]'))button.addEventListener('click',()=>show(button.dataset.identityAction!));
 const inputs=root.querySelectorAll<HTMLInputElement>('input');
 function localizeValidation(input:HTMLInputElement){
  const key=input.validity.typeMismatch?'error.invalidEmail':input.name==='otp'&&input.validity.patternMismatch?'error.invalidCode':input.type==='password'&&input.validity.tooLong?'error.passwordLong':input.type==='password'&&input.validity.tooShort?'error.passwordShort':'error.invalidRequest';
  input.setCustomValidity(text(key));
 }
 for(const input of inputs){
  input.addEventListener('input',()=>input.setCustomValidity(''));
  input.addEventListener('invalid',()=>localizeValidation(input));
 }
 for(const form of forms)form.addEventListener('submit',async event=>{
  event.preventDefault();if(busy)return;const fields=Object.fromEntries(new FormData(form)) as Record<string,string>;
  const action=form.dataset.identityForm!;
  const expectedSubject=currentUser?.id;
  const signOutAfterReset=action==='login'&&resetSaved&&resetSignOutChoice?.checked===true;
  if(action==='change-password'&&fields.newPassword!==fields.confirmation){status(message,'error.passwordMismatch');return;}
  if(action==='delete-account'&&(!expectedSubject||root.dataset.verified!=='true'||!window.confirm(text('identity.deleteAccountConfirm')))){form.reset();return;}
  pending(true);status(message,'status.waiting');
  try{
   const paths:Record<string,string>={login:'sign-in/email',signup:'sign-up/email',verify:'email-otp/verify-email','send-code':'email-otp/send-verification-otp',forgot:'request-password-reset',reset:'reset-password',update:'update-user','change-password':'change-password','delete-account':'delete-account'};const body:Record<string,unknown>={...fields};
   if(action==='change-password')delete body.confirmation;
   if(action==='delete-account'){body.confirmed=true;body.expectedSubject=expectedSubject;}
   if(action==='login'&&oauth)body.oauth_query=rawQuery;if(action==='send-code')body.type='email-verification';if(action==='reset'){if(!resetToken)throw new Error('RESET_INCOMPLETE');body.token=resetToken;}
   const data=await api(paths[action],body);form.reset();if(data.url&&action!=='reset'){navigate(data.url);return;}
   if(action==='signup'){show('verify');const verifyEmail=root.querySelector<HTMLInputElement>('[data-identity-form=verify] input[name=email]');if(verifyEmail)verifyEmail.value=fields.email;status(message,'status.signupDone');}
   else if(action==='send-code')status(message,'status.codeSent');
   else if(action==='forgot')status(message,'status.recoverySent');
   else if(action==='reset'){
    if(data.status!==true)throw new Error('IDENTITY_UNAVAILABLE');
    resetToken=null;
    resetSaved=true;
    history.replaceState(null,'','/identity/login');
    showSignedOut();
    if(resetSignOutOption)resetSignOutOption.hidden=false;
    status(message,resetSignOutOption?'status.passwordSavedWorlds':'status.passwordSaved');
   }
   else if(action==='change-password'){
    form.hidden=true;
    if(!data.hubSessionsRevoked)status(message,'status.passwordChangedPartial');
    else if(data.projectSessionsEnded===undefined)status(message,'status.passwordChanged');
    else{
     showSignedOut();
     status(message,data.projectSessionsEnded?'status.passwordChangedWorlds':'status.passwordChangedWorldsPending');
    }
   }
   else if(action==='delete-account'){
    form.hidden=true;
    if(data.pending){
     if(pilotDeletion&&data.diagnostic)status(message,'status.deletionPilotPending',{diagnostic:data.diagnostic});
     else status(message,'status.deletionPending');
    }
    else{
     showSignedOut();
     status(message,data.projectSessionsEnded?'status.accountDeleted':'status.accountDeletedProjectPending');
    }
   }
   else if(action==='verify'){show('login');status(message,'status.verifiedDone');}
   else{
    const session=await refresh();
    if(action==='login'&&resetSaved&&session.user?.emailVerified){
     if(!signOutAfterReset){location.assign('/identity/account');return;}
     if(data.user?.id!==session.user.id)throw new Error('IDENTITY_UNAVAILABLE');
     const result=await api('revoke-sessions',{expectedSubject:session.user.id});
     resetSaved=false;
     if(resetSignOutOption)resetSignOutOption.hidden=true;
     showSignedOut();
     status(message,result.projectSessionsEnded?'status.signedOutWorldsDevices':'status.projectSignOutPending');
     return;
    }
    if(action==='login'&&session.user?.emailVerified)void loadProfileLocale();
    status(message,action==='update'?'status.nameSaved':'status.signedIn');
    if(oauth&&session.user?.emailVerified&&!freshSignInRequired)await continueOAuth();
   }
  }catch(error){if(error instanceof Error&&error.message==='RESET_INCOMPLETE')status(message,'error.resetIncomplete');else showError(error);}finally{if(action==='change-password'||action==='delete-account')form.reset();pending(false);}
 });
 root.querySelector('[data-identity-export]')?.addEventListener('click',async()=>{
  if(busy)return;
  pending(true);status(message,'status.waiting');
  try{
   const data=await api('export',{}),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
   const link=document.createElement('a');link.href=url;link.download='worlds-identity.json';
   root.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
   status(message,'status.identityExported');
  }catch(error){showError(error);}finally{pending(false);}
 });
 root.querySelector('[data-identity-continue]')?.addEventListener('click',async()=>{if(busy)return;pending(true);status(message,'status.continuing');try{await continueOAuth();}catch(error){showError(error);}finally{pending(false);}});
 deviceSignOut?.addEventListener('click',async()=>{
  const scope=deviceSignOut.dataset.identityDeviceSignOut;
  const confirmation=scope==='pilot'?'identity.signOutPilotDevicesConfirm':scope==='projects'?'identity.signOutWorldsDevicesConfirm':'identity.signOutDevicesConfirm';
  if(busy||deviceSignOut.hidden||!window.confirm(text(confirmation)))return;
  pending(true);status(message,'status.waiting');
  try{
   const result=await api('revoke-sessions',{});
   showSignedOut();
   status(message,result.projectSessionsEnded===undefined?'status.signedOutDevices':result.projectSessionsEnded?
    scope==='pilot'?'status.signedOutPilotDevices':'status.signedOutWorldsDevices':'status.projectSignOutPending');
  }catch(error){showError(error);}finally{pending(false);}
 });
 root.querySelector('[data-identity-logout]')?.addEventListener('click',async()=>{if(busy)return;pending(true);try{await api('sign-out',{});location.assign('/identity/login');}catch(error){showError(error);}finally{pending(false);}});
 for(const button of root.querySelectorAll<HTMLButtonElement>('[data-consent]'))button.addEventListener('click',async()=>{if(busy)return;pending(true);try{const data=await api('oauth2/consent',{accept:button.dataset.consent==='true',oauth_query:rawQuery});if(data.url)navigate(data.url);}catch(error){showError(error);}finally{pending(false);}});
 document.addEventListener('worlds:locale',()=>{
  renderUser();
  for(const input of inputs)if(input.validity.customError)localizeValidation(input);
 });
 show(root.dataset.mode==='reset'?'reset':'login');
 refresh().then(async data=>{
  if(root.dataset.mode!=='login')return;
  if(data.user?.emailVerified&&freshSignInRequired){
   show('login');
   const email=root.querySelector<HTMLInputElement>('[data-identity-form=login] input[name=email]');
   if(email)email.value=data.user.email;
   status(message,'status.confirmSignIn');
  }else if(data.user?.emailVerified){
   forms.forEach(form=>form.hidden=true);
   if(oauth){pending(true);status(message,'status.continuing');try{await continueOAuth();}catch(error){showError(error);}finally{pending(false);}}
  }else if(data.user){
   show('verify');
   const email=root.querySelector<HTMLInputElement>('[data-identity-form=verify] input[name=email]');
   if(email)email.value=data.user.email;
  }
 }).catch(()=>{const anonymous=root.querySelector<HTMLElement>('[data-identity-anonymous]');if(anonymous)anonymous.hidden=false;status(message,'error.sessionUnavailable');});
}
