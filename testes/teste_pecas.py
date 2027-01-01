"""Cenas hw (placa-mae) e nb (gato dormindo). Rodar: python3 testes/teste_pecas.py"""
from base import roda, contrato, principal

CURSOR = (.8, .5)
CAIXA = (.68, .38, .92, .62)   # .24 em volta do cursor
OLHO = (.27, .24, .42, .44)

def teste_hw_contrato(): contrato('pecas', 'hw')
def teste_nb_contrato(): contrato('pecas', 'nb')

def teste_hw_pulsos_chegam_ao_cursor():
    for ate in (2, 2.6, 3.4):
        sem, com = (roda('pecas', 'hw', ate, cursor=c).fracao('vermelho', CAIXA) for c in (None, CURSOR))
        assert com >= sem + .02, f't={ate}: com {com:.3f}, sem {sem:.3f}'

def teste_hw_sem_cursor_continua_viva():
    a, b = roda('pecas', 'hw', 2), roda('pecas', 'hw', 2.6)
    assert min(a.fracao('vermelho'), b.fracao('vermelho')) > .003 and a.dif(b) > .002

def teste_hw_clique_dispara_e_passa():
    antes = roda('pecas', 'hw', 1.6).fracao('vermelho')
    logo = roda('pecas', 'hw', 2, cliques=[(1.6, .5, .5)]).fracao('vermelho')
    fim = roda('pecas', 'hw', 5.6, cliques=[(1.6, .5, .5)]).fracao('vermelho')
    assert logo >= 2 * antes > 0, f'antes {antes:.3f}, logo {logo:.3f}'
    assert abs(fim - antes) <= .01, f'antes {antes:.3f}, 4 s depois {fim:.3f}'

def teste_hw_clique_repetido_nao_acumula():
    um = roda('pecas', 'hw', 2.4, cliques=[(1.6, .5, .5)]).fracao('vermelho')
    doze = roda('pecas', 'hw', 2.4, cliques=[(1.2 + i*.1, .5, .5) for i in range(12)]).fracao('vermelho')
    assert doze < um * 1.6, f'um {um:.3f}, doze {doze:.3f}'

def teste_nb_respira_sozinho():
    assert roda('pecas', 'nb', 1).dif(roda('pecas', 'nb', 2.4)) > .004

def teste_nb_abre_o_olho_e_dorme():
    for cur in (None, (.5, .5)):
        logo, sem = (roda('pecas', 'nb', 2.1, cursor=cur, cliques=k) for k in ([(1.6, .5, .5)], []))
        assert logo.dif(sem, OLHO) > .05, logo.dif(sem, OLHO)
        fim, sem = (roda('pecas', 'nb', 5.6, cursor=cur, cliques=k) for k in ([(1.6, .5, .5)], []))
        assert fim.dif(sem, OLHO) < .02, fim.dif(sem, OLHO)

def teste_nb_cabeca_segue_o_cursor():
    d = roda('pecas', 'nb', 2, cursor=(.1, .4)).dif(roda('pecas', 'nb', 2, cursor=(.7, .4)))
    assert d > .006, d

def teste_nb_cursor_chega_sem_salto():
    # no mesmo t a respiracao e igual: a diferenca e so a reacao ao cursor
    d = [roda('pecas', 'nb', t, cursor=(.1, .4), antes=1.6).dif(roda('pecas', 'nb', t)) for t in (1.6, 2.6)]
    assert d[1] > .02 and d[0] < d[1] / 3, d   # sem suavizar, o primeiro quadro ja traria a reacao inteira

if __name__ == '__main__': principal(globals())
