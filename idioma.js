// Idioma: ?lang=, depois a última escolha, depois o do navegador. O texto em português é a chave; a tradução fica em idiomas/.
const TR={},FALTA=[],LANG=(()=>{const ok=l=>['pt','en','ja'].includes(l)&&l;let g;try{g=localStorage.getItem('idioma')}catch{}
 const u=ok(new URLSearchParams(location.search).get('lang'));if(u)try{localStorage.setItem('idioma',u)}catch{}
 return u||ok(g)||ok((navigator.language||'pt').slice(0,2).toLowerCase())||'en'})();
if(LANG!=='pt'){document.documentElement.lang=LANG;document.documentElement.classList.add('traduzindo');document.write(`<script src="idiomas/${LANG}.js?v=10"><\/script>`)}
const _=(s,...v)=>{if(TR.ui&&TR.ui[s]===undefined)FALTA.push(s);return(TR.ui?.[s]??s).replace(/\{(\d)\}/g,(m,i)=>v[i])};
// troca os textos da página que têm data-t, mais aria-label e placeholder. Sem o arquivo do idioma, fica o português
function traduz(){const raiz=document.documentElement;
 if(TR.ui){for(const e of document.querySelectorAll('[data-t]'))e.innerHTML=_(e.innerHTML.trim());
  for(const a of['aria-label','placeholder'])for(const e of document.querySelectorAll(`[${a}]:not(.linguas a)`))e.setAttribute(a,_(e.getAttribute(a)));
  const m=document.querySelector('meta[name=description]');m.content=_(m.content);
  for(const e of document.querySelectorAll('.fts li'))e.innerHTML=e.innerHTML.replace('>, de ','>, '+_('de')+' ').replace('domínio público',_('domínio público'))}
 else if(LANG!=='pt')raiz.lang='pt-BR';
 raiz.classList.remove('traduzindo');
 for(const a of document.querySelectorAll('.linguas a'))if(a.lang===raiz.lang)a.setAttribute('aria-current','true')}
