{
const AREAS={hw:['PC e peças','Fonte, memória, disco, placa de vídeo e o que mais fica dentro do gabinete.'],nb:['Notebook','Bateria, tela, teclado, aquecimento e o que fazer quando cai líquido.'],win:['Windows','Telas azuis, lentidão, atualizações, som, Bluetooth e arquivos perdidos.'],lin:['Linux','GRUB, pacotes, driver NVIDIA, som e disco, no Ubuntu, no Arch e nos parecidos.'],rede:['Rede','Wi-Fi, cabo, DNS e roteador, com testes que mostram se a culpa é da operadora.'],imp:['Impressora','Fila presa, papel atolado, manchas e impressora que some da rede.']};
Object.assign(AREAS,TR.areas);
const KANJI={hw:'部品',nb:'電池',win:'窓',lin:'端末',rede:'網',imp:'印刷'},LARGA={hw:1,win:1,rede:1};
const CENA={hw:'Placa-mãe com o processador no centro',nb:'Gato dormindo',win:'Sala japonesa com uma janela redonda e outra de papel',lin:'Floresta de bambu escrita com kanji de madeira',rede:'Onda estourando em um farol',imp:'Xilogravura do monte Fuji, impressa no Japão por volta de 1830'};
Object.assign(CENA,TR.cena);Object.assign(FOTO.LEG,TR.leg);Object.assign(IMAGENS,TR.imagens);
for(const k in TR.fontes)FONTES[k].nome=TR.fontes[k];
for(const p of PROBLEMAS)Object.assign(p,TR.problemas?.[p.id]);
// foto de cada desenho: aparece ao lado do índice e no topo da página do problema
const FT={forca:'fonte',segurar:'notebook',ram:'mao',ram_limpar:'pentes',pasta:'placa',cooler:'ventoinha',gpu:'gpu',sata:'ssd',m2:'placa',cmos:'pilha',painel:'painel',video:'hdmi',atx24:'atx24',estatica:'mao',vent:'notebook',externo:'hdmi',teclado:'teclas',pendrive:'pen',inchada:'notebook',roteador:'roteador',rj45:'cabo',wifi:'roteador',bios:'placa',recuperacao:'win',seguro:'win',termwin:'win',dispositivos:'pentes',tarefas:'hd',update:'win',disco:'hd',backup:'hd',som:'fone',bluetooth:'fone',termlinux:'lin',grub:'lin',papel:'imp',fila:'imp',cabeca:'imp',camera:'webcam'};
const legenda=i=>FOTO.LEG[FT[i]]||CENA[FT[i]];
const PINOS=[['Não faz nada','nao-liga','botao-gabinete','choque'],['Liga e apaga','liga-desliga','desliga-sozinho','superaquece'],['Apita','bips','luz-placa-mae','memoria-defeito'],['Fica sem imagem','liga-sem-video','nb-tela-preta','xmp'],['Não acha o disco','sem-boot','disco-nao-aparece','grub-sumiu'],['Trava no logo','win-nao-inicia','erro-bcd','kernel-antigo'],['Mostra tela azul','tela-azul','bsod-memory','modo-seguro'],['Abre, mas é lento','win-lento','disco-100','virus']];
const arte=(n,x='')=>`<canvas data-arte="${n}" ${x||'aria-hidden="true"'}></canvas>`;
const INI=6,$=s=>document.querySelector(s),q=$('#q'),sug=$('#sug'),casa=$('#casa'),det=$('#det');
const P=Object.fromEntries(PROBLEMAS.map(p=>[p.id,p]));
// PC do topo: a peça da vez aparece na legenda, com o problema mais comum dela
const pcTela=document.querySelector('[data-foto=pc]'),peca=document.querySelector('.peca');
peca.textContent=_('Toque no PC');
PC3D.aoTrocar=x=>{const p=x&&P[x.problema];peca.innerHTML=p?`<b>${_(x.nome)}</b> <a href="#${p.id}">${p.titulo}</a>`:_('Toque no PC');pcTela.setAttribute('aria-label',p?_('PC em 3D feito de letras, com {0} em destaque. Ative para ver a próxima peça',_(x.nome)):_('PC em 3D feito de letras. Ative para ver a próxima peça'))};
pcTela.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();const r=pcTela.getBoundingClientRect(),v=PC3D.ventoinha(r.width,r.height);FOTO.onda(r.left+v.x,r.top+v.y)});
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),txt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const norm=s=>s.normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
let feitos={},abertas={},pino=0;
for(const p of PROBLEMAS){p.n1=norm(p.titulo);p.n2=norm([p.sintoma,AREAS[p.area][0],p.id,...p.causas].join(' '));p.n3=norm(p.passos.map(x=>x.cmd?x.cmd+' '+x.serve:x).join(' '))}
const VAZIAS=new Set(norm(TR.vazias||'o a os as um uma de do da no na em e que meu minha nao com para pc computador esta ta').split(' '));
// japonês não separa palavras com espaço: o navegador divide
const divide=LANG==='ja'&&window.Intl?.Segmenter?new Intl.Segmenter('ja',{granularity:'word'}):null,palavras=t=>divide?[...divide.segment(t.normalize('NFKC'))].filter(x=>x.isWordLike).map(x=>norm(x.segment)):norm(t).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean);
function buscar(t){
 const todas=palavras(t),w=todas.filter(x=>!VAZIAS.has(x)),us=w.length?w:todas;
 if(!us.length)return[];
 return PROBLEMAS.map(p=>{let n=0,ok=0;for(const x of us){const v=p.n1.includes(x)?9:p.n2.includes(x)?4:p.n3.includes(x)?1:0;if(v)ok++;n+=v}
  if((divide||todas.length>1)&&p.n1.includes(norm(t).trim()))n+=20;return{p,n,ok}}).filter(r=>r.ok===us.length).sort((a,b)=>b.n-a.n).map(r=>r.p);
}
const item=p=>`<li><a class="it" href="#${p.id}" data-i="${p.img[0]}"><span class="t">${esc(p.titulo).replace(/_/g,'_<wbr>')}</span><span class="s">${esc(p.sintoma)}</span></a></li>`;
const mostra=p=>`<figure class="mostra" aria-hidden="true"><canvas data-foto="${FT[p.img[0]]}" data-fs="6" data-v="-1,.05,.05,1"></canvas><figcaption>${legenda(p.img[0])}</figcaption></figure>`;
// a foto ao lado do índice acompanha o item sob o cursor ou o foco
const acompanha=e=>{const a=e.target.closest?.('.it'),s=a?.closest('section'),f=s?.querySelector('.mostra');if(!f||a.classList.contains('on'))return;
 s.querySelector('.it.on')?.classList.remove('on');a.classList.add('on');FOTO.troca(f.firstChild,FT[a.dataset.i]);f.lastChild.textContent=legenda(a.dataset.i)};
for(const n of['pointerover','focusin'])casa.addEventListener(n,acompanha);
// só esconde o que ainda está abaixo da tela, e só com o observador funcionando
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('fora');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'}):null;
const revelar=()=>{FOTO.ligar(document);io&&document.querySelectorAll('[data-r]').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('fora');io.observe(e)}})};
function area(k){
 const l=PROBLEMAS.filter(p=>p.area===k),[n,d]=AREAS[k],m=abertas[k]?l:l.slice(0,INI);
 return`<canvas${LARGA[k]?' class="larga"':''} data-foto="${k}" data-fs="${k==='lin'?10:7}" data-fsm="${k==='lin'?8:5}" data-v="-1,.1,.14,${LARGA[k]?0:1}" role="img" aria-label="${CENA[k]}"></canvas><div class="cab"><b class="kj" lang="ja" aria-hidden="true">${KANJI[k]}</b><h2 data-r>${n}</h2><p data-r style="--i:1">${d} ${_('São {0} problemas.',l.length)}</p></div><div class="lis"><ul class="its">${m.map(item).join('')}</ul>${m.length<l.length?`<button type="button" class="bt mais" data-m="${k}">${_('Mostrar mais {0}',l.length-m.length)}</button>`:''}</div>${mostra(l[0])}`;
}
$('#lista').innerHTML=`<div class="ir"><h2>${_('Ou escolha a área')}</h2><nav aria-label="${_('Problemas por área')}">${Object.entries(AREAS).map(([k,[n]])=>`<a href="#area-${k}"><b lang="ja" aria-hidden="true">${KANJI[k]}</b><span>${n}</span><small>${_('{0} problemas',PROBLEMAS.filter(p=>p.area===k).length)}</small></a>`).join('')}</nav></div>`+Object.keys(AREAS).map(k=>`<section class="area ${k}" id="area-${k}"></section>`).join('');
const desenhaAreas=()=>Object.keys(AREAS).forEach(k=>$('#area-'+k).innerHTML=area(k));
$('#lista').addEventListener('click',e=>{const k=e.target.dataset?.m;if(!k)return;abertas[k]=1;const s=$('#area-'+k);s.querySelector('.its').innerHTML=PROBLEMAS.filter(p=>p.area===k).map(item).join('');e.target.remove();s.querySelectorAll('.it')[INI].focus({preventScroll:true})});

$('#pinos').innerHTML=PINOS.map(([n],i)=>`<button type="button" data-i="${i}"><span>${_(n)}</span></button>`).join('');
function ligar(i){
 pino=i;FOTO.sintoma(i);const[,a,...o]=PINOS[i],p=P[a],pl=$('#placa');
 document.querySelectorAll('#pinos button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 pl.innerHTML=`<div><h3>${esc(p.titulo)}</h3><p><b>${_('Comece assim:')}</b> ${txt(p.passos[0])}</p></div><a class="bt" href="#${a}">${_('Ver os {0} testes',p.passos.length)}</a><p class="ou">${_('Ou veja:')} ${o.map(x=>`<a href="#${x}">${esc(P[x].titulo)}</a>`).join(' ')}</p>`;
}
$('#pinos').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ligar(+b.dataset.i)});

$('#pe-areas').innerHTML=Object.entries(AREAS).map(([k,[n]])=>`<a href="#area-${k}">${n}</a>`).join('');
const cf=PROBLEMAS.filter(p=>p.fonte).length;
$('#origem').textContent=_('{0} dos {1} problemas trazem o link de uma página oficial, do fabricante ou da documentação do sistema sobre o assunto. Os outros {2} são prática geral de manutenção e avisam isso na própria página.',cf,PROBLEMAS.length,PROBLEMAS.length-cf);

function detalhe(p){
 const f=FONTES[p.fonte],m=feitos[p.id]||(feitos[p.id]={}),rel=PROBLEMAS.filter(o=>o!==p&&o.area===p.area&&o.img.some(i=>p.img.includes(i))).slice(0,5);
 det.innerHTML=`<div class="d" data-a="${p.area}"><canvas class="topo" data-foto="${FT[p.img[0]]}" data-fs="7" data-fsm="5" data-v="-1,.26,.16,1" data-vm="-1,.1,.2,0" role="img" aria-label="${legenda(p.img[0])}"></canvas><div class="d-top" style="--n:${Math.max(ASCII.larg(p.titulo)*(LANG==='ja'?1.2:1)+(p.titulo.match(/[A-Z_]/g)?.length||0)*.4,18)}"><a href="#area-${p.area}">${_('Voltar para {0}',AREAS[p.area][0])}</a><h1>${esc(p.titulo).replace(/_/g,'_<wbr>')}</h1><p class="lead">${esc(p.sintoma)}</p><b class="kj" lang="ja" aria-hidden="true">${KANJI[p.area]}</b></div>
 ${p.aviso?`<div class="aviso"><b>[!] ${_('Atenção')}</b><p>${txt(p.aviso)}</p></div>`:''}
 <div class="d-cor">
 <div class="d-p"><div class="d-h"><h2>${_('Faça nesta ordem')}</h2><p><span class="carga" id="carga" aria-hidden="true"></span> <span id="conta" aria-live="polite"></span></p></div><ol class="passos">${p.passos.map((s,i)=>`<li class="passo"><label><input type="checkbox" data-i="${i}"${m[i]?' checked':''}><span>${s.cmd?esc(s.serve[0].toUpperCase()+s.serve.slice(1)):txt(s)}</span></label>${s.cmd?`<div class="cmd"><code>${esc(s.cmd)}</code><button type="button" data-c>${_('Copiar')}</button></div>`:''}</li>`).join('')}</ol>
 <div class="feito" id="feito" hidden><canvas data-foto="retrato" data-fs="6" data-caber aria-hidden="true"></canvas><span class="selo" lang="ja" aria-hidden="true">完了</span><p>${_('Você fez todos os testes. No Japão, o segundo olho do daruma só é pintado quando a meta é cumprida.')}</p></div>
 ${p.depois?`<div class="depois"><b>${_('Se não resolver')}</b>${txt(p.depois)}</div>`:''}</div>
 <div class="figs">${p.img.map(i=>`<figure>${arte(i)}<figcaption>${esc(IMAGENS[i])}</figcaption></figure>`).join('')}</div></div>
 <div class="d-l"> <div class="b"><h2>${_('Causas comuns')}</h2><ul class="causas">${p.causas.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div>
 <div class="b"><h2>${TR.ui?_('Fonte da solução'):'Fonte'}</h2><p>${f?`<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`:_('Prática geral de manutenção, sem página oficial vinculada. Confira o manual do seu modelo.')}</p></div>
 ${rel.length?`<div class="b rel"><h2>${_('Problemas parecidos')}</h2>${rel.map(r=>`<a href="#${r.id}">${esc(r.titulo)}</a>`).join('')}</div>`:''}</div></div>`;
 FOTO.feito=false;ASCII.ligar(det);FOTO.ligar(det);conta(p);
}
const conta=p=>{const t=p.passos.length,n=Object.values(feitos[p.id]).filter(Boolean).length,c=Math.round(n/t*10);$('#carga').innerHTML=`[<i>${'#'.repeat(c)}</i>${'.'.repeat(10-c)}]`;$('#feito').hidden=!(FOTO.feito=n>=t);$('#conta').textContent=_('{0} de {1} feitos',n,t)};
let atual=null,rolagem=0;
function rota(){
 const id=decodeURIComponent(location.hash.slice(1)),p=P[id];
 if(p&&!atual)rolagem=scrollY;
 casa.hidden=!!p;det.hidden=!p;sug.hidden=true;
 document.title=p?p.titulo+' | Keyed':_('Keyed: conserte seu PC');
 if(p){detalhe(p);scrollTo(0,0);det.focus({preventScroll:true})}
 else{const volta=atual&&P[atual];atual=null;if(volta&&id==='area-'+volta.area&&rolagem>innerHeight){scrollTo(0,rolagem);return}document.getElementById(id)?.scrollIntoView();if(id==='inicio')scrollTo(0,0)}
 atual=p?id:null;
}
q.addEventListener('input',()=>{const t=q.value.trim(),l=t?buscar(t):[];sug.hidden=!t;sug.innerHTML=l.length?l.slice(0,7).map(p=>`<a href="#${p.id}">${esc(p.titulo)}</a>`).join(''):`<p>${_('Nada encontrado. Use menos palavras ou só o código do erro.')}</p>`});
$('.busca').addEventListener('submit',e=>{e.preventDefault();const t=q.value.trim(),r=$('#resultados');sug.hidden=true;if(!t){q.focus();return}
 const l=buscar(t);r.hidden=false;r.innerHTML=`<div class="cab"><b class="kj" lang="ja" aria-hidden="true">検索</b><h2>${l.length?_(l.length>1?'{0} resultados':'{0} resultado',l.length):_('Nada encontrado')}</h2><p>${l.length?_('Para “{0}”, do mais parecido ao menos.',esc(t)):_('Não há nada para “{0}”. Use menos palavras ou só o código do erro.',esc(t))}</p></div>${l.length?`<div class="ind"><div class="lis"><ul class="its">${l.map(item).join('')}</ul></div>${mostra(l[0])}</div>`:''}`;ASCII.ligar(r);r.scrollIntoView()});
document.addEventListener('click',e=>{if(!e.target.closest('.busca'))sug.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sug.hidden=true});
det.addEventListener('change',e=>{if(e.target.dataset.i&&atual){feitos[atual][e.target.dataset.i]=e.target.checked;conta(P[atual])}});
det.addEventListener('click',async e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=b.previousElementSibling;
 try{await navigator.clipboard.writeText(c.textContent);b.textContent=_('Copiado')}catch{getSelection().selectAllChildren(c);b.textContent=_('Selecionado')}
 setTimeout(()=>b.textContent=_('Copiar'),1600)});
addEventListener('hashchange',rota);
addEventListener('claude:export',e=>{if(!atual)e.detail.setRows('#lista',PROBLEMAS.map(p=>({[_('Área')]:AREAS[p.area][0],[_('Problema')]:p.titulo,[_('Sintoma')]:p.sintoma,[_('Causas')]:p.causas.join('; '),[_('Passos')]:p.passos.map(s=>s.cmd?s.cmd+' → '+s.serve:s).join(' | '),[TR.ui?_('Fonte da solução'):'Fonte']:FONTES[p.fonte]?.url||''})))});
const h=window.claude?.hot;h?.snapshot?.(()=>({q:q.value,feitos,abertas,pino}));
const ini=d=>{q.value=d?.q||'';feitos=d?.feitos||{};abertas=d?.abertas||{};desenhaAreas();ligar(PINOS[d?.pino]?d.pino:0);revelar();rota()};
// troca de idioma: recarrega no mesmo lugar, com os passos marcados e a busca
document.querySelector('.linguas').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
 try{sessionStorage.setItem('troca',JSON.stringify({q:q.value,feitos,abertas,pino,r:scrollY/document.documentElement.scrollHeight}))}catch{}
 const u=new URL(location.href);u.searchParams.set('lang',new URL(a.href).searchParams.get('lang'));location.replace(u)});
let troca=null;try{troca=JSON.parse(sessionStorage.getItem('troca'));sessionStorage.removeItem('troca')}catch{}
h?.ready?h.ready(d=>ini(d||troca)):ini(h?.data||troca);
if(troca)scrollTo(0,troca.r*document.documentElement.scrollHeight);
}
