// Entrada: o sol nasce, duas peças de encaixe tentam do lado errado, uma vira, encaixam, a força corre, o monitor sorri e o nome se forma.
// É uma cena do motor ASCII em tela cheia, com fundo de papel célula a célula: no fim cada uma some e mostra o site. Passa uma vez por aba; clique ou tecla pula.
{
const raiz=document.documentElement,O=ASCII.oficina,{lim,fase,suave,para,cai}=O;
const T={sol:.05,desce:.45,bate:1.05,vira:1.25,pronta:1.6,encaixa:1.95,liga:2.3,chuva:2.6,nome:2.75,some:4.2,fim:4.95};
const KANA='アキドピ一三川木林森花組';

ASCII.CENAS.entrada=(q,t)=>{
 const W=q.C/2,H=q.L,alto=H>W*.9,S=alto?Math.min(W/19,H/44):Math.min(W/42,H/40),cx=W/2,solY=H*(alto?.4:.41),r=Math.min(W*.44,H*.36);
 q.b.fill('p');
 // tremor nas duas batidas
 let dx=0,dy=0;for(const[a,f]of[[T.bate,.9],[T.encaixa,1.4]]){const d=t-a;if(d>=0&&d<.3){const k=f*(1-d/.3);dx=Math.sin(d*85)*k;dy=Math.cos(d*70)*k*.5}}
 const tinta=(c,fn,o)=>O.tinta(q,c,g=>{g.translate(dx,dy);fn(g)},o);
 // sol: nasce no horizonte e se junta a partir de letras soltas
 const s=para(fase(t,T.sol,.95)),pulso=t>T.encaixa?Math.max(0,1-(t-T.encaixa)/.5):0;
 if(s>0)tinta('a',g=>O.sol(g,cx,solY+(1-s)*H*.5,r*(1+pulso*.07),t),{luz:(x,y)=>{const n=Math.sin(x*12.9898+y*78.233)*43758.5453,z=n-Math.floor(n);return z<s*1.25-.2?1-.25*pulso*z:0}});
 // monitor embaixo
 const ms=S*(alto?.95:.92),my=Math.min(solY+r*(alto?.72:.5),H-15.6*ms-1),sobe=(1-para(fase(t,.35,1)))*(H-my+3),aceso=fase(t,T.liga,T.liga+.14);
 tinta('k',g=>{g.translate(cx-8*ms,my+sobe);g.scale(ms,ms);O.monitor(g,0,0);
  if(aceso===0)O.rosto(g,8,5.9,'x',{l:.6});else if(aceso<1)O.ret(g,8-6.5*aceso,5.5,13*aceso,.7,1);else O.rosto(g,8,5.9,'feliz',{l:.75})});
 const foto=()=>[q.c.slice(),q.k.slice()],volta=([c,k])=>{q.c=c;q.k=k},limpo=foto();
 // peças: a da direita vem de cabeça para baixo, bate, gira e entra
 const e=S*(alto?1.02:1.3),y0=solY-2.3*e-(alto?r*.25:r*.28),desce=(1-para(fase(t,T.desce,.85)))*(y0+8*e);
 let vao=5;if(t<T.bate)vao=5-2.2*cai(fase(t,.82,T.bate));else if(t<T.pronta)vao=2.8+2.6*para(fase(t,T.bate,T.vira));else vao=5.4*(1-cai(fase(t,T.pronta+.05,T.encaixa)));
 const giro=Math.cos(Math.PI*(1-suave(fase(t,T.vira,T.pronta)))),junta=t>=T.encaixa;
 for(const d of[-1,1]){
  const x=cx+d*vao*e*.55,y=y0-desce,m=d<0?x-3.7*e:x+3.7*e;
  // fio: sobe até sair da tela e, depois do encaixe, leva a força
  tinta('k',g=>{for(const f of[-.9,0,.9])O.fio(g,[[m+f*e+d*.6*e,y+.4],[m+f*e+d*1.2*e+Math.sin(t*3+f)*.4,y-6*e],[m+(f*1.5+d*3)*e,y-9*e],[m+(f*2+d*4)*e,-3]],alto?.38:.5)});
  tinta('k',g=>{g.translate(x,y+2.3*e);g.scale(e,d>0?e*(Math.abs(giro)<.08?.08:giro):e);g.translate(d<0?-7.4+1.2:-1.2,-2.3);(d<0?O.espiga:O.rasgo)(g,d<0?.06:.5,.42)})}
 // x do lado errado
 if(t>T.bate&&t<T.pronta-.1){const u=para(fase(t,T.bate,T.bate+.12))*1.7*e,y=y0+2.3*e;tinta('a',g=>{for(const k of[-1,1]){O.reta(g,cx-u,y-u*k,cx+u,y+u*k,1.5*Math.min(1,e*.8),0);O.reta(g,cx-u,y-u*k,cx+u,y+u*k,.8*Math.min(1.2,e*.8))}})}
 // estalo: raios que abrem
 const k=t-T.encaixa;if(k>=0&&k<.42)tinta('o',g=>{const y=y0+2.3*e;for(let i=0;i<18;i++){const a=i/18*Math.PI*2+.1,d=5*e+k*34*e,l=(4-k*8)*e;if(Math.abs(Math.sin(a))<.25&&k<.1)continue;O.reta(g,cx+Math.cos(a)*d,y+Math.sin(a)*d*.8,cx+Math.cos(a)*(d+l),y+Math.sin(a)*(d+l)*.8,.5)}});
 // força descendo do encaixe ao monitor
 const f=fase(t,T.encaixa+.04,T.liga);if(f>0&&t<T.liga+.25){const a=y0+4.7*e,b=my;tinta('o',g=>{const y=a+(b-a)*f,z=[];for(let i=0;i<=8;i++)z.push([cx+(i%2?1:-1)*(i&&i<8?.9:0)*e,a+(y-a)*i/8]);g.beginPath();z.forEach(p=>g.lineTo(...p));g.lineWidth=1.3;g.strokeStyle='#fff';g.stroke();g.lineWidth=.6;g.strokeStyle='#000';g.stroke()})}
 // chuva de katakana: cada coluna cai e, onde passa, o nome fica
 const lw=W*(alto?.94:.8),lh=Math.min(lw/28.2*(lw<45?2.3:1.5)*7,H*.34),lx=cx-lw/2,ly=Math.round(solY-lh*(alto?.62:.66));
 if(t>T.chuva){
  const frente=x=>{const n=ASCII.sorte((x>>1)*14+3)();return(t-T.chuva-n*.4)*H*(1.25+n*.6)},velho=foto();
  volta(limpo);O.letreiro(q,lx,ly,lw,lh,9,(t-T.nome-.6)*3.4,alto?.55:.9);
  for(let x=0;x<q.C;x++)for(let y=Math.max(0,Math.ceil(frente(x)));y<H;y++){const i=y*q.C+x;q.c[i]=velho[0][i];q.k[i]=velho[1][i]}
  for(let c=0;c<q.C>>1;c++)if(c%3===0||c>lx&&c<lx+lw&&c%2===0){const y=Math.floor(frente(c*2));for(let j=0;j<8;j++)if(y-j>=0&&y-j<H)q.um(c*2,y-j,KANA[(c*5+(y-j)*3)%KANA.length],j<1?'a':j<4?'k':'f')}
  if(t>T.nome+.75){const x=Math.min(q.C-9,Math.round((lx+lw)*2)-7),y=Math.round(ly+lh)-(alto?0:2),n=alto?1:3;for(let j=0;j<n;j++)q.p(x,y+j,n>1&&j!==1?'        ':' キード ','p','a')}
 }
 // dissolve letra por letra: do nome para fora
 const z=fase(t,T.some,T.fim);if(z>0)for(let y=0;y<H;y++)for(let x=0;x<q.C;x++){const i=y*q.C+x,n=Math.sin(x*12.9898+y*78.233)*43758.5453,m=n-Math.floor(n),d=Math.hypot((x/2-cx)/W,(y-solY)/H)*1.1,o=z*1.75-(1-Math.min(1,d))*.62-m*.1-m*.3;
  if(o>.0){if(o<.12&&m>.45){if(q.c[i]===' ')q.um(x,y,'.:+*'[(m*97|0)%4],'f')}else{if(q.c[i]===''&&x)q.c[i-1]=' ';q.c[i]=' ';q.b[i]=''}}}
};

function tocar(){
 if(document.getElementById('entrada'))return;
 const caixa=document.createElement('div'),cv=document.createElement('canvas'),b=document.createElement('button');caixa.id='entrada';b.type='button';b.textContent='Pular';
 cv.dataset.cena='entrada';cv.dataset.fs='16';cv.setAttribute('aria-hidden','true');caixa.append(cv,b);
 let quadro,inicio=null,ult=-1,acabou=false;
 // largura e altura em células inteiras, para não sobrar fresta na borda
 const medir=()=>{const f=innerWidth<821?6:8;cv.style.cssText=`display:block;max-width:none;width:${Math.ceil(innerWidth/f)*f}px;height:${Math.ceil(innerHeight/f/2)*f*2}px`;ASCII.medir(cv)};
 const fim=()=>{if(acabou)return;acabou=true;cancelAnimationFrame(quadro);removeEventListener('resize',medir);removeEventListener('keydown',fim);caixa.remove();raiz.classList.remove('entrando')};
 const passo=agora=>{if(acabou)return;inicio??=agora;const t=(agora-inicio)/1000;if(t>=T.fim)return fim();
  if(t-ult>=.04){ult=t;caixa.style.background=t<T.some?'var(--a-papel)':'none';try{ASCII.pintar(cv,t)}catch(e){fim();throw e}}
  quadro=requestAnimationFrame(passo)};
 caixa.style.background='var(--a-papel)';document.body.prepend(caixa);raiz.classList.add('entrando');medir();
 addEventListener('resize',medir);addEventListener('keydown',fim);caixa.addEventListener('click',fim);
 // começa com a fonte pronta, ou em 300 ms com a que houver
 const ja=()=>{if(!quadro&&!acabou)quadro=requestAnimationFrame(passo)};
 Promise.race([document.fonts.load('500 16px "M PLUS 1 Code"','aア'),new Promise(r=>setTimeout(r,300))]).then(ja,ja);
}

document.addEventListener('click',e=>{if(e.target.closest('#rever')){location.hash='inicio';scrollTo(0,0);tocar()}});
let vista=false;try{vista=sessionStorage.getItem('entrada')}catch{}
if(!vista&&(!location.hash||location.hash==='#inicio')&&!ASCII.quieto.matches&&!new URLSearchParams(location.search).has('t')){try{sessionStorage.setItem('entrada','1')}catch{}tocar()}
}
