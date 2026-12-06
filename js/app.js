const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];

const S=$$('.s'),N=$('#nav');let i=0;
S.forEach((s,k)=>{s.style.setProperty('--sec','var(--c'+(k%4+1)+')');const h=s.querySelector(':scope > h2');if(h)h.dataset.n=String(k+1).padStart(2,'0')});
N.innerHTML=S.map((s,k)=>`<option value="${k}">${k+1}. ${s.dataset.t}</option>`).join('');
$('#rail').innerHTML=S.slice(2).map((s,k)=>`<button class="b2" data-g="${k+2}"><b>${k+3}.</b> ${s.dataset.t}</button>`).join('');
function go(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach((s,k)=>s.classList.toggle('on',k===i));N.value=i;
$('#pb').style.width=(i+1)/S.length*100+'%';$('#ct').textContent=(i+1)+'/'+S.length;
if(location.hash!=='#'+S[i].id)location.hash=S[i].id;
if(document.body.classList.contains('read'))S[i].scrollIntoView();else $('main').scrollTop=0}
const fromHash=()=>{const k=S.findIndex(s=>'#'+s.id===location.hash);go(k<0?0:k)};
addEventListener('hashchange',fromHash);
$('#nx').onclick=()=>go(i+1);$('#pv').onclick=()=>go(i-1);N.onchange=()=>go(+N.value);
$('#rail').onclick=e=>{const g=e.target.closest('[data-g]');if(g)go(+g.dataset.g)};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
if(['ArrowRight','PageDown'].includes(e.key))go(i+1);if(['ArrowLeft','PageUp'].includes(e.key))go(i-1)});
$('#md').onclick=e=>{const r=document.body.classList.toggle('read');e.target.textContent=r?'Presentación':'Lectura';go(i)};
$('#th').onclick=()=>{const d=document.documentElement,c=d.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');d.dataset.theme=c==='dark'?'light':'dark'};
const cp=(t,b)=>{const o=b.textContent,ok=()=>{b.textContent='✓ Copiado';setTimeout(()=>b.textContent=o,1400)},fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()};
try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}};
/* encuesta + QR + temporizador */
$('#sl').href=SURVEY;
try{new QRCode($('#qr'),{text:SURVEY,width:240,height:240,colorDark:'#2A2320',colorLight:'#ffffff'})}catch(e){$('#qr').innerHTML='<p style="color:#0B1220">'+SURVEY+'</p>'}
/* tarjetas, selector, porqués */
$$('.f').forEach(c=>c.onclick=()=>c.classList.toggle('open'));

const tb=$('#tabs');function pick(k){$$('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j==k));$('#tools').innerHTML=CATS[k][1].map(([n,u,l])=>`<a class="c lk" href="${l}" target="_blank" rel="noopener noreferrer"><h3>${n} ↗</h3><p class="m" style="margin:2px 0 0;font-size:15px">${u}</p></a>`).join('')}
tb.innerHTML=CATS.map(([n,t],k)=>`<button class="b2" data-c="${k}">${n} · ${t.length}</button>`).join('');tb.onclick=e=>{const c=e.target.dataset.c;if(c!=null)pick(+c)};pick(0);
let wi=1;$('#wb').onclick=()=>{const l=$$('#why li');if(wi<l.length)l[wi++].style.display='';if(wi>=l.length)$('#wb').disabled=true};
/* quiz genérico */
function quiz(el,items,opts){items.forEach(([q,a,e])=>{const d=document.createElement('div');d.className='q';
d.innerHTML='<p>'+q+'</p><div>'+opts.map((o,k)=>`<button class="b2" data-k="${k}">${o}</button>`).join('')+'</div><small></small>';
d.onclick=ev=>{const k=ev.target.dataset.k;if(k==null)return;const ok=+k===a;d.className='q '+(ok?'ok':'no');d.lastChild.textContent=(ok?'✓ ':'✗ ')+e};el.append(d)})}
quiz($('#q1'),[
['Pedir ideas de nombre para una campaña interna',0,'Verde: un error no cuesta nada y lo corriges al toque.'],
['Resumir un artículo para una reunión',1,'Amarillo: el resultado se ve terminado; revisa siempre cifras y citas.'],
['Armar una fórmula de Excel para un reporte',1,'Amarillo: la IA hace el trabajo pesado, tú el control de calidad.'],
['Redactar una cláusula legal de un contrato',2,'Rojo: error difícil de deshacer. Hazlo tú o verifica en la fuente.'],
['Pegar una base de datos de clientes en una IA pública',2,'Rojo: datos personales. No los compartas.']],['🟢 Verde','🟡 Amarillo','🔴 Rojo']);
quiz($('#q2'),[
['Una asistente que responde preguntas con el manual de la empresa',0,'Chat configurado: responde, tú ejecutas.'],
['Al cerrar una reunión, resume y envía el correo a los asistentes sin intervención',1,'Agente: ejecuta acciones por sí solo.'],
['Un GPT personalizado con instrucciones y archivos',0,'Chat configurable: instrucciones + knowledge.']],['💬 Chat','⚙️ Agente']);
/* armador de prompt */

$('#pb5').innerHTML=P.map(([n,c,v])=>`<div class="row" style="--k:${c}"><span>${n}</span><textarea rows="2" aria-label="${n}">${v}</textarea></div>`).join('');
const up=()=>$('#pv5').textContent=$$('#pb5 textarea').map((t,k)=>P[k][0]+': '+t.value).join('\n');
$('#pb5').oninput=up;up();$('#pc').onclick=e=>cp($('#pv5').textContent,e.target);
/* 10 pruebas */
$('#ck').innerHTML=Array.from({length:10},(_,k)=>`<label style="margin-right:10px"><input type="checkbox"> ${k+1}</label>`).join('');
$('#ck').onchange=()=>{const n=$$('#ck input:checked').length;$('#cr').innerHTML='<b>'+n+'/10</b> · '+(n==10?'✅ Puedes confiar en este prompt.':n>=8?'🟡 Sigue ajustando y repite las pruebas.':'🔴 Rehaz el prompt: falta contexto o límites.')};
/* política */

$('#pol').innerHTML=L.map((l,k)=>`<div class="row"><span style="min-width:130px">${l}</span><input aria-label="${l}" placeholder="${E[k]}"></div>`).join('');
$('#pcp').onclick=e=>cp($$('#pol input').map((x,k)=>L[k]+' '+(x.value||E[k])).join('\n'),e.target);
/* práctica */

$('#ar').innerHTML=Object.keys(A).map(k=>`<button class="b2" data-a="${k}">${k}</button>`).join('');
const area=k=>{$('#pr').innerHTML=`<pre>${A[k]}</pre><button class="b">Copiar prompt</button>`;$('#pr button').onclick=e=>cp(A[k],e.target)};
$('#ar').onclick=e=>{const a=e.target.dataset.a;if(a)area(a)};area('Talento Humano');
/* cierre */
Charts.init();
fromHash();
