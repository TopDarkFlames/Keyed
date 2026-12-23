// Pixel art do site, toda em código. Cada desenho é uma função que pinta um canvas pequeno, ampliado sem suavizar.
// ARTE.ligar(raiz) procura <canvas data-arte="nome"> (160x100) e <canvas data-cena="nome"> (do tamanho da caixa) e anima só os visíveis.
const ARTE=(()=>{
const K='#0f1012',V='#ea3a34',L='#ff8f24',Y='#ffc400',G='#2fb170',A='#4d8bff',W0='#fff',CZ=['#26282d','#3b3f48','#5a606b','#8b93a0','#b9bec6','#e9edf1'],PCB='#1f8f5a',PELE='#c98a5e';
const FIO=[V,L,Y,G,A],SOMBRA=['#a81f22','#c25f0c','#c98f00','#1b7a4a','#2559c4'];
let g;const usar=c=>g=c;
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const tons={},tom=(c,f)=>tons[c+f]??=(c.length<5?'#'+[...c.slice(1)].map(k=>k+k).join(''):c).replace(/[^#]{2}/g,h=>Math.round(f>0?parseInt(h,16)+(255-parseInt(h,16))*f:parseInt(h,16)*(1+f)).toString(16).padStart(2,'0'));
const caixote=(x,y,w,h,c,luz=tom(c,.35),sombra=tom(c,-.3))=>{x=Math.round(x);y=Math.round(y);R(x-1,y-1,w+2,h+2,K);R(x,y,w,h,c);R(x,y,w,1,luz);R(x,y,1,h,luz);R(x,y+h-1,w,1,sombra);R(x+w-1,y,1,h,sombra)};
const disco=(cx,cy,r,f)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.6)R(cx+x,cy+y,1,1,typeof f==='string'?f:f(x,y))};
const bola=(cx,cy,r,c)=>{disco(cx,cy,r+1,K);disco(cx,cy,r,c)};
const fan=(cx,cy,r,giro,on=1)=>disco(cx,cy,r,(a,b)=>{const d=Math.hypot(a,b);if(d>r-.8)return K;if(d<r*.25)return on?Y:'#4a4e57';return Math.floor((Math.atan2(b,a)+Math.PI+giro+d*1.1/r)/(Math.PI/3))%2?(on?'#d5dae0':CZ[2]):'#1a1c21'});
const cabo=(pts,c,e=3)=>{for(const[k,cor]of[[e+2,K],[e,c]])for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i],n=Math.max(Math.abs(x-a),Math.abs(y-b),1);for(let j=0;j<=n;j++)R(Math.round(a+(x-a)*j/n)-(k>>1),Math.round(b+(y-b)*j/n)-(k>>1),k,k,cor)}};
// texto: escreve com a fonte Tiny5 no tamanho nativo e corta o serrilhado
const letras={},larg=s=>{T.m??=document.createElement('canvas').getContext('2d',{willReadFrequently:true});T.m.font=FT;return Math.ceil(T.m.measureText(s).width)};
const FT='8px Tiny5';
function T(x,y,s,c=K,e=1){
 const k=s+c;let m=letras[k];
 if(!m){if(!document.fonts.check(FT))return;const w=larg(s)+2;m=document.createElement('canvas');m.width=w;m.height=11;const q=m.getContext('2d',{willReadFrequently:true});q.font=FT;q.fillStyle=c;q.fillText(s,0,8);const d=q.getImageData(0,0,w,11);for(let i=3;i<d.data.length;i+=4)d.data[i]=d.data[i]>110?255:0;q.putImageData(d,0,0);letras[k]=m}
 g.imageSmoothingEnabled=false;g.drawImage(m,Math.round(x),Math.round(y)-3*e,m.width*e,11*e);
}
const TC=(cx,y,s,c,e=1)=>T(cx-(larg(s)*e>>1),y,s,c,e);
const vai=(t,v=2,n=3)=>Math.round((Math.sin(t*Math.PI*v)+1)/2*n);
// seta com a ponta em (x,y); d: b(aixo) c(ima) e(squerda) d(ireita)
function seta(x,y,d,t,c=V,n=9){const o=vai(t);const P=(i,j,w,cor)=>{ // i ao longo do eixo a partir da ponta, j lateral
  if(d==='b')R(x+j,y-i-o,w,1,cor);else if(d==='c')R(x+j,y+i+o,w,1,cor);else if(d==='d')R(x-i-o,y+j,1,w,cor);else R(x+i+o,y+j,1,w,cor)};
 const w=i=>i<6?i*2+2:4;for(let i=-1;i<=n+6;i++){const a=i<0?2:i<6?w(i)+2:i===6?14:6;P(i,-a/2,a,K)}for(let i=0;i<n+6;i++)P(i,-w(i)/2,w(i),i>n+3?tom(c,-.3):c)}
const num=(x,y,n)=>{bola(x,y,5,K);TC(x+1,y-2,''+n,W0)};
const xis=(x,y,t=0,n=9)=>{if((t*3|0)%4===3)return;for(let k=0;k<n;k++){R(x+k-1,y+k-1,5,3,K);R(x+n-k-1,y+k-1,5,3,K)}for(let k=0;k<n;k++){R(x+k,y+k,3,1,V);R(x+n-k,y+k,3,1,V)}};
const faisca=(x,y,t,c=Y)=>{for(let i=0;i<5;i++){const a=i*1.26+t*2,r=4+((t*14+i*3)%8);R(x+Math.cos(a)*r,y+Math.sin(a)*r,i%2+1,i%2+1,c)}};
const raio=(x,y,c=Y)=>{[[6,0,5],[5,1,5],[4,2,5],[3,3,5],[2,4,5],[1,5,9],[4,6,5],[3,7,5],[2,8,4],[2,9,3],[1,10,3],[1,11,2],[0,12,2]].forEach(([a,b,w])=>R(x+a-1,y+b-1,w+2,3,K));[[6,0,5],[5,1,5],[4,2,5],[3,3,5],[2,4,5],[1,5,9],[4,6,5],[3,7,5],[2,8,4],[2,9,3],[1,10,3],[1,11,2],[0,12,2]].forEach(([a,b,w])=>R(x+a,y+b,w,1,c))};

// ---------- peças ----------
function torre(x,by,t,on){
 const y=by-66;
 caixote(x,y,54,64,'#2b2e35','#4a4e57','#1a1c21');R(x+3,by-2,8,2,K);R(x+43,by-2,8,2,K);
 R(x+4,y+4,37,56,K);R(x+5,y+5,35,54,on?PCB:'#12402c');
 const tr=on?'#5fe3a0':'#1b5a3f';for(let k=0;k<5;k++){R(x+8+k*3,y+44,1,10-k*2,tr);R(x+8+k*3,y+54-k*2,14,1,tr)}
 for(let k=0;k<3;k++){R(x+30+k*3,y+9,2,17,on?FIO[(k+(t*6|0))%5]:'#0c241a');R(x+30+k*3,y+24,2,2,on?'#ffe48a':'#4c4a30')}
 R(x+7,y+34,30,7,K);R(x+8,y+35,28,5,on?CZ[2]:'#2b2e35');R(x+8,y+38,28,1,on?A:'#1c1e23');
 fan(x+17,y+18,9,on?t*13:0,on);
 R(x+45,y+6,5,5,K);R(x+46,y+7,3,3,on?W0:CZ[2]);R(x+46,y+14,3,1,on?((t*10|0)%3?V:'#7d1a1a'):'#1a1c21');
 for(let k=0;k<7;k++)R(x+45,y+22+k*5,6,2,'#1a1c21');
 R(x+5,y-9,42,9,K);R(x+7,y-7,38,6,CZ[1]);R(x+36,y-9,7,7,Y);R(x+36,y-9,1,7,K);R(x+42,y-9,1,7,K);
}
function monitor(x,by,led,tela){
 const y=by-50;
 R(x+20,by-9,16,6,K);R(x+21,by-9,14,5,CZ[4]);caixote(x+12,by-4,32,3,'#d5dae0',W0,CZ[3]);
 caixote(x,y,56,41,CZ[5],W0,'#a4abb6');R(x+5,y+4,46,29,K);
 R(x+44,y+36,6,2,led?G:CZ[3]);R(x+6,y+36,3,1,'#a4abb6');R(x+11,y+36,3,1,'#a4abb6');
 tela(x+6,y+5);
}
const olhosX=(x,y,c=CZ[1])=>{for(const e of[9,27])for(let k=0;k<5;k++){R(x+e+k,y+6+k,1,1,c);R(x+e+4-k,y+6+k,1,1,c)}R(x+16,y+20,12,1,c)};
const feliz=(x,y,t)=>{R(x,y,44,27,'#0f4fc9');for(let k=0;k<27;k+=3)R(x,y+k,44,1,'#1a5be0');
 for(const e of[9,29])(t*10|0)%17===0?R(x+e,y+9,6,1,W0):(R(x+e,y+5,6,8,W0),R(x+e+3,y+6,2,3,'#0f4fc9'));
 R(x+14,y+17,2,2,W0);R(x+28,y+17,2,2,W0);R(x+16,y+19,12,2,W0);R(x+18,y+21,8,2,'#ff8f8a')};
function placa(x,y,w,h,c=PCB){caixote(x,y,w,h,c);const s=tom(c,-.22);for(let i=6;i<w-10;i+=14){R(x+i,y+3,1,h-9,s);R(x+i,y+h-7,8,1,s);R(x+i+8,y+h-8,2,2,s)}}
function laptop(x,y,tela){ // 72x52, área da tela 48x27
 caixote(x+8,y,56,35,CZ[1]);R(x+11,y+3,50,29,K);tela?tela(x+12,y+4):R(x+12,y+4,48,27,'#1c1e23');
 for(let i=0;i<7;i++)R(x+7-i,y+36+i,58+i*2,1,K);for(let i=0;i<5;i++)R(x+7-i,y+37+i,58+i*2,1,i%2?CZ[2]:CZ[3]);
 caixote(x,y+43,72,5,CZ[4]);R(x+30,y+43,12,2,CZ[3]);
}
function janela(x,y,w,h,s,c='#2f6fed',f=W0){R(x-1,y-1,w+2,h+2,K);R(x,y,w,h,f);R(x,y,w,9,c);T(x+4,y+2,s,W0);R(x+w-7,y+3,3,3,V);R(x+w-13,y+3,3,3,Y);R(x+w-19,y+3,3,3,G)}
const botao=(x,y,s,c=Y)=>{const w=larg(s)+8;caixote(x,y,w,10,c);T(x+4,y+2,s)};
const marca=(x,y,on,c=A)=>{caixote(x,y,6,6,on?c:W0);if(on){R(x+1,y+3,1,1,W0);R(x+2,y+4,1,1,W0);R(x+3,y+2,1,2,W0);R(x+4,y+1,1,1,W0)}};
const cursor=(x,y)=>{for(let i=0;i<9;i++){R(x-1,y+i-1,Math.min(i,6)+3,2,K)}R(x+3,y+7,4,5,K);for(let i=0;i<8;i++)R(x,y+i,Math.min(i,5)+1,1,W0);R(x+4,y+7,2,4,W0)};
function mao(x,y){ // aponta para a esquerda, ponta do dedo em (x,y)
 R(x-1,y-2,15,6,K);R(x+10,y-5,16,14,K);R(x,y-1,14,4,PELE);R(x+11,y-4,14,12,PELE);R(x+11,y+3,12,1,tom(PELE,-.25));R(x+11,y+5,10,1,tom(PELE,-.25));caixote(x+25,y-5,14,14,A)}
const fundo=(c='#dce5ec',b='#c0ccd6')=>{R(0,0,160,100,c);for(let y=6;y<82;y+=10)for(let x=5+(y/10%2|0)*5;x<160;x+=10)R(x,y,1,1,b);for(let x=0;x<160;x+=2){R(x,79,1,1,b);R(x+1,81,1,1,b)}R(0,82,160,18,b)};
const impressora=(x,y,on=1,t=0)=>{caixote(x+12,y-16,48,20,CZ[4]);caixote(x,y,72,28,CZ[2]);R(x+6,y+5,12,6,K);R(x+7,y+6,10,4,on?A:CZ[1]);R(x+60,y+6,4,3,on?((t*4|0)%2?G:Y):K);R(x+8,y+17,56,4,K)};
const roteador=(x,y,t,on=1)=>{for(const a of[8,50]){R(x+a-1,y-27,5,28,K);R(x+a,y-26,3,26,CZ[1])}caixote(x,y,62,16,W0,W0,CZ[4]);for(let i=0;i<5;i++)R(x+9+i*8,y+7,4,3,on&&(t*5+i*2|0)%4?G:CZ[4])};
const tomada=(x,y)=>{caixote(x,y,20,18,W0,W0,CZ[4]);R(x+6,y+7,2,4,K);R(x+12,y+7,2,4,K)};
const plugue=(x,y,c=CZ[2])=>{R(x+3,y-5,2,5,K);R(x+8,y-5,2,5,K);caixote(x,y,13,9,c)};
const ondas=(cx,cy,t,c=A,n=3,pas=8)=>{const q=(t*4|0)%(n+1);for(let i=0;i<q;i++){const r=10+i*pas;for(let a=-52;a<=52;a+=70/r){const z=a*Math.PI/180;R(cx+Math.sin(z)*r-1,cy-Math.cos(z)*r-1,3,3,c)}}};
const termo=(s,x,y,t,cps=16)=>{let n=s[0][0].length+(t*cps|0)%(s.reduce((a,l)=>a+l[0].length,0)+30);for(const[l,c]of s){if(n<=0)break;const p=l.slice(0,n);T(x,y,p,c);n-=l.length;if(n<=0&&(t*3|0)%2)R(x+larg(p)+1,y,3,6,W0);y+=10}};
const hd=(x,y,s,c=CZ[2])=>{caixote(x,y,40,26,c);caixote(x+5,y+5,30,13,W0);TC(x+21,y+9,s);R(x+32,y+21,3,2,G)};

// ---------- as 39 ilustrações, 160x100 ----------
const DESENHOS={
 forca(t){fundo();caixote(22,18,62,62,CZ[2]);R(28,24,18,12,K);for(let i=0;i<3;i++)R(32+i*4,28,2,5,CZ[4]);fan(65,56,14,t*12);const l=(t%3)>1.2;caixote(30,50,11,20,W0);R(31,l?51:61,9,8,l?V:CZ[4]);TC(36,l?52:62,l?'I':'O',W0);const d=Math.min(1,(t%3)*1.4);const x=112-d*60;caixote(x,23,18,14,CZ[1]);R(x-5,27,5,2,CZ[4]);R(x-5,32,5,2,CZ[4]);cabo([[x+20,30],[142,30],[142,86],[160,86]],CZ[0],4);num(100,14,1);num(18,60,2)},
 segurar(t){fundo();const s=t*2.5;bola(34,40,18,W0);for(let i=0;i<12;i++)R(34+Math.sin(i*.5236)*15,40+Math.cos(i*.5236)*15,1,1,K);R(33,30,2,11,K);for(let k=0;k<13;k++)R(34+Math.sin(s)*k,40-Math.cos(s)*k,1,1,V);TC(34,66,'15 a 20 s');laptop(64,30);bola(128,75,3,Y);mao(131,75-(t*2%2|0))},
 ram(t){fundo();placa(8,62,144,28);R(24,68,112,8,K);const e=Math.min(1,(t%3)/1.1),y=20+e*26;caixote(28,y,104,20,'#25a567');for(let i=0;i<6;i++)caixote(34+i*16,y+4,11,10,'#1c1e23');R(28,y+18,104,3,Y);R(84,y+17,3,5,K);const f=e<1?-4:0;caixote(19,60+f,6,14,W0);caixote(135,60+f,6,14,W0);if(e<1){seta(46,y-4,'b',0);seta(114,y-4,'b',0)}else{faisca(22,58,t);faisca(138,58,t)}},
 ram_limpar(t){fundo();caixote(20,24,120,34,'#25a567');for(let i=0;i<6;i++)caixote(27+i*19,30,13,14,'#1c1e23');for(let i=0;i<40;i++)R(20+i*3,55,2,6,Y);R(86,55,4,6,K);const x=66+Math.sin(t*3)*34;caixote(x-14,50,28,20,W0,W0,CZ[4]);R(x-9,56,16,1,CZ[4]);R(x-6,61,14,1,CZ[4]);faisca(x-24,52,t,W0);seta(30,82,'e',t,V,12);seta(130,82,'d',t,V,12)},
 pasta(t){fundo();placa(28,12,104,74);caixote(48,20,64,58,CZ[4]);caixote(56,28,48,42,'#d5dae0');TC(80,60,'CPU',CZ[3]);const q=t%3,r=Math.min(6,q*4|0);if(r)bola(80,46,r,W0);const y=q<1.6?0:Math.min(14,(q-1.6)*30);for(let i=0;i<30;i++)R(82+i,41-i-y,9,4,K);for(let i=0;i<30;i++)R(83+i,42-i-y,7,2,i<5?CZ[4]:i%6?A:'#9fc3ff')},
 cooler(t){fundo();caixote(52,14,66,66,CZ[4]);for(let i=0;i<9;i++)R(56+i*7,16,2,62,CZ[3]);fan(85,47,26,.4);caixote(6,30,18,46,V);R(10,24,10,6,CZ[1]);cabo([[15,26],[15,18],[30,18],[42,30]],A,2);for(let i=0;i<8;i++){const k=(t*50+i*6)%46;R(44+k*.8,31+k*.35+(i%3)*4-4,2,2,W0)}mao(98,50)},
 gpu(t){fundo();placa(6,78,148,16);R(22,81,104,5,K);const y=26+Math.min(1,(t%3)/1)*16;caixote(20,y,110,32,CZ[2]);fan(48,y+16,12,t*12);fan(84,y+16,12,-t*12);R(30,y+33,80,6,Y);for(let i=0;i<20;i++)R(33+i*4,y+33,1,6,'#c98f00');caixote(106,y-8,16,9,K,CZ[2]);cabo([[114,y-9],[114,10],[160,10]],Y,3);seta(70,y-4,'b',t);num(88,y-14,1);num(134,20,2)},
 sata(t){fundo();caixote(8,24,66,50,CZ[2]);caixote(16,34,44,28,W0);TC(38,44,'SSD',K,2);R(74,30,5,12,K);R(74,52,5,12,K);const d=Math.max(0,1-(t%3))*22;caixote(80+d,29,16,13,'#1c1e23');caixote(80+d,52,16,13,'#1c1e23');cabo([[98+d,35],[132,35],[132,20],[160,20]],V);cabo([[98+d,58],[132,58],[132,74],[160,74]],Y);T(134,9,'dados');T(130,80,'energia')},
 m2(t){fundo();placa(6,66,148,26);caixote(14,52,14,18,'#1c1e23');const e=Math.min(1,(t%3.4)/1.3),n=88;for(let i=0;i<n;i++){const y=60-i*.42*(1-e);R(27+i,y-1,2,9,K);R(27+i,y,1,7,(i%30>7&&i%30<26)?'#1c1e23':'#2559c4')}caixote(116,62,6,5,CZ[4]);if(e<1)seta(98,12,'b',t);else{const g2=Math.min(1,(t%3.4-1.3)/.6);caixote(116,50-22+g2*22,6,6,Y);R(118,18+g2*22,2,10,CZ[4]);R(117,6+g2*22,4,14,V)}num(40,38,1);num(134,48,2)},
 cmos(t){fundo();placa(6,8,148,82);const y=46-Math.max(0,Math.sin(t*1.6))*10;disco(56,50,27,'#14603f');bola(56,y,25,CZ[4]);disco(56,y,20,'#d5dae0');TC(56,y-8,'+',K,2);TC(57,y+7,'CR2032');caixote(82,44,10,10,Y);seta(96,49,'e',t,V,14);caixote(108,64,34,14,'#1c1e23');for(let i=0;i<3;i++)R(114+i*9,69,4,4,Y);TC(125,54,'CLRTC',W0);T(100,14,'5 min',W0)},
 painel(t){fundo();placa(8,20,144,68);caixote(46,56,76,22,'#1c1e23');for(let i=0;i<5;i++)for(let j=0;j<2;j++)R(54+i*14,61+j*9,4,4,i===1&&(t*4|0)%2?W0:Y);const y=22+Math.min(1,(t%2.6)/.9)*12;cabo([[66,y],[66,0]],V,2);cabo([[72,y],[72,0]],W0,2);caixote(56,y,26,14,CZ[2]);TC(69,y+4,'PWR',W0);T(92,44,'F_PANEL',W0);seta(52,40,'d',t)},
 video(t){fundo();caixote(14,8,94,80,CZ[2]);caixote(22,14,34,24,CZ[4]);R(28,18,14,6,K);xis(38,14,t,14);T(24,30,'placa-mãe');caixote(20,50,80,26,CZ[4]);for(let i=0;i<3;i++)R(26+i*20,56,13,7,K);T(24,67,'placa de vídeo');const d=Math.max(0,1-(t%3))*20;caixote(94+d,55,14,9,A);cabo([[110+d,59],[160,59]],CZ[0],4);seta(118,40,'e',t);T(112,24,'aqui')},
 atx24(t){fundo();placa(8,62,144,30);caixote(38,68,84,16,W0,W0,CZ[4]);const y=14+Math.min(1,(t%3)/1)*22;for(let i=0;i<12;i++)cabo([[42+i*7,y],[42+i*7,-4]],[V,L,Y,K,G,K,A,K,W0,Y,L,V][i],1);caixote(36,y,88,22,'#1c1e23',CZ[2]);for(let i=0;i<12;i++)for(let j=0;j<2;j++)R(40+i*7,y+6+j*8,4,4,CZ[2]);for(let i=0;i<12;i++)for(let j=0;j<2;j++)R(42+i*7-1,71+j*6,4,4,CZ[2]);seta(20,56,'b',t);seta(138,56,'b',t)},
 estatica(t){fundo();caixote(78,10,56,76,CZ[3]);caixote(86,18,40,36,CZ[4]);fan(106,36,14,0,0);R(94,66,24,2,CZ[1]);R(94,72,24,2,CZ[1]);
  R(58,52,18,9,K);R(59,53,18,7,PELE);R(76,53,4,4,PELE);for(let i=0;i<46;i++)R(58-i,51+i*.7,3,15,K);for(let i=0;i<45;i++)R(58-i,52+i*.7,2,13,A);if((t*6|0)%4)raio(60,28);faisca(80,54,t,W0)},
 vent(t){fundo();laptop(36,14);R(20,62,120,20,CZ[4]);for(let i=0;i<6;i++)R(48+i*6,60,3,2,K);for(let i=0;i<3;i++)seta(54+i*18,64,'c',t+i*.2,A,8);seta(136,58,'d',t);T(112,42,'ar quente',V)},
 externo(t){fundo();laptop(6,34);const on=(t%3)>1;monitor(94,82,on,(x,y)=>on?(R(x,y,44,27,'#2f6fed'),TC(x+22,y+7,'imagem',W0),TC(x+22,y+15,'ok?',W0)):R(x,y,44,27,'#1c1e23'));cabo([[78,78],[86,78],[86,92],[122,92],[122,84]],CZ[0],3);T(94,20,'HDMI')},
 teclado(t){fundo();caixote(20,48,120,40,CZ[1]);for(let j=0;j<4;j++)for(let i=0;i<13;i++)R(25+i*9,52+j*9,7,6,(t*8|0)%13===i?Y:W0);for(let i=0;i<26;i++)R(92+i,41-i,5+i*.7,4,K);for(let i=0;i<26;i++)R(93+i,42-i,3+i*.7,2,i>21?'#a81f22':V);for(let i=0;i<7;i++){const k=(t*40+i*5)%34;R(92-k,46-k*.5+(i%3)*3,2,2,A)}seta(24,34,'e',t,A,10)},
 bios(t){R(0,0,160,100,'#0c2f86');T(8,8,'BIOS / UEFI',W0);T(130,8,'BOOT',Y);R(8,17,144,2,W0);T(8,24,'ordem de inicialização',W0);const s=t%4<1.4?1:0;const l=s?['Pendrive USB','SSD com o sistema','Rede']:['SSD com o sistema','Pendrive USB','Rede'];l.forEach((x,i)=>{const e=i===s;if(e)R(8,36+i*13,112,11,Y);T(12,39+i*13,(i+1)+'  '+x,e?K:W0)});seta(136,40,'c',t,V,12);T(8,86,'F10  salvar e sair',W0)},
 recuperacao(t){R(0,0,160,100,'#1d5fbf');T(8,8,'Opções avançadas',W0);[['Reparo de','Inicialização'],['Restauração','do Sistema'],['Prompt de','Comando'],['Configurações','de Inicialização']].forEach((l,i)=>{const x=8+i%2*74,y=22+(i>>1)*36;i?R(x,y,70,32,'#134892'):caixote(x,y,70,32,(t*3|0)%2?Y:'#ffd84d');l.forEach((s,j)=>T(x+5,y+8+j*10,s,i?W0:K))});cursor(62,42-vai(t))},
 seguro(t){R(0,0,160,100,'#1d5fbf');T(8,8,'Configurações de Inicialização',W0);['4  Modo Seguro','5  Modo Seguro com Rede','6  Modo Seguro com Prompt'].forEach((s,i)=>{i?R(8,24+i*22,112,17,'#134892'):caixote(8,24,112,17,Y);T(13,30+i*22,s,i?W0:K)});const p=(t*2|0)%2;R(128,26,24,23,K);caixote(130,26+p*2,20,17,W0,W0,CZ[4]);TC(141,32+p*2,'F4')},
 termwin(t){R(0,0,160,100,'#c0ccd6');janela(6,8,148,84,'Prompt de Comando (Admin)',CZ[2],K);termo([['C:\\> DISM /Online',W0],['  /Cleanup-Image',W0],['  /RestoreHealth',W0],['C:\\> sfc /scannow',Y],['Verificação 100%',G]],12,24,t)},
 termlinux(t){R(0,0,160,100,'#c0ccd6');janela(6,8,148,84,'Terminal',CZ[2],K);termo([['$ sudo apt update','#9fc3ff'],['$ sudo apt --fix-broken',"#9fc3ff"],['    install','#9fc3ff'],['$ sudo dpkg --configure -a',Y],['Pronto.',G]],12,24,t)},
 dispositivos(t){fundo();janela(8,8,144,80,'Gerenciador de Dispositivos');['Adaptadores de rede','Adaptadores de vídeo','Desconhecido','Som e jogos'].forEach((s,i)=>{const y=24+i*15;if(i===2){for(let k=0;k<8;k++)R(18-k/2,y-1+k,k+2,1,(t*4|0)%2?Y:L);R(18,y+2,1,3,K);R(18,y+6,1,1,K)}else caixote(15,y,7,6,A);T(28,y,s)});R(103,43,44,38,K);R(104,44,42,36,W0);R(104,56,42,12,Y);T(108,47,'Atualizar');T(108,59,'Reverter');T(108,71,'Remover');cursor(141,60+vai(t))},
 tarefas(t){fundo();janela(8,8,144,80,'Gerenciador de Tarefas');[['CPU',18,A],['Memória',54,A],['Disco',100,V],['Rede',5,A]].forEach(([s,v,c],i)=>{const y=25+i*15,n=v===100?100:Math.max(3,v+Math.round(Math.sin(t*3+i)*4));T(14,y,s);R(52,y-1,66,8,CZ[4]);R(52,y-1,66*n/100,8,v===100&&(t*4|0)%2?'#ff6a63':c);T(123,y,n+'%',c===V?V:K)})},
 update(t){fundo();janela(8,8,144,80,'Windows Update');bola(34,42,15,A);for(let i=0;i<7;i++)R(34-i,33+i,i*2+1,1,W0);R(32,40,5,11,W0);T(58,28,'Atualizações disponíveis');R(58,40,84,8,CZ[4]);R(58,40,(t*.3%1)*84,8,A);botao(58,60,'Tentar novamente');cursor(128,66+vai(t))},
 som(t){fundo();janela(8,8,144,80,'Saída de som');['Alto-falantes','Monitor HDMI','Fone Bluetooth'].forEach((s,i)=>{const y=28+i*18;bola(20,y+3,4,W0);if(!i)disco(20,y+3,2,A);T(30,y,s)});R(103,44,10,14,K);for(let i=0;i<9;i++)R(112+i,44-i,1,14+i*2,K);const q=(t*4|0)%4;for(let i=0;i<q;i++){const r=6+i*6;for(let a=-50;a<=50;a+=8)R(120+Math.cos(a/57)*r,51+Math.sin(a/57)*r,2,2,A)}},
 disco(t){fundo();janela(8,8,144,80,'Armazenamento');const q=Math.min(3,t%5|0);T(14,23,q<3?'Disco C: quase cheio':'Disco C: com espaço');R(14,32,130,10,CZ[4]);R(14,32,122-q*22,10,q<3?V:G);['Arquivos temporários','Lixeira','Downloads antigos'].forEach((s,i)=>{marca(16,48+i*12,q>i);T(28,48+i*12,s)});cursor(20,50+Math.min(2,q)*12)},
 grub(t){R(0,0,160,100,K);TC(80,8,'GNU GRUB',W0);R(10,18,140,54,W0);R(11,19,138,52,K);['*Linux','Opções avançadas','Windows Boot Manager'].forEach((s,i)=>{if(!i)R(14,23,132,10,W0);T(20,25+i*14,s,i?W0:K)});const p=(t*2|0)%2;R(10,79,14,15,'#7a5c00');caixote(11,79+p,12,11,Y);TC(18,82+p,'E');T(30,83,'edita a linha',W0)},
 pendrive(t){fundo();laptop(6,30);const x=84+Math.max(0,1-(t%3))*26;R(x-7,66,8,10,K);R(x-6,67,7,8,CZ[4]);caixote(x,62,38,18,V);TC(x+20,69,'BOOT',W0);seta(100,46,'e',t,Y,14)},
 backup(t){fundo();laptop(4,32,(x,y)=>{R(x,y,48,27,'#1c1e23');R(x+11,y+6,10,4,Y);R(x+11,y+9,26,14,Y);R(x+11,y+12,26,1,'#c98f00')});caixote(118,26,34,54,CZ[1]);caixote(123,32,24,16,W0);TC(136,38,'HD');R(133,62,5,4,(t*6|0)%2?G:'#14603f');for(let i=0;i<3;i++){const k=((t*.5+i/3)%1),x=62+k*50;caixote(x,48-Math.sin(k*Math.PI)*22,9,11,W0,W0,CZ[4]);R(x+2,51-Math.sin(k*Math.PI)*22,5,1,A);R(x+2,54-Math.sin(k*Math.PI)*22,5,1,A)}},
 roteador(t){fundo();const s=30-(t*6|0)%31;roteador(18,58,t,s===0);cabo([[82,68],[104,68],[104,60]],CZ[0]);plugue(98,48);tomada(118,14);xis(124,42,t,12);TC(48,14,s+' s',K,2)},
 rj45(t){fundo();caixote(10,16,60,64,CZ[3]);R(20,30,40,34,K);R(32,24,16,8,K);const e=Math.min(1,(t%3)/1),x=96-e*34;R(60,20,5,4,e===1&&(t*8|0)%2?G:'#14603f');caixote(x,34,30,24,'#eef4f8');for(let i=0;i<6;i++)R(x+3,37+i*3,20,1,[L,V,G,A,G,'#8a5a30'][i]);R(x+8,29,14,5,K);R(x+9,30,12,3,W0);cabo([[x+32,46],[164,46]],A,7);if(e===1)TC(80,14,'clique!',V);else seta(76,76,'e',t,V,14)},
 wifi(t){fundo();ondas(80,42,t,A,4);roteador(49,44,t);for(const a of[57,99])R(a-1,44-27,5,1,K);R(44,61,72,5,K);R(45,62,70,3,'#a8703c');R(52,66,5,20,'#a8703c');R(103,66,5,20,'#a8703c');for(let j=0;j<8;j++)for(let i=0;i<3;i++)R(4+i*10+(j%2?-3:0),24+j*8,9,7,'#c9603f');xis(10,46,0,10);caixote(130,24,22,62,CZ[4]);R(133,50,2,10,CZ[2]);xis(135,46,0,10)},
 papel(t){fundo();const k=(t%3)/3;R(30,56,52,8+k*30,K);R(31,56,50,7+k*30,W0);for(let i=0;i<4;i++)R(36,60+i*6,30,1,k*30>i*6?CZ[4]:W0);impressora(20,34,0);R(28,51,56,4,K);R(31,55,50,4,W0);seta(100,88,'b',t);plugue(130,34);cabo([[136,44],[136,60],[160,60]],CZ[0]);xis(130,10,t,12)},
 fila(t){fundo();janela(8,8,144,80,'Fila de impressão');[['Documento.pdf','erro'],['Foto.jpg','na fila'],['Boleto.pdf','na fila']].forEach(([a,b],i)=>{const y=21+i*14;R(12,y,136,12,i?'#eef1f4':(t*3|0)%2?'#ffc9c6':'#ffe0de');T(16,y+4,a);T(106,y+4,b,i?K:V)});botao(14,68,'Cancelar tudo');cursor(71,72+vai(t))},
 cabeca(t){fundo();for(const[x,s]of[[12,'antes'],[94,'depois']]){caixote(x,14,54,72,W0,W0,CZ[4]);TC(x+27,18,s);[K,A,'#e0459b',Y].forEach((c,i)=>{for(let j=0;j<3;j++)for(let k=0;k<42;k+=2)if(x>50||(k*7+j*13+i*5)%11>3)R(x+6+k,30+i*13+j*3,2,1,c)})}seta(90,50,'d',t,V,8)},
 camera(t){fundo();laptop(28,34,(x,y)=>{R(x,y,48,27,W0);R(x,y,48,7,A);T(x+3,y+1,'Câmera',W0);const on=(t%2.4)>1;R(x+12,y+13,24,9,K);R(x+13,y+14,22,7,on?G:CZ[4]);R(x+(on?28:14),y+14,6,7,W0)});const a=Math.min(6,(t%2.4)*6);R(60,28,10,5,K);R(63,29,3,3,A);R(60+a,28,9,5,V);seta(78,16,'e',t)},
 bluetooth(t){fundo();laptop(4,32,(x,y)=>{R(x,y,48,27,'#1c1e23');TC(x+24,y+10,'procurando'+'.'.repeat((t*3|0)%4),W0)});for(let i=0;i<4;i++)R(82+i*6,56,3,3,(t*5|0)%5>i?A:CZ[4]);for(let a=-90;a<=90;a+=3){const z=a/57.3;R(130+Math.sin(z)*18-2,42-Math.cos(z)*20-2,5,5,K)}for(let a=-90;a<=90;a+=3){const z=a/57.3;R(130+Math.sin(z)*18-1,42-Math.cos(z)*20-1,3,3,CZ[2])}caixote(106,42,12,22,V);caixote(142,42,12,22,V);R(110,60,3,2,(t*6|0)%2?A:W0);TC(130,72,'segure 5 s')},
 inchada(t){fundo();laptop(4,24);const i=vai(t,1,3);disco(116,62,26+i,(x,y)=>Math.abs(y)>15+i?'#0000':Math.abs(y)>13+i?K:Math.abs(x)>24+i?K:CZ[2]);TC(117,60,'BATERIA',W0);for(let k=0;k<20;k++)R(117-k/2-2,12+k,k+4,2,K);for(let k=0;k<17;k++)R(117-k/2,14+k,k+1,1,(t*4|0)%2?Y:L);R(116,20,2,6,K);R(116,28,2,2,K);cabo([[0,88],[36,88]],CZ[0]);caixote(36,83,12,10,CZ[2]);R(48,85,5,2,K);R(48,90,5,2,K);xis(38,80,0,14)}
};

// ---------- o PC da bancada representa o sintoma escolhido ----------
const pc={i:0,t0:0};
const SINTOMAS=[
 t=>[0,(x,y)=>olhosX(x,y),(X,Y0)=>{if(t%2<.25)R(X+44,Y0+4,8,8,Y);}],
 t=>{const on=t%2.4<.8;return[on,(x,y)=>on?(R(x,y,44,27,'#1c1e23'),TC(x+23,y+10,'oi',W0)):olhosX(x,y)]},
 t=>[1,(x,y)=>{R(x,y,44,27,'#1c1e23');for(const e of[10,28])R(x+e,y+8,5,5,CZ[3]);R(x+20,y+18,5,5,CZ[3]);R(x+21,y+19,3,3,K)},(X,Y0)=>{for(let i=0;i<3;i++){const q=(t*1.5+i/3)%1;if((t*2|0)%3<2){const b=X+60+(i%2)*12,c=Y0+6-q*34-i*4;R(b-2,c-2,20,10,K);R(b-1,c-1,18,8,W0);T(b+1,c+1,'BIP',V)}}}],
 t=>[1,(x,y)=>{R(x,y,44,27,'#1c1e23');const a=Math.abs((t*9)%20-10),b=Math.abs((t*7)%34-17);R(x+a+1,y+b+1,32,8,CZ[1]);T(x+a+3,y+b+2,'sem sinal',W0)}],
 t=>[1,(x,y)=>{R(x,y,44,27,K);const b=vai(t);caixote(x+13,y+6-b+2,18,12,CZ[2]);TC(x+23,y+10-b,'?',Y);if((t*2|0)%2)R(x+4,y+22,4,2,W0)}],
 t=>[1,(x,y)=>{R(x,y,44,27,'#12306e');const q=t%5<2.6?t*9|0:23;for(let i=0;i<8;i++){const a=i*.785;R(x+21+Math.cos(a)*8,y+12+Math.sin(a)*8,3,3,(q%8)===i?W0:(q+7)%8===i?'#9fc3ff':'#2a55b0')}}],
 t=>[1,(x,y)=>{R(x,y,44,27,'#1d5fe0');T(x+5,y+5,':(',W0,2);R(x+5,y+20,(t*8|0)%34,2,W0);R(x+27,y+5,11,11,W0);for(let i=0;i<14;i++)R(x+28+i*7%9,y+6+i*5%9,2,1,K)}],
 t=>[1,(x,y)=>{R(x,y,44,27,'#7cc4ff');R(x,y+21,44,6,G);const a=(t*2.5)%64-14,z=(t*3|0)%2;const S=(X,Y1,w,h,c)=>{const p=Math.max(x,X),q=Math.min(x+44,X+w);q>p&&R(p,Y1,q-p,h,c)};S(x+a,y+18,17+z,3,'#ffd9a0');S(x+a+3,y+10,9,8,'#a8562c');S(x+a+5,y+12,5,4,L);S(x+a+14+z,y+13,2,5,'#ffd9a0');S(x+a+15+z,y+12,2,2,K);T(x+3,y+2,'lento...',W0)}]
];
function dupla(x,by,t){const s=SINTOMAS[pc.i](t);torre(x,by,t,s[0]);monitor(x+62,by,s[0],s[1]);s[2]?.(x,by-66)}
function parede(W,by,claro='#ffc400',esc='#e3a900',ferro='#d39a00',cx=W/2){
 R(0,0,W,by,claro);for(let y=4;y<by;y+=8)for(let x=4+(y/8%2|0)*4;x<W;x+=8)R(x,y,1,1,esc);
 for(let x=0;x<W;x+=2){R(x+(by&1),by-7,1,1,esc);R(x,by-5,1,1,esc);R(x+1,by-4,1,1,esc)}R(-6,by-3,W+12,3,esc);
 if(ferro&&W>200){const c=ferro,e=Math.round(cx-92),d=Math.round(cx+76),y=by-74;
  R(e,y,5,15,c);R(e+1,y-1,3,1,c);R(e+2,y+15,1,16,c);R(e+1,y+30,3,3,c);
  R(e+13,y,3,11,c);R(e+20,y,3,11,c);R(e+14,y+10,8,6,c);R(e+12,y+16,3,17,c);R(e+21,y+16,3,17,c);
  R(d,y+2,4,8,c);R(d+8,y+2,4,8,c);R(d+1,y+8,10,5,c);R(d+4,y+13,4,18,c);R(d+2,y+29,8,6,c);R(d+5,y+31,2,2,claro);
  R(d+19,y,8,8,c);R(d+22,y+8,2,22,c);R(d+20,y+28,6,2,c)}
}
const tampo=(W,by)=>{R(-6,by,W+12,2,'#4a4e57');R(-6,by+2,W+12,1,CZ[0])};
// técnica de óculos e avental, de corpo inteiro (24x52), pés em by
function tecnica(x,by,t,braco){
 const y=by-52,p=(t*10|0)%31===0,r='#5b3420';
 R(x+7,y-3,8,5,K);R(x+8,y-2,6,4,r);R(x+3,y+1,16,16,K);R(x+4,y+2,14,14,PELE);R(x+4,y+2,14,4,r);R(x+4,y+5,2,6,r);
 for(const e of[7,13]){R(x+e-1,y+8,5,5,K);R(x+e,y+9,3,3,W0);if(!p)R(x+e+1,y+10,1,1,K)}R(x+10,y+14,4,1,K);
 R(x+2,y+17,18,19,K);R(x+3,y+18,16,17,W0);R(x+6,y+20,10,15,'#1b8f8a');R(x+7,y+18,1,2,'#1b8f8a');R(x+14,y+18,1,2,'#1b8f8a');R(x+8,y+27,6,4,'#13706c');
 R(x+4,y+36,6,15,K);R(x+12,y+36,6,15,K);R(x+5,y+36,4,12,'#2b4a86');R(x+13,y+36,4,12,'#2b4a86');R(x+3,y+48,8,4,K);R(x+12,y+48,8,4,K);
 if(braco){R(x+17,y+20,braco,6,K);R(x+17,y+21,braco-6,4,W0);R(x+17+braco-7,y+21,6,4,PELE)}else{R(x+18,y+19,5,14,K);R(x+19,y+20,3,9,W0);R(x+19,y+29,3,3,PELE)}
}
const bitcho=(x,y,t,c)=>{const p=(t*8|0)%2;R(x-1,y-7,9,8,K);R(x,y-6,7,6,c);R(x+4,y-5,2,2,W0);R(x+5,y-5,1,2,K);R(x+(p?0:1),y+1,2,1+p,K);R(x+(p?5:4),y+1,2,2-p,K)}; // elétron com pernas

const CENAS={
 bancada(W,H,t){const by=H-7,m=W>200,x=m?Math.round(W-W*.035-122):Math.round((W-118)/2);parede(W,by,Y,'#e3a900',null);
  if(m){const c='#d39a00',a=x+80,b=by-96; // chave de boca e martelo na parede
   R(a,b+2,4,8,c);R(a+8,b+2,4,8,c);R(a+1,b+8,10,5,c);R(a+4,b+13,4,18,c);R(a+2,b+29,8,6,c);R(a+5,b+31,2,2,Y);R(a+22,b+2,14,7,c);R(a+27,b+9,4,26,c);
   cabo([[x+20,by-74],[x+20,-3]],V,2);cabo([[x+26,by-74],[x+26,-3]],Y,2);cabo([[x+32,by-74],[x+32,-3]],A,2);}
  dupla(x,by,t);tampo(W,by);R(0,by+3,W,H,K)},
 hw(W,H,t){ // dentro do gabinete, a placa-mãe vira cidade
  R(0,0,W,H,'#0b2f20');const by=H-16;
  for(let x=0;x<W;x+=26){const h=22+(x*7%23);R(x,by-h-18,20,h+18,'#0e3b29');for(let j=0;j<h+8;j+=5)R(x+3,by-h-14+j,14,2,'#0b2f20')}
  const m=Math.max(46,W*.26|0);
  // cooler
  caixote(m-32,by-66,64,62,CZ[3]);for(let i=0;i<8;i++)R(m-29+i*8,by-64,2,58,CZ[2]);fan(m,by-35,26,t*9);R(m-36,by-4,72,4,CZ[4]);
  // memórias
  const r=W<150?m+46:m+52;for(let i=0;i<4;i++){const x=r+i*13;caixote(x,by-54,8,54,'#1c1e23');for(let j=0;j<6;j++)R(x+2,by-50+j*8,4,4,FIO[(i+j+(t*4|0))%5]);R(x,by-3,8,3,Y)}
  // placa de vídeo, como um trem parado
  const v=r+66;if(v<W){const w=Math.max(90,Math.min(150,W-v-40));caixote(v,by-34,w,26,CZ[1]);for(let i=0;i<(w>120?3:2);i++)fan(v+22+i*42,by-21,11,t*(i%2?-12:12));R(v,by-10,w,2,V);R(v+8,by-8,w-20,8,Y);for(let k=0;k<w-20;k+=4)R(v+8+k,by-8,1,8,'#c98f00');
   for(let x=v+w+16;x<W;x+=24){const h=16+(x*5%15);caixote(x,by-h,11,h,x%2?A:'#1c1e23');R(x+2,by-h+2,7,2,CZ[5]);R(x+8,by-h+5,2,h-6,CZ[4])}}
  if(m>90)for(let x=6;x<m-50;x+=24){const h=18+(x*5%19);caixote(x,by-h,11,h,'#1c1e23');R(x+2,by-h+2,7,2,CZ[5]);R(x+8,by-h+5,2,h-6,CZ[4])}
  R(0,by,W,H,'#14603f');R(0,by,W,1,'#5fe3a0');for(let i=0;i<3;i++){R(0,by+5+i*4,W,1,'#1f8f5a');for(let k=0;k<W/40+1;k++)R((k*40+t*(30+i*14))%(W+20)-10,by+5+i*4,7,1,'#c9ffe2')}
  for(let k=0;k<W/90;k++)bitcho((k*97+t*22)%(W+30)-15,by-2,t+k,[Y,'#7fe9ff',L][k%3])},
 nb(W,H,t){ // mesa perto da janela
  R(0,0,W,H,'#ffb35c');for(let y=5;y<H-26;y+=9)for(let x=5+(y%2)*5;x<W;x+=10)R(x,y,1,1,'#f09a3c');
  const by=H-24,cx=W/2|0;caixote(W-54,10,40,44,'#7cc4ff');R(W-54,38,40,16,G);bola(W-40,24,5,Y);R(W-35,10,3,44,W0);R(W-54,30,40,3,W0);
  R(0,by,W,H,'#8a4f25');R(0,by,W,2,'#c27a3d');for(let i=0;i<4;i++)R((i*37)%W,by+7+i*4,26,1,'#6f3d1a');
  const q=t%6;laptop(cx-46,by-46,(x,y)=>{R(x,y,48,27,'#1c1e23');const n=q<4?Math.max(1,4-(q|0)):Math.min(4,(q-4)*3+1|0);R(x+9,y+7,28,13,W0);R(x+37,y+11,2,5,W0);R(x+10,y+8,26,11,K);for(let i=0;i<n;i++)R(x+11+i*6,y+9,5,9,n===1?V:q>4?G:Y)});
  if(q>=4){cabo([[cx+30,by+1],[W,by+1]],CZ[0],2);raio(cx-5,by-64)}
  caixote(cx+34,by-9,14,14,W0,W0,CZ[4]);R(cx+48,by-6,4,1,K);R(cx+51,by-6,1,7,K);R(cx+48,by,4,1,K);R(cx+36,by-8,10,2,'#5b3420');for(let i=0;i<3;i++)R(cx+37+i*3+Math.sin(t*3+i)*1.5,by-14-((t*6+i*4)%10),1,3,W0);
  // gato dormindo
  if(W>150){const X=8,r=vai(t,.6,1);R(X-1,by-9-r,30,14+r,K);R(X,by-8-r,28,12+r,'#3b3f48');R(X+20,by-13,12,11,K);R(X+21,by-12,10,9,'#3b3f48');R(X+20,by-15,3,4,K);R(X+28,by-15,3,4,K);R(X+22,by-7,3,1,W0);R(X+27,by-7,3,1,W0);R(X+25,by-5,1,1,'#ff8f8a');for(let i=0;i<12;i++)R(X-1-i*.4,by+3-Math.sin(i/4+t*2)*2-i*.3,3,3,K);T(X+34,by-20-((t*4)%10),'z',K)}},
 win(W,H,t){ // janelas soltas na área de trabalho
  R(0,0,W,H,'#1746b0');for(let y=0;y<H;y+=16)for(let x=(y/16%2)*16;x<W;x+=32)R(x,y,16,16,'#1a4cbd');
  const J=(x,y,w,h,s,f,c)=>{x|=0;y|=0;R(x+3,y+3,w,h,'#0d2f7d');janela(x,y,w,h,s,c,'#eef1f4');f?.(x,y+9)};
  const b=(k,n=4)=>Math.round(Math.sin(t*1.1+k)*n),u=W/3;
  J(W>240?W*.04:6,16+b(0),96,52,'Atualizando',(x,y)=>{T(x+6,y+7,'Falta pouco: '+(30+(t*3|0)%70)+'%');R(x+6,y+18,84,9,CZ[4]);for(let i=0;i<(30+(t*3|0)%70)/100*14;i++)R(x+7+i*6,y+19,5,7,A);T(x+6,y+33,'Não desligue')});
  if(W>200)J(u+8,8+b(2),92,58,'Tarefas',(x,y)=>{for(let i=0;i<20;i++){const h=6+Math.abs(Math.sin(i*.9+(t*5|0)))*30;R(x+6+i*4,y+44-h,3,h,h>28?V:G)}});
  for(let i=0;i<(W>200?4:2);i++)J((W>200?u*2:W*.28)+i*9,(W>200?6:42)+i*9+b(4,2),82,38,'Erro',(x,y)=>{bola(x+13,y+13,7,V);R(x+10,y+12,7,2,W0);T(x+26,y+7,'0x80070005');botao(x+42,y+16,'OK',CZ[5])},V);
  const cx=(W>200?u*2+72:W*.28+56)+Math.sin(t)*14,cy=62+Math.cos(t*1.3)*8;cursor(cx,cy);
  R(0,H-13,W,13,'#0d1c3f');R(0,H-13,W,1,'#4d8bff');for(let i=0;i<6;i++)caixote(6+i*13,H-10,8,7,[A,Y,G,V,L,CZ[4]][i]);T(W-26,H-9,'10:0'+((t/9|0)%10),W0)},
 lin(W,H,t){R(0,0,W,H,'#0f1512');for(let y=0;y<H;y+=4)R(0,y,W,1,'#121a16');
  const w=W-20-(W>150?34:0);janela(8,8,w,H-22,'terminal','#14603f','#080b09');
  const C='#7dffb8';termo([['$ sudo pacman -Syu',C],[':: 42 pacotes',W0],['[##########] 100%',Y],['$ sudo mkinitcpio -P',C],['==> imagem criada',W0],['$ reboot',C],['bem-vindo de volta',G]].slice(0,Math.max(4,(H-40)/10|0)),14,24,t,14);
  if(W>150){const x=W-34;caixote(x,8,26,H-22,CZ[0]);for(let i=0;i*13<H-38;i++){caixote(x+3,13+i*13,20,8,CZ[1]);R(x+6,16+i*13,2,2,(t*6+i*3|0)%4?G:K);R(x+10,16+i*13,2,2,(t*9+i|0)%3?Y:K);R(x+15,16+i*13,6,1,K)}}
  R(0,H-10,W,10,'#1b2a22')},
 rede(W,H,t){ // telhados à noite, pacotes andando no cabo
  R(0,0,W,H,'#10203f');for(let i=0;i<W/6;i++)if((t*2+i|0)%9)R(i*53%W,i*29%(H*.6),1,1,i%4?'#5f7bb5':W0);bola(W-26,18,9,'#f4f1d8');disco(W-22,15,8,'#10203f');
  const by=H-10;for(let x=-4,i=0;x<W;i++){const w=20+i*13%17,h=22+i*23%35;R(x,by-h,w,h,'#182d57');for(let a=4;a<w-3;a+=6)for(let b=5;b<h-4;b+=7)if((a*3+b*5+i)%4)R(x+a,by-h+b,3,4,(a+b+i+(t*.7|0))%7?'#ffd65c':'#24407a');x+=w+3}
  // torre
  const X=W*.5|0;for(let i=0;i<60;i++){const a=(60-i)*.2;R(X-a,by-i,2,1,V);R(X+a,by-i,2,1,V);if(i%9===0)R(X-a,by-i,a*2+1,1,W0)}R(X-1,by-70,3,11,CZ[4]);R(X-2,by-73,5,4,(t*2|0)%2?V:'#7d1a1a');
  const q=(t*3|0)%5;for(let i=0;i<q;i++){const r=9+i*7;for(let a=-45;a<=45;a+=60/r)for(const s of[1,-1])R(X+s*Math.cos(a/57)*r,by-71+Math.sin(a/57)*r,2,2,'#7fc0ff')}
  // casa e roteador
  const c=Math.max(6,W*.07|0);R(c-1,by-31,50,31,K);R(c,by-30,48,30,'#e0692f');for(let i=0;i<14;i++)R(c-4+i*2,by-31-i,56-i*4,1,'#7d2b1a');R(c+7,by-20,12,20,'#5b2a16');R(c+26,by-22,15,12,Y);R(c+33,by-22,1,12,K);R(c+26,by-17,15,1,K);
  const fim=W-c-34;R(fim-1,by-47,36,47,K);R(fim,by-46,34,46,CZ[2]);for(let i=0;i<4;i++){R(fim+5,by-41+i*10,24,6,K);for(let j=0;j<4;j++)R(fim+8+j*5,by-39+i*10,2,2,(t*7+i*2+j|0)%4?G:'#14603f')}
  const cb=x=>by-26+Math.sin((x-c-48)/(fim-c-48)*Math.PI*2)**2*7;for(let x=c+48;x<fim;x++)R(x,cb(x),1,2,K);for(let k=0;k<Math.max(2,W/60);k++){const x=c+48+((t*26+k*60)%(fim-c-48));R(x-1,cb(x)-4,10,8,K);R(x,cb(x)-3,8,6,FIO[k%5]);R(x+3,cb(x)-1,2,2,W0)}
  R(0,by,W,H,'#0a1428');R(0,by,W,1,'#33518f')},
 imp(W,H,t){R(0,0,W,H,'#c3ccd6');for(let y=6;y<H-22;y+=10)for(let x=5+(y%4)*2;x<W;x+=10)R(x,y,1,1,'#aab5c1');const by=H-20;R(0,by,W,H,'#8b93a0');R(0,by,W,2,W0);
  const x=W/2-36|0,y=by-34,k=(t%4)/4;
  for(let i=0;i<4;i++){const a=(t*.35+i/4)%1,X=(i*61+20+a*24)%W,Y0=-14+a*(H+10);R(X-1,Y0-1,17,13,K);R(X,Y0,15,11,W0);for(let j=0;j<3;j++)R(X+2,Y0+2+j*3,9,1,FIO[(i+j)%5])}
  impressora(x,y,1,t);const h=k*34;R(x+12,y+20,48,h+2,K);R(x+13,y+20,46,h+1,W0);const F=['#36c5f0','#e0459b',Y,K];for(let j=0;j<h-3;j+=3)R(x+17,y+20+h-j-2,(j*7%5+3)*4,2,F[(j/3|0)%4]);R(x+8,y+17,56,4,K);R(x+10+Math.abs((t*50)%88-44),y-6,10,6,V);R(x+8,y+28,56,0,K)},
 passos(W,H,t){ // esteira em degraus: monte de peças, teste, uma causa
  R(0,0,W,H,Y);const s=W/3,P=[H-54,H-36,H-18],k=(t%4)/4,cor=[V,W0,K,A,'#fff'];
  P.forEach((y,i)=>{const x=i*s;R(x,y,s+1,H,K);R(x,y,s+1,2,'#4a4e57');for(let a=0;a<s;a+=10)R(x+((a+t*12)%s),y+4,4,2,'#ffc400');for(let a=8;a<s-6;a+=20)R(x+a,y+12,12,H,'#1c1e23')});
  const pino=(x,y,c,e=1)=>{const w=9*e,h=10*e;R(x+1*e,y-1,w-2*e,h+2,K);R(x-1,y+2*e,w+2,h-2*e+1,K);R(x+2*e,y,w-4*e,h,c);R(x,y+2*e,w,h-2*e,c);R(x+2*e,y,w-4*e,1,W0)};
  const n=Math.max(3,s/15|0);for(let j=0;j<3;j++)for(let i=0;i<n-j*2;i++)pino(s/2-(n-j*2)*7+i*14,P[0]-12-j*12-(((t*4+i*3+j*5)|0)%7===0?2:0),cor[(i*3+j)%5]);
  const X=s*1.5|0;caixote(X-24,P[1]-46,48,46,CZ[1]);R(X-18,P[1]-22,36,22,K);const L2=(t*4|0)%2;R(X-18,P[1]-22+((t*24)%20),36,2,L2?G:'#7dffb8');R(X-17,P[1]-40,34,12,'#0c241a');TC(X+1,P[1]-37,k<.6?'testando':'passou',k<.6?Y:G);pino(X-30+k*50-4,P[1]-12,k<.6?W0:Y);
  const c=s*2.5|0;const b=vai(t,1,3);for(let i=0;i<8;i++){const a=i*.785+t;for(let r=20;r<27;r+=3)R(c+Math.cos(a)*r,P[2]-26-b+Math.sin(a)*r,2,2,W0)}pino(c-13,P[2]-40-b,G,3);for(let i=0;i<4;i++)R(c-8+i,P[2]-25-b+i,3,4,W0);for(let i=0;i<9;i++)R(c-4+i,P[2]-22-b-i,3,4,W0)},
 antes(W,H,t){parede(W,H-14,'#ff6a5e','#e0473f',null);const by=H-14,m=W/2|0;R(0,by,W,H,'#5a1512');R(0,by,W,2,K);
  tomada(8,by-84);const z=Math.sin(t*2)*3;cabo([[m+62,by-14],[m+72>W?W-2:m+72,by-4],[m+66,by+7],[34,by+7],[30+z,by-6]],CZ[0],2);plugue(24+z,by-16);
  torre(m+4,by,t,0);tecnica(m-46,by,t,34);if((t*5|0)%5<3){raio(m-10,by-58);faisca(m+2,by-30,t,W0)}},
 retrato(W,H,t){parede(W,H,Y,'#e3a900',null);const x=W/2-32|0,y=H-66,r='#5b3420',f=t-(ARTE.fala||-9)<1.6&&(t*8|0)%2,p=(t*10|0)%37<2;
  R(x+22,y-1,20,12,K);R(x+23,y,18,11,r);R(x+10,y+8,44,40,K);R(x+11,y+9,42,38,PELE);R(x+11,y+9,42,9,r);R(x+11,y+16,5,16,r);R(x+48,y+16,5,16,r);R(x+15,y+17,8,3,r);
  for(const e of[17,35]){R(x+e-1,y+22,14,12,K);R(x+e+1,y+24,10,8,W0);p?R(x+e+1,y+28,10,1,K):R(x+e+5,y+26,3,4,K)}R(x+30,y+26,5,2,K);R(x+31,y+34,3,2,tom(PELE,-.25));
  f?(R(x+27,y+38,11,6,K),R(x+29,y+42,7,2,V)):(R(x+26,y+39,1,2,K),R(x+27,y+41,11,1,K),R(x+38,y+39,1,2,K));
  R(x+27,y+47,11,5,K);R(x+28,y+46,9,5,tom(PELE,-.15));R(x+2,y+51,61,20,K);R(x+3,y+52,59,20,W0);R(x+15,y+56,35,20,'#1b8f8a');R(x+18,y+52,4,5,'#1b8f8a');R(x+43,y+52,4,5,'#1b8f8a');R(x+36,y+59,2,8,V);R(x+36,y+57,2,2,CZ[4])},
 nome(W,H,t,e){ // KEYED em pinos que caem no rodapé
  R(0,0,W,H,K);const s=Math.max(1,Math.floor(W/112)),lw=20*s,x0=Math.round((W-(110*s-2*s))/2),by=H-3*s;
  [...'KEYED'].forEach((l,i)=>{const a=e-i*.13;if(a<0)return;const y0=by-26*s;let y=a<.3?y0*(a/.3)**2-26*s*(1-a/.3):y0-Math.abs(Math.sin((a-.3)*11))*7*s*Math.max(0,1-(a-.3)*2.2);if(a>3&&((e*2|0)%10)===i*2)y-=2*s;letra(l,x0+i*22*s,Math.round(y),s,i)});R(0,by,W,H,CZ[1])}
};
const LETRA={K:'10001 10010 10100 11000 10100 10010 10001',E:'11111 10000 10000 11110 10000 10000 11111',Y:'10001 10001 01010 00100 00100 00100 00100',D:'11110 10001 10001 10001 10001 10001 11110'};
function letra(l,x,y,s,i,achata=0){const q=i%2?0:4,h=26-achata;
 for(let r=0;r<h;r++){const k=r<q?q-r:0;R(x+k*s,y+r*s,(20-2*k)*s,s,r===0?W0:r>h-3?SOMBRA[i]:FIO[i])}
 LETRA[l].split(' ').forEach((a,r)=>[...a].forEach((v,k)=>{if(+v)R(x+(5+k*2)*s,y+(6-achata+r*2)*s,2*s,2*s,K)}))}

// ---------- motor: 12 quadros por segundo, só o que está na tela ----------
const quieto=matchMedia('(prefers-reduced-motion:reduce)'),vis=new Set,agora=()=>performance.now()/1000;
function medir(c){if(!c.dataset.cena)return;const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const alvo=+c.dataset.px||4,p=c.dataset.cena==='bancada'?Math.max(2,innerWidth<821?Math.floor(w/122):Math.min(8,Math.floor(Math.min(w*.46/118,h/105)))):innerWidth<821?({passos:2,antes:2,rede:2,nb:2,lin:2}[c.dataset.cena]||3):w>1900?alvo+1:alvo;c.width=Math.ceil(w/p);c.height=Math.ceil(h/p);c.style.setProperty('--px',p+'px')}
function pintar(c,t){const q=c._g??=c.getContext('2d');if(!c.width)return;usar(q);const d=c.dataset;try{d.cena?CENAS[d.cena](c.width,c.height,d.cena==='bancada'?t-pc.t0:t,quieto.matches?9:t-(c._t0??=t)):DESENHOS[d.arte](quieto.matches?2.2:t)}catch(e){vis.delete(c);throw e}}
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){vis.add(e.target);pintar(e.target,agora())}else vis.delete(e.target)}),{rootMargin:'80px'});
const ro=new ResizeObserver(l=>l.forEach(e=>{medir(e.target);if(vis.has(e.target))pintar(e.target,agora())}));
let ult=0;function passo(ms){requestAnimationFrame(passo);if(quieto.matches||ms-ult<80||document.documentElement.classList.contains('entrando'))return;ult=ms;const t=agora();for(const c of vis)c.isConnected?pintar(c,t):(vis.delete(c),io.unobserve(c),ro.unobserve(c))}
requestAnimationFrame(passo);
const ligar=raiz=>raiz.querySelectorAll('canvas[data-arte],canvas[data-cena]').forEach(c=>{if(c._ok)return;c._ok=1;if(c.dataset.arte){c.width=160;c.height=100}else{medir(c);ro.observe(c)}io.observe(c)});
document.fonts?.load(FT).then(()=>vis.forEach(c=>pintar(c,agora())));
const sintoma=i=>{pc.i=i;pc.t0=agora();const c=document.querySelector('[data-cena=bancada]');if(c&&quieto.matches)pintar(c,pc.t0+.5)};
return{usar,R,caixote,disco,torre,monitor,olhosX,feliz,letra,ligar,sintoma,DESENHOS,CENAS,pintar,FIO,SOMBRA,agora};
})();
