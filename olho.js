// O olho do topo: uma esfera calculada célula por célula, sem imagem. Segue o cursor, aperta de perto e troca de íris a cada clique.
// Cliques rápidos sobrecarregam: o desenho rasga e entorta por alguns segundos, como um PC em pane.
const OLHO=(()=>{
const {lim,fase,para,agora,quieto}=FOTO,{sin,cos,abs,sqrt,exp,hypot,atan2,PI,max,min,floor}=Math;
const A_IRIS=.43,R=1.06,SI=sin(A_IRIS),NOMES=['íris de fibras','ventoinha','disco rígido','processador','sol com o torii'];
const o={est:0,prox:0,yaw:0,pit:0,ay:0,ap:0,perto:0,abre:1,pisca:-9,mexeu:-99,pane:-99,cliques:[],prox_pisca:3,ult:0};
const lona=document.createElement('canvas'),lg=lona.getContext('2d');let D,ruido=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s)};
// trilhas de placa no branco do olho, no lugar das veias: um mapa em que o valor diz em que estágio a trilha acende
let mapa;const TM=420;
function trilhas(){const c=document.createElement('canvas');c.width=c.height=TM;const g=c.getContext('2d',{willReadFrequently:true});let n=1;const r=()=>ruido(n++);g.lineWidth=3.2;g.lineCap='square';
 for(let i=0;i<64;i++){const lado=i%2?1:-1,e=1+i%5;let x=TM/2+lado*TM*(.5-r()*.06),y=TM/2+(r()-.5)*TM*.72;g.strokeStyle=g.fillStyle=`rgb(${e*40},0,0)`;g.beginPath();g.moveTo(x,y);
  for(let k=0;k<4;k++){const a=12+r()*26;x-=lado*a;g.lineTo(x,y);if(abs(x-TM/2)<TM*.2)break;const b=(r()-.5)*44;x-=lado*abs(b);y+=b;g.lineTo(x,y)}g.stroke();g.fillRect(x-4,y-4,8,8)}
 const d=g.getImageData(0,0,TM,TM).data;mapa=new Uint8Array(TM*TM).map((_,i)=>Math.round(d[i*4]/40))}
// cada íris devolve o brilho de um ponto (x, y em raios da íris): 0 é preto
const IRIS=[
 (x,y,p,a,t)=>p>.93?0:(.8+.17*sin(a*38+3*sin(a*5))+.1*sin(p*26-t*1.2))*(p<.5?.86+.14*sin(a*20):1),
 (x,y,p,a,t)=>{if(p>.9)return p<.97?.75:0;if(p<.27)return p>.17?1:.0;const f=((a+p*1.5-t*2.1)*7/(2*PI)%1+1)%1;return p>.33&&p<.84&&f<.64?.98-.5*f:0},
 (x,y,p,a,t)=>{if(p>.93)return 0;const q=2.39+.2*sin(t*1.7)*sin(t*.6),ex=cos(q)*.72,ey=sin(q)*.72,dx=x-.74,dy=y+.66,k=lim((dx*ex+dy*ey)/(ex*ex+ey*ey)),d=hypot(dx-ex*k,dy-ey*k);if(d<.2-.07*k)return d<.1-.03*k?1:0; // braço de leitura
  if(p<.3)return p>.2&&p<.27?1:0;return .55+.42*abs(cos(a-t*.5))**5+(floor(p*13)%2?-.12:.06)},
 (x,y,p,a,t)=>{if(p>.95)return 0;const m=max(abs(x),abs(y)),n=min(abs(x),abs(y));if(m<.19)return 0;if(m<.3)return .8;if(m<.36)return 0;if(m<.47)return .95;const pista=((n*11+.5)%1+1)%1;return n<.5&&pista>.42?.5+.5*(((m*1.6-t*.9)%1+1)%1>.62):(n>=.5&&abs(m-n)<.07?.85:0)},
 (x,y,p,a,t)=>{const ch=.52;if(p>.97)return 0;if(y>ch){const r=sin(y*34-t*2.2+sin(x*5+t)*.7);return r>.05?.82:0} // água
  const pil=abs(abs(x)-.34-.05*(y+.3)*.5)<.065&&y>-.26,t1=y>-.4-.1*x*x&&y<-.26-.06*x*x&&abs(x)<.66,t2=y>-.11&&y<-.01&&abs(x)<.52;return pil||t1||t2||(abs(x)<.05&&y>-.3&&y<-.05)?0:1}
];
const topo=(u,ab)=>-.5*ab*max(0,1-abs(u+.06)**2.15/(1+.06*Math.sign(u)*2.1))**.86+.05*(1-ab)+.05*u*-1,base=(u,ab)=>.37*ab*max(0,1-abs(u-.04)**2.3)**.9+.07*(1-ab)-.05*u;
const medidas=(w,h)=>innerWidth<701?{x:w*.5,y:h*.52,a:min(w*.44,h*.7)}:{x:w*.73,y:h*.49,a:min(w*.235,h*.52)};
// pinta em W x H células de cw x ch; devolve a lona
function pinta(W,H,cw,ch,t,ab=o.abre){if(!mapa)trilhas();if(lona.width!==W||lona.height!==H||!D){lona.width=W;lona.height=H;D=lg.createImageData(W,H)}
 const d=D.data;d.fill(0);const M=medidas(W*cw,H*ch),pane=quieto.matches?0:1-fase(t,o.pane+1.7,o.pane+2.5),viva=t-o.pane<2.5?pane:0,cy=cos(o.yaw),sy=sin(o.yaw),cp=cos(o.pit),sp=sin(o.pit),f=IRIS[o.est],E=o.est,fenda=o.perto*(E===0?1:0),abp=ab*(1-(E?.12:.4)*o.perto),tr=floor(t*9);
 const bx=sy*.72*R,by=sp*.8*R,bh=.075;
 for(let j=0,i=0;j<H;j++){const rasgo=viva&&ruido(floor(j/2)*1.7+tr)>.72?(ruido(j+tr*3)-.5)*.7*viva:0;
  for(let k=0;k<W;k++,i+=4){let u=((k+.5)*cw-M.x)/M.a+rasgo,v=((j+.5)*ch-M.y)/M.a,r=0,g=0,b=0;
   if(!viva&&(u<-1.1||v>1.05||v<-.95))continue;
   if(viva){const q=hypot(u,v),z=viva*1.5*exp(-q*q*2.4)*sin(t*5),c=cos(z),s=sin(z),n=u*c-v*s;v=u*s+v*c;u=n}
   const au=abs(u),T=au<1.06?topo(u,abp):9,B=au<1.06?base(u,abp):-9;
   if(v>T&&v<B){const z2=R*R-u*u-v*v,z=sqrt(max(.01,z2))/R,nx=u/R,ny=v/R;
    // para o sistema do olho girado
    const lx=nx*cy-z*sy,z1=nx*sy+z*cy,ly=ny*cp-z1*sp,lz=ny*sp+z1*cp,x=lx/SI,y=ly/SI,p=lz>0?hypot(x,y):9;
    const sombra=min(1,(v-T)*6+.12)*min(1,(B-v)*9+.35);
    if(p<1.07){const a=atan2(y,x);let l=p<1?f(x,y,p,a,t):0;
     if(E===0){const pu=.34-.03*sin(t*1.1);if(hypot(x/(1-.8*fenda),y/(1+1.1*fenda))<pu)l=0}
     if(l>0){const c=max(.42,l*(.72+.28*z)*min(1,sombra+.25));r=226*c*1.1;g=57*c;b=31*c}
    }else{const mx=floor((lx*.5/1.02+.5)*TM),my=floor((ly*.5/1.02+.5)*TM),q=mapa[min(TM-1,max(0,my))*TM+min(TM-1,max(0,mx))];
     const l=.98*(.42+.58*z)*sombra*(1-.45*au**4);
     if(q&&q<=E+2){const c=.55+.45*(((hypot(x,y)*.5+t*.5+q*.2)%1)>.75);r=226*c;g=50*c;b=28*c}else r=g=b=255*l}
    const s=hypot((u-bx+.13)/.1,(v-by+.15)/bh);if(s<1)r=g=b=255*(1-.35*s*s);
   }else{ // em volta: dobra da pálpebra, pintura kumadori e pingos de tinta
    const ta=topo(u,1)*(1-.2*o.perto),dob=v-ta+.13+.05*(1-au);if(au<1.02&&abs(dob)<.035)r=g=b=58*(1-abs(dob)/.035)+10;
    const s1=(u+.5)/1.75;if(s1>0&&s1<1){const m=-.69-.02*sin(s1*5)+.34*s1*s1-.42*s1**5,e=.075*sin(PI*s1**.72)*(.75+.16*E);if(abs(v-m)<e){const c=.5+.42*(1-abs(v-m)/e);r=226*c;g=57*c;b=31*c}}
    const s2=(u+.15)/1.3;if(s2>0&&s2<1&&E){const m=.5+.02*s2-.52*s2**2.4,e=.05*sin(PI*s2**.75)*(.25*E);if(abs(v-m)<e&&v>B+.02){const c=.5+.42*(1-abs(v-m)/e);r=226*c;g=57*c;b=31*c}}
    if(E===4&&!quieto.matches)for(let n=0;n<5;n++){const gx=-.58+n*.27+.03*sin(v*9+n),ci=(t*.16+ruido(n+9))%1,y0=base(-.58+n*.27,1)+.03,y1=y0+ci*(.35+.4*ruido(n+3)),cb=abs(u-gx);if(v>y0&&v<y1&&cb<(v>y1-.05?.026:.012)){const c=(.42+.5*(v-y0)/(y1-y0+.01))*(1-fase(ci,.8,1));if(c>.36){r=226*c;g=57*c;b=31*c}}}
   }
   d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=255}
  if(viva>.15){const s=Math.round(W*.006*(1+2*ruido(tr)))*4,L=j*W*4;for(let q=L;q<L+W*4-s;q+=4)d[q]=d[q+s];for(let q=L+W*4-4;q>=L+s;q-=4)d[q+2]=d[q-s+2]}} // canais separados
 lg.putImageData(D,0,0);return lona}
// para onde olhar, de quão perto, quando piscar
let alvo=null;
function pensa(t,c){const dt=min(.1,max(0,t-o.ult));o.ult=t;const B=c.getBoundingClientRect(),M=medidas(B.width,B.height),X=B.left+M.x,Y=B.top+M.y,q=document.activeElement?.id==='q'&&t-o.mexeu>1?document.activeElement.getBoundingClientRect():null;
 let y,p,perto=0;if(document.documentElement.classList.contains('entrando')){o.yaw=o.pit=o.perto=0;o.abre=1;o.prox_pisca=t+2.5;return}
 if(q){y=(q.left+40+min(300,document.activeElement.value.length*10)-X)/innerWidth*1.7;p=(q.top+20-Y)/innerHeight*1.1}
 else if(alvo&&t-o.mexeu<4){const dx=alvo[0]-X,dy=alvo[1]-Y;y=dx/innerWidth*1.9;p=dy/innerHeight*1.2;perto=+(hypot(dx/M.a,dy/(M.a*.55))<.85)}
 else{const k=floor(t/1.9);y=(ruido(k)-.5)*.9;p=(ruido(k+50)-.5)*.5}
 const s=1-exp(-dt*9);o.yaw+=(lim(y,-.46,.46)-o.yaw)*s;o.pit+=(lim(p,-.2,.14)-o.pit)*s;o.perto+=(perto-o.perto)*(1-exp(-dt*7));
 if(t>o.prox_pisca){o.pisca=t;o.prox_pisca=t+2.6+ruido(floor(t))*3.4}
 const z=t-o.pisca;if(z>.11)o.est=o.prox;o.abre=z<.11?1-z/.11:z<.3?(z-.11)/.19:1}
FOTO.CENAS.olho={f:[],tela:1,cel:1,liso:1,n:[0,1],pinta(g,w,h,t,e,i,c){if(quieto.matches){o.est=o.prox;o.abre=1}else pensa(t,c);g.drawImage(pinta(w,h,c._cw*c.clientWidth/c.width,c._ch*c.clientHeight/c.height,t,o.abre*(quieto.matches?1:para(lim(e/.7)))),0,0)}};
addEventListener('pointermove',e=>{alvo=[e.clientX,e.clientY];o.mexeu=agora()},{passive:true});
function clique(c){const t=agora();o.prox=(o.prox+1)%IRIS.length;o.pisca=t;o.prox_pisca=t+3;o.cliques=o.cliques.filter(x=>t-x<1.5).concat(t);if(o.cliques.length>3&&t-o.pane>2.5){o.pane=t;o.cliques=[]}
 c.setAttribute('aria-label',`Olho feito de letras, com ${NOMES[o.prox]} no lugar da íris. Ative para trocar`);document.querySelector('.dica')?.classList.add('ja');if(quieto.matches)FOTO.pintar(c,t)}
document.addEventListener('click',e=>{const c=e.target.closest?.('canvas[data-foto=olho]');if(c){alvo=[e.clientX,e.clientY];o.mexeu=agora();clique(c)}});
document.addEventListener('keydown',e=>{const c=e.target;if((e.key==='Enter'||e.key===' ')&&c.dataset?.foto==='olho'){e.preventDefault();clique(c);const r=c.getBoundingClientRect(),M=medidas(r.width,r.height);FOTO.onda(r.left+M.x,r.top+M.y)}});
return{o,pinta,medidas,A_IRIS,R,SI};
})();
