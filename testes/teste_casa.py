"""Cenas win (janelas do templo) e lin (bambu)."""
import io, base64
import numpy as np
from PIL import Image
import base
from base import roda, contrato, principal

JANELA = (.18, .37, .375, .665)  # caixa da janela redonda

def quadros(cena, passos):
    """Chama pinta com tempos livres: [(t, cursor ou None, clique ou None)]. Serve para saltos e para o cursor que sai."""
    c = base._nav.new_context(locale='pt-BR', viewport={'width': 1440, 'height': 900})
    try:
        g = c.new_page(); g.goto(f'http://localhost:{base._srv.server_port}/#sintomas'); g.wait_for_function('()=>typeof FOTO!=="undefined"')
        r = g.evaluate("""async([cena,passos])=>{await new Promise((r,x)=>{const s=document.createElement('script');s.src='cenas/casa.js';s.onload=r;s.onerror=()=>x(Error('falta cenas/casa.js'));document.body.append(s)});
         document.documentElement.classList.add('entrando');await new Promise(r=>setTimeout(r,120));
         const c=document.createElement('canvas');c.dataset.foto=cena;c.style.cssText='position:fixed;left:0;top:0;width:720px;height:460px';document.body.append(c);await FOTO.prepara(c);c._t0=0;
         const z=c._z,o=[];for(const[t,p,k]of passos){c._r=p?[(p[0]-z[2])/z[0],(p[1]-z[3])/z[1]]:null;if(k)c._d.clique?.(k[0],k[1],t,c);FOTO.pintar(c,t);o.push(c._s.toDataURL().split(',')[1])}return o}""", [cena, passos])
        return [np.asarray(Image.open(io.BytesIO(base64.b64decode(x))).convert('RGB')).astype(float) / 255 for x in r]
    finally: c.close()

dif = lambda a, b: np.abs(a - b).mean()

def salto(cena):
    ida = [(i*.04, None, None) for i in range(50)]
    meio = [(2.0, None, (.3, .5))] + [(2 + i*.04, None, None) for i in range(1, 10)]
    a = quadros(cena, ida + meio + [(2.46, (.2, .4), None)])[-1]
    b = quadros(cena, ida + meio + [(62.0, (.2, .4), None)])[-1]
    assert dif(a, b) < .001, f'60 s em segundo plano deram um salto de {dif(a, b):.4f}'

def saida(cena):
    q = quadros(cena, [(i*.04, (.15, .4) if i < 50 else None, None) for i in range(160)])
    livre = quadros(cena, [(i*.04, None, None) for i in range(160)])
    d = [dif(q[i], livre[i]) for i in (49, 50, 159)]
    assert d[0] > .004, f'o cursor nao mudou nada ({d[0]:.4f})'
    assert d[1] > d[0]*.6, 'a cena voltou de um quadro para o outro'
    assert d[2] < d[0]*.1, f'a cena nao voltou ao repouso: {d[2]:.4f} de {d[0]:.4f}'

def teste_win_contrato(): contrato('casa', 'win')
def teste_lin_contrato(): contrato('casa', 'lin')

def teste_win_sol_segue_cursor():
    a, b = (roda('casa', 'win', 2, cursor=(x, .5)).centro('vermelho')[0] for x in (.1, .9))
    assert b - a >= .02, f'o sol andou {b-a:.4f}'

def teste_win_sol_recortado_pela_janela():
    for p in (.02, .2), (.98, .9):
        q = roda('casa', 'win', 2, cursor=p); dentro = q.fracao('vermelho', JANELA)*.195*.295
        assert dentro > .01, 'sem sol'
        assert q.fracao('vermelho') - dentro < .0005, 'vermelho fora da janela'
        h, w = q.px.shape[:2]; y, x = np.nonzero(q._mask('vermelho', (0, 0, 1, 1)))
        r = np.hypot(x - .277*w, y - .517*h).max()
        assert r < .094*w + 2, f'o sol vazou da moldura: {r:.0f} px'
        assert r > .08*w, 'o sol nem encosta na moldura'

def teste_win_clique_traz_lua_e_segundo_traz_dia():
    f = lambda q: q.fracao('vermelho')
    dia = roda('casa', 'win', .96); noite = roda('casa', 'win', 2.5, cliques=[(1, .3, .5)])
    volta = roda('casa', 'win', 5, cliques=[(1, .3, .5), (3, .3, .5)])
    assert f(noite) < .1*f(dia), f'ainda ha {f(noite)/f(dia):.0%} do vermelho'
    assert f(volta) >= .8*f(dia), f'o vermelho so voltou a {f(volta)/f(dia):.0%}'
    sala = (0, .7, 1, 1)
    assert noite.brilho(sala) < .7*dia.brilho(sala), 'a sala nao escureceu'
    assert (noite.corte(JANELA).min(axis=2) > 200).mean() > .12, 'nao ha lua branca na janela'

def teste_win_vive_sem_cursor():
    d = roda('casa', 'win', 2).dif(roda('casa', 'win', 5)); assert d > .002, f'parada sem cursor: {d:.4f}'
def teste_lin_vive_sem_cursor():
    d = roda('casa', 'lin', 2).dif(roda('casa', 'lin', 5)); assert d > .002, f'parada sem cursor: {d:.4f}'

def teste_lin_cursor_afasta_perto():
    p = roda('casa', 'lin', 2)
    for x, o in (.25, .75), (.75, .25):
        q = roda('casa', 'lin', 2, cursor=(x, .5)); perto, longe = (q.dif(p, (k-.125, 0, k+.125, 1)) for k in (x, o))
        assert perto > .02 and perto > 1.8*longe, f'perto {perto:.4f}, longe {longe:.4f}'

def teste_lin_rajada():
    a = roda('casa', 'lin', 1.4, cliques=[(1, .5, .5)]).dif(roda('casa', 'lin', 1.4))
    b = roda('casa', 'lin', 6, cliques=[(1, .5, .5)]).dif(roda('casa', 'lin', 6))
    assert a > .04, f'rajada fraca: {a:.4f}'
    assert b < .02, f'nao assentou: {b:.4f}'

def teste_lin_rajada_sem_faixas_na_borda():
    q = roda('casa', 'lin', 1.4, cliques=[(1, .5, .5)]).corte((0, 0, .06, .5)).mean(axis=2)
    lisas = (np.abs(np.diff(q, axis=1)).max(axis=1) < 4).mean()
    assert lisas < .1, f'{lisas:.0%} das linhas da borda viraram risco'

def teste_lin_toque_sem_cursor_abre_passagem():
    caixa = (.24, .6, .36, .8); a = roda('casa', 'lin', 1.8).brilho(caixa); b = roda('casa', 'lin', 1.8, cliques=[(1, .25, .6)]).brilho(caixa)
    assert b > a + .12, f'brilho {a:.3f} -> {b:.3f}'

def teste_win_tatame_aparece_no_site():
    c = base._nav.new_context(locale='pt-BR', viewport={'width': 1440, 'height': 900})
    try:
        g = c.new_page(); g.goto(f'http://localhost:{base._srv.server_port}/#sintomas'); g.add_script_tag(path=base.RAIZ + '/cenas/casa.js')
        y, alt = g.evaluate("async()=>{const c=document.createElement('canvas');c.dataset.foto='win';c.style.cssText='position:fixed;left:0;top:0;width:1200px;height:480px';document.body.append(c);await FOTO.prepara(c);return[c._z[3],c._z[1]]}")
    finally: c.close()
    assert y < .36, f'corta a janela redonda (comeca em {y:.2f})'
    assert y + alt > .87, f'o tatame some: a foto acaba em {y+alt:.2f}'

def teste_win_salto_de_aba(): salto('win')
def teste_lin_salto_de_aba(): salto('lin')
def teste_win_cursor_sai(): saida('win')
def teste_lin_cursor_sai(): saida('lin')

if __name__ == '__main__': principal(globals())
