// As seis paisagens que abrem cada área. Tudo sai de q.C e q.L; nada é sorteado na hora: hz(n) devolve sempre o mesmo número.
{
const S=Math.sin,PI=Math.PI,R=Math.round,F=Math.floor,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sv=x=>(x=lim(x),x*x*(3-2*x)),rep=(s,n)=>s.repeat(Math.max(0,n));
const hz=n=>{const s=S(n*127.1+11.7)*43758.5453;return s-F(s)},mod=(a,b)=>((a%b)+b)%b;
const ru=x=>{const i=F(x),f=x-i;return hz(i)+(hz(i+1)-hz(i))*sv(f)};
// picos espalhados de T em T colunas, de encosta côncava. Devolve [altura 0..1, distância ao cume, altura do cume]
const pico=(x,T,n)=>{const b=F(x/T);let m=[0,0,0];for(let i=b-1;i<b+2;i++){const d=x-(i+.25+.5*hz(i+n))*T,a=.5+.5*hz(i*3+n*7),h=a*Math.exp(-Math.abs(d)/(T*(.24+.16*hz(i+n*5))));if(h>m[0])m=[h,d,a]}return m};
// caractere da borda: inclinado na encosta, e alto, médio ou baixo no topo
const borda=(h,d)=>d<-.34?'/':d>.34?'\\':'¯-_'[F((h-F(h))*2.99)];
// tinta da encosta: um lado claro, outro riscado em sulcos que descem do cume e somem na névoa (p de 0 a 1)
const encosta=(d,y,p,den)=>den*(1-p)*(d>0?1:.42)*(.62+.38*S(d/(y+2.5)*6.5));
function serra(q,base,alt,T,n,cor,den,queda,t,x0=0,x1=q.C){const h=x=>base-alt*pico(x,T,n)[0];for(let x=x0;x<x1;x++){const[,d,a]=pico(x,T,n),hy=h(x),y0=F(hy),q1=queda*(.85+.25*S(x*.06+t*.22+n));
 for(let y=Math.max(0,y0);y<base;y++){const p=(y-hy)/q1,v=encosta(d,y-base+alt*a,p,den);q.um(x,y,y===y0?borda(hy,(h(x+1)-h(x-1))/2):p>1||v<.1?' ':' .:-=+*#%@'[Math.min(9,R(v*9))],cor,'')}}}

ASCII.CENAS.hw=(q,t)=>{const{C,L}=q,g=L-6,gr=C>110,gg=C>150,sx=R(C*(gg?.485:.7)),sr=R(L*.21);
 q.disco(sx,R(L*.26),sr,(a,b)=>.9+.12*S(a*3+b*7),'a');
 serra(q,g,L*.72,gr?74:50,5,'f',.75,L*.36,t);serra(q,g+1,L*.46,gr?58:40,12,'m',.8,L*.25,t+9);
 // névoa: faixas que passam devagar e apagam o pé das montanhas
 for(let k=0;k<3;k++){const y=R(L*(.46+k*.1)),w=C*(.2+.1*hz(k)),x0=mod(hz(k+5)*C+t*(1.2+k*.5),C+w)-w;for(let i=0;i<w;i++){const d=Math.hypot(x0+i-q.mx,(y-q.my)*2);if(d>7&&i%3)q.um(x0+i,y,i<3||i>w-4?'.':'-','f','')}}
 for(let y=g-2;y<L;y++)q.limpa(0,y,C,1);
 // ponte: a trilha principal sobe num arco
 const px=R(C*(gg?.52:gr?.66:.62)),pw=gr?15:9,ph=gr?4:3,via=x=>g-(Math.abs(x-px)<pw?R(ph*Math.cos((x-px)/pw*PI/2)):0);
 for(let x=px-pw+1;x<px+pw;x++){const y=via(x);for(let j=y;j<g;j++)q.um(x,j,' ');if((x-px)%4===0)for(let j=y+1;j<g+1;j++)q.um(x,j,'|','m');q.um(x,g+1,S(x*.9-t*1.6)>.1?'~':'-','z')}
 for(let x=0;x<C;x++){const na=Math.abs(x-px)<pw;q.um(x,via(x),'=','k');if(na)q.um(x,via(x)-1,(x-px)%4?'-':'+','k');else q.um(x,g+1,'"','m')}
 // trilhas do chão, com furos e quebras a 45 graus, rareando até o papel liso
 for(let r=0;r<4;r++)for(let x=0;x<C;x++){const s=F((x+r*9)/(23+r*6)),a=mod(x+r*9,23+r*6);if(Math.abs(x-px)<pw-r*2&&r<2)continue;if(hz(s*7+r*31)<.2+r*.22)continue;q.um(x,g+2+r,a===0||a===22+r*6?'o':'-',r<1?'m':'f')}
 for(let i=0;i<C/14;i++){const x=R(hz(i+60)*C),y=g+2+i%3;if(Math.abs(x-px)>pw){q.um(x,y,'\\','m');q.um(x+1,y+1,'o','m')}}
 // telhado de duas águas com beiral erguido
 const teto=(x,y,w)=>{q.limpa(x-w+2,y,2*w-3,1);q.pc(x,y,'_.='+rep('#',2*w-11)+'=._');q.limpa(x-w,y+1,2*w,1);q.pc(x,y+1,"'="+rep('#',2*w-5)+"='")};
 const pagode=(x,n)=>{const h=n*3+1;let y=g-h;for(let i=0;i<h;i++){const w=8+F(i/3)*2;q.limpa(x-w,y+i,2*w+1,1)}for(let i=1;i<(gr?4:3);i++)q.um(x,y-i,i===2?'+':'|');for(let i=0;i<n;i++,y+=3){const w=7+i*2;teto(x,y,w);q.limpa(x-w+3,y+2,2*w-5,1);q.pc(x,y+2,rep('|',2*w-7),'m');q.um(x-w+4,y+2,'[');q.um(x+w-4,y+2,']')}q.pc(x,y,'['+rep('=',2*(7+n*2)-7)+']')};
 const casa=(x,s)=>{const w=F(s.length/2)+4;q.limpa(x-w-1,g-5,2*w+2,5);q.pc(x,g-4,'_'+rep('=',2*w-9)+'_');q.pc(x,g-3,"'="+rep('#',2*w-5)+"='");q.pc(x,g-2,' '+s+' ','p','k');q.pc(x,g-1,rep('|"',F(s.length/2)+1)+'|','m')};
 const forja=x=>{const w=12;q.limpa(x-w-1,g-9,2*w+3,2);q.limpa(x-10,g-7,20,7);teto(x,g-9,w);for(let j=1;j<8;j++){q.um(x-9,g-j,'#');q.um(x+9,g-j,'#');q.um(x-8,g-j,':','f');q.um(x+8,g-j,':','f')}
  q.disco(x,g-4,3,(a,b,d)=>{if(d>.8)return[.7,'k'];if(d<.2)return[1,'k'];const v=S(Math.atan2(b,a)*5+d*2.4-t*1.7);return v>0?[.45+v*.4,'m']:null})};
 const lampiao=(x,h)=>{q.pc(x,g-h,'.--.');for(let j=1;j<h;j++)q.pc(x,g-j,j===h-1?'(##)':'|::|',j===h-1?'k':'m')};
 if(gg){forja(R(C*.355));pagode(R(C*.2),4);casa(R(C*.08),'DDR 16');casa(R(C*.72),'74HC18');casa(R(C*.955),'BIOS');lampiao(R(C*.43),4);lampiao(R(C*.64),3);lampiao(R(C*.67),4);pagode(R(C*.855),2);lampiao(R(C*.27),3)}
 else if(gr){pagode(R(C*.15),4);forja(R(C*.41));lampiao(R(C*.27),3);lampiao(R(C*.3),4);casa(R(C*.9),'BIOS');lampiao(R(C*.8),4)}
 else{pagode(R(C*.25),4);casa(R(C*.9)-1,'BIOS');lampiao(R(C*.45)+1,4)}
 for(let k=0;k<Math.ceil(C/46);k++){const x=mod(t*13+k*46,Math.ceil(C/46)*46);for(let i=0;i<6;i++){const a=F(x-i);if(a>=0&&a<C&&q.c[via(a)*C+a]==='=')q.um(a,via(a),i?i<3?'=':'-':'@','o')}}};

ASCII.CENAS.nb=(q,t)=>{const{C,L}=q,gr=C>110,fl=L-6,vento=S(t*.5)+S(t*.23+1)*.6;
 // jardim ao fundo: morro na névoa e areia penteada
 serra(q,fl-2,L*.4,gr?70:50,24,'f',.55,L*.3,t);
 for(let y=fl-3;y<fl;y++)for(let x=0;x<C;x++)if(S(x*.05+y*1.7)+S(x*.021+y)>-.4)q.um(x,y,S(x*.16+y*2)>0?'-':'_','f','');
 // varanda: tábuas, beirada grossa e pilares curtos
 q.p(0,fl,rep('_',C),'m');for(let r=1;r<4;r++)for(let x=0;x<C;x++){const s=mod(x+r*19,37);q.um(x,fl+r,s===0?'|':hz(F(x/5)+r*40)>.35?'-':' ','f','')}
 q.p(0,L-2,rep('#',C),'k');for(let x=0;x<C;x++)q.um(x,L-1,mod(x-6,32)<3?'#':hz(x)>.45?"'":' ','m');
 // notebook
 const w=gr?48:34,h=gr?12:10,nx=R(C*(gr?.52:.74)-w/2)-(gr?0:1),ny=L-4-h-1;
 q.caixa(nx,ny,w,h,'k','.##');q.p(nx+1,ny,rep('=',w-2),'k');for(let j=1;j<h;j++){q.um(nx,ny+j,'[');q.um(nx+w-1,ny+j,']')}q.p(nx+1,ny+h-1,rep('_',w-2),'k');
 for(let j=0;j<3;j++){const a=nx-1-j*2,b=w+2+j*4;q.limpa(a,ny+h+j,b,1);q.um(a,ny+h+j,'/');q.um(a+b-1,ny+h+j,'\\');q.p(a+1,ny+h+j,j<2?rep(':',b-2):rep('_',b-2),j<2?'m':'k')}
 const bw=w-16,bx=nx+7,by=ny+2,bh=h-5,c=.18+.8*(((t+6)%46)/46),n=(bw-4)*c;
 q.caixa(bx,by,bw,bh,'k','+=#');q.p(bx+bw,by+F(bh/2)-1,'##');q.p(bx+bw,by+F(bh/2),'##');if(bh%2)q.p(bx+bw,by+F(bh/2)+1,'##');
 for(let j=1;j<bh-1;j++)for(let i=0;i<bw-4;i++){const o=n+S(t*1.4+j*1.3)*.8-i;q.um(bx+2+i,by+j,o>1?'#':o>0?'+':'.',o>0?'a':'f')}
 q.p(bx,ny+h-2,'電池','k');q.p(bx+bw-3,ny+h-2,String(F(c*100)).padStart(2)+'%','k');
 // gato dormindo: o corpo sobe e desce com a respiração
 const gx=R(gr?C*.2:18),gb=L-4,ar=S(t*1.1)*.5+.5,rx=gr?13:10,ry=(gr?5.2:4.3)+ar*.55;
 for(let j=-7;j<=0;j++)for(let i=-rx;i<=rx+3;i++){const a=i/rx,b=j/ry,d=Math.hypot(a,b*(a>0?1:1.12));if(d<1)q.um(gx+i,gb+j,d>.86?'%':'#@#%'[mod(i+j*3,4)],'k','')}
 const hx=gx-rx+1;q.limpa(hx-7,gb-4,11,4);q.d(hx-7,gb-5,String.raw`
 /\____/\
/########\
##__##__##
\###vv###/
 '######'`,'k');
 q.p(gx-2,gb,rep('=',rx+2)+"##=-",'k');
 if(gr)for(let i=0;i<3;i++){const u=mod(t*.22+i/3,1);q.um(hx-2+u*9+S(u*6)*1.5,gb-6-u*6,u<.5?'z':'Z','f')}
 // galho de cerejeira vindo do canto direito
 const pts=gr?[[1.01,.02],[.93,.13],[.85,.15],[.78,.3],[.715,.34],[.665,.47]]:[[1.02,.0],[.86,.06],[.68,.05],[.5,.16],[.36,.15],[.27,.27]],flor=[];
 const P=i=>[pts[i][0]*C+vento*i*.25,pts[i][1]*L*(C>150||!gr?1:.6)+S(t*.6+i)*.12*i*.5];
 for(let i=0;i<pts.length-1;i++){const[a,b]=P(i),[c2,d2]=P(i+1);q.linha(R(a),R(b),R(c2),R(d2),i<2?'#':'=','k');if(i<2)q.linha(R(a),R(b)+1,R(c2),R(d2)+1,'%','k');
  const e=[(a+c2)/2+(i%2?-7:6),(b+d2)/2+(i%2?4.2:-3)];if(i)q.linha(R((a+c2)/2),R((b+d2)/2),R(e[0]),R(e[1]),'','k');flor.push([c2,d2,i],[e[0],e[1],i+.5],[(a+c2)/2,(b+d2)/2,i+.2])}
 flor.forEach(([x,y],k)=>{const r=gr?5.5:4;for(let j=-3;j<=3;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i/r,j/(r*.42)),z=hz(k*91+i*7+j*131);if(d<1&&z>d*.6+.22)q.um(R(x)+i,R(y)+j,z>.93?'*':z>.7?'@':z>.45?'o':'°','b')}if(k%3===0)q.um(R(x)+2,R(y)+1,'花','b')});
 for(let i=0;i<pts.length-1;i++){const[a,b]=P(i),[c2,d2]=P(i+1),n=R(Math.abs(c2-a));for(let k=0;k<=n;k++)if(hz(F(k/3)+i*50)>.3){const x=a+(c2-a)*k/n,y=b+(d2-b)*k/n;q.um(x,y,i<2?'#':'=','k');if(i<2)q.um(x,y+1,'%','k')}}
 // pétalas ao vento; perto do cursor elas desviam
 for(let i=0;i<C/6;i++){const v=.9+hz(i)*.8,y=mod(hz(i+50)*L*1.2+t*v,L-3),x=mod(hz(i+90)*C-t*(2.2+hz(i+20)*2)+S(t*.9+i)*3,C),dx=x-q.mx,dy=(y-q.my)*2,d=Math.hypot(dx,dy),o=d<12?(12-d)*.6:0;
  const X=F(x+(d?dx/d:0)*o),Y=F(y);if(X>nx&&X<nx+w&&Y>=ny&&Y<ny+h+3)continue;q.um(X,Y,"°'~,"[mod(i+F(t*1.5+i),4)],'b')}};

ASCII.CENAS.win=(q,t)=>{const{C,L}=q,gr=C>110,gg=C>150,cx=R(C*(gg?.55:.5)),P=gr?30:26,ab=(gg?C*.13:C*.17)*(.8+.2*S(t*.3+.8)),topo=1,pe=L-3;
 // lá fora: lua, nuvens, capim
 const lx=cx+1,ly=R(L*.42),r=R(L*(C>150?.27:.22));for(let i=0;i<26;i++)q.um(cx+(hz(i)-.5)*C*.36,2+hz(i+40)*L*.6,S(t*.8+i*2)>.3?'.':'·','f');
 q.disco(lx,ly,r,(a,b)=>{const m=S(a*4+1)*S(b*5+a*2);return m>.45?.55:.92},'k');
 for(let k=0;k<3;k++){const y=ly-1+k*3,w=16+k*7,x0=cx-C*.2+mod(t*(1+k*.4)+k*23,C*.4);for(let i=0;i<w;i++)q.um(x0+i,y,i<2||i>w-3?'-':'=','m','')}
 for(let x=F(cx-ab-1);x<cx+ab+1;x++){const h=pe-1.6-1.5*S(x*.09+1)-.4*S(x*.31);for(let y=F(h);y<pe;y++)q.um(x,y,y===F(h)?'¯-_'[F((h-F(h))*2.99)]:y-h>1.6?' ':':','m','')}
 for(let i=0;i<5;i++){const x=cx-ab*.92+i*ab*.19,h=4+[2,4,1,3,0][i],s=S(t*.7+i*.5)*.8+1.5;for(let j=0;j<h;j++){const X=x+s*(j/h)**2*2.2;q.um(X,pe-1-j,j>h-4?'/':'|',j>h-4?'k':'m');if(j>h-4)q.um(X+1,pe-1-j,j===h-1?'~':'"','k')}}
 // painel de papel; n decide o que aparece nele
 const painel=(x,n)=>{x=R(x);if(x>C||x+P<0)return;q.limpa(x,topo,P,pe-topo);const cw=(P-2)/4;
  for(let y=topo+1;y<pe;y++)for(let i=0;i<P;i++){const X=x+i,d=Math.hypot((X-lx)/2,y-ly),md=Math.hypot(X-q.mx,(y-q.my)*2)<9,co=y>pe-4,a=i<2||i>P-3,v=!a&&R((i-1)%cw)%cw===0,hh=(y-topo)%3===0;
   if(a)q.um(X,y,'|','k');else if(co)q.um(X,y,y===pe-3?'=':hz(i*.3+n)>.3?'-':':','m');else if(v||hh)q.um(X,y,v&&hh?'+':v?'|':'-',d<L*.95||md?'m':'f');else{const l=1.15-d/(L*1.5)+(md?.4:0);if(l>hz(i*13+y*7+n*3)*.9)q.um(X,y,l>.5?':':'.','f')}}
  const w=P-6,X=x+3,Y=topo+4;
  if(n===0){q.caixa(X,Y,w,8,'k','+-|');q.p(X+1,Y,rep('=',w-2),'k');q.p(X+2,Y+1,'erro');q.p(X+w-3,Y+1,'x');q.p(X+1,Y+2,rep('-',w-2),'m');q.p(X+2,Y+4,'(!)','a');q.p(X+6,Y+4,'0x80070057');q.p(X+w-9,Y+6,'[ ok ]','m')}
  if(n===1){const u=(t*.05+.45)%1,b=w-6;q.caixa(X,Y+1,w,7,'k','+-|');q.p(X+1,Y+1,rep('=',w-2),'k');q.p(X+2,Y+2,'atualizando','m');q.p(X+2,Y+4,'['+rep('#',R(b*u))+rep('.',b-R(b*u))+']');q.p(X+2,Y+6,R(u*100)+'%');q.p(X+w-5,Y+6,rep('.',1+F(t*1.5)%3),'m')}};
 for(let i=0;cx-ab-P*(i+1)>-P;i++)painel(cx-ab-P*(i+1),gg?[2,0,3,4][i]??5:i?5:0);
 for(let i=0;cx+ab+P*i<C;i++)painel(cx+ab+P*i,gg?[2,1,3][i]??5:i?5:1);
 q.p(0,topo-1,rep('=',C),'m');q.p(0,topo,rep('#',C),'k');q.p(0,pe,rep('#',C),'k');
 for(let x=0;x<C;x++){if(x%2)q.um(x,L-2,'=','m');const l=1-Math.abs(x-lx)/(ab+6);if(l>hz(x+3)*.8)q.um(x,L-1,'-','f')}};

ASCII.CENAS.lin=(q,t)=>{const{C,L}=q,gr=C>110,w=Math.min(gr?60:48,C-14),h=gr?13:12,tx=R(C*(gr?.52:.5)-w/2),ty=R((L-h)/2)-1,M=ASCII.MADEIRA;
 // fundo: varas finas; meio: 木 e 林; frente: colmos grossos de 竹 com nós e folhas caídas
 for(let i=0;i<C/8;i++){const x=i*8+R(hz(i)*6),s=S(t*.35+i)*.4;for(let y=0;y<L-3;y++)if((y+i*3)%7)q.um(x+s*(1-y/L),y,'|','f')}
 const vara=(x,i,cor,ch,no)=>{const n=ch.length;for(let y=0;y<L-2;y++){const X=R(x+S(t*.4+i*1.7)*1.5*(1-y/L)**2);if(n>1)q.limpa(X-1,y,n*2+2,1);if((y+i*2)%no===0)q.p(X-1,y,rep('=',n*2+2),cor);else q.p(X,y,ch,cor)}};
 // ramo de folhas pendentes que sai de um nó
 const ramo=(x,y,l,i)=>{for(let k=1;k<13;k++)q.um(x+l*k,y+(k>7),'-','v');for(let k=0;k<4;k++){const a=x+l*(2+k*3),b=y+(k>1),c=2+(k+i)%2,s=S(t*.7+i+k*.5)*.5;for(let j=1;j<=c;j++)q.um(a+l*(j+s*j*.6),b+j,l>0?'\\':'/','v')}};
 const n=gr?R(C/24):3;for(let i=0;i<n;i++)vara((i+.5)*C/n+hz(i+70)*9-4,i+3,'m',hz(i)>.5?'木':'林',7);
 const fr=C>150?[.035,.13,.245,.78,.9,.97]:gr?[.03,.15,.86,.965]:[.02,.92];fr.forEach((u,i)=>{const x=R(u*C);vara(x,i,'v','竹竹',6);for(let k=0;k<2;k++){const l=(i+k)%2?1:-1;ramo(l>0?x+4:x-1,mod(-i*2,6)+k*6+(i%2)*6,l,i*3+k)}});
 // mata rasteira, da mais densa à mais rala, até sumir
 for(let y=L-3;y<L;y++)for(let x=0;x<C-1;x+=2){const v=hz(x*1.7+y*53)-(y-L+3)*.27;if(v>.3)q.um(x,y,M[Math.min(7,2+F(v*6.5))],y===L-3?'m':'f')}
 // chuva fina, que abre em volta do cursor
 for(let i=0;i<C*.55;i++){const v=13+hz(i)*9,y=mod(hz(i+200)*L*3+t*v,L+5),x=mod(hz(i+400)*C-y*.3,C);if(Math.hypot(x-q.mx,(y-q.my)*2)>8){q.um(x,y,'/',i%3?'f':'z')}if(y>L-1&&i%5===0)q.p(x-2,L-2,'(_)','z')}
 // terminal
 q.limpa(tx-2,ty-1,w+4,h+2);q.caixa(tx,ty,w,h,'k','+-|');q.p(tx+1,ty,rep('=',w-2),'k');q.p(tx+2,ty+1,'端末','k');q.p(tx+w-7,ty+1,'_ + x','m');q.p(tx+1,ty+2,rep('-',w-2),'m');
 const T=(t+.6)%19,X=tx+3,Y=ty+4,dig=(y,s,t0)=>{if(T<t0)return;const k=F((T-t0)*13);q.p(X,y,s.slice(0,k),'k');q.um(X,y,'$','v');if(k<s.length)q.um(X+k,y,'_','a','a');return k>=s.length},bw=w-16,u=sv((T-1.8)/2.4);
 dig(Y,'$ sudo pacman -Syu',0);if(T>1.8)q.p(X,Y+1,'['+rep('#',R(bw*u))+rep('.',bw-R(bw*u))+'] '+R(u*100)+'%',u<1?'k':'m');if(T>1.8&&u<1)q.um(X+Math.max(1,R(bw*u)),Y+1,'#','a');if(T>4.4)q.p(X,Y+2,'pronto.','m');
 dig(Y+4,'$ sudo apt update',8.4);if(T>10.4)q.p(X,Y+5,'Lendo listas de pacotes...'+(T>12?' Pronto':''),'m');
 const fim=T>4.4&&T<8.4?[X,Y+4]:T>10.4?[X,Y+6]:0;if(fim&&fim[1]<ty+h-1){q.p(...fim,'$','v');if(F(t*1.6)%2===0)q.um(fim[0]+2,fim[1],'_','a','a')}};

ASCII.CENAS.rede=(q,t)=>{const{C,L}=q,gr=C>110,hor=R(L*.54),fx=[R(C*(gr?.1:.13)),R(C*(gr?.9:.87))],lam=R(L*.17);
 for(let i=0;i<C/5;i++)q.um(hz(i+3)*C,hz(i+33)*hor*.9,S(t*.7+i*3)>.5?'+':'·','f');
 // luz dos faróis: o facho gira, então alonga, encolhe e troca de lado
 fx.forEach((x,i)=>{const g=Math.cos(t*.55+i*2.4),n=Math.abs(g)*C*.42,s=Math.sign(g);for(let k=4;k<n;k++){const a=k*.075+.3;for(let j=-F(a);j<=a;j++)if(hz(k*3+j*71+i)>.25+k/n*.55)q.um(x+k*s,lam+j,k<n*.35?'=':k<n*.7?'-':'.','o')}});
 // rede de pesca estendida entre as torres; um pulso corre de nó em nó
 const a=fx[0]+5,b=fx[1]-5,pas=8,N=F((b-a)/pas),cai=u=>lam+2+Math.max(1,hor-lam-8)*(1-(2*u-1)**2),no=(i,j)=>{const u=(i+(j%2)/2)/N;return[a+(b-a)*u,cai(u)*(1-j*.0)+j*(1.2+.6*S(u*PI))+S(t*.7+i*.5)*.3]};
 const pu=mod(t*2.2,N+4);for(let j=0;j<3;j++)for(let i=0;i<=N;i++){if(j===1&&i===N)continue;const[x,y]=no(i,j);for(const[a,b]of j===1?[[i,0],[i+1,0],[i,2],[i+1,2]]:[]){const[x2,y2]=no(a,b);q.linha(R(x),R(y),R(x2),R(y2),'','f')}}
 for(let j=0;j<3;j++)for(let i=0;i<=N-(j===1);i++){const[x,y]=no(i,j),d=pu-i;q.um(R(x),R(y),j===1&&d>=0&&d<1?'@':'o',j===1&&d>=0&&d<1?'a':'m')}
 // mar em escamas: cada linha é uma fileira de leques, maiores perto de quem olha
 q.limpa(0,hor,C,L-hor);const fil=[];for(let y=hor+5,r=2.9;y<L+8;r*=1.25,y+=r*.56)fil.push([y,r]);
 for(let y=hor;y<hor+4;y++)for(let x=0;x<C;x++){const v=S(x*(.34-(y-hor)*.05)+y*2.3-t*.5)+S(x*.07+y*3+t*.2)*.8;if(v>.35)q.um(x,y,v>1.1?'~':'-',y>hor?'z':'f')}
 for(let y=hor;y<L;y++)for(let x=0;x<C;x++)for(let k=fil.length-1;k>=0;k--){const[fy,r]=fil[k],W=r*4,o=(k%2)*W/2+S(t*.25+k)*2,cx=R((x-o)/W)*W+o,mo=Math.hypot(cx-q.mx,(fy-q.my)*2)<14?S(t*4)*.5:0,cy=fy+S(t*.7+cx*.05+k*1.1)*.45+mo,dx=(x-cx)/2,topo=cy-Math.sqrt(Math.max(0,r*r-dx*dx));
  if(y<F(topo)||y>cy+.5)continue;const some=(y-hor)/(L-hor)>.7&&hz(x+y*99)<((y-hor)/(L-hor)-.7)*2.2;
  for(const[m,c]of[[1,'z'],[.58,'f']]){const e=r*m,a=Math.abs(dx);if(e<.6||a>e)continue;const z=cy-Math.sqrt(e*e-a*a),d=dx/Math.sqrt(Math.max(.1,e*e-a*a))/2;
   if(!some&&(F(z)===y||(y>z&&a>e-.55)))q.um(x,y,F(z)===y&&Math.abs(d)<.8?borda(z,d*.9):dx<0?'(':')',c)}break}
 // torres sobre pedra
 fx.forEach((x,i)=>{for(let y=lam+2;y<hor+1;y++){const w=3+F((y-lam)*.16);q.limpa(x-w,y,w*2+1,1);q.um(x-w,y,'/');q.um(x+w,y,'\\');for(let k=1-w;k<w;k++)q.um(x+k,y,F((y-lam-2)/2)%2?'#':k>0?':':' ',F((y-lam-2)/2)%2?'k':'f')}
  q.limpa(x-3,lam-2,7,4);q.pc(x+.5,lam-2,'_/^\\_');q.pc(x+.5,lam-1,"'=====");q.um(x+3,lam-1,"'");q.p(x-2,lam,'[@@@]','o');q.um(x-2,lam,'[');q.um(x+2,lam,']');q.p(x-4,lam+1,'#=======#');
  for(let j=0;j<3;j++){const w=8+j*3;for(let k=-w;k<=w;k++)if(hz(k*3+j*17+i)>.08)q.um(x+k,hor+1+j,Math.abs(k)>w-2?'.':'#%*=+'[F(hz(k+j*9)*5)],j<2?'m':'f','')}});
 // barcos com pacotes
 const barco=(u,y,g)=>{const x=R(mod((C+40)*u+t*.8,C+40)-20),Y=R(y+S(t*.9+u*9)*.6);q.limpa(x-7,Y-1,15,2);q.d(x-9,Y-(g?6:4),g?String.raw`
         |\
     .--=|=#-.
     |###|###|
     |###|###|
      '--|--'
  [#][#] |  [#]
\=#############=/
 '-###########-'`:String.raw`
      .|--.
      ||##|
   [#]|'--'
 \=########=/
  '-######-'`,'k',{'#':'k','|':'k'});};
 if(gr){barco(.3,hor+3,0);barco(.7,hor+4,0);barco(.49,L-6,1)}else{barco(1,hor+3,0);barco(.5,L-6,1)}};

ASCII.CENAS.imp=(q,t)=>{const{C,L}=q,gr=C>110,w=gr?34:26,px=gr?R(C*.13):1,dir=px+w,y0=R(L*.34),y1=L-4,alt=y1-y0,V=2.6,on=x=>S(x*.055-t*.7)*.9*sv((x-dir)/40)+S(x*.021-t*.4)*.6*sv((x-dir)/60);
 // rolo de papel: em branco à esquerda da prensa, impresso à direita
 const H=alt-1,sol=gr?170:62,ag=H*.8,b1=(u)=>ag-H*.72*pico(u,46,3)[0],b2=u=>ag-.4-H*.34*pico(u,27,8)[0];
 for(let x=0;x<C;x++){const o=x>dir?on(x):0,a=y0+o,b=y1+o,u=x-F(t*V)+400,ya=F(a);for(let y=ya;y<=F(b);y++)q.um(x,y,' ');q.um(x,a,'¯-_'[F((a-ya)*2.99)],'k');q.um(x,b,'¯-_'[F((b-F(b))*2.99)],'k');if(x<dir)continue;
  const[,d1,t1]=pico(u,46,3),[,d2,t2]=pico(u,27,8),h1=b1(u),h2=b2(u),sd=mod(u-(gr?468:427)+sol/2,sol)-sol/2;
  for(let j=1;j<H+1;j++){let c=' ',k='f';if(Math.hypot(sd/2,j-H*.34)<(gr?2.9:2.5)){c='#';k='a'}
   if(F(h1)===j){c=borda(h1,(b1(u+1)-b1(u-1))/2);k='m'}else if(j>h1){const v=encosta(d1,j-ag+H*.72*t1,(j-h1)/(H*.55),.85);c=v>.1?' .:-=+*#%@'[R(v*9)]:' ';k='m'}
   if(F(h2)===j){c=borda(h2,(b2(u+1)-b2(u-1))/2);k='k'}else if(j>h2&&j<ag){c=d2>0?'#':'%';k='k'}
   if(j>=ag){const v=S(u*.3+j*2.1);c=v>.3?'~':v<-.75?'-':' ';k='z'}
   if(x-dir<5&&hz(u*3+j)>(x-dir+1)/6)c='|',k='m';
   if(c!==' ')q.um(x,ya+j,c,k)}
 }
 // barquinhos e pássaros também impressos na folha
 const nu=x=>x+F(t*V)-400;for(let i=-2;i<C/50+3;i++){const u0=(F((400-t*V)/50)+i)*50+hz(i*0+F((400-t*V)/50)+i)*20,x=nu(u0),y=y0+on(x);if(x<dir+6)continue;q.d(R(x),R(y+ag-1),' |)\n\\==/','k');q.p(R(x)+22,R(y+H*.2),'~v~','k');q.p(R(x)+27,R(y+H*.2)+1,'~v~','m')}
 // folhas soltas ao vento, que tombam de um lado para o outro
 const nf=C>150?4:gr?2:1,W=14;for(let i=0;i<nf;i++){const m=C-dir+24,x=dir+mod((i+.35)*m/nf+t*3,m)-4,y=.4+hz(i+12)*1.4+S(t*.8+i*2)*.7+(Math.abs(x-q.mx)<12?-1:0),s=S(t*.9+i*2)*1.6,ld=s>.5?'/':s<-.5?'\\':'|',X=j=>R(x-s*(j-2));
  q.p(X(0),R(y),rep('_',W),'m');["  _.  .-._  "," / '\\/   '. ","__~~__~~~___"].forEach((l,j)=>{q.limpa(X(j+1),R(y)+j+1,W,1);q.um(X(j+1),R(y)+j+1,ld,'m');q.p(X(j+1)+1,R(y)+j+1,l,j===2?'m':'f');q.um(X(j+1)+W-1,R(y)+j+1,ld,'m')})}
 // prensa: dois esteios, rosca e a chapa que desce
 const c=px+(w>>1),de=(S(t*1.3)*.5+.5)*1.6,pt=1,ch=R(y0-2.5+de);
 q.limpa(px,pt+2,w,L-pt-3);
 for(let y=pt+3;y<L-1;y++){q.p(px+1,y,'|##|');q.p(px+w-5,y,'|##|')}
 q.p(px,pt+3,rep('#',w));q.p(px,pt+4,'='+rep('%',w-2)+'=');
 const gi=F(t*2)%3;for(let y=pt;y<ch;y++)if(y<pt+3||y>pt+4)q.pc(c,y,['/==/','=/==','==/='][(y+gi)%3],'m');q.pc(c,pt,'o'+rep('=',w-10)+'o');q.pc(c,pt+1,'(##)');
 q.p(px+6,ch,rep('#',w-12));q.p(px+6,ch+1,'['+rep('=',w-14)+']');
 // bloco de madeira entalhado: a mesma serra, espelhada
 for(let y=ch+2;y<y1-1;y++)for(let i=6;i<w-6;i++){const h=y1-2-(y1-y0)*.62*pico(160-i,26,3)[0];q.um(px+i,y,y<h-1?(i%3?' ':"'"):y<h?'.':'%#='[(i+y)%3],y<h?'f':'m')}
 q.p(px,y1-1,rep('=',w));q.p(px,y1,rep('#',w));q.pc(c,y1-3,' 印刷 ','p','k');
 q.p(px-1,L-2,'/######\\');q.p(px+w-7,L-2,'/######\\');
 for(let x=0;x<C;x++)if(hz(x+5)>(x<px-4||x>dir+6?.75:.2))q.um(x,L-1,'-','f')};
}
