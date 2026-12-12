(()=>{'use strict';
const $=id=>document.getElementById(id), panel=$('panel'), C=window.SICCommerce, cfg=window.SIC_CONFIG;
if(!C||cfg.adminReadEnabled!==true||cfg.adminWriteEnabled!==false||cfg.privacyApproved!==true)return;
const names={home:'Resumen',requests:'Solicitudes',reviews:'Pagos adicionales',tokens:'Tokens',grants:'Accesos',price:'Precio'};
/* Bootstrap Icons v1.11.3 — https://github.com/twbs/icons/tree/v1.11.3/icons
The MIT License (MIT)

Copyright (c) 2019-2024 The Bootstrap Authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
const paths={"grid":["M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"],"clipboard-data":["M4 11a1 1 0 1 1 2 0v1a1 1 0 1 1-2 0zm6-4a1 1 0 1 1 2 0v5a1 1 0 1 1-2 0zM7 9a1 1 0 0 1 2 0v3a1 1 0 1 1-2 0z","M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1z","M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0z"],"credit-card":["M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v1h14V4a1 1 0 0 0-1-1zm13 4H1v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1z","M2 10a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"],"ticket-perforated":["M4 4.85v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9z","M1.5 3A1.5 1.5 0 0 0 0 4.5V6a.5.5 0 0 0 .5.5 1.5 1.5 0 1 1 0 3 .5.5 0 0 0-.5.5v1.5A1.5 1.5 0 0 0 1.5 13h13a1.5 1.5 0 0 0 1.5-1.5V10a.5.5 0 0 0-.5-.5 1.5 1.5 0 0 1 0-3A.5.5 0 0 0 16 6V4.5A1.5 1.5 0 0 0 14.5 3zM1 4.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1.05a2.5 2.5 0 0 0 0 4.9v1.05a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-1.05a2.5 2.5 0 0 0 0-4.9z"],"shield-check":["M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56","M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0"],"currency-dollar":["M4 10.781c.148 1.667 1.513 2.85 3.591 3.003V15h1.043v-1.216c2.27-.179 3.678-1.438 3.678-3.3 0-1.59-.947-2.51-2.956-3.028l-.722-.187V3.467c1.122.11 1.879.714 2.07 1.616h1.47c-.166-1.6-1.54-2.748-3.54-2.875V1H7.591v1.233c-1.939.23-3.27 1.472-3.27 3.156 0 1.454.966 2.483 2.661 2.917l.61.162v4.031c-1.149-.17-1.94-.8-2.131-1.718zm3.391-3.836c-1.043-.263-1.6-.825-1.6-1.616 0-.944.704-1.641 1.8-1.828v3.495l-.2-.05zm1.591 1.872c1.287.323 1.852.859 1.852 1.769 0 1.097-.826 1.828-2.2 1.939V8.73z"],"arrow-clockwise":["M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z","M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"],"box-arrow-right":["M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z","M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"],"chevron-left":["M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"],"chevron-right":["M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"],"check-circle":["M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16","m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"],"person":["M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"],"envelope":["M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"],"telephone":["M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"],"calendar-event":["M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5z","M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z"],"chat-left-text":["M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z","M3 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 6a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0 2.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5"],"info-circle":["M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16","m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"]};
const bi={home:"grid",requests:"clipboard-data",reviews:"credit-card",tokens:"ticket-perforated",grants:"shield-check",price:"currency-dollar",refresh:"arrow-clockwise",logout:"box-arrow-right",back:"chevron-left",next:"chevron-right",ok:"check-circle",person:"person",email:"envelope",phone:"telephone",date:"calendar-event",message:"chat-left-text",info:"info-circle"};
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
function addPaths(s,k){const name=bi[k]||bi.info;for(const [i,d] of paths[name].entries()){const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);if(['box-arrow-right','chevron-left','chevron-right'].includes(name)||(name==='arrow-clockwise'&&i===0))p.setAttribute('fill-rule','evenodd');s.append(p);}}
const icon=k=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('class','bi bi-'+(bi[k]||bi.info));s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');addPaths(s,k);return s;};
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
const defs=document.createElementNS(ns,'defs');const stages=keys.map(k=>{const sym=document.createElementNS(ns,'symbol');sym.id='sic-morph-'+k;sym.setAttribute('viewBox','0 0 16 16');sym.setAttribute('class','bi bi-'+bi[k]);addPaths(sym,k);defs.append(sym);return {src:'#'+sym.id};});
const curve=document.createElementNS(ns,'path');curve.setAttribute('class','curve');const bubble=document.createElementNS(ns,'circle');bubble.setAttribute('class','indicator');const activeIcon=document.createElementNS(ns,'use');activeIcon.setAttribute('class','active-icon');geometry.append(defs,curve,bubble,activeIcon);rail.append(geometry);
for(const k of keys){const label=k==='reviews'?'Pagos':names[k];const b=btn(k,label,()=>select(k));b.classList.add('morph-stage');b.querySelector('span').remove();b.removeAttribute('title');b.addEventListener('pointerenter',()=>{hovered=k;updateNav();});b.addEventListener('pointerleave',()=>{hovered=null;updateNav();});b.addEventListener('focus',()=>{focused=k;updateNav();});b.addEventListener('blur',()=>{focused=null;updateNav();});tabs[k]=b;rail.append(b);}
const status=$('status'), navStatus=el('div','d-nav-status');navStatus.hidden=true;navStatus.setAttribute('aria-hidden','true');status.after(navStatus);
let hovered=null,focused=null;
function updateNav(){const normal=active&&status.textContent.trim()==='Información actualizada.';status.classList.toggle('d-status-compact',normal);navStatus.hidden=!normal;if(!normal)return;const k=hovered||focused||tab;const name=k==='reviews'?'Pagos':names[k];const ok=icon('ok');ok.classList.add('d-status-ok');ok.setAttribute('aria-label','Información actualizada');navStatus.replaceChildren(icon(k),el('strong','',name),ok);}
new MutationObserver(updateNav).observe(status,{childList:true,subtree:true,characterData:true});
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
  const field=fields[i],text=field.value,block=el('div','d-field'),label=el('div','d-field-title'),t=el('p','d-full');const fk=({'Nombre':'person','Correo':'email','Teléfono':'phone','Estado':'ok','Proveedor':'reviews','Mensaje':'message','Generado':'date','Acceso hasta':'date','Renovación sin acceso hasta':'date','Vigencia hasta':'date','Importe':'price','Referencia':'reviews'})[field.label]||tab;label.append(icon(fk),el('strong','',field.label));block.append(label,t);d.append(block);t.dataset.fieldIndex=String(i);t.dataset.offset=String(start);t.textContent=text.slice(start);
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
function render(){if(!active)return;heading.textContent=names[tab];updateNav();for(const [k,b] of Object.entries(tabs))b.setAttribute('aria-current',k===tab?'page':'false');motor.select(keys.indexOf(tab));body.replaceChildren();tool.hidden=tab==='home'||tab==='price';foot.hidden=tab==='home'||tab==='price';search.hidden=detail!==null;count.replaceChildren();if(tab==='home'){summary();return;}if(tab==='price'){priceView();return;}if(detail!==null){if(detail!==null){const b=btn('back','Volver a lista',()=>{detail=null;offset=0;history=[];render();});count.append(b);}detailView();return;}
filtered=source(tab).filter(s=>s.text.toLocaleLowerCase('es').includes(search.value.trim().toLocaleLowerCase('es')));count.textContent=`${filtered.length} ${filtered.length===1?'registro':'registros'}`;const list=el('div','d-list');body.append(list);per=Math.max(1,Math.floor((body.clientHeight+5)/57));const total=Math.max(1,Math.ceil(filtered.length/per));page=Math.max(0,Math.min(page,total-1));for(const record of filtered.slice(page*per,(page+1)*per))list.append(recordRow(record));if(!filtered.length)list.append(el('p','d-empty',search.value?'Sin coincidencias.':$(tab).querySelector('.empty-state')?.textContent||'Sin registros.'));pageLabel.textContent=`${page+1} / ${total}`;prev.disabled=page===0;next.disabled=page>=total-1;}
let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;const now=!panel.hidden&&!!C.bearer&&!C.enabled;if(!now){if(active){active=false;panel.classList.remove('d-active');dash.hidden=true;body.replaceChildren();count.replaceChildren();pageLabel.textContent='';search.value='';filtered=[];detail=null;offset=0;history=[];tab='home';page=0;hovered=null;focused=null;updateNav();}return;}if(!active){active=true;panel.classList.add('d-active');dash.hidden=false;}render();});}
const observer=new MutationObserver(mutations=>{if(detail!==null&&mutations.some(m=>['requests','reviews','tokens','grants'].some(id=>$(id).contains(m.target)))){detail=null;fieldIndex=0;offset=0;history=[];}schedule();});observer.observe(panel,{attributes:true,attributeFilter:['hidden']});for(const k of ['capacity','token-count','review-count','requests','reviews','tokens','grants','global-price'])observer.observe($(k),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});window.addEventListener('resize',()=>{if(detail!==null||tab==='price'){offset=0;history=[];}schedule();});document.fonts.ready.then(schedule);schedule();
})();
