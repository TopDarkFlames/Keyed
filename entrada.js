// Entrada: duas mãos fecham um encaixe japonês, o sol nasce atrás do torii, o nome cai, o sol vira a ventoinha e o PC se monta no site.
// É uma cena de fotos.js em tela cheia. Passa uma vez por aba; clique, tecla ou "Pular" encerra.
{
const raiz=document.documentElement,{lim,fase,para,cai,CENAS}=FOTO,T={junta:1.25,torii:1.9,nome:2.3,pc:3.45,some:4.75,fim:5.5};
let tmp;
CENAS.entrada={f:['junta1','junta2','torii'],tela:1,n:[0,1],pinta(g,w,h,t,e,[a,b,c]){
 if(e<T.torii+.5){ // o encaixe
  const k=Math.max(w/a.width,h/a.height)*(w<h?1.05:.98)*(1+e*.03),J=(i,x,y,o)=>{g.globalAlpha=o;g.drawImage(i,w*.5-i.width*k*.53+x,h*.52-i.height*k*.5+y,i.width*k,i.height*k);g.globalAlpha=1},d=e-T.junta,s=1-fase(e,T.torii,T.torii+.4);
  if(d<0)J(a,(1-para(lim(e/1)))*-w*.1,0,1);else{const z=d<.35?(1-d/.35)*w*.012:0;J(b,Math.sin(d*95)*z,Math.cos(d*80)*z,s);
   if(d<.5){g.strokeStyle='#e2391f';g.lineWidth=w*.014*(1-d/.5);for(let i=0;i<22;i++){const q=i/22*6.283,r=w*(.05+d*.75),l=w*.07*(1-d/.5);g.beginPath();g.moveTo(w*.53+Math.cos(q)*r,h*.5+Math.sin(q)*r);g.lineTo(w*.53+Math.cos(q)*(r+l),h*.5+Math.sin(q)*(r+l));g.stroke()}}}}
 if(e>T.torii){ // o torii, no mesmo lugar em que vai ficar na página
  tmp??=document.createElement('canvas');tmp.width=c.width;tmp.height=c.height;CENAS.abre.pinta(tmp.getContext('2d'),c.width,c.height,t,(e-T.torii)*1.5,[c]);
  // o sol nasce inteiro na tela, depois corre e encolhe até o lugar exato da ventoinha da frente
  const H=document.querySelector('[data-foto=pc]'),r=H?.getBoundingClientRect(),q=w/innerWidth;
  if(r?.width){const V=PC3D.ventoinha(r.width,r.height),vx=(r.left+V.x)*q,vy=(r.top+V.y)*q,x=w<h?vx:w*.7,y=w<h?vy:h*.47,L=Math.max(x,w-x)*2.02*(w<h?1.5:1),k=para(fase(e,T.pc,T.pc+.75)),o=fase(e,T.torii,T.torii+.5),raio=L*.118,rv=V.r*q;
   g.globalAlpha=o*(1-fase(e,T.pc,T.pc+.45));g.drawImage(tmp,x-L/2,y-L*c.height/c.width*.45,L,L*c.height/c.width);
   if(e<T.some)H._pronto=0;else if(!H._pronto){H._pronto=1;H._t0=t-9;FOTO.pintar(H,t)} // o PC de baixo fica igual ao de cima antes de dissolver
   if(e>T.pc){g.globalAlpha=1-fase(e,T.pc+.75,T.pc+1.05);g.fillStyle='#e2391f';g.beginPath();g.ellipse(x+(vx-x)*k,y+(vy-y)*k,(raio+(rv-raio)*k)*(1-.42*k),raio+(rv-raio)*k,0,0,7);g.fill();
    const a=para(fase(e,T.pc+.45,T.pc+1.2));if(a>0){const cw=(H._cw||4)*r.width/H.width,ch=(H._ch||8)*r.height/H.height;g.globalAlpha=fase(e,T.pc+.45,T.pc+.85);g.globalCompositeOperation='lighten';g.drawImage(PC3D.pinta(Math.ceil(r.width/cw),Math.ceil(r.height/ch),cw,ch,t,{montado:a,pose:0}),r.left*q,r.top*q,r.width*q,r.height*q);g.globalCompositeOperation='source-over'}}}
  g.globalAlpha=1}
 if(e>T.nome&&e<T.pc+.4){g.globalAlpha=1-fase(e,T.pc,T.pc+.4);const px=Math.min(w*.25,h*.5),L=[...'KEYED'],f=`600 ${px}px "Shippori Mincho"`;g.font=f;const W=L.map(l=>g.measureText(l).width),S=W.reduce((x,y)=>x+y);let x=(w-S)/2;
  L.forEach((l,i)=>{const d=cai(lim((e-T.nome-i*.11)/.38)),q=e-T.nome-i*.11-.38,y=h*.5-(1-d)*h*.9-(q>0?Math.abs(Math.sin(q*14))*h*.05*Math.max(0,1-q*3):0);g.lineWidth=px*.13;g.strokeStyle='#000';g.lineJoin='round';g.textAlign='left';g.textBaseline='middle';g.font=f;g.strokeText(l,x,y);g.fillStyle='#fff';g.fillText(l,x,y);x+=W[i]});g.globalAlpha=1}
}};
let caixa=null;
function fecha(){if(!caixa)return;caixa.remove();caixa=null;raiz.classList.remove('entrando')}
function abre(){
 if(caixa)return;caixa=document.createElement('div');caixa.id='entrada';const c=document.createElement('canvas'),b=document.createElement('button');b.type='button';b.textContent=_('Pular');c.dataset.foto='entrada';c.dataset.fs='11';c.dataset.fsm='8';c.setAttribute('aria-hidden','true');c._some=0;caixa.append(c,b);document.body.append(caixa);raiz.classList.add('entrando');caixa.onclick=fecha;
 const minha=caixa,limite=setTimeout(()=>{if(!c._i&&caixa===minha)fecha()},2500); // rede lenta: não segura a página
 FOTO.prepara(c).then(()=>{clearTimeout(limite);if(!c._i)return minha===caixa&&fecha();const t0=performance.now()/1000;let ult=0;
  (function q(ms){if(caixa!==minha)return;const e=performance.now()/1000-t0;if(e>=T.fim)return fecha();if(ms-ult>38){ult=ms;c._t0=FOTO.agora()-e;c._some=e<T.some?0:fase(e,T.some,T.fim)*1.2;FOTO.pintar(c,FOTO.agora())}requestAnimationFrame(q)})(0)});
}
addEventListener('keydown',e=>{if(caixa&&!['Tab','Shift','Control','Alt','Meta'].includes(e.key))fecha()});
document.addEventListener('click',e=>{if(e.target.id==='rever'){scrollTo(0,0);abre()}});
let viu=false;try{viu=!!sessionStorage.getItem('entrada');sessionStorage.setItem('entrada','1')}catch{}
if(!viu&&!FOTO.quieto.matches&&(!location.hash||location.hash==='#inicio')&&!new URLSearchParams(location.search).has('t'))abre();
}
