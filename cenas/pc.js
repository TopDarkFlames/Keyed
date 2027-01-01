// O PC do topo: um gabinete aberto em 3D, calculado célula por célula (raio contra caixas e cilindros), sem imagem nem biblioteca.
// Segue o cursor, abre em vista explodida de perto e mostra uma peça por clique. Cliques rápidos demais: pane.
const PC3D=(()=>{
const {lim,fase,para,agora,quieto}=FOTO,{sin,cos,abs,sqrt,exp,hypot,atan2,PI,max,min,floor,ceil}=Math,VOLTA=2*PI;
const PECAS=[{id:'cooler',nome:'Cooler',problema:'superaquece'},{id:'memoria',nome:'Memória',problema:'memoria-defeito'},{id:'gpu',nome:'Placa de vídeo',problema:'gpu-quente'},{id:'ssd',nome:'SSD',problema:'disco-nao-aparece'},{id:'fonte',nome:'Fonte',problema:'nao-liga'}];
const REPOUSO={yaw:.58,pit:.25},LONGE=7,frac=x=>x-floor(x),ruido=i=>frac(sin(i*127.1+311.7)*43758.5453);
const estado={peca:-1,yaw:REPOUSO.yaw,pit:REPOUSO.pit,perto:0,sai:PECAS.map(()=>0),pane:-99,cliques:[],ult:0,mexeu:-99,cx:NaN,cy:NaN};
// ---------- desenho das faces: recebem o ponto atingido e devolvem o brilho, de 0 (preto) a 1 ----------
const pas=(a,b,r,n,giro)=>{const p=hypot(a,b)/r;if(p>1)return -1;if(p>.88)return 1;if(p>.79)return 0;if(p<.3)return p<.22?1:0;const f=frac((atan2(b,a)+p*1.3-giro)*n/VOLTA);return f<.62?1-.3*f:0};
const faixa=(v,n,k)=>frac(v*n)<k;
const placa=(f,x,y)=>{if(f!==4)return .5;const a=x+.35,b=y-.42; // face da placa-mãe, com soquete, chips e trilhas
 if(x<-.68&&y>.12)return faixa(y,7,.72)?1:0;if(x<-.5&&y>.2&&y<.86)return faixa(y,16,.6)?.85:.1;if(x<-.08&&x>-.6&&y>.79)return faixa(x,16,.6)?.85:.1;
 if(max(abs(a),abs(b))<.3)return .5;if(x>.28&&x<.4&&y>.2&&y<.62)return faixa(y,18,.5)?1:.35;
 if(hypot(x-.24,y+.28)<.08)return 1;return faixa(x+y*(y>.1?1:-.0),11,.35)?.24:.03};
// ---------- peças: caixas [x0,y0,z0,x1,y1,z1] e cilindros {e:eixo,c:centro,r,l:meia altura}. x = frente, y = cima, z = lado aberto ----------
const X=.95,Y=1.05,Z=.5,cx=(a,f)=>({b:a,f}),cil=(e,c,r,l,f)=>({b:[0,1,2].map(i=>c[i]-(i===e?l:r)).concat([0,1,2].map(i=>c[i]+(i===e?l:r))),e,c,r,f});
const G=[
 {n:'caixa',p:[0,0,0],x:[0,0,-.12],q:[
  cx([-X,-Y,-Z,X,Y,-Z+.03],(f,x,y)=>f===4?(faixa(x,4,.1)?.1:.02):.3),
  cx([-X,-Y,-Z,-X+.05,Y,Z],f=>f===4?1:.12),cx([-X,Y-.05,-Z,X,Y,Z],(f,x,y,z)=>f===4?1:f===2?(abs(z)<.34&&abs(x)<.72?(faixa(x,4.2,.4)?.1:.95):.9):.25),cx([-X,-Y,-Z,X,-Y+.05,Z],(f,x)=>f===4?1:.3),
  cx([X-.06,-Y,Z-.06,X,Y,Z],f=>f===4?1:.3),cx([-.8,-Y-.09,-.36,-.55,-Y,.4],()=>.7),cx([.55,-Y-.09,-.36,.8,-Y,.4],()=>.7)]},
 {n:'painel',p:[X,0,0],x:[.16,0,0],q:[cx([X,-Y,-Z,X+.05,Y,Z],(f,x,y,z)=>{if(f!==0)return .9;if(abs(z)>.455||abs(y)>1)return 1;const d=hypot(y-.38,z);if(d<.475)return 0;
   if(y<-.3&&y>-.86&&abs(z)<.38)return faixa(y,11,.5)?.9:0;if(hypot(y-.93,z+.34)<.035)return 1;return .12})]},
 {n:'ventoinha',p:[X+.05,.38,0],x:[.3,0,0],rubro:1,q:[cil(0,[X+.08,.38,0],.44,.05,(f,x,y,z,t)=>f===0?max(0,pas(z,y-.38,.44,5,t*2.4)):.45)]},
 {n:'placa',p:[-.25,.25,-.4],x:[0,0,.12],q:[cx([-.86,-.42,-.46,.44,.96,-.41],placa)]},
 {n:'cooler',p:[-.35,.42,-.2],x:[-.05,.1,.62],q:[cx([-.64,.13,-.41,-.06,.71,-.12],(f,x,y)=>f===4?.55:faixa(f<2?y:x,15,.5)?.95:.12),cil(2,[-.35,.42,-.05],.33,.08,(f,x,y,z,t)=>f===4?max(0,pas(x+.35,y-.42,.33,5,-t*4)):.6)],
  d:{yaw:.55,pit:.35,e:2.1}},
 {n:'memoria',p:[.12,.45,-.24],x:[.1,.16,.42],q:[0,1].map(i=>cx([.03+i*.13,.08,-.41,.08+i*.13,.86,-.04],(f,x,y,z)=>{if(f===4)return 1;if(f>1)return .8; // contatos embaixo, chips no meio
   if(z<-.33)return abs(y-.42)<.02?0:faixa(y,20,.62)?1:0;if(z>-.1)return 1;return z<-.29?.35:faixa((y-.08)/.78,6,.14)||z>-.14?.45:.04})),
  d:{yaw:1.12,pit:.42,e:2.1,rol:-PI/2}},
 {n:'gpu',p:[-.17,-.24,.1],x:[.04,-.05,.8],q:[cx([-.86,-.5,-.02,.52,.02,.2],(f,x,y)=>{if(f!==4)return f===2?(faixa(x,12,.5)?.9:.25):.6;
   for(const c of[-.5,.16]){const v=pas(x-c,y+.24,.235,5,c);if(v>=0)return v}return abs(y+.24)>.235||x<-.8||x>.46?1:.03}),cx([-.9,-.52,-.1,-.86,.06,.24],()=>1)],
  d:{yaw:.38,pit:.3,e:1.28}},
 {n:'ssd',p:[.52,-.76,-.1],x:[.22,-.1,.5],q:[cx([.24,-.98,-.16,.8,-.56,-.06],(f,x,y)=>{if(f!==4)return .6;const a=abs(x-.52),b=abs(y+.77);if(hypot(a-.235,b-.165)<.022)return 0;if(a>.25||b>.185)return 1;if(x>.72)return .9;return b<.11&&a<.19?(x<.44?.95:faixa(y,16,.5)?.9:.1):.55})],
  d:{yaw:.5,pit:.42,e:2.15}},
 {n:'fonte',p:[-.45,-.75,0],x:[-.1,-.14,.55],q:[cx([-.86,-1,-.44,-.06,-.57,.24],(f,x,y,z)=>{if(f===4){ // raio na etiqueta
    const a=(x+.46)/.16,b=(y+.785)/.17;if(abs(a)<1.5&&abs(b)<1)return b>0?(abs(a-.45*b+.12)<.42*(1-.25*b)?1:0):(abs(a-.5*b-.22)<.5*(1+b)+.03?1:0);return .5}
    if(f===2){const d=hypot(x+.46,z+.1);return d<.31?(frac(d*13)<.45||abs(x+.46)<.025||abs(z+.1)<.025?1:0):.7}return faixa(y,14,.5)?.9:.15})],
  d:{yaw:.5,pit:.5,e:1.75}}];
const IND=PECAS.map(p=>G.findIndex(g=>g.n===p.id)),GV=G.findIndex(g=>g.rubro);
{let id=0;for(const g of G)for(const q of g.q){q.id=++id;q.g=g}}
// ---------- posição ----------
const medidas=(w,h)=>innerWidth<701?{x:w*.5,y:h*.48,a:min(w*.92/2.25,h*.84/2.55)}:{x:w*.755,y:h*.475,a:min(w*.43/2.25,h*.86/2.55)};
const giro=(yaw,pit,rol=0)=>{const s=sin(yaw),c=cos(yaw),p=sin(pit),q=cos(pit),R=[c,0,-s,-p*s,q,-p*c,q*s,p,q*c];if(!rol)return R;const a=cos(rol),b=sin(rol);return[R[0],R[1]*a+R[2]*b,-R[1]*b+R[2]*a,R[3],R[4]*a+R[5]*b,-R[4]*b+R[5]*a,R[6],R[7]*a+R[8]*b,-R[7]*b+R[8]*a]};
const leva=(R,a,b,c)=>[R[0]*a+R[1]*b+R[2]*c,R[3]*a+R[4]*b+R[5]*c,R[6]*a+R[7]*b+R[8]*c],tela=(p,M)=>{const k=LONGE/(LONGE-p[2])*M.a;return[M.x+p[0]*k,M.y-p[1]*k]};
const ventoinha=(w,h)=>{const M=medidas(w,h),R=giro(REPOUSO.yaw,REPOUSO.pit),q=G[GV].q[0],f=(y,z)=>tela(leva(R,q.b[3],y,z),M),[x,y]=f(.38,0);return{x,y,r:(f(.38-q.r,0)[1]-f(.38+q.r,0)[1])/2}};
// ---------- quadro ----------
const lona=document.createElement('canvas'),lg=lona.getContext('2d');let I,B,P,N,C;
const LX=-.38,LY=.62,LZ=.69;
function raios(q,R,s,T,W,H,cw,ch,M,t,cor,forca){const[x0,y0,z0,x1,y1,z1]=q.b,v=q.g.p;let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;
 for(let i=0;i<8;i++){const p=leva(R,((i&1?x1:x0)-v[0])*s,((i&2?y1:y0)-v[1])*s,((i&4?z1:z0)-v[2])*s),[a,b]=tela([p[0]+T[0],p[1]+T[1],p[2]+T[2]],M);a0=min(a0,a);a1=max(a1,a);b0=min(b0,b);b1=max(b1,b)}
 const i0=max(0,floor(a0/cw-.5)),i1=min(W-1,ceil(a1/cw-.5)),j0=max(0,floor(b0/ch-.5)),j1=min(H-1,ceil(b1/ch-.5)),pu0=cw/M.a,[r0,r1,r2,r3,r4,r5,r6,r7,r8]=R;
 const ex=-T[0],ey=-T[1],ez=LONGE-T[2],ox=(r0*ex+r3*ey+r6*ez)/s+v[0],oy=(r1*ex+r4*ey+r7*ez)/s+v[1],oz=(r2*ex+r5*ey+r8*ez)/s+v[2];
 const luz=(a,b,c)=>{const n=leva(R,a,b,c),d=max(0,n[0]*LX+n[1]*LY+n[2]*LZ);return(.3+.72*d+.3*d**12)*forca},S=[luz(1,0,0),luz(-1,0,0),luz(0,1,0),luz(0,-1,0),luz(0,0,1),luz(0,0,-1)],e=q.e??-1,f=q.f;
 const u=e===0?1:0,w=e===2?1:2,X0=x0-ox,X1=x1-ox,Y0=y0-oy,Y1=y1-oy,Z0=z0-oz,Z1=z1-oz,px=r0*pu0/s,py=r1*pu0/s,pz=r2*pu0/s,U=((i0+.5)*cw-M.x)/M.a; // u e w: os dois eixos do círculo
 for(let j=j0;j<=j1;j++){const V=-((j+.5)*ch-M.y)/M.a;let dx=(r0*U+r3*V-r6*LONGE)/s-px,dy=(r1*U+r4*V-r7*LONGE)/s-py,dz=(r2*U+r5*V-r8*LONGE)/s-pz;for(let i=i0,k=j*W+i0;i<=i1;i++,k++){dx+=px;dy+=py;dz+=pz;let tn,tf,face;
  const ax=(dx>0?X0:X1)/dx,bx=(dx>0?X1:X0)/dx,ay=(dy>0?Y0:Y1)/dy,by=(dy>0?Y1:Y0)/dy,az=(dz>0?Z0:Z1)/dz,bz=(dz>0?Z1:Z0)/dz;
  if(e<0){tn=ax;face=dx>0?1:0;if(ay>tn){tn=ay;face=dy>0?3:2}if(az>tn){tn=az;face=dz>0?5:4}tf=min(bx,by,bz);if(tn>tf||tn>=P[k])continue;B[k]=f(face,ox+dx*tn,oy+dy*tn,oz+dz*tn,t)*S[face]}
  else{tn=e===0?ax:e===1?ay:az;tf=e===0?bx:e===1?by:bz;face=e===0?(dx>0?1:0):e===1?(dy>0?3:2):dz>0?5:4;
   const pu=(u?oy:ox)-q.c[u],pw=(w===1?oy:oz)-q.c[w],du=u?dy:dx,dw=w===1?dy:dz,A=du*du+dw*dw,Q=pu*du+pw*dw,D=Q*Q-A*(pu*pu+pw*pw-q.r*q.r);if(D<0)continue;const m=sqrt(D),c0=(-Q-m)/A;let lado=0;if(c0>tn){tn=c0;lado=1}tf=min(tf,(-Q+m)/A);if(tn>tf||tn>=P[k])continue;
   let sm=S[face];if(lado){const a=(pu+du*tn)/q.r,b=(pw+dw*tn)/q.r;sm=e===0?luz(0,a,b):e===1?luz(a,0,b):luz(a,b,0);face=6}B[k]=f(face,ox+dx*tn,oy+dy*tn,oz+dz*tn,t)*sm}
  P[k]=tn;N[k]=q.id;C[k]=cor}}}
// pinta em W x H células de cw x ch (px da página); devolve a lona. opc fixa a cena: pose {yaw,pit} e montado (0 só a ventoinha, 1 pronto)
function pinta(W,H,cw,ch,t,opc){
 if(lona.width!==W||lona.height!==H||!I){lona.width=W;lona.height=H;I=lg.createImageData(W,H);B=new Float32Array(W*H);P=new Float32Array(W*H);N=new Uint8Array(W*H);C=new Uint8Array(W*H)}
 const fixa=opc&&(opc.pose||opc.montado!==undefined)&&!opc.vivo,o=fixa?{...REPOUSO,peca:-1,perto:0,sai:[0,0,0,0,0],pane:-99,...opc.pose}:estado,mont=opc?.montado??1,M={...medidas(W*cw,H*ch)},ab=o.perto,foco=max(...o.sai);
 B.fill(0);P.fill(1e9);N.fill(0);C.fill(0);const a0=M.a;M.a*=1-.2*ab;
 const R0=giro(o.yaw,o.pit);
 G.forEach((g,n)=>{const i=IND.indexOf(n),k=i<0?0:o.sai[i],m=g.rubro?1:para(fase(mont,(n-(n>GV))*.07,(n-(n>GV))*.07+.5));if(m<=0)return;
  const x=ab*(1-.6*foco)+2.6*(1-m),c=leva(R0,g.p[0]+g.x[0]*x,g.p[1]+g.x[1]*x,g.p[2]+g.x[2]*x);let R=R0,s=.3+.7*m;
  if(k>0){const q=k*k*(3-2*k),d=g.d,z=quieto.matches?0:1;R=giro(o.yaw+(d.yaw+(o.yaw-REPOUSO.yaw)*.5+.1*z*sin(t*1.1)-o.yaw)*q,o.pit+(d.pit-o.pit)*q,(d.rol||0)*q);s*=1+(d.e/1.25-1)*q;c[0]*=1-q;c[1]*=1-q;c[2]+=(1.7-c[2])*q}
  const cor=k>.3||g.rubro&&foco<.3?1:0,forca=(k>.3?1.25:1-.48*foco)*(g.rubro&&cor?1.9:1);for(const q of g.q)raios(q,R,s,c,W,H,cw,ch,M,t,cor,forca)});
 const d=I.data,viva=t-o.pane<2.5&&t>=o.pane&&!quieto.matches?1-fase(t,o.pane+1.9,o.pane+2.5):0;
 // contorno: a célula de trás escurece onde outra peça passa na frente
 for(let j=0,k=0,i=0;j<H;j++)for(let x=0;x<W;x++,k++,i+=4){const n=N[k];d[i+3]=255;if(!n){d[i]=d[i+1]=d[i+2]=0;continue}const p=P[k]-.004;
  let l=min(1,max(0,B[k]))**.72;if(x>0&&N[k-1]!==n&&P[k-1]<p||x<W-1&&N[k+1]!==n&&P[k+1]<p||j>0&&N[k-W]!==n&&P[k-W]<p||j<H-1&&N[k+W]!==n&&P[k+W]<p)l=0;
  if(C[k]&&l>.32){const c=.42+.68*l;d[i]=min(255,226*c);d[i+1]=57*c;d[i+2]=31*c}else d[i]=d[i+1]=d[i+2]=255*l}
 if(viva)pane(d,W,H,cw,ch,M,t,viva);
 lg.putImageData(I,0,0);return lona}
// pane: as linhas rasgam, o desenho torce e os canais vermelho e azul saem do lugar
let copia;function pane(d,W,H,cw,ch,M,t,k){if(copia?.length!==W*H)copia=new Uint8Array(W*H);for(let i=0;i<copia.length;i++)copia[i]=max(d[i*4],d[i*4+1]);
 const tr=floor(t*6),s=max(2,Math.round(M.a*.07*k/cw)),pega=(x,y)=>x<0||y<0||x>=W||y>=H?0:copia[y*W+x];
 for(let j=0,i=0;j<H;j++){const b=floor(j*ch/M.a*9),r=ruido(b*1.7+tr)>.6?(ruido(b+tr*3)-.5)*.55*k:0;for(let x=0;x<W;x++,i+=4){const u=((x+.5)*cw-M.x)/M.a+r,v=((j+.5)*ch-M.y)/M.a,z=.85*k*exp(-(u*u+v*v)*1.1)*sin(t*4),c=cos(z),e=sin(z),
   X=floor(((u*c-v*e)*M.a+M.x)/cw),Y=floor(((u*e+v*c)*M.a+M.y)/ch),l=pega(X,Y),a=pega(X+s,Y),q=pega(X-s,Y);
  if(a>l+70){const f=max(.5,a/255);d[i]=226*f;d[i+1]=57*f;d[i+2]=31*f}else if(q>l+70){const f=max(.5,q/255);d[i]=31*f;d[i+1]=73*f;d[i+2]=200*f}else d[i]=d[i+1]=d[i+2]=l}}}
// ---------- reação ----------
function pensa(t,c){const o=estado,dt=min(.1,max(0,t-o.ult)),r=c._r;o.ult=t;const w=c.clientWidth,h=c.clientHeight,M=medidas(w,h);
 if(r&&(r[0]!==o.cx||r[1]!==o.cy)){[o.cx,o.cy]=r;o.mexeu=t}if(t<o.mexeu)o.mexeu=t;
 let y=.2*sin(t*.5),p=.08*sin(t*.37),perto=0;
 if(r&&t-o.mexeu<5){const dx=(r[0]*w-M.x)/M.a,dy=(r[1]*h-M.y)/M.a;y=lim(-dx*.34,-.5,.6);p=lim(dy*.22,-.2,.24);perto=1-fase(hypot(dx,dy*.85),.75,1.35)}
 const s=1-exp(-dt*6);o.yaw+=(REPOUSO.yaw+y-o.yaw)*s;o.pit+=(REPOUSO.pit+p-o.pit)*s;o.perto+=(perto-o.perto)*(1-exp(-dt*5));
 o.sai.forEach((k,i)=>{const a=i===o.peca?1:0;o.sai[i]=k+lim(a-k,-dt*3.2,dt*2.6)})}
function clique(x,y,t,c){const o=estado;if(innerWidth>700&&x<.48||t-o.pane<2.5&&t>=o.pane)return; // à esquerda há texto e botões
 o.cliques=o.cliques.filter(q=>t-q<1.5&&q<=t).concat(t);if(o.cliques.length>3&&!quieto.matches){o.pane=t;o.cliques=[];o.peca=-1}else o.peca=o.peca>=PECAS.length-1?-1:o.peca+1;
 PC3D.aoTrocar?.(PECAS[o.peca]||null);if(quieto.matches){o.sai=PECAS.map((_,i)=>+(i===o.peca));FOTO.pintar(c,t)}}
FOTO.CENAS.pc={f:[],tela:1,cel:1,liso:1,n:[0,1],pinta(g,w,h,t,e,i,c){const q=quieto.matches;if(!q)pensa(t,c);g.drawImage(pinta(w,h,c._cw*c.clientWidth/c.width,c._ch*c.clientHeight/c.height,q?2:t,{montado:q?1:lim(e/1.3),vivo:1}),0,0)},clique};
return{PECAS,estado,medidas,ventoinha,pinta,aoTrocar:null};
})();
