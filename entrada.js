// Entrada em pixel art: o conector tenta do lado errado, vira, encaixa e o PC acorda.
// Tudo é desenhado aqui, em um canvas pequeno ampliado. Passa uma vez por visita; clique ou tecla pula.
{
const raiz=document.documentElement;
const T={bate:.95,vira:1.2,encaixa:1.95,liga:2.1,letras:2.35,some:3.95,fim:4.55};
const K='#0f1012',{FIO:COR,SOMBRA}=ARTE;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),fase=(t,a,b)=>lim((t-a)/(b-a)),cai=x=>x*x,para=x=>1-(1-x)**3;

function tocar(){
 if(document.getElementById('entrada'))return;
 const cv=document.createElement('canvas'),g=cv.getContext('2d');if(!g)return;
 const caixa=document.createElement('div');caixa.id='entrada';caixa.innerHTML='<button type="button">Pular</button>';caixa.prepend(cv);cv.setAttribute('aria-hidden','true');
 document.body.prepend(caixa);raiz.classList.add('entrando');
 let W,H,p,quadro,inicio=null,acabou=false;
 const medir=()=>{const w=innerWidth,h=innerHeight;p=Math.max(1,Math.floor(Math.min(w/(w<700?126:230),h/150)));W=cv.width=Math.ceil(w/p);H=cv.height=Math.ceil(h/p);cv.style.width=W*p+'px';cv.style.height=H*p+'px'};
 const fim=()=>{if(acabou)return;acabou=true;cancelAnimationFrame(quadro);removeEventListener('resize',medir);removeEventListener('keydown',fim);caixa.remove();raiz.classList.remove('entrando')};
 const{R,caixote,disco}=ARTE;
 function parede(by){
  R(0,0,W,H,'#ffc400');
  for(let y=4;y<by;y+=8)for(let x=4+(y/8%2|0)*4;x<W;x+=8)R(x,y,1,1,'#e3a900');
  for(let x=0;x<W;x+=2){R(x+(by&1),by-7,1,1,'#e3a900');R(x,by-5,1,1,'#e3a900');R(x+1,by-4,1,1,'#e3a900')}
  R(-6,by-3,W+12,3,'#e3a900');
  const c='#d39a00',e=Math.round(W/2-92),d=Math.round(W/2+76),y=by-74;
  if(W>200){ // ferramentas na parede: chave de fenda, alicate e chave de boca
   R(e,y,5,15,c);R(e+1,y-1,3,1,c);R(e+2,y+15,1,16,c);R(e+1,y+30,3,3,c);
   R(e+13,y,3,11,c);R(e+20,y,3,11,c);R(e+14,y+10,8,6,c);R(e+12,y+16,3,17,c);R(e+21,y+16,3,17,c);
   R(d,y+2,4,8,c);R(d+8,y+2,4,8,c);R(d+1,y+8,10,5,c);R(d+4,y+13,4,18,c);R(d+2,y+29,8,6,c);R(d+5,y+31,2,2,'#ffc400');
   R(d+19,y,8,8,c);R(d+22,y+8,2,22,c);R(d+20,y+28,6,2,c);
  }
 }
 function bancada(by){
  R(-6,by,W+12,H-by+6,K);R(-6,by,W+12,2,'#4a4e57');R(-6,by+2,W+12,1,'#26282d');
  for(let x=Math.round(W/2)-132;x<W;x+=44){if(x+40<0)continue;R(x,by+9,40,13,'#1c1e23');R(x,by+9,40,1,'#30333a');R(x+15,by+14,10,2,'#ffc400')}
 }
 const torre=(x,by,t)=>ARTE.torre(x,by,t,t>T.liga);
 const monitor=(x,by,t)=>{const a=fase(t,T.liga+.12,T.liga+.3);ARTE.monitor(x,by,a>0,(x,y)=>{
  if(!a)return ARTE.olhosX(x,y);if(a===1)return ARTE.feliz(x,y,t);const h=Math.max(1,Math.round(27*a));R(x,y+(27-h)/2,44,h,'#fff')})};
 function conector(cx,y,giro,t,chega){
  for(let i=0;i<5;i++){ // fios, da peça até o alto da tela
   const o=(i-2)*6;for(let yy=Math.round(y)+1;yy>-2;yy--){const s=(y-yy)/60,fx=Math.round(cx+o*(1+s*.55)+Math.sin(s*2.4+t*3+i*.5)*Math.min(3,s*3)*(t<T.encaixa?1:.4));
    const pulso=t>T.encaixa&&(yy-t*150+i*9)%46<-38;R(fx-2,yy,5,1,K);R(fx-1,yy,3,1,pulso?'#fff':COR[i]);R(fx-1,yy,1,1,pulso?'#fff':SOMBRA[i])}}
  const c=Math.cos(giro*Math.PI),w=Math.max(4,Math.round(38*Math.abs(c))),x=Math.round(cx-w/2),lado=c>0?-1:1;
  caixote(x,y,w,13,'#f3f1e6','#fff','#bdb8a2');R(x+1,y+7,w-2,1,'#d8d3bf');
  if(w>14)for(let k=0;k<6;k++){const dx=x+w*(k+.5)/6-2;R(dx-1,y+13,6,5,K);R(dx,y+13,4,4,k%2?'#e4dfcc':'#f3f1e6')}
  const tx=cx+lado*w*.38-2.5;R(tx-1,y+3,7,17,K);R(tx,y+4,5,15,'#fff');R(tx+3,y+4,2,15,'#d8d3bf');
 }
 function faiscas(cx,cy,t,t0,n,cores,forca){
  const d=t-t0;if(d<0||d>.65)return;
  for(let i=0;i<n;i++){const a=Math.PI*(1.02+.96*((i*.618)%1)),v=forca*(.55+.45*((i*.37)%1)),x=cx+Math.cos(a)*v*d,y=cy+Math.sin(a)*v*d+150*d*d,s=d<.3?2:1;if(d<.65-(i%4)*.07){R(x,y,s,s,cores[i%cores.length])}}
 }
 function letras(ly,t){
  const lw=20,passo=22,x0=Math.round(W/2-(passo*5-2)/2);
  [...'KEYED'].forEach((l,i)=>{
   const a=T.letras+i*.12,d=t-a;if(d<0)return;
   let y=d<.24?ly-(ly+34)*(1-cai(d/.24)):ly-Math.abs(Math.sin((d-.24)*13))*6*Math.max(0,1-(d-.24)*2.6),achata=d>.24&&d<.32?3:0;
   y=Math.round(y);const x=x0+i*passo,c=COR[i],h=26-achata;y+=achata;const q=i%2?0:4;
   for(let r=-1;r<=h;r++){const b=Math.max(0,r<q?q-r:0);R(x-1+b,y+r,lw+2-2*b,1,K)}
   ARTE.letra(l,x,y,1,i,achata);
   faiscas(x+lw/2,ly+26,t,a+.24,7,['#fff',c],55);
  });
 }
 function desenha(t){
  ARTE.usar(g);
  const by=Math.round(H*(H>190?.7:.83)),grupo=Math.round(W/2-59),tx=grupo,cx=tx+26,topo=by-66-9;
  let dx=0,dy=0;for(const[t0,f]of[[T.bate,2],[T.encaixa,4]]){const d=t-t0;if(d>=0&&d<.28){const a=Math.ceil(f*(1-d/.28));dx=(t*24|0)%2?a:-a;dy=(t*24|0)%3?a>>1:0}}
  g.setTransform(1,0,0,1,0,0);R(0,0,W,H,'#ffc400');g.setTransform(1,0,0,1,dx,dy);
  parede(by);bancada(by);torre(tx,by,t);monitor(tx+62,by,t);
  const errado=topo-20,certo=topo-13;let y,giro=0;
  if(t<T.bate)y=-34+(errado+34)*cai(fase(t,.2,T.bate));
  else if(t<T.vira)y=errado-16*para(fase(t,T.bate,T.vira));
  else if(t<1.7){y=errado-16;giro=para(fase(t,T.vira,1.55))}
  else{giro=1;const a=fase(t,1.7,T.encaixa);y=a<.4?errado-16-5*(a/.4):errado-21+(certo-errado+21)*cai((a-.4)/.6)}
  // raios do encaixe, atrás da peça
  const r=t-T.encaixa;if(r>=0&&r<.3)for(let i=0;i<14;i++){const a=i/14*Math.PI*2;for(let k=14+r*150;k<26+r*190;k+=2)R(cx+Math.cos(a)*k,topo+Math.sin(a)*k*.8,2,2,'#fff')}
  conector(cx,y,giro,t);
  faiscas(cx-14,topo,t,T.bate,12,['#ea3a34',K],90);faiscas(cx,topo,t,T.encaixa,30,['#fff','#ffe48a','#ff8f24','#4d8bff'],150);
  if(t>T.bate&&t<T.vira+.12)for(let k=0;k<9;k++){const X=cx+30,Y=topo-24;R(X+k-1,Y+k,4,1,K);R(X+8-k-1,Y+k,4,1,K);R(X+k,Y+k,2,1,'#ea3a34');R(X+8-k,Y+k,2,1,'#ea3a34')}
  letras(topo-39,t);
  g.setTransform(1,0,0,1,0,0);
  const s=fase(t,T.some,T.fim);if(s>0){const b=5,cols=Math.ceil(W/b);for(let j=0;j*b<H;j++)for(let i=0;i<cols;i++){const ordem=(BAYER[(j%4)*4+i%4]/16)*.45+(1-j*b/H)*.55;if(ordem<s*1.02)g.clearRect(i*b,j*b,b,b)}}
 }
 const passo=agora=>{inicio??=agora;const t=(agora-inicio)/1000;if(t>=T.fim)return fim();
  try{desenha(Math.floor(t*30)/30)}catch(e){fim();throw e}
  if(!acabou)quadro=requestAnimationFrame(passo)};
 medir();addEventListener('resize',medir);addEventListener('keydown',fim);caixa.addEventListener('click',fim);
 desenha(0);quadro=requestAnimationFrame(passo);
}

document.addEventListener('click',e=>{if(e.target.closest('#rever')){location.hash='inicio';scrollTo(0,0);tocar()}});
let vista=false;try{vista=sessionStorage.getItem('entrada')}catch{}
if(!vista&&(!location.hash||location.hash==='#inicio')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){try{sessionStorage.setItem('entrada','1')}catch{}tocar()}
}
