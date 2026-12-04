// Public entry point. Answer data and evaluation remain on sic-commerce.
(async()=>{'use strict';const C=window.SICCommerce,root=document.documentElement;
 // Health: 3 x 15 s requests + 250/500 ms retry delays = 45.75 s.
 // Initialization: script load, local catalog and up to 15 s paid-session restore.
 const HEALTH_BUDGET_MS=50000, INIT_BUDGET_MS=20000;
 const status=document.getElementById('sic-entry-status');
 let timer, generation=0, phase='health';
 const cancel=()=>{generation++;clearTimeout(timer);};
 const arm=ms=>{cancel();const id=generation;timer=setTimeout(()=>{if(id===generation)entry.fail(C?.text?.('practiceUnavailable'));},ms);};
 const entry=window.SICEntry={failed:false,
  present(){if(!this.failed&&phase==='init'){cancel();phase='pending';root.dataset.sicEntry='pending';}},
  release(){if(!this.failed&&(phase==='init'||phase==='pending')){cancel();phase='released';root.removeAttribute('data-sic-entry');status?.remove();}},
  fail(message){if(this.failed)return;this.failed=true;phase='failed';cancel();root.dataset.sicEntry='error';root.classList.remove('modal-open');document.getElementById('overlay')?.classList.remove('open');document.querySelector('.language-welcome')?.remove();if(status?.isConnected===false)document.body.prepend(status);status?.setAttribute('role','alert');const label=document.getElementById('sic-entry-message');if(label)label.textContent=message||'No se pudo cargar la practica. Vuelve a intentarlo. / Practice could not load. Please retry.';const retry=document.getElementById('sic-entry-retry');if(retry){retry.hidden=false;retry.focus();}}
 };
 arm(HEALTH_BUDGET_MS);
 try{
  if(window.SIC_CONFIG?.privacyApproved!==true||!C||await C.practiceReady!==true){entry.fail(C?.text?.('failed'));return;}
  if(entry.failed)return;
  phase='init';arm(INIT_BUDGET_MS);
  const script=document.createElement('script');script.src='js/app-secure.js';script.onerror=()=>entry.fail(C?.text?.('failed'));document.head.append(script);
 }catch{entry.fail(C?.text?.('failed'));}
})();
