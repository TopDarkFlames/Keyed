{
const AREAS={hw:['PC e peças','Fonte, memória, disco, placa de vídeo e o que mais fica dentro do gabinete.'],nb:['Notebook','Bateria, tela, teclado, aquecimento e o que fazer quando cai líquido.'],win:['Windows','Telas azuis, lentidão, atualizações, som, Bluetooth e arquivos perdidos.'],lin:['Linux','GRUB, pacotes, driver NVIDIA, som e disco, no Ubuntu, no Arch e nos parecidos.'],rede:['Rede','Wi-Fi, cabo, DNS e roteador, com testes que mostram se a culpa é da operadora.'],imp:['Impressora','Fila presa, papel atolado, manchas e impressora que some da rede.']};
const FOTOS={hw:['placa','Placa-mãe com dissipadores de cobre e slots de memória coloridos'],nb:['notebook','Notebook aberto com uma chave de boca sobre o teclado','inv'],rede:['cabo','Cabo de rede vermelho com conector RJ45']};
const PINOS=[['Não faz nada','nao-liga','botao-gabinete','choque'],['Liga e apaga','liga-desliga','desliga-sozinho','superaquece'],['Apita','bips','luz-placa-mae','memoria-defeito'],['Fica sem imagem','liga-sem-video','nb-tela-preta','xmp'],['Não acha o disco','sem-boot','disco-nao-aparece','grub-sumiu'],['Trava no logo','win-nao-inicia','erro-bcd','kernel-antigo'],['Mostra tela azul','tela-azul','bsod-memory','modo-seguro'],['Abre, mas é lento','win-lento','disco-100','virus']];
const INI=6,$=s=>document.querySelector(s),q=$('#q'),sug=$('#sug'),casa=$('#casa'),det=$('#det');
const P=Object.fromEntries(PROBLEMAS.map(p=>[p.id,p]));
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),txt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let feitos={},abertas={},pino=0;
for(const p of PROBLEMAS){p.n1=norm(p.titulo);p.n2=norm([p.sintoma,AREAS[p.area][0],p.id,...p.causas].join(' '));p.n3=norm(p.passos.map(x=>x.cmd?x.cmd+' '+x.serve:x).join(' '))}
const VAZIAS=new Set('o a os as um uma de do da no na em e que meu minha nao com para pc computador esta ta'.split(' '));
function buscar(t){
 const todas=norm(t).split(/[^a-z0-9]+/).filter(Boolean),w=todas.filter(x=>!VAZIAS.has(x)),us=w.length?w:todas;
 if(!us.length)return[];
 return PROBLEMAS.map(p=>{let n=0,ok=0;for(const x of us){const v=p.n1.includes(x)?9:p.n2.includes(x)?4:p.n3.includes(x)?1:0;if(v)ok++;n+=v}
  if(todas.length>1&&p.n1.includes(norm(t).trim()))n+=20;return{p,n,ok}}).filter(r=>r.ok===us.length).sort((a,b)=>b.n-a.n).map(r=>r.p);
}
const item=p=>`<li data-a="${p.area}" data-r><a class="it" href="#${p.id}"><img src="img/${p.img[0]}.webp" alt="" loading="lazy" width="136" height="72"><span><span class="t">${esc(p.titulo).replace(/_/g,'_<wbr>')}</span><span>${esc(p.sintoma)}</span></span></a></li>`;
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'}):null;
const revelar=r=>r.querySelectorAll('[data-r]:not(.in),.dia').forEach(e=>io?io.observe(e):e.classList.add('in'));
function area(k){
 const l=PROBLEMAS.filter(p=>p.area===k),[n,d]=AREAS[k],f=FOTOS[k],m=abertas[k]?l:l.slice(0,INI);
 return`<div class="cab${f?' com':''}${f?.[2]?' inv':''}"><h2 data-r><span class="pin" aria-hidden="true"></span>${n}</h2><p data-r style="--i:1">${d} São ${l.length} problemas.</p>${f?`<img class="foto" src="foto/${f[0]}.webp" alt="${f[1]}" loading="lazy" data-r style="--i:2">`:''}</div><ul class="its">${m.map(item).join('')}</ul>${m.length<l.length?`<button type="button" class="bt mais" data-m="${k}">Mostrar mais ${l.length-m.length}</button>`:''}`;
}
$('#lista').innerHTML=Object.keys(AREAS).map(k=>`<section class="area" id="area-${k}" data-a="${k}"></section>`).join('');
const desenhaAreas=()=>Object.keys(AREAS).forEach(k=>$('#area-'+k).innerHTML=area(k));
$('#lista').addEventListener('click',e=>{const k=e.target.dataset?.m;if(!k)return;abertas[k]=1;const s=$('#area-'+k);s.innerHTML=area(k);s.querySelectorAll('[data-r]').forEach(x=>x.classList.add('in'));s.querySelectorAll('.it')[INI].focus({preventScroll:true})});

$('#pinos').innerHTML=PINOS.map(([n],i)=>`<button type="button" data-i="${i}">${n}</button>`).join('');
function ligar(i,primeira){
 pino=i;const[,a,...o]=PINOS[i],p=P[a],pl=$('#placa'),antes=pl.querySelector('figure img')?.src;
 document.querySelectorAll('#pinos button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 pl.innerHTML=`<figure><img src="img/${p.img[0]}.webp" alt="${esc(IMAGENS[p.img[0]])}">${antes&&!primeira?`<img class="velha" src="${antes}" alt="">`:''}</figure><h3>${esc(p.titulo)}</h3><p>Comece assim: ${txt(p.passos[0])}</p><a class="bt" href="#${a}">Ver os ${p.passos.length} testes</a><p class="ou">Ou veja: ${o.map(x=>`<a href="#${x}">${esc(P[x].titulo)}</a>`).join(' ')}</p>`;
 const v=pl.querySelector('.velha');if(v){v.getBoundingClientRect();v.classList.add('sai')}
}
$('#pinos').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ligar(+b.dataset.i)});

// Diagrama: pinos espalhados, em fila e em ordem. Gerador fixo para o desenho não mudar a cada visita.
{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647,cor=['#ea3a34','#0f1012','#fff','#2f6fed','#0f1012'];
 const pin=(x,y,c)=>`<path style="--x:${(r()*160-80).toFixed(0)}px;--yy:${(r()*120-60).toFixed(0)}px" fill="${c}" d="M${x.toFixed(1)} ${(y+5).toFixed(1)}l5-5h8l5 5v14h-18z"/>`;
 const faz=v=>{let o='';for(let i=0;i<48;i++){const a=r()*(v?380:340),b=r()*(v?250:240);o+=v?pin(b,a,cor[i%5]):pin(a,b,cor[i%5])}
  for(let i=0;i<14;i++)for(let j=0;j<3;j++)o+=v?pin(105+j*26,440+i*26,'#0f1012'):pin(420+i*26,95+j*26,'#0f1012');
  for(let i=0;i<(v?8:9);i++)for(let j=0;j<(v?6:5);j++)o+=v?pin(j*49,850+i*49,'#fff'):pin(836+i*43,20+j*49,'#fff');
  return`<svg class="${v?'v':'h'}" viewBox="${v?'0 0 270 1220':'0 0 1200 262'}">${o}</svg>`};
 $('#dia').innerHTML=faz(0)+faz(1)}

const CORES=['hw','nb','rede','lin','win','imp'];
$('#nome').innerHTML=[...'Pinout'].map((l,i)=>`<span data-a="${CORES[i]}">${l}</span>`).join('');
$('#pe-areas').innerHTML=Object.entries(AREAS).map(([k,[n]])=>`<a href="#area-${k}">${n}</a>`).join('');
const cf=PROBLEMAS.filter(p=>p.fonte).length;
$('#origem').textContent=`${cf} dos ${PROBLEMAS.length} problemas trazem o link de uma página oficial, do fabricante ou da documentação do sistema sobre o assunto. Os outros ${PROBLEMAS.length-cf} são prática geral de manutenção e avisam isso na própria página.`;

function detalhe(p){
 const f=FONTES[p.fonte],m=feitos[p.id]||(feitos[p.id]={}),rel=PROBLEMAS.filter(o=>o!==p&&o.area===p.area&&o.img.some(i=>p.img.includes(i))).slice(0,5);
 det.innerHTML=`<div class="d-top"><a href="#area-${p.area}">Voltar para ${AREAS[p.area][0]}</a><h1>${esc(p.titulo).replace(/_/g,'_<wbr>')}</h1><p class="lead">${esc(p.sintoma)}</p></div>
 <div class="d-cor">${p.aviso?`<div class="aviso"><b>Atenção</b>${txt(p.aviso)}</div>`:''}
 <div class="d-p"><div class="d-h"><h2>Faça nesta ordem</h2><p id="conta" aria-live="polite"></p></div><ol class="passos">${p.passos.map((s,i)=>`<li class="passo"><label><input type="checkbox" data-i="${i}"${m[i]?' checked':''}><span>${s.cmd?esc(s.serve[0].toUpperCase()+s.serve.slice(1)):txt(s)}</span></label>${s.cmd?`<div class="cmd"><code>${esc(s.cmd)}</code><button type="button" data-c>Copiar</button></div>`:''}</li>`).join('')}</ol>
 ${p.depois?`<div class="depois"><b>Se não resolver</b>${txt(p.depois)}</div>`:''}</div>
 <div class="d-l"><div class="figs">${p.img.map(i=>`<img src="img/${i}.webp" alt="${esc(IMAGENS[i])}" width="800" height="500">`).join('')}</div>
 <div class="b"><h2>Causas comuns</h2><ul class="causas">${p.causas.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>
 <div class="b"><h2>Fonte</h2><p>${f?`<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`:'Prática geral de manutenção, sem página oficial vinculada. Confira o manual do seu modelo.'}</p></div>
 ${rel.length?`<div class="b rel"><h2>Problemas parecidos</h2>${rel.map(r=>`<a href="#${r.id}">${esc(r.titulo)}</a>`).join('')}</div>`:''}</div></div>`;
 conta(p);
}
const conta=p=>{const n=Object.values(feitos[p.id]).filter(Boolean).length;$('#conta').textContent=n?`${n} de ${p.passos.length} feitos`:`${p.passos.length} testes`};
let atual=null,rolagem=0;
function rota(){
 const id=decodeURIComponent(location.hash.slice(1)),p=P[id];
 if(p&&!atual)rolagem=scrollY;
 casa.hidden=!!p;det.hidden=!p;sug.hidden=true;
 document.title=p?p.titulo+' | Pinout':'Pinout: conserte seu PC';
 if(p){detalhe(p);scrollTo(0,0);det.focus({preventScroll:true})}
 else{const volta=atual&&P[atual];atual=null;if(volta&&id==='area-'+volta.area&&rolagem>innerHeight){scrollTo(0,rolagem);return}document.getElementById(id)?.scrollIntoView();if(id==='inicio')scrollTo(0,0)}
 atual=p?id:null;
}
q.addEventListener('input',()=>{const t=q.value.trim(),l=t?buscar(t):[];sug.hidden=!t;sug.innerHTML=l.length?l.slice(0,7).map(p=>`<a href="#${p.id}">${esc(p.titulo)}</a>`).join(''):'<p>Nada encontrado. Use menos palavras ou só o código do erro.</p>'});
$('.busca').addEventListener('submit',e=>{e.preventDefault();const t=q.value.trim(),r=$('#resultados');sug.hidden=true;if(!t){q.focus();return}
 const l=buscar(t);r.hidden=false;r.innerHTML=`<div class="cab"><h2>${l.length?l.length+(l.length>1?' resultados':' resultado'):'Nada encontrado'}</h2><p>${l.length?`Para “${esc(t)}”, do mais parecido ao menos.`:`Não há nada para “${esc(t)}”. Use menos palavras ou só o código do erro.`}</p></div><ul class="its">${l.map(item).join('')}</ul>`;
 r.querySelectorAll('[data-r]').forEach(x=>x.classList.add('in'));r.scrollIntoView()});
document.addEventListener('click',e=>{if(!e.target.closest('.busca'))sug.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sug.hidden=true});
det.addEventListener('change',e=>{if(e.target.dataset.i&&atual){feitos[atual][e.target.dataset.i]=e.target.checked;conta(P[atual])}});
det.addEventListener('click',async e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.previousElementSibling;
 try{await navigator.clipboard.writeText(c.textContent);b.textContent='Copiado'}catch{getSelection().selectAllChildren(c);b.textContent='Selecionado'}
 setTimeout(()=>b.textContent='Copiar',1600)});
addEventListener('hashchange',rota);
addEventListener('claude:export',e=>{if(!atual)e.detail.setRows('#lista',PROBLEMAS.map(p=>({Área:AREAS[p.area][0],Problema:p.titulo,Sintoma:p.sintoma,Causas:p.causas.join('; '),Passos:p.passos.map(s=>s.cmd?s.cmd+' → '+s.serve:s).join(' | '),Fonte:FONTES[p.fonte]?.url||''})))});
const h=window.claude?.hot;h?.snapshot?.(()=>({q:q.value,feitos,abertas,pino}));
const ini=d=>{q.value=d?.q||'';feitos=d?.feitos||{};abertas=d?.abertas||{};desenhaAreas();ligar(PINOS[d?.pino]?d.pino:0,1);revelar(document);rota()};
h?.ready?h.ready(ini):ini(h?.data);
}
