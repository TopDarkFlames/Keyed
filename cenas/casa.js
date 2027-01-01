// A casa: nas janelas do templo o sol acompanha o cursor e o clique troca dia por noite; no bambuzal o cursor abre passagem e o clique é uma rajada.
{const {CENAS,ponto,lim,fase,para,cai,disco,quieto}=FOTO,{sin,cos,abs,exp,hypot,min,max,round,floor,PI}=Math,SOL='#e2391f';
const acaso=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s)};
// estado por canvas; o relógio soma passos de no máximo 0,1 s, para a aba que volta do fundo não dar salto
const guarda=novo=>{const m=new WeakMap;return c=>{let e=m.get(c);if(!e)m.set(c,e={r:0,...novo()});return e}};
const anda=(e,t)=>{const dt=e.ult===undefined?0:lim(t-e.ult,0,.1);e.ult=t;e.r+=dt;return dt};
const cinza=v=>{v=round(v);return`rgb(${v},${v},${v})`};

// ---------- janelas ----------
const CX=.277,CY=.517,RJ=.094,casa=guarda(()=>({x:0,y:0,n:0,noite:0}));let vista;
const win=CENAS.win;win.foco=[.45,.58]; // mais baixo que o original, para a luz no tatame aparecer
win.pinta=(g,w,h,t,_,[a],c)=>{const e=casa(c),dt=anda(e,t);
 if(!vista){vista=document.createElement('canvas');vista.width=w;vista.height=h;const q=vista.getContext('2d');q.filter='brightness(1.5)';q.drawImage(a,0,0,w,h)}
 if(!quieto.matches){const p=ponto(c),s=1-exp(-dt*6);let x=sin(e.r*.5)*.022,y=cos(e.r*.37)*.014;
  if(p){const dx=p[0]-CX,dy=(p[1]-CY)*h/w,k=.052/(hypot(dx,dy)+.1);x=dx*k;y=dy*k}
  e.x+=(x-e.x)*s;e.y+=(y-e.y)*s;e.n=e.noite?min(1,e.n+dt/1.2):max(0,e.n-dt/1.2)}
 const n=e.n,claro=1-n,poe=cai(fase(n,0,.55)),sobe=para(fase(n,.45,1)),luz=max(.62*(1-fase(n,0,.5)),.34*fase(n,.55,1));
 g.drawImage(a,0,0,w,h);
 // a sala escurece; as duas janelas ficam de fora
 g.globalCompositeOperation='multiply';g.fillStyle=cinza(84+121*claro);g.beginPath();g.rect(0,0,w,h);g.rect(w*.62,h*.29,w*.19,h*.36);g.fill('evenodd');
 g.fillStyle=cinza(105+150*claro);g.fillRect(w*.62,h*.29,w*.19,h*.36);
 // a luz que entra cai no tatame e corre para o lado contrário do sol
 g.globalCompositeOperation='lighter';g.save();g.beginPath();g.rect(0,h*.715,w*.503,h);g.rect(w*.553,h*.715,w,h);g.clip();g.fillStyle=`rgba(255,255,255,${luz})`;
 const cai2=.23-e.y*2,lado=-e.x*3.4;
 g.save();g.transform(w*.15,0,w*lado,h*cai2*.42,w*(CX+lado*.6),h*(.725+cai2*.5));g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();
 g.transform(w*.21,0,w*lado,h*cai2,w*.61,h*.725);for(let i=0;i<4;i++)for(let j=0;j<3;j++)g.fillRect(i/4+.02,j/3+.03,.21,.27);g.restore();
 // janela redonda: céu, sol ou lua, e o jardim por cima, multiplicado
 g.globalCompositeOperation='source-over';g.save();g.beginPath();g.arc(w*CX,h*CY,w*RJ,0,7);g.clip();g.fillStyle=cinza(52+98*claro);g.fillRect(w*.17,h*.3,w*.22,h*.45);
 const X=w*(CX+e.x),Y=h*CY+w*e.y;if(poe<1)disco(g,X,Y+w*.21*poe,w*.068,SOL);
 if(sobe>0){const y=Y+w*.21*(1-sobe);disco(g,X,y,w*.06,'#fff');for(const[i,j,r]of[[-.018,-.012,.014],[.02,.008,.011],[-.006,.024,.009]])disco(g,X+w*i,y+w*j,w*r,'#8c8c8c')}
 g.globalCompositeOperation='multiply';g.drawImage(vista,0,0,w,h);g.restore();g.globalCompositeOperation='source-over'};
win.clique=(x,y,t,c)=>{const e=casa(c);e.noite=1-e.noite};

// ---------- bambuzal ----------
const N=24,mata=guarda(()=>({x:.5,y:.5,a:0,d:new Float32Array(N),v:new Float32Array(N),raj:null,folhas:[]}));let B;
// a foto em números, uma vez só; null se o navegador não deixa ler (página aberta direto do disco)
const le=(a,w,h)=>{try{const o=document.createElement('canvas');o.width=w;o.height=h;const q=o.getContext('2d',{willReadFrequently:true});q.drawImage(a,0,0,w,h);const de=new Uint32Array(q.getImageData(0,0,w,h).data.buffer),sai=q.createImageData(w,h);
 return{w,h,de,sai,para:new Uint32Array(sai.data.buffer),nevoa:de.map(p=>{const v=round(165+.35*(p&255));return(0xff000000|v<<16|v<<8|v)>>>0}),curva:new Float32Array(w)}}catch{return null}};
const lin=CENAS.lin;
lin.pinta=(g,w,h,t,_,[a],c)=>{const e=mata(c),dt=anda(e,t);if(B===undefined)B=le(a,w,h);if(quieto.matches||!B)return g.drawImage(a,0,0,w,h);
 const p=ponto(c),s=1-exp(-dt*7);if(p){if(e.a<.02){e.x=p[0];e.y=p[1]}e.x+=(p[0]-e.x)*s;e.y+=(p[1]-e.y)*s}
 const r=e.raj,vivo=r&&e.r-r.t<1.5;if(!p&&vivo&&e.a<.02){e.x=r.x;e.y=r.y} // sem cursor, o toque também abre a passagem
 e.a+=(+!!(p||vivo)-e.a)*(1-exp(-dt*5));
 // cada grupo de colunas é uma mola: a rajada chega atrasada a quem está longe do clique
 for(let i=0;i<N;i++){let alvo=5*sin(e.r*1.1-i*.4);const u=r?e.r-r.t-abs(i/(N-1)-r.x)*.35:-1;if(u>0)alvo+=r.lado*w*.26*exp(-u*1.5)*(1+.35*sin(u*9));e.v[i]+=((alvo-e.d[i])*50-e.v[i]*7)*dt;e.d[i]+=e.v[i]*dt}
 const{de,para:sai,nevoa,curva}=B,cx=e.x*w,R=w*.19;for(let x=0;x<w;x++){const k=x/w*(N-1),i=floor(k);curva[x]=e.d[i]+((e.d[i+1]??e.d[i])-e.d[i])*(k-i)}
 for(let y=0,o=0;y<h;y+=2){const f=(1-y/h)**1.3,q=(y/h-e.y)/.42,vao=w*.062*e.a*exp(-q*q),z=R/(R-vao),L=y*w;
  for(let x=0;x<w;x++,o++){let u=x-curva[x]*f;const d=u-cx,m=d<0?-d:d;let de1=de;if(m<vao){u=cx+d*.6;de1=nevoa}else if(m<R)u=d<0?cx-(m-vao)*z:cx+(m-vao)*z;
   u=u|0;sai[o]=de1[L+(u<0?-u:u>=w?2*w-2-u:u)]}sai.copyWithin(o,o-w,o);o+=w} // linhas aos pares: a letra é bem maior que isso
 g.putImageData(B.sai,0,0);
 e.folhas=e.folhas.filter(l=>e.r-l.t<2.3);
 for(const l of e.folhas)for(let i=0;i<30;i++){const k=i+l.t*7,u=e.r-l.t-acaso(k)*.35;if(u<0)continue;const tam=min(1,u*6)*(1-fase(u,1.5,1.95));if(tam<=0)continue;
  const x=acaso(k+40)*1.2-.1+l.lado*u*(.22+.3*acaso(k+80)),y=acaso(k+120)*.75-.05+u*(.1+.12*acaso(k+160))+.03*sin(u*6+i),A=u*(2+3*acaso(k+200))+i;
  g.fillStyle=i%4?SOL:'#fff';g.beginPath();g.ellipse(x*w,y*h,w*.034*tam,w*.014*tam*(.6+.4*abs(sin(A*1.3))),A,0,7);g.fill()}};
// folhas novas só 0,6 s depois das últimas: cliques seguidos não enchem a tela
lin.clique=(x,y,t,c)=>{const e=mata(c),lado=x>.5?-1:1;e.raj={t:e.r,x,y,lado};if(!e.folhas.some(l=>e.r-l.t<.6))e.folhas.push({t:e.r,lado})}}
