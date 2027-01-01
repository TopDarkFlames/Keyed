import base
from base import roda, contrato, principal, Quadro
import numpy as np

TELA = (.22, .25, .72, .79)   # vidro do monitor

# passos: [(t, cursor ou None)]. Devolve um Quadro por passo e confere que FOTO.pc.i nao mudou.
JS = """async({cena,passos,cliques,feito,sintoma})=>{
 await new Promise((r,x)=>{const s=document.createElement('script');s.src='cenas/mesa.js';s.onload=r;s.onerror=()=>x(Error('falta cenas/mesa.js'));document.body.append(s)});
 document.documentElement.classList.add('entrando');await new Promise(r=>setTimeout(r,120));
 const c=document.createElement('canvas');c.dataset.foto=cena;c.style.cssText='position:fixed;left:0;top:0;width:720px;height:460px';document.body.append(c);
 await FOTO.prepara(c);const d=FOTO.CENAS[cena],z=c._z,[im]=c._i,s=document.createElement('canvas');s.width=im.width;s.height=im.height;const g=s.getContext('2d');
 FOTO.feito=feito;FOTO.pc.i=sintoma;FOTO.pc.t0=0;const fila=[...cliques],R=[];
 for(const[t,p]of passos){c._r=p&&[(p[0]-z[2])/z[0],(p[1]-z[3])/z[1]];while(fila.length&&fila[0][0]<=t){const[,x,y]=fila.shift();d.clique?.(x,y,t,c)}
  g.fillStyle='#000';g.fillRect(0,0,s.width,s.height);d.pinta(g,s.width,s.height,t,t,c._i,c);R.push(s.toDataURL().split(',')[1])}
 return{R,i:FOTO.pc.i}}"""

def filme(cena, passos, cliques=(), feito=False, sintoma=0):
    c = base._nav.new_context(locale='pt-BR', viewport={'width': 1440, 'height': 900})
    try:
        g = c.new_page(); g.goto(f'http://localhost:{base._srv.server_port}/#sintomas')
        g.wait_for_function('()=>typeof FOTO!=="undefined"')
        r = g.evaluate(JS, dict(cena=cena, passos=passos, cliques=list(cliques), feito=feito, sintoma=sintoma))
        assert r['i'] == sintoma, f"FOTO.pc.i mudou para {r['i']}"
        return [Quadro(dict(png=p, ms=0, sujo=[], temClique=True)) for p in r['R']]
    finally: c.close()

def tempos(a, b): return [i*.04 for i in range(round(a/.04), round(b/.04))]

def teste_contrato_bancada(): contrato('mesa', 'bancada')
def teste_contrato_passos(): contrato('mesa', 'passos')
def teste_contrato_retrato(): contrato('mesa', 'retrato')

def teste_bancada_pancada_e_volta_nos_8_sintomas():
    for i in range(8):
        k = dict(sintoma=i); q = [(1, .5, .5)]
        d = roda('mesa', 'bancada', 1.12, cliques=q, **k).dif(roda('mesa', 'bancada', 1.12, **k), TELA)
        assert d > .06, f'sintoma {i}: a tela quase nao chia ({d:.3f})'
        d = roda('mesa', 'bancada', 2.5, cliques=q, **k).dif(roda('mesa', 'bancada', 2.5, **k))
        assert d < .005, f'sintoma {i}: nao voltou ({d:.3f})'

def teste_bancada_guarda_o_sintoma_e_as_telas():
    q = [filme('bancada', [(t, None) for t in tempos(0, 2.6)], [(1, .5, .5)], sintoma=i)[-1] for i in range(8)]
    for i in range(8):
        for j in range(i): assert q[i].dif(q[j], TELA) > .01, f'telas {j} e {i} iguais'
    assert q[6].fracao('azul', TELA) > .5 and q[4].fracao('vermelho', TELA) > .01

def teste_bancada_o_rosto_olha_o_cursor():
    def claro(x):   # centro horizontal do que esta aceso no vidro
        p = roda('mesa', 'bancada', 1.5, cursor=(x, .5)).corte(TELA).mean(-1); return np.nonzero(p > 60)[1].mean() / 720
    d = claro(.9) - claro(.1); assert d > .02, f'andou {d:.3f}'

def teste_passos_cursor_encaixa():
    d = roda('mesa', 'passos', 2, cursor=(.05, .5)).dif(roda('mesa', 'passos', 2, cursor=(.95, .5)))
    assert d > .02, f'{d:.3f}'

def teste_passos_faiscas_so_no_clique():
    a = roda('mesa', 'passos', 1.16, cliques=[(1, .5, .5)]).fracao('vermelho')   # 0,15 s depois, no passo de 0,04
    assert a > .005, f'faiscas {a:.4f}'
    b = roda('mesa', 'passos', 3, cliques=[(1, .5, .5)]).fracao('vermelho')
    assert b == 0, f'sobrou vermelho {b:.4f}'

def teste_passos_fundo_de_papel():
    for k in ({}, dict(cursor=(.05, .5)), dict(cursor=(.95, .5)), dict(cliques=[(1.8, .5, .5)])):
        b = roda('mesa', 'passos', 2, **k).brilho((.9, 0, 1, .15)); assert b > .97, (k, b)

def teste_passos_segue_o_ciclo_sem_cursor():
    a, b, c = (filme('passos', [(t, None) for t in tempos(0, x)])[-1] for x in (2, 4.5, 8))
    assert a.dif(b) > .03 and a.dif(c) < .002, (a.dif(b), a.dif(c))

def teste_retrato_tomba_para_longe():
    a, b = (roda('mesa', 'retrato', 3, cursor=(x, .5)).centro('vermelho')[0] for x in (.1, .9))
    assert a - b >= .02, f'cursor a esquerda: {a:.3f}, a direita: {b:.3f}'

def teste_retrato_clique_derruba_e_levanta():
    d = roda('mesa', 'retrato', 1.4, cliques=[(1, .5, .5)]).dif(roda('mesa', 'retrato', 1.4)); assert d > .08, f'{d:.3f}'
    d = roda('mesa', 'retrato', 7, cliques=[(1, .5, .5)]).dif(roda('mesa', 'retrato', 7)); assert d < .01, f'{d:.3f}'

def teste_retrato_olho_pintado_tomba_junto():
    p = [(t, None) for t in tempos(0, 1.44)]; A, B = (filme('retrato', p, [(1, .3, .5)], feito=f) for f in (True, False))
    def olho(i):
        y, x = np.nonzero(np.abs(A[i].px - B[i].px).mean(-1) > 60); return len(x), x.mean(), y.mean()
    n0, x0, y0 = olho(0); n1, x1, y1 = olho(-1)
    assert n0 > 700 and .5 < n1/n0 < 1.1, (n0, n1)
    assert abs(x0 - 314) < 12 and abs(y0 - 210) < 12, (x0, y0)
    assert np.hypot(x1 - x0, y1 - y0) > 80, 'o olho ficou parado'

def teste_sem_salto_ao_sair_o_cursor_e_ao_voltar_a_aba():
    for cena in ('bancada', 'passos', 'retrato'):   # 4 s parado: o que mudar no quadro seguinte e culpa da saida, nao do balanco
        q = filme(cena, [(t, (.9, .5)) for t in tempos(0, 4)] + [(4, None), (4.04, None)])
        d = q[-2].dif(q[-3]); assert d < .03, f'{cena}: o cursor saiu e deu salto ({d:.3f})'
        q = filme(cena, [(t, (.9, .5)) for t in tempos(0, 4)] + [(604, (.9, .5))])
        d = q[-1].dif(q[-2]); assert d < .03, f'{cena}: a aba voltou com salto ({d:.3f})'

if __name__ == '__main__': principal(globals())
