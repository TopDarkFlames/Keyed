from base import roda, contrato, principal

def volta(x, y, l=.2): return (max(0, x-l/2), max(0, y-l/2), min(1, x+l/2), min(1, y+l/2))

def teste_rede_contrato(): contrato('mar', 'rede')
def teste_imp_contrato(): contrato('mar', 'imp')

def teste_rede_facho_aponta_para_o_cursor():
    cx = volta(.2, .3); com = roda('mar', 'rede', 3, cursor=(.2, .3)).brilho(cx)
    sem = [roda('mar', 'rede', t).brilho(cx) for t in (3, 5, 8)]  # o facho varre: vale a media de tres momentos
    assert com - sum(sem)/3 >= .05, (com, sem)
    assert com - sem[0] >= .05, (com, sem)
    outro = roda('mar', 'rede', 3, cursor=(.2, .8)).brilho(cx)
    assert com - outro >= .05, ('o facho nao saiu do lugar', com, outro)

def teste_rede_varre_sozinho():
    assert roda('mar', 'rede', 2).dif(roda('mar', 'rede', 4)) > .01

def teste_rede_sinal_azul():
    antes, a, b = (roda('mar', 'rede', t, cliques=[(1, .4, .5)]).fracao('azul') for t in (.9, 1.5, 5))
    assert antes < .002 and a >= .02 and b < .002, (antes, a, b)

def teste_rede_cliques_seguidos_nao_acumulam():
    q = roda('mar', 'rede', 6.2, cliques=[(1+i*.1, .5, .5) for i in range(12)])
    assert q.fracao('azul') < .002, q.fracao('azul')

def teste_imp_reimprime_em_camadas():
    rep = roda('mar', 'imp', 1); R, A = rep.fracao('vermelho'), rep.fracao('azul')
    assert R > .1 and A > .1, (R, A)
    q = {d: roda('mar', 'imp', 1+d, cliques=[(1, .5, .5)]) for d in (.3, .6, .9, 1.2, 1.5, 1.8, 2.1, 2.4, 2.7)}
    assert q[.3].fracao('vermelho') < .1*R, q[.3].fracao('vermelho')/R
    chega = lambda cor, tot: min((d for d in q if d > .3 and q[d].fracao(cor) > .5*tot), default=99)
    assert chega('azul', A) < chega('vermelho', R) < 99, (chega('azul', A), chega('vermelho', R))

def teste_imp_volta_ao_repouso():
    for cl in ([(1, .5, .5)], [(1+i*.1, .5, .5) for i in range(8)]):
        d = roda('mar', 'imp', cl[-1][0]+4, cliques=cl).dif(roda('mar', 'imp', cl[-1][0]+4))
        assert d < .015, (len(cl), d)

def teste_imp_nuvens_seguem_o_cursor_e_o_monte_nao():
    a, b = (roda('mar', 'imp', 2, cursor=(x, .4)) for x in (.1, .9))
    ceu, monte = a.dif(b, (.15, .15, .5, .5)), a.dif(b, (.65, .5, .95, .8))
    assert ceu > .05 and monte < .002, (ceu, monte)

if __name__ == '__main__': principal(globals())
