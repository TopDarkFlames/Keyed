// 21 desenhos de peças e ações físicas, 56x18. Ciclo P: antes, ação, encaixe; o quadro t=2.5 mostra o resultado.
{
const S=String.raw;
// fração 0..1 suavizada da ação que vai de a até b segundos dentro do ciclo P
const vai=(t,a,b,P=4)=>{const v=Math.max(0,Math.min(1,(t%P-a)/(b-a)));return v*v*(3-2*v)};
const R=Math.round;
const enche=(q,x,y,w,h,ch,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)q.um(x+i,y+j,ch,c)};
// peça maciça: borda escura da mesma espessura nos quatro lados, miolo em outro tom
const bloco=(q,x,y,w,h,ch=' ',c='m',bc='k',b='#')=>{enche(q,x,y,w,h,b,bc);enche(q,x+2,y+1,w-4,h-2,ch,c)};
// texto com a área de trás apagada
const nota=(q,x,y,s,c='k')=>{q.limpa(x-1,y,ASCII.larg(ASCII.tr(s))+2,1);q.p(x,y,s,c)};
const notac=(q,cx,y,s,c)=>nota(q,R(cx-ASCII.larg(ASCII.tr(s))/2),y,s,c);
const VIRA={'/':'\\','\\':'/','(':')',')':'(','<':'>','>':'<','[':']',']':'['};
const espelho=s=>{const l=s.replace(/^\n/,'').split('\n'),w=Math.max(...l.map(a=>a.length));return l.map(a=>[...a.padEnd(w)].reverse().map(c=>VIRA[c]||c).join('')).join('\n')};
const SETA={
b:S`
  ||
  ||
\\||//
 \\//
  \/`,
c:S`
  /\
 //\\
//||\\
  ||
  ||`,
d:S`
      \\
=======>>
      //`,
e:S`
  //
<<=======
  \\`};
const seta=(q,x,y,l,t,c='a')=>{const n=(t*2.5|0)%2;q.d(x+(l==='d'?n:l==='e'?-n:0),y+(l==='b'?n:l==='c'?-n:0),SETA[l],c)};
// mão que aponta para a direita; a ponta do dedo fica em x+28, y+1
const MAO=`
%%%%::::####################
%%%%:::::::::::::::::::...###
%%%%:::::::::::#############
%%%%::::::::::::::::###
%%%%:::::::::::########
%%%%::::::::::::::::###
%%%%:::::::::::########
%%%%::::::::::::###
%%%%###############`,MAOE=espelho(MAO);
const mao=(q,x,y)=>q.d(x,y,MAO,'k',{':':'f','.':'k','%':'m'}),maoe=(q,x,y)=>{q.limpa(x-1,y,2,3);q.d(x,y,MAOE,'k',{':':'f','.':'k','%':'m'})};
// polegar visto de cima para baixo; a ponta fica na última linha
const DEDO=`
##::::##
##:..:##
##:..:##
 ######`;
const dedo=(q,x,y)=>{for(let j=0;j<y;j++)q.p(x,j,'##','k'),q.p(x+2,j,'::::','f'),q.p(x+6,j,'##','k');q.d(x,y,DEDO,'k',{':':'f','.':'m'})};
const GLIFO={...['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'],S:'111100111001111',D:'110101101101110'};
const numero=(q,x,y,n,c='a')=>[...String(n)].forEach((d,k)=>{for(let i=0;i<15;i++)if(+GLIFO[d][i])q.p(x+k*8+i%3*2,y+(i/3|0),'##',c)});
const xis=(q,x,y,c='a')=>q.d(x,y,S`
\\  //
 \\//
 //\\
//  \\`,c);
// notebook aberto: tela w x h e base em perspectiva logo abaixo (mais 3 linhas; a base passa 3 colunas de cada lado)
const note=(q,x,y,w,h,ch=' ',c='f')=>{bloco(q,x,y,w,h,ch,c);
 for(let j=0;j<2;j++){const a=x-1-j,n=w+2+j*2;q.um(a,y+h+j,'/','k');q.um(a+n-1,y+h+j,'\\','k');for(let i=1;i<n-1;i++)q.um(a+i,y+h+j,i%3?'=':' ','m')}
 enche(q,x-3,y+h+2,w+6,1,'#','k')};
// placa-mãe de perfil: uma faixa com trilhas
const placa=(q,y,h=18-y)=>{enche(q,0,y,56,1,'=','m');for(let j=1;j<h;j++)for(let i=0;i<56;i++)q.um(i,y+j,(i+j*5)%9<7?'.':':','f')};
// ventoinha: pás por ângulo; g gira
const ventoinha=(q,cx,cy,r,g,c='k')=>q.disco(cx,cy,r,(a,b,d)=>d>.86?[.95,c]:d<.24?[1,c]:Math.sin(Math.atan2(b,a)*5+d*2.6+g)>.05?[.55,'m']:[0,c],c);
// plugue de tomada com os pinos para a direita; a ponta dos pinos fica em x+11
const plugue=(q,x,y,c='k')=>{enche(q,x,y,8,3,'#',c);q.p(x+8,y,'===',c);q.p(x+8,y+2,'===',c)};
const tomada=(q,x,y)=>{bloco(q,x,y,9,5,' ');q.p(x+2,y+1,'o','k');q.p(x+2,y+3,'o','k')};
// lata de ar comprimido, 9 de largura; o bico fica em x+4, y
const lata=(q,x,y,h)=>{q.p(x+2,y,'[###]','k');q.p(x+1,y+1,'/#####\\','k');enche(q,x,y+2,9,h-2,'#','k');enche(q,x+1,y+3,7,h-4,':','m');notac(q,x+4.5,y+(h>>1)+1,'AR','k')};

Object.assign(ASCII.DESENHOS,{
forca(q,t){const e=vai(t,.7,1.3),l=t%4>1.7;
 bloco(q,0,1,42,16,' ');enche(q,2,17,42,1,':','f');
 ventoinha(q,15,9,6,0);
 // chave
 bloco(q,29,3,10,5,' ');q.p(31,4,'  I   ',l?'p':'m',l?'a':'');q.p(31,6,'  O   ',l?'m':'p',l?'':'k');q.p(31,5,'------','m');
 if(l){nota(q,44,3,'LIGADO','a');q.p(44,9,'firme','a')}else{nota(q,44,5,'desligado','m')}
 // entrada do cabo e plugue
 bloco(q,29,10,10,5,' ');q.p(32,11,'|  |','k');q.p(33,13,'||','k');
 const x=R(44-e*12);enche(q,x+8,12,56,1,'#','a');enche(q,x,11,9,3,'#','a');
 if(e<1&&e>0)seta(q,45,14,'e',t)},
segurar(q,t){const n=Math.min(20,Math.floor(t%5*6)),f=vai(t,0,.4,5);
 note(q,3,0,26,10,'#','m');enche(q,21,10,7,2,'@','a');
 plugue(q,0,15);tomada(q,17,13);q.p(0,13,'desconectado','a');
 maoe(q,R(33-f*4),9);
 numero(q,39,1,n<10?'0'+n:n);q.p(54,5,'s','a')},
ram(q,t){const e=vai(t,.7,1.5),y=R(3+e*4),ok=e===1;
 placa(q,15);
 // pente
 enche(q,8,y,40,1,'#','k');enche(q,8,y+1,40,5,':','m');for(const a of[8,46])enche(q,a,y,2,6,'#','k');
 for(const a of[11,17,34,40])enche(q,a,y+2,5,3,'@','k');
 for(let i=10;i<46;i++)if(i!==30&&i!==31)q.um(i,y+6,'|','o');
 enche(q,6,13,44,2,'#','k'); // soquete
 // travas
 if(ok)for(const a of[5,48])enche(q,a,8,3,6,'#','a');
 else{q.d(0,9,'\n##\n ##\n  ##\n   ###\n    ##','a');q.d(50,9,'\n    ##\n   ##\n  ##\n###\n##','a')}
 dedo(q,11,y-4);dedo(q,37,y-4);
 if(ok)notac(q,28,4,'clique!','a');else{q.limpa(24,y,8,6);seta(q,25,y,'b',t)}},
ram_limpar(q,t){const x=R(1+vai(t,.3,3.3)*37);
 enche(q,2,0,52,1,'#','k');enche(q,2,1,52,8,':','m');for(const a of[2,52])enche(q,a,0,2,9,'#','k');
 for(const a of[6,15,24,33,42])enche(q,a+(a>30?1:0),2,7,5,'@','k');
 // contatos: sujos na frente do pano, limpos atrás
 for(let i=4;i<52;i++)if(i<31||i>32)for(let j=0;j<3;j++)i<x+8?q.um(i,9+j,'#','o'):q.um(i,9+j,(i+j)%2?':':'%','m');
 for(let j=0;j<7;j++)for(let i=0;i<17;i++){const o=Math.sin(i*.9)*.5;if(j<6+o)q.um(x+i,9+j,(i+j)%2?'#':'%','a')}
 nota(q,x+4,12,'pano seco','a');
 if(x<28)seta(q,x+19,14,'d',t)},
pasta(q,t){const g=vai(t,.6,1.5),s=vai(t,1.7,2.3),y=-R(s*9);
 bloco(q,6,5,44,13,'.','m');bloco(q,13,7,30,9,' ','m','k','%');
 if(g)q.disco(28,11,.6+g*1.1,(a,b,d)=>d>1?null:[1,'a'],'a');
 enche(q,24,y-3,8,1,'#','k');enche(q,27,y-3,2,5,'#','k');enche(q,23,y+1,10,6,' ','k');for(let j=1;j<7;j++){q.p(23,y+j,'##','k');q.p(31,y+j,'##','k')}
 enche(q,25,y+2+R(g*2),6,5-R(g*2),'@','a');q.p(24,y+7,'\\####/','k');q.p(27,y+8,'||','k');
 if(s===1)notac(q,28,2,'uma gota no centro','a')},
cooler(q,t){
 bloco(q,11,0,34,18,' ');ventoinha(q,28,9,7,.5,'m');
 lata(q,0,6,12);q.p(3,5,'##','k');q.p(3,4,'#######','a');
 for(let i=0;i<5;i++){const k=(t*.9+i/5)%1,x=11+k*22;q.p(x,4+(i%3-1)*R(k*3),k<.6?'>>>':'. *','a')}
 maoe(q,31,8);
 q.p(47,3,'hélice','a');q.p(47,4,'travada','a')},
gpu(q,t){const e=vai(t,.5,1.2),y=R(1+e*3),b=R(-4+vai(t,1.5,2.1)*4);
 placa(q,15);enche(q,2,y-1,2,13,'#','k');
 bloco(q,4,y,46,9,':','f');ventoinha(q,14,y+4,3,t*4);ventoinha(q,38,y+4,3,-t*4);
 for(let i=9;i<46;i++)if(i!==16)q.um(i,y+9,'|','o');
 enche(q,7,13,42,2,'#','k');enche(q,42,y-1,8,1,'#','k');
 if(t%4>1.3){const Y=y-3+b;enche(q,42,Y,8,2,'#','a');for(let j=0;j<Y;j++)q.p(43,j,'||||||','a');q.p(30,1,'energia','a')}
 else{q.limpa(22,y+1,8,7);seta(q,23,y+1,'b',t)}},
sata(q,t){const a=vai(t,.5,1.1),b=vai(t,1.3,1.9);
 bloco(q,0,2,32,15,':','f');q.limpa(3,5,26,7);numero(q,5,6,'SSD','k');
 for(const[y,h,e,s]of[[4,3,a,'dados'],[10,5,b,'energia']]){bloco(q,32,y,4,h,' ');const x=R(44-e*9);enche(q,x,y,7,h,'#','a');for(let j=0;j<(h>3?3:1);j++)enche(q,x+7,y+1+j,56,1,'=','a');nota(q,44,y-1,s,'k')}},
m2(q,t){const e=vai(t,.3,.9),d=vai(t,1.1,1.6),p=vai(t,1.8,2.3),an=(1-d)*.2;
 placa(q,15);bloco(q,1,10,10,5,' ');
 enche(q,46,13,4,2,'#','k');
 const x0=8+(1-e)*7,y0=12-(1-e)*1.5;
 for(let i=0;i<40;i++){const y=y0-i*an,x=x0+i;q.um(x,y,'#','k');q.um(x,y+1,i<5?'|':'=',i<5?'o':'m');if(i>8&&i%15>1&&i%15<12&&i<38)q.um(x,y-1,'@','k')}
 enche(q,3,11,6,2,'@','k');
 if(t%4>1.6){const y=R(-4+p*4);enche(q,45,y,6,6,'#','a');q.p(47,y+6,'||','k');q.p(47,y+7,'||','k');q.p(47,y+8,'||','k');q.p(46,y+9,'####','a');q.p(46,y+10,' ## ','a')}
 const k=t%4<1?0:t%4<1.7?1:2;['1 inclinado','2 deita','3 parafusa'].forEach((s,i)=>nota(q,2,1+i*2,s,i===k?'a':'m'))},
cmos(q,t){const e=vai(t,.8,1.6),y=R(11-e*5);
 for(let j=0;j<18;j++)for(let i=0;i<56;i++)if((i+j*5)%9===0)q.um(i,j,'.','f');
 q.disco(16,12,5.5,(a,b,d)=>[.5,d>.8?'k':'f']);
 q.disco(16,y,5,(a,b,d)=>d>.8?[1,'k']:[0,'m']);
 q.p(15,y-3,'##','k');q.p(13,y-2,'######','k');q.p(15,y-1,'##','k');q.pc(16,y+1,'CR2032','k');q.pc(16,y+2,'3 V','m');
 enche(q,R(27+Math.min(1,e*3)*2),11,6,3,'#','a');
 if(e<1)seta(q,30,3,'c',t);else nota(q,29,5,'solta','a');
 bloco(q,39,9,15,5,' ');for(const a of[42,45,48])q.p(a+(a>45?1:0),11,'##','o');nota(q,44,15,'CLRTC','k')},
painel(q,t){const e=vai(t,.7,1.4),y=R(2+e*3);
 bloco(q,0,0,15,6,' ');q.disco(7,2.5,1.5,'@','a');q.p(1,6,'botão do PC','k');
 enche(q,15,1,23,1,'=','a');enche(q,15,2,20,1,'=','a');for(let j=1;j<y;j++)q.p(36,j,'||','a');for(let j=2;j<y;j++)q.p(33,j,'||','a');
 bloco(q,8,8,46,10,' ');
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)if(!(i===4&&!j))enche(q,13+i*8,10+j*4,4,1,'#','o');
 q.p(13,11,'POWER LED','m');q.p(33,12,'PWR','a');q.p(14,15,'HDD LED','m');q.p(32,15,'RESET','m');
 enche(q,27,y,15,6,'#','a');nota(q,31,y+2,'PWR SW','a')},
video(q,t){const e=vai(t,1,1.8),y=R(4+e*8),ok=e===1,C='#';
 bloco(q,0,0,34,18,' ');
 q.p(4,1,'placa-mãe','k');bloco(q,21,3,10,3,' ');xis(q,12,3);
 enche(q,2,8,30,1,'=','m');
 q.p(4,9,'placa de vídeo','k');for(const a of[7,21])bloco(q,a,11,10,3,' ');
 bloco(q,39,0,17,9,ok?' ':'#',ok?'k':'m');enche(q,46,9,4,2,'#','k');
 if(ok)q.disco(47,4,2,'@','a');
 enche(q,24,y,12,1,C,'a');for(let j=Math.min(y,14);j<=14;j++)q.p(35,j,'##','a');enche(q,35,14,14,1,C,'a');for(let j=11;j<14;j++)q.p(47,j,'##','a');
 if(ok)q.p(23,15,'certo','a')},
atx24(q,t){const e=vai(t,.7,1.5),y=R(2+e*4);
 placa(q,15);enche(q,8,11,40,4,'#','k');q.p(20,17,' placa-mãe ','k');for(let i=0;i<12;i++)q.p(10+i*3,10,'||','o');
 for(let i=0;i<12;i++)for(let j=0;j<y;j++)q.p(10+i*3,j,'||','akomkakokmak'[i]);
 bloco(q,6,y,44,6,' ');for(let i=0;i<12;i++)for(let j=0;j<2;j++)q.p(10+i*3,y+1+j*2,'[]','m');
 enche(q,24,y+2,8,6,'#','a'); // trava
 if(e<1){seta(q,0,9,'b',t);seta(q,50,9,'b',t)}else q.p(49,12,'clique!','a')},
estatica(q,t){const p=vai(t,.4,1),x=R(-8+p*8);
 bloco(q,29,0,27,18,' ');bloco(q,38,2,14,7,'.','f');ventoinha(q,44.5,5,1.5,0);q.p(40,13,'gabinete','k');q.p(40,14,'de metal','k');
 mao(q,x,8);
 // descarga no ponto de contato
 if(p===1){enche(q,29,7,2,5,'#','a');const n=t*3&1;for(const[a,b,c]of[[26,6,'\\\\'],[25-n,5-n,'\\\\'],[32,6,'//'],[33+n,5-n,'//'],[32,12,'\\\\'],[33+n,13+n,'\\\\'],[26,12,'//'],[25-n,13+n,'//'],[32+n,9,'==']])q.p(a,b,c,'a')}},
vent(q,t){const g=R(4+Math.abs(Math.cos(t*3))*4);
 bloco(q,8,0,34,9,'#','m');bloco(q,4,9,42,5,' ');
 enche(q,18-g,11,g*2+1,1,'=','k');enche(q,17,10,3,3,'#','k');
 for(let i=0;i<4;i++){const k=(t*.6+i/4)%1;q.p(R(27+k*15),11,'>>','a')}
 q.limpa(44,11,2,1);for(const x of[12,22,32])for(let j=0;j<4;j++)q.p(x,14+j+(t*2.5&1?0:1),['  /\\',' //\\\\','  ||','  ||'][j],'z');
 seta(q,46,10,'d',t);q.p(47,7,'quente','a');q.p(40,16,'ar frio','z')},
externo(q,t){const e=vai(t,.6,1.3),ok=e===1,y=R(15-e*3);
 note(q,3,3,20,8,'#','m');
 bloco(q,29,0,27,12,ok?' ':'#',ok?'k':'m');enche(q,37,12,5,2,'#','k');enche(q,33,14,13,1,'#','k');
 if(ok){q.disco(42,5,3,'@','a');enche(q,31,9,23,1,'~','m')}
 enche(q,25,13,4,1,'#','a');enche(q,28,13,2,5,'#','a');enche(q,28,17,23,1,'#','a');
 for(let j=y;j<17;j++)q.p(49,j,'##','a');enche(q,47,y,6,2,'#','a');nota(q,35,16,'HDMI','a')},
teclado(q,t){const k=(1-Math.cos(t*Math.PI/2.5))/2,x=R(10+k*16);
 bloco(q,0,8,41,10,' ');
 for(let j=0;j<4;j++)for(let i=0;i<7;i++){if(j===3&&i>1&&i<5)continue;enche(q,3+i*5+j%2,9+j*2+(j>3),4,1,'#','k')}
 enche(q,14,15,15,1,'#','k');
 lata(q,46,4,14);q.p(49,3,'##','k');
 enche(q,x+4,2,49-x-4+2,1,'#','a');q.linha(x+3,3,x,6,'#','a');
 for(let i=0;i<6;i++){const v=(t*.8+i/6)%1;q.p(x-2-v*9,7-Math.sin(v*2.6)*(2+i%3*1.5),i%2?'*':'o',v<.8?'a':'m')}},
pendrive(q,t){const e=vai(t,.7,1.4),x=R(36-e*6);
 enche(q,x,13,6,3,'=','k');enche(q,x+6,12,14,5,'#','a');nota(q,x+11,14,'BOOT','a');
 note(q,3,1,26,12,' ');
 if(e===1){q.pc(16,5,'iniciando','k');const n=Math.min(16,R((t%4-1.4)*12));q.p(8,7,'['+'#'.repeat(n).padEnd(16,'.')+']','k')}else q.pc(16,6,'sem sistema','m');
 if(e<1)seta(q,40,7,'e',t)},
inchada(q,t){const g=2+vai(t,.5,2)*3;
 for(let i=0;i<36;i++){const h=g*Math.sqrt(1-((i-17.5)/18.5)**2),a=R(10-h),b=R(10+h);for(let y=a;y<=b;y++)q.um(i,y,y===a||y===b||i<2||i>33?'#':':',y===a||y===b||i<2||i>33?'k':'f')}
 notac(q,18,10,'BATERIA','k');
 if(g>3)for(const x of[9,17,25])q.p(x,R(8-g*(x===17?1:.9))-(t*2.5&1),'/\\','a');
 // aviso
 for(let j=0;j<8;j++)enche(q,47-j,j,2+j*2,1,'#','a');q.limpa(46,3,4,3);enche(q,47,2,2,3,'|','a');q.p(47,5,'()','a');
 plugue(q,40,11,'m');xis(q,43,10);q.p(41,15,'não carregue','a');q.p(41,16,'não fure','a')},
roteador(q,t){const p=t%5,e=vai(t,3.6,4.1,5),n=Math.min(30,Math.floor(p*13)),on=e===1,x=R(31+e*4);
 for(const a of[3,13,23])enche(q,a,1,2,10,'#','k');
 bloco(q,0,10,28,7,':','f');for(let i=0;i<4;i++){q.limpa(4+i*6,13,3,1);q.p(4+i*6,13,on?'@@':'()',on?'v':'m')}
 enche(q,28,14,x-28,1,'#','a');plugue(q,x,13,'a');tomada(q,47,12);
 if(!on){numero(q,35,2,n<10?'0'+n:n);q.p(50,6,'s','a')}else q.p(37,4,'religue','v')},
rj45(q,t){const e=vai(t,.5,1.3),ok=e===1,x=R(23-e*18);
 enche(q,0,2,4,15,'#','k');enche(q,0,2,20,2,'#','k');enche(q,0,15,20,2,'#','k');
 enche(q,x+26,8,56,5,'=','m');
 bloco(q,x,6,26,9,' ');for(let j=0;j<7;j++){enche(q,x+2,7+j,4,1,'#','o');enche(q,x+7,7+j,17,1,'-',j%2?'m':'k')}
 // trava de plástico
 if(ok)enche(q,x+4,5,16,1,'#','a');else{enche(q,x+4,5,6,1,'#','a');enche(q,x+10,4,6,1,'#','a');enche(q,x+16,3,6,1,'#','a')}
 if(ok){q.p(23,2,'clique!','a');q.p(1,0,'@@',(t*4|0)%2?'v':'f');q.p(4,0,'luz','v')}else seta(q,42,2,'e',t)},
});
}
