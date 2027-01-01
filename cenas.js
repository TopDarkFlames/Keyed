// Cenas da oficina. Cada camada é desenhada com traço de verdade num canvas escondido e convertida em letras:
// em cada célula entra o caractere cuja tinta mais se parece com o pedaço do desenho (por isso curvas e diagonais saem limpas).
{
const{CENAS,sorte,pc}=ASCII,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),fase=(t,a,b)=>lim((t-a)/(b-a)),suave=x=>x*x*(3-2*x),para=x=>1-(1-x)**3,cai=x=>x*x,TAU=Math.PI*2;
const novo=()=>document.createElement('canvas').getContext('2d',{willReadFrequently:true}),G=novo(),LETRAS=` .,:;-'\`_~=+*^"/\\|()<>[]{}!?ircvxsLJTY7#%@&$`,LISA=' .:-=+*#%@';
let tabela=null,lisas,pronta=false,memo=new Map,guardadas=new Map;
// cada letra vira 8 números: quanta tinta há em cada uma das 2x4 partes da célula
function medeLetras(){
 const ok=document.fonts.check('500 16px "M PLUS 1 Code"','a#');if(tabela&&(pronta||!ok))return;pronta=ok;memo=new Map;guardadas=new Map;
 const g=novo(),w=16,h=32;g.canvas.width=w;g.canvas.height=h;g.font=`500 ${h}px "M PLUS 1 Code",ui-monospace,monospace`;g.textBaseline='middle';let max=0;
 tabela=[...LETRAS].map(ch=>{g.clearRect(0,0,w,h);g.fillText(ch,0,h/2);const d=g.getImageData(0,0,w,h).data,v=new Array(8).fill(0);for(let y=0;y<h;y++)for(let x=0;x<w;x++)v[(y>>3)*2+(x>>3)]+=d[(y*w+x)*4+3]/16320;const m=v.reduce((a,b)=>a+b)/8;max=Math.max(max,m);return{ch,v,m,x:/\w/.test(ch)&&ch!=='_'?.26:0}});
 for(const l of tabela){l.v=l.v.map(x=>Math.min(1,x/max*.92));l.m=l.v.reduce((a,b)=>a+b)/8}lisas=[...LISA].map(c=>tabela.find(l=>l.ch===c))
}
function letra(v){
 let k=0;for(let i=0;i<8;i++)k=k*8+Math.round(v[i]*7);let r=memo.get(k);if(r)return r;
 let m=0,melhor=9;for(const x of v)m+=x/8;
 if(Math.max(...v)-Math.min(...v)<.16){for(const l of lisas)if(Math.abs(l.m-m)<melhor){melhor=Math.abs(l.m-m);r=l.ch}memo.set(k,r);return r} // área lisa: rampa clássica
 for(const l of tabela){let e=(l.m-m)**2*3+l.x;for(let i=0;i<8;i++)e+=(l.v[i]-v[i])**2;if(e<melhor){melhor=e;r=l.ch}}
 memo.set(k,r);return r}
// uma camada: preto é tinta, branco é papel (cobre o que está atrás), vazio não mexe. Unidade = 1 linha = 2 colunas.
// guarda: nome para reaproveitar camada parada. luz(x,y): multiplica a tinta da célula
function tinta(q,cor,fn,{guarda,luz}={}){
 medeLetras();const C=q.C,L=q.L,nome=guarda&&guarda+C+'x'+L;let r=nome&&guardadas.get(nome);
 if(!r){r=[];const w=C*4,h=L*8;if(G.canvas.width!==w||G.canvas.height!==h){G.canvas.width=w;G.canvas.height=h}
  G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.clearRect(0,0,w,h);G.setTransform(8,0,0,8,0,0);G.fillStyle=G.strokeStyle='#000';G.lineCap=G.lineJoin='round';G.lineWidth=.3;G.save();fn(G);G.restore();
  const d=G.getImageData(0,0,w,h).data,v=new Array(8);
  for(let y=0;y<L;y++)for(let x=0;x<C;x++){let cobre=0,soma=0;
   for(let b=0;b<4;b++)for(let a=0;a<2;a++){let s=0;for(let j=0;j<2;j++)for(let i=0;i<2;i++){const o=((y*8+b*2+j)*w+x*4+a*2+i)*4,al=d[o+3]/255;cobre+=al;s+=al*(1-d[o]/255)}v[b*2+a]=s/4;soma+=s/4}
   if(!cobre)continue;if(luz){const f=luz(x,y);soma*=f;for(let i=0;i<8;i++)v[i]=lim(v[i]*f)}
   const ch=soma<.28?' ':letra(v);if(ch!==' ')r.push([x,y,ch]);else if(cobre>16)r.push([x,y,' '])}
  if(nome)guardadas.set(nome,r)}
 for(const[x,y,ch]of r)q.um(x,y,ch,cor)}

// ferramentas de desenho (em unidades de linha)
const tom=t=>{const c=Math.round(255*(1-t));return`rgb(${c},${c},${c})`};
const forma=(g,pts,enche,traco)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(enche!=null){g.fillStyle=tom(enche);g.fill()}if(traco){g.strokeStyle='#000';g.lineWidth=traco;g.stroke()}};
const ret=(g,x,y,w,h,enche,traco)=>forma(g,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],enche,traco);
const bola=(g,x,y,r,enche,traco)=>{g.beginPath();g.arc(x,y,r,0,TAU);if(enche!=null){g.fillStyle=tom(enche);g.fill()}if(traco){g.strokeStyle='#000';g.lineWidth=traco;g.stroke()}};
const fio=(g,pts,l=.3,t=1)=>{g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=3)pts[i+2]?g.bezierCurveTo(...pts[i],...pts[i+1],...pts[i+2]):g.lineTo(...pts[i]);g.lineWidth=l;g.strokeStyle=tom(t);g.stroke()};
const reta=(g,x0,y0,x1,y1,l=.3,t=1)=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineWidth=l;g.strokeStyle=tom(t);g.stroke()};
const arco=(g,x,y,r,a,b,l=.3,ry=r)=>{g.beginPath();g.ellipse(x,y,r,ry,0,a,b);g.lineWidth=l;g.strokeStyle='#000';g.stroke()};

// sol de pincel: cheio em cima, desfeito em faixas de névoa embaixo
const sol=(g,x,y,r,t=0,p=1)=>{bola(g,x,y,r*p,.8);g.globalCompositeOperation='destination-out';for(let i=0;i<4;i++){const yy=y+r*(.3+i*.19);g.fillRect(x-r*1.1+Math.sin(t*.3+i*2)*r*.25,yy,r*2.2,.16+i*.13)}g.globalCompositeOperation='source-over'};

// rosto do monitor. tipo: x, susto, feliz, fim. ox,oy: para onde olha
function rosto(g,x,y,tipo,{t=0,ox=0,oy=0,l=.62}={}){
 const pisca=t%4.3>4.1;
 for(const s of[-1,1]){const a=x+s*3.3,b=y-1.1;
  if(tipo==='x'){reta(g,a-1.35,b-1.35,a+1.35,b+1.35,l);reta(g,a+1.35,b-1.35,a-1.35,b+1.35,l)}
  else if(tipo==='susto'){bola(g,a,b,1.55,0,l*.75);bola(g,a+ox*.5,b+oy*.4,.5,1)}
  else if(tipo==='feliz')arco(g,a,b+.7,1.35,Math.PI*1.05,Math.PI*1.95,l,1.7);
  else if(pisca)reta(g,a-.9,b,a+.9,b,l*.8);else{g.beginPath();g.ellipse(a+ox*.4,b+oy*.3,.72,1.15,0,0,TAU);g.fillStyle='#000';g.fill()}}
 if(tipo==='x')reta(g,x-1.5,y+2.5,x+1.5,y+2.5,l*.8);
 else if(tipo==='susto'){g.beginPath();for(let i=0;i<=24;i++){const a=x-2.2+i*.183;g.lineTo(a,y+2.6+Math.sin(i*1.05+t*9)*.4)}g.lineWidth=l*.75;g.strokeStyle='#000';g.stroke()}
 else if(tipo==='feliz'){g.beginPath();g.arc(x,y+1.2,2.1,.12,Math.PI-.12);g.closePath();g.fillStyle='#000';g.fill()}
 else arco(g,x,y+1.2,1.7,.35,Math.PI-.35,l*.8,1.5)}

// monitor: moldura de 16 x 12 com o canto em x,y e pé até o chão em y+chao. A tela útil começa em x+1.1,y+1.1 e mede 13.8 x 9.4
function monitor(g,x,y,chao=15.6){
 forma(g,[[x+6.6,y+12],[x+9.4,y+12],[x+10,y+chao-.8],[x+6,y+chao-.8]],.55,.3);ret(g,x+3.6,y+chao-.9,8.8,.9,1);
 ret(g,x-.3,y-.1,16.6,12.2,0);ret(g,x,y,16,12,.78);ret(g,x+1,y+1,14,9.7,0,.22);bola(g,x+8,y+11.4,.22,0)}

// gabinete aberto, 13.5 x 16.1, canto em 0,0
const VX=5.1,VY=5.3,VR=3.6;
function gabinete(g){
 ret(g,1,15.4,2.2,.8,1);ret(g,10.3,15.4,2.2,.8,1);ret(g,-.6,-.6,14.7,16,0);ret(g,0,0,13.5,15.6,0,.5);
 ret(g,.9,.9,11.7,11.6,.12);                                                            // placa
 bola(g,VX,VY,VR+.35,0,.36);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])bola(g,VX+a*3.35,VY+b*3.35,.3,1);
 for(let i=0;i<3;i++){const x=9.3+i*1.15;ret(g,x-.2,1.3,1,7.9,0);ret(g,x,1.5,.62,7.5,.9)}  // memórias
 ret(g,1.5,10,10.7,1.9,.6,.24);bola(g,4.1,10.95,.66,0);bola(g,7.4,10.95,.66,0);              // placa de vídeo
 ret(g,.9,13.1,7,1.8,0,.24);for(let i=0;i<5;i++)reta(g,1.9+i*.8,13.6,1.9+i*.8,14.4,.24,.9);bola(g,6.7,14,.42,1); // fonte
 ret(g,8.7,13.1,3.9,1.8,.42,.24)}                                                          // disco
const helice=(g,x,y,r,a)=>{for(let i=0;i<4;i++){g.save();g.translate(x,y);g.rotate(a+i*TAU/4);g.beginPath();g.moveTo(.3,0);g.bezierCurveTo(r*.3,-r*.5,r*.8,-r*.62,r*.93,-r*.1);g.bezierCurveTo(r*.7,-r*.05,r*.4,.05,.3,.35);g.closePath();g.fillStyle=tom(.9);g.fill();g.restore()}bola(g,x,y,r*.2,1)};

function caracol(g,x,y,t){
 const e=Math.sin(t*2.2)*.3;g.beginPath();g.moveTo(x-6-e,y);g.bezierCurveTo(x-3,y-1.7,x+1,y-1.5,x+2.6,y-1.7);g.bezierCurveTo(x+3.2,y-3.4,x+3.6,y-4.4,x+5,y-4.4);g.bezierCurveTo(x+7,y-4.4,x+6.6,y-1,x+5+e,y);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=.42;g.strokeStyle='#000';g.stroke();
 reta(g,x+4.6,y-4.4,x+4.1,y-6.4,.4);reta(g,x+5.8,y-4.3,x+6.7,y-6.2,.4);bola(g,x+4,y-6.6,.5,1);bola(g,x+6.8,y-6.4,.5,1);bola(g,x+5.3,y-3,.3,1);
 bola(g,x-1.6,y-4.3,3.5,0);bola(g,x-1.6,y-4.3,3.2,.8);g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU*1.6+.4,r=.3+i/60*2.5;g.lineTo(x-1.6+Math.cos(a)*r,y-4.3+Math.sin(a)*r)}g.lineWidth=.6;g.strokeStyle='#fff';g.stroke()}

function galho(q,t,x0,y0,e){ // ramo de ameixeira que entra pelo canto; e = escala
 const P=g=>{g.translate(x0,y0);g.scale(e,e)};
 tinta(q,'k',g=>{P(g);fio(g,[[-3,2.6],[2,3],[4,.6],[8,1.4]],.7);fio(g,[[8,1.4],[11,2],[13,3.4],[17,2.6]],.42);fio(g,[[4.6,1.5],[6,3.6],[7.5,4],[9.5,5.4]],.36);fio(g,[[11,2.2],[12.5,.9],[13.5,.8],[14.6,0]],.3)},{guarda:'galho'+x0+y0+e});
 const fl=[[8.2,1.1],[9.7,5.5],[14.7,0],[17.2,2.5],[12.4,2.9],[3.6,1.2],[6.6,3.5]];
 tinta(q,'b',g=>{P(g);fl.forEach(([x,y],i)=>{const r=(i%3?.62:.85);for(let k=0;k<5;k++)bola(g,x+Math.cos(k*TAU/5+i)*r*.8,y+Math.sin(k*TAU/5+i)*r*.8,r*.55,.62)})},{guarda:'flor'+x0+y0+e});
 for(const[x,y]of fl.slice(0,4))q.um((x0+x*e)*2,y0+y*e,'o','a');
 for(let i=0;i<2;i++){const u=(t*.07+i*.5+.18)%1,x=x0+(9+i*5)*e+u*9+Math.sin(t*.9+i*3)*1.3,y=y0+3*e+u*(q.L-y0-8);if(u<.96)q.um(x*2,y,"*~'"[(t*1.6+i|0)%3],'b')}}

// quadro da oficina: devolve escala e origem do grupo gabinete + monitor (35 x 26 unidades)
function bancada(q,t){
 const W=q.C/2,H=q.L,S=Math.min(W/35.5,H/25.6),O=W/2-.2*S,i=pc.i,Y=y=>H+(y-25.6)*S,chao=21.6,
  P=g=>{g.translate(O,H-25.6*S);g.scale(S,S)},cx=x=>(O+x*S)*2,nome=s=>s;
 const ciclo=t%2.9,ligado=i===0?false:i===1?ciclo>.35&&ciclo<1.75:true,parado=i===5&&t%8>4;
 const GX=-16.6,GY=5.95,MX=.6,MY=5.7,TX=MX+8,TY=MY+5.9;
 tinta(q,'a',g=>{P(g);g.beginPath();g.rect(-99,-9,199,MY+18);g.clip();sol(g,TX,10.1,9.5,t)});
 if(W/S>46)galho(q,t,-1,H*.03,S*1.05);else if(i!==2)galho(q,t,-2.5,-.7,S);
 tinta(q,'k',g=>{P(g);const l=W/S/2+2;reta(g,-l,chao,l,chao,.34);reta(g,-l,chao+1.6,l,chao+1.6,.34);for(const x of[-14.5,13.2]){ret(g,x,chao+1.6,2.6,4,.28,.3);ret(g,x+.4,chao+.35,1.8,.95,.95)}
  
  g.save();g.translate(GX,GY-.45);gabinete(g);g.restore();monitor(g,MX,MY,chao-MY)},{guarda:'mesa'});
 {const r=sorte(3);for(let x=0;x<q.C;){const n=6+r()*16|0,a=r();if(a<.5)for(let k=0;k<n&&x+k<q.C;k++){const y=Math.floor(Y(chao+.75)),o=y*q.C+x+k;if(q.c[o]===' ')q.um(x+k,y,a<.25?'-':'~','f')}x+=n}} // veio da madeira
 // cabo do gabinete ao monitor, com a força correndo quando ligado
 tinta(q,'k',g=>{P(g);fio(g,[[GX+13.6,18.4],[-1.2,18.4],[-1.6,20.6],[.6,20.6],[3,20.6],[5,18.4],[7,18.8]],.3)},{guarda:'cabo'});
 const ang=i===1?(ligado?t*5:.3):parado?1:i===7?t*1.2:ligado?t*4.2:.3;
 tinta(q,ligado?'k':'m',g=>{P(g);helice(g,GX+VX,GY-.45+VY,VR,ang)});
 q.um(cx(GX+12.1),Y(GY+.9),ligado?'@':'.',ligado?'a':'m');
 const ox=lim((q.mx/2-O-TX*S)/20,-1,1)*(q.mx<-50?0:1),oy=lim((q.my-Y(TY))/10,-1,1)*(q.my<-50?0:1);
 const txt=(x,y,s,c,b)=>q.pc(cx(x),Math.round(Y(y)),s,c,b),pe=(s,c)=>q.pc(cx(TX),Math.round(Y(MY+10.7))-2,s,c),K=(c,fn,o)=>tinta(q,c,g=>{P(g);g.beginPath();g.rect(MX+1.15,MY+1.15,13.7,9.4);g.clip();fn(g)},o);
 const risca=c=>K(c,g=>{for(let k=-10;k<16;k+=1.9)reta(g,MX+k,MY+11,MX+k+9,MY+1,.16,.8)},{guarda:'risca'});
 if(i===0){risca('f');K('k',g=>{rosto(g,TX,TY,'x',{l:.66})});}
 if(i===1){
  if(ligado)K('k',g=>{const a=fase(ciclo,.35,.5);if(a<1)ret(g,TX-7*a,TY-.35,14*a,.7,1);else rosto(g,TX,TY,ciclo<1.5?'fim':'susto',{t,ox,oy})});
  else{risca('f');const d=ciclo>1.75?ciclo-1.75:9;if(d<.3)K('k',g=>{const a=1-d/.3;ret(g,TX-7*a,TY-.25,14*a,.5,1)});else K('k',g=>{arco(g,TX,TY+.3,2.6,-Math.PI*.3,Math.PI*1.3,.6);reta(g,TX,TY-3.2,TX,TY-.2,.6)})}
  if(ciclo%1.4<.75&&ciclo>.3)txt(GX+6.8,1.6,ciclo<1.4?'clic! liga':'clic! apaga',ciclo<1.4?'a':'k')}
 if(i===2){
  const u=t%1.1;K('k',g=>rosto(g,TX,TY,'susto',{t,ox,oy}));
  tinta(q,'a',g=>{P(g);for(let k=0;k<3;k++){const r=1.6+((t*3.4+k*1.9)%5.7);arco(g,GX+12.4,GY-.7,r,-Math.PI*.92,-Math.PI*.3,.34-.02*r)}});
  for(let k=0;k<3;k++){const v=(t*.5+k/3)%1;if(v<.9)q.p(cx(GX+14+k*2.1+Math.sin(v*5+k)*.5),Y(5.6-v*6),k%2?'BIP':'ピ','a')}
  if(u<.5)q.p(cx(GX+10.6),Y(GY+.9),'(@)','a')}
 if(i===3){
  risca('f');const w=11,a=8.2,b=5.6,vai=(v,m)=>{v%=m*2;return v>m?2*m-v:v},x=MX+1.7+w/2/S/2*2+vai(t*1.5+2,a-w/S/2),y=MY+2.6+vai(t*.8+1,b);
  const X=Math.round(cx(x)-w/2),Yy=Math.round(Y(y));q.limpa(X-1,Yy-1,w+2,3);if(S>1.15){q.p(X-2,Yy-1,' '.repeat(15),'p','k');q.p(X-2,Yy,'   sem sinal   ','p','k');q.p(X-2,Yy+1,' '.repeat(15),'p','k')}else q.p(X,Yy,' sem sinal ','p','k')}
 if(i===4){
  const u=t%3.2,some=fase(u,1.5,2.6);
  K('k',g=>{g.globalAlpha=1;const x=TX-3.9,y=TY-.7;ret(g,x-2.5,y-3.1,5,6.2,0,.36);bola(g,x,y-.7,1.9,.16,.3);bola(g,x,y-.7,.45,1);fio(g,[[x+1.7,y+2.3],[x+1,y+.6]],.45);bola(g,x+1.7,y+2.3,.4,1);
   if(some){const r=sorte(5);g.globalCompositeOperation='destination-out';for(let b=0;b<14;b++)for(let a=0;a<12;a++)if(r()<some*1.05)g.fillRect(x-3+a*.5,y-3.5+b*.5,.5,.5)}});
  K('a',g=>{g.font='600 9px "Shippori Mincho",serif';g.textAlign='center';g.textBaseline='middle';if(u>.25)g.fillText('?',TX+3.4,TY-.5)});
  pe('disco não achado','k')}
 if(i===5){
  const p=t%8,a=p<4?p*2.6-p*p*.1:8.8;
  K('k',g=>{const r=2.9;for(let k=0;k<46;k++){const b=a+k*.118,l=.35+.75*k/46;bola(g,TX+Math.cos(b)*r,TY-1.1+Math.sin(b)*r,l*.62,1)}});
  if(parado){pe('travou aqui','a');K('a',g=>{const x=TX+5.3,y=TY-3.3;reta(g,x-.8,y-.8,x+.8,y+.8,.45);reta(g,x+.8,y-.8,x-.8,y+.8,.45)})}
  else pe('iniciando'+'.'.repeat(p*2%4|0).padEnd(3,'¬'),'m')}
 if(i===6){
  const x0=Math.round(cx(MX+1.1)),x1=Math.round(cx(MX+14.9)),y0=Math.round(Y(MY+1.1)),y1=Math.round(Y(MY+10.6)),largo=S>1.15,n=Math.min(99,Math.floor(t*9));
  q.limpa(x0,y0,x1-x0,y1-y0);
  tinta(q,'p',g=>{P(g);const x=largo?MX+4.6:TX-.6,y=MY+(largo?4.6:4.4);bola(g,x-2,y-1.4,.75,1);bola(g,x-2,y+1.4,.75,1);g.beginPath();g.ellipse(x+3.6,y,3,3.5,0,Math.PI*.64,Math.PI*1.36);g.lineWidth=1.05;g.strokeStyle='#000';g.stroke()});
  q.p(x0+2,y1-2,largo?'Seu PC teve um problema. '+n+'%':'deu problema. '+n+'%','p');
  if(largo)['erro 0x0000','memória?','driver?'].forEach((s,k)=>q.p(Math.round(cx(MX+8.6)),Math.round(Y(MY+2.6))+k*2,s,'p'));
  for(let y=y0;y<y1;y++)q.b.fill('z',y*q.C+x0,y*q.C+x1)}
 if(i===7){
  const u=(t*.55+7.2)%20;K('k',g=>caracol(g,MX-2+u*1.1,MY+8.4,t));
  const X=cx(MX+1.7),n=Math.round(25*S);for(let k=0;k<n;k++)if(X+k<cx(MX-8+u*1.1))q.um(X+k,Y(MY+8.9),k%3?'.':'~','m');
  pe('abrindo... 3%','m')}
 // vapor e xícara só quando há espaço
 if(W/S>48){const x=21.3;tinta(q,'k',g=>{P(g);g.beginPath();g.moveTo(x-2,chao-3);g.bezierCurveTo(x-2,chao-.6,x-1.2,chao-.3,x,chao-.3);g.bezierCurveTo(x+1.2,chao-.3,x+2,chao-.6,x+2,chao-3);g.closePath();g.fillStyle=tom(.35);g.fill();g.lineWidth=.32;g.stroke()},{guarda:'copo'});
  for(let k=0;k<5;k++)q.um(cx(x+Math.sin(t*.9+k*1.1)*.7),Y(chao-4.2-k),k%2?'(':')','f')}
}

// peças de encaixe 木組み: a da esquerda tem a espiga em cima, a da direita tem o rasgo que só recebe de um jeito. Altura 4.6, corpo 5
const ESPIGA=[[0,0],[5,0],[5,.9],[7.4,.5],[7.4,2.7],[5,2.3],[5,4.6],[0,4.6]],RASGO=[[0,0],[7.4,0],[7.4,4.6],[0,4.6],[0,2.3],[2.4,2.7],[2.4,.5],[0,.9]];
const veios=(g,x,w,y=0)=>{for(const[a,b,c]of[[.5,.72,.1],[.2,.85,.52],[.45,.95,.8]])fio(g,[[x+w*a*.6,y+4.6*c+.2],[x+w*.45,y+4.6*c-.1],[x+w*.6,y+4.6*c+.5],[x+w*b,y+4.6*c+.15]],.16,.55)};
const espiga=(g,t=0,l=.34)=>{forma(g,ESPIGA,t,l);veios(g,.3,4.6)},rasgo=(g,t=.3,l=.34)=>{forma(g,RASGO,t,l);veios(g,2.9,4.4)};
const em=(g,x,y,a,e,fn)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(e,e);fn(g);g.restore()};

function passos(q,t){
 const W=q.C/2,Z=W/3,S=Math.min(Z/12.2,q.L/13.6),top=(q.L-13.2*S)/2,u=t%6.4,chao=12.6,
  P=(g,i)=>{g.translate(Z*(i+.5),top);g.scale(S,S)},X=(i,x)=>(Z*(i+.5)+x*S)*2,Y=y=>top+y*S;
 // 1. o monte
 tinta(q,'k',g=>{P(g,0);const M=[[-5.7,8.5,0,.84,0,.5],[.1,8.7,0,.8,1,0],[-4.9,4.9,.16,.8,1,0],[1,6.4,-.3,.74,0,.55],[-1.9,2,.24,.78,0,0]];
  for(const[x,y,a,e,k,c]of M)em(g,x,y,a,e,g=>forma(g,k?RASGO:ESPIGA,c,.42))},{guarda:'pmonte'});
 if(u<.9||u>5.6)q.pc(X(0,.5),Y(1),'?','a');
 // 2. a bancada de teste
 const exame=u>1.1&&u<3.3;
 tinta(q,'k',g=>{P(g,1);ret(g,-5.6,9,11.2,1,.5,.32);for(const s of[-1,1]){ret(g,s*4.3-.5,10,1,2.6,.5,.28)}},{guarda:'pmesa'});
 // 3. o encaixe
 tinta(q,'k',g=>{P(g,2);em(g,-1.1,8.4,0,.9,g=>rasgo(g,.38));},{guarda:'prasgo'});
 const junto=u<3.2||u>4.7;
 if(junto)tinta(q,'k',g=>{P(g,2);em(g,-5.6,8.4,0,.9,g=>espiga(g))},{guarda:'pespiga'});
 // a peça da vez: sai do monte, é examinada e vai para o encaixe
 if(u<4.7){const a=suave(fase(u,0,1)),b=suave(fase(u,3.3,4.2)),c=cai(fase(u,4.35,4.7)),e=.84+.06*b;
  const x0=Z*.5-1*S,y0=3,x1=Z*1.5-3.1*S,y1=9-4.6*.84-.1,x2=Z*2.5-8.3*S,y2=8.4;
  const x=x0+(x1-x0)*a+(x2-x1)*b+c*2.7*S,y=y0+(y1-y0)*a+(y2-y1)*b-Math.sin(a*Math.PI)*2.2-Math.sin(b*Math.PI)*3;
  if(u>.02)tinta(q,'k',g=>{g.translate(x,top+y*S);g.scale(S,S);em(g,0,0,(1-a)*.14+Math.sin(b*Math.PI)*.35,e,g=>espiga(g))})}
 if(exame){const l=Math.sin((u-1.1)*2.6)*2.6,y=5.2;tinta(q,'a',g=>{P(g,1);arco(g,l,y,2.5,0,TAU,.5);reta(g,l+1.9,y-1.9,l+3.9,y-4,.75)})}
 if(u>3.3&&u<4.3)q.pc(X(1,0),Y(6),'ok','a');
 const r=u>4.7?fase(u,4.7,5.5):u<3.2?1:0;if(r>0)tinta(q,'a',g=>{P(g,2);const k=r<1?r*1.4:0;for(let i=0;i<7;i++){const a=-Math.PI*(.12+i*.127),p=(r<1?0:Math.sin(t*2+i*2)*.25);reta(g,.4+Math.cos(a)*(4+k+p),8.4+Math.sin(a)*(2.2+k+p),.4+Math.cos(a)*(5.3+k*1.6+p),8.4+Math.sin(a)*(4+k*1.6+p),.4)}});
 const c=Math.floor(Y(chao)-.15);for(let x=0;x<q.C;x++)if(q.c[c*q.C+x]===' ')q.um(x,c,'_','f');
}

// segurança: a mão descarrega a estática no metal do gabinete, com o cabo solto no chão
function antes(q,t){
 const W=q.C/2,S=Math.min(W/33,q.L/26),O=(W-33*S)/2,T=(q.L-25.4*S)/2,P=g=>{g.translate(O,T);g.scale(S,S)},X=x=>(O+x*S)*2,Y=y=>T+y*S,chao=23.6;
 tinta(q,'k',g=>{P(g);reta(g,-20,chao,60,chao,.3);
  ret(g,19,2,12.6,20.7,0,.55);ret(g,20.2,3.2,10.2,18.3,.22);ret(g,20,22.7,2.4,.8,1);ret(g,28.2,22.7,2.4,.8,1);
  for(let j=0;j<5;j++)for(let i=0;i<7;i++)bola(g,22+i*1.1+(j%2)*.5,5+j*1.05,.3,1);           // grade
  ret(g,21.6,12.2,7.4,2,0,.28);reta(g,22.6,13.2,26,13.2,.3);ret(g,21.6,15.6,7.4,2,0,.28);reta(g,22.6,16.6,26,16.6,.3);bola(g,25.3,19.6,.75,0,.35);
  ret(g,1.4,14,4.8,4.6,0,.4);bola(g,2.9,16.3,.5,1);bola(g,4.7,16.3,.5,1)},{guarda:'acaixa'}); // tomada vazia na parede
 tinta(q,'k',g=>{P(g);fio(g,[[19,21.2],[16,21.2],[17.5,22.9],[14.8,22.5],[12.6,22.2],[14,20.9],[12.2,21.3]],.55);
  em(g,12.4,21.3,Math.PI+.08,1.12,g=>{forma(g,[[0,-1.2],[2.4,-1.2],[3,-.6],[3,.6],[2.4,1.2],[0,1.2]],.6,.35);reta(g,3.2,-.55,4.9,-.55,.42);reta(g,3.2,.55,4.9,.55,.42)})},{guarda:'afio'});
 const u=t%3.6,toca=u<2.9?0:Math.sin(fase(u,2.9,3.6)*Math.PI),dx=-toca*1.5;
 tinta(q,'k',g=>{P(g);g.translate(dx,0);const D=(x0,y0,x1,y1,l)=>{reta(g,x0,y0,x1,y1,l);reta(g,x0,y0,x1,y1,l-.8,0)};
  forma(g,[[-9,4.6],[3.2,5.6],[3.2,12],[-9,13]],.5,.4);ret(g,2.6,5.1,1.7,7.3,0,.4);                                   // manga
  forma(g,[[4.3,6.4],[8,5.6],[11.4,6.5],[12.4,9],[11.5,12],[8,12.4],[4.3,11.3]],0,.4);ret(g,3.9,6.7,1.8,4.3,0);    // palma
  D(10.4,7.5,17.6,7.9,2.1);ret(g,8.4,6.65,3,1.75,0);                                                              // indicador
  D(10.6,9.5,13.4,9.7,2);D(10.4,11.1,12.9,11.3,1.9);D(9.8,12.6,11.8,12.7,1.7);ret(g,7,8.8,3.4,3.1,0);          // dedos dobrados
  reta(g,7.2,7.2,10.4,9.5,2.1);reta(g,7.2,7.2,10.4,9.5,1.3,0);ret(g,5.6,6.6,2,2.4,0);reta(g,17.5,7.3,18.1,7.5,.22)});
 tinta(q,'a',g=>{P(g);const k=toca?0:.75+.25*Math.sin(t*7),x=18.6,y=6.4;if(!k)return;for(let i=0;i<6;i++){const a=-Math.PI*(.5+(i-2.6)*.17),r=1.9+(i%2)*1.3*k;const p=[x+Math.cos(a)*1.1,y+Math.sin(a)*1.1];reta(g,...p,x+Math.cos(a)*(r+.9),y+Math.sin(a)*(r+.9),.42)}});
 if(!toca)for(let k=0;k<3;k++){const v=(t*.55+k/3)%1;q.um(X(19+v*9),Y(3.9)-0,'.','a')}
}

// a mestra da oficina
function retrato(q,t){
 const W=q.C/2,S=Math.min(W/31,q.L/29),O=W/2,T=q.L-29*S,P=g=>{g.translate(O,T+Math.sin(t*1.1)*0);g.scale(S,S)};
 const fala=ASCII.agora()-ASCII.fala,abre=fala>=0&&fala<1.6?Math.abs(Math.sin(fala*11))*.9+.1:0,p=t%4.6,pisca=p>4.35||(p>3.9&&p<4);
 tinta(q,'a',g=>{P(g);sol(g,0,12.5,13,t)});
 tinta(q,'k',g=>{P(g);
  g.beginPath();g.moveTo(-16,29.6);g.bezierCurveTo(-15,23.5,-9,22.4,-4,21.2);g.lineTo(4,21.2);g.bezierCurveTo(9,22.4,15,23.5,16,29.6);g.closePath();g.fillStyle='#fff';g.lineWidth=1.3;g.strokeStyle='#fff';g.stroke();g.fillStyle=tom(.72);g.fill(); // casaco
  forma(g,[[-3,18.5],[3,18.5],[3.4,22],[0,27.6],[-3.4,22]],0,.34);                                                                       // pescoço
  forma(g,[[-3.3,20.6],[-5.3,21.6],[-1.4,29.6],[1.6,29.6]],0,.36);forma(g,[[3.3,20.6],[5.3,21.6],[-.6,30],[-3.4,30]],0,.36);            // gola
  bola(g,0,1.9,3.4,0);bola(g,0,2.1,2.9,.92);                                                                                              // coque
  g.beginPath();g.ellipse(0,10.6,8.6,8.6,0,0,TAU);g.fillStyle='#fff';g.fill();g.beginPath();g.ellipse(0,10.8,7.9,8,0,Math.PI*.9,Math.PI*2.1);g.closePath();g.fillStyle=tom(.92);g.fill();
  for(const s of[-1,1]){g.beginPath();g.ellipse(s*6.9,13.4,1.2,1.9,0,0,TAU);g.fillStyle='#fff';g.fill();g.lineWidth=.34;g.strokeStyle='#000';g.stroke()}
  g.beginPath();g.moveTo(-6.3,8.4);g.bezierCurveTo(-7,15,-5.4,20.2,0,20.6);g.bezierCurveTo(5.4,20.2,7,15,6.3,8.4);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=.36;g.stroke();
  g.lineWidth=.3;g.strokeStyle='#fff';for(let i=-3;i<4;i++)fio(g,[[i*.55,4.4],[i*1.2,5.2],[i*1.7,6],[i*2,7.2]],.26,0);arco(g,0,2.1,1.5,-.4,2.6,.01);
  g.beginPath();g.moveTo(-7.5,7.2);g.quadraticCurveTo(0,5.3,7.5,7.2);g.lineTo(7.2,9.8);g.quadraticCurveTo(0,7.9,-7.2,9.8);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=.36;g.strokeStyle='#000';g.stroke(); // faixa
  forma(g,[[7.1,7.4],[9.6,5.6],[10.4,7.4],[7.5,8.6]],0,.34);forma(g,[[7.3,8.6],[10.6,9],[10.2,11],[7.4,9.6]],0,.34)},{guarda:'rbase'});
 tinta(q,'m',g=>{P(g);g.beginPath();g.moveTo(3.4,10);g.bezierCurveTo(6.5,13,4.6,18,1,20);g.bezierCurveTo(5.2,19.6,6.4,15,5.9,10);g.closePath();g.fillStyle=tom(.34);g.fill();for(let i=0;i<5;i++)reta(g,-5.2+i*2.4,7.5-Math.cos((i-2)*.5)*.5,-4.4+i*2.4,7.9-Math.cos((i-2)*.5)*.5,.3,.8);},{guarda:'rsombra'});
 tinta(q,'a',g=>{P(g);reta(g,-5.2,3.9,5.4,-.1,.55);bola(g,5.5,-.1,.8,1)},{guarda:'rgrampo'});
 tinta(q,'k',g=>{P(g);
  for(const s of[-1,1]){const x=s*3.05,y=12.9;bola(g,x,y,2.35,0,.46);
   if(pisca)arco(g,x,y-.6,1.2,.25,Math.PI-.25,.4,1);else{const ox=q.mx<-50?0:lim((q.mx/2-O)/30,-1,1)*.5;g.beginPath();g.ellipse(x+ox,y+.1,.62,.85,0,0,TAU);g.fillStyle='#000';g.fill();arco(g,x,y+.2,1.35,Math.PI*1.15,Math.PI*1.85,.3,1.3)}
   fio(g,[[x-1.6,10-(s>0?.15:-.2)],[x-.5,9.6],[x+.6,9.6],[x+1.7,10.05+(s>0?.2:-.15)]],.38)}
  fio(g,[[-.7,12.6],[-.3,12.2],[.3,12.2],[.7,12.6]],.36);fio(g,[[.3,13.8],[.5,15],[.9,15.8],[-.3,15.9]],.3);
  if(abre){g.beginPath();g.ellipse(0,17.5,1.5,.35+abre*.8,0,0,TAU);g.fillStyle='#000';g.fill()}else fio(g,[[-2,17.1],[-1,17.9],[1,17.9],[2.1,17]],.4)});
}

// KEYED em peças: cada letra é um poste e as traves que entram nele. Caixa de 5 x 7
const CAUDA=(y,a=1.4)=>[[1.55,y],[1.55,y+a*.22],[.75,y+a*.02],[.75,y+a*.98],[1.55,y+a*.78],[1.55,y+a]];
const trave=(y,l,a=1.4)=>[...CAUDA(y,a),[l,y+a],[l,y]];
const POSTE=[[0,0],[1.55,0],[1.55,7],[0,7]],NOME={
 K:[POSTE,[[1.55,2.7],[3.15,0],[5,0],[2.9,3.5],[1.55,5.1]],[[2.5,4],[3.35,2.75],[5.1,7],[3.3,7],[2.15,4.5]]],
 E:[POSTE,trave(0,4.7),trave(2.8,4.1),trave(5.6,4.7)],
 Y:[[[1.72,3.5],[3.28,3.5],[3.28,7],[1.72,7]],[[0,0],[1.75,0],[2.5,1.9],[2.5,3.9],[1.72,3.9]],[[5,0],[3.25,0],[2.5,1.9],[2.5,3.9],[3.28,3.9]]],
 D:[POSTE,trave(0,3.3),trave(5.6,3.3),[[3.3,0],[5,1.7],[5,5.3],[3.3,7],[3.3,5.6],[3.5,4.9],[3.5,2.1],[3.3,1.4]]]};
// desenha o nome dentro da caixa x,y,w,h (em linhas). e: segundos desde o começo; halo: margem de papel em volta. Devolve a linha de baixo
function letreiro(q,x,y,w,h,e,t,halo=0){
 const u=w/28.2,v=Math.min(h/7,u*(u<1.6?2.3:1.5)),y0=Math.round(y+(h-v*7)/2);
 tinta(q,'k',g=>{for(const branco of halo?[1,0]:[0])[...'KEYED'].forEach((L,i)=>NOME[L].forEach((p,k)=>{
  const a=.18+i*.17+k*.22,f=fase(e,a,a+.34);if(!f)return;const o=1-cai(f),bate=e-a-.34,b=bate>0&&bate<.16?Math.sin(bate/.16*Math.PI)*.18:0;
  const dx=k?o*(L==='Y'&&k===1?-9:9):0,dy=k?0:-o*(y0/v+8);
  forma(g,p.map(([a,c])=>[x+(i*5.8+a+dx)*u,y0+(c+dy+(k?0:b))*v]),branco?0:.84);g.lineWidth=branco?halo*2:u<1.6?.1:Math.min(.34,u*.16);g.strokeStyle='#fff';g.stroke()}))},
 {luz:(cx,cy)=>{const s=cx/2-(t*14%(w*2.2)-w*.4)-cy*.5,l=Math.exp(-s*s/(w*.5));return 1-.62*l-.13*(Math.sin(cy*2.1+Math.sin(cx*.05)*2)>.55)}});
 return Math.round(y0+v*7)}
function nome(q,t,e){
 const W=q.C/2,H=q.L,m=H>16,b=letreiro(q,.4,m?1:0,W-.8,H-2,e,t),X=q.C-(m?11:10);if(e<2)return;
 if(m)for(const y of[b-2,b])q.p(X,y,'        ','p','a');q.p(X,b-(m?1:0),' キード ','p','a');
}
Object.assign(CENAS,{bancada,passos,antes,retrato,nome});
ASCII.oficina={tinta,tom,forma,ret,bola,fio,reta,arco,sol,rosto,monitor,espiga,rasgo,em,letreiro,lim,fase,suave,para,cai};
}
