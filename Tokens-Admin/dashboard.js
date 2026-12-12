(()=>{'use strict';
const $=id=>document.getElementById(id), panel=$('panel'), C=window.SICCommerce, cfg=window.SIC_CONFIG;
if(!C||cfg.adminReadEnabled!==true||cfg.adminWriteEnabled!==false||cfg.privacyApproved!==true)return;
const names={home:'Resumen',requests:'Solicitudes',reviews:'Pagos adicionales',tokens:'Tokens',grants:'Accesos',price:'Precio'};
const paths={home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',requests:'M8 4H5v17h14V4h-3 M8 2h8v5H8z M8 11h8 M8 15h8',reviews:'M3 6h18v14H3z M3 10h18 M15 15h3',tokens:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4z M12 8v2 M12 14v2',grants:'M12 2l8 4v6c0 5-8 10-8 10S4 17 4 12V6z M8 12l3 3 5-6',price:'M12 2v20 M17 6H9a4 4 0 0 0 0 8h6a3 3 0 0 1 0 6H6',refresh:'M20 11a8 8 0 1 0-2 7 M20 4v7h-7',logout:'M10 3H4v18h6 M14 8l5 4-5 4 M9 12h10',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'};
function mountMorph(morph, stages) {
    const geometry = morph.querySelector('.geometry');
    const curve = morph.querySelector('.curve');
    const indicator = morph.querySelector('.indicator');
    const buttons = Array.from(morph.querySelectorAll('.morph-stage'));
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let selected = 0, animation = 0, cursor = 340 / (2 * stages.length), hasGeometry = false;
    const liquid = { center: cursor, bubbleX: cursor, fusion: 0, stretch: 0, skew: 0, lift: stages.map((_, i) => i === 0 ? 1 : 0) };
    const clamp = (value) => Math.max(0, Math.min(1, value));
    const smooth = (value) => {
        const p = clamp(value);
        return p * p * (3 - 2 * p);
    };
    const mix = (a, b, p) => a + (b - a) * p;
    function draw(x) {
        const vertical = matchMedia('(min-width:721px)').matches;
        const width = vertical ? morph.clientHeight : morph.clientWidth;
        if (width <= 0)
            return;
        const step = width / stages.length;
        const scale = width / 340;
        const center = x * scale;
        const radius = Math.min(21, step * 0.32);
        const half = Math.min(57, step * 0.87);
        const top = 36;
        const baseY = 44;
        const restingY = 63;
        const fusion = clamp(liquid.fusion);
        const leftHalf = half * (1 + liquid.stretch + liquid.skew);
        const rightHalf = half * (1 + liquid.stretch - liquid.skew);
        const normalDepth = baseY + radius + 9;
        // La onda se aplana durante la fusion
        // y recupera su profundidad al separarse.
        const depth = mix(normalDepth, top, fusion);
        geometry.setAttribute('viewBox', '0 0 ' + width + ' 100');
        curve.setAttribute('d', [
            'M-100 ' + top,
            'H' + (center - leftHalf),
            'C' + (center - leftHalf * 0.40) + ' ' + top +
                ' ' + (center - leftHalf * 0.60) + ' ' + depth +
                ' ' + center + ' ' + depth,
            'C' + (center + rightHalf * 0.60) + ' ' + depth +
                ' ' + (center + rightHalf * 0.40) + ' ' + top +
                ' ' + (center + rightHalf) + ' ' + top,
            'H' + (width + 100),
            'V100 H-100 Z'
        ].join(' '));
        const bubbleRadius = radius * (1 - fusion * 0.25);
        // Limite inferior fijo: el circulo nunca lo atraviesa.
        const bubbleY = Math.min(mix(baseY, restingY, fusion), 100 - bubbleRadius);
        indicator.setAttribute('cx', String(liquid.bubbleX * scale));
        indicator.setAttribute('cy', String(bubbleY));
        indicator.setAttribute('r', String(bubbleRadius));
        indicator.setAttribute('opacity', String(1 - smooth((fusion - 0.72) / 0.28)));
        const activeIcon = morph.querySelector('.active-icon');
        const bx = liquid.bubbleX * scale;

        const iconSize = Math.min(25, bubbleRadius * 1.35);
        activeIcon.setAttribute('href', stages[selected].src);
        activeIcon.setAttribute('width', String(iconSize));
        activeIcon.setAttribute('height', String(iconSize));
        activeIcon.setAttribute('x', String(bx - iconSize / 2));
        activeIcon.setAttribute('y', String(bubbleY - iconSize / 2));
        activeIcon.setAttribute('opacity', indicator.getAttribute('opacity') ?? '1');
        activeIcon.setAttribute('transform', vertical ? `rotate(-90 ${bx} ${bubbleY})` : '');
        buttons.forEach((button, index) => {
            const image = button.firstElementChild;
            image.style.transform = '';
            image.style.opacity = index === selected ? '0' : '1';
            button.classList.toggle('is-selected', index === selected);
        });
    }
    function settleLiquid(index) {
        cursor = (index + 0.5) * 340 / stages.length;
        liquid.center = cursor;
        liquid.bubbleX = cursor;
        liquid.fusion = 0;
        liquid.stretch = 0;
        liquid.skew = 0;
        liquid.lift = stages.map((_, i) => i === index ? 1 : 0);
        draw(cursor);
    }
    function animateTo(index) {
        cancelAnimationFrame(animation);
        animation = 0;
        const destination = (index + 0.5) * 340 / stages.length;
        if (!hasGeometry || reducedMotion.matches) {
            hasGeometry = true;
            settleLiquid(index);
            return;
        }
        if (Math.abs(cursor - destination) < 0.1 &&
            liquid.fusion < 0.01) {
            settleLiquid(index);
            return;
        }
        const origin = cursor;
        const previous = {
            bubbleX: liquid.bubbleX,
            fusion: liquid.fusion,
            stretch: liquid.stretch,
            skew: liquid.skew,
            lift: [...liquid.lift]
        };
        const direction = Math.sign(destination - origin);
        const duration = 440;
        const started = performance.now();
        function frame(now) {
            const p = clamp((now - started) / duration);
            const down = smooth(p / 0.34);
            const travel = smooth((p - 0.08) / 0.84);
            const up = smooth((p - 0.46) / 0.54);
            const energy = Math.sin(Math.PI * p);
            cursor = mix(origin, destination, travel);
            liquid.center = cursor;
            liquid.stretch =
                previous.stretch * (1 - p) +
                    energy * 0.20;
            liquid.skew =
                previous.skew * (1 - p) +
                    direction * energy * 0.12;
            // Fusion continua, sin saltos entre fases.
            liquid.fusion = p <= 0.34
                ? mix(previous.fusion, 1, down)
                : 1 - up;
            const relocation = smooth((p - 0.22) / 0.30);
            liquid.bubbleX = mix(previous.bubbleX, destination, relocation);
            liquid.lift = previous.lift.map((value, i) => clamp(value * (1 - down) +
                (i === index ? up : 0)));
            draw(cursor);
            if (p >= 1 || reducedMotion.matches) {
                settleLiquid(index);
                animation = 0;
                return;
            }
            animation = requestAnimationFrame(frame);
        }
        animation = requestAnimationFrame(frame);
    }
    const resize = () => { const vertical=matchMedia('(min-width:721px)').matches; geometry.style.width=(vertical?morph.clientHeight:morph.clientWidth)+'px';geometry.style.height=(vertical?morph.clientWidth:morph.clientHeight)+'px'; draw(cursor); };
    const observer = new ResizeObserver(resize);
    observer.observe(morph);
    reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches){cancelAnimationFrame(animation);settleLiquid(selected);}});
    resize();
    return { select(index) { if (index < 0 || index >= stages.length)
            return; const old = selected; selected = index; if (old !== index || !hasGeometry)
            animateTo(index);
        else
            draw(cursor); }, destroy() { observer.disconnect(); cancelAnimationFrame(animation); } };
}
const icon=k=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',paths[k]);s.append(p);return s;};
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function btn(k,label,fn){const b=el('button','d-btn');b.type='button';b.append(icon(k),el('span','',label));b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;}
const dash=el('div','d-shell');dash.id='dash';dash.hidden=true;panel.append(dash);
const rail=el('nav','d-rail');rail.setAttribute('aria-label','Módulos');const work=el('section','d-work');dash.append(rail,work);
const top=el('div','d-top');const heading=el('h1','','Resumen');const actions=el('div','d-actions');actions.append(btn('refresh','Actualizar',()=>$('refresh').click()),btn('logout','Cerrar sesión',()=>$('logout').click()));const titleGroup=el('div','d-title');titleGroup.append(heading,el('span','d-readonly','Solo consulta'));top.append(titleGroup,actions);
const tool=el('div','d-tools');const search=el('input','d-search');search.type='search';search.placeholder='Buscar en registros';search.setAttribute('aria-label','Buscar en registros');const count=el('span','d-count');tool.append(search,count);
const body=el('div','d-body');const foot=el('div','d-pages');const prev=btn('back','Anterior',()=>step(-1)),next=btn('next','Siguiente',()=>step(1));const pageLabel=el('span','d-page-label');pageLabel.setAttribute('aria-live','polite');foot.append(prev,pageLabel,next);work.append(top,tool,body,foot);
let tab='home',page=0,detail=null,offset=0,history=[],filtered=[],per=1,detailEnd=0,active=false;
const tabs={},keys=Object.keys(names),ns='http://www.w3.org/2000/svg';
const geometry=document.createElementNS(ns,'svg');geometry.setAttribute('class','geometry');geometry.setAttribute('aria-hidden','true');geometry.setAttribute('preserveAspectRatio','none');
const defs=document.createElementNS(ns,'defs');const stages=keys.map(k=>{const sym=document.createElementNS(ns,'symbol');sym.id='sic-morph-'+k;sym.setAttribute('viewBox','0 0 24 24');const path=document.createElementNS(ns,'path');path.setAttribute('d',paths[k]);sym.append(path);defs.append(sym);return {src:'#'+sym.id};});
const curve=document.createElementNS(ns,'path');curve.setAttribute('class','curve');const bubble=document.createElementNS(ns,'circle');bubble.setAttribute('class','indicator');const activeIcon=document.createElementNS(ns,'use');activeIcon.setAttribute('class','active-icon');geometry.append(defs,curve,bubble,activeIcon);rail.append(geometry);
for(const k of keys){const b=btn(k,k==='reviews'?'Pagos':names[k],()=>select(k));b.classList.add('morph-stage');tabs[k]=b;rail.append(b);}
const motor=mountMorph(rail,stages);
rail.addEventListener('keydown',e=>{const i=keys.indexOf(tab);let j;if(['ArrowRight','ArrowDown'].includes(e.key))j=(i+1)%keys.length;else if(['ArrowLeft','ArrowUp'].includes(e.key))j=(i+keys.length-1)%keys.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=keys.length-1;else return;e.preventDefault();select(keys[j]);tabs[keys[j]].focus();});
function select(k){tab=k;page=0;detail=null;offset=0;history=[];search.value='';render();heading.focus();}heading.tabIndex=-1;
search.oninput=()=>{page=0;detail=null;render();};
function source(k){return [...$(k).querySelectorAll(':scope > article')].map(a=>({fields:a.sicFields||[{label:'Registro',value:a.textContent,prefix:''}],text:a.textContent}));}
function priceText(){const f=$('global-price');return f.hidden?'Precio no disponible.':`USD ${f.elements.priceUsd.value}\n${f.querySelector('p').textContent}\n${$('price-cop').textContent}\n${$('price-minimum').textContent}`;}
function metric(k,label,value){const b=btn(k,label,()=>select(k));b.className='d-metric';b.append(el('strong','',value));return b;}
function summary(){const c=$('capacity').textContent;const match=c.match(/(\d+) de (\d+)/);const g=el('div','d-metrics');g.append(metric('grants','Activaciones',match?`${match[1]} / ${match[2]}`:c),metric('tokens','Tokens',$('token-count').textContent),metric('reviews','Pagos adicionales',$('review-count').textContent),metric('price','Precio USD',$('global-price').hidden?'—':'$'+$('global-price').elements.priceUsd.value));body.append(g);const info=el('div','d-capacity');info.append(el('strong','','Capacidad comercial'));if(match&&+match[2]>0){const bar=el('progress');bar.max=+match[2];bar.value=+match[1];bar.setAttribute('aria-label','Capacidad utilizada');info.append(bar,el('span','',`${+match[2]-+match[1]} restantes · ${(+match[1]/+match[2]*100).toLocaleString('es-CO',{maximumFractionDigits:2})}% utilizado`));}else info.append(el('span','',c));body.append(info);const links=el('div','d-links');for(const k of ['requests','reviews','tokens','grants'])links.append(btn(k,names[k],()=>select(k)));body.append(links);}
let fieldIndex=0,nextPosition=null;
function step(delta){if(detail!==null){if(delta>0&&nextPosition){history.push([fieldIndex,offset]);[fieldIndex,offset]=nextPosition;}else if(delta<0&&history.length)[fieldIndex,offset]=history.pop();}else page+=delta;render();}
function detailView(){
 const fields=detail.fields;fieldIndex=Math.min(fieldIndex,fields.length-1);const d=el('div','d-detail');body.append(d);let i=fieldIndex,start=Math.min(offset,fields[i].value.length);nextPosition=null;
 const fits=()=>d.scrollHeight<=d.clientHeight+1&&d.scrollWidth<=d.clientWidth+1;
 for(;i<fields.length;i++,start=0){
  const field=fields[i],text=field.value,block=el('div','d-field'),label=el('div','d-field-title'),t=el('p','d-full');label.append(icon(tab),el('strong','',field.label));block.append(label,t);d.append(block);t.dataset.fieldIndex=String(i);t.dataset.offset=String(start);t.textContent=text.slice(start);
  if(fits())continue;
  if(d.childElementCount>1){block.remove();nextPosition=[i,start];break;}
  let lo=start,hi=text.length;while(lo<hi){const mid=Math.ceil((lo+hi)/2);t.textContent=text.slice(start,mid);if(fits())lo=mid;else hi=mid-1;}
  if(lo>start&&lo<text.length&&/[\uD800-\uDBFF]/.test(text[lo-1]))lo--;
  t.textContent=text.slice(start,lo);if(lo===start&&text.length>start){block.remove();d.append(el('p','d-empty','Espacio insuficiente. Amplía la ventana.'));break;}
  nextPosition=lo<text.length?[i,lo]:i+1<fields.length?[i+1,0]:null;break;
 }
 pageLabel.textContent=`Detalle · ${history.length+1}${nextPosition?'':' / '+(history.length+1)}`;prev.disabled=!history.length;next.disabled=!nextPosition;
}
function priceView(){const f=$('global-price'),p=f.sicPrice;if(f.hidden||!p){body.append(el('p','d-empty','Precio no disponible.'));return;}const g=el('div','d-price-grid');for(const [label,value] of [['Precio vigente · USD','$'+p.usd],['Equivalente · COP',p.cop===null?'No disponible':'$'+p.cop],['Tasa configurada',p.rate===null?'No disponible':p.rate+' COP/USD'],['Precio mínimo',p.minimum===null?'No disponible':'USD '+p.minimum]]){const a=el('div','d-price-card');a.append(icon('price'),el('span','',label),el('strong','',value));g.append(a);}body.append(g,el('p','d-price-note',f.querySelector('p').textContent),el('p','d-price-note',p.cop===null?$('price-minimum').textContent:'No incluye comisiones.'));}
function recordRow(record){const row=el('button','d-record');row.type='button';const pick=label=>record.fields.find(f=>f.label===label)?.value||'';const primary=tab==='requests'?pick('Nombre'):tab==='reviews'?pick('Referencia'):pick('Correo');const second=tab==='requests'?pick('Correo'):tab==='reviews'?pick('Importe'):tab==='tokens'?pick('Acceso hasta'):pick('Vigencia hasta');const status=pick('Estado');const content=el('span','d-record-main');content.append(el('strong','d-rowtext',primary||record.fields[0].value),el('span','d-row-sub',second));const state=el('span','d-state',status);state.dataset.tone=/^(Aprobada|Activo|Canjeado|Pago confirmado)$/.test(status)?'ok':/Revocado|Vencido/.test(status)?'muted':'pending';row.append(icon(tab),content,state,icon('next'));row.title='Consultar detalle';row.onclick=()=>{detail=record;fieldIndex=0;offset=0;history=[];render();};return row;}
function render(){if(!active)return;heading.textContent=names[tab];for(const [k,b] of Object.entries(tabs))b.setAttribute('aria-current',k===tab?'page':'false');motor.select(keys.indexOf(tab));body.replaceChildren();tool.hidden=tab==='home'||tab==='price';foot.hidden=tab==='home'||tab==='price';search.hidden=detail!==null;count.replaceChildren();if(tab==='home'){summary();return;}if(tab==='price'){priceView();return;}if(detail!==null){if(detail!==null){const b=btn('back','Volver a lista',()=>{detail=null;offset=0;history=[];render();});count.append(b);}detailView();return;}
filtered=source(tab).filter(s=>s.text.toLocaleLowerCase('es').includes(search.value.trim().toLocaleLowerCase('es')));count.textContent=`${filtered.length} ${filtered.length===1?'registro':'registros'}`;const list=el('div','d-list');body.append(list);per=Math.max(1,Math.floor((body.clientHeight+5)/57));const total=Math.max(1,Math.ceil(filtered.length/per));page=Math.max(0,Math.min(page,total-1));for(const record of filtered.slice(page*per,(page+1)*per))list.append(recordRow(record));if(!filtered.length)list.append(el('p','d-empty',search.value?'Sin coincidencias.':$(tab).querySelector('.empty-state')?.textContent||'Sin registros.'));pageLabel.textContent=`${page+1} / ${total}`;prev.disabled=page===0;next.disabled=page>=total-1;}
let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;const now=!panel.hidden&&!!C.bearer&&!C.enabled;if(!now){if(active){active=false;panel.classList.remove('d-active');dash.hidden=true;body.replaceChildren();count.replaceChildren();pageLabel.textContent='';search.value='';filtered=[];detail=null;offset=0;history=[];tab='home';page=0;}return;}if(!active){active=true;panel.classList.add('d-active');dash.hidden=false;}render();});}
const observer=new MutationObserver(mutations=>{if(detail!==null&&mutations.some(m=>['requests','reviews','tokens','grants'].some(id=>$(id).contains(m.target)))){detail=null;fieldIndex=0;offset=0;history=[];}schedule();});observer.observe(panel,{attributes:true,attributeFilter:['hidden']});for(const k of ['capacity','token-count','review-count','requests','reviews','tokens','grants','global-price'])observer.observe($(k),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});window.addEventListener('resize',()=>{if(detail!==null||tab==='price'){offset=0;history=[];}schedule();});document.fonts.ready.then(schedule);schedule();
})();
