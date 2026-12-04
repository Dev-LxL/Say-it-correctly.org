(()=>{'use strict';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const backToTop=document.createElement('button');
  backToTop.type='button';
  backToTop.className='fe-back-top';
  backToTop.hidden=true;
  backToTop.innerHTML='<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  document.body.append(backToTop);
  const topLabels={es:'Volver arriba',en:'Back to top',fr:'Retour en haut',pt:'Voltar ao topo','zh-CN':'返回顶部'};
  const updateTopLabel=()=>{
    backToTop.setAttribute('aria-label',topLabels[document.documentElement.lang]||topLabels.es);
  };
  updateTopLabel();
  document.addEventListener('lxl-language-change',updateTopLabel);
  let topFrame=0;
  function positionTop(){
    topFrame=0;
    if(scrollY<Math.min(340,innerHeight*.43)||
       document.documentElement.matches('[data-sic-entry],.modal-open')||
       document.querySelector('[aria-modal="true"].open,.overlay.open,dialog[open]')){
      backToTop.hidden=true;
      return;
    }
    backToTop.hidden=false;
    const controls=[...document.querySelectorAll('a[href],button,input,select,textarea,summary,[role="button"],[contenteditable],audio[controls],video[controls],iframe,.site-footer-bottom small')]
      .filter(n=>n!==backToTop&&!n.closest('[inert],[hidden],.fe-locale')&&getComputedStyle(n).visibility==='visible')
      .map(n=>n.getBoundingClientRect())
      .filter(r=>r.width&&r.height&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth);
    const dock=document.querySelector('.layout .vocab');
    const dockOffset=dock&&getComputedStyle(dock).position==='fixed'
      ?Math.max(0,innerHeight-dock.getBoundingClientRect().top+8):0;
    backToTop.style.setProperty('--fe-top-side','0px');
    backToTop.style.setProperty('--fe-top-offset','0px');
    const b=backToTop.getBoundingClientRect();
    for(const inset of [0,22,48,74])for(const step of [0,48,96,144,192]){
      const offset=dockOffset+step;
      const top=b.top-offset,bottom=b.bottom-offset,left=b.left-inset,right=b.right-inset;
      if(top<8||controls.some(r=>r.left<right+4&&r.right>left-4&&r.top<bottom+4&&r.bottom>top-4))continue;
      backToTop.style.setProperty('--fe-top-side',inset+'px');
      backToTop.style.setProperty('--fe-top-offset',offset+'px');
      return;
    }
    backToTop.hidden=true;
  }
  const scheduleTop=()=>{if(!topFrame)topFrame=requestAnimationFrame(positionTop)};
  window.addEventListener('scroll',scheduleTop,{passive:true});
  window.addEventListener('resize',scheduleTop);
  document.addEventListener('lxl-language-change',scheduleTop);
  const overlay=document.getElementById('overlay');
  const stateObserver=new MutationObserver(scheduleTop);
  stateObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class','data-sic-entry']});
  if(overlay)stateObserver.observe(overlay,{attributes:true,attributeFilter:['class','hidden']});
  backToTop.addEventListener('click',()=>{
    const target=document.querySelector('.header .brand')||document.querySelector('main h1');
    if(target){
      if(!target.matches('a[href],button,[tabindex]'))target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
    window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
  });
  scheduleTop();

  const nativeTransition=document.querySelector('meta[name="sic-historical-route"]')?document.getElementById('lang'):null;
  const legalNavigation=document.body.hasAttribute('data-fe-legal-navigation');
  const localeCodes=['en','zh-CN','fr','pt','es'];
  const savedLocale=()=>{try{return localStorage.getItem('lxl_sayit_language')}catch{return null}};
  const saveLocale=code=>{try{localStorage.setItem('lxl_sayit_language',code)}catch{}};
  const navLocale=()=>{const q=new URL(location.href).searchParams.get('lang');return localeCodes.includes(q)?q:localeCodes.includes(savedLocale())?savedLocale():'es'};
  function setLegalNavigation(code){
    const url=new URL(location.href);url.searchParams.set('lang',code);history.replaceState(null,'',url);saveLocale(code);
    for(const a of document.querySelectorAll('a[href]')){
      const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))continue;
      const u=new URL(raw,location.href);if(u.origin!==location.origin||!u.pathname.endsWith('.html'))continue;
      u.searchParams.set('lang',code);a.href=u.href;
    }
    document.dispatchEvent(new CustomEvent('lxl-language-change',{detail:{language:code}}));
  }
  const locale= nativeTransition ? {
    get lang(){return nativeTransition.value},
    setLang(code){nativeTransition.value=code;nativeTransition.dispatchEvent(new Event('change',{bubbles:true}));saveLocale(code);document.dispatchEvent(new CustomEvent('lxl-language-change',{detail:{language:code}}))}
  } : legalNavigation ? {get lang(){return navLocale()},setLang:setLegalNavigation} : window.LXL;
  if(locale&&typeof locale.setLang==='function'&&(nativeTransition||legalNavigation||document.querySelector('#home-language,#body-language'))){
    const choices=[
      ['en','EN','English','Website language'],['zh-CN','中文','简体中文','网站语言'],
      ['fr','FR','Français','Langue du site'],['pt','PT','Português','Idioma do site'],
      ['es','ES','Español','Idioma del sitio']
    ];
    const host=document.createElement('div');
    host.className='fe-locale';
    host.hidden=true;
    host.innerHTML='<button class="fe-locale-toggle" type="button" aria-controls="fe-locale-options"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span aria-hidden="true"></span></button><div id="fe-locale-options" class="fe-locale-options" role="group" hidden></div>';
    const [toggle,options]=host.children;
    function openLocale(open,focus=false){
      options.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      if(focus)toggle.focus({preventScroll:true});
    }
    const buttons=choices.map(([code,,name])=>{
      const button=document.createElement('button');
      button.type='button';
      button.lang=code;
      button.textContent=name;
      button.onclick=()=>{openLocale(false,true);locale.setLang(code)};
      options.append(button);
      return button;
    });
    document.body.append(host);
    document.body.classList.add('fe-language-ready');
    if(nativeTransition)nativeTransition.closest('label')?.classList.add('fe-native-transition');
    if(legalNavigation){
      const note=document.createElement('p');note.className='fe-locale-note';note.lang='es';
      note.textContent='Idioma de navegación. Este documento legal permanece en español.';options.prepend(note);
      toggle.setAttribute('aria-describedby','fe-legal-language-note');note.id='fe-legal-language-note';
      setLegalNavigation(navLocale());
    }
    function syncLocale(){
      const active=Math.max(0,choices.findIndex(([code])=>code===locale.lang));
      const [,short,name,label]=choices[active];
      toggle.lastElementChild.textContent=short;
      toggle.setAttribute('aria-label',label+' · '+name);
      options.setAttribute('aria-label',label);
      buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===active)));
    }
    function positionLocale(){
      host.hidden=document.documentElement.matches('[data-sic-entry],.modal-open')||
        !!document.querySelector('.language-welcome,[aria-modal="true"].open,.overlay.open,dialog[open]');
      if(host.hidden){openLocale(false);return}
      const controls=[...document.querySelectorAll('a[href],button,input,select,textarea,summary,[role="button"],iframe,audio[controls],video[controls],.site-footer-bottom small,.site-footer h2')]
        .filter(n=>!host.contains(n)&&!n.matches('.fe-back-top')&&!n.closest('[inert],[hidden]')&&getComputedStyle(n).visibility==='visible')
        .map(n=>n.getBoundingClientRect()).filter(r=>r.width&&r.height);
      host.style.setProperty('--fe-locale-side','0px');
      host.style.setProperty('--fe-locale-rise','0px');
      host.style.setProperty('--fe-locale-offset','0px');
      const r=toggle.getBoundingClientRect();
      const dock=document.querySelector('.layout .vocab');
      const limit=dock&&getComputedStyle(dock).position==='fixed'
        ?Math.min(innerHeight,dock.getBoundingClientRect().top)
        :innerHeight;
      const offsets=[0];
      for(let i=4;i<=innerHeight/2;i+=4)offsets.push(-i,i);
      for(const offset of offsets){
        const top=r.top+offset,bottom=r.bottom+offset;
        if(top<8||bottom>limit-8)continue;
        if(controls.some(c=>c.left<r.right+2&&
          c.right>r.left-2&&c.top<bottom+2&&
          c.bottom>top-2))continue;
        host.style.setProperty(
          '--fe-locale-offset',offset+'px'
        );
        return;
      }
      host.hidden=true;
      openLocale(false);
    }
    let frame=0;
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;positionLocale()})};
    toggle.onclick=()=>openLocale(options.hidden);
    host.addEventListener('focusout',event=>{if(!host.contains(event.relatedTarget))openLocale(false)});
    document.addEventListener('pointerdown',event=>{if(!host.contains(event.target))openLocale(false)});
    host.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!options.hidden){event.preventDefault();event.stopPropagation();openLocale(false,true)}
    });
    document.addEventListener('lxl-language-change',()=>{syncLocale();schedule()});
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    const observer=new MutationObserver(schedule);
    const state={attributes:true,attributeFilter:['class','data-sic-entry','hidden']};
    observer.observe(document.documentElement,state);
    if(overlay)observer.observe(overlay,state);
    syncLocale();openLocale(false);schedule();
  }


  const labels={
    es:['Pausar cinta','Reanudar cinta'],en:['Pause ticker','Resume ticker'],
    fr:['Mettre le bandeau en pause','Relancer le bandeau'],pt:['Pausar faixa','Retomar faixa'],
    'zh-CN':['暂停滚动横幅','继续滚动横幅']
  };
  const ribbon=document.querySelector('.fe-ribbon');
  if(ribbon&&'IntersectionObserver' in window){
    const toggle=ribbon.querySelector('.fe-ribbon-toggle');
    const lane=ribbon.querySelector('.fe-ribbon-lane');
    const twin=lane.nextElementSibling;
    const phrase=lane.firstElementChild;
    let paused=false,inView=false;
    const sync=()=>{
      const lang=document.documentElement.lang;
      const copy=labels[lang]||labels.es;
      toggle.hidden=motion.matches;
      toggle.setAttribute('aria-label',copy[Number(paused)]);
      toggle.textContent=paused?'▶':'⏸';
      const pageReady=!ribbon.classList.contains('fe-ribbon-body')||
        (!document.documentElement.hasAttribute('data-sic-entry')&&!document.documentElement.classList.contains('modal-open'));
      const running=!motion.matches&&!paused&&inView&&pageReady&&document.visibilityState==='visible'&&document.hasFocus();
      ribbon.classList.toggle('fe-ribbon-ready',!motion.matches);
      ribbon.classList.toggle('fe-ribbon-running',running);
    };
    const fill=()=>{
      sync();
      if(motion.matches)return;
      lane.replaceChildren(phrase);
      const unit=phrase.getBoundingClientRect().width;
      // Both lanes must have identical lengths and each cover the entire visible window.
      const count=Math.max(2,Math.ceil(ribbon.clientWidth/Math.max(1,unit))+1);
      for(let i=1;i<count;i++)lane.append(phrase.cloneNode(true));
      twin.replaceChildren(...[...lane.children].map(item=>item.cloneNode(true)));
    };
    const toggleMotion=()=>{paused=!paused;sync()};
    toggle.addEventListener('click',event=>{event.stopPropagation();toggleMotion()});
    ribbon.querySelector('.fe-ribbon-window').addEventListener('click',toggleMotion);
    document.addEventListener('lxl-language-change',sync);
    document.addEventListener('visibilitychange',sync);
    window.addEventListener('focus',sync);
    window.addEventListener('blur',sync);
    motion.addEventListener('change',fill);
    window.addEventListener('resize',fill);
    document.fonts?.ready.then(fill);
    if(ribbon.classList.contains('fe-ribbon-body'))
      new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class','data-sic-entry']});
    new IntersectionObserver(([entry])=>{inView=entry.isIntersecting&&entry.intersectionRatio>0;sync()}).observe(ribbon);
    fill();
  }

  if(!('IntersectionObserver' in window)||motion.matches||document.querySelector('#sic-entry-status'))return;
  const eligible='main h2,main h3,main img:not([fetchpriority="high"]),main .card,main .resource-card,main .panel,main .about-section,main .game-card,main .house-card';
  let observer;
  const clear=node=>node.classList.remove('fe-reveal-pending');
  try{
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){clear(entry.target);observer.unobserve(entry.target)}
    });
    const setup=()=>{
      for(const node of document.querySelectorAll(eligible)){
        if(node.closest('form,[role="dialog"],.fe-ribbon')||node.querySelector('form,input,select,textarea,button,audio,video'))continue;
        if(node.getBoundingClientRect().top<=innerHeight)continue;
        node.classList.add('fe-reveal','fe-reveal-pending');
        observer.observe(node);
      }
    };
    setup();
    document.addEventListener('lxl-language-change',()=>requestAnimationFrame(setup));
    motion.addEventListener('change',event=>{if(event.matches){observer.disconnect();document.querySelectorAll('.fe-reveal-pending').forEach(clear)}});
    window.addEventListener('beforeprint',()=>document.querySelectorAll('.fe-reveal-pending').forEach(clear));
  }catch{
    observer?.disconnect();
    document.querySelectorAll('.fe-reveal-pending').forEach(clear);
  }
})();

/* FE-18.09: localized educational presentation only */
(()=>{
const hero=document.querySelector("[data-fe-edu]");if(!hero)return;
const data={"learn": {"es": ["Construye tus bases", "de inglés", "Construye tus bases de fonética y gramática.", "Aprende"], "en": ["Build your", "English foundations", "Build your foundations in phonetics and grammar.", "Learn"], "fr": ["Construisez vos bases", "en anglais", "Développez vos bases en phonétique et en grammaire.", "Apprendre"], "pt": ["Construa suas bases", "de inglês", "Construa suas bases de fonética e gramática.", "Aprender"], "zh-CN": ["打好", "英语基础", "建立语音和语法基础。", "学习"]}, "practice": {"es": ["Aprende inglés", "practicando", "Escucha, pronuncia y resuelve ejercicios breves.", "Practica"], "en": ["Learn English", "through practice", "Listen, pronounce words and solve short exercises.", "Practice"], "fr": ["Apprenez l’anglais", "en pratiquant", "Écoutez, prononcez et faites de courts exercices.", "Pratiquer"], "pt": ["Aprenda inglês", "praticando", "Escute, pronuncie e resolva exercícios breves.", "Praticar"], "zh-CN": ["通过练习", "学习英语", "聆听、练习发音并完成简短练习。", "练习"]}, "vocabulary": {"es": ["Amplía tu", "vocabulario", "Explora palabras útiles para la vida cotidiana.", "Vocabulario"], "en": ["Expand your", "vocabulary", "Explore useful words for everyday life.", "Vocabulary"], "fr": ["Enrichissez votre", "vocabulaire", "Découvrez des mots utiles au quotidien.", "Vocabulaire"], "pt": ["Amplie seu", "vocabulário", "Explore palavras úteis para o dia a dia.", "Vocabulário"], "zh-CN": ["丰富你的", "英语词汇", "探索日常生活中的实用词汇。", "词汇"]}, "videos": {"es": ["Aprende inglés", "con videos", "Descubre recursos audiovisuales en nuestro canal oficial.", "Videos"], "en": ["Learn English", "with videos", "Discover audiovisual resources on our official channel.", "Videos"], "fr": ["Apprenez l’anglais", "avec des vidéos", "Découvrez des ressources audiovisuelles sur notre chaîne officielle.", "Vidéos"], "pt": ["Aprenda inglês", "com vídeos", "Descubra recursos audiovisuais em nosso canal oficial.", "Vídeos"], "zh-CN": ["通过视频", "学习英语", "在我们的官方频道探索视听资源。", "视频"]}, "level-test": {"es": ["Pon a prueba tus", "conocimientos", "Prueba una evaluación gratuita y orientativa.", "Test gratuito"], "en": ["Test your", "knowledge", "Try a free introductory assessment.", "Free test"], "fr": ["Testez vos", "connaissances", "Essayez une évaluation gratuite à titre indicatif.", "Test gratuit"], "pt": ["Teste seus", "conhecimentos", "Experimente uma avaliação gratuita e orientativa.", "Teste gratuito"], "zh-CN": ["检验你的", "英语知识", "体验免费的参考性测评。", "免费测试"]}};
const render=()=>{const t=data[hero.dataset.feEdu][document.documentElement.lang]||data[hero.dataset.feEdu].es;const h=hero.querySelector("h1");const accent=document.createElement("span");accent.textContent=t[1];h.replaceChildren(document.createTextNode(t[0]+" "),accent);hero.querySelector(".fe-edu-copy").textContent=t[2];hero.querySelector(".fe-edu-label").textContent=t[3];};
render();document.addEventListener("lxl-language-change",()=>requestAnimationFrame(render));window.addEventListener("load",render,{once:true});
})();
