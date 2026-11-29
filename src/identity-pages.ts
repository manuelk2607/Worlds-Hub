import {escapeHtml as e} from './html.ts';
import {authorizationClient,type IdentityConfig} from './identity.ts';
import {t,type Locale,type MessageKey} from './i18n/core.ts';
import {link,translated as tr,translatedAttribute as ta} from './i18n/html.ts';
import {NEW_PASSWORD_MIN_LENGTH,PASSWORD_MAX_LENGTH} from './identity-policy.ts';
import {hubLoginForm} from './pages.ts';

export function identityPage(path:string,rawQuery:string,csrf:string,config:Pick<IdentityConfig,'origin'|'clients'|'deviceSignOutEnabled'|'deviceSignOutPilot'|'projectSessionEvents'|'deletion'>,locale:Locale='de',hubLogin=false){
 const resetPage=path==='/identity/reset';
 const query=new URLSearchParams(rawQuery),oauth=!resetPage&&query.has('client_id'),client=oauth?authorizationClient(rawQuery,config):null;
 if(oauth&&!client)return {status:400,title:t(locale,'identity.invalidTitle'),titleKey:'identity.invalidTitle' as MessageKey,body:`<div class="wrap content-page"><h1>${tr(locale,'identity.invalidHeading')}</h1><p>${tr(locale,'identity.invalidBody')}</p><a class="button" ${link(locale,'account')}>${tr(locale,'common.toAccount')}</a></div>`};
 const consent=path==='/identity/consent';
 const accountPage=path==='/identity/account'&&!oauth;
 const form=(action:string,title:MessageKey,fields:string,button:MessageKey)=>`<form method="post" class="identity-form" data-identity-form="${action}" hidden><h2>${tr(locale,title)}</h2>${fields}<button class="button" type="submit">${tr(locale,button)}</button></form>`;
 const input=(label:MessageKey,name:string,type:string,autocomplete:string,extra='')=>`<label>${tr(locale,label)}<input type="${type}" name="${name}" autocomplete="${autocomplete}" ${extra}></label>`;
 const email=input('identity.email','email','email','email','maxlength="254" required');
 const password=input('identity.password','password','password','current-password',`minlength="1" maxlength="${PASSWORD_MAX_LENGTH}" required`);
 const newPasswordAttributes=`minlength="${NEW_PASSWORD_MIN_LENGTH}" maxlength="${PASSWORD_MAX_LENGTH}" required`;
 const resetSignOut=config.deviceSignOutEnabled&&!config.deviceSignOutPilot&&config.projectSessionEvents&&resetPage
  ?`<label class="identity-reset-sign-out" data-reset-sign-out-option hidden><input type="checkbox" data-reset-sign-out-choice>${tr(locale,'identity.resetSignOutOption')}</label>`:'';
 const fields=form('login','identity.welcome',email+password+resetSignOut,'identity.signInButton')+
  form('signup','identity.signupTitle',input('identity.displayName','name','text','name','minlength="1" maxlength="80" required')+email+input('identity.password','password','password','new-password',newPasswordAttributes),'identity.createAccount')+
  form('verify','identity.verifyTitle',email+input('identity.otp','otp','text','one-time-code','inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required'),'identity.verifyButton')+
  form('send-code','identity.sendTitle',email,'identity.sendButton')+
  form('forgot','identity.forgotTitle',email,'identity.forgotButton')+
  form('reset','identity.resetTitle',input('identity.newPassword','newPassword','password','new-password',newPasswordAttributes),'identity.resetButton');
 const update=form('update','identity.updateTitle',input('identity.displayName','name','text','name','maxlength="80" required'),'identity.updateButton');
 const signOutScope=config.deviceSignOutPilot?'pilot':config.projectSessionEvents?'projects':'hub';
 const changePassword=accountPage?form('change-password','identity.changePassword',
  (config.deviceSignOutEnabled&&signOutScope==='projects'?`<p>${tr(locale,'identity.passwordChangeWorldsNote')}</p>`:'')+
  input('identity.currentPassword','currentPassword','password','current-password',`maxlength="${PASSWORD_MAX_LENGTH}" required`)+
  input('identity.newPassword','newPassword','password','new-password',newPasswordAttributes)+
  input('identity.confirmPassword','confirmation','password','new-password',newPasswordAttributes),
  'identity.savePassword'):'';
 const signOutLabel=signOutScope==='pilot'?'identity.signOutPilotDevices':signOutScope==='projects'?'identity.signOutWorldsDevices':'identity.signOutDevices';
 const deviceSignOut=config.deviceSignOutEnabled?`<button data-identity-device-sign-out="${signOutScope}" data-identity-verified-action disabled${signOutScope==='pilot'?' hidden':''}>${tr(locale,signOutLabel)}</button>`:'';
 const deletionAction=accountPage&&config.deletion?`<button data-identity-action="delete-account" data-identity-verified-action disabled${config.deletion.pilot?' data-identity-deletion-pilot hidden':''}>${tr(locale,'identity.deleteAccount')}</button>`:'';
 const deletionForm=deletionAction?form('delete-account','identity.deleteAccount',
  `<p>${tr(locale,'identity.deleteAccountNote')}</p>`+
  input('identity.currentPassword','password','password','current-password',`maxlength="${PASSWORD_MAX_LENGTH}" required`),
  'identity.deleteAccount'):'';
 const accountTools=accountPage?`<button data-identity-action="change-password" data-identity-verified-action disabled>${tr(locale,'identity.changePassword')}</button><button data-identity-export data-identity-verified-action disabled>${tr(locale,'identity.exportData')}</button>${deviceSignOut}${deletionAction}`:'';
 const intro=client?tr(locale,'identity.introClient',{name:client.name}):tr(locale,'identity.intro');
 const anonymous=`<div data-identity-anonymous hidden><nav class="identity-tabs" ${ta(locale,'aria-label','identity.tabsLabel')}><button data-identity-action="login" aria-pressed="true">${tr(locale,'identity.signIn')}</button><button data-identity-action="signup" aria-pressed="false">${tr(locale,'identity.register')}</button></nav>${fields}<div class="identity-help"><button data-identity-action="forgot">${tr(locale,'identity.forgotTitle')}</button><button data-identity-action="verify">${tr(locale,'identity.verifyTitle')}</button><button data-identity-action="send-code">${tr(locale,'identity.sendTitle')}</button></div></div>`;
 const hubLink=hubLogin?hubLoginForm(locale,true):`<a class="button identity-primary" ${link(locale,'account')}>${tr(locale,'identity.toHubAccount')} →</a>`;
 const signedIn=`<section class="identity-session" data-identity-session hidden><span class="identity-status">${tr(locale,'identity.active')}</span><h2 data-identity-greeting>${tr(locale,'identity.signedIn')}</h2><p data-identity-user></p>${client?`<button class="button identity-primary" data-identity-continue>${tr(locale,'identity.continue')} →</button>`:hubLink}<div class="identity-account-actions"><button data-identity-action="update">${tr(locale,'identity.changeName')}</button>${accountTools}<button data-identity-logout>${tr(locale,'identity.signOut')}</button></div><p class="identity-caption">${tr(locale,'identity.signOutNote')}</p></section>`;
 const consentBody=client?`<span class="identity-status">${tr(locale,'identity.consentFor',{name:client.name})}</span><h2>${tr(locale,'identity.consentTitle')}</h2><p>${tr(locale,'identity.consentBody')}</p><ul class="identity-permissions"><li>${tr(locale,'identity.permissionIdentity')}</li><li>${tr(locale,'identity.permissionName')}</li><li>${tr(locale,'identity.permissionEmail')}</li></ul><p class="identity-destination">${tr(locale,'identity.returnTo')}<br><strong>${e(new URL(query.get('redirect_uri')!).host)}</strong></p><div class="identity-actions"><button class="button" data-consent="true">${tr(locale,'identity.allow')}</button><button class="button secondary" data-consent="false">${tr(locale,'identity.deny')}</button></div><details class="identity-request-details"><summary>${tr(locale,'identity.requestDetails')}</summary><p>${tr(locale,'identity.resource',{resource:client.resource})}</p></details>`:`<h2>${tr(locale,'identity.noConsent')}</h2><p>${tr(locale,'identity.startInApp')}</p>`;
 const titleKey:MessageKey=consent?'identity.consentMetaTitle':'identity.metaTitle';
 return {status:consent&&!client?400:200,title:t(locale,titleKey),titleKey,body:`<div class="wrap identity-shell" data-identity data-mode="${consent?'consent':resetPage?'reset':'login'}"><meta name="worlds-identity-csrf" content="${e(csrf)}"><aside class="identity-intro"><a class="back" ${link(locale,'home')}>← Worlds Hub</a><p class="eyebrow">${tr(locale,'identity.account')}</p><h1>${tr(locale,'identity.heading1')}<br>${tr(locale,'identity.heading2')} <em>${tr(locale,'identity.headingAccent')}</em></h1><p>${intro}</p><div class="identity-worlds" ${ta(locale,'aria-label','identity.worldsLabel')}><span>♫ ${tr(locale,'identity.music')}</span><span>Aa ${tr(locale,'identity.languages')}</span><span>&lt;/&gt; IT</span><span>▶ ${tr(locale,'identity.creative')}</span></div>${client?`<ol class="identity-steps" ${ta(locale,'aria-label','identity.stepsLabel')}><li ${consent?'':'aria-current="step"'}><span>1</span>${tr(locale,'identity.stepSignIn')}</li><li ${consent?'aria-current="step"':''}><span>2</span>${tr(locale,'identity.stepConsent')}</li></ol>`:''}</aside><div class="identity-card">${consent?consentBody:signedIn+anonymous+update+changePassword+deletionForm}<p class="identity-message" role="status" aria-live="polite" data-identity-message></p><p class="identity-card-footnote">${(client?.name==='Slop Urself'||client?.name==='Slop Urself Pilot')?tr(locale,'identity.hfNote')+' ':''}<a ${link(locale,'privacy')} class="details-link">${tr(locale,'identity.privacy')}</a></p></div></div>`};
}
