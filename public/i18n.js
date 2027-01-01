// Office BIM · site em dois idiomas (English / Português).
// Idioma: ?lang=en|pt > escolha salva > país do acesso (Brasil e países de língua portuguesa -> PT, resto -> EN) > idioma do navegador.
// Traduz os textos da página na hora (inclusive o que o site desenha depois) e guarda o original para voltar.
(() => {
  if (window.__obI18n) return; window.__obI18n = 1;
  const EN = window.OB_EN || {};
  const q = new URLSearchParams(location.search).get('lang');
  let lang = q === 'en' || q === 'pt' ? q : null;
  try { if (lang) localStorage.setItem('ob-lang', lang); else lang = localStorage.getItem('ob-lang'); } catch (e) {}
  // Sem escolha salva, vale o país de quem acessa (cookie da Cloudflare); buscadores leem em português, e o inglês fica em ?lang=en
  const FALA_PT = /^(BR|PT|AO|MZ|CV|GW|ST|TL)$/, robo = /bot|crawl|spider|slurp/i.test(navigator.userAgent), pais = (document.cookie.match(/(?:^|; )ob-pais=([A-Z]{2})/) || [])[1];
  const semEscolha = !lang; if (!lang) lang = robo ? 'pt' : pais ? (FALA_PT.test(pais) ? 'pt' : 'en') : /^pt/i.test(navigator.language || '') ? 'pt' : 'en';
  window.OB_LANG = lang;
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  // frases que se repetem com um nome no meio
  const REGRAS = [
    [/^(.+) — projeto executado pela Office BIM$/, (m) => tr(m[1]) + ' — project delivered by Office BIM'],
    [/^Assistir a apresentação do (.+)$/, (m) => 'Watch the presentation: ' + tr(m[1])],
    [/^Modelo BIM 3D do (.+)$/, (m) => '3D BIM model: ' + tr(m[1])],
    [/^(.+) — Office BIM - Edificações e Infraestrutura$/, (m) => tr(m[1]) + ' — Office BIM - Buildings & Infrastructure'],
    [/^(.+) · Office BIM$/, (m) => tr(m[1]) + ' · Office BIM'],
    [/^(.+) — (.+) · Office BIM$/, (m) => tr(m[1]) + ' — ' + tr(m[2]) + ' · Office BIM'],
    [/^CASE (\d+)$/, (m) => 'CASE ' + m[1]],
    [/^Ver Galeria de Fotos \((\d+) imagens da obra\)$/, (m) => `See Photo Gallery (${m[1]} site photos)`],
    [/^Ver todas as imagens \(\+(\d+)\)$/, (m) => `See all images (+${m[1]})`],
    [/^([\d.]+) (alunos|certificados|lotes|edifícios ·)$/, (m) => m[1].replace(/\./g, ',') + ' ' + { alunos: 'students', certificados: 'certificates', lotes: 'lots', 'edifícios ·': 'buildings ·' }[m[2]]],
  ];
  function tr(s) { const k = norm(s); if (!k) return s; if (EN[k] != null) return EN[k]; for (const [re, f] of REGRAS) { const m = k.match(re); if (m) { const r = f(m); if (r && r !== k) return r; } } return null; }
  const ORIG = new WeakMap(), LAST = new WeakMap(), ATTR = ['placeholder', 'title', 'aria-label', 'alt'];
  const pular = (el) => !el || /^(SCRIPT|STYLE|NOSCRIPT|CODE|PRE)$/.test(el.tagName) || el.closest?.('[data-no-i18n]');
  const semTexto = (el) => el && /^(TEXTAREA|INPUT|SELECT)$/.test(el.tagName);
  function faz(n) {
    if (n.nodeType === 3) { if (pular(n.parentElement) || (semTexto(n.parentElement) && n.parentElement.tagName === 'TEXTAREA')) return;
      // se o site trocou o texto sozinho, o texto novo vira o original
      if (ORIG.has(n) && n.nodeValue !== LAST.get(n) && n.nodeValue !== ORIG.get(n)) ORIG.delete(n);
      const o = ORIG.has(n) ? ORIG.get(n) : n.nodeValue;
      if (lang === 'en') { const t = tr(o); if (t != null) { ORIG.set(n, o); const lead = o.match(/^\s*/)[0], tail = o.match(/\s*$/)[0]; const v = lead + t + tail; LAST.set(n, v); if (n.nodeValue !== v) n.nodeValue = v; } }
      else if (ORIG.has(n)) { LAST.set(n, o); if (n.nodeValue !== o) n.nodeValue = o; } return; }
    if (n.nodeType !== 1 || pular(n)) return;
    for (const a of ATTR) { if (!n.hasAttribute(a)) continue; const key = 'data-i18n-' + a; const o = n.getAttribute(key) ?? n.getAttribute(a);
      if (lang === 'en') { const t = tr(o); if (t != null) { if (!n.hasAttribute(key)) n.setAttribute(key, o); if (n.getAttribute(a) !== t) n.setAttribute(a, t); } }
      else if (n.hasAttribute(key) && n.getAttribute(a) !== o) n.setAttribute(a, o); }
    if (n.tagName === 'INPUT' && /^(submit|button)$/i.test(n.type) && n.value) { const o = n.dataset.i18nValue ?? n.value; if (lang === 'en') { const t = tr(o); if (t != null) { n.dataset.i18nValue = o; n.value = t; } } else if (n.dataset.i18nValue) n.value = o; }
    for (let c = n.firstChild; c; c = c.nextSibling) faz(c);
  }
  let tituloPt = null, descPt = null;
  function cabeca() { document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    const t = document.title; if (lang === 'en') { if (tituloPt == null || (t !== tr(tituloPt))) { const x = tr(t); if (x != null) { tituloPt = t; document.title = x; } } } else if (tituloPt != null && t !== tituloPt) { document.title = tituloPt; }
    const md = document.querySelector('meta[name="description"]'); if (md) { if (descPt == null) descPt = md.content; md.content = lang === 'en' ? 'Office BIM: BIM engineering for buildings and infrastructure — subdivisions, highways, earthworks, structures and MEP, with 3D/5D models, coordination and construction documents for clients worldwide.' : descPt; } }
  let ocupado = false; const obs = new MutationObserver((ms) => { if (ocupado) return; ocupado = true; try { for (const m of ms) { if (m.type === 'characterData') faz(m.target); else if (m.type === 'attributes') faz(m.target); else m.addedNodes.forEach(faz); } cabeca(); } finally { ocupado = false; } });
  function tudo() { ocupado = true; try { faz(document.body); cabeca(); } finally { ocupado = false; } botao(); }
  // seletor EN | PT (bandeira e sigla)
  // bandeiras desenhadas (o Windows não mostra bandeira em emoji)
  const BAND = {
    en: '<svg viewBox="0 0 20 14" aria-hidden="true"><path fill="#fff" d="M0 0h20v14H0z"/><path fill="#b22234" d="M0 0h20v1.08H0zM0 2.15h20v1.08H0zM0 4.31h20v1.08H0zM0 6.46h20v1.08H0zM0 8.62h20v1.08H0zM0 10.77h20v1.08H0zM0 12.92h20V14H0z"/><path fill="#3c3b6e" d="M0 0h9v7.54H0z"/><g fill="#fff"><circle cx="1.8" cy="1.6" r=".5"/><circle cx="4.5" cy="1.6" r=".5"/><circle cx="7.2" cy="1.6" r=".5"/><circle cx="3.1" cy="3.77" r=".5"/><circle cx="5.9" cy="3.77" r=".5"/><circle cx="1.8" cy="5.9" r=".5"/><circle cx="4.5" cy="5.9" r=".5"/><circle cx="7.2" cy="5.9" r=".5"/></g></svg>',
    pt: '<svg viewBox="0 0 20 14" aria-hidden="true"><path fill="#009c3b" d="M0 0h20v14H0z"/><path fill="#ffdf00" d="M10 1.5 18 7l-8 5.5L2 7z"/><circle cx="10" cy="7" r="3.1" fill="#002776"/><path d="M7.1 6.2q3.2-.5 5.8 1.9" fill="none" stroke="#fff" stroke-width=".6"/></svg>' };
  function botao() { let b = document.getElementById('ob-lang'); if (!b) { b = document.createElement('div'); b.id = 'ob-lang'; b.setAttribute('data-no-i18n', ''); b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Language / Idioma');
      b.innerHTML = '<button type="button" data-l="en" aria-label="English">' + BAND.en + 'EN</button><span>|</span><button type="button" data-l="pt" aria-label="Português">' + BAND.pt + 'PT</button>';
      b.onclick = (e) => { const l = e.target.closest('[data-l]')?.dataset.l; if (!l || l === lang) return; lang = window.OB_LANG = l; try { localStorage.setItem('ob-lang', l); } catch (x) {} const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(history.state, '', u); tudo(); window.dispatchEvent(new CustomEvent('ob-lang', { detail: l })); };
      const st = document.createElement('style'); st.textContent = '#ob-lang{position:fixed;top:12px;right:64px;z-index:9999;display:flex;align-items:center;gap:2px;background:rgba(8,13,28,.82);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:3px 6px;font:700 12px/1 Inter,system-ui,sans-serif;color:#94a3b8}#ob-lang button{background:none;border:0;color:#cbd5e1;font:inherit;padding:6px 8px;border-radius:999px;cursor:pointer;min-width:34px;min-height:30px}#ob-lang button{display:inline-flex;align-items:center;gap:6px}#ob-lang svg{width:20px;height:14px;border-radius:3px;flex:none}#ob-lang button.on{background:#2563eb;color:#fff}@media(max-width:768px){#ob-lang{top:auto;bottom:86px;right:12px}}';
      document.head.append(st); document.body.append(b); }
    b.querySelectorAll('[data-l]').forEach((x) => x.classList.toggle('on', x.dataset.l === lang)); }
  function inicia() { tudo(); obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR }); }
  if (document.body) inicia(); else document.addEventListener('DOMContentLoaded', inicia);
  if (semEscolha && !pais && !robo) fetch('/api/pais').then((r) => r.json()).then(({ pais: p }) => { let s = null; try { s = localStorage.getItem('ob-lang'); } catch (e) {} const l = FALA_PT.test(p) ? 'pt' : 'en'; if (!p || s || l === lang) return; lang = window.OB_LANG = l; tudo(); window.dispatchEvent(new CustomEvent('ob-lang', { detail: l })); }).catch(() => {});
  window.OB_T = (s) => (lang === 'en' ? tr(s) ?? s : s);
})();
