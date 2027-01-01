"""Português, inglês e japonês: escolha, textos completos, busca, desenhos e troca sem perder o que foi feito."""
import json, re
from base import _nav, _srv, principal
U = f'http://localhost:{_srv.server_port}/'
PT = re.compile(r'\b(não|você|para|uma|depois|está|então|abra|ligue|desligue|placa|tela|cabo|feitos|testes|problemas|buscar|passo)\b|[ãõç]', re.I)

def abre(url='?lang=en#sintomas', tela=(1440, 900), c=None, **kw):
    if not c:  # fecha abertas: cada página anima sem parar
        for x in _nav.contexts: x.close()
    c = c or _nav.new_context(viewport={'width': tela[0], 'height': tela[1]}, **kw); g = c.new_page(); g.erros = []
    g.on('pageerror', lambda e: g.erros.append(str(e))); g.on('response', lambda r: r.status >= 400 and g.erros.append(r.url))
    g.goto(U + url); g.wait_for_timeout(900); return g
def texto(g, css): return g.evaluate("""s=>{const e=document.querySelector(s).cloneNode(true);e.querySelectorAll('.fts ul,.linguas,script,code').forEach(x=>x.remove());const a=[...e.querySelectorAll('[aria-label],[placeholder],[alt]')].flatMap(x=>[x.getAttribute('aria-label'),x.getAttribute('placeholder')]);return e.textContent+' '+a.join(' ')}""", css)

def teste_primeira_visita_segue_o_navegador():
    for loc, lang, h1 in (('pt-BR', 'pt-BR', 'Conserte'), ('en-US', 'en', 'Fix your PC'), ('ja-JP', 'ja', '直し方'), ('fr-FR', 'en', 'Fix your PC')):
        g = abre('#sintomas', locale=loc); assert g.evaluate('document.documentElement.lang') == lang, loc; assert h1 in g.inner_text('h1'), loc

def teste_seletor_troca_lembra_e_guarda_os_passos():
    g = abre('?lang=pt#superaquece'); g.click('.passo label >> nth=0'); g.click('.linguas a[lang=ja]'); g.wait_for_timeout(1500)
    assert g.evaluate('document.documentElement.lang') == 'ja' and g.url.endswith('#superaquece'), g.url
    assert g.locator('.passo input >> nth=0').is_checked(), 'perdeu o passo marcado'
    assert g.locator('.linguas [aria-current]').inner_text() == '日本語'
    h = abre('#sintomas', c=g.context); assert h.evaluate('document.documentElement.lang') == 'ja', 'nao lembrou'

def teste_todo_texto_da_pagina_tem_traducao():
    for l in ('en', 'ja'):
        g = abre(f'?lang={l}#sintomas')
        falta = g.evaluate("FALTA"); assert not falta, falta
        for css in ('header', '#casa', 'footer'):
            m = PT.search(texto(g, css)); assert not m, (l, css, m and texto(g, css)[max(0, m.start()-60):m.end()+40])
        assert not PT.search(g.title()) and not g.erros, g.erros

def teste_136_problemas_completos():
    pt = abre('?lang=pt#sintomas').evaluate('PROBLEMAS')
    for l in ('en', 'ja'):
        g = abre(f'?lang={l}#sintomas'); tr = g.evaluate('PROBLEMAS'); assert len(tr) == len(pt) == 136
        for a, b in zip(pt, tr):
            assert a['id'] == b['id'] and a['titulo'] != b['titulo'] or re.fullmatch(r'[A-Z_0-9x ]+', a['titulo']), (l, a['id'])
            assert len(a['passos']) == len(b['passos']) and len(a['causas']) == len(b['causas']) and bool(a.get('aviso')) == bool(b.get('aviso')), (l, a['id'])
            m = PT.search(re.sub(r'`[^`]*`', '', json.dumps([b[k] for k in ('titulo', 'sintoma', 'causas')] + [x['serve'] if isinstance(x, dict) else x for x in b['passos']], ensure_ascii=False))); assert not m, (l, a['id'], m.group())

def teste_paginas_cabem():
    for l in ('en', 'ja'):
        for w in (1440, 768, 360):
            g = abre(f'?lang={l}#sintomas', (w, 850)); ruim = []
            assert g.evaluate('document.documentElement.scrollWidth') <= w, (l, w, 'inicio')
            for i in g.evaluate('PROBLEMAS.map(p=>p.id)'):
                g.evaluate('i=>{location.hash=i}', i); g.wait_for_timeout(15)
                r = g.evaluate('()=>{const h=document.querySelector("#det h1");return[document.documentElement.scrollWidth,Math.round(h.offsetHeight/parseFloat(getComputedStyle(h).lineHeight)),document.querySelector("#det").textContent]}')
                if r[0] > w or r[1] > 2: ruim.append((i, r[:2]))
                m = PT.search(re.sub(r'[\w./-]+/[\w./-]+', '', r[2])) if w == 1440 else None
                if m and m.group().lower() not in ('para',): ruim.append((i, m.group()))
            assert not ruim and not g.erros, (l, w, ruim[:12], len(ruim), g.erros)

def teste_busca_em_cada_lingua():
    for l, t, um in (('en', 'blue screen', 'tela-azul'), ('en', 'my pc is slow', 'win-lento'), ('ja', 'ブルースクリーン', 'tela-azul'), ('ja', '電源が入らない', 'nao-liga'), ('ja', 'Wi-Fiが遅い', 'wifi-lento'), ('ja', '０ｘｃ００００００ｆ', 'erro-bcd')):
        g = abre(f'?lang={l}#sintomas'); g.fill('#q', t); ids = g.eval_on_selector_all('#sug a', 'a=>a.map(x=>x.hash.slice(1))'); assert um in ids, (l, t, ids)
        g.press('#q', 'Enter'); assert g.locator('#resultados .it').count() >= 1
        g.fill('#q', 'xyzq'); assert g.locator('#sug a').count() == 0

def teste_desenhos_traduzidos_sem_sair_da_grade():
    for l in ('en', 'ja'):
        g = abre(f'?lang={l}#sintomas')
        r = g.evaluate(r"""()=>{const o=new Set(),G=ASCII.Grade,u=G.prototype.um;let q0;
          const largo=s=>/[\u3000-\u30ff\u4e00-\u9fff\uff00-\uff60]/.test(s),p0=G.prototype.p;
          G.prototype.p=function(x,y,s,c,b){const v=ASCII.tr(String(s)),n=[...v].reduce((a,h)=>a+(largo(h)?2:1),0);if(/\p{L}{3}/u.test(v)&&x+n>56)o.add('fora: '+v);if(/[ãõçáéíóúâêô]/i.test(v))o.add('pt: '+v);return p0.call(this,x,y,s,c,b)};
          for(const n in ASCII.DESENHOS)for(let t=0;t<12;t+=.1)ASCII.DESENHOS[n](new G(56,18),t,t);return[...o]}""")
        assert not r, (l, r)

def teste_sem_idioma_baixado_cai_no_portugues():
    c = _nav.new_context(viewport={'width': 1440, 'height': 900}); g = c.new_page(); g.route('**/idiomas/en.js*', lambda r: r.abort()); g.goto(U + '?lang=en#sintomas'); g.wait_for_timeout(1500)
    assert g.locator('h1').is_visible() and 'Conserte' in g.inner_text('h1')

def teste_seletor_cabe_no_celular():
    for l in ('pt', 'en', 'ja'):
        for w in (390, 360, 320):
            g = abre(f'?lang={l}#sintomas', (w, 800)); g.evaluate('scrollTo(0,0)')
            for a in g.locator('.linguas a').all(): b = a.bounding_box(); assert b['x'] >= 0 and b['x'] + b['width'] <= w and b['height'] >= 44 and b['width'] >= 32, (l, w, b)
            assert g.evaluate('document.documentElement.scrollWidth') <= w, (l, w)

if __name__ == '__main__': principal(globals())
