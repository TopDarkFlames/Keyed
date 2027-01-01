// Motor ASCII: cada <canvas> é uma grade de caracteres (célula 1:2), redesenhada a 12 quadros por segundo só enquanto está na tela.
// <canvas data-arte="nome"> usa DESENHOS[nome] em 56x18. As fotos viradas em letras ficam em fotos.js.
const ASCII=(()=>{
const RAMPA=' .:-=+*#%@',MADEIRA=' 一二三川木林森',DESENHOS={};
// cores por papel: cada seção define estas variáveis no CSS, e o desenho acompanha o tema
const COR={k:'--a-tinta',m:'--a-meio',f:'--a-fraco',a:'--a-sol',b:'--a-flor',v:'--a-folha',z:'--a-mar',o:'--a-ouro',p:'--a-papel'};
const FONTE='"M PLUS 1 Code","Texto JA",ui-monospace,monospace',largo=s=>/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uff60]/.test(s);
const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rascunho=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),pincel={};
// mede a cobertura de tinta do kanji em cada célula: vira uma grade de 0 a 1
function molde(ch,l){const k=ch+l;if(pincel[k])return pincel[k];const e=8,h=l*e*2,w=h*[...ch].length,f=`${h*.94}px "Yuji Syuku"`;if(!document.fonts.check(f,ch)){document.fonts.load(f,ch);return null}
 const g=rascunho;g.canvas.width=w;g.canvas.height=h;g.font=f;g.textAlign='center';g.textBaseline='middle';[...ch].forEach((c,i)=>g.fillText(c,h*(i+.5),h*.52));
 const d=g.getImageData(0,0,w,h).data,C=w/e,m=[];for(let y=0;y<l;y++)for(let x=0;x<C;x++){let s=0;for(let b=0;b<e*2;b++)for(let a=0;a<e;a++)s+=d[((y*e*2+b)*w+x*e+a)*4+3];m.push(s/(255*e*e*2))}
 return pincel[k]={m,C}}
// troca os textos dos desenhos pelo idioma da página: a frase mais longa primeiro, só palavras inteiras
const ARTE=typeof TR==='object'&&TR.arte,RE=ARTE&&new RegExp('(?<![\\p{L}])(?:'+Object.keys(ARTE).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}])','gu'),pronto=new Map;
const tr=s=>{if(!ARTE)return s;let v=pronto.get(s);if(v===undefined)pronto.set(s,v=s.replace(RE,k=>ARTE[k]));return v},larg=s=>{let n=0;for(const c of s)n+=largo(c)?2:1;return n};
class Grade{
 constructor(C,L){this.C=C;this.L=L;this.c=new Array(C*L);this.k=new Array(C*L);this.b=new Array(C*L);this.mx=this.my=-99;this.zera()}
 zera(){this.c.fill(' ');this.k.fill('k');this.b.fill('')}
 // um caractere; ch de largura dupla (kana, kanji) ocupa x e x+1. cor: letra de COR. fundo: letra de COR ou ''
 um(x,y,ch,c='k',b){x=Math.floor(x);y=Math.floor(y);const l=largo(ch);if(y<0||y>=this.L||x<0||x+(l?1:0)>=this.C)return;const i=y*this.C+x;
  if(this.c[i]===''&&x)this.c[i-1]=' ';if(largo(this.c[i])&&!l)this.c[i+1]=' ';if(l&&largo(this.c[i+1]))this.c[i+2]=' ';
  this.c[i]=ch;this.k[i]=c;if(b!==undefined)this.b[i]=b;if(l){this.c[i+1]='';if(b!==undefined)this.b[i+1]=b}}
 // texto em linha. Espaço é transparente; "¬" apaga a célula
 p(x,y,s,c,b){for(const ch of tr(String(s))){if(ch==='¬')this.um(x,y,' ',c,'');else if(ch!==' '||b)this.um(x,y,ch,c,b);x+=largo(ch)?2:1}}
 pc(cx,y,s,c,b){this.p(Math.round(cx-larg(tr(String(s)))/2),y,s,c,b)}
 // desenho de várias linhas. cores: texto do mesmo formato com a letra da cor em cada posição, ou um objeto {caractere:cor}
 d(x,y,s,c='k',cores){s.replace(/^\n/,'').split('\n').forEach((l,j)=>{let a=x;for(const ch of l){if(ch==='¬')this.um(a,y+j,' ',c,'');else if(ch!==' ')this.um(a,y+j,ch,(cores&&cores[ch])||c);a+=largo(ch)?2:1}})}
 limpa(x,y,w,h,b=''){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.um(x+i,y+j,' ','k',b)}
 caixa(x,y,w,h,c='k',s='+-|'){this.limpa(x,y,w,h);for(let i=1;i<w-1;i++){this.um(x+i,y,s[1],c);this.um(x+i,y+h-1,s[1],c)}for(let j=1;j<h-1;j++){this.um(x,y+j,s[2],c);this.um(x+w-1,y+j,s[2],c)}for(const[a,b]of[[0,0],[w-1,0],[0,h-1],[w-1,h-1]])this.um(x+a,y+b,s[0],c)}
 linha(x0,y0,x1,y1,ch,c='k'){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)this.um(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),ch||(x0===x1?'|':y0===y1?'-':(x1-x0)*(y1-y0)>0?'\\':'/'),c)}
 // preenche um retângulo: fn(i,j,w,h) devolve luz 0..1, [luz,cor], ou null para não mexer. r é a rampa
 campo(x,y,w,h,fn,c='k',r=RAMPA){const R=[...r];for(let j=0;j<h;j++)for(let i=0;i<w;i++){let v=fn(i,j,w,h);if(v==null)continue;let k=c;if(Array.isArray(v))[v,k]=v;const ch=R[Math.max(0,Math.min(R.length-1,Math.round(v*(R.length-1))))];if(largo(ch)){if((x+i)%2)continue}this.um(x+i,y+j,ch===' '||ch==='　'?' ':ch,k)}}
 // disco redondo de verdade (r em linhas; a largura é o dobro). f: caractere fixo ou fn(dx,dy,d) -> luz/[luz,cor]/null, com dx,dy de -1 a 1
 disco(cx,cy,r,f,c='k',rampa){this.campo(Math.round(cx-r*2),Math.round(cy-r),r*4+1,r*2+1,(i,j)=>{const a=(i-r*2)/(r*2),b=(j-r)/r,d=Math.hypot(a,b);if(d>1.02)return null;if(typeof f==='string'){this.um(Math.round(cx-r*2)+i,Math.round(cy-r)+j,f,c);return null}return f(a,b,d)},c,rampa)}
 // kanji de pincel feito de caracteres, com l linhas de altura. p de 0 a 1 revela o traço
 kanji(ch,x,y,l,c='k',p=1,r=RAMPA){const o=molde(ch,l);if(o)this.campo(x,y,o.C,l,(i,j)=>{const v=o.m[j*o.C+i];return v<.06||(i/o.C*.6+j/l*.4)>p*1.02?null:Math.min(1,.25+v*.85)},c,r)}
}
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),vis=new Set,fixo=new URLSearchParams(location.search).get('t'),agora=()=>fixo===null?performance.now()/1000:+fixo;
function medir(c){const w=c.clientWidth;if(!w)return;
 const C=56,L=18;
 const r=Math.min(3,devicePixelRatio||1),s=w/C;c.width=Math.round(w*r);c.height=Math.round(s*2*L*r);c._s=s*r;c._q=new Grade(C,L);c._v=null;
 const e=getComputedStyle(c);c._k={};for(const k in COR)c._k[k]=e.getPropertyValue(COR[k]).trim()||e.color}
function pintar(c,t){const q=c._q;if(!q)return;const d=c.dataset,g=c._g??=c.getContext('2d'),s=c._s,K=c._k;q.zera();
 const fn=DESENHOS[d.arte];if(!fn)return;
 try{fn(q,quieto.matches?2.5:t,quieto.matches?9:fixo!==null?t:t-(c._t0??=t))}catch(e){vis.delete(c);throw e}
 // redesenha só as células que mudaram
 const v=c._v,n=q.c.length,novo=v?null:(g.clearRect(0,0,c.width,c.height),1);g.textBaseline='middle';g.textAlign='left';g.font=`500 ${s*2}px ${FONTE}`;
 const suja=new Uint8Array(n),C=q.C,px=i=>Math.round(i%C*s),py=i=>Math.round((i/C|0)*s*2),ex=i=>Math.round((i%C+1)*s)-px(i),ey=i=>Math.round(((i/C|0)+1)*s*2)-py(i);
 // a letra pode passar um pouco da célula: as vizinhas também são refeitas
 for(let i=0;i<n;i++)if(novo||v.c[i]!==q.c[i]||v.k[i]!==q.k[i]||v.b[i]!==q.b[i])for(const a of[i-C,i,i+C])for(let x=a-1;x<=a+1;x++)if(x>=0&&x<n){suja[x]=1;if(q.c[x]===''&&x)suja[x-1]=1;if(largo(q.c[x]))suja[x+1]=1}
 for(let i=0;i<n;i++)if(suja[i])g.clearRect(px(i),py(i),ex(i),ey(i));
 for(let i=0;i<n;i++)if(suja[i]&&q.b[i]){g.fillStyle=K[q.b[i]];g.fillRect(px(i),py(i),ex(i),ey(i))}
 for(let i=0;i<n;i++)if(suja[i]&&q.c[i]&&q.c[i]!==' '){g.fillStyle=K[q.k[i]]||K.k;g.fillText(q.c[i],i%C*s,((i/C|0)+.5)*s*2)}
 c._v={c:q.c.slice(),k:q.k.slice(),b:q.b.slice()}}
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){vis.add(e.target);pintar(e.target,agora())}else vis.delete(e.target)}),{rootMargin:'60px'});
const refaz=c=>{medir(c);if(vis.has(c))pintar(c,agora())},todos=()=>document.querySelectorAll('canvas').forEach(c=>c._ok&&refaz(c));
const ro=new ResizeObserver(l=>l.forEach(e=>{if(e.contentRect.width!==e.target._w){e.target._w=e.contentRect.width;refaz(e.target)}}));
let ult=0;function passo(ms){requestAnimationFrame(passo);if(quieto.matches||fixo!==null||ms-ult<80||document.documentElement.classList.contains('entrando'))return;ult=ms;const t=agora();for(const c of vis)c.isConnected?pintar(c,t):(vis.delete(c),io.unobserve(c),ro.unobserve(c))}
requestAnimationFrame(passo);
addEventListener('pointermove',e=>{for(const c of vis){if(!c._q)continue;const r=c.getBoundingClientRect(),s=r.width/c._q.C;c._q.mx=(e.clientX-r.left)/s;c._q.my=(e.clientY-r.top)/(s*2)}},{passive:true});
const ligar=raiz=>raiz.querySelectorAll('canvas[data-arte]').forEach(c=>{if(c._ok)return;c._ok=1;medir(c);ro.observe(c);io.observe(c)});
document.fonts?.load('500 16px "M PLUS 1 Code"','aア').then(todos);document.fonts?.addEventListener('loadingdone',todos);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',todos);
new MutationObserver(todos).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
return{tr,larg,DESENHOS,RAMPA,MADEIRA,Grade,COR,ligar,pintar,medir,sorte,agora,quieto};
})();
