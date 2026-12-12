(()=>{'use strict';
 const config=window.SIC_CONFIG||{};
 const ADMIN_EMAIL='say.it.correctly.github@gmail.com',ADMIN_ID='ea79aaaa-5bb7-4477-bda7-1676db533693',PANEL_RETURN='https://dev-lxl.github.io/Say-it-correctly.org/Tokens-Admin/';
 const callback=(()=>{const fragment=new URLSearchParams(location.hash.slice(1)),query=new URLSearchParams(location.search);const attempt=fragment.has('access_token')||fragment.has('error')||fragment.has('error_code')||query.has('code')||query.has('error');const accessToken=fragment.get('access_token')||'';if(location.hash||location.search)history.replaceState(null,'',location.pathname);return {attempt,accessToken,type:fragment.get('type'),error:fragment.has('error')||query.has('error')||fragment.has('error_code')};})();
 const errors={admin_write_disabled:'Operaciones administrativas bloqueadas.',admin_read_disabled:'Acceso administrativo pendiente de habilitación.',identity_failed:'No se pudo verificar el acceso. Revisa tus datos o solicita recuperar la contraseña.',commerce_disabled:'Comercio desactivado.',privacy_not_ready:'Privacidad pendiente de aprobación.',identity_required:'Verifica tu identidad administrativa.',forbidden:'No tienes autorización administrativa.',student_identity_required:'El estudiante debe verificar primero su correo.',student_identity_mismatch:'La identidad verificada no coincide con el correo.',payment_already_consumed:'El pago ya tiene un token o permiso.',payment_reference_used:'La referencia del pago ya fue registrada.',capacity_exhausted:'Se alcanzó el límite de activaciones.',price_below_minimum:'El precio es inferior al mínimo comercial. Actualiza el panel y revisa el importe.',price_policy_unavailable:'Configuración de precio no disponible. No se guardó el cambio.',invalid_global_price:'Ingresa un precio USD positivo con hasta dos decimales.',payment_not_confirmed:'El importe no coincide con el precio de la solicitud.'};
 const client=window.SICCommerce={bearer:null,enabled:false,error:e=>errors[e?.code]||'Servicio temporalmente no disponible. Inténtalo de nuevo.'};
 const validURL=value=>{try{const u=new URL(value);return !u.username&&!u.password&&!u.search&&!u.hash&&(u.protocol==='https:'||(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))}catch{return false}};
 const readRoutes=new Set(['/admin/requests','/admin/price','/admin/capacity','/admin/inventory']);
 const writeRoutes=new Set(['/admin/price','/admin/confirm-payment','/admin/issue','/admin/revoke-token','/admin/revoke']);
 const readSafe=!!(validURL(config.apiBase)&&validURL(config.supabaseUrl)&&validURL(config.privacyUrl)&&config.publishableKey);
 function requireAdminRead(){const code=config.privacyApproved!==true?'privacy_not_ready':config.adminReadEnabled!==true?'admin_read_disabled':!readSafe||!client.adminReadReady?'practice_not_ready':null;if(code)throw Object.assign(Error(code),{code});}
 function requireOperations(){requireAdminRead();if(config.adminWriteEnabled!==true||!client.enabled)throw Object.assign(Error('admin_write_disabled'),{code:'admin_write_disabled'});}
 client.api=async(path,body,{key}={})=>{if(body===undefined&&readRoutes.has(path))requireAdminRead();else if(body!==undefined&&body!==null&&typeof body==='object'&&!Array.isArray(body)&&writeRoutes.has(path))requireOperations();else throw Object.assign(Error('forbidden'),{code:'forbidden'});if(!client.bearer)throw Object.assign(Error('identity_required'),{code:'identity_required'});const bearer=client.bearer;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const response=await fetch(config.apiBase+path,{method:body?'POST':'GET',headers:{...(body?{'content-type':'application/json'}:{}),authorization:'Bearer '+bearer,...(key?{'idempotency-key':key}:{})},body:body?JSON.stringify(body):undefined,credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});const result=await response.json();if(client.bearer!==bearer)throw Object.assign(Error('identity_failed'),{code:'identity_failed'});if(!response.ok)throw Object.assign(Error(result.error||'unavailable'),{code:result.error});return result;}finally{clearTimeout(timer)}};
 client.healthState=validURL(config.apiBase)?'checking':'configuration';
 client.statusText=()=>[({checking:'Comprobando conectividad del servicio.',ready:'Servicio accesible; /health informa ready.',unavailable:'Servicio no disponible o no verificable.',configuration:'URL del servicio no configurada correctamente.'})[client.healthState],config.adminWriteEnabled!==true?'Operaciones administrativas bloqueadas.':'',config.privacyApproved!==true?'Privacidad pendiente de aprobación.':'','La conectividad no acredita autenticación ni permisos administrativos.'].filter(Boolean).join(' ');
 client.health=validURL(config.apiBase)?(async()=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);try{const response=await fetch(config.apiBase+'/health',{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});const health=await response.json();client.healthState=response.ok&&health?.ready===true?'ready':'unavailable';}catch{client.healthState='unavailable';}finally{clearTimeout(timer)}return client.healthState==='ready';})():Promise.resolve(false);
 client.ready=client.health.then(healthy=>{client.adminReadReady=readSafe&&healthy&&config.adminReadEnabled===true&&config.privacyApproved===true;client.enabled=client.adminReadReady&&config.adminWriteEnabled===true;return client.adminReadReady;});
 const widgetScript='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
 let turnstileLoading=null;
 const captchaAttempts=new WeakMap();
 function loadTurnstile(){
  if(window.turnstile?.ready&&window.turnstile?.render)return Promise.resolve(window.turnstile);
  if(turnstileLoading)return turnstileLoading;
  const loading=new Promise((resolve,reject)=>{
   const script=document.createElement('script');let done=false;
   const finish=error=>{if(done)return;done=true;clearTimeout(timer);script.onload=null;script.onerror=null;if(error){script.remove();reject(error)}else resolve(window.turnstile)};
   const timer=setTimeout(()=>finish(Error('captcha_load_timeout')),15000);
   script.src=widgetScript;script.async=true;script.defer=true;
   script.onload=()=>finish(window.turnstile?.ready&&window.turnstile?.render?null:Error('captcha_unavailable'));
   script.onerror=()=>finish(Error('captcha_load_failed'));document.head.append(script);
  });
  turnstileLoading=loading.catch(error=>{turnstileLoading=null;throw error});return turnstileLoading;
 }
 function removeWidget(container,sdk,id=container.dataset.sicWidget){if(id!==undefined){try{sdk?.remove(id)}catch{}}delete container.dataset.sicWidget;}
 client.captcha=async container=>{
  await client.ready;requireAdminRead();
  if(typeof config.turnstileSiteKey!=='string'||!config.turnstileSiteKey.trim())throw Error('captcha_configuration_required');
  if(!container?.isConnected)throw Error('captcha_cancelled');
  captchaAttempts.get(container)?.cancel();
  return new Promise((resolve,reject)=>{
   let done=false,failed=false,sdk,id;
   const finish=(error,token)=>{if(done)return;done=true;failed=!!error;clearTimeout(timer);if(captchaAttempts.get(container)===attempt)captchaAttempts.delete(container);if(error){removeWidget(container,sdk,id);reject(error)}else resolve(token)};
   const attempt={cancel:()=>finish(Error('captcha_cancelled'))};captchaAttempts.set(container,attempt);
   const timer=setTimeout(()=>finish(Error('captcha_timeout')),120000);
   loadTurnstile().then(api=>{if(done)return;sdk=api;
    if(!container.isConnected)return finish(Error('captcha_cancelled'));
    // The load event guarantees the explicit-render API is available. Do not
    // call turnstile.ready() for an async/defer script: the SDK rejects it.
    try{removeWidget(container,sdk);container.replaceChildren();
     id=sdk.render(container,{sitekey:config.turnstileSiteKey.trim(),size:container.getBoundingClientRect().width<300?'compact':'flexible',
      callback:token=>{if(!container.isConnected)return finish(Error('captcha_cancelled'));if(typeof token!=='string'||!token.trim()||token.length>2048)return finish(Error('captcha_invalid_response'));finish(null,token)},
      'error-callback':code=>finish(Object.assign(Error('captcha_failed'),{code:'captcha_failed',providerCode:/^\d{6}$/.test(String(code))?String(code):null,stage:'provider'})),'expired-callback':()=>finish(Error('captcha_expired')),'timeout-callback':()=>finish(Error('captcha_timeout'))});
     if(done&&failed)removeWidget(container,sdk,id);else container.dataset.sicWidget=String(id);
    }catch(error){finish(Object.assign(Error('captcha_failed'),{code:'captcha_failed',stage:'render',providerCause:/sitekey/i.test(error.message)?'sitekey':/size/i.test(error.message)?'widget_size':/container/i.test(error.message)?'widget_container':'widget_render'}))}
   }).catch(()=>finish(Error('captcha_unavailable')));
  });
 };
 async function auth(path,body,bearer,method='POST'){
  await client.ready;requireAdminRead();const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{const r=await fetch(config.supabaseUrl+'/auth/v1/'+path,{method,headers:{apikey:config.publishableKey,'content-type':'application/json',...(bearer?{authorization:'Bearer '+bearer}:{})},body:body===undefined?undefined:JSON.stringify(body),credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});if(!r.ok)throw Error('identity_failed');return r.status===204||path.startsWith('logout')||path.startsWith('recover?')?null:r.json();}finally{clearTimeout(timer)}
 }
 const identity=(email,captcha)=>{if(String(email).trim().toLowerCase()!==ADMIN_EMAIL)throw Error('identity_failed');if(config.authReturnUrl!==PANEL_RETURN||typeof captcha!=='string'||!captcha.trim())throw Error('identity_failed');};
 let recoveryBearer=null,epoch=0;
 async function validate(bearer){if(typeof bearer!=='string'||!bearer)throw Error('identity_failed');const user=await auth('user',undefined,bearer,'GET');if(user.id!==ADMIN_ID||String(user.email||'').toLowerCase()!==ADMIN_EMAIL||!user.email_confirmed_at||user.is_anonymous)throw Object.assign(Error('forbidden'),{code:'forbidden'});}
 async function admit(bearer,stamp){await validate(bearer);if(stamp!==epoch)throw Error('identity_failed');client.bearer=bearer;try{const requests=await client.api('/admin/requests');if(stamp!==epoch||!Array.isArray(requests))throw Error('identity_failed');return true;}catch(e){client.bearer=null;throw e;}}
 client.signInPassword=async(email,password,captcha)=>{identity(email,captcha);const stamp=++epoch;client.bearer=null;recoveryBearer=null;const session=await auth('token?grant_type=password',{email:ADMIN_EMAIL,password,gotrue_meta_security:{captcha_token:captcha}});return admit(session.access_token,stamp);};
 client.requestRecovery=async(email,captcha)=>{identity(email,captcha);await auth('recover?redirect_to='+encodeURIComponent(PANEL_RETURN),{email:ADMIN_EMAIL,gotrue_meta_security:{captcha_token:captcha}});};
 client.completeRecovery=async()=>{if(!callback.attempt)return false;callback.attempt=false;const bearer=callback.accessToken;callback.accessToken='';if(callback.error||callback.type!=='recovery'||config.authReturnUrl!==PANEL_RETURN)throw Error('identity_failed');await validate(bearer);recoveryBearer=bearer;return true;};
 client.updatePassword=async password=>{if(!recoveryBearer||typeof password!=='string'||password.length<12||password.length>128)throw Error('identity_failed');const bearer=recoveryBearer;await auth('user',{password},bearer,'PUT');recoveryBearer=null;try{await auth('logout?scope=local',undefined,bearer);}catch{return false;}return true;};
 client.signOut=async()=>{const bearer=client.bearer||recoveryBearer;++epoch;client.bearer=null;recoveryBearer=null;if(!bearer)return true;try{await auth('logout?scope=local',undefined,bearer);return true;}catch{return false;}};
})();
