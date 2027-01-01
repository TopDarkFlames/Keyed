// Placa-mãe: pulsos correm pelas trilhas do processador até o cursor. Gato: dorme, aceita carinho e abre um olho quando cutucado.
{const {CENAS,ponto,lim,disco,quieto}=FOTO,{hypot,sin,cos,exp,min,max,abs,sign,PI}=Math,SOL='#e2391f';
const passo=(o,t)=>{const d=min(.1,max(0,t-(o.ult??t)));o.ult=t;return d},rumo=(a,b,d,v)=>a+(b-a)*(1-exp(-d*v));
const camada=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};

// ---------- placa: tudo medido na foto de 720x481 ----------
// U e V são os dois lados do soquete na foto: com eles as trilhas de 45/90 graus ficam deitadas na placa
const CPU=[324,260],U=[.816,.578],V=[.764,-.645],DET=U[0]*V[1]-U[1]*V[0],CANTOS=[[690,425],[50,70],[640,60],[120,440]];
const METAL=[[312,186],[418,264],[342,335],[226,252]],SOQUETE=[[303,170],[450,268],[335,392],[181,262]];
const poli=(g,l)=>{g.moveTo(...l[0]);for(const p of l.slice(1))g.lineTo(...p);g.closePath()};
function trilha(x,y,faixa,k=.45){const dx=x-CPU[0],dy=y-CPU[1],r=hypot(dx,dy)||1,ox=-dy/r*faixa,oy=dx/r*faixa,a=(dx*V[1]-dy*V[0])/DET,b=(U[0]*dy-U[1]*dx)/DET,m=min(abs(a),abs(b)),[E,n]=abs(a)>abs(b)?[U,a]:[V,b],reto=sign(n)*(abs(n)-m),D=[sign(a)*U[0]+sign(b)*V[0],sign(a)*U[1]+sign(b)*V[1]];
 const p=[[CPU[0]+ox,CPU[1]+oy]],anda=(v,q)=>{const[i,j]=p.at(-1);p.push([i+v[0]*q,j+v[1]*q])};anda(E,reto*k);anda(D,m);anda(E,reto*(1-k));
 return{p,L:p.slice(1).reduce((s,q,i)=>s+hypot(q[0]-p[i][0],q[1]-p[i][1]),0)}}
const pulso=(g,{p,L,s})=>{const fim=s-L;if(fim<150){g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q);
  for(const[c,l,cauda]of[['#8c2413',7,150],[SOL,10,62]]){const a=max(0,s-cauda),b=min(s,L);if(b<=a)continue;g.strokeStyle=c;g.lineWidth=l;g.setLineDash([b-a,9e3]);g.lineDashOffset=-a;g.stroke()}g.setLineDash([])}
 if(fim>0)disco(g,...p.at(-1),15*(1-fim/200),SOL);else if(s>0){let r=s;for(let i=1;i<p.length;i++){const l=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(r<=l){disco(g,p[i-1][0]+(p[i][0]-p[i-1][0])*r/l,p[i-1][1]+(p[i][1]-p[i-1][1])*r/l,9,SOL);break}r-=l}}};
let aceso;
const placa=(g,a,pulsos,luz)=>{aceso??=camada(720,481,q=>{q.beginPath();poli(q,METAL);q.clip();q.drawImage(a,0,0,720,481);q.globalCompositeOperation='multiply';q.fillStyle=SOL;q.fillRect(0,0,720,481)});
 g.save();g.beginPath();g.rect(0,0,720,481);poli(g,SOQUETE);g.clip('evenodd');g.lineJoin='round';for(const p of pulsos)pulso(g,p);g.restore();
 if(luz>.02){g.globalAlpha=luz;g.drawImage(aceso,0,0);g.strokeStyle=SOL;g.lineWidth=9;g.lineJoin='round';g.beginPath();poli(g,SOQUETE);g.stroke();g.globalAlpha=1}};
const hw=c=>c._hw??={p:[],n:0,prox:0,rajada:0,fim:-9,luz:0};
CENAS.hw.pinta=(g,w,h,t,e,[a],c)=>{g.drawImage(a,0,0,w,h);g.save();g.scale(w/720,h/481);
 if(quieto.matches)placa(g,a,CANTOS.map(([x,y],i)=>({...trilha(x,y,0),s:190+i*25})),0);
 else{const o=hw(c),d=passo(o,t),q=ponto(c),sobre=q&&hypot(q[0]*720-CPU[0],q[1]*481-CPU[1])<105,m=sobre?null:q; // em cima do processador não há trilha a percorrer: ele acende
  for(const p of o.p)p.s+=d*540;o.p=o.p.filter(p=>p.s<p.L+200);
  if(t>=o.prox){const i=o.n++,[x,y]=m?[m[0]*720,m[1]*481]:CANTOS[(i/5|0)%4];o.p.push({...trilha(x,y,(i%3-1)*17),s:60});o.prox=t+(m?.15:.3)}
  if(t<o.fim&&t>=o.rajada){for(let i=0;i<14;i++){const q=(i+(o.n%2)/2)/14*2*PI;o.p.push({...trilha(CPU[0]+cos(q)*560,CPU[1]+sin(q)*560,0,.2+i*.37%.5),s:60})}o.n++;o.rajada=t+.38}
  const on=t<o.fim+.2?1:sobre?.7:0;o.luz=rumo(o.luz,on,d,on>o.luz?16:4);placa(g,a,o.p,o.luz)}
 g.restore()};
CENAS.hw.clique=(x,y,t,c)=>{hw(c).fim=t+1.4}; // clique repetido só prolonga: as rajadas têm ritmo próprio

// ---------- gato: medido na foto de 720x452 ----------
const NUCA=[330,345],OLHO=[251,152];let cabeca,corpo;
// pedaço da foto com borda macia: pode girar por cima dela sem emenda
const macio=(a,x,y,rx,ry)=>camada(720,452,q=>{q.drawImage(a,0,0,720,452);q.globalCompositeOperation='destination-in';q.translate(x,y);q.scale(rx,ry);const r=q.createRadialGradient(0,0,.72,0,0,1);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');q.fillStyle=r;q.fillRect(-9,-9,18,18)});
const olho=(g,k,px,py)=>{g.save();g.translate(...OLHO);g.rotate(.7);const am=()=>{g.beginPath();g.moveTo(-58,-4);g.bezierCurveTo(-34,-20-14*k,24,-24-12*k,58,8);g.bezierCurveTo(30,-24+46*k,-26,-20+44*k,-58,-4);g.closePath()};
 am();g.fillStyle='#8a8a8a';g.fill();g.save();g.clip();disco(g,px*18-2,-2+py*5,34,'#fff');g.fillStyle='#000';g.beginPath();g.ellipse(px*22-2,-3+py*4,10,15,0,0,7);g.fill();g.restore();am();g.strokeStyle='#000';g.lineWidth=6*min(1,k*3);g.lineJoin='round';g.stroke();g.restore()};
const nb=c=>c._nb??={ar:0,mimo:0,ax:0,ay:0,x:0,y:0,ate:-9,abre:0,px:0,py:0};
CENAS.nb.pinta=(g,w,h,t,e,[a],c)=>{g.drawImage(a,0,0,w,h);if(quieto.matches)return;
 cabeca??=macio(a,235,190,245,235);corpo??=macio(a,400,400,420,190);
 const o=nb(c),d=passo(o,t),m=ponto(c),dx=m?m[0]*720-OLHO[0]:0,dy=m?m[1]*452-OLHO[1]:0,r=hypot(dx,dy),perto=m?exp(-((r/330)**2)):0,acordado=+(t<o.ate);
 o.mimo=rumo(o.mimo,perto,d,3);const f=.45+.55*perto;o.ax=rumo(o.ax,m?lim(dx/200,-1,1)*f:0,d,7);o.ay=rumo(o.ay,m?lim(dy/200,-1,1)*f:0,d,7);o.x=rumo(o.x,o.ax,d,7);o.y=rumo(o.y,o.ay,d,7); // suaviza duas vezes: a cabeça parte devagar, sem tranco

 o.abre=rumo(o.abre,acordado,d,acordado?11:6);o.px=rumo(o.px,m?lim(dx/220,-1,1):0,d,9);o.py=rumo(o.py,m?lim(dy/160,-1,1):0,d,9);
 o.ar+=d*(1.7-.5*o.mimo); // carinho: mais fundo e mais devagar
 const ar=sin(o.ar)*(1+1.3*o.mimo);
 g.save();g.scale(w/720,h/452);g.save();g.translate(400,452);g.scale(1+.008*ar,1+.03*ar);g.drawImage(corpo,0,210,720,242,-400,-242,720,242);g.restore();
 g.translate(NUCA[0]+o.x*9,NUCA[1]+o.y*6-ar*3-o.abre*8);g.rotate(o.x*.07+ar*.006+o.abre*.035);g.translate(-NUCA[0],-NUCA[1]);g.drawImage(cabeca,0,0,480,425,0,0,480,425);if(o.abre>.04)olho(g,o.abre,o.px,o.py);g.restore()};
CENAS.nb.clique=(x,y,t,c)=>{nb(c).ate=t+2};
}
