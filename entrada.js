// Entrada em pixel art: o conector tenta do lado errado, vira, encaixa e o PC acorda.
// Tudo é desenhado aqui, em um canvas pequeno ampliado. Passa uma vez por visita; clique ou tecla pula.
{
const raiz=document.documentElement;
const T={bate:.95,vira:1.2,encaixa:1.95,liga:2.1,letras:2.35,some:3.95,fim:4.55};
const K='#0f1012',COR=['#ea3a34','#ff8f24','#ffc400','#2fb170','#4d8bff'],SOMBRA=['#a81f22','#c25f0c','#c98f00','#1b7a4a','#2559c4'];
const LETRA={K:'10001 10010 10100 11000 10100 10010 10001',E:'11111 10000 10000 11110 10000 10000 11111',Y:'10001 10001 01010 00100 00100 00100 00100',D:'11110 10001 10001 10001 10001 10001 11110'};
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
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const caixote=(x,y,w,h,c,luz,sombra)=>{R(x-1,y-1,w+2,h+2,K);R(x,y,w,h,c);R(x,y,w,1,luz);R(x,y,1,h,luz);R(x,y+h-1,w,1,sombra);R(x+w-1,y,1,h,sombra)};
 const disco=(cx,cy,r,f)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6){g.fillStyle=f(x,y);g.fillRect(cx+x,cy+y,1,1)}};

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
 function torre(x,by,t){
  const y=by-66,on=t>T.liga;
  caixote(x,y,54,64,'#2b2e35','#4a4e57','#1a1c21');R(x+3,by-2,8,2,K);R(x+43,by-2,8,2,K);
  R(x+4,y+4,37,56,K);R(x+5,y+5,35,54,on?'#1f8f5a':'#12402c');
  const tr=on?'#5fe3a0':'#1b5a3f';for(let k=0;k<5;k++){R(x+8+k*3,y+44,1,10-k*2,tr);R(x+8+k*3,y+54-k*2,14,1,tr)}
  for(let k=0;k<3;k++){R(x+30+k*3,y+9,2,17,on?COR[(k+(t*6|0))%5]:'#0c241a');R(x+30+k*3,y+24,2,2,on?'#ffe48a':'#4c4a30')}
  R(x+7,y+34,30,7,K);R(x+8,y+35,28,5,on?'#5a606b':'#2b2e35');R(x+8,y+38,28,1,on?'#4d8bff':'#1c1e23');
  const giro=on?t*13:0;disco(x+17,y+18,9,(a,b)=>{const r=Math.hypot(a,b);if(r>8.2)return K;if(r<2.2)return on?'#ffc400':'#4a4e57';return Math.floor((Math.atan2(b,a)+Math.PI+giro+r*.12)/(Math.PI/3))%2?(on?'#d5dae0':'#5a606b'):'#1a1c21'});
  R(x+45,y+6,5,5,K);R(x+46,y+7,3,3,on?'#fff':'#5a606b');R(x+46,y+14,3,1,on?((t*10|0)%3?'#ea3a34':'#7d1a1a'):'#1a1c21');
  for(let k=0;k<7;k++)R(x+45,y+22+k*5,6,2,'#1a1c21');
  // soquete no topo, com a fenda da trava do lado direito
  R(x+5,y-9,42,9,K);R(x+7,y-7,38,6,'#3b3f48');R(x+36,y-9,7,7,'#ffc400');R(x+36,y-9,1,7,K);R(x+42,y-9,1,7,K);
 }
 function monitor(x,by,t){
  const y=by-50,on=t>T.liga+.12;
  R(x+20,by-9,16,6,K);R(x+21,by-9,14,5,'#b9bec6');caixote(x+12,by-4,32,3,'#d5dae0','#fff','#8b93a0');
  caixote(x,y,56,41,'#e9edf1','#fff','#a4abb6');R(x+5,y+4,46,29,K);
  R(x+44,y+36,6,2,on?'#2fb170':'#8b93a0');R(x+6,y+36,3,1,'#a4abb6');R(x+11,y+36,3,1,'#a4abb6');
  const abre=fase(t,T.liga+.12,T.liga+.3);
  if(!on){ // apagado: olhos em x
   for(const ex of[15,33])for(let k=0;k<5;k++){R(x+ex+k,y+11+k,1,1,'#3b3f48');R(x+ex+4-k,y+11+k,1,1,'#3b3f48')}
   R(x+22,y+25,12,1,'#3b3f48');return}
  const h=Math.max(1,Math.round(27*abre));R(x+6,y+5+(27-h)/2,44,h,abre<1?'#fff':'#0f4fc9');
  if(abre<1)return;
  for(let k=0;k<27;k+=3)R(x+6,y+5+k,44,1,'#1a5be0');
  const pisca=(t*10|0)%17===0;
  for(const ex of[15,35])pisca?R(x+ex,y+14,6,1,'#fff'):(R(x+ex,y+10,6,8,'#fff'),R(x+ex+3,y+11,2,3,'#0f4fc9'));
  R(x+20,y+22,2,2,'#fff');R(x+34,y+22,2,2,'#fff');R(x+22,y+24,12,2,'#fff');R(x+24,y+26,8,2,'#ff8f8a');
 }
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
   for(let r=-1;r<=h;r++){const k=r<q?q-r:0,b=Math.max(0,k);R(x-1+b,y+r,lw+2-2*b,1,K);if(r>=0&&r<h){const kk=r<q?q-r:0;R(x+kk,y+r,lw-2*kk,1,r===0?'#fff':r>h-3?SOMBRA[i]:c)}}
   LETRA[l].split(' ').forEach((linha,r)=>[...linha].forEach((v,k)=>{if(+v)R(x+5+k*2,y+6-achata+r*2,2,2,K)}));
   faiscas(x+lw/2,ly+26,t,a+.24,7,['#fff',c],55);
  });
 }
 function desenha(t){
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
