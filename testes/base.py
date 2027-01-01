"""Roda uma cena de foto com tempo, cursor e cliques controlados e devolve o quadro pintado (antes de virar letra)."""
import http.server, threading, functools, io, base64, os, shutil
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class _Mudo(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

_srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(_Mudo, directory=RAIZ))
threading.Thread(target=_srv.serve_forever, daemon=True).start()
_pw = sync_playwright().start()
_nav = _pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),
                           args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])

JS = """async({arq,cena,ate,cursor,cliques,antes,sintoma})=>{
 const dorme=m=>new Promise(r=>setTimeout(r,m));
 if(arq&&!document.querySelector(`script[src*="cenas/${arq}"]`))await new Promise((r,x)=>{const s=document.createElement('script');s.src='cenas/'+arq+'.js';s.onload=r;s.onerror=()=>x(Error('falta cenas/'+arq+'.js'));document.body.append(s)});
 document.documentElement.classList.add('entrando'); // para o laço do site: quem conta o tempo é o teste
 await dorme(120);
 const c=document.createElement('canvas');c.dataset.foto=cena;c.style.cssText='position:fixed;left:0;top:0;width:720px;height:460px';document.body.append(c);
 await FOTO.prepara(c);const d=FOTO.CENAS[cena];c._t0=0;if(sintoma!=null){FOTO.pc.i=sintoma;FOTO.pc.t0=0}
 const z=c._z,fila=[...cliques].sort((a,b)=>a[0]-b[0]);let ms=0,n=0;
 for(let t=0;t<=ate+1e-6;t+=.04){
  const p=typeof cursor==='object'&&cursor&&t>=(antes||0)?cursor:null;
  c._r=p?[(p[0]-z[2])/z[0],(p[1]-z[3])/z[1]]:null;
  while(fila.length&&fila[0][0]<=t){const[,x,y]=fila.shift();d.clique?.(x,y,t,c)}
  const g=c._s?.getContext('2d');const a=performance.now();
  if(c._s&&d.pinta){g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=c._inv?'#fff':'#000';g.fillRect(0,0,c._s.width,c._s.height);d.pinta(g,c._s.width,c._s.height,t,t,c._i,c);ms+=performance.now()-a;n++}
  else FOTO.pintar(c,t)}
 const g=c._s.getContext('2d'),m=g.getTransform();
 const sujo=[g.globalAlpha!==1&&'globalAlpha',g.globalCompositeOperation!=='source-over'&&'composite',g.filter!=='none'&&'filter',!m.isIdentity&&'transform'].filter(Boolean);
 return{png:c._s.toDataURL().split(',')[1],ms:n?ms/n:0,sujo,temClique:!!d.clique}}"""

class Quadro:
    """px: matriz altura x largura x 3, de 0 a 255. ms: custo medio do pinta."""
    def __init__(s, r):
        s.px = np.asarray(Image.open(io.BytesIO(base64.b64decode(r['png']))).convert('RGB')).astype(float)
        s.ms, s.sujo, s.tem_clique = r['ms'], r['sujo'], r['temClique']
    def corte(s, caixa=(0, 0, 1, 1)):
        h, w = s.px.shape[:2]; x0, y0, x1, y1 = caixa
        return s.px[int(y0*h):int(y1*h), int(x0*w):int(x1*w)]
    def brilho(s, caixa=(0, 0, 1, 1)): return s.corte(caixa).mean() / 255
    def _mask(s, cor, caixa):
        p = s.corte(caixa); r, g, b = p[..., 0], p[..., 1], p[..., 2]
        return (r > b + 41) & (r > g + 41) & (r > 90) if cor == 'vermelho' else (b > r + 51) & (b > 90)
    def fracao(s, cor, caixa=(0, 0, 1, 1)): return s._mask(cor, caixa).mean()
    def centro(s, cor, caixa=(0, 0, 1, 1)):
        y, x = np.nonzero(s._mask(cor, caixa)); h, w = s.px.shape[:2]
        return (x.mean()/w + caixa[0], y.mean()/h + caixa[1]) if len(x) else None
    def dif(s, o, caixa=(0, 0, 1, 1)): return np.abs(s.corte(caixa) - o.corte(caixa)).mean() / 255

def roda(arq, cena, ate, cursor=None, cliques=(), antes=0, reduzido=False, sintoma=None, celular=False):
    """ate: segundos simulados. cursor: (x, y) de 0 a 1 na foto, a partir de `antes` s. cliques: [(t, x, y)]."""
    c = _nav.new_context(locale='pt-BR', viewport={'width': 390, 'height': 844} if celular else {'width': 1440, 'height': 900},
                         reduced_motion='reduce' if reduzido else 'no-preference')
    try:
        g = c.new_page(); erros = []; g.on('pageerror', lambda e: erros.append(str(e)))
        g.goto(f'http://localhost:{_srv.server_port}/#sintomas'); g.wait_for_function('()=>window.FOTO||typeof FOTO!=="undefined"')
        r = g.evaluate(JS, dict(arq=arq, cena=cena, ate=ate, cursor=cursor, cliques=list(cliques), antes=antes, sintoma=sintoma))
        assert not erros, erros
        return Quadro(r)
    finally: c.close()

def contrato(arq, cena, ms=6):
    """O que toda cena interativa cumpre. Chame no teste da cena."""
    parado = roda(arq, cena, 2)
    assert parado.tem_clique, 'a cena precisa de clique(x,y,t,c)'
    assert roda(arq, cena, 2, cursor=(.5, .5)).dif(parado) > .004, 'o cursor nao muda nada'
    clicado = roda(arq, cena, 2, cliques=[(1.6, .5, .5)])
    assert clicado.dif(parado) > .012, 'o clique nao aparece 0,4 s depois'

    q = roda(arq, cena, 6, cursor=(.3, .3), cliques=[(.2 + i*.1, .5, .5) for i in range(12)])
    assert not q.sujo, q.sujo
    assert q.ms < ms, f'{q.ms:.1f} ms por quadro (neste navegador sem placa de video)'
    a, b = roda(arq, cena, 1, reduzido=True), roda(arq, cena, 3, cursor=(.3, .3), reduzido=True)
    assert a.dif(b) < .001, 'movimento reduzido tem que ficar parado'
    roda(arq, cena, .5, celular=True)

def principal(mod):
    """Roda as funcoes teste_* do arquivo e diz quais passaram."""
    ruim = 0
    for n, f in list(mod.items()):
        if n.startswith('teste_'):
            try: f(); print('PASSOU', n)
            except AssertionError as e: ruim += 1; print('FALHOU', n, '->', e)
            except Exception as e: ruim += 1; print('ERRO  ', n, '->', str(e)[:300])
    _nav.close(); _pw.stop(); raise SystemExit(bool(ruim))
