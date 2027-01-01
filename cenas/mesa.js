// Três cenas de mesa: o monitor que leva pancada (bancada), o encaixe de madeira (passos) e o daruma que sempre se levanta (retrato).
{const {CENAS,ponto,lim,fase,para,quieto,pc}=FOTO,{sin,cos,exp,abs,sqrt,min,max,floor,PI}=Math;
const ruido=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s)};
const nova=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
const trilho=(g,P)=>{g.beginPath();for(const[x,y]of P)g.lineTo(x,y);g.closePath()};
// um estado por canvas: a mesma cena pode aparecer duas vezes na página. tc: hora do último clique; n: quantos já foram
const caderno=ini=>{const m=new WeakMap;return c=>{let s=m.get(c);if(!s)m.set(c,s={ult:0,tc:-99,n:0,...ini});return s}};
// passo de tempo: no máximo 0,1 s, para a aba que volta do segundo plano não dar salto
const anda=(s,t)=>{const d=lim(t-s.ult,0,.1);s.ult=t;return d};

// ---------- bancada: a tela olha o cursor; clique é pancada no monitor ----------
{const o=CENAS.bancada,tela=o.pinta,est=caderno({x:0,y:0,z:1,l:1}),DUR=1.4,CAIXA=[[73,42],[100,12],[150,9],[600,11],[643,45],[634,457],[86,453]];let T,fundo,frente,chuva;
const monta=(a,w,h)=>{T=nova(w,h);T.rect(w*.196-1,h*.212-1,w*.545+2,h*.6+2);T.clip(); // só o vidro interessa: o resto da foto não é pintado de novo
 fundo=nova(w,h);fundo.drawImage(a,0,0,w,h);fundo.filter='blur(7px)';fundo.fillStyle='#1b1b1b';trilho(fundo,CAIXA);fundo.fill();fundo.filter='none'; // o que aparece atrás quando o monitor balança
 frente=nova(w,h);trilho(frente,CAIXA);frente.clip();frente.drawImage(a,0,0,w,h);
 chuva=nova(504,368);for(let i=0;i<36*46;i++){if(ruido(i)<.45)continue;const v=255*ruido(i+.5);chuva.fillStyle=`rgb(${v},${v},${v})`;chuva.fillRect(i%36*14,(i/36|0)*8,14,8)}};
o.pinta=(g,w,h,t,e,I,c)=>{if(T?.canvas.width!==w)monta(I[0],w,h);if(quieto.matches)t=pc.t0+2;
 const s=est(c),d=anda(s,t),p=quieto.matches?[.468,.5]:ponto(c),k=1-exp(-d*7),v=[p?lim((p[0]-.468)*2.4,-1,1)*30:sin(t*.7)*16,p?lim((p[1]-.5)*2.4,-1,1)*18:cos(t*.9)*8,p?1.15:1.06];
 s.x+=(v[0]-s.x)*k;s.y+=(v[1]-s.y)*k;s.z+=(v[2]-s.z)*k;
 tela(T,w,h,t,e,I,c);const a=t-s.tc,bate=a>=0&&a<DUR,f=bate?exp(-a*3)*(1-fase(a,.9,DUR)):0;
 g.drawImage(bate?fundo.canvas:I[0],0,0,w,h);g.save();g.imageSmoothingEnabled=!bate;
 if(bate){const b=sin(a*30+.6)*f*s.l;g.translate(w/2+b*14,h*.95);g.rotate(b*.1);g.translate(-w/2,-h*.95-abs(sin(a*18))*f*12);g.drawImage(frente.canvas,0,0)}
 const X=w*.196,Y=h*.212,L=w*.545,A=h*.6,q=bate?a/DUR:1,rola=(1-q)**2*A,faixas=bate?12:1,fa=A/faixas,ch=1-fase(a,.4,1.15);
 g.beginPath();g.roundRect(X,Y,L,A,16);g.clip();g.fillStyle='#060606';g.fillRect(X,Y,L,A);
 g.translate(X+L/2+s.x,Y+A/2+s.y);g.scale(s.z,s.z);g.translate(-L/2,-A/2);
 // a imagem dá uma volta inteira e para no lugar; cada faixa escorrega para um lado enquanto chia
 for(const y of bate?[rola,rola-A]:[0])for(let j=0;j<faixas;j++){const Q=y+j*fa;if(Q<-fa||Q>A)continue;const r=bate?(ruido(j*3+floor(a*18)*7)-.5)*130*ch*(1-q):0;g.drawImage(T.canvas,X,Y+j*fa,L,fa,r,Q,L,fa+.5)}
 if(bate){g.fillStyle='#000';g.fillRect(-60,rola-14,L+120,28*ch);const n=floor(a*22);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-fase(a,.25,1.1);g.drawImage(chuva.canvas,-ruido(n)*60+X-10,-ruido(n+9)*50+Y-10)}
 g.restore()};
o.clique=(x,y,t,c)=>{const s=est(c);s.tc=t;s.l=x<.5?1:-1}}

// ---------- passos: o cursor sobe e desce a peça; clique bate o encaixe ----------
{const o=CENAS.passos,est=caderno({d:1,b:0,r:25}),PAPEL='#fff',VERM='#640400',EIXO=[-.29,-.957],NO=[424,290],
 CIMA=[[195,-5],[480,-5],[480,150],[455,215],[441,262],[437,266],[389,286],[362,222],[312,200],[275,48],[215,25]],BAIXO=[[409,323],[453,300],[458,306],[476,362],[476,375],[430,392],[420,385],[411,342]];let J,base,mao,ponta;
// em papel branco a letra pesa pelo escuro: o vermelho precisa ser fechado para a faísca sair cheia
// escurece só as mãos, como na cena original, para a letra ler no papel branco
const tinta=(i,w,h,P)=>{const g=nova(w,h);if(P){trilho(g,P);g.clip()}g.drawImage(i,0,0,w,h);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,0,w,h);return g.canvas};
const monta=([a,b],w,h)=>{J=tinta(a,w,h);mao=tinta(b,w,h,CIMA);ponta=tinta(b,w,h,BAIXO);const g=nova(w,h);g.drawImage(tinta(b,w,h),0,0);g.globalCompositeOperation='destination-out';for(const P of[CIMA,BAIXO]){trilho(g,P);g.fill()}base=g.canvas};
o.pinta=(g,w,h,t,e,I,c)=>{if(J?.width!==w)monta(I,w,h);
 const s=est(c),dt=anda(s,t),p=ponto(c),k=t%6,a=t-s.tc,bate=a>=0&&a<1.3;
 if(quieto.matches){s.d=0;s.b=1}
 else if(bate){s.b=1-(1-s.b)*exp(-dt*60);s.d=a<.06?max(s.d,.45):a<.1?s.d*.4:0}
 else{const[D,B]=p?[1-fase(p[0],.2,.8),1]:[1-fase(k,2.75,3.05)**2,fase(k,2.55,2.75)-fase(k,5.6,5.9)],v=p?4:s.r;s.r=p?1:min(25,s.r+dt*14);s.d+=(D-s.d)*(1-exp(-dt*(p?9:v)));s.b+=(B-s.b)*(1-exp(-dt*v))}
 // r: ao sair, o cursor devolve a cena ao ciclo aos poucos
 // tranco da batida: a do clique e a do ciclo
 const i=quieto.matches?-1:bate?a-.08:p?-1:k-3.05,f=i>=0&&i<.8?exp(-i*7)*(bate?1:.45):0,u=s.d*125;
 g.fillStyle=PAPEL;g.fillRect(0,0,w,h);g.save();g.translate(NO[0]+sin(i*55)*9*f,NO[1]+cos(i*48)*13*f);g.rotate(sin(i*50)*.03*f);g.translate(-NO[0],-NO[1]);
 if(s.b<.99){g.globalAlpha=1-s.b;g.drawImage(J,0,0)}
 if(s.b>.01){g.globalAlpha=s.b;g.save();g.beginPath();g.moveTo(340,358);g.lineTo(520,267);g.lineTo(520,h);g.lineTo(340,h);g.clip();g.drawImage(ponta,EIXO[0]*u,EIXO[1]*u);g.restore();g.drawImage(base,0,0);g.drawImage(mao,EIXO[0]*u,EIXO[1]*u)}
 g.restore();
 if(bate&&i>=0){g.fillStyle=g.strokeStyle=VERM;
  if(i<.24){const R=(80+i*420)*(1-fase(i,.1,.24));g.beginPath();for(let n=0;n<22;n++){const z=n/22*2*PI+s.n,r=R*(n%2?.42:.8+.5*ruido(n+s.n));g.lineTo(NO[0]+cos(z)*r,NO[1]+sin(z)*r)}g.fill()}
  for(let n=0;n<34;n++){const r=m=>ruido(n*5+m+s.n*31),z=-PI/2+(r(0)-.5)*5,V=260+r(1)*480,vida=.5+r(2)*.7;if(i>vida)continue;
   const P=q=>[NO[0]+cos(z)*V*q,NO[1]+sin(z)*V*q+520*q*q];g.lineWidth=17*(1-i/vida)+4;g.beginPath();g.moveTo(...P(max(0,i-.07)));g.lineTo(...P(i));g.stroke()}}};
o.clique=(x,y,t,c)=>{const s=est(c);s.tc=t;s.n=(s.n+1)%99}}

// ---------- retrato: o daruma tomba e sempre se levanta ----------
{const o=CENAS.retrato,foto=o.pinta,est=caderno({a:0,v:0,l:1}),
 BORDA=[[290,9],[372,13],[440,35],[500,70],[545,120],[578,185],[600,255],[609,330],[606,410],[590,480],[562,545],[520,600],[470,645],[455,660],[450,686],[380,690],[300,690],[220,686],[153,672],[150,643],[112,612],[70,560],[38,500],[20,430],[18,370],[24,300],[38,230],[58,160],[85,105],[125,58],[175,30],[230,14]];let D,feito;
// recorta a foto original, já com o olho pintado: tudo o que está nela tomba junto
const monta=(w,h,t,e,I,c)=>{feito=FOTO.feito;D=nova(w,h);foto(D,w,h,t,e,I,c);D.globalCompositeOperation='destination-in';D.scale(w/628,w/628);trilho(D,BORDA);D.fill()};
o.pinta=(g,w,h,t,e,I,c)=>{if(D?.canvas.width!==w||feito!==FOTO.feito)monta(w,h,t,e,I,c);
 const s=est(c),dt=anda(s,t),p=ponto(c),q=t-s.tc,cai=q>=0&&q<.42;
 if(quieto.matches)s.a=s.v=0;
 else{const alvo=cai?1.3*s.l:p?lim(1-2*p[0],-1,1)*.3:sin(t*1.1)*.07,W=cai?13:5.2,z=cai?.75:.24; // mola: dura para derrubar, mole para balançar
  for(let n=8,d=dt/8;n--;){s.v+=(W*W*(alvo-s.a)-2*z*W*s.v)*d;s.a+=s.v*d}}
 // rola no chão como um ovo de 295 x 340; encolhe só o que falta para caber no quadro
 const S=sin(s.a),C=cos(s.a),x=150*S*C,k=min(1,311/(sqrt((295*C)**2+(340*S)**2)+abs(x))),y=sqrt((295*S)**2+(340*C)**2)*k,u=w/628;
 g.save();g.translate((314+x*k)*u,(690-y)*u);g.rotate(s.a);g.scale(k,k);g.drawImage(D.canvas,-314*u,-350*u);g.restore()};
o.clique=(x,y,t,c)=>{const s=est(c);s.tc=t;s.l=x>.5?-1:1}}}
