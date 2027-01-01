// Fotos reais viradas em caracteres, ao vivo, na placa de vídeo. <canvas data-foto="nome"> usa fotos/nome.webp ou uma cena de CENAS.
// Cada cena pinta um quadro pequeno (foto + o que se mexe); o shader troca cada célula por uma letra com a mesma quantidade de tinta.
const FOTO=(()=>{
const LEG={torii:"Portal torii na água",crt:"Monitor antigo de tubo",junta1:"Mãos montando um encaixe japonês chidori",junta2:"A terceira peça entra no encaixe chidori",placa:"Processador em uma placa-mãe",mao:"Mão segurando um pente de memória",farol:"Onda estourando em um farol",bambu:"Floresta de bambu em Arashiyama",janela:"Janela redonda e janela shoji do templo Genkoan",fuji:"Xilogravura do monte Fuji, de Hokusai",daruma:"Boneco daruma",gato:"Gato dormindo",mar:"Ondas do mar",notebook:"Notebook meio aberto no escuro",painel:"Conectores do painel frontal, com PWR e Reset",atx24:"Conector ATX de 24 pinos da placa-mãe",pentes:"Chips e contatos de memória",ventoinha:"Cooler de processador",fonte:"Fonte de PC com seus cabos",ssd:"SSD de 2,5 polegadas",gpu:"Placa de vídeo",pilha:"Pilha CR2032",teclas:"Teclas de um teclado",hdmi:"Cabo HDMI",cabo:"Cabo de rede ligado em um roteador",roteador:"Roteador com quatro antenas",hd:"Disco rígido aberto",fone:"Fone de ouvido sobre um notebook",webcam:"Webcam presa no monitor",pen:"Pendrives",plugue:"Plugue de tomada"};
const LETRAS=" .'`-:,~;=+*!irtyvxzPYEAWMN#%@8&$",MATA='　・一二三川木林森竹',NC=48,K='#08080a',SOL='#e2391f';
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),fixo=new URLSearchParams(location.search).get('t'),agora=()=>fixo===null?performance.now()/1000:+fixo;
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),fase=(t,a,b)=>lim((t-a)/(b-a)),para=x=>1-(1-x)**3,cai=x=>x*x*x;
const pc={i:0,t0:0},FOCO={ventoinha:[.45,.36],painel:[.5,.3],pilha:[.5,.5]};

// ---------- cenas: pintam um quadro de 720 de largura; cor viva (vermelho, azul) passa para as letras ----------
const disco=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const dizer=(g,s,x,y,px,c='#fff',f='"M PLUS 1 Code","Texto JA"',w=700)=>{s=ASCII.tr(s);g.font=`${w} ${px}px ${f}`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
// o que o monitor mostra em cada sintoma: caixa de 380x264, origem no canto da tela
const olhos=(g,x,f)=>{for(const a of[120,260])f(a+x)};
const TELA=[
 (g,t)=>{g.strokeStyle='#5a5a5a';g.lineWidth=13;olhos(g,0,x=>{g.beginPath();g.moveTo(x-26,72);g.lineTo(x+26,124);g.moveTo(x+26,72);g.lineTo(x-26,124);g.stroke()});g.fillStyle='#5a5a5a';g.fillRect(140,176,100,11)},
 (g,t)=>{const k=t%2.6;if(k<.9){g.fillStyle='#1c1c1c';g.fillRect(0,0,380,264);dizer(g,'OI',190,132,150)}else if(k<1.15){const h=264*(1-(k-.9)/.25);g.fillStyle='#fff';g.fillRect(0,132-h/2,380,Math.max(5,h))}else if(k<1.5)disco(g,190,132,12*(1.5-k)/.35,'#fff')},
 (g,t)=>{const s=Math.sin(t*26)*3*(t%1<.5);olhos(g,s,x=>{disco(g,x,90,34,'#fff');disco(g,x,90,13,'#000')});g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.ellipse(190+s,190,26,t%1<.5?30:14,0,0,7);g.stroke();if(t%1<.5){for(const d of[-1,1])for(let i=1;i<4;i++){g.strokeStyle=SOL;g.lineWidth=8;g.beginPath();g.arc(190,130,110+i*26,d>0?-.5:Math.PI-.5,d>0?.5:Math.PI+.5);g.stroke()}}},
 (g,t)=>{const x=190+Math.sin(t*.9)*62,y=132+Math.sin(t*1.3)*58;g.fillStyle='#2e2e2e';g.fillRect(0,0,380,264);g.fillStyle='#000';g.fillRect(x-118,y-62,236,124);dizer(g,'SEM',x,y-26,60);dizer(g,'SINAL',x,y+30,60)},
 (g,t)=>{const a=1-.75*(t%2>1.4);g.globalAlpha=a;disco(g,120,128,84,'#cfcfcf');disco(g,120,128,26,'#000');g.strokeStyle='#555';g.lineWidth=5;for(const r of[46,64]){g.beginPath();g.arc(120,128,r,t*3,t*3+4);g.stroke()}g.globalAlpha=1;dizer(g,'?',292,134,210,SOL)},
 (g,t)=>{const k=Math.min(t%6,2.6);for(let i=0;i<12;i++){const a=i/12*6.283-1.57,l=((i-Math.floor(k*12))%12+12)%12;g.globalAlpha=.15+.85*l/11;disco(g,190+Math.cos(a)*72,122+Math.sin(a)*72,15,'#fff')}g.globalAlpha=1},
 (g,t)=>{g.fillStyle='#1f49c8';g.fillRect(0,0,380,264);dizer(g,':(',118,112,170);g.fillStyle='#fff';g.fillRect(34,222,312*Math.min(1,(t*.12)%1.1),16);for(let i=0;i<36;i++)if((i*7+(i>>2)*5)%3)g.fillRect(238+i%6*18,66+(i/6|0)*18,14,14)},
 (g,t)=>{const x=(t*26)%520-90,p=Math.sin(t*3)*5;g.fillStyle='#3a3a3a';g.fillRect(0,222,380,42);g.fillStyle='#fff';g.beginPath();g.ellipse(x+52+p/2,212,76+p,16,0,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.moveTo(x+108,208);g.lineTo(x+122,150);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(x+122,156);g.lineTo(x+108,118);g.moveTo(x+122,156);g.lineTo(x+140,122);g.stroke();disco(g,x+36,150,56,'#b9b9b9');g.strokeStyle='#111';g.lineWidth=9;g.beginPath();for(let a=0;a<14;a+=.2)g.lineTo(x+36+Math.cos(a)*a*3.5,150+Math.sin(a)*a*3.5);g.stroke()}
];
const olhoDaruma=(g,k)=>{if(k>0)disco(g,314,210,17*k,'#111')};
const CENAS={
 abre:{f:['torii'],ef:1,hor:.665,foco:[.5,.57],zoom:1.5,n:[.0,1.02],pinta(g,w,h,t,e,[a]){
  g.drawImage(a,0,0,w,h);let q=g.createLinearGradient(0,0,0,h*.67);q.addColorStop(0,'#0a0a0a');q.addColorStop(.45,'#5d5d5d');q.addColorStop(1,'#d9d9d9');g.globalCompositeOperation='multiply';g.fillStyle=q;g.fillRect(0,0,w,h*.665);
  q=g.createLinearGradient(0,h*.66,0,h);q.addColorStop(0,'#b5b5b5');q.addColorStop(1,'#1a1a1a');g.fillStyle=q;g.fillRect(0,h*.665,w,h*.335);
  // sol atrás do portal: multiplicar deixa o torii escuro na frente
  const s=para(lim(e/2.2)),y=h*(.72-.27*s),r=w*.118;g.save();g.beginPath();g.rect(0,0,w,h*.662);g.clip();g.globalCompositeOperation='source-over';disco(g,w*.5,y,r,SOL);g.restore();
  g.globalCompositeOperation='multiply';g.save();g.beginPath();g.arc(w*.5,y,r+1,0,7);g.rect(w*.5-r,h*.665,r*2,h*.2);g.clip();g.filter='contrast(2.2) brightness(1.25)';g.drawImage(a,0,0,w,h);g.filter='none';g.restore();
  g.globalCompositeOperation='source-over';g.save();g.globalAlpha=.75*s;for(let i=0;i<9;i++){const l=r*(1.05-i*.085)*(1+.12*Math.sin(t*1.3+i*2));g.fillStyle=SOL;g.fillRect(w*.5-l+Math.sin(t+i*1.7)*6,h*(.682+i*.026),l*2,h*.011)}g.restore();
  g.globalCompositeOperation='multiply';g.drawImage(a,w*.4,h*.5,w*.2,h*.25,w*.4,h*.5,w*.2,h*.25);g.globalCompositeOperation='source-over'}},
 bancada:{f:['crt'],foco:[.5,.5],n:[.06,.86],pinta(g,w,h,t,e,[a]){g.drawImage(a,0,0,w,h);t-=pc.t0;
  g.save();g.beginPath();g.roundRect(w*.196,h*.212,w*.545,h*.6,16);g.clip();g.fillStyle='#060606';g.fillRect(0,0,w,h);g.translate(w*.205,h*.235);g.scale(w*.527/380,h*.555/264);TELA[pc.i](g,t);g.restore();
  g.fillStyle='#000';g.globalCompositeOperation='multiply';g.globalCompositeOperation='source-over'}},
 hw:{f:['placa'],ef:5,foco:[.42,.5],n:[.1,.92]},
 nb:{f:['gato'],ef:3,foco:[.42,.5],n:[.08,.9]},
 win:{f:['janela'],ef:5,foco:[.45,.48],n:[.04,.8],pinta(g,w,h,t,e,[a]){g.drawImage(a,0,0,w,h);g.globalCompositeOperation='multiply';disco(g,w*.277,h*.517,w*.094,SOL);g.globalCompositeOperation='source-over'}},
 lin:{f:['bambu'],ef:2,mata:1,foco:[.5,.5],n:[.1,.9]},
 rede:{f:['farol'],ef:4,foco:[.6,.5],n:[.18,1]},
 imp:{f:['fuji'],foco:[.55,.45],n:[.16,.84]},
 antes:{f:['mao'],ef:5,foco:[.45,.5],n:[.05,.5]},
 passos:{f:['junta1','junta2'],foco:[.45,.5],n:[0,.95],pinta(g,w,h,t,e,[a,b]){const k=t%6,m=fase(k,2.6,3.1)-fase(k,5.5,6),s=k>2.6&&k<3.3?Math.sin(k*70)*5*(3.3-k):0;g.clearRect(0,0,w,h);g.globalAlpha=1-m;g.drawImage(a,s,0,w,h);g.globalAlpha=m;g.drawImage(b,s+w*.02*(1-m),-h*.05*(1-m),w,h);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-over';g.fillStyle='#fff';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}},
 retrato:{f:['daruma'],foco:[.5,.42],n:[.06,.86],pinta(g,w,h,t,e,[a]){g.save();g.beginPath();g.ellipse(w*.485,h*.49,w*.475,h*.475,0,0,7);g.clip();g.drawImage(a,0,0,w,h);g.restore();g.save();g.scale(w/628,w/628);if(FOTO.feito)olhoDaruma(g,1);g.restore()}},
 nome:{f:['mar'],ef:4,foco:[.5,.5],n:[.05,.72],tela:1,pinta(g,w,h,t,e,[a]){const z=Math.max(w/a.width,h/a.height)*1.15;g.drawImage(a,w/2-a.width*z/2+Math.sin(t*.12)*20,h/2-a.height*z/2,a.width*z,a.height*z);g.globalCompositeOperation='lighter';g.fillStyle='#4a4a4a';g.fillRect(0,0,w,h);
  g.globalCompositeOperation='destination-in';const px=Math.min(h*1.2,w*.245),o=document.createElement('canvas');o.width=w;o.height=h;const u=o.getContext('2d');u.font=`600 ${px}px "Shippori Mincho"`;u.textBaseline='middle';const L=[...'KEYED'],W=L.map(c=>u.measureText(c).width),T=W.reduce((x,y)=>x+y);let x=(w-T)/2;L.forEach((c,i)=>{const d=para(lim((e-i*.14)/.7));u.globalAlpha=d;u.fillText(c,x,h*.5-(1-d)*h);x+=W[i]});g.drawImage(o,0,0);g.globalCompositeOperation='destination-over';g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}}
};

// ---------- placa de vídeo ----------
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',FS=`precision highp float;
uniform sampler2D f,a;uniform vec2 R,C,m,N;uniform vec4 Z,V;uniform vec3 tinta,sol;uniform float t,e,inv,ef,hor,some;uniform vec3 on;uniform vec2 par;
float H(vec2 c){vec3 q=fract(vec3(c.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),c=floor(p/C),u=(c+.5)*C/R,v=u*Z.xy+Z.zw;float h=H(c),luz=0.;
 if(ef==1.){float d=max(0.,v.y-hor);v.x+=sin(v.y*120.-t*1.7)*.05*d+sin(v.y*47.+t*.9)*.03*d;}
 if(ef==2.){float k=1.-v.y;v.x+=(sin(t*.55+v.x*4.)*.6+sin(t*1.3+v.x*13.+v.y*3.)*.25)*.02*k;}
 if(ef==3.){v=(v-vec2(.45,.8))*(1.-.012*sin(t*1.4))+vec2(.45,.8);}
 if(ef==4.){v+=vec2(sin(v.y*26.+t*1.5),cos(v.x*22.+t*1.9))*.0045*smoothstep(.25,.9,v.y);}
 if(ef==5.){float b=(v.x+v.y*.45-fract(t*.09)*2.2+.35)*7.;luz=exp(-b*b)*.4;}
 // relevo: o claro se mexe mais que o escuro, conforme o cursor. Onda do clique: anel que empurra as letras
 if(par!=vec2(0.))v-=par*(dot(texture2D(f,clamp(v,0.,1.)).rgb,vec3(.3,.59,.11))-.35)*.05*Z.xy;
 float anel=0.;if(on.z>=0.){vec2 w=(p-on.xy)/R.y;float r=length(w),k=(r-on.z*1.25)/.045;anel=exp(-k*k)*max(0.,1.-on.z/1.1);v-=w/max(r,.001)*anel*.035*Z.xy*vec2(R.y/R.x,1.);}
 vec4 T=texture2D(f,clamp(v,0.,1.));float fora=step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
 float mx=max(T.r,max(T.g,T.b)),mn=min(T.r,min(T.g,T.b)),l=dot(T.rgb,vec3(.3,.59,.11)),vivo=step(.3,mx-mn);
 float verm=vivo*step(T.b+.16,T.r)*step(T.g+.16,T.r),azul=vivo*step(T.r+.2,T.b);
 l=clamp((l-N.x)/(N.y-N.x),0.,1.);l=mix(l,clamp(mx*.95,0.,1.),max(verm,azul*.75));
 l+=luz*smoothstep(.05,.3,l);
 vec2 dm=(p-m)/R.y;float g=exp(-dot(dm,dm)*60.);l+=g*.3*smoothstep(.02,.2,l);
 float mask=fora*mix(1.,smoothstep(V.x,V.x+.34,u.x),step(0.,V.x))*smoothstep(0.,max(.001,V.y),u.y)*(1.-smoothstep(1.-max(.001,V.z),1.,u.y))*(1.-V.w*(1.-smoothstep(0.,.06,min(u.x,1.-u.x))));
 float d=(inv>.5?1.-l:l)*mask;
 if(anel>.12){d=max(d,anel*.8*mask);verm=1.;azul=0.;}
 float q=floor(t*(3.+g*9.)+h*17.);
 if(h>e){d=0.;}else if(h>e-.12){d=H(c+q)*.9*mask;}
 d=clamp(d+(H(c+floor(t*2.+h*9.))-.5)*.05*step(.06,d),0.,1.);
 float col=floor(d*47.+.5),lin=step(.5,H(c+q*.37));vec2 k=fract(p/C);
 float tx=texture2D(a,vec2((col+k.x)/48.,(lin+k.y)/2.)).a*step(.5,col);
 vec3 cor=mix(mix(tinta,sol,verm),vec3(.36,.52,1.),azul);
 float al=tx*(inv>.5?.5+.5*d:.34+.66*d);al=mix(al,tx*max(.8,d),verm);
 if(some>=0.){float f2=H(c*1.7+3.);float vis=step(some,f2);float z=step(some-.16,f2)*(1.-vis);vec3 fd=vec3(.031,.031,.039);
  gl_FragColor=vec4(mix(fd*vis,cor,al*max(vis,z)),max(vis,al*z));if(vis<.5)gl_FragColor.rgb=cor*al*z;return;}
 gl_FragColor=vec4(cor*al,al);
}`;
let gl,P,U={},lona,texF,rolos={},ruim=false;
function iniciaGL(){lona=document.createElement('canvas');gl=lona.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)return ruim=true;
 const s=(k,x)=>{const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 P=gl.createProgram();gl.attachShader(P,s(gl.VERTEX_SHADER,VS));gl.attachShader(P,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
 for(let i=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(P,i).name;U[u]=gl.getUniformLocation(P,u)}
 lona.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;rolos={};cacheTex.clear()})}
const cacheTex=new Map;
const tex=f=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f]])gl.texParameteri(gl.TEXTURE_2D,k,v);return x};
// rolo de tipos: 48 níveis de tinta, duas letras por nível, medidos na própria fonte
function rolo(cw,ch,mata){const k=cw+'x'+ch+mata;if(rolos[k])return rolos[k];const s=[...(mata?MATA:LETRAS)],c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),fonte=`${mata?500:700} ${ch*(mata?.98:1.04)}px "M PLUS 1 Code",monospace`;
 c.width=cw;c.height=ch;const peso=s.map(l=>{g.clearRect(0,0,cw,ch);g.font=fonte;g.textAlign='center';g.textBaseline='middle';g.fillText(l,cw/2,ch/2);const d=g.getImageData(0,0,cw,ch).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i];return n/255/cw/ch}),mx=Math.max(...peso);
 const a=document.createElement('canvas');a.width=cw*NC;a.height=ch*2;const q=a.getContext('2d');q.font=fonte;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';
 for(let i=0;i<NC;i++){const o=s.map((_,j)=>j).sort((x,y)=>Math.abs(peso[x]-i/(NC-1)*mx)-Math.abs(peso[y]-i/(NC-1)*mx));for(let r=0;r<2;r++){q.save();q.beginPath();q.rect(i*cw,r*ch,cw,ch);q.clip();q.fillText(s[o[i<2?0:r]],(i+.5)*cw,(r+.5)*ch);q.restore()}}
 if(ruim){const d=q.getImageData(0,0,a.width,a.height).data;return rolos[k]=new Uint8Array(d.length/4).map((_,i)=>d[i*4+3])}
 const x=tex(gl.NEAREST);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,a);return rolos[k]=x}

const imgs={},foto=n=>imgs[n]??=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`fotos/${n}.webp`});
const vis=new Set,rgb=s=>{const m=s.match(/[\da-f]{2}/gi);return m&&s[0]==='#'?m.slice(0,3).map(h=>parseInt(h,16)/255):[.95,.92,.88]};
async function prepara(c){const n=c.dataset.foto,d=CENAS[n]||{f:[n],ef:5,n:[.04,.74],foco:FOCO[n]};c._d=d;c._n=n;const l=await Promise.all(d.f.map(foto));if(c.dataset.foto!==n)return;if(l.some(i=>!i))return;c._i=l;c._s=null;c._t0=null;medir(c);if(vis.has(c))pintar(c,agora())}
function medir(c){const w=c.clientWidth,h=c.clientHeight;if(!w||!h||!c._i)return;if(!gl&&!ruim)iniciaGL();const d=c._d,r=ruim?1:Math.min(2,devicePixelRatio||1),cel=innerWidth<821,fs=+(cel&&c.dataset.fsm||c.dataset.fs||(cel?8:10));
 c._ch=Math.max(6,Math.round(fs*r));c._cw=d.mata?c._ch:Math.round(c._ch/2);c.width=Math.round(w*r);c.height=Math.round(h*r);
 const e=getComputedStyle(c);c._k=rgb(e.getPropertyValue('--a-tinta').trim());c._sol=rgb(e.getPropertyValue('--a-sol').trim());c._inv=e.getPropertyValue('--a-inv').trim()==='1'?1:0;
 // enquadramento: cobre a caixa, centrado no foco. data-z="x,y,zoom" muda por lugar
 const[i]=c._i,iw=d.tela?w:i.width,ih=d.tela?h:i.height,z0=(cel&&c.dataset.zm||c.dataset.z||'').split(',').map(Number),[fx,fy]=z0.length>1?z0:d.foco||[.5,.5],zoom=z0[2]||(z0.length>1?1:d.zoom||1),inteira=c.dataset.caber!==undefined,k=(inteira?Math.min:Math.max)(w/iw,h/ih)*zoom,sx=w/(iw*k),sy=h/(ih*k);
 const pos=(f,s)=>s>=1?(1-s)/2:lim(f-s/2,0,1-s);c._z=[sx,sy,d.solta?fx-sx/2:pos(fx,sx),pos(fy,sy)];
 if(c.dataset.solta){const[a,b]=c.dataset.solta.split(',').map(Number);if(!cel)c._z[2]=fx-a*sx;if(!cel)c._z[3]=fy-b*sy}
 c._v=(cel&&c.dataset.vm||c.dataset.v||'-1,0,0,0').split(',').map(Number)}
function quadro(c,t,e){ // a foto, ou a cena pintada por cima dela
 const d=c._d,[i]=c._i;if(c._s&&!d.pinta)return c._s;
 const s=c._s??=document.createElement('canvas'),w=d.cel?Math.ceil(c.width/c._cw):d.tela?960:i.width,h=d.cel?Math.ceil(c.height/c._ch):d.tela?Math.round(960*c.height/c.width):i.height;if(s.width!==w||s.height!==h){s.width=w;s.height=h;s._novo=1}
 const g=s.getContext('2d');g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=c._inv?'#fff':'#000';g.fillRect(0,0,w,h);d.pinta?d.pinta(g,w,h,t,e,c._i,c):g.drawImage(i,0,0,w,h);s._muda=!!d.pinta;return s}
// a mesma conta do shader, célula por célula no processador, para navegador sem WebGL
const acaso=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},rampa=(a,b,x)=>{x=lim((x-a)/(b-a));return x*x*(3-2*x)};
function semGL(c,s,t,e){const w=c.width,h=c.height,cw=c._cw,ch=c._ch,X=Math.ceil(w/cw),Y=Math.ceil(h/ch),[zx,zy,ox,oy]=c._z,[v0,v1,v2,v3]=c._v,d=c._d,[n0,n1]=d.n||[.05,.9],ef=d.ef||0,inv=c._inv,some=c._some??-1,ap=d.ja?2:e/.9*1.15,M=rolo(cw,ch,d.mata?1:0),L=cw*NC;
 const a=c._a??=document.createElement('canvas');if(a.width!==X||a.height!==Y){a.width=X;a.height=Y}const ag=a.getContext('2d',{willReadFrequently:true});ag.clearRect(0,0,X,Y);ag.drawImage(s,ox*s.width,oy*s.height,zx*s.width*X*cw/w,zy*s.height*Y*ch/h,0,0,X,Y);
 const A=ag.getImageData(0,0,X,Y).data;if(c._o?.width!==w||c._o.height!==h)c._o=c._g.createImageData(w,h);const O=new Uint32Array(c._o.data.buffer);O.fill(0);
 const cor=k=>Math.round(k[2]*255)<<16|Math.round(k[1]*255)<<8|Math.round(k[0]*255),CT=cor(c._k),CS=cor(c._sol),CA=cor([.36,.52,1]),r=c._r,on=ondaDe(c),[px,py]=c._p||[0,0];
 for(let y=0;y<Y;y++)for(let x=0;x<X;x++){const ux=(x+.5)*cw/w,uy=(y+.5)*ch/h,vx=ux*zx+ox,vy=uy*zy+oy,H=acaso(x,y);let dx=0,dy=0,luz=0;
  if(ef===1){const k=Math.max(0,vy-d.hor);dx=Math.sin(vy*120-t*1.7)*.05*k+Math.sin(vy*47+t*.9)*.03*k}
  else if(ef===2)dx=(Math.sin(t*.55+vx*4)*.6+Math.sin(t*1.3+vx*13+vy*3)*.25)*.02*(1-vy);
  else if(ef===3){const k=-.012*Math.sin(t*1.4);dx=(vx-.45)*k;dy=(vy-.8)*k}
  else if(ef===4){const k=.0045*rampa(.25,.9,vy);dx=Math.sin(vy*26+t*1.5)*k;dy=Math.cos(vx*22+t*1.9)*k}
  else if(ef===5){const b=(vx+vy*.45-t*.09%1*2.2+.35)*7;luz=Math.exp(-b*b)*.4}
  const P0=(y*X+x)*4;if(px||py){const k=((A[P0]*.3+A[P0+1]*.59+A[P0+2]*.11)/255-.35)*.05;dx-=px*k*zx;dy-=py*k*zy}
  let anel=0;if(on){const a=((x+.5)*cw-on[0]*w)/h,b=((y+.5)*ch-on[1]*h)/h,r=Math.hypot(a,b),k=(r-on[2]*1.25)/.045;if(k*k<6){anel=Math.exp(-k*k)*Math.max(0,1-on[2]/1.1);dx-=a/r*anel*.035*zx*h/w;dy-=b/r*anel*.035*zy}}
  const i=(lim(Math.round(y+dy/zy*Y),0,Y-1)*X+lim(Math.round(x+dx/zx*X),0,X-1))*4,R=A[i]/255,G=A[i+1]/255,B=A[i+2]/255,mx=Math.max(R,G,B),vivo=mx-Math.min(R,G,B)>=.3,quente=anel>.12,verm=quente||vivo&&R>=B+.16&&R>=G+.16,azul=!quente&&vivo&&B>=R+.2;
  let l=lim((R*.3+G*.59+B*.11-n0)/(n1-n0));if(verm&&vivo)l=lim(mx*.95);else if(azul)l=l*.25+mx*.7125;l+=luz*rampa(.05,.3,l);
  let g=0;if(r){const a=((x+.5)*cw-r[0]*w)/h,b=((y+.5)*ch-r[1]*h)/h;g=Math.exp(-(a*a+b*b)*60);l+=g*.3*rampa(.02,.2,l)}
  const mask=(A[i+3]>127)*(v0>=0?rampa(v0,v0+.34,ux):1)*rampa(0,Math.max(.001,v1),uy)*(1-rampa(1-Math.max(.001,v2),1,uy))*(1-v3*(1-rampa(0,.06,Math.min(ux,1-ux)))),q=Math.floor(t*(3+g*9)+H*17);
  let D=Math.max((inv?1-l:l)*mask,quente?anel*.8*mask:0);if(H>ap)D=0;else if(H>ap-.12)D=acaso(x+q,y+q)*.9*mask;if(D>=.06)D+=(acaso(x+Math.floor(t*2+H*9),y)-.5)*.05;D=lim(D);
  const col=Math.round(D*47);let al=inv?.5+.5*D:.34+.66*D,fundo=0;if(verm)al=Math.max(.8,D);
  if(some>=0){const f=acaso(x+911,y+353);if(f>=some)fundo=1;else if(f<some-.16)continue}
  if(!col&&!fundo)continue;const C=verm?CS:azul?CA:CT,lin=acaso(x+q,y+77)>=.5?ch:0,xf=Math.min(cw,w-x*cw),yf=Math.min(ch,h-y*ch);
  for(let j=0;j<yf;j++){let o=(y*ch+j)*w+x*cw,m=(lin+j)*L+col*cw;for(let k=0;k<xf;k++,o++,m++){const z=col?M[m]*al:0;
   if(fundo){const f=z/255;O[o]=0xff000000|Math.round(10+((C>>16&255)-10)*f)<<16|Math.round(8+((C>>8&255)-8)*f)<<8|Math.round(8+((C&255)-8)*f)}else if(z)O[o]=(z<<24|C)>>>0}}}
 c._g.putImageData(c._o,0,0)}
function pintar(c,t){if(!c._i||!c.width||!c._z)return;if(!gl&&!ruim)iniciaGL();const d=c._d,e=quieto.matches?9:fixo!==null?t:t-(c._t0??=t),T=quieto.matches?(c._n==='bancada'?pc.t0+2:2):t,g=c._g??=c.getContext('2d'),s=quadro(c,T,e);
 if(ruim){try{if(!c._cru)return semGL(c,s,T,e)}catch{c._cru=1} // foto bloqueada (arquivo aberto direto do disco): mostra a foto em cinza
  g.clearRect(0,0,c.width,c.height);const z=c._z;g.filter='grayscale(1)';g.drawImage(s,z[2]*s.width,z[3]*s.height,z[0]*s.width,z[1]*s.height,0,0,c.width,c.height);g.filter='none';return}
 const w=c.width,h=c.height;if(lona.width<w||lona.height<h){lona.width=Math.max(lona.width,w);lona.height=Math.max(lona.height,h)}
 gl.viewport(0,0,w,h);gl.useProgram(P);gl.activeTexture(gl.TEXTURE0);let x=cacheTex.get(s);if(!x){x=tex(gl.LINEAR);cacheTex.set(s,x);s._novo=1}gl.bindTexture(gl.TEXTURE_2D,x);
 if(s._novo||s._muda){try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)}catch{ruim=true;return pintar(c,t)}s._novo=0}
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,rolo(c._cw,c._ch,d.mata?1:0));
 gl.uniform1i(U.f,0);gl.uniform1i(U.a,1);gl.uniform2f(U.R,w,h);gl.uniform2f(U.C,c._cw,c._ch);gl.uniform4f(U.Z,...c._z);gl.uniform4f(U.V,...c._v);gl.uniform2f(U.N,...(d.n||[.05,.9]));gl.uniform3f(U.tinta,...c._k);gl.uniform3f(U.sol,...c._sol);
 gl.uniform1f(U.t,quieto.matches?2:t%600);gl.uniform1f(U.e,d.ja?2:e/.9*1.15);gl.uniform1f(U.inv,c._inv);gl.uniform1f(U.ef,d.ef||0);gl.uniform1f(U.hor,d.hor||0);gl.uniform1f(U.some,c._some??-1);
 const r=c._r;const on=ondaDe(c);gl.uniform3f(U.on,...(on?[on[0]*w,on[1]*h,on[2]]:[0,0,-1]));gl.uniform2f(U.par,...(c._p||[0,0]));gl.uniform2f(U.m,r&&!d.liso?r[0]*w:-9e3,r?r[1]*h:-9e3);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);g.clearRect(0,0,w,h);g.drawImage(lona,0,lona.height-h,w,h,0,0,w,h)}
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){vis.add(x.target);pintar(x.target,agora())}else vis.delete(x.target)}),{rootMargin:'40px'});
const ro=new ResizeObserver(l=>l.forEach(x=>{medir(x.target);if(vis.has(x.target))pintar(x.target,agora())}));
let ult=0;function passo(ms){requestAnimationFrame(passo);const rapido=!ruim&&[...vis].some(c=>c._d?.cel||c._on);if(quieto.matches||fixo!==null||ms-ult<(ruim?100:rapido?30:48)||document.documentElement.classList.contains('entrando'))return;ult=ms;const t=agora();for(const c of vis){if(!c.isConnected){solta(c);continue}if(c._d&&!c._d.liso){const a=c._r&&Math.abs(c._r[0]-.5)<1.5&&Math.abs(c._r[1]-.5)<1.5?[c._r[0]-.5,c._r[1]-.5]:[0,0],p=c._p??=[0,0];for(const i of[0,1]){p[i]+=(a[i]-p[i])*.14;if(Math.abs(p[i])<.002)p[i]=0}}pintar(c,t)}}
// clique em qualquer ponto: uma onda atravessa as fotos que estão na tela
// onde está o cursor dentro da foto (0 a 1), ou null. As cenas usam para reagir
const ponto=c=>{const r=c._r,z=c._z;return r&&z&&r[0]>=0&&r[0]<=1&&r[1]>=0&&r[1]<=1?[r[0]*z[0]+z[2],r[1]*z[1]+z[3]]:null};
const onda=(x,y)=>{for(const c of vis){if(quieto.matches&&!c._d?.cel)continue;const r=c.getBoundingClientRect(),a=(x-r.left)/r.width,b=(y-r.top)/r.height,z=c._z;if(z&&c._d.clique&&a>=0&&a<=1&&b>=0&&b<=1)c._d.clique(a*z[0]+z[2],b*z[1]+z[3],quieto.matches?2:agora(),c);if(quieto.matches){pintar(c,2);continue}c._on=[(x-r.left)/r.width,(y-r.top)/r.height,agora()]}},ondaDe=c=>{if(!c._on)return null;const e=agora()-c._on[2];return e<1.1?[c._on[0],c._on[1],e]:c._on=null};
addEventListener('click',e=>{if(e.detail)onda(e.clientX,e.clientY)});
const solta=c=>{vis.delete(c);io.unobserve(c);ro.unobserve(c);const x=c._s&&cacheTex.get(c._s);if(x&&gl){gl.deleteTexture(x);cacheTex.delete(c._s)}};
requestAnimationFrame(passo);
addEventListener('pointermove',e=>{for(const c of vis){const r=c.getBoundingClientRect();c._r=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}},{passive:true});
const ligar=raiz=>raiz.querySelectorAll('canvas[data-foto]').forEach(c=>{if(c._fo)return;c._fo=1;prepara(c);ro.observe(c);io.observe(c)});
const troca=(c,n)=>{if(c.dataset.foto===n)return;c.dataset.foto=n;prepara(c)};
document.fonts?.ready.then(()=>Promise.all([document.fonts.load('700 16px "M PLUS 1 Code"','aM'),document.fonts.load('500 16px "M PLUS 1 Code"','木'),document.fonts.load('600 90px "Shippori Mincho"','K')])).then(()=>{if(gl)for(const k in rolos){gl.deleteTexture(rolos[k]);delete rolos[k]}for(const c of vis)pintar(c,agora())});
const sintoma=i=>{pc.i=i;pc.t0=fixo===null?agora():0;const c=document.querySelector('[data-foto=bancada]');if(c&&quieto.matches)pintar(c,pc.t0)};
return{ponto,onda,LEG,CENAS,ligar,troca,sintoma,pintar,medir,prepara,foto,agora,quieto,pc,lim,fase,para,cai,dizer,disco,feito:false};
})();
