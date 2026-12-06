/* Gráficas en SVG/CSS puro: sin librerías. Los colores vienen de las variables --c1..--c4 de styles.css */
const Charts=(()=>{
const $=s=>document.querySelector(s);
function vbars(el,d,title){const W=480,H=290,pt=24,pb=52,pl=34,pr=8,h=H-pt-pb,bw=(W-pl-pr)/d.length;let g='';
[0,25,50,75,100].forEach(t=>{const y=pt+h-h*t/100;g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="var(--bd)"/><text x="${pl-6}" y="${y+4}" text-anchor="end" fill="var(--t2)" font-size="11">${t}</text>`});
d.forEach(([l,v,c],k)=>{const bh=h*v/100,w=bw*.64,x=pl+k*bw+bw*.18,y=pt+h-bh,cx=x+w/2;
const tsp=l.split('|').map((t,i)=>`<tspan x="${cx}" dy="${i?14:0}">${t}</tspan>`).join('');
g+=`<rect class="vb" style="fill:${c};animation-delay:${k*.12}s" x="${x}" y="${y}" width="${w}" height="${bh}" rx="8"/><text x="${cx}" y="${y-7}" text-anchor="middle" font-weight="700" font-size="14" fill="var(--tx)">${v}%</text><text x="${cx}" y="${H-pb+20}" text-anchor="middle" font-size="12" fill="var(--t2)">${tsp}</text>`});
el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}" style="width:100%;height:auto">${g}</svg>`}
function donut(el,v,c,label){const r=52,C=2*Math.PI*r;
el.innerHTML=`<svg viewBox="0 0 140 140" role="img" aria-label="${v}% ${label}" style="width:132px;height:132px;flex:none"><circle cx="70" cy="70" r="${r}" fill="none" style="stroke:var(--bd)" stroke-width="16"/><circle class="arc" cx="70" cy="70" r="${r}" fill="none" stroke-width="16" stroke-linecap="round" transform="rotate(-90 70 70)" style="stroke:${c};--d:${C*v/100}px;--C:${C}px"/><text x="70" y="79" text-anchor="middle" font-family="Sora,sans-serif" font-weight="700" font-size="28" style="fill:var(--tx)">${v}%</text></svg>`}
function hbars(el,d){el.innerHTML=d.map(([l,v,c],k)=>`<div class="hb"><div><span>${l}</span><b>${v}%</b></div><div class="tr"><i style="width:${v}%;background:${c};animation-delay:${k*.1}s"></i></div></div>`).join('')}
function init(){const k=$('#kpis');if(!k)return;
k.innerHTML=CH.kpi.map(([v,c,t])=>`<div class="c kpi"><span></span><p>${t}</p></div>`).join('');
[...k.children].forEach((d,i)=>donut(d.firstChild,...CH.kpi[i].slice(0,2),CH.kpi[i][2]));
vbars($('#ch-adopt'),CH.adopt,'Gráfico de barras de adopción de IA generativa');hbars($('#ch-uses'),CH.uses)}
return{init,vbars,donut,hbars}})();
