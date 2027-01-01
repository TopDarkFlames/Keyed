// O farol que procura o cursor e emite sinal; o Fuji que é impresso de novo, cor por cor, como xilogravura de verdade.
{
const {CENAS,ponto,lim,fase,para,disco,quieto}=FOTO,{sin,cos,PI,exp,max,min,atan2,round}=Math;
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// passo de tempo limitado: a aba pode voltar do segundo plano com um salto grande
const passo=(s,t)=>{const d=max(0,min(.1,t-s.ult));s.ult=t;return d};

// ---------- rede: farol ----------
const LX=.711,LY=.19,AZUL='#2452ee',farol={ult:0,ang:null,mira:0,sinais:[]};let noite;
function anoitece(a,w,h){noite=tela(w,h);const g=noite.getContext('2d');g.drawImage(a,0,0,w,h);g.globalCompositeOperation='multiply';
 const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#858585');q.addColorStop(.4,'#8a8a8a');q.addColorStop(.62,'#dadada');g.fillStyle=q;g.fillRect(0,0,w,h)}
const sinal=(g,x,y,r,esp,ab)=>{g.lineWidth=esp;for(const c of[0,PI]){g.beginPath();g.arc(x,y,r,c-ab,c+ab);g.stroke()}};
const rede=CENAS.rede;rede.foco=[.6,.36]; // no quadro largo, a lanterna precisa aparecer
rede.pinta=(g,w,h,t,e,[a],c)=>{if(noite?.width!==w||noite.height!==h)anoitece(a,w,h);
 const X=w*LX,Y=h*LY,p=quieto.matches?null:ponto(c),T=quieto.matches?0:t;
 const alvo=p?atan2(p[1]*h-Y,p[0]*w-X):PI-.42-.36*sin(T*.7);
 if(quieto.matches)farol.ang=alvo;else{const d=passo(farol,t),v=alvo-(farol.ang??=alvo);farol.ang+=atan2(sin(v),cos(v))*(1-exp(-d*6));farol.mira+=(!!p-farol.mira)*(1-exp(-d*4))} // pelo caminho mais curto
 g.drawImage(noite,0,0,w,h);
 // procurando, o facho é largo e fraco; quando acha o cursor, fecha e fica forte
 const A=farol.ang,F=farol.mira,ab=.18-.06*F,L=w*1.1,cone=b=>{g.beginPath();g.moveTo(X+sin(A)*9,Y-cos(A)*9);g.lineTo(X+cos(A-b)*L,Y+sin(A-b)*L);g.lineTo(X+cos(A+b)*L,Y+sin(A+b)*L);g.lineTo(X-sin(A)*9,Y+cos(A)*9);g.closePath()};
 // a foto clara só aparece dentro do facho, e a névoa o acende
 g.save();cone(ab);g.clip();g.drawImage(a,0,0,w,h);g.restore();
 const q=g.createRadialGradient(X,Y,0,X,Y,L);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.5,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,.1)');
 g.fillStyle=q;g.globalAlpha=.45+.25*F;cone(ab);g.fill();cone(ab*.57);g.fill();g.globalAlpha=1;
 farol.sinais=farol.sinais.filter(s=>t>=s&&t-s<2.6);g.strokeStyle=AZUL;g.lineCap='round';
 for(const s of farol.sinais)for(let i=0;i<3;i++){const k=(t-s-i*.2)/1.9;if(k>0&&k<1)sinal(g,X,Y,w*(.05+.5*k),w*.034*(1-k**4),.8*(1-k**5))}
 disco(g,X,Y,w*.03,'#fff')};
rede.clique=(x,y,t)=>{if(quieto.matches)return;const u=farol.sinais.at(-1);if(u===undefined||t-u>.6||t<u)farol.sinais.push(t)}; // cliques colados contam como um

// ---------- imp: Fuji ----------
// contorno do monte e da mata, medido na foto: o que fica fora dele é céu e corre
const MONTE=[0,.845,.06,.81,.13,.775,.2,.735,.27,.7,.34,.67,.385,.645,.43,.605,.48,.56,.53,.505,.58,.445,.625,.395,.66,.34,.69,.3,.72,.245,.74,.21,.762,.188,.818,.188,.835,.225,.86,.265,.885,.32,.92,.375,.96,.43,1,.475,1,1,0,1];
const SOBRA=110,FAIXA=8,TITULO=[.034,.078,.045,.232],ASSINA=[.098,.19,.03,.16],gravura={ult:0,dx:0,t0:-9};let cam,semLer;
function separa(a,w,h){const M=SOBRA,frente=tela(w,h),f=frente.getContext('2d',{willReadFrequently:true});
 f.save();f.beginPath();for(let i=0;i<MONTE.length;i+=2)f.lineTo(MONTE[i]*w,MONTE[i+1]*h);f.clip();f.drawImage(a,0,0,w,h);f.restore();
 const orig=tela(w,h),og=orig.getContext('2d',{willReadFrequently:true});og.drawImage(a,0,0,w,h);const O=og.getImageData(0,0,w,h).data,F=f.getImageData(0,0,w,h),D=F.data;
 // o azul da prússia desbotou em 190 anos: reforçado, ele vira letra azul
 for(let i=0;i<O.length;i+=4)if(O[i+2]>O[i]+14)for(const p of[O,D]){p[i]*=.5;p[i+1]*=.72;p[i+2]=min(215,p[i+2]*1.4)}
 const dentro=(x,y,[a,b,c,d])=>x>=a*w&&x<(a+c)*w&&y>=b*h&&y<(b+d)*h,lum=i=>O[i]*.3+O[i+1]*.59+O[i+2]*.11,monte=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)monte[i]=D[i*4+3]>127;
 const nova=(W,pinta)=>{const c=tela(W,h),g=c.getContext('2d'),m=g.createImageData(W,h);pinta(m.data);g.putImageData(m,0,0);return c};
 // céu inteiro, também atrás do monte, das letras e além das bordas: espelha a nuvem mais próxima
 const limpo=(x,y)=>x>=(y>h*.05&&y<h*.37?.135*w:6)&&x<w&&!monte[y*w+x],W=w+2*M,de=new Int32Array(W*h);
 const esq=new Int32Array(w),dir=new Int32Array(w); // em cada linha, o céu limpo mais próximo de cada lado
 for(let y=0;y<h;y++){for(let x=0,u=-1;x<w;x++)esq[x]=limpo(x,y)?u=x:u;for(let x=w-1,u=-1;x>=0;x--)dir[x]=limpo(x,y)?u=x:u;
  for(let X=0;X<W;X++){const x=X-M,k=lim(x,0,w-1),b=esq[k],d=dir[k];if(b<0&&d<0){de[y*W+X]=-1;continue}
   const s=d<0||b>=0&&x-b<d-x?b:d,q=lim(2*s-x,0,w-1);de[y*W+X]=(max(y,9)*w+(limpo(q,y)?q:s))*4}} // linhas de cima são margem do papel
 const ceu=nova(W,m=>{for(let i=0;i<de.length;i++)if(de[i]>=0){for(let k=0;k<3;k++)m[i*4+k]=O[de[i]+k];m[i*4+3]=255}});
 // título e assinatura são do papel, não do vento
 for(let y=0;y<h;y++)for(let x=0;x<w*.14;x++){const i=(y*w+x)*4;if(dentro(x,y,TITULO)||dentro(x,y,ASSINA)&&lum(i)<78){D[i]=O[i];D[i+1]=O[i+1];D[i+2]=O[i+2];D[i+3]=255}}f.putImageData(F,0,0);
 // traço: papel com o que é mais escuro que a vizinhança
 const traco=(c,W)=>{const s=c.getContext('2d').getImageData(0,0,W,h).data,b=tela(W,h),bg=b.getContext('2d');bg.filter='blur(5px)';bg.drawImage(c,0,0);const B=bg.getImageData(0,0,W,h).data;
  return nova(W,m=>{for(let i=0;i<m.length;i+=4)if(s[i+3]){const k=(B[i]*.3+B[i+1]*.59+B[i+2]*.11)*255/max(60,B[i+3])-(s[i]*.3+s[i+1]*.59+s[i+2]*.11),v=1-lim(k/26)*.72;m[i]=186*v;m[i+1]=181*v;m[i+2]=169*v;m[i+3]=s[i+3]}})};
 const letra=i=>{const x=i/4%w,y=i/4/w|0;return x<w*.14&&y<h*.37};
 const cor=azul=>nova(w,m=>{for(let i=0;i<m.length;i+=4)if(D[i+3]&&!letra(i)&&D[i+2]+4>D[i]===azul)for(let k=0;k<4;k++)m[i+k]=D[i+k]});
 const frenteT=traco(frente,w),q=frenteT.getContext('2d');q.filter='grayscale(1)';q.drawImage(frente,0,0,w*.14,h*.37,0,0,w*.14,h*.37);
 cam={w,h,ceu,frente,ceuT:traco(ceu,W),frenteT,azul:cor(true),verm:cor(false)}}
// nuvens em faixas: cada altura corre um pouco diferente, e as que tocam a mata quase não saem do lugar
const nuvens=(g,c,w,h,dx,dy=0)=>{for(let y=0;y<h*.86;y+=FAIXA)g.drawImage(c,SOBRA-dx*(.72+.28*sin(y*.045))*(1-fase(y/h,.56,.8)),y,w,FAIXA,0,y+dy,w,FAIXA)};
const rolar=(g,x,w,h,f)=>{if(x<=0)return;g.save();g.beginPath();g.rect(0,0,w*x,h);g.clip();f();g.restore()};
// a mão que esfrega o papel com o baren, um disco de bambu
const baren=(g,k,w,h)=>{if(k<=0||k>=1)return;const x=w*k,y=h*(.5+.33*sin(k*PI*5)),r=w*.075;g.fillStyle='#2b2b2b';g.fillRect(x-5,0,10,h);disco(g,x,y,r,'#161616');g.strokeStyle='#8c8c8c';g.lineWidth=7;g.beginPath();g.arc(x,y,r*.68,0,7);g.stroke()};
const imp=CENAS.imp,DURA=3;
imp.pinta=(g,w,h,t,e,[a],c)=>{
 if(!semLer&&(cam?.w!==w||cam.h!==h))try{separa(a,w,h)}catch{semLer=1} // aberto direto do disco, o navegador não deixa ler a foto
 if(semLer){g.drawImage(a,0,0,w,h);return}
 if(quieto.matches){nuvens(g,cam.ceu,w,h,0);g.drawImage(cam.frente,0,0);return}
 const d=passo(gravura,t),p=ponto(c);gravura.dx+=((p?(p[0]-.5)*190:26*sin(t*.6))-gravura.dx)*(1-exp(-d*4));
 const dx=gravura.dx,k=t-gravura.t0;
 if(k<0||k>=DURA){nuvens(g,cam.ceu,w,h,dx);g.drawImage(cam.frente,0,0);return}
 // folha nova desce, depois uma passada por matriz; cada cor entra torta e se acerta
 const folha=fase(k,0,.26),pt=fase(k,.3,.75),pa=fase(k,.8,1.45),pv=fase(k,1.55,2.2),ta=1-para(fase(k,1.55,2.1)),tv=1-para(fase(k,2.3,DURA));
 if(folha<1){nuvens(g,cam.ceu,w,h,dx);g.drawImage(cam.frente,0,0)}
 g.fillStyle='#bab5a9';g.fillRect(0,0,w,h*folha);if(folha<1){g.fillStyle='#1c1c1c';g.fillRect(0,h*folha-7,w,14)}
 if(pa<1)rolar(g,pt,w,h,()=>{nuvens(g,cam.ceuT,w,h,dx);g.drawImage(cam.frenteT,0,0)});
 rolar(g,pa,w,h,()=>{nuvens(g,cam.ceu,w,h,dx-22*ta,round(12*ta));g.drawImage(cam.frenteT,0,0);g.drawImage(cam.azul,-22*ta,12*ta)});
 rolar(g,pv,w,h,()=>g.drawImage(cam.verm,28*tv,-18*tv));
 baren(g,pt,w,h);baren(g,pa,w,h);baren(g,pv,w,h)};
imp.clique=(x,y,t)=>{const k=t-gravura.t0;if(!quieto.matches&&(k<0||k>DURA))gravura.t0=t}; // no meio de uma impressão, espera acabar
}
