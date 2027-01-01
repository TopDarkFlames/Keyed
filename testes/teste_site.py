"""O site montado: PC no topo, legenda que leva ao conserto, entrada e teclado."""
import base
from base import _nav, _srv, principal
U = f'http://localhost:{_srv.server_port}/'

def abre(hash='#sintomas', **kw):
    kw.setdefault('locale', 'pt-BR'); c = _nav.new_context(viewport=kw.pop('tela', {'width': 1440, 'height': 900}), **kw); g = c.new_page(); g.erros = []
    g.on('pageerror', lambda e: g.erros.append(str(e))); g.on('requestfailed', lambda r: g.erros.append('falhou ' + r.url))
    g.on('response', lambda r: r.status >= 400 and g.erros.append(f'{r.status} {r.url}'))
    g.goto(U + hash); g.wait_for_timeout(1500); return g

def teste_topo_e_o_pc_e_nao_o_olho():
    g = abre(); assert g.locator('canvas[data-foto=pc]').count() == 1; assert g.locator('canvas[data-foto=olho]').count() == 0
    assert 'Toque no olho' not in g.content(); assert not g.erros, g.erros

def teste_clique_no_pc_leva_ao_conserto():
    g = abre(); g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(600); vistos = []
    for i in range(5):
        g.mouse.click(1050, 480); g.wait_for_timeout(900)
        a = g.locator('.peca a'); assert a.is_visible(), f'sem link no clique {i+1}'; vistos.append(a.get_attribute('href'))
    assert len(set(vistos)) == 5, vistos
    assert g.evaluate('v=>v.every(h=>PROBLEMAS.some(p=>"#"+p.id===h))', vistos), vistos
    g.locator('.peca a').click(); g.wait_for_timeout(600); assert g.locator('#det h1').is_visible(); assert not g.erros, g.erros

def teste_teclado_troca_a_peca():
    g = abre(); g.evaluate('scrollTo(0,0)'); g.focus('canvas[data-foto=pc]'); g.keyboard.press('Enter'); g.wait_for_timeout(400)
    assert g.locator('.peca a').is_visible(); assert g.evaluate('scrollY') == 0

def teste_entrada_termina_sozinha():
    g = abre(''); assert g.locator('#entrada').count() == 1; g.wait_for_timeout(13000); assert g.locator('#entrada').count() == 0; assert not g.erros, g.erros

def teste_movimento_reduzido_sem_entrada_e_com_peca():
    g = abre('', reduced_motion='reduce'); assert g.locator('#entrada').count() == 0
    g.mouse.click(1050, 480); g.wait_for_timeout(300); assert g.locator('.peca a').is_visible()

def teste_celular_cabe():
    g = abre(tela={'width': 390, 'height': 844}); g.evaluate('scrollTo(0,0)'); g.wait_for_timeout(400)
    b = g.locator('canvas[data-foto=pc]').bounding_box(); g.mouse.click(b['x'] + b['width']/2, b['y'] + b['height']/2); g.wait_for_timeout(700)
    assert g.locator('.peca a').is_visible(); assert g.evaluate('document.documentElement.scrollWidth') <= 390

def teste_legenda_nao_cobre_o_pc_no_celular():
    g = abre(tela={'width': 390, 'height': 844}); b = g.locator('canvas[data-foto=pc]').bounding_box(); p = g.locator('.peca').bounding_box()
    assert p['y'] >= b['y'] + b['height'] - 1, (p, b)

def teste_legenda_em_uma_linha():
    g = abre(); g.evaluate('scrollTo(0,0)')
    for i in range(5):
        g.mouse.click(1050, 480); g.wait_for_timeout(700); assert g.locator('.peca').bounding_box()['height'] < 50, g.locator('.peca').inner_text()

if __name__ == '__main__': principal(globals())
