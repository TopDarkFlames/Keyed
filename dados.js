// Para adicionar um problema, copie um bloco e mude o texto. "id" vira o link (#id).
const FONTES = {
 "bsod": {
  "nome": "Microsoft: reinícios e códigos de parada",
  "url": "https://support.microsoft.com/en-us/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors"
 },
 "stop": {
  "nome": "Microsoft: solução avançada de telas azuis",
  "url": "https://learn.microsoft.com/en-us/windows/client-management/troubleshoot-stop-errors"
 },
 "wu": {
  "nome": "Microsoft: erro 0x80070005 do Windows Update",
  "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/troubleshoot-windows-update-error-0x80070005"
 },
 "sfc": {
  "nome": "Microsoft: reparo com DISM e SFC",
  "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/installing-updates-features-roles/fix-windows-update-errors"
 },
 "bcd": {
  "nome": "Microsoft Q&A: erro 0xc000000f",
  "url": "https://learn.microsoft.com/en-us/answers/questions/5818501/error-code-0xc000000f"
 },
 "wifi": {
  "nome": "Microsoft: problemas de Wi-Fi",
  "url": "https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"
 },
 "sound": {
  "nome": "Microsoft: problemas de som",
  "url": "https://support.microsoft.com/en-us/windows/hardware/audio/fix-sound-or-audio-problems-in-windows"
 },
 "bt": {
  "nome": "Microsoft: Bluetooth não conecta",
  "url": "https://support.microsoft.com/en-us/windows/hardware/bluetooth/troubleshoot-bluetooth-not-connecting-in-windows"
 },
 "btcai": {
  "nome": "Microsoft: Bluetooth desconecta",
  "url": "https://support.microsoft.com/en-us/windows/hardware/bluetooth/bluetooth-keeps-disconnecting-in-windows"
 },
 "btsom": {
  "nome": "Microsoft: Bluetooth sem som",
  "url": "https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-connected-but-no-sound-issue-on-windows"
 },
 "impfix": {
  "nome": "Microsoft: problemas de impressão",
  "url": "https://support.microsoft.com/en-us/windows/hardware/printer/fix-printer-connection-and-printing-problems-in-windows"
 },
 "impnf": {
  "nome": "Microsoft: impressora não encontrada",
  "url": "https://support.microsoft.com/en-us/windows/hardware/printer/fix-printer-not-found-and-printer-not-recognized-errors-in-windows"
 },
 "impoff": {
  "nome": "Microsoft: impressora offline",
  "url": "https://support.microsoft.com/en-us/windows/hardware/printer/troubleshooting-offline-printer-problems-in-windows"
 },
 "impspool": {
  "nome": "Microsoft: spooler parado",
  "url": "https://support.microsoft.com/en-us/windows/hardware/printer/fix-print-spooler-service-not-running-errors-in-windows"
 },
 "impfila": {
  "nome": "Microsoft: documento preso na fila",
  "url": "https://support.microsoft.com/en-us/windows/hardware/printer/fix-print-job-stuck-in-queue-errors-in-windows"
 },
 "espaco": {
  "nome": "Microsoft: liberar espaço",
  "url": "https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/free-up-drive-space-in-windows"
 },
 "perf": {
  "nome": "Microsoft: melhorar o desempenho",
  "url": "https://support.microsoft.com/en-gb/topic/b3b3ef5b-5953-fb6a-2528-4bbed82fba96"
 },
 "camera": {
  "nome": "Microsoft: câmera não funciona",
  "url": "https://support.microsoft.com/en-us/windows/hardware/camera/camera-doesn-t-work-in-windows"
 },
 "ativ": {
  "nome": "Microsoft: erros de ativação",
  "url": "https://support.microsoft.com/en-us/windows/get-help-with-windows-activation-errors-09d8fb64-6768-4815-0c30-159fa7d89d85"
 },
 "blank": {
  "nome": "Microsoft: tela em branco ou preta",
  "url": "https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows"
 },
 "monitor": {
  "nome": "Microsoft: monitores externos",
  "url": "https://support.microsoft.com/en-us/windows/troubleshoot-external-monitor-connections-in-windows-5b46f4a4-9634-06bb-7622-f960facdfd49"
 },
 "teclado": {
  "nome": "Microsoft: mouse, teclado e USB",
  "url": "https://support.microsoft.com/en-us/windows/hardware/input-devices/mouse-and-keyboard-problems-in-windows"
 },
 "touch": {
  "nome": "Microsoft: problemas de touchpad",
  "url": "https://support.microsoft.com/en-us/windows/hardware/input-devices/fix-touchpad-problems-in-windows"
 },
 "intelnb": {
  "nome": "Intel: PC montado não liga ou sem imagem",
  "url": "https://www.intel.com/content/www/us/en/support/articles/000021605/processors.html"
 },
 "intelboot": {
  "nome": "Intel: computador não inicia o Windows",
  "url": "https://www.intel.com/content/www/us/en/gaming/resources/my-computer-wont-boot-windows.html"
 },
 "asusnb": {
  "nome": "ASUS: sem energia, sem boot, sem imagem",
  "url": "https://www.asus.com/support/faq/1042632/"
 },
 "asusbs": {
  "nome": "ASUS: falha de boot ou tela preta",
  "url": "https://www.asus.com/support/faq/1014276/"
 },
 "dellnp": {
  "nome": "Dell: desktop sem POST ou vídeo",
  "url": "https://www.dell.com/support/kbdoc/en-ck/000129583/no-post-no-power-no-video-on-a-dell-desktop-computer"
 },
 "delllap": {
  "nome": "Dell: notebook não liga",
  "url": "https://www.dell.com/support/kbdoc/en-us/000124389/how-to-troubleshoot-power-issues-on-a-dell-laptop"
 },
 "dellsw": {
  "nome": "Dell: bateria (desgaste e inchaço)",
  "url": "https://www.dell.com/support/kbdoc/en-us/000143524/the-battery-drains-quicker-than-expected-on-a-dell-notebook-with-modern-standby-mode-enabled"
 },
 "kingston": {
  "nome": "Kingston: suporte de memória",
  "url": "https://www.kingston.com/en/support/technical/products/desktop-notebook-memory"
 },
 "crucial": {
  "nome": "Crucial: SSD não reconhecido",
  "url": "https://www.crucial.com/support/articles-faq-ssd/desktop-not-recognizing-ssd"
 },
 "hpbat": {
  "nome": "HP: bateria não carrega",
  "url": "https://support.hp.com/ca-en/document/ish_2190971-1693222-16"
 },
 "hpfan": {
  "nome": "HP: ventoinha barulhenta",
  "url": "https://support.hp.com/us-en/document/ish_3045299-2819686-16"
 },
 "hpjam": {
  "nome": "HP: papel atolado",
  "url": "https://support.hp.com/us-en/document/ish_6246550-6246594-16"
 },
 "hpq": {
  "nome": "HP: qualidade de impressão",
  "url": "https://support.hp.com/us-en/document/ish_6184938-6184919-16"
 },
 "hp8600": {
  "nome": "HP: impressão ruim (OfficeJet 8600)",
  "url": "https://support.hp.com/us-en/product/hp-officejet-pro-8600-e-all-in-one-printer-series-n911/4322914/document/c02866222"
 },
 "dpkg": {
  "nome": "Debian: perguntas sobre o dpkg",
  "url": "https://wiki.debian.org/Teams/Dpkg/FAQ"
 },
 "ubupg": {
  "nome": "Ubuntu: atualização e correção de pacotes",
  "url": "https://documentation.ubuntu.com/desktop/en/26.04/how-to/upgrade-ubuntu-desktop"
 },
 "bootrep": {
  "nome": "Ubuntu: Boot-Repair",
  "url": "https://help.ubuntu.com/community/Boot-Repair"
 },
 "fedsom": {
  "nome": "Fedora: problemas de som",
  "url": "https://docs.fedoraproject.org/en-US/quick-docs/how-to-troubleshoot-sound-problems/"
 },
 "pacman": {
  "nome": "ArchWiki: pacman",
  "url": "https://wiki.archlinux.org/index.php/Pacman.conf"
 },
 "sign": {
  "nome": "ArchWiki: assinatura de pacotes",
  "url": "https://wiki.archlinux.org/title/Pacman/Package_signing"
 },
 "nvidia": {
  "nome": "ArchWiki: NVIDIA",
  "url": "https://wiki.archlinux.org/title/NVIDIA/Troubleshooting"
 },
 "wireless": {
  "nome": "ArchWiki: rede sem fio",
  "url": "https://wiki.archlinux.org/title/Network_configuration/Wireless"
 },
 "btlin": {
  "nome": "ArchWiki: Bluetooth",
  "url": "https://wiki.archlinux.org/title/Bluetooth"
 },
 "hora": {
  "nome": "ArchWiki: hora do sistema",
  "url": "https://wiki.archlinux.org/title/System_time"
 },
 "ntfs": {
  "nome": "ArchWiki: NTFS-3G",
  "url": "https://wiki.archlinux.org/title/NTFS-3G"
 },
 "fstab": {
  "nome": "ArchWiki: fstab",
  "url": "https://wiki.archlinux.org/title/Fstab"
 },
 "fsck": {
  "nome": "ArchWiki: fsck",
  "url": "https://wiki.archlinux.org/title/Fsck"
 },
 "kernel": {
  "nome": "ArchWiki: kernel panic",
  "url": "https://wiki.archlinux.org/index.php/Kernel_Panics"
 }
};

const IMAGENS = {
 "forca": "Fonte do PC: cabo firme e chave na posição ligado",
 "segurar": "Notebook fora da tomada com o botão de energia pressionado por 15 a 20 segundos",
 "ram": "Pente de memória sendo empurrado no slot até as travas fecharem",
 "ram_limpar": "Contatos da memória sendo limpos com pano seco",
 "pasta": "Gota de pasta térmica no centro do processador",
 "cooler": "Ar comprimido no cooler com a hélice travada pelo dedo",
 "gpu": "Placa de vídeo encaixada no slot com o cabo de energia",
 "sata": "Cabos de dados e energia ligados ao SSD",
 "m2": "SSD M.2 encaixado inclinado e parafusado",
 "cmos": "Pilha CR2032 da placa-mãe sendo solta, com os pinos CLRTC ao lado",
 "painel": "Fio do botão do gabinete nos pinos PWR da placa-mãe",
 "video": "Cabo do monitor ligado na placa de vídeo, não na placa-mãe",
 "atx24": "Conector ATX de 24 pinos entrando na placa-mãe",
 "estatica": "Mão encostando no metal do gabinete",
 "vent": "Notebook com ar entrando por baixo e saindo pelo lado",
 "externo": "Notebook ligado a um monitor externo por HDMI",
 "teclado": "Ar comprimido entre as teclas",
 "bios": "Tela da BIOS com o disco do sistema em primeiro",
 "recuperacao": "Opções avançadas do Windows com Reparo de Inicialização destacado",
 "seguro": "Configurações de Inicialização com a opção 4, Modo Seguro",
 "termwin": "Prompt de Comando com DISM e depois SFC",
 "dispositivos": "Gerenciador de Dispositivos com triângulo amarelo de alerta",
 "tarefas": "Gerenciador de Tarefas com o disco em 100%",
 "update": "Windows Update com o botão Tentar novamente",
 "som": "Escolha da saída de som",
 "disco": "Armazenamento quase cheio com itens para limpar",
 "termlinux": "Terminal Linux com comandos de reparo do apt",
 "grub": "Menu do GRUB com a tecla E para editar",
 "pendrive": "Pendrive de boot sendo conectado",
 "backup": "Arquivos copiados do notebook para um HD externo",
 "roteador": "Roteador fora da tomada por 30 segundos",
 "rj45": "Cabo de rede empurrado até o clique",
 "wifi": "Roteador em lugar alto, longe de parede e metal",
 "papel": "Papel puxado com a impressora desligada",
 "fila": "Fila de impressão com um documento em erro",
 "cabeca": "Teste de impressão antes e depois da limpeza",
 "camera": "Tampa da câmera e permissão de privacidade",
 "bluetooth": "Fone em modo de pareamento",
 "inchada": "Bateria inchada: não carregar, não furar, não apertar"
};

const PROBLEMAS = [
{
 "area": "hw",
 "id": "nao-liga",
 "titulo": "PC não liga e não dá nenhum sinal",
 "img": [
  "forca",
  "atx24"
 ],
 "fonte": "intelnb",
 "sintoma": "Aperta o botão e nada acontece: sem luz, sem ventoinha, sem som",
 "causas": [
  "Tomada, cabo ou chave da fonte",
  "Botão do gabinete solto",
  "Fonte queimada",
  "Curto em alguma peça"
 ],
 "passos": [
  "Teste a tomada com outro aparelho e ligue o PC direto na parede, sem filtro de linha.",
  "Confira se a chave atrás da fonte está em I e se o cabo está firme.",
  "Com tudo desligado da tomada, aperte o conector de 24 pinos e o de energia do processador (4 ou 8 pinos).",
  "Confira se o fio do botão está nos pinos PWR da placa-mãe.",
  "Teste com outra fonte que funcione. Se ligar, a sua fonte é o defeito."
 ],
 "aviso": "Nunca abra a fonte: ela guarda carga elétrica mesmo fora da tomada.",
 "depois": "Monte só placa-mãe, processador e um pente de memória fora do gabinete. Se continuar morto, a placa-mãe é a principal suspeita."
},
{
 "area": "hw",
 "id": "liga-sem-video",
 "titulo": "Liga, mas não aparece imagem",
 "img": [
  "video",
  "ram"
 ],
 "fonte": "asusnb",
 "sintoma": "Ventoinhas giram e luzes acendem, mas o monitor fica sem sinal",
 "causas": [
  "Cabo na saída errada",
  "Memória mal encaixada",
  "Placa de vídeo sem energia",
  "BIOS com configuração inválida"
 ],
 "passos": [
  "Confira se o monitor está ligado e na entrada certa (HDMI, DisplayPort).",
  "Se há placa de vídeo dedicada, ligue o cabo nela, não na placa-mãe.",
  "Desligue da tomada e reencaixe a memória. Teste um pente por vez.",
  "Reencaixe a placa de vídeo e confira o cabo de energia dela.",
  "Limpe a configuração da BIOS (CMOS) e tente de novo."
 ],
 "depois": "Teste outro cabo e outro monitor. Depois, teste sem a placa dedicada, se o processador tiver vídeo integrado."
},
{
 "area": "hw",
 "id": "liga-desliga",
 "titulo": "Liga por alguns segundos e desliga",
 "img": [
  "atx24",
  "cooler"
 ],
 "fonte": "intelnb",
 "sintoma": "A máquina acende, gira as ventoinhas e apaga, às vezes em ciclo",
 "causas": [
  "Conector do processador solto",
  "Cooler mal montado",
  "Curto no gabinete",
  "Fonte fraca"
 ],
 "passos": [
  "Aperte o conector de energia do processador, perto do cooler.",
  "Veja se o cooler está bem preso e ligado em CPU_FAN.",
  "Procure parafusos soltos e espaçadores encostando atrás da placa-mãe.",
  "Teste com um pente de memória e sem a placa de vídeo dedicada.",
  "Teste outra fonte."
 ]
},
{
 "area": "hw",
 "id": "bips",
 "titulo": "PC apita ao ligar e não inicia",
 "img": [
  "ram",
  "ram_limpar"
 ],
 "fonte": "intelnb",
 "sintoma": "Sequência de bipes, sem imagem",
 "causas": [
  "Memória é a causa mais comum",
  "Depois placa de vídeo e processador"
 ],
 "passos": [
  "Anote o padrão: quantos bipes e se são curtos ou longos.",
  "Procure esse padrão no manual da sua placa-mãe. Ele muda de marca para marca.",
  "Desligue da tomada, tire a memória, limpe os contatos e encaixe até o clique.",
  "Teste cada pente sozinho, em cada slot.",
  "Reencaixe a placa de vídeo."
 ]
},
{
 "area": "hw",
 "id": "luz-placa-mae",
 "titulo": "Luz de erro acesa na placa-mãe",
 "img": [
  "ram",
  "gpu"
 ],
 "fonte": "asusnb",
 "sintoma": "Um LED fica aceso ao lado de CPU, DRAM, VGA ou BOOT",
 "causas": [
  "A placa parou no teste da peça indicada"
 ],
 "passos": [
  "Veja o nome ao lado da luz: CPU, DRAM (memória), VGA (vídeo) ou BOOT (disco).",
  "DRAM: reencaixe a memória e teste um pente por vez.",
  "VGA: reencaixe a placa de vídeo e o cabo de energia.",
  "BOOT: confira o disco e a ordem de inicialização.",
  "CPU: confira o conector de energia do processador e, por último, os pinos do soquete."
 ]
},
{
 "area": "hw",
 "id": "botao-gabinete",
 "titulo": "Botão de ligar não funciona",
 "img": [
  "painel"
 ],
 "fonte": "intelnb",
 "sintoma": "A placa tem luz acesa, mas o botão não liga",
 "causas": [
  "Fio do botão solto, no pino errado, ou botão quebrado"
 ],
 "passos": [
  "Abra o manual da placa e ache o desenho do F_PANEL.",
  "Coloque o fio POWER SW nos dois pinos PWR. A posição dos dois lados não importa.",
  "Teste usando o botão de reset no lugar dele. Se ligar, o botão antigo quebrou."
 ]
},
{
 "area": "hw",
 "id": "reinicia-sozinho",
 "titulo": "Reinicia sozinho durante o uso",
 "img": [
  "cooler",
  "atx24"
 ],
 "fonte": "stop",
 "sintoma": "Reinicia em jogos ou tarefas pesadas, sem aviso",
 "causas": [
  "Superaquecimento",
  "Fonte insuficiente",
  "Memória instável",
  "Driver"
 ],
 "passos": [
  "Veja a temperatura com um programa como o HWiNFO durante o uso.",
  "Limpe a poeira e confira se todas as ventoinhas giram.",
  "Volte memória e processador para o padrão de fábrica (desligue XMP/EXPO e overclock).",
  "Teste a memória com o MemTest86.",
  "Se só cai com a placa de vídeo em carga, teste uma fonte melhor."
 ]
},
{
 "area": "hw",
 "id": "desliga-sozinho",
 "titulo": "Desliga de repente",
 "img": [
  "cooler",
  "pasta"
 ],
 "fonte": "intelnb",
 "sintoma": "Apaga na hora, como se faltasse luz",
 "causas": [
  "Proteção térmica do processador",
  "Fonte com defeito",
  "Mau contato"
 ],
 "passos": [
  "Espere esfriar e ligue. Se funcionar por um tempo e cair de novo, suspeite de calor.",
  "Confira se a ventoinha do processador gira.",
  "Troque a pasta térmica se ela estiver seca.",
  "Teste outra tomada e outro cabo de força.",
  "Teste outra fonte."
 ]
},
{
 "area": "hw",
 "id": "superaquece",
 "titulo": "Processador esquentando demais",
 "img": [
  "cooler",
  "pasta"
 ],
 "fonte": "intelnb",
 "sintoma": "Temperatura alta, ventoinha barulhenta, PC lento sob carga",
 "causas": [
  "Poeira",
  "Pasta seca",
  "Cooler frouxo",
  "Pouco fluxo de ar"
 ],
 "passos": [
  "Desligue e limpe dissipador, filtros e ventoinhas com ar em jatos curtos.",
  "Trave a hélice com o dedo enquanto sopra.",
  "Tire o cooler, limpe a pasta velha com álcool isopropílico e aplique uma nova.",
  "Prenda o cooler apertando os parafusos em X, aos poucos.",
  "Confira se há ventoinha puxando ar na frente e soltando atrás."
 ],
 "depois": "Confira a temperatura máxima do seu modelo no site do fabricante; ela varia."
},
{
 "area": "hw",
 "id": "gpu-quente",
 "titulo": "Placa de vídeo esquentando ou fazendo barulho",
 "img": [
  "gpu",
  "cooler"
 ],
 "fonte": "",
 "sintoma": "Ventoinhas no máximo, queda de desempenho em jogos",
 "causas": [
  "Poeira",
  "Pouco ar no gabinete",
  "Pasta velha",
  "Limite de quadros desligado"
 ],
 "passos": [
  "Limpe as ventoinhas da placa com ar, travando a hélice.",
  "Deixe espaço livre embaixo dela e organize os cabos.",
  "Limite os quadros por segundo no jogo.",
  "Teste com a lateral do gabinete aberta. Se cair bastante, falta ventilação."
 ],
 "aviso": "Trocar a pasta da placa de vídeo pode afetar a garantia."
},
{
 "area": "hw",
 "id": "artefatos",
 "titulo": "Riscos, quadrados ou cores estranhas na tela",
 "img": [
  "gpu",
  "dispositivos"
 ],
 "fonte": "monitor",
 "sintoma": "Manchas coloridas na imagem, às vezes só em jogos",
 "causas": [
  "Cabo ruim",
  "Driver",
  "Placa de vídeo com defeito ou quente"
 ],
 "passos": [
  "Troque o cabo e teste outro monitor.",
  "Veja se o defeito aparece na tela da BIOS. Se aparece, não é driver.",
  "Retire qualquer overclock da placa.",
  "Reinstale o driver baixado do site do fabricante."
 ],
 "depois": "Se aparece na BIOS com outro cabo e outro monitor, a placa de vídeo provavelmente está com defeito."
},
{
 "area": "hw",
 "id": "gpu-nao-detecta",
 "titulo": "Placa de vídeo não é reconhecida",
 "img": [
  "gpu",
  "dispositivos"
 ],
 "fonte": "monitor",
 "sintoma": "Não aparece no Gerenciador de Dispositivos ou o PC usa o vídeo integrado",
 "causas": [
  "Mau encaixe",
  "Energia solta",
  "Driver",
  "BIOS antiga"
 ],
 "passos": [
  "Desligue da tomada, tire a placa e encaixe até a trava fechar.",
  "Ligue todos os cabos de energia da placa.",
  "Ligue o monitor na saída da própria placa.",
  "Instale o driver do fabricante (NVIDIA, AMD ou Intel).",
  "Teste outro slot ou outro PC."
 ]
},
{
 "area": "hw",
 "id": "fps-baixo",
 "titulo": "Jogos com desempenho baixo",
 "img": [
  "video",
  "tarefas"
 ],
 "fonte": "perf",
 "sintoma": "Poucos quadros por segundo em jogos que deveriam rodar bem",
 "causas": [
  "Monitor ligado na placa-mãe",
  "Memória em um canal só",
  "Calor",
  "Programas em segundo plano"
 ],
 "passos": [
  "Confira se o monitor está ligado na placa de vídeo dedicada.",
  "Olhe o Gerenciador de Tarefas e feche o que estiver consumindo.",
  "Use dois pentes iguais nos slots indicados pelo manual (canal duplo).",
  "Ligue o perfil XMP ou EXPO na BIOS, se a memória for compatível.",
  "Veja a temperatura: calor reduz a velocidade."
 ]
},
{
 "area": "hw",
 "id": "memoria-menor",
 "titulo": "Mostra menos memória do que instalei",
 "img": [
  "ram",
  "bios"
 ],
 "fonte": "kingston",
 "sintoma": "Instalou 16 GB e o sistema mostra 8 GB",
 "causas": [
  "Pente mal encaixado",
  "Slot com defeito",
  "Incompatibilidade",
  "Vídeo integrado usa parte"
 ],
 "passos": [
  "Abra a BIOS e veja quantos GB aparecem lá.",
  "Reencaixe os pentes e teste um por vez.",
  "Teste o mesmo pente em outro slot.",
  "Atualize a BIOS pelo site do fabricante da placa-mãe.",
  "No Windows, abra `msconfig`, vá em Inicialização do Sistema, Opções avançadas, e deixe a opção de memória máxima desmarcada."
 ]
},
{
 "area": "hw",
 "id": "memoria-defeito",
 "titulo": "Erros aleatórios e suspeita de memória ruim",
 "img": [
  "ram",
  "ram_limpar"
 ],
 "fonte": "stop",
 "sintoma": "Programas fecham, telas azuis variadas, arquivos corrompidos",
 "causas": [
  "Pente com defeito",
  "Perfil XMP instável",
  "Mau contato"
 ],
 "passos": [
  "Rode o teste do Windows.",
  {
   "cmd": "mdsched.exe",
   "serve": "abre o Diagnóstico de Memória do Windows"
  },
  "Para um teste mais completo, use o MemTest86 em um pendrive.",
  "Se houver erro, teste cada pente sozinho para achar o ruim.",
  "Desligue XMP/EXPO e teste de novo antes de trocar a peça."
 ]
},
{
 "area": "hw",
 "id": "xmp",
 "titulo": "PC não inicia depois de ligar XMP ou EXPO",
 "img": [
  "cmos",
  "ram"
 ],
 "fonte": "kingston",
 "sintoma": "Tela preta ou reinícios depois de mudar a velocidade da memória",
 "causas": [
  "Memória, placa ou processador não sustentam aquela velocidade"
 ],
 "passos": [
  "Espere alguns minutos: algumas placas demoram para testar a memória nova.",
  "Se não voltar, limpe a CMOS.",
  "Entre na BIOS e use a velocidade padrão.",
  "Atualize a BIOS e tente um perfil mais baixo."
 ]
},
{
 "area": "hw",
 "id": "disco-nao-aparece",
 "titulo": "SSD ou HD não aparece",
 "img": [
  "sata",
  "m2"
 ],
 "fonte": "crucial",
 "sintoma": "O disco não aparece na BIOS ou no sistema",
 "causas": [
  "Cabo solto",
  "Porta desativada",
  "Disco novo sem formatar",
  "Defeito"
 ],
 "passos": [
  "Desligue da tomada e reencaixe os cabos de dados e energia. No M.2, reencaixe e parafuse.",
  "Teste outra porta e outro cabo SATA.",
  "Veja no manual se o slot M.2 desativa alguma porta SATA.",
  "Se aparece na BIOS mas não no Windows, o disco pode estar só sem inicializar.",
  {
   "cmd": "diskmgmt.msc",
   "serve": "abre o Gerenciamento de Disco para inicializar e formatar"
  }
 ],
 "aviso": "Inicializar ou formatar apaga o acesso aos dados. Faça isso apenas em disco novo ou vazio."
},
{
 "area": "hw",
 "id": "sem-boot",
 "titulo": "\"No boot device\" ou disco de inicialização não encontrado",
 "img": [
  "bios",
  "sata"
 ],
 "fonte": "intelboot",
 "sintoma": "Mensagem dizendo que não há disco para iniciar",
 "causas": [
  "Pendrive conectado",
  "Ordem de inicialização errada",
  "Disco solto ou com defeito"
 ],
 "passos": [
  "Tire pendrives e HDs externos e reinicie.",
  "Entre na BIOS e veja se o disco aparece.",
  "Se aparece, coloque-o em primeiro na ordem de inicialização.",
  "Se não aparece, reencaixe cabos ou o M.2.",
  "Confira se o modo (UEFI ou Legacy) é o mesmo usado na instalação."
 ],
 "depois": "Se o disco aparece e está em primeiro, o defeito pode ser no sistema. Veja \"Windows não inicia\" ou \"GRUB não aparece\"."
},
{
 "area": "hw",
 "id": "hd-barulho",
 "titulo": "HD fazendo cliques ou barulho",
 "img": [
  "backup",
  "sata"
 ],
 "fonte": "",
 "sintoma": "Estalos repetidos, lentidão extrema, arquivos sumindo",
 "causas": [
  "Desgaste ou defeito mecânico"
 ],
 "passos": [
  "Pare de usar o disco para outras coisas.",
  "Copie primeiro os arquivos mais importantes para outro lugar.",
  "Veja a saúde do disco com o CrystalDiskInfo (Windows) ou `smartctl` (Linux).",
  "Troque o disco. HD com clique não tem conserto caseiro."
 ],
 "aviso": "Se os dados são valiosos e não há cópia, desligue agora e procure uma empresa de recuperação. Insistir piora o dano."
},
{
 "area": "hw",
 "id": "ssd-lento",
 "titulo": "SSD ficou lento",
 "img": [
  "disco",
  "m2"
 ],
 "fonte": "perf",
 "sintoma": "Cópias lentas, sistema engasgando",
 "causas": [
  "Disco quase cheio",
  "Porta mais lenta",
  "Calor",
  "Desgaste"
 ],
 "passos": [
  "Libere espaço. Tente manter uns 15% livres.",
  "Confira se o TRIM está ativo.",
  {
   "cmd": "fsutil behavior query DisableDeleteNotify",
   "serve": "mostra 0 quando o TRIM está ligado"
  },
  "Veja a saúde e a temperatura no CrystalDiskInfo.",
  "Atualize o firmware com o programa do fabricante.",
  "Confira no manual se o slot M.2 tem a velocidade que o SSD pede."
 ]
},
{
 "area": "hw",
 "id": "hora-errada",
 "titulo": "Data e hora erradas a cada vez que liga",
 "img": [
  "cmos"
 ],
 "fonte": "",
 "sintoma": "O relógio volta no tempo e a BIOS perde os ajustes",
 "causas": [
  "Pilha CR2032 da placa-mãe descarregada"
 ],
 "passos": [
  "Desligue e tire o cabo da tomada.",
  "Solte a trava e troque a pilha por uma CR2032 nova, com o + para cima.",
  "Entre na BIOS, acerte data e hora e salve."
 ],
 "depois": "Se você usa Windows e Linux no mesmo PC, a diferença pode ser outra: veja \"Hora errada com Windows e Linux juntos\"."
},
{
 "area": "hw",
 "id": "limpar-cmos",
 "titulo": "Como limpar a BIOS (CMOS)",
 "img": [
  "cmos"
 ],
 "fonte": "dellnp",
 "sintoma": "Precisa voltar a BIOS ao padrão depois de um ajuste ruim",
 "causas": [
  "Overclock, XMP ou configuração inválida"
 ],
 "passos": [
  "Desligue e tire o cabo da tomada.",
  "Procure no manual os pinos CLRTC, CLR_CMOS ou o botão traseiro.",
  "Encoste os dois pinos por alguns segundos, ou retire a pilha por 5 minutos.",
  "Recoloque tudo, ligue e entre na BIOS para salvar o padrão."
 ],
 "aviso": "Se o disco usa BitLocker, tenha a chave de recuperação em mãos antes."
},
{
 "area": "hw",
 "id": "usb-nao-funciona",
 "titulo": "Portas USB não funcionam",
 "img": [
  "dispositivos",
  "forca"
 ],
 "fonte": "teclado",
 "sintoma": "O aparelho não é reconhecido ou a porta está morta",
 "causas": [
  "Aparelho com defeito",
  "Energia presa",
  "Driver",
  "Cabo frontal solto"
 ],
 "passos": [
  "Teste o aparelho em outra porta, de preferência atrás do PC.",
  "Desligue da tomada por um minuto e ligue de novo.",
  "No Gerenciador de Dispositivos, desinstale os controladores USB e reinicie. O Windows os instala de novo.",
  "Se só as portas da frente falham, confira o cabo interno na placa-mãe."
 ],
 "aviso": "Se teclado e mouse são USB, eles podem parar até você reiniciar pelo botão."
},
{
 "area": "hw",
 "id": "teclado-mouse",
 "titulo": "Teclado ou mouse não responde",
 "img": [
  "dispositivos",
  "bluetooth"
 ],
 "fonte": "teclado",
 "sintoma": "Nada acontece ao digitar ou mover",
 "causas": [
  "Porta, pilha, receptor ou driver"
 ],
 "passos": [
  "Tire o cabo, espere alguns segundos e ligue em outra porta.",
  "Se for sem fio, troque a pilha e conecte o receptor direto no PC.",
  "Evite hub USB durante o teste.",
  "Teste em outro computador para saber se o defeito é do aparelho."
 ]
},
{
 "area": "hw",
 "id": "ventoinha-barulho",
 "titulo": "Ventoinha barulhenta",
 "img": [
  "cooler"
 ],
 "fonte": "",
 "sintoma": "Zumbido, batida ou rangido constante",
 "causas": [
  "Poeira",
  "Cabo encostando",
  "Rolamento gasto",
  "Curva agressiva"
 ],
 "passos": [
  "Abra o gabinete e veja qual ventoinha faz barulho.",
  "Afaste cabos da hélice.",
  "Limpe com ar.",
  "Ajuste a curva de velocidade na BIOS.",
  "Se range mesmo limpa, troque a ventoinha pelo mesmo tamanho."
 ]
},
{
 "area": "hw",
 "id": "choque",
 "titulo": "Gabinete dando choque",
 "img": [
  "forca"
 ],
 "fonte": "",
 "sintoma": "Formigamento ao encostar no metal",
 "causas": [
  "Falta de aterramento na tomada",
  "Fonte com defeito"
 ],
 "passos": [
  "Pare de encostar e desligue da tomada.",
  "Teste em uma tomada que você sabe que tem aterramento.",
  "Não corte o pino terra nem use adaptador que o elimine.",
  "Se continua em tomada aterrada, troque a fonte."
 ],
 "aviso": "Choque é risco real. Chame um eletricista para conferir a tomada."
},
{
 "area": "hw",
 "id": "cheiro-queimado",
 "titulo": "Cheiro de queimado ou fumaça",
 "img": [
  "forca"
 ],
 "fonte": "",
 "sintoma": "Odor forte, fumaça ou estalo",
 "causas": [
  "Fonte, conector derretido ou componente em curto"
 ],
 "passos": [
  "Tire da tomada imediatamente. Não ligue de novo para testar.",
  "Deixe esfriar e procure marcas escuras na fonte, conectores e placa.",
  "Troque a peça queimada antes de ligar.",
  "Leve à assistência se não achar a origem."
 ],
 "aviso": "Se houver fogo, não use água. Saia do local e chame os bombeiros. Só desligue o disjuntor se der para chegar nele com segurança."
},
{
 "area": "hw",
 "id": "monitor-pisca",
 "titulo": "Monitor pisca ou apaga",
 "img": [
  "video"
 ],
 "fonte": "monitor",
 "sintoma": "A imagem some por um segundo e volta",
 "causas": [
  "Cabo",
  "Taxa de atualização",
  "Driver"
 ],
 "passos": [
  "Troque o cabo e a porta.",
  "Baixe a taxa de atualização nas configurações de vídeo e teste.",
  "Atualize ou volte a versão do driver.",
  "Teste o monitor em outro aparelho."
 ]
},
{
 "area": "hw",
 "id": "monitor-nao-detecta",
 "titulo": "Segundo monitor não é detectado",
 "img": [
  "video",
  "externo"
 ],
 "fonte": "monitor",
 "sintoma": "O sistema só enxerga uma tela",
 "causas": [
  "Cabo",
  "Porta",
  "Driver",
  "Modo de projeção"
 ],
 "passos": [
  "Aperte Windows + P e escolha Estender.",
  "Teste outra porta e outro cabo.",
  "Reinicie o driver de vídeo com Windows + Ctrl + Shift + B.",
  "Em Configurações, Sistema, Tela, clique em Detectar."
 ]
},
{
 "area": "hw",
 "id": "upgrade-cpu",
 "titulo": "Troquei o processador e não liga",
 "img": [
  "bios",
  "pasta"
 ],
 "fonte": "intelnb",
 "sintoma": "Sem imagem depois da troca",
 "causas": [
  "BIOS antiga sem suporte",
  "Pinos tortos",
  "Conector solto"
 ],
 "passos": [
  "Confira a lista de processadores compatíveis no site da placa-mãe e a versão de BIOS exigida.",
  "Se preciso, atualize a BIOS com o processador antigo ou com o botão de BIOS Flashback.",
  "Olhe os pinos com boa luz, sem tocar.",
  "Refaça a pasta e aperte o conector de energia do processador."
 ]
},
{
 "area": "hw",
 "id": "bios-falhou",
 "titulo": "Atualização de BIOS falhou",
 "img": [
  "bios",
  "pendrive"
 ],
 "fonte": "asusbs",
 "sintoma": "Tela preta depois de atualizar",
 "causas": [
  "Arquivo errado ou queda de energia"
 ],
 "passos": [
  "Aguarde pelo menos 15 minutos antes de desligar.",
  "Limpe a CMOS.",
  "Use a recuperação do fabricante: BIOS Flashback, CrashFree ou similar, com o arquivo exato do modelo."
 ],
 "depois": "Sem recuperação, uma assistência pode regravar o chip.",
 "aviso": "Só atualize a BIOS se houver motivo, com energia estável e o arquivo do modelo exato."
},
{
 "area": "hw",
 "id": "sem-som-frontal",
 "titulo": "Entrada de fone da frente não funciona",
 "img": [
  "painel",
  "som"
 ],
 "fonte": "sound",
 "sintoma": "O som sai atrás, mas não na frente",
 "causas": [
  "Cabo HD_AUDIO solto",
  "Saída errada"
 ],
 "passos": [
  "Selecione o fone como saída de som.",
  "Com o PC desligado, confira o cabo HD_AUDIO na borda da placa-mãe.",
  "Teste o fone atrás para descartar defeito nele."
 ]
},
{
 "area": "hw",
 "id": "montagem-segura",
 "titulo": "Antes de abrir o PC: como não queimar peças",
 "img": [
  "estatica",
  "forca"
 ],
 "fonte": "",
 "sintoma": "Vai trocar ou limpar uma peça pela primeira vez",
 "causas": [
  "Eletricidade estática e energia ligada são as causas comuns de dano"
 ],
 "passos": [
  "Faça cópia dos seus arquivos.",
  "Desligue, tire o cabo da tomada e segure o botão de ligar por 10 segundos.",
  "Encoste no metal do gabinete antes de pegar cada peça.",
  "Segure placas pelas bordas.",
  "Fotografe os cabos antes de soltar."
 ]
},
{
 "area": "nb",
 "id": "nb-nao-liga",
 "titulo": "Notebook não liga",
 "img": [
  "segurar"
 ],
 "fonte": "delllap",
 "sintoma": "Nenhuma luz ao apertar o botão",
 "causas": [
  "Energia presa",
  "Carregador",
  "Bateria",
  "Memória"
 ],
 "passos": [
  "Tire o carregador e tudo que estiver conectado.",
  "Segure o botão de ligar por 15 a 20 segundos e solte. Não apaga arquivos.",
  "Ligue só o carregador, espere alguns minutos e tente ligar.",
  "Teste outro carregador original, da mesma voltagem e com potência igual ou maior.",
  "Veja se há luz ao apertar Caps Lock. Se houver, o defeito pode ser só na tela."
 ]
},
{
 "area": "nb",
 "id": "nb-tela-preta",
 "titulo": "Notebook liga, mas a tela fica preta",
 "img": [
  "externo",
  "segurar"
 ],
 "fonte": "delllap",
 "sintoma": "Luzes e ventoinha funcionam, sem imagem",
 "causas": [
  "Tela ou cabo dela",
  "Memória",
  "Brilho",
  "Driver"
 ],
 "passos": [
  "Aumente o brilho e aperte Windows + Ctrl + Shift + B.",
  "Ligue em uma TV ou monitor pela HDMI.",
  "Se aparece fora, o defeito está na tela, no cabo dela ou no driver.",
  "Se não aparece em nenhum lugar, faça o reset segurando o botão por 15 a 20 segundos.",
  "Reencaixe a memória, se o modelo permitir abrir."
 ]
},
{
 "area": "nb",
 "id": "nb-nao-carrega",
 "titulo": "Bateria não carrega",
 "img": [
  "segurar",
  "forca"
 ],
 "fonte": "hpbat",
 "sintoma": "\"Conectado, não está carregando\" ou porcentagem parada",
 "causas": [
  "Limite de carga ligado",
  "Carregador fraco",
  "Energia presa",
  "Bateria gasta"
 ],
 "passos": [
  "Veja no programa do fabricante se há limite de carga em 60% ou 80%. Pode ser proposital.",
  "Limpe a entrada e teste outro carregador original.",
  "Desligue, tire o carregador e segure o botão por uns 25 segundos.",
  "No Gerenciador de Dispositivos, em Baterias, desinstale o item \"Bateria de Método de Controle Compatível com ACPI\" e reinicie.",
  "Atualize a BIOS pelo site do fabricante."
 ]
},
{
 "area": "nb",
 "id": "nb-bateria-dura-pouco",
 "titulo": "Bateria dura pouco",
 "img": [
  "tarefas",
  "vent"
 ],
 "fonte": "dellsw",
 "sintoma": "Descarrega em uma ou duas horas",
 "causas": [
  "Desgaste natural",
  "Brilho alto",
  "Programas pesados"
 ],
 "passos": [
  "Gere o relatório de saúde da bateria.",
  {
   "cmd": "powercfg /batteryreport",
   "serve": "cria uma página com a capacidade original e a atual"
  },
  "Compare \"Design Capacity\" com \"Full Charge Capacity\". Quanto menor a segunda, mais gasta está.",
  "Reduza o brilho e ligue a economia de energia.",
  "Feche programas que usam muito processador.",
  "Com capacidade muito baixa, troque a bateria."
 ]
},
{
 "area": "nb",
 "id": "nb-bateria-inchada",
 "titulo": "Bateria inchada",
 "img": [
  "inchada"
 ],
 "fonte": "dellsw",
 "sintoma": "Tampa abrindo, touchpad levantado, base torta",
 "causas": [
  "Bateria com defeito ou no fim da vida"
 ],
 "passos": [
  "Pare de usar agora e desligue.",
  "Tire o carregador e não carregue mais.",
  "Não fure, não aperte e não tente arrancar a bateria.",
  "Deixe longe de calor e de coisas que pegam fogo.",
  "Leve à assistência e descarte em ponto de coleta de baterias."
 ],
 "aviso": "Bateria de lítio inchada pode pegar fogo. Não adie."
},
{
 "area": "nb",
 "id": "nb-esquenta",
 "titulo": "Notebook esquenta muito",
 "img": [
  "vent",
  "cooler"
 ],
 "fonte": "hpfan",
 "sintoma": "Base muito quente, ventoinha alta, lentidão",
 "causas": [
  "Saída de ar tampada",
  "Poeira",
  "Pasta seca",
  "Programa pesado"
 ],
 "passos": [
  "Use em mesa firme, nunca em cama ou almofada.",
  "Com o aparelho desligado, limpe as entradas de ar.",
  "Veja no Gerenciador de Tarefas quem usa o processador.",
  "Escolha um perfil de energia mais leve.",
  "Se tem mais de dois anos de uso pesado, considere limpeza interna e pasta nova."
 ]
},
{
 "area": "nb",
 "id": "nb-ventoinha",
 "titulo": "Ventoinha do notebook sempre alta",
 "img": [
  "vent",
  "tarefas"
 ],
 "fonte": "hpfan",
 "sintoma": "Barulho constante, mesmo parado",
 "causas": [
  "Poeira",
  "Processo travado",
  "Perfil de desempenho"
 ],
 "passos": [
  "É normal girar alto por alguns segundos ao ligar.",
  "Limpe as saídas de ar.",
  "Feche processos suspeitos no Gerenciador de Tarefas.",
  "Mude o perfil para silencioso ou equilibrado.",
  "Atualize a BIOS."
 ]
},
{
 "area": "nb",
 "id": "nb-teclado",
 "titulo": "Teclas do notebook falham",
 "img": [
  "teclado"
 ],
 "fonte": "teclado",
 "sintoma": "Teclas não respondem, repetem ou trocam letras",
 "causas": [
  "Sujeira",
  "Líquido",
  "Idioma do teclado",
  "Defeito"
 ],
 "passos": [
  "Se letras saem trocadas, troque o idioma do teclado para Português (ABNT2) nas configurações.",
  "Desligue e sopre ar entre as teclas em vários ângulos.",
  "Teste um teclado USB. Se funcionar, o defeito é do teclado interno.",
  "Se números saem no lugar de letras, desligue o Num Lock."
 ]
},
{
 "area": "nb",
 "id": "nb-touchpad",
 "titulo": "Touchpad não funciona",
 "img": [
  "dispositivos",
  "teclado"
 ],
 "fonte": "touch",
 "sintoma": "O cursor não se move pelo touchpad",
 "causas": [
  "Desligado por atalho",
  "Driver",
  "Bateria inchada empurrando"
 ],
 "passos": [
  "Procure a tecla Fn com desenho de touchpad.",
  "Em Configurações, Bluetooth e dispositivos, Touchpad, ligue a opção.",
  "Atualize ou reinstale o driver no Gerenciador de Dispositivos.",
  "Se o touchpad está levantado, pare e veja \"Bateria inchada\"."
 ]
},
{
 "area": "nb",
 "id": "nb-liquido",
 "titulo": "Caiu líquido no notebook",
 "img": [
  "segurar",
  "inchada"
 ],
 "fonte": "",
 "sintoma": "Água, café ou suco sobre o teclado",
 "causas": [
  "Curto e corrosão"
 ],
 "passos": [
  "Desligue na hora, segurando o botão. Tire o carregador.",
  "Vire de cabeça para baixo, em forma de tenda, para escorrer.",
  "Não use secador quente nem arroz.",
  "Leve à assistência o quanto antes para limpeza interna, mesmo que pareça seco."
 ],
 "aviso": "Não ligue para \"ver se funciona\". É isso que costuma queimar a placa."
},
{
 "area": "nb",
 "id": "nb-tela-pisca",
 "titulo": "Tela do notebook pisca",
 "img": [
  "externo",
  "dispositivos"
 ],
 "fonte": "blank",
 "sintoma": "Imagem tremendo ou piscando",
 "causas": [
  "Driver",
  "Programa",
  "Cabo da tela"
 ],
 "passos": [
  "Abra o Gerenciador de Tarefas. Se ele também pisca, o suspeito é o driver. Se não pisca, é um programa.",
  "Atualize ou volte a versão do driver de vídeo.",
  "Mova a tampa devagar. Se muda com o movimento, o suspeito é o cabo da tela.",
  "Compare com um monitor externo."
 ]
},
{
 "area": "nb",
 "id": "nb-tela-linhas",
 "titulo": "Linhas ou manchas na tela do notebook",
 "img": [
  "externo"
 ],
 "fonte": "delllap",
 "sintoma": "Faixas coloridas, mancha preta que cresce",
 "causas": [
  "Tela trincada",
  "Cabo",
  "Placa de vídeo"
 ],
 "passos": [
  "Ligue em um monitor externo.",
  "Se o externo está perfeito, é a tela ou o cabo dela.",
  "Se as linhas aparecem nos dois, o suspeito é o chip de vídeo.",
  "Para comprar uma tela, use o código da peça que está atrás dela."
 ]
},
{
 "area": "nb",
 "id": "nb-dobradica",
 "titulo": "Dobradiça quebrada ou dura",
 "img": [
  "backup"
 ],
 "fonte": "",
 "sintoma": "Estalo ao abrir, tampa separando",
 "causas": [
  "Parafuso solto ou plástico quebrado"
 ],
 "passos": [
  "Pare de abrir e fechar: o esforço pode cortar o cabo da tela.",
  "Faça cópia dos arquivos.",
  "Leve para trocar ou reforçar a base da dobradiça.",
  "Até lá, use aberto em uma posição e com monitor externo."
 ]
},
{
 "area": "nb",
 "id": "nb-camera",
 "titulo": "Câmera não funciona",
 "img": [
  "camera",
  "dispositivos"
 ],
 "fonte": "camera",
 "sintoma": "Imagem preta ou \"nenhuma câmera encontrada\"",
 "causas": [
  "Tampa fechada",
  "Tecla de privacidade",
  "Permissão",
  "Driver"
 ],
 "passos": [
  "Abra a tampinha e procure uma tecla com desenho de câmera.",
  "Em Configurações, Privacidade e segurança, Câmera, libere o acesso.",
  "Feche outros programas que usam a câmera.",
  "No Gerenciador de Dispositivos, desinstale a câmera e procure alterações de hardware."
 ]
},
{
 "area": "nb",
 "id": "nb-microfone",
 "titulo": "Microfone não funciona",
 "img": [
  "som",
  "camera"
 ],
 "fonte": "sound",
 "sintoma": "Ninguém ouve você",
 "causas": [
  "Permissão",
  "Entrada errada",
  "Mudo"
 ],
 "passos": [
  "Em Privacidade e segurança, Microfone, libere o acesso.",
  "Em Som, Entrada, escolha o microfone certo e fale: a barra deve mexer.",
  "Confira o botão de mudo do fone e do programa.",
  "Atualize o driver de áudio."
 ]
},
{
 "area": "nb",
 "id": "nb-lento-tomada",
 "titulo": "Fica lento só na bateria",
 "img": [
  "tarefas",
  "forca"
 ],
 "fonte": "perf",
 "sintoma": "Rápido na tomada, lento fora dela",
 "causas": [
  "Economia de energia"
 ],
 "passos": [
  "Isso é esperado em parte: o sistema reduz a potência para durar mais.",
  "Mude o modo de energia para Melhor desempenho quando precisar.",
  "Para jogos, use sempre na tomada com o carregador original."
 ]
},
{
 "area": "nb",
 "id": "nb-carregador",
 "titulo": "Como escolher outro carregador",
 "img": [
  "forca"
 ],
 "fonte": "hpbat",
 "sintoma": "O original quebrou ou se perdeu",
 "causas": [
  "Voltagem ou potência errada causam falha e risco"
 ],
 "passos": [
  "Leia a etiqueta do original: voltagem (V) deve ser igual.",
  "A corrente (A) ou potência (W) deve ser igual ou maior.",
  "Confira o formato do plugue e a polaridade.",
  "Em USB-C, o carregador precisa ser Power Delivery com a potência pedida pelo notebook."
 ]
},
{
 "area": "nb",
 "id": "nb-upgrade",
 "titulo": "Colocar SSD ou memória no notebook",
 "img": [
  "m2",
  "ram"
 ],
 "fonte": "crucial",
 "sintoma": "Quer deixar o notebook mais rápido",
 "causas": [
  "Disco HD e pouca memória são os limites comuns"
 ],
 "passos": [
  "Procure o modelo exato no site do fabricante e veja tipo e limite de memória e disco.",
  "Confirme se a memória não é soldada.",
  "Faça cópia dos arquivos.",
  "Desligue, tire o carregador e desconecte a bateria interna antes de mexer.",
  "Encaixe o SSD inclinado, abaixe e parafuse."
 ]
},
{
 "area": "win",
 "id": "tela-azul",
 "titulo": "Tela azul (ou preta) com código de erro",
 "img": [
  "seguro",
  "dispositivos"
 ],
 "fonte": "bsod",
 "sintoma": "\"Seu dispositivo teve um problema e precisa ser reiniciado\"",
 "causas": [
  "Driver",
  "Peça nova",
  "Memória",
  "Arquivos do sistema"
 ],
 "passos": [
  "Anote o código, como MEMORY_MANAGEMENT.",
  "Tire qualquer peça ou aparelho novo e reinicie.",
  "Se não entra, use o Modo Seguro.",
  "Volte ou atualize o driver mexido por último.",
  "Repare os arquivos do sistema.",
  {
   "cmd": "DISM /Online /Cleanup-Image /RestoreHealth",
   "serve": "conserta a base de arquivos do Windows"
  },
  {
   "cmd": "sfc /scannow",
   "serve": "verifica e troca arquivos do sistema danificados"
  }
 ],
 "depois": "Se os códigos mudam a cada vez, teste a memória."
},
{
 "area": "win",
 "id": "bsod-memory",
 "titulo": "MEMORY_MANAGEMENT",
 "img": [
  "ram",
  "termwin"
 ],
 "fonte": "stop",
 "sintoma": "Tela azul com esse código",
 "causas": [
  "Memória com defeito ou instável",
  "Às vezes driver"
 ],
 "passos": [
  "Desligue XMP/EXPO e overclock na BIOS.",
  {
   "cmd": "mdsched.exe",
   "serve": "testa a memória ao reiniciar"
  },
  "Reencaixe os pentes e teste um por vez.",
  "Atualize drivers e BIOS."
 ]
},
{
 "area": "win",
 "id": "bsod-inaccessible",
 "titulo": "INACCESSIBLE_BOOT_DEVICE",
 "img": [
  "bios",
  "recuperacao"
 ],
 "fonte": "stop",
 "sintoma": "Tela azul ao iniciar, muitas vezes após atualização ou mudança na BIOS",
 "causas": [
  "Windows não consegue ler o disco",
  "Modo SATA alterado",
  "Driver de disco"
 ],
 "passos": [
  "Se você mudou algo na BIOS (AHCI, RAID, VMD), volte como estava.",
  "Confira cabos ou encaixe do SSD.",
  "Na recuperação, use Desinstalar Atualizações.",
  "Depois tente o Reparo de Inicialização."
 ]
},
{
 "area": "win",
 "id": "bsod-kmode",
 "titulo": "KMODE_EXCEPTION_NOT_HANDLED",
 "img": [
  "seguro",
  "dispositivos"
 ],
 "fonte": "stop",
 "sintoma": "Tela azul com esse código",
 "causas": [
  "Driver com defeito ou incompatível"
 ],
 "passos": [
  "Se o erro mostra um arquivo .sys, pesquise a qual programa ele pertence.",
  "Entre no Modo Seguro.",
  "Desinstale ou desative o driver instalado por último.",
  "Atualize o Windows e a BIOS."
 ]
},
{
 "area": "win",
 "id": "bsod-critical",
 "titulo": "CRITICAL_PROCESS_DIED",
 "img": [
  "seguro",
  "termwin"
 ],
 "fonte": "bsod",
 "sintoma": "Tela azul com esse código",
 "causas": [
  "Arquivo do sistema danificado",
  "Driver",
  "Disco com defeito"
 ],
 "passos": [
  "Entre no Modo Seguro.",
  {
   "cmd": "DISM /Online /Cleanup-Image /RestoreHealth",
   "serve": "conserta a base de arquivos do Windows"
  },
  {
   "cmd": "sfc /scannow",
   "serve": "troca arquivos do sistema danificados"
  },
  {
   "cmd": "chkdsk C: /scan",
   "serve": "procura erros no disco sem reiniciar"
  },
  "Desinstale programas e atualizações recentes."
 ]
},
{
 "area": "win",
 "id": "win-nao-inicia",
 "titulo": "Windows não inicia",
 "img": [
  "recuperacao",
  "seguro"
 ],
 "fonte": "blank",
 "sintoma": "Fica no logo, reinicia ou mostra erro",
 "causas": [
  "Atualização",
  "Driver",
  "Arquivos de inicialização",
  "Disco"
 ],
 "passos": [
  "Desconecte tudo que é USB, menos teclado e mouse.",
  "Force a recuperação: quando aparecer o logo, desligue segurando o botão. Repita 2 ou 3 vezes.",
  "Vá em Solução de Problemas, Opções avançadas, Reparo de Inicialização.",
  "Se falhar, tente Restauração do Sistema.",
  "Depois, Desinstalar Atualizações ou Modo Seguro."
 ],
 "depois": "Último passo: \"Restaurar este PC\" mantendo os arquivos. Faça cópia antes."
},
{
 "area": "win",
 "id": "erro-bcd",
 "titulo": "Erro 0xc000000f ou 0xc000014c (BCD)",
 "img": [
  "recuperacao",
  "pendrive"
 ],
 "fonte": "bcd",
 "sintoma": "\"Seu PC precisa ser reparado\"",
 "causas": [
  "Dados de inicialização corrompidos ou disco não encontrado"
 ],
 "passos": [
  "Confira na BIOS se o disco aparece. Se não aparece, o problema é o disco.",
  "Crie um pendrive de instalação do Windows em outro PC e inicie por ele.",
  "Escolha Reparar o computador, Reparo de Inicialização.",
  "Se não resolver, abra o Prompt de Comando da recuperação.",
  {
   "cmd": "bootrec /scanos",
   "serve": "procura instalações do Windows"
  },
  {
   "cmd": "bootrec /rebuildbcd",
   "serve": "recria a lista de inicialização"
  }
 ],
 "aviso": "Na recuperação, a letra do disco do Windows pode não ser C:. Confira antes de rodar qualquer comando que grave."
},
{
 "area": "win",
 "id": "modo-seguro",
 "titulo": "Como entrar no Modo Seguro",
 "img": [
  "seguro",
  "recuperacao"
 ],
 "fonte": "bsod",
 "sintoma": "Precisa abrir o Windows só com o básico",
 "causas": [
  "Serve para remover driver ou programa que trava o sistema"
 ],
 "passos": [
  "Segure Shift e clique em Reiniciar.",
  "Vá em Solução de Problemas, Opções avançadas, Configurações de Inicialização, Reiniciar.",
  "Aperte 4 ou F4. Use 5 ou F5 se precisar de internet.",
  "Para sair, reinicie normalmente."
 ],
 "aviso": "Se o disco usa BitLocker, será pedida a chave de recuperação da sua conta Microsoft."
},
{
 "area": "win",
 "id": "bitlocker",
 "titulo": "Pede chave do BitLocker",
 "img": [
  "bios",
  "recuperacao"
 ],
 "fonte": "",
 "sintoma": "Tela azul pedindo 48 números",
 "causas": [
  "Mudança na BIOS, peça trocada ou atualização de firmware"
 ],
 "passos": [
  "Em outro aparelho, entre em account.microsoft.com/devices/recoverykey com a sua conta.",
  "Compare o ID da chave na tela com o da lista e digite os 48 números.",
  "Em PC de empresa ou escola, peça ao suporte.",
  "Se mudou algo na BIOS, desfaça e reinicie."
 ],
 "aviso": "Sem a chave, os dados não podem ser recuperados. Guarde uma cópia dela."
},
{
 "area": "win",
 "id": "tela-preta-win",
 "titulo": "Tela preta depois do login",
 "img": [
  "tarefas",
  "seguro"
 ],
 "fonte": "blank",
 "sintoma": "Só o cursor aparece",
 "causas": [
  "Explorer travado",
  "Driver de vídeo",
  "Atualização"
 ],
 "passos": [
  "Aperte Windows + Ctrl + Shift + B para reiniciar o vídeo.",
  "Aperte Ctrl + Shift + Esc. Em Executar nova tarefa, digite `explorer.exe`.",
  "Desconecte monitores extras.",
  "Se não funcionar, entre no Modo Seguro e volte o driver de vídeo."
 ]
},
{
 "area": "win",
 "id": "win-lento",
 "titulo": "Windows lento",
 "img": [
  "tarefas",
  "disco"
 ],
 "fonte": "perf",
 "sintoma": "Tudo demora para abrir",
 "causas": [
  "Muitos programas ao iniciar",
  "Disco cheio",
  "HD antigo",
  "Pouca memória"
 ],
 "passos": [
  "Reinicie. Desligar pode não ser o mesmo, por causa da Inicialização Rápida.",
  "No Gerenciador de Tarefas, veja o que está perto de 100%.",
  "Na aba Aplicativos de inicialização, desative o que não usa.",
  "Libere espaço no disco.",
  "Verifique vírus com a Segurança do Windows."
 ],
 "depois": "Se o sistema está em um HD, trocar por SSD costuma ser a maior melhora."
},
{
 "area": "win",
 "id": "disco-100",
 "titulo": "Disco em 100% no Gerenciador de Tarefas",
 "img": [
  "tarefas",
  "sata"
 ],
 "fonte": "perf",
 "sintoma": "PC travando com o disco no máximo",
 "causas": [
  "HD lento",
  "Atualização em andamento",
  "Disco com defeito"
 ],
 "passos": [
  "Clique na coluna Disco e veja qual programa usa mais.",
  "Se for o Windows Update, deixe terminar.",
  "Feche ou desinstale o programa que abusa.",
  {
   "cmd": "chkdsk C: /scan",
   "serve": "procura erros no disco"
  },
  "Veja a saúde do disco. HD em 100% parado costuma pedir troca por SSD."
 ]
},
{
 "area": "win",
 "id": "cpu-alta",
 "titulo": "Processador em 100%",
 "img": [
  "tarefas"
 ],
 "fonte": "perf",
 "sintoma": "Ventoinha alta e tudo lento",
 "causas": [
  "Programa travado",
  "Atualização",
  "Vírus",
  "Navegador"
 ],
 "passos": [
  "Ordene pela coluna CPU e veja o primeiro da lista.",
  "Finalize se for um programa seu, não um processo do Windows.",
  "Rode uma verificação completa da Segurança do Windows.",
  "Atualize o programa e os drivers."
 ]
},
{
 "area": "win",
 "id": "memoria-cheia",
 "titulo": "Memória RAM sempre cheia",
 "img": [
  "tarefas",
  "ram"
 ],
 "fonte": "perf",
 "sintoma": "Uso acima de 90%, programas fechando",
 "causas": [
  "Muitas abas e programas",
  "Pouca memória instalada"
 ],
 "passos": [
  "Ordene pela coluna Memória.",
  "Feche abas e tire programas da inicialização.",
  "Ter uso alto sem lentidão é normal: o Windows usa memória livre como cache.",
  "Se vive cheia e lenta, coloque mais memória."
 ]
},
{
 "area": "win",
 "id": "disco-cheio",
 "titulo": "Disco C: cheio",
 "img": [
  "disco",
  "backup"
 ],
 "fonte": "espaco",
 "sintoma": "Aviso vermelho, atualização que não instala",
 "causas": [
  "Temporários",
  "Downloads",
  "Versão antiga do Windows"
 ],
 "passos": [
  "Abra Configurações, Sistema, Armazenamento, Recomendações de limpeza.",
  "Ligue o Sensor de Armazenamento.",
  "Esvazie a Lixeira e revise Downloads.",
  "Mova fotos e vídeos para outro disco."
 ],
 "aviso": "A \"instalação anterior do Windows\" pode ser apagada, mas depois não dá para voltar à versão antiga."
},
{
 "area": "win",
 "id": "update-falha",
 "titulo": "Windows Update não instala",
 "img": [
  "update",
  "termwin"
 ],
 "fonte": "wu",
 "sintoma": "Erro como 0x80070005 ou 0x800f081f, ou parado em uma porcentagem",
 "causas": [
  "Arquivos de atualização corrompidos",
  "Falta de espaço"
 ],
 "passos": [
  "Reinicie e tente de novo. Confira o espaço livre.",
  "Rode o solucionador: Configurações, Sistema, Solução de Problemas, Windows Update.",
  "Abra o Prompt como administrador e renove as pastas de atualização.",
  {
   "cmd": "net stop wuauserv",
   "serve": "para o serviço de atualização"
  },
  {
   "cmd": "net stop bits",
   "serve": "para o serviço de download"
  },
  {
   "cmd": "net stop cryptSvc",
   "serve": "para o serviço que confere assinaturas"
  },
  {
   "cmd": "ren %windir%\\SoftwareDistribution SoftwareDistribution.old",
   "serve": "guarda a pasta antiga de atualizações"
  },
  {
   "cmd": "ren %windir%\\System32\\catroot2 catroot2.old",
   "serve": "guarda a pasta antiga de assinaturas"
  },
  {
   "cmd": "net start cryptSvc",
   "serve": "liga de novo o serviço de assinaturas"
  },
  {
   "cmd": "net start bits",
   "serve": "liga de novo o serviço de download"
  },
  {
   "cmd": "net start wuauserv",
   "serve": "liga de novo o serviço de atualização"
  }
 ]
},
{
 "area": "win",
 "id": "update-quebrou",
 "titulo": "Problema começou depois de uma atualização",
 "img": [
  "update",
  "recuperacao"
 ],
 "fonte": "stop",
 "sintoma": "Algo parou logo após atualizar",
 "causas": [
  "Atualização ou driver com defeito"
 ],
 "passos": [
  "Em Windows Update, Histórico de atualizações, Desinstalar atualizações.",
  "Remova a mais recente e reinicie.",
  "Se for vídeo, som ou rede, use Reverter Driver no Gerenciador de Dispositivos.",
  "Se não inicia, a opção também existe na recuperação."
 ]
},
{
 "area": "win",
 "id": "arquivos-corrompidos",
 "titulo": "Reparar arquivos do Windows",
 "img": [
  "termwin"
 ],
 "fonte": "sfc",
 "sintoma": "Erros estranhos, menus que não abrem",
 "causas": [
  "Arquivos do sistema danificados"
 ],
 "passos": [
  "Abra o Prompt de Comando como administrador.",
  {
   "cmd": "DISM /Online /Cleanup-Image /RestoreHealth",
   "serve": "baixa e conserta a base de arquivos"
  },
  {
   "cmd": "sfc /scannow",
   "serve": "usa essa base para trocar arquivos danificados"
  },
  "Espere os dois terminarem e reinicie."
 ]
},
{
 "area": "win",
 "id": "menu-iniciar",
 "titulo": "Menu Iniciar ou barra de tarefas não abre",
 "img": [
  "tarefas",
  "termwin"
 ],
 "fonte": "sfc",
 "sintoma": "Clique sem resposta",
 "causas": [
  "Explorer travado",
  "Arquivos danificados",
  "Perfil com defeito"
 ],
 "passos": [
  "Aperte Ctrl + Shift + Esc, ache Windows Explorer e clique em Reiniciar.",
  "Reinicie o PC e instale as atualizações.",
  "Rode DISM e SFC.",
  "Crie outro usuário. Se lá funciona, o defeito está no seu perfil."
 ]
},
{
 "area": "win",
 "id": "programa-trava",
 "titulo": "Programa trava ou não abre",
 "img": [
  "tarefas",
  "update"
 ],
 "fonte": "",
 "sintoma": "\"Não está respondendo\" ou fecha sozinho",
 "causas": [
  "Versão antiga",
  "Arquivo faltando",
  "Conflito"
 ],
 "passos": [
  "Feche pelo Gerenciador de Tarefas e abra de novo.",
  "Atualize ou repare em Aplicativos instalados, Opções avançadas.",
  "Desinstale, reinicie e instale do site oficial.",
  "Teste com o antivírus de terceiros desativado por um momento."
 ]
},
{
 "area": "win",
 "id": "dll-faltando",
 "titulo": "Erro de DLL ausente",
 "img": [
  "update",
  "termwin"
 ],
 "fonte": "sfc",
 "sintoma": "\"VCRUNTIME140.dll não foi encontrado\" e parecidos",
 "causas": [
  "Falta o pacote Visual C++ ou o programa está incompleto"
 ],
 "passos": [
  "Instale o Visual C++ Redistributable (x86 e x64) do site da Microsoft.",
  "Reinstale o programa.",
  "Rode DISM e SFC."
 ],
 "aviso": "Não baixe arquivos .dll soltos de sites. É um jeito comum de pegar vírus."
},
{
 "area": "win",
 "id": "virus",
 "titulo": "Suspeita de vírus",
 "img": [
  "seguro",
  "tarefas"
 ],
 "fonte": "stop",
 "sintoma": "Anúncios, programas estranhos, navegador mudado",
 "causas": [
  "Programa malicioso"
 ],
 "passos": [
  "Desconecte da internet.",
  "Desinstale programas que você não reconhece.",
  "Rode uma verificação completa na Segurança do Windows e depois a verificação offline.",
  "Remova extensões estranhas do navegador.",
  "De outro aparelho limpo, troque suas senhas e ligue a verificação em duas etapas."
 ]
},
{
 "area": "win",
 "id": "ransomware",
 "titulo": "Arquivos bloqueados pedindo resgate",
 "img": [
  "rj45",
  "backup"
 ],
 "fonte": "",
 "sintoma": "Arquivos com extensão estranha e bilhete de cobrança",
 "causas": [
  "Ransomware"
 ],
 "passos": [
  "Tire o cabo de rede e desligue o Wi-Fi na hora.",
  "Não conecte HD externo nem pendrive de cópia.",
  "Fotografe o bilhete e guarde os arquivos bloqueados.",
  "Em outro PC, procure se há ferramenta gratuita em nomoreransom.org.",
  "Formate e recupere da cópia limpa."
 ],
 "aviso": "Pagar não garante a devolução. Em empresa, avise o responsável por TI imediatamente."
},
{
 "area": "win",
 "id": "sem-som",
 "titulo": "Sem som no Windows",
 "img": [
  "som",
  "dispositivos"
 ],
 "fonte": "sound",
 "sintoma": "Nada sai das caixas ou do fone",
 "causas": [
  "Saída errada",
  "Mudo",
  "Driver"
 ],
 "passos": [
  "Clique no alto-falante da barra e escolha a saída certa.",
  "Confira mudo no aparelho, no programa e no teclado.",
  "Teste outra porta e tire o fone.",
  "Em Som, desligue as melhorias de áudio.",
  "Desinstale o driver de áudio e reinicie. O Windows instala de novo."
 ]
},
{
 "area": "win",
 "id": "som-chiando",
 "titulo": "Som chiando ou cortando",
 "img": [
  "som",
  "dispositivos"
 ],
 "fonte": "sound",
 "sintoma": "Estalos e falhas no áudio",
 "causas": [
  "Melhorias",
  "Formato",
  "Driver",
  "Porta USB"
 ],
 "passos": [
  "Desligue as melhorias de áudio.",
  "Troque o formato em Propriedades, Avançado (por exemplo, 16 bits, 48000 Hz).",
  "Use outra porta USB, sem hub.",
  "Atualize o driver de áudio e o de rede."
 ]
},
{
 "area": "win",
 "id": "bluetooth-win",
 "titulo": "Bluetooth não conecta",
 "img": [
  "bluetooth",
  "dispositivos"
 ],
 "fonte": "bt",
 "sintoma": "Aparelho não aparece ou não emparelha",
 "causas": [
  "Desligado",
  "Fora do modo de pareamento",
  "Driver"
 ],
 "passos": [
  "Ligue o Bluetooth e aproxime o aparelho carregado.",
  "Coloque o aparelho em modo de pareamento.",
  "Remova-o da lista e adicione de novo.",
  "Rode o solucionador do Bluetooth no aplicativo Obter Ajuda.",
  "Atualize o driver e desligue totalmente o PC antes de testar."
 ]
},
{
 "area": "win",
 "id": "bluetooth-cai",
 "titulo": "Bluetooth desconecta sozinho",
 "img": [
  "bluetooth",
  "dispositivos"
 ],
 "fonte": "btcai",
 "sintoma": "O fone cai no meio do uso",
 "causas": [
  "Economia de energia",
  "Distância",
  "Driver"
 ],
 "passos": [
  "Desligue a economia de energia.",
  "No Gerenciador de Dispositivos, abra o Bluetooth, Gerenciamento de Energia, e desmarque a opção de desligar para economizar.",
  "Reinicie o Serviço de Suporte a Bluetooth.",
  "Atualize o driver."
 ]
},
{
 "area": "win",
 "id": "bluetooth-sem-som",
 "titulo": "Fone Bluetooth conectado, mas sem som",
 "img": [
  "som",
  "bluetooth"
 ],
 "fonte": "btsom",
 "sintoma": "Conectado e mudo",
 "causas": [
  "Saída errada",
  "Formato"
 ],
 "passos": [
  "Escolha o fone em Som, Saída.",
  "Veja o volume do próprio fone.",
  "Em Propriedades avançadas, use 2 canais, 16 bits, 48000 Hz.",
  "Remova e emparelhe de novo."
 ]
},
{
 "area": "win",
 "id": "driver",
 "titulo": "Como atualizar ou voltar um driver",
 "img": [
  "dispositivos"
 ],
 "fonte": "stop",
 "sintoma": "Triângulo amarelo ou aparelho que parou",
 "causas": [
  "Driver ausente, errado ou com defeito"
 ],
 "passos": [
  "Clique com o botão direito em Iniciar, Gerenciador de Dispositivos.",
  "Clique com o direito no item e escolha Atualizar driver.",
  "Se piorou depois de atualizar: Propriedades, Driver, Reverter Driver.",
  "Se não acha, baixe do site do fabricante do PC ou da peça."
 ],
 "aviso": "Evite programas que prometem atualizar todos os drivers."
},
{
 "area": "win",
 "id": "ativacao",
 "titulo": "Windows não está ativado",
 "img": [
  "update"
 ],
 "fonte": "ativ",
 "sintoma": "Marca d'água na tela, erro 0x803F7001",
 "causas": [
  "Troca de placa-mãe",
  "Chave ausente ou de outra edição"
 ],
 "passos": [
  "Abra Configurações, Sistema, Ativação e veja o erro.",
  "Rode o Solucionador de Problemas de ativação.",
  "Se trocou peças, entre com a mesma conta Microsoft de antes.",
  "Confira se a edição instalada (Home ou Pro) é a da sua licença."
 ]
},
{
 "area": "win",
 "id": "hibernar",
 "titulo": "PC não acorda da suspensão",
 "img": [
  "dispositivos",
  "segurar"
 ],
 "fonte": "blank",
 "sintoma": "Tela preta ao voltar",
 "causas": [
  "Driver de vídeo",
  "Economia de energia",
  "BIOS"
 ],
 "passos": [
  "Aperte uma tecla e espere. Tente Windows + Ctrl + Shift + B.",
  "Force o desligamento, se preciso.",
  "Atualize vídeo, chipset e BIOS.",
  "Desative a Inicialização Rápida para testar.",
  {
   "cmd": "powercfg /h off",
   "serve": "desliga a hibernação e a Inicialização Rápida"
  },
  {
   "cmd": "powercfg /h on",
   "serve": "liga de novo, se não ajudou"
  }
 ]
},
{
 "area": "win",
 "id": "restaurar-pc",
 "titulo": "Restaurar o Windows sem perder arquivos",
 "img": [
  "backup",
  "recuperacao"
 ],
 "fonte": "",
 "sintoma": "Nada mais resolveu",
 "causas": [
  "Sistema muito danificado"
 ],
 "passos": [
  "Faça cópia dos arquivos em outro disco, mesmo escolhendo mantê-los.",
  "Vá em Configurações, Sistema, Recuperação, Restaurar este PC.",
  "Escolha Manter meus arquivos. Os programas serão removidos.",
  "Escolha Download na nuvem se os arquivos locais estão ruins."
 ],
 "aviso": "Para vender o PC, escolha Remover tudo e a limpeza completa da unidade."
},
{
 "area": "win",
 "id": "arquivo-apagado",
 "titulo": "Apaguei um arquivo sem querer",
 "img": [
  "backup",
  "disco"
 ],
 "fonte": "",
 "sintoma": "Arquivo sumiu",
 "causas": [
  "Exclusão, movido ou sincronização"
 ],
 "passos": [
  "Olhe a Lixeira e pesquise pelo nome.",
  "Veja a lixeira do OneDrive ou Google Drive na web.",
  "Clique com o direito na pasta, Restaurar versões anteriores.",
  "Se nada disso, pare de usar o disco e use um programa de recuperação a partir de outro disco."
 ],
 "aviso": "Quanto mais você grava no disco, menor a chance. Em SSD a recuperação costuma falhar por causa do TRIM."
},
{
 "area": "win",
 "id": "hd-externo",
 "titulo": "HD externo ou pendrive não abre",
 "img": [
  "backup",
  "dispositivos"
 ],
 "fonte": "teclado",
 "sintoma": "Não aparece ou pede para formatar",
 "causas": [
  "Cabo",
  "Sem letra",
  "Arquivos corrompidos"
 ],
 "passos": [
  "Teste outra porta, outro cabo e outro PC.",
  {
   "cmd": "diskmgmt.msc",
   "serve": "mostra se o disco existe e tem letra"
  },
  "Se está sem letra, clique com o direito e atribua uma.",
  "Se pede para formatar, não aceite se houver dados. Recupere primeiro."
 ]
},
{
 "area": "win",
 "id": "senha-win",
 "titulo": "Esqueci a senha do Windows",
 "img": [
  "recuperacao"
 ],
 "fonte": "",
 "sintoma": "Não consegue entrar no seu PC",
 "causas": [
  "Senha esquecida"
 ],
 "passos": [
  "Conta Microsoft: redefina em account.live.com/password/reset por outro aparelho.",
  "Conta local: erre a senha e clique em Redefinir senha para responder às perguntas de segurança.",
  "PC do trabalho: peça ao suporte.",
  "Sem nenhuma opção, restaurar o PC é o caminho. Isso pode apagar dados."
 ]
},
{
 "area": "lin",
 "id": "apt-lock",
 "titulo": "apt: não foi possível obter trava",
 "img": [
  "termlinux"
 ],
 "fonte": "dpkg",
 "sintoma": "\"Could not get lock /var/lib/dpkg/lock-frontend\"",
 "causas": [
  "Outro programa está instalando ou atualizando"
 ],
 "passos": [
  "Espere alguns minutos: a atualização automática pode estar rodando.",
  "Feche a loja de aplicativos.",
  {
   "cmd": "sudo fuser -v /var/lib/dpkg/lock-frontend",
   "serve": "mostra qual programa segura a trava"
  },
  {
   "cmd": "sudo dpkg --configure -a",
   "serve": "termina instalações interrompidas"
  }
 ],
 "aviso": "Não apague os arquivos de trava. O próprio projeto dpkg diz que isso nunca é a solução correta."
},
{
 "area": "lin",
 "id": "apt-quebrado",
 "titulo": "Pacotes quebrados no Ubuntu/Debian",
 "img": [
  "termlinux"
 ],
 "fonte": "ubupg",
 "sintoma": "\"Dependências não satisfeitas\"",
 "causas": [
  "Instalação interrompida",
  "Repositório de terceiros"
 ],
 "passos": [
  {
   "cmd": "sudo dpkg --configure -a",
   "serve": "termina de configurar pacotes pendentes"
  },
  {
   "cmd": "sudo apt --fix-broken install",
   "serve": "baixa o que falta e corrige dependências"
  },
  {
   "cmd": "sudo apt update",
   "serve": "atualiza a lista de pacotes"
  },
  {
   "cmd": "sudo apt upgrade",
   "serve": "instala as versões novas"
  },
  "Se um PPA causa o conflito, remova-o em Programas e Atualizações."
 ]
},
{
 "area": "lin",
 "id": "pacman-lock",
 "titulo": "pacman: não foi possível bloquear o banco de dados",
 "img": [
  "termlinux"
 ],
 "fonte": "pacman",
 "sintoma": "\"unable to lock database\"",
 "causas": [
  "Outro pacman aberto ou atualização interrompida"
 ],
 "passos": [
  {
   "cmd": "sudo fuser -v /var/lib/pacman/db.lck",
   "serve": "mostra se algum programa usa a trava"
  },
  "Se aparecer um programa, espere ele terminar.",
  "Só apague a trava se tiver certeza de que nenhum pacman está aberto.",
  {
   "cmd": "sudo rm /var/lib/pacman/db.lck",
   "serve": "apaga a trava que sobrou"
  },
  {
   "cmd": "sudo pacman -Syu",
   "serve": "atualiza o sistema inteiro"
  }
 ]
},
{
 "area": "lin",
 "id": "pacman-assinatura",
 "titulo": "pacman: assinatura inválida ou pacote corrompido",
 "img": [
  "termlinux"
 ],
 "fonte": "sign",
 "sintoma": "\"invalid or corrupted package (PGP signature)\"",
 "causas": [
  "Chaves antigas",
  "Download incompleto",
  "Hora errada"
 ],
 "passos": [
  {
   "cmd": "timedatectl",
   "serve": "mostra se a data e a hora estão certas"
  },
  {
   "cmd": "sudo pacman -Sy archlinux-keyring && sudo pacman -Su",
   "serve": "atualiza as chaves e, em seguida, o sistema todo"
  },
  "Se ainda falhar, apague o pacote citado em /var/cache/pacman/pkg/ e baixe de novo.",
  "Último recurso: recrie as chaves.",
  {
   "cmd": "sudo rm -r /etc/pacman.d/gnupg",
   "serve": "apaga as chaves atuais"
  },
  {
   "cmd": "sudo pacman-key --init",
   "serve": "cria um chaveiro novo"
  },
  {
   "cmd": "sudo pacman-key --populate",
   "serve": "adiciona as chaves padrão"
  }
 ],
 "aviso": "Não desligue a verificação de assinatura para \"resolver\". Em CachyOS e outras derivadas, atualize também o pacote de chaves delas."
},
{
 "area": "lin",
 "id": "grub-sumiu",
 "titulo": "GRUB não aparece ou Windows inicia direto",
 "img": [
  "bios",
  "grub"
 ],
 "fonte": "bootrep",
 "sintoma": "O Linux sumiu depois de instalar ou atualizar o Windows",
 "causas": [
  "Ordem de inicialização trocada ou GRUB apagado"
 ],
 "passos": [
  "Na BIOS, coloque a entrada do Linux (ubuntu, fedora, arch) em primeiro. Muitas vezes só isso resolve.",
  "Se não existe, inicie por um pendrive do Linux.",
  "No Ubuntu e derivados, use o Boot-Repair e escolha Recommended repair.",
  {
   "cmd": "sudo add-apt-repository ppa:yannubuntu/boot-repair",
   "serve": "adiciona a fonte do programa"
  },
  {
   "cmd": "sudo apt update",
   "serve": "atualiza a lista de pacotes"
  },
  {
   "cmd": "sudo apt install -y boot-repair",
   "serve": "instala o reparador"
  },
  {
   "cmd": "boot-repair",
   "serve": "abre o reparador"
  }
 ]
},
{
 "area": "lin",
 "id": "grub-rescue",
 "titulo": "Tela \"grub rescue>\"",
 "img": [
  "grub",
  "pendrive"
 ],
 "fonte": "bootrep",
 "sintoma": "Prompt preto pedindo comando",
 "causas": [
  "Partição do Linux apagada, movida ou mudou de número"
 ],
 "passos": [
  {
   "cmd": "ls",
   "serve": "lista discos e partições"
  },
  "Teste cada uma até ver a pasta /boot/grub. O exemplo usa (hd0,gpt2). Se só existir /grub, tire o /boot do próximo comando.",
  {
   "cmd": "set prefix=(hd0,gpt2)/boot/grub",
   "serve": "diz onde está o GRUB"
  },
  {
   "cmd": "set root=(hd0,gpt2)",
   "serve": "diz qual é a partição"
  },
  {
   "cmd": "insmod normal",
   "serve": "carrega o menu"
  },
  {
   "cmd": "normal",
   "serve": "abre o menu"
  },
  "Quando entrar no sistema, reinstale o GRUB para fixar."
 ]
},
{
 "area": "lin",
 "id": "modo-emergencia",
 "titulo": "Entra em modo de emergência",
 "img": [
  "termlinux",
  "grub"
 ],
 "fonte": "fstab",
 "sintoma": "\"You are in emergency mode\"",
 "causas": [
  "Disco ausente no /etc/fstab",
  "Erro no sistema de arquivos"
 ],
 "passos": [
  {
   "cmd": "journalctl -xb -p err",
   "serve": "mostra os erros desta inicialização"
  },
  "Se cita um disco que você removeu, edite o fstab.",
  {
   "cmd": "sudo nano /etc/fstab",
   "serve": "abre a lista de discos montados ao iniciar"
  },
  "Coloque # no começo da linha desse disco, ou acrescente a opção nofail.",
  {
   "cmd": "systemctl reboot",
   "serve": "reinicia"
  }
 ]
},
{
 "area": "lin",
 "id": "fsck",
 "titulo": "Erros no sistema de arquivos",
 "img": [
  "pendrive",
  "termlinux"
 ],
 "fonte": "fsck",
 "sintoma": "\"UNEXPECTED INCONSISTENCY; RUN fsck MANUALLY\"",
 "causas": [
  "Queda de energia ou disco com defeito"
 ],
 "passos": [
  "Inicie por um pendrive do Linux, para o disco não estar em uso.",
  {
   "cmd": "lsblk -f",
   "serve": "lista os discos e o tipo de cada partição"
  },
  {
   "cmd": "sudo fsck -f /dev/sdXn",
   "serve": "confere e corrige a partição ext4; troque sdXn pela sua"
  },
  "Para Btrfs, não use fsck. Procure `btrfs scrub` na documentação."
 ],
 "aviso": "Nunca rode fsck em partição montada. Isso pode destruir os dados."
},
{
 "area": "lin",
 "id": "nvidia-preta",
 "titulo": "Tela preta com NVIDIA no Linux",
 "img": [
  "grub",
  "termlinux"
 ],
 "fonte": "nvidia",
 "sintoma": "Trava antes do login depois de instalar ou atualizar o driver",
 "causas": [
  "Driver incompatível com o kernel",
  "Modo de vídeo"
 ],
 "passos": [
  "No GRUB, aperte E, ache a linha que começa com linux e acrescente `nomodeset` no fim. Aperte Ctrl + X.",
  "Isso vale só para esta inicialização e serve para entrar e corrigir.",
  "Reinstale o driver da sua distribuição e atualize o sistema inteiro.",
  {
   "cmd": "cat /sys/module/nvidia_drm/parameters/modeset",
   "serve": "deve mostrar Y para o Wayland funcionar"
  },
  "Se tem outro kernel (LTS), escolha-o em Opções avançadas."
 ]
},
{
 "area": "lin",
 "id": "linux-sem-som",
 "titulo": "Sem som no Linux (PipeWire)",
 "img": [
  "termlinux",
  "som"
 ],
 "fonte": "fedsom",
 "sintoma": "Nada sai, ou só o dispositivo fictício aparece",
 "causas": [
  "Saída errada",
  "Serviço parado",
  "Driver"
 ],
 "passos": [
  "Escolha a saída certa nas configurações de som ou no pavucontrol.",
  {
   "cmd": "systemctl --user status pipewire wireplumber",
   "serve": "mostra se o som está rodando"
  },
  {
   "cmd": "systemctl --user restart pipewire pipewire-pulse wireplumber",
   "serve": "reinicia o som"
  },
  "Veja se o canal não está em mudo.",
  {
   "cmd": "alsamixer",
   "serve": "abre o volume da placa; MM quer dizer mudo e a tecla M muda isso"
  }
 ]
},
{
 "area": "lin",
 "id": "linux-wifi",
 "titulo": "Wi-Fi não funciona no Linux",
 "img": [
  "termlinux",
  "wifi"
 ],
 "fonte": "wireless",
 "sintoma": "Não mostra redes ou não há placa",
 "causas": [
  "Bloqueio",
  "Firmware ausente",
  "Driver"
 ],
 "passos": [
  {
   "cmd": "rfkill list",
   "serve": "mostra se o Wi-Fi está bloqueado"
  },
  {
   "cmd": "rfkill unblock wifi",
   "serve": "remove o bloqueio por software"
  },
  {
   "cmd": "sudo dmesg | grep -i firmware",
   "serve": "mostra se falta arquivo da placa"
  },
  {
   "cmd": "lspci -k | grep -A3 -i network",
   "serve": "mostra a placa e o driver em uso"
  },
  "Com cabo ou celular por USB, instale o pacote linux-firmware e atualize.",
  "Se diz \"Hard blocked: yes\", use a tecla Fn ou o botão do notebook."
 ]
},
{
 "area": "lin",
 "id": "linux-bluetooth",
 "titulo": "Bluetooth não funciona no Linux",
 "img": [
  "bluetooth",
  "termlinux"
 ],
 "fonte": "btlin",
 "sintoma": "Não liga ou não encontra aparelhos",
 "causas": [
  "Bloqueio ou serviço parado"
 ],
 "passos": [
  {
   "cmd": "rfkill unblock bluetooth",
   "serve": "remove o bloqueio"
  },
  {
   "cmd": "sudo systemctl enable --now bluetooth",
   "serve": "liga o serviço agora e nas próximas vezes"
  },
  {
   "cmd": "bluetoothctl",
   "serve": "abre o controle; dentro dele use scan on, pair e connect"
  },
  "Remova o aparelho e emparelhe de novo se ele conectava antes."
 ]
},
{
 "area": "lin",
 "id": "linux-disco-cheio",
 "titulo": "Disco cheio no Linux",
 "img": [
  "termlinux",
  "disco"
 ],
 "fonte": "",
 "sintoma": "\"No space left on device\"",
 "causas": [
  "Cache de pacotes",
  "Registros",
  "Docker",
  "Downloads"
 ],
 "passos": [
  {
   "cmd": "df -h",
   "serve": "mostra o espaço de cada partição"
  },
  {
   "cmd": "sudo du -xh / --max-depth=2 | sort -h | tail -20",
   "serve": "lista as 20 maiores pastas"
  },
  {
   "cmd": "sudo journalctl --vacuum-size=200M",
   "serve": "reduz os registros para 200 MB"
  },
  {
   "cmd": "sudo apt clean",
   "serve": "limpa o cache de pacotes no Ubuntu/Debian"
  },
  {
   "cmd": "sudo paccache -r",
   "serve": "no Arch, guarda só as 3 últimas versões (pacote pacman-contrib)"
  },
  {
   "cmd": "df -i",
   "serve": "mostra se acabaram os inodes, quando há espaço mas dá erro"
  }
 ]
},
{
 "area": "lin",
 "id": "hora-dual",
 "titulo": "Hora errada com Windows e Linux juntos",
 "img": [
  "termlinux",
  "termwin"
 ],
 "fonte": "hora",
 "sintoma": "Ao trocar de sistema, o relógio muda algumas horas",
 "causas": [
  "O Windows guarda a hora local",
  "O Linux guarda em UTC"
 ],
 "passos": [
  "O recomendado é fazer o Windows usar UTC. No Prompt como administrador:",
  {
   "cmd": "reg add \"HKEY_LOCAL_MACHINE\\System\\CurrentControlSet\\Control\\TimeZoneInformation\" /v RealTimeIsUniversal /d 1 /t REG_DWORD /f",
   "serve": "faz o Windows ler o relógio em UTC"
  },
  "Reinicie nos dois sistemas e confira.",
  {
   "cmd": "timedatectl",
   "serve": "no Linux, mostra a hora e o fuso"
  }
 ]
},
{
 "area": "lin",
 "id": "ntfs-leitura",
 "titulo": "Partição do Windows só abre como leitura",
 "img": [
  "termlinux",
  "termwin"
 ],
 "fonte": "ntfs",
 "sintoma": "Não consegue gravar no disco do Windows pelo Linux",
 "causas": [
  "Inicialização Rápida ou hibernação do Windows",
  "Erros na partição"
 ],
 "passos": [
  "Inicie o Windows e abra o Prompt como administrador.",
  {
   "cmd": "powercfg /h off",
   "serve": "desliga a hibernação e a Inicialização Rápida"
  },
  {
   "cmd": "chkdsk D: /f",
   "serve": "corrige erros; troque D: pela letra certa"
  },
  "Desligue o Windows por completo e volte ao Linux."
 ],
 "aviso": "Não force a gravação em partição hibernada: pode perder dados."
},
{
 "area": "lin",
 "id": "permissao",
 "titulo": "\"Permissão negada\"",
 "img": [
  "termlinux"
 ],
 "fonte": "",
 "sintoma": "Não consegue abrir, gravar ou executar",
 "causas": [
  "Arquivo de outro usuário ou sem permissão de execução"
 ],
 "passos": [
  {
   "cmd": "ls -l arquivo",
   "serve": "mostra dono e permissões"
  },
  {
   "cmd": "chmod +x script.sh",
   "serve": "permite executar o script"
  },
  {
   "cmd": "sudo chown -R $USER:$USER ~/pasta",
   "serve": "devolve a pasta para o seu usuário"
  }
 ],
 "aviso": "Evite chmod 777 e nunca mude permissões de pastas do sistema, como /usr ou /etc."
},
{
 "area": "lin",
 "id": "comando-nao-encontrado",
 "titulo": "\"Comando não encontrado\"",
 "img": [
  "termlinux"
 ],
 "fonte": "",
 "sintoma": "command not found",
 "causas": [
  "Programa não instalado ou fora do PATH"
 ],
 "passos": [
  "Confira a escrita. Maiúsculas e minúsculas fazem diferença.",
  {
   "cmd": "which nome",
   "serve": "mostra onde o programa está"
  },
  {
   "cmd": "apt search nome",
   "serve": "procura no Ubuntu/Debian"
  },
  {
   "cmd": "pacman -Ss nome",
   "serve": "procura no Arch"
  },
  {
   "cmd": "echo $PATH",
   "serve": "mostra as pastas onde o sistema procura"
  }
 ]
},
{
 "area": "lin",
 "id": "linux-congelou",
 "titulo": "Linux travou",
 "img": [
  "termlinux"
 ],
 "fonte": "",
 "sintoma": "Nada responde",
 "causas": [
  "Memória cheia",
  "Driver de vídeo",
  "Programa"
 ],
 "passos": [
  "Tente Ctrl + Alt + F3 para abrir um terminal e entrar com seu usuário.",
  {
   "cmd": "top",
   "serve": "mostra o que consome mais; q sai"
  },
  {
   "cmd": "kill 1234",
   "serve": "pede para fechar o processo; troque 1234 pelo número dele"
  },
  {
   "cmd": "journalctl -b -1 -p err",
   "serve": "depois de reiniciar, mostra os erros da vez anterior"
  },
  "Se trava por falta de memória, configure swap ou zram."
 ]
},
{
 "area": "lin",
 "id": "esqueci-sudo",
 "titulo": "Esqueci a senha do Linux",
 "img": [
  "grub",
  "termlinux"
 ],
 "fonte": "",
 "sintoma": "Não consegue entrar no seu próprio PC",
 "causas": [
  "Senha esquecida"
 ],
 "passos": [
  "No GRUB, aperte E e acrescente `init=/bin/bash` no fim da linha linux. Aperte Ctrl + X.",
  {
   "cmd": "mount -o remount,rw /",
   "serve": "libera a gravação no disco"
  },
  {
   "cmd": "passwd seu_usuario",
   "serve": "cria a senha nova"
  },
  {
   "cmd": "sync",
   "serve": "grava tudo no disco"
  },
  "Reinicie segurando o botão."
 ],
 "aviso": "Com disco criptografado, você ainda precisa da senha da criptografia."
},
{
 "area": "lin",
 "id": "kernel-antigo",
 "titulo": "Sistema não inicia após atualizar o kernel",
 "img": [
  "grub",
  "pendrive"
 ],
 "fonte": "kernel",
 "sintoma": "Kernel panic ou tela parada",
 "causas": [
  "Kernel novo incompatível ou imagem de inicialização incompleta"
 ],
 "passos": [
  "No GRUB, em Opções avançadas, escolha o kernel anterior ou o LTS.",
  "Entrando, atualize tudo de novo e recrie a imagem.",
  {
   "cmd": "sudo update-initramfs -u -k all",
   "serve": "recria no Ubuntu/Debian"
  },
  {
   "cmd": "sudo mkinitcpio -P",
   "serve": "recria no Arch"
  },
  "Se não há kernel antigo, inicie por um pendrive e use chroot."
 ]
},
{
 "area": "lin",
 "id": "pendrive-linux",
 "titulo": "Criar um pendrive para instalar o sistema",
 "img": [
  "pendrive",
  "bios"
 ],
 "fonte": "",
 "sintoma": "Vai instalar ou recuperar o Linux ou o Windows",
 "causas": [
  "Precisa de um pendrive inicializável"
 ],
 "passos": [
  "Baixe a imagem ISO do site oficial e confira o código SHA256.",
  "Use um pendrive de 8 GB ou mais. Tudo nele será apagado.",
  "Para Linux, grave com Rufus ou balenaEtcher. Para Windows, use o Rufus ou a ferramenta oficial da Microsoft.",
  "Reinicie e abra o menu de inicialização (F12, F11, F9, Esc ou F2, conforme a marca)."
 ]
},
{
 "area": "lin",
 "id": "aplicativo-wine",
 "titulo": "Programa do Windows no Linux",
 "img": [
  "termlinux"
 ],
 "fonte": "",
 "sintoma": "Precisa de um .exe no Linux",
 "causas": [
  "Programas do Windows não rodam direto"
 ],
 "passos": [
  "Procure uma versão nativa ou na web primeiro.",
  "Para jogos na Steam, ligue o Proton em Configurações, Compatibilidade.",
  "Para outros programas, use Wine ou Bottles.",
  "Para o que não funciona, use uma máquina virtual com Windows."
 ],
 "depois": "Alguns jogos online bloqueiam o Linux por causa do anti-cheat. Isso não tem ajuste do seu lado."
},
{
 "area": "rede",
 "id": "sem-internet",
 "titulo": "Sem internet",
 "img": [
  "roteador",
  "rj45"
 ],
 "fonte": "wifi",
 "sintoma": "Conectado, mas nada abre",
 "causas": [
  "Roteador",
  "Operadora",
  "Configuração do PC"
 ],
 "passos": [
  "Teste no celular pelo mesmo Wi-Fi. Se falha também, o problema não é o PC.",
  "Tire o modem e o roteador da tomada por 30 segundos. Ligue primeiro o modem.",
  "Se só o PC falha, esqueça a rede e conecte de novo.",
  "Teste por cabo.",
  "Consulte a operadora sobre queda na região."
 ]
},
{
 "area": "rede",
 "id": "wifi-nao-conecta",
 "titulo": "Wi-Fi não conecta",
 "img": [
  "wifi",
  "termwin"
 ],
 "fonte": "wifi",
 "sintoma": "\"Não é possível conectar a esta rede\"",
 "causas": [
  "Senha",
  "Perfil corrompido",
  "Driver"
 ],
 "passos": [
  "Confira o modo avião e a senha.",
  "Esqueça a rede e conecte de novo.",
  "Reinicie o roteador.",
  "No Prompt como administrador:",
  {
   "cmd": "netsh winsock reset",
   "serve": "restaura a parte do Windows que fala com a rede"
  },
  {
   "cmd": "netsh int ip reset",
   "serve": "restaura as configurações de TCP/IP"
  },
  {
   "cmd": "ipconfig /release",
   "serve": "devolve o endereço atual"
  },
  {
   "cmd": "ipconfig /renew",
   "serve": "pede um endereço novo ao roteador"
  },
  {
   "cmd": "ipconfig /flushdns",
   "serve": "limpa a lista de sites guardada"
  },
  "Reinicie o PC."
 ],
 "depois": "Último passo: Configurações, Rede e Internet, Configurações avançadas, Redefinição de rede. Você terá de digitar as senhas de novo."
},
{
 "area": "rede",
 "id": "wifi-sumiu",
 "titulo": "O Wi-Fi sumiu do PC",
 "img": [
  "dispositivos",
  "segurar"
 ],
 "fonte": "wifi",
 "sintoma": "Não há opção de Wi-Fi",
 "causas": [
  "Placa desligada",
  "Driver ausente"
 ],
 "passos": [
  "Procure o botão ou tecla Fn de Wi-Fi.",
  "Desligue, tire da tomada, segure o botão por 15 segundos e ligue.",
  "No Gerenciador de Dispositivos, em Adaptadores de rede, ative ou reinstale a placa.",
  "Baixe o driver por outro aparelho e leve em um pendrive."
 ]
},
{
 "area": "rede",
 "id": "wifi-lento",
 "titulo": "Wi-Fi lento",
 "img": [
  "wifi",
  "rj45"
 ],
 "fonte": "",
 "sintoma": "Lento longe do roteador ou à noite",
 "causas": [
  "Distância",
  "Paredes",
  "Rede de 2,4 GHz congestionada"
 ],
 "passos": [
  "Teste ao lado do roteador. Se melhora, o problema é sinal.",
  "Coloque o roteador no alto e no centro da casa.",
  "Use a rede de 5 GHz perto e a de 2,4 GHz longe.",
  "Troque o canal do Wi-Fi nas configurações do roteador.",
  "Para jogos e trabalho, use cabo."
 ],
 "depois": "Se por cabo também é lento, fale com a operadora."
},
{
 "area": "rede",
 "id": "wifi-cai",
 "titulo": "Wi-Fi cai toda hora",
 "img": [
  "dispositivos",
  "wifi"
 ],
 "fonte": "wifi",
 "sintoma": "Desconecta e volta",
 "causas": [
  "Economia de energia",
  "Driver",
  "Interferência"
 ],
 "passos": [
  "No Gerenciador de Dispositivos, abra a placa Wi-Fi, Gerenciamento de Energia, e desmarque a opção de desligar para economizar.",
  "Atualize o driver no site do fabricante.",
  "Atualize o roteador.",
  "Veja se cai em outros aparelhos. Se sim, é o roteador."
 ]
},
{
 "area": "rede",
 "id": "dns",
 "titulo": "Site não abre, mas a internet funciona",
 "img": [
  "termwin",
  "roteador"
 ],
 "fonte": "wifi",
 "sintoma": "\"DNS_PROBE_FINISHED\" ou servidor não encontrado",
 "causas": [
  "Servidor DNS com falha ou lista antiga"
 ],
 "passos": [
  {
   "cmd": "ping 1.1.1.1",
   "serve": "se responde, a internet funciona e o problema é DNS"
  },
  {
   "cmd": "ipconfig /flushdns",
   "serve": "limpa a lista guardada no Windows"
  },
  {
   "cmd": "resolvectl flush-caches",
   "serve": "limpa no Linux com systemd-resolved"
  },
  "Troque o DNS para 1.1.1.1 ou 8.8.8.8 nas configurações da rede.",
  "Desligue a VPN e o proxy para testar."
 ]
},
{
 "area": "rede",
 "id": "ip-169",
 "titulo": "Endereço começa com 169.254",
 "img": [
  "rj45",
  "termwin"
 ],
 "fonte": "wifi",
 "sintoma": "\"Rede não identificada\"",
 "causas": [
  "O PC não recebeu endereço do roteador"
 ],
 "passos": [
  {
   "cmd": "ipconfig",
   "serve": "mostra o endereço atual"
  },
  "Reinicie o roteador e reencaixe o cabo.",
  {
   "cmd": "ipconfig /renew",
   "serve": "pede um endereço novo"
  },
  "Confira se o endereço está em Automático (DHCP).",
  "Teste outro cabo e outra porta do roteador."
 ]
},
{
 "area": "rede",
 "id": "ip-conflito",
 "titulo": "Conflito de endereço IP",
 "img": [
  "roteador",
  "termwin"
 ],
 "fonte": "wifi",
 "sintoma": "\"Outro computador nesta rede tem o mesmo endereço IP\"",
 "causas": [
  "Dois aparelhos com o mesmo endereço fixo"
 ],
 "passos": [
  {
   "cmd": "ipconfig /release",
   "serve": "solta o endereço"
  },
  {
   "cmd": "ipconfig /renew",
   "serve": "pede outro"
  },
  "Coloque os dois aparelhos em Automático (DHCP).",
  "Se precisa de endereço fixo, reserve pelo roteador."
 ]
},
{
 "area": "rede",
 "id": "cabo-nao-funciona",
 "titulo": "Cabo de rede não funciona",
 "img": [
  "rj45",
  "dispositivos"
 ],
 "fonte": "wifi",
 "sintoma": "Luz apagada na porta",
 "causas": [
  "Cabo com defeito",
  "Porta",
  "Placa desativada"
 ],
 "passos": [
  "Empurre os dois lados até o clique.",
  "Teste outro cabo e outra porta do roteador.",
  "Veja se a luz acende. Sem luz, o problema é físico.",
  "Ative a placa em Conexões de Rede.",
  {
   "cmd": "ncpa.cpl",
   "serve": "abre as conexões de rede do Windows"
  }
 ]
},
{
 "area": "rede",
 "id": "cabo-100",
 "titulo": "Internet por cabo limitada a 100 Mbps",
 "img": [
  "rj45"
 ],
 "fonte": "",
 "sintoma": "Contratou mais e só chega a cerca de 95",
 "causas": [
  "Cabo ruim ou antigo",
  "Porta de 100 Mbps"
 ],
 "passos": [
  "Use cabo Cat 5e ou melhor. Gigabit precisa dos 8 fios funcionando.",
  "Veja a velocidade da conexão em Configurações, Ethernet.",
  {
   "cmd": "ethtool enp3s0",
   "serve": "no Linux, mostra a velocidade; troque enp3s0 pela sua placa"
  },
  "Confira se o roteador e a placa são Gigabit."
 ]
},
{
 "area": "rede",
 "id": "ping-alto",
 "titulo": "Ping alto em jogos",
 "img": [
  "rj45",
  "tarefas"
 ],
 "fonte": "",
 "sintoma": "Atraso e travadas online",
 "causas": [
  "Wi-Fi",
  "Download em outro aparelho",
  "Servidor distante"
 ],
 "passos": [
  "Use cabo.",
  "Pare downloads e atualizações na casa.",
  {
   "cmd": "ping 192.168.0.1",
   "serve": "testa até o roteador; troque pelo endereço do seu"
  },
  {
   "cmd": "ping 1.1.1.1",
   "serve": "testa até a internet"
  },
  "Se o primeiro já é alto, o problema está na sua rede. Se só o segundo, é a operadora.",
  "Escolha o servidor mais próximo no jogo."
 ]
},
{
 "area": "rede",
 "id": "roteador-painel",
 "titulo": "Como entrar no painel do roteador",
 "img": [
  "roteador",
  "termwin"
 ],
 "fonte": "",
 "sintoma": "Precisa trocar senha ou canal",
 "causas": [
  "O endereço muda conforme a marca"
 ],
 "passos": [
  {
   "cmd": "ipconfig",
   "serve": "o endereço é o \"Gateway Padrão\""
  },
  {
   "cmd": "ip route",
   "serve": "no Linux, é o número depois de \"default via\""
  },
  "Digite esse número no navegador.",
  "Usuário e senha costumam estar na etiqueta do aparelho.",
  "Troque a senha padrão do painel e use WPA2 ou WPA3 no Wi-Fi."
 ]
},
{
 "area": "rede",
 "id": "pasta-rede",
 "titulo": "Não vejo outro PC na rede",
 "img": [
  "wifi",
  "termwin"
 ],
 "fonte": "",
 "sintoma": "Pasta compartilhada não abre",
 "causas": [
  "Rede como pública",
  "Descoberta desligada"
 ],
 "passos": [
  "Os dois PCs precisam estar na mesma rede.",
  "Mude o perfil da rede para Privada.",
  "Ligue Descoberta de rede e Compartilhamento de arquivos.",
  "Tente pelo endereço, digitando \\\\192.168.0.10 no Explorador, com o número do outro PC."
 ],
 "aviso": "Não use perfil Privado em Wi-Fi público."
},
{
 "area": "rede",
 "id": "site-inseguro",
 "titulo": "\"Sua conexão não é particular\"",
 "img": [
  "update",
  "cmos"
 ],
 "fonte": "",
 "sintoma": "Aviso de certificado no navegador",
 "causas": [
  "Data errada",
  "Antivírus",
  "Site com problema"
 ],
 "passos": [
  "Confira data e hora do PC.",
  "Teste em janela anônima e em outro navegador.",
  "Se acontece em um site só, o problema é dele. Não digite senha.",
  "Em Wi-Fi público, abra a página de login da rede."
 ]
},
{
 "area": "imp",
 "id": "imp-offline",
 "titulo": "Impressora aparece offline",
 "img": [
  "fila",
  "wifi"
 ],
 "fonte": "impoff",
 "sintoma": "O PC diz offline, mas ela está ligada",
 "causas": [
  "Rede diferente",
  "Fila presa",
  "Impressora padrão errada"
 ],
 "passos": [
  "Desligue e ligue a impressora e o PC.",
  "Confira se os dois estão na mesma rede Wi-Fi.",
  "Defina-a como padrão.",
  "Na fila, desmarque Usar impressora offline.",
  "Reinicie o serviço Spooler de Impressão."
 ]
},
{
 "area": "imp",
 "id": "imp-fila",
 "titulo": "Documento preso na fila",
 "img": [
  "fila",
  "termwin"
 ],
 "fonte": "impfila",
 "sintoma": "A impressão não sai nem cancela",
 "causas": [
  "Trabalho corrompido no spooler"
 ],
 "passos": [
  "Tente cancelar todos os documentos na fila.",
  "Abra o Prompt como administrador.",
  {
   "cmd": "net stop spooler",
   "serve": "para o serviço de impressão"
  },
  {
   "cmd": "del /Q /F %systemroot%\\System32\\spool\\PRINTERS\\*",
   "serve": "apaga os trabalhos presos"
  },
  {
   "cmd": "net start spooler",
   "serve": "liga o serviço de novo"
  },
  "Imprima de novo."
 ]
},
{
 "area": "imp",
 "id": "imp-spooler",
 "titulo": "Spooler de impressão para sozinho",
 "img": [
  "fila",
  "dispositivos"
 ],
 "fonte": "impspool",
 "sintoma": "\"O serviço de spooler não está em execução\"",
 "causas": [
  "Driver antigo ou em conflito"
 ],
 "passos": [
  "Limpe a fila de impressão.",
  "Aperte Windows + R, digite `services.msc`, ache Spooler de Impressão e clique em Reiniciar.",
  "Remova impressoras e drivers que não usa mais.",
  "Instale o driver atual do site do fabricante."
 ]
},
{
 "area": "imp",
 "id": "imp-nao-encontra",
 "titulo": "Windows não encontra a impressora",
 "img": [
  "wifi",
  "fila"
 ],
 "fonte": "impnf",
 "sintoma": "Não aparece em Adicionar dispositivo",
 "causas": [
  "Rede",
  "Cabo",
  "Driver"
 ],
 "passos": [
  "USB: teste outra porta e outro cabo.",
  "Wi-Fi: imprima a página de rede pela impressora e confira o nome da rede.",
  "Muitas impressoras só usam 2,4 GHz. Conecte-a nessa rede.",
  "Reinicie o Spooler e adicione de novo."
 ]
},
{
 "area": "imp",
 "id": "imp-papel",
 "titulo": "Papel atolado",
 "img": [
  "papel"
 ],
 "fonte": "hpjam",
 "sintoma": "Erro de atolamento, papel preso",
 "causas": [
  "Papel torto, úmido ou restos dentro"
 ],
 "passos": [
  "Desligue e tire da tomada.",
  "Retire a bandeja e puxe o papel devagar, com as duas mãos.",
  "Procure pedacinhos rasgados com uma lanterna.",
  "Confira se o carro de tinta se move livre.",
  "Coloque papel seco e alinhado, sem encher demais."
 ],
 "aviso": "Em impressora a laser, espere esfriar: a parte interna queima."
},
{
 "area": "imp",
 "id": "imp-erro-papel-falso",
 "titulo": "Diz que há papel preso, mas não há",
 "img": [
  "papel"
 ],
 "fonte": "hpjam",
 "sintoma": "Erro continua com tudo limpo",
 "causas": [
  "Sensor sujo",
  "Roletes",
  "Pedaço minúsculo"
 ],
 "passos": [
  "Desligue da tomada por 60 segundos.",
  "Procure restos de papel atrás e embaixo.",
  "Limpe os roletes com pano sem fiapos, levemente úmido, e deixe secar.",
  "Verifique tampas mal fechadas."
 ]
},
{
 "area": "imp",
 "id": "imp-puxa-varias",
 "titulo": "Puxa várias folhas ou nenhuma",
 "img": [
  "papel"
 ],
 "fonte": "hpjam",
 "sintoma": "Folhas grudadas ou bandeja que não puxa",
 "causas": [
  "Papel úmido",
  "Roletes sujos",
  "Bandeja cheia"
 ],
 "passos": [
  "Tire o papel, folheie e alinhe.",
  "Ajuste as guias sem apertar.",
  "Limpe os roletes de borracha.",
  "Troque os roletes se estiverem lisos."
 ]
},
{
 "area": "imp",
 "id": "imp-falhas",
 "titulo": "Impressão com falhas ou listras (jato de tinta)",
 "img": [
  "cabeca"
 ],
 "fonte": "hpq",
 "sintoma": "Linhas brancas, cores faltando",
 "causas": [
  "Bicos entupidos",
  "Pouca tinta"
 ],
 "passos": [
  "Veja o nível de tinta.",
  "Imprima o teste de bicos.",
  "Rode a limpeza da cabeça e compare o teste.",
  "Só repita a limpeza se ainda estiver ruim: ela gasta tinta.",
  "Alinhe a cabeça."
 ],
 "depois": "Se passou semanas parada, deixe descansar algumas horas após a limpeza e teste de novo."
},
{
 "area": "imp",
 "id": "imp-laser-manchas",
 "titulo": "Manchas ou riscos na impressão a laser",
 "img": [
  "cabeca",
  "papel"
 ],
 "fonte": "",
 "sintoma": "Riscos pretos, partes claras ou pontos repetidos",
 "causas": [
  "Toner no fim",
  "Cilindro riscado",
  "Sujeira"
 ],
 "passos": [
  "Tire o toner e balance de leve, na horizontal.",
  "Confira se há vazamento.",
  "Rode a página de limpeza, se houver no menu.",
  "Ponto que se repete na mesma distância indica cilindro com defeito. Troque o toner ou o cilindro."
 ],
 "aviso": "Não aspire toner com aspirador comum. Limpe com pano seco."
},
{
 "area": "imp",
 "id": "imp-cartucho",
 "titulo": "Cartucho não reconhecido",
 "img": [
  "cabeca"
 ],
 "fonte": "hp8600",
 "sintoma": "\"Cartucho incompatível\" ou \"problema no cartucho\"",
 "causas": [
  "Contato sujo",
  "Lacre",
  "Cartucho não original"
 ],
 "passos": [
  "Tire o cartucho e confira se removeu todo o lacre.",
  "Limpe os contatos metálicos com pano sem fiapos.",
  "Encaixe até o clique.",
  "Desligue da tomada por 60 segundos.",
  "Teste outro cartucho do modelo exato."
 ]
},
{
 "area": "imp",
 "id": "imp-em-branco",
 "titulo": "Sai folha em branco",
 "img": [
  "cabeca",
  "fila"
 ],
 "fonte": "hpq",
 "sintoma": "O papel passa, mas nada é impresso",
 "causas": [
  "Tinta ou toner acabou",
  "Bicos entupidos",
  "Lacre"
 ],
 "passos": [
  "Faça uma cópia direto na impressora. Se sai branca, o defeito é nela, não no PC.",
  "Confira lacre e nível.",
  "Rode a limpeza da cabeça.",
  "Se a cópia sai boa, reinstale o driver."
 ]
},
{
 "area": "imp",
 "id": "imp-simbolos",
 "titulo": "Sai texto com símbolos estranhos",
 "img": [
  "fila",
  "dispositivos"
 ],
 "fonte": "impfix",
 "sintoma": "Páginas de códigos sem sentido",
 "causas": [
  "Driver errado",
  "Trabalho corrompido",
  "Cabo"
 ],
 "passos": [
  "Cancele a impressão e limpe a fila.",
  "Reinstale o driver do modelo exato.",
  "Troque o cabo USB.",
  "Em PDF, use a opção Imprimir como imagem."
 ]
},
{
 "area": "imp",
 "id": "imp-scanner",
 "titulo": "Scanner não funciona",
 "img": [
  "dispositivos",
  "wifi"
 ],
 "fonte": "impfix",
 "sintoma": "Imprime, mas não digitaliza",
 "causas": [
  "Falta o programa completo do fabricante"
 ],
 "passos": [
  "Instale o pacote completo do site do fabricante, não só o driver básico.",
  "Teste o aplicativo Digitalizador do Windows.",
  "Reinicie os dois aparelhos.",
  "Em rede, libere o programa no firewall."
 ]
},
{
 "area": "imp",
 "id": "imp-linux",
 "titulo": "Impressora no Linux",
 "img": [
  "termlinux",
  "wifi"
 ],
 "fonte": "",
 "sintoma": "Não aparece ou não imprime",
 "causas": [
  "CUPS parado ou falta de driver"
 ],
 "passos": [
  {
   "cmd": "sudo systemctl enable --now cups",
   "serve": "liga o serviço de impressão"
  },
  {
   "cmd": "lpstat -t",
   "serve": "mostra impressoras e fila"
  },
  "Abra localhost:631 no navegador para adicionar a impressora.",
  "Para HP, instale o pacote hplip. Muitas impressoras novas funcionam sem driver pela rede (IPP Everywhere).",
  {
   "cmd": "cancel -a",
   "serve": "cancela todos os trabalhos"
  }
 ]
}
];
