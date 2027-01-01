import re
import numpy as np
import base
from base import roda, contrato, principal, RAIZ

# o quadro tambem conta qual peca esta em destaque
base.JS = base.JS.replace('temClique:!!d.clique}', 'temClique:!!d.clique,peca:PC3D.estado.peca}')
class Quadro(base.Quadro):
    def __init__(s, r): super().__init__(r); s.peca = r['peca']
base.Quadro = Quadro

def pc(ate, **k): return roda('pc', 'pc', ate, **k)
def pagina(js, tam=(1440, 900)):
    c = base._nav.new_context(locale='pt-BR', viewport={'width': tam[0], 'height': tam[1]})
    try:
        g = c.new_page(); g.goto(f'http://localhost:{base._srv.server_port}/#sintomas'); g.wait_for_timeout(300)
        g.add_script_tag(url='cenas/pc.js') if not g.evaluate('()=>typeof PC3D!=="undefined"') else None
        return g.evaluate(js)
    finally: c.close()

def teste_contrato(): contrato('pc', 'pc', ms=12)

def teste_a_cursor_gira():
    d = pc(2, cursor=(.1, .5)).dif(pc(2, cursor=(.95, .5)))
    assert d > .02, d

def teste_b_destaque_vermelho():
    for n in range(5):
        cl = [(.9*i, .7, .5) for i in range(n+1)]; fim = .9*n + 1.2
        a, b = pc(fim).fracao('vermelho'), pc(fim, cliques=cl).fracao('vermelho')
        assert a < .5*b, (n, a, b)

def teste_c_pecas():
    q = [pc(.9*n + 1.2, cliques=[(.9*i, .7, .5) for i in range(n+1)]) for n in range(6)]
    assert [x.peca for x in q] == [0, 1, 2, 3, 4, -1], [x.peca for x in q]
    for a, b in zip(q[:4], q[1:5]): assert a.dif(b) > .008, a.dif(b)
    fim = .9*5 + 3
    d = pc(fim, cliques=[(.9*i, .7, .5) for i in range(6)]).dif(pc(fim))
    assert d < .01, f'nao voltou ao PC montado: {d}'

def teste_d_pane():
    cl = [(1 + .2*i, .7, .5) for i in range(4)]
    a, b = pc(1.6 + .5, cliques=cl), pc(1.6 + 4, cliques=cl)
    assert a.fracao('azul') > .002, a.fracao('azul')
    assert b.fracao('azul') < .0005 and b.peca == -1, (b.fracao('azul'), b.peca)

def teste_e_perto_explode():
    d = pc(2, cursor=(.74, .5)).dif(pc(2, cursor=(.3, .5)))
    assert d > .015, d

def teste_enquadre():
    for pos in [(.1, .1), (.74, .5), (.99, .9)]:
        q = pc(2, cursor=pos); assert q.brilho((0, 0, .5, 1)) < .001, ('invade o texto', pos, q.brilho((0, 0, .5, 1)))
    x = np.nonzero(pc(2, celular=True).px.max(axis=(0, 2)) > 40)[0]
    assert x.max() - x.min() > .6*pc(.1, celular=True).px.shape[1], 'no celular o PC ocupa a tela'

def teste_clique_no_texto_nao_troca():
    assert pc(2, cliques=[(1, .2, .5)]).peca == -1

def teste_salto_de_tempo():
    """aba volta do segundo plano: um salto de 500 s anda o mesmo que um passo de 0,1 s"""
    r = pagina("""()=>{const anda=salto=>{const c={_cw:4,_ch:7,width:1440,height:836,clientWidth:1440,clientHeight:836,_r:[.1,.1]},o=document.createElement('canvas');o.width=360;o.height=120;const g=o.getContext('2d'),d=FOTO.CENAS.pc;
      for(let t=0;t<3;t+=.04)d.pinta(g,360,120,t,t,[],c);c._r=[.95,.9];const y=PC3D.estado.yaw;d.pinta(g,360,120,2.96+salto,9,[],c);const r=Math.abs(PC3D.estado.yaw-y);Object.assign(PC3D.estado,{ult:0,yaw:y});return r};return[anda(.1),anda(500)]}""")
    assert 0 < r[1] <= r[0]*1.1, r

def teste_ventoinha_e_ids():
    for tam in [(1440, 900), (390, 844)]:
        w, h = (1440, 836) if tam[0] > 700 else (390, 437)
        r = pagina(f"""()=>{{const W=Math.ceil({w}/3.5),H=Math.ceil({h}/7),l=PC3D.pinta(W,H,3.5,7,0,{{montado:0}}),d=l.getContext('2d').getImageData(0,0,W,H).data,v=PC3D.ventoinha({w},{h});let y0=1e9,y1=0,cubo=0,n=0;const verm=(i,j)=>d[(j*W+i)*4]>d[(j*W+i)*4+2]+41;
          for(let j=0;j<H;j++)for(let i=0;i<W;i++){{if(verm(i,j)){{y0=Math.min(y0,j);y1=Math.max(y1,j+1)}}if(Math.hypot((i+.5)*3.5-v.x,(j+.5)*7-v.y)<v.r*.14){{n++;cubo+=verm(i,j)}}}}
          return[v.y-(y0+y1)*3.5,v.r-(y1-y0)*3.5,20*(1-cubo/n)]}}""", tam)
        assert max(map(abs, r)) < 9, ('ventoinha fora do lugar', tam, r)
    P = pagina('()=>PC3D.PECAS'); ids = set(re.findall(r'"id": ?"([^"]+)"', open(RAIZ + '/dados.js').read()))
    assert [p['nome'] for p in P] == ['Cooler', 'Memória', 'Placa de vídeo', 'SSD', 'Fonte'], P
    assert all(p['problema'] in ids for p in P), P

if __name__ == '__main__': principal(globals())
