// 18 desenhos de tela, impressora e rede, 56x18. Ciclo de 5 s; em t=2.5 (quadro parado) a ação já está clara.
{
const R=String.raw,cic=(t,f=0)=>(t+f)%5,vai=(c,a,b)=>{const v=Math.max(0,Math.min(1,(c-a)/(b-a)));return v*v*(3-2*v)};
const sombra=(q,x,y,w,h)=>{for(let j=1;j<=h;j++)for(let i=2;i<w+2;i++)if(j===h||i>=w)q.um(x+i,y+j,':','f')};
const faixa=(q,x,y,w,h=1,b='a')=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)q.um(x+i,y+j,' ','p',b)};
// janela: moldura em tinta, barra de título de "=" e sombra pontilhada
const janela=(q,titulo,x=0,y=0,w=54,h=17,bot='[_][x]')=>{titulo=ASCII.tr(titulo);sombra(q,x,y,w,h);q.caixa(x,y,w,h);for(let i=1;i<w-1;i++)q.um(x+i,y,'=','k');q.p(x+2,y,'¬'.repeat(ASCII.larg(titulo)+2));q.p(x+3,y,titulo);if(bot)q.p(x+w-bot.length-2,y,bot)};
const botao=(q,x,y,s,on,ap)=>{const w=ASCII.larg(ASCII.tr(s))+4;if(on){faixa(q,x,y,w,3);q.p(x+2,y+1,s,'p');if(ap)for(let i=0;i<w;i++)q.um(x+i,y+2,'_','p')}else{q.caixa(x,y,w,3,'m');q.p(x+2,y+1,s,'m')}};
// cursor do mouse: a ponta é (x,y). clique de 0 a 1 solta faíscas
const cursor=(q,x,y,clique=0)=>{x=Math.round(x);y=Math.round(y);['|\\','|#\\','|##\\',"'^\\\\"].forEach((l,j)=>[...l].forEach((ch,i)=>q.um(x+i,y+j,ch,'k','p')));if(clique>0&&clique<1)for(const[i,j,ch]of[[-3,-1,'\\'],[0,-1,'|'],[3,-1,'/'],[-4,0,'-'],[-3,0,'-']]){const n=(y+j)*q.C+x+i;if(q.c[n]===' ')q.um(x+i,y+j,ch,q.b[n]==='a'?'p':'a')}};
// terminal: [início, linha, texto, cor, aviso]. Com aviso (prompt) o texto é digitado
const terminal=(q,x,c,ls)=>{for(const[i,y,s,k,a]of ls){if(c<i)continue;if(!a){q.p(x,y,s,k);continue}q.p(x,y,a,'m');const n=Math.floor((c-i)*42),z=x+a.length+1;q.p(z,y,s.slice(0,n),k);if(n<=s.length+6)q.um(z+Math.min(n,s.length),y,' ','p','a')}};
const tecla=(q,x,y,s,desce,w=9)=>{sombra(q,x,y,w,4);q.limpa(x,y,w,1);faixa(q,x,y+desce,w,3);q.p(x+(w>>1),y+1+desce,s,'p');if(!desce)for(let i=0;i<w;i++)q.um(x+i,y+3,'#','a')};
const xis=(q,x,y)=>{q.limpa(x-1,y-1,9,5);q.d(x,y,R`
\\ //
 >X<
// \\`,'a')};

Object.assign(ASCII.DESENHOS,{
bios(q,t){const c=cic(t),s=c>1.5;janela(q,'BIOS / UEFI',0,0,54,17,'');
 q.p(3,2,'Principal   Avançado','m');faixa(q,26,2,6,1,'k');q.p(27,2,'Boot','p');q.p(35,2,'Sair','m');for(let i=2;i<52;i++)q.um(i,3,'-','f');
 q.p(3,4,'Ordem de inicialização','k');
 const k=vai(c,1,1.6),y1=Math.round(10-4*k),y2=Math.round(6+4*k);
 q.caixa(3,y2,34,3,'m');q.p(8,y2+1,'Pendrive USB','m');faixa(q,3,y1,34,3);q.p(8,y1+1,'SSD com o sistema','p');
 q.p(5,7,'1',s?'p':'m');q.p(5,11,'2',s?'m':'p');
 if(s){q.p(39,7,'<-- primeiro','a')}else q.d(41,7,'^\n|\n|\n|','a');
 for(let i=2;i<52;i++)q.um(i,14,'-','f');q.p(3,15,'+ / -  muda a ordem','m');const on=c>2.1&&c<4.6;if(on)faixa(q,27,15,5,1,'k');q.p(28,15,'F10',on?'p':'k');q.p(33,15,'salvar e sair','k')},

recuperacao(q,t){const c=cic(t),k=vai(c,.3,1.5),on=c>1.3;janela(q,'Opções avançadas',0,0,54,17,'');
 const I=['{+}','<<<','>_','-KB','[*]','UEFI'];
 [['Reparo de','Inicialização'],['Restauração','do Sistema'],['Prompt de','Comando'],['Desinstalar','Atualizações'],['Configurações','de Inicialização'],['Configurações','de Firmware']].forEach((l,i)=>{l=ASCII.tr(l.join('|')).split('|');const x=2+i%2*26,y=2+(i>>1)*5,h=!i&&on;
  q.caixa(x,y,24,4,i?'m':'a');if(h)faixa(q,x,y,24,4);q.p(x+2,y+1,I[i],h?'p':'m');l.forEach((s,j)=>q.p(x+7,y+1+j,s,h?'p':i?'m':'a'))});
 cursor(q,40-35*k,11-7*k,c>1.5&&c<2?.5:0)},

seguro(q,t){const c=cic(t),on=c>1.3,d=c>1.2&&c<2||c>2.3&&c<3?1:0;janela(q,'Configurações de Inicialização',0,0,54,17,'');
 q.p(3,2,'Pressione um número para escolher:','m');
 ['Depuração','Log de inicialização','Vídeo de baixa resolução','Modo Seguro','Modo Seguro com Rede','Modo Seguro com Prompt'].forEach((s,i)=>{const y=[4,5,6,9,12,13][i],h=i===3;if(h){if(on)faixa(q,3,y-1,33,3);else q.caixa(3,y-1,33,3,'a')}q.p(5,y,i+1+')  '+s,h?on?'p':'a':'m')});
 tecla(q,40,7,'4',d,11);q.p(43,12,'ou F4','k');q.p(3,15,'Enter  volta ao Windows normal','m')},

termwin(q,t){const c=cic(t,1.3);janela(q,'Administrador: Prompt de Comando');
 q.p(2,2,'一','a');if(c>1.9)q.p(2,8,'二','a');const n=Math.round(vai(c,1.2,1.8)*100);
 if(c>1.2)q.p(5,4,'['+'='.repeat(n*.34|0).padEnd(34,'.')+'] '+n+'%','m');
 terminal(q,5,c,[[0,2,'DISM /Online /Cleanup-Image /RestoreHealth','a',R`C:\>`],[1.8,5,'A operação foi concluída com êxito.','m'],[2,8,'sfc /scannow','a',R`C:\>`],[2.6,10,'Verificação '+Math.round(vai(c,2.6,3.3)*100)+'% concluída.','m'],[3.4,11,'Nenhuma violação de integridade.','k'],[3.6,14,'','k',R`C:\>`]])},

dispositivos(q,t){const c=cic(t),k=vai(c,.7,1.6),on=c>1.5;janela(q,'Gerenciador de Dispositivos');
 q.p(3,2,'v Meu computador','k');
 ['Adaptadores de rede','Adaptadores de vídeo','Outros dispositivos','Dispositivo desconhecido','Som, vídeo e jogos','Teclados'].forEach((s,i)=>{const y=[3,4,5,6,7,8][i];i===3?(q.p(5,y,'|','f'),q.p(8,y,'/!\\','o'),q.p(12,y,s,'k')):q.p(5,y,(i===2?'v ':'> ')+s,'m')});
 const b=(t*2|0)%2;q.d(5,10,R`
     /\
    /##\
   /#¬¬#\
  /##!!##\
 /###..###\
/__________\ `.replace(/¬¬/,'!!').replace(/#/g,b?'#':'%'),'o',{'!':'k','.':'k'});
 if(c>.4){sombra(q,22,8,29,7);q.caixa(22,8,29,7);['Atualizar driver','Desabilitar dispositivo','Desinstalar dispositivo','Propriedades'].forEach((s,i)=>{const h=!i&&on;if(h)faixa(q,23,9,27);q.p(24,[9,11,12,13][i],s,h?'p':'k')});for(let i=23;i<50;i++)q.um(i,10,'-','f')}
 cursor(q,37+11*k,6+3*k,c>1.7&&c<2.2?.5:0)},

tarefas(q,t){janela(q,'Gerenciador de Tarefas');
 [['CPU',18],['Memória',54],['Disco',100],['Rede',5]].forEach(([s,v],i)=>{const y=2+[0,3,6,11][i],h=i===2,n=h?100:Math.max(3,v+Math.round(Math.sin(t*2+i*2)*3)),L=h?3:2;
  q.p(3,y+(h?1:0),s,h?'a':'k');for(let j=0;j<L;j++)for(let a=0;a<32;a++){const d=a<n*.32;q.um(13+a,y+j,d?h?((a-t*8|0)%8===0?'%':'#'):'=':'.',d?h?'a':'m':'f')}
  q.p(47,y+(h?1:0),(n+'%').padStart(4),h?'a':'k')});
 q.p(13,11,'o disco não dá conta: tudo espera','a');},

update(q,t){const c=cic(t),k=vai(c,.4,1.5),on=c>1.7;janela(q,'Windows Update');
 // duas setas em círculo; giram depois do clique
 const g=on?t*2.4:.4;q.disco(11,7,5,(a,b,d)=>{if(d<.68)return null;const z=((Math.atan2(b,a)-g)/Math.PI%1+1)%1;return z>.84?null:[.45+z*.6,on?'a':'m']},'m');q.pc(11.5,7,on?'...':'!',on?'m':'a');
 q.p(25,3,on?'Baixando atualizações':'Erro ao baixar','k');q.p(25,4,on?'de novo':'atualizações','k');
 const n=on?Math.min(100,30+(c-1.7)*25|0):30;for(let i=0;i<25;i++)q.um(25+i,6,i<n/4?'#':'.',i<n/4?on?'a':'m':'f');q.p(25,7,on?n+'%':'parou em 30%','m');
 botao(q,25,10,'Tentar novamente',1,c>1.6&&c<2);cursor(q,48-10*k,13-1*k,c>1.6&&c<2.1?.5:0);q.p(3,15,'Última verificação: hoje','m')},

som(q,t){const c=cic(t),k=vai(c,.4,1.5),on=c>1.6;janela(q,'Som > Saída');q.p(3,2,'Escolha onde o som vai tocar','m');
 ['Monitor HDMI','Alto-falantes','Fone Bluetooth'].forEach((s,i)=>{const y=4+i*4,h=i===(on?1:0);h?faixa(q,3,y,25,3):q.caixa(3,y,25,3,'m');q.p(5,y+1,(h?'(o) ':'( ) ')+s,h?'p':'m')});
 const A=(x,w,f)=>{for(let i=0;i<w;i++){const h=f(i);for(let y=9-h;y<=9+h;y++)q.um(x+i,y,i===w-1||Math.abs(y-9)===h?'#':'+',i===w-1||Math.abs(y-9)===h?'k':'m')}};
 A(33,4,()=>1);A(37,7,i=>1+Math.round(i*.55));
 if(on)for(let r=0;r<3;r++){const f=(t*1.5+3-r)%3;if(c<2.3&&r>(c-1.6)*5)continue;const h=1+r,x=46+r*2;for(let j=-h;j<=h;j++)q.um(x+(Math.abs(j)===h?-1:0),9+j,j===-h?'\\':j===h?'/':'|',f<1?'m':'a')}
 else q.p(47,9,'x','f');
 cursor(q,30-6*k,13-4*k,c>1.5&&c<2.1?.5:0)},

disco(q,t){const c=cic(t),n=Math.max(0,Math.min(3,Math.floor((c-.3)/.5))),z=vai(c,3.5,4.1);janela(q,'Armazenamento');
 q.p(3,2,'Disco C:','k');q.p(14,2,z>.5?'agora com espaço livre':'quase cheio','a');
 const T=[6,3,6];let s=0;for(let i=0;i<n;i++)s+=T[i];const cheio=46,tira=cheio-s;for(let j=0;j<2;j++)for(let i=0;i<48;i++){const li=i>=tira&&i<cheio,g=li&&i>=cheio-s*z;q.um(3+i,4+j,i>=cheio||g?'.':li?'%':'#',i>=cheio||g?'f':li?'a':'k')}
 q.p(3,6,z>.5?'livre: 37 GB':'livre:  2 GB de 238 GB','m');
 [['Arquivos temporários','14 GB'],['Lixeira',' 7 GB'],['Downloads antigos','14 GB']].forEach(([a,b],i)=>{const y=8+i*2,h=n>i;q.p(3,y,h?'[x]':'[ ]',h?'a':'m');q.p(8,y,a,h?'k':'m');for(let x=9+ASCII.larg(ASCII.tr(a));x<30;x++)q.um(x,y,'.','f');q.p(31,y,b,h?'a':'m')});
 botao(q,40,12,'Remover',n>2,c>3.3&&c<3.6);
 const a=vai(c,2.3,3.2),y=8+Math.min(2,Math.max(0,(c-.6)/.5))*2;c<4.6&&cursor(q,4+45*a,y+1,c>3.2&&c<3.6?.5:0)},

termlinux(q,t){const c=cic(t,1.3);janela(q,'Terminal');['一','二','三'].forEach((s,i)=>{if(c>=[0,1.1,2.4][i])q.p(2,[2,6,10][i],s,'a')});
 terminal(q,5,c,[[0,2,'sudo apt update','a','$'],[.8,3,'Lendo listas de pacotes... Pronto','m'],[1.1,6,'sudo apt --fix-broken install','a','$'],[2.1,7,'Corrigindo dependências... Pronto','m'],[2.4,10,'sudo dpkg --configure -a','a','$'],[3.3,11,'Configurando pacotes pendentes...','m'],[3.6,14,'','k','$']])},

grub(q,t){const c=cic(t),d=c>.9&&c<1.3||c>1.9&&c<2.2?1:0,e=c>1.2;janela(q,'GNU GRUB',0,0,54,17,'');
 q.caixa(2,2,50,6,'m');faixa(q,3,3,48);q.p(4,3,'*Linux','p');q.p(5,4,'Opções avançadas para Linux','m');q.p(5,5,'Windows Boot Manager','m');q.p(5,6,'Configurações da UEFI','m');
 tecla(q,4,9,'E',d,11);q.p(18,10,'abre a edição da linha','k');
 if(e){q.p(18,12,'linux /boot/vmlinuz quiet','m');const s='nomodeset',n=Math.floor((c-1.4)*12);q.p(24,13,s.slice(0,Math.max(0,n)),'a');q.um(24+Math.max(0,Math.min(n,9)),13,' ','p','a')}
 q.p(18,15,'Ctrl + X  inicia','m')},

backup(q,t){const c=t%5,T=[0,1,2];
 // notebook
 q.caixa(2,3,27,11);q.caixa(4,4,23,9,'f',"'.:");q.d(7,6,R`
 .---.
.'####'-----.
|###########|
|###########|
'-----------'`,'k',{'#':'m'});q.d(0,14,R`
/=============================\
\_____________________________/`,'k');q.p(5,14,'::::::::::::::::::::','m');
 // arquivos no ar
 for(const i of T){const k=((t/3.6+i/3+.03)%1),x=Math.round(21+k*24),y=Math.round(5-Math.sin(k*Math.PI)*5);q.d(x,y,R`
.---.
|==¬|
|===|
'---'`,'a')}
 // HD externo por cima: os arquivos entram nele
 sombra(q,39,5,15,9);q.caixa(39,5,15,9);const n=1+(t%5)*.8|0;q.pc(46,7,'HD externo');for(let j=0;j<4;j++)for(let i=0;i<11;i++)q.um(41+i,11-j,j<n?'=':'.',j<n?'a':'f');q.p(50,6,'o',(t*3|0)%2?'a':'f');
 // cabo
 q.p(31,15,'====[]---------.','m');q.d(46,14,'|\n\'','m')},

wifi(q,t){
 for(let y=1;y<17;y++)for(let x=0;x<11;x++){const v=(x+(y>>1)%2*3)%6===0;q.um(x,y,y%2?'_':v?'|':' ','m')}for(let y=1;y<17;y++)q.um(11,y,'|','k');
 q.caixa(45,1,11,16);for(let y=2;y<16;y++)for(let x=46;x<55;x++)q.um(x,y,y===6?'-':(x+y)%7<2?'/':':',y===6?'k':'f');q.d(47,3,'|\n|','k');q.d(47,8,'|\n|\n|','k');
 xis(q,2,7);xis(q,48,10);q.limpa(1,11,8,1);q.p(2,11,'parede','a');q.limpa(47,14,7,1);q.p(48,14,'metal','a');
 // ondas saem das antenas
 for(let y=0;y<9;y++)for(let x=13;x<44;x++){const a=(x-28)/2,b=y-9,d=Math.hypot(a,b),z=Math.atan2(a,-b);if(Math.abs(z)>1.05||d<3.2)continue;const f=((d-t*1.6)%3+3)%3;if(f<.95)q.um(x,y,Math.abs(z)<.3?'-':z<0?'/':'\\','a')}
 q.d(19,7,R`
  \\          //
   \\        //
.-'------------'-.
|¬o¬o¬o¬¬¬¬¬¬====¬|
'----------------'`,'k',{'=':'m'});for(let i=0;i<3;i++)q.p(21+i*2,10,'o',(t*3|0)%4===i?'a':'m');
 // estante alta
 q.p(15,12,'='.repeat(26),'k');for(let y=13;y<17;y++){q.p(17,y,'||','m');q.p(37,y,'||','m')}q.p(20,13,'-'.repeat(17),'f');q.pc(28,15,'no alto','k');q.p(0,17,'-'.repeat(56),'f')},

papel(q,t){const c=cic(t),n=1+Math.round(vai(c,.4,2)*4);
 // folha de cima, corpo e saída
 q.d(10,0,R`
 .--------------------.
 |                    |
 |                    |`,'m');
 q.d(3,3,R`
  .-------------------------------.
 /                                 \
.-----------------------------------.
|                                   |
|                                   |
|   _____________________________   |
|  |#############################|  |
|  '-----------------------------'  |
'-----------------------------------'`);
 q.campo(4,6,35,2,(i,j)=>i<26?.18:null,'f');q.p(32,6,'( )','m');q.p(31,7,'apagada','m');
 // papel preso saindo
 const h=n+2;q.limpa(10,10,22,Math.min(8,h));for(let j=0;j<h;j++){q.um(10,10+j,'|','k');q.um(31,10+j,'|','k');if(j%2&&j<h-1)q.p(13,10+j,'-'.repeat(j%4===1?16:11),'f')}q.p(11,10,R`/\/\_/\/\/\_/\/\/\_/`,'m');if(10+h<18)q.p(10,10+h,"'--------------------'");
 const v=Math.round((t*3)%2);q.limpa(19,12,6,5);q.d(19,13,R`
 ||
\\//
 \/`,'a');
 // tomada na parede e plugue solto
 q.caixa(44,0,11,5);q.d(45,1,R`
 .-----.
( o o o )
 '-----'`);q.d(45,8,R`
  || ||
.-------.
|#######|
'.#####.'
   |||`,'k',{'#':'m'});q.p(46,6,'«fora»','a');q.d(40,13,R`
         |
         |
         |
---------'`,'m');q.d(40,10,'-.\n |\n |\n |\n |\n |\n \'','m')},

fila(q,t){const c=cic(t),k=vai(c,.5,1.6);janela(q,'Fila de impressão');q.p(3,2,'Documento','m');q.p(28,2,'Status','m');q.p(44,2,'Pág.','m');for(let i=2;i<52;i++)q.um(i,3,'-','f');
 const some=c>3.4;[['Trabalho.pdf','Erro','3'],['Foto.jpg','Na fila','1'],['Boleto.pdf','Na fila','1']].forEach(([a,b,n],i)=>{const y=[5,8,10][i]-(some&&i?2:0);if(!i&&some)return;if(!i)faixa(q,2,4,50,3);else q.p(3,y+1,'- '.repeat(24),'f');const k=i?'m':'p';q.p(3,y,a,k);q.p(28,y,some&&i===1?'Imprimindo':i?b:'! '+b,i?k:'p');q.p(45,y,n,k)});
 botao(q,3,12,'Cancelar documento',c>1.5,c>1.7&&c<2.1);if(c<=1.5){q.caixa(3,12,ASCII.larg(ASCII.tr('Cancelar documento'))+4,3,'a');q.p(5,13,'Cancelar documento','a')}
 q.p(29,13,some?'a fila voltou a andar':'ele trava os outros',some?'k':'m');cursor(q,40-17*k,9+5*k,c>1.7&&c<2.2?.5:0)},

cabeca(q,t){const c=cic(t),y=2+Math.min(16,Math.max(0,c-.2)*7.4),S=ASCII.sorte(7);
 for(const x of[0,33]){q.caixa(x,0,22,18,'m');const s=x?'depois':'antes';q.p(x+2,0,'¬'.repeat(ASCII.larg(ASCII.tr(s))+4));q.p(x+4,0,s,x?'a':'k')}
 ['k','z','b','o'].forEach((k,i)=>{for(let j=0;j<3;j++)for(let a=0;a<16;a++){const r=S(),yy=2+i*4+j,fal=j===1&&i!==2||r<.28||i===2&&j!==1&&a>8;if(!fal)q.um(3+a,yy,r<.5?':':'#',r<.5?'f':k);if(yy<y-1||yy<y&&a<(y%1)*16)q.um(36+a,yy,'#',k)}});
 if(y<17){q.limpa(34,Math.floor(y),20,1);const z=34+Math.round((Math.sin(t*9)+1)*7);q.p(z,Math.floor(y),'[####]','a')}
 q.pc(27.5,6,'limpeza','k');q.d(24,8,R`
====\\
====//`,'a')},

camera(q,t){const c=cic(t),k=vai(c,.4,1.2),on=c>1.8;
 q.caixa(3,0,50,15);q.d(0,15,R`
.======================================================.
'------------------------------------------------------'`,'k');
 // moldura da tela com a lente e a tampa deslizante
 q.caixa(15,1,27,3,'m');q.p(26,2,'(@)',on?'a':'k');const x=Math.round(23-6*k);faixa(q,x,2,8);q.p(x+2,2,'||||','p');if(k>.9)q.p(32,2,'aberta','k');else q.p(32,2,'tampada','m');
 for(let i=4;i<52;i++)q.um(i,4,'-','f');
 q.p(6,5,'Privacidade > Câmera','k');
 const ch=(y,s,o)=>{q.p(6,y+1,s,o?'k':'m');q.caixa(38,y,12,3,o?'a':'m');if(o){faixa(q,39,y+1,10);q.p(40,y+1,'Sim','p');q.p(45,y+1,'(#)','p')}else{q.p(39,y+1,'(#)','m');q.p(45,y+1,'Não','m')}};
 ch(6,'Acesso à câmera',on);ch(10,'Aplicativos usam a câmera',c>2.2);
 const g=vai(c,1,1.7),b=c>2?vai(c,2,2.2):0;cursor(q,30+18*g,12-4*g+4*b,c>1.8&&c<2||c>2.2&&c<2.45?.5:0)},

bluetooth(q,t){const c=cic(t),on=c>1.6,p=(t*4|0)%2;
 q.caixa(0,2,30,12);q.d(0,14,R`
/============================\
\____________________________/`);q.p(2,2,'¬Bluetooth¬');q.p(3,2,'Bluetooth');
 q.p(3,4,'Adicionar dispositivo','m');
 if(on){faixa(q,3,6,24,3);q.p(5,7,'Fone de ouvido','p');q.p(3,10,'encontrado: clique para','m');q.p(3,11,'conectar','m')}else q.p(3,7,'procurando'+'.'.repeat((t*3|0)%4),'k');
 // sinal
 for(let i=0;i<3;i++){const f=(t*3|0)%3===2-i;q.d(30+i*2,5,R`
 /
(
 \ `,f?'a':'f')}
 // fone
 for(let y=1;y<10;y++)for(let x=37;x<56;x++){const a=(x-46)/2/4.4,b=(y-9)/7.6,d=Math.hypot(a,b);if(d<1.03&&d>.78)q.um(x,y,d>.92?'#':'+',d>.92?'k':'m')}
 for(const x of[37,50])q.d(x,8,x<40?R`
.####.
######
######
######
'####'`:R`
.####.
######
######
######
'####'`);
 faixa(q,39,10,2,1,p?'k':'a');q.p(38,13,'^','a');q.p(38,14,'|','a');q.p(38,15,"'- segure o botão",'k');q.p(39,16,'até a luz piscar','m')}
});
}
