/* Vídeo de apresentação da Office BIM (estudo de viabilidade de loteamentos e condomínios).
   O mesmo arquivo é publicado em obim.com.br/modelos/anuncio.js e bimcursos.com/modelos/anuncio.js.
   Uso: <section id="ob-anuncio"></section> + este script. Na BIM CURSOS o texto apresenta a Office BIM aos alunos. */
(function () {
  var WA = 'https://wa.me/5593991863444?text=';
  var VID = 'https://obim.com.br/obras/anuncio-v2.mp4', POS = 'https://obim.com.br/obras/anuncio.webp';
  var bc = /bimcursos/.test(location.hostname);
  var T = bc ? {
    kk: 'OFFICE BIM · A EMPRESA POR TRÁS DA BIM CURSOS',
    h: 'O que você aprende aqui, a gente <em>aplica em projetos reais</em>',
    p: 'A BIM CURSOS nasceu da Office BIM, escritório de projetos de infraestrutura e edificações em BIM. Veja como um terreno vira loteamento ou condomínio: do estudo de viabilidade ao projeto completo e à obra.',
    li: ['Projetos completos em BIM: terraplenagem, pavimentação, sinalização, drenagem, esgoto, abastecimento e pontos da rede elétrica',
         'Seções, perfis, quantitativos e orçamento saindo direto do modelo',
         'Aluno ou profissional da área: seja parceiro técnico e receba até 30% do valor do contrato'],
    a1: ['🤝 Quero ser parceiro técnico', WA + encodeURIComponent('Olá! Sou aluno(a) da BIM CURSOS e quero ser parceiro técnico da Office BIM.')],
    a2: ['Conhecer a Office BIM →', 'https://obim.com.br'],
    a3: ['📍 Tenho um terreno: análise gratuita', WA + encodeURIComponent('Olá! Vi o vídeo na BIM CURSOS e quero a análise de viabilidade gratuita do meu terreno. Segue a localização:')],
    nt: 'A análise de viabilidade é gratuita. O projeto completo é contratado, com valor fechado ou permuta em lotes.'
  } : {
    kk: 'ESTUDO DE VIABILIDADE GRATUITO',
    h: 'Tem um grande terreno? Descubra <em>quantos lotes ele rende</em>',
    p: 'Fazemos a análise de viabilidade do seu loteamento ou condomínio: quantos lotes cabem, o traçado das ruas e o potencial do empreendimento, antes de qualquer investimento.',
    li: ['Projeto completo em BIM: terraplenagem, pavimentação, sinalização, drenagem, esgoto, abastecimento e pontos da rede elétrica',
         'Tudo compatibilizado antes da obra, com quantitativos e orçamento',
         'Memorial descritivo e planta de cada lote para aprovação e registro',
         'Pagamento em valor fechado ou permuta em lotes do próprio empreendimento'],
    a1: ['📍 Enviar a localização do meu terreno', WA + encodeURIComponent('Olá! Vi o vídeo no site da Office BIM e quero a análise de viabilidade gratuita do meu terreno. Segue a localização:')],
    a2: ['🤝 Sou profissional: quero ser parceiro', WA + encodeURIComponent('Olá! Sou profissional da área e quero ser parceiro técnico da Office BIM.')],
    a3: null, form: true,
    nt: 'A análise de viabilidade é gratuita. O projeto completo é contratado, com valor fechado ou permuta em lotes. Atendemos todo o Brasil.'
  };
  var css = '\
#ob-anuncio{color:#e2e8f0;background:radial-gradient(900px 420px at 85% -10%,rgba(255,106,0,.16),transparent 60%),linear-gradient(180deg,#0b1220,#0f1d3d);padding:34px 18px 38px;font-family:Inter,system-ui,sans-serif}\
#ob-anuncio *{box-sizing:border-box}#ob-anuncio .in{max-width:1220px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:26px;align-items:center}\
#ob-anuncio .vd{position:relative;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 60px rgba(0,0,0,.45);background:#000;aspect-ratio:16/9}\
#ob-anuncio video{display:block;width:100%;height:100%;object-fit:cover;background:#000}\
#ob-anuncio .pl{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(180deg,rgba(11,18,32,0),rgba(11,18,32,.35));border:0;cursor:pointer;padding:0}\
#ob-anuncio .pl span{width:84px;height:84px;border-radius:99px;background:#ff6a00;display:grid;place-items:center;box-shadow:0 0 0 0 rgba(255,106,0,.6);animation:obaP 2.2s infinite}\
#ob-anuncio .pl span:before{content:"";margin-left:7px;border-left:26px solid #fff;border-top:16px solid transparent;border-bottom:16px solid transparent}\
#ob-anuncio .pl b{position:absolute;right:14px;top:14px;color:#fff;font:800 .85rem Inter,sans-serif;background:rgba(11,18,32,.75);padding:7px 12px;border-radius:99px}\
#ob-anuncio .kk{font:700 .78rem Inter,sans-serif;letter-spacing:.08em;color:#ffb36b;text-transform:uppercase}\
#ob-anuncio h2{margin:8px 0 10px;font:800 clamp(1.6rem,3.4vw,2.5rem)/1.08 "Space Grotesk",Inter,sans-serif;color:#fff}#ob-anuncio h2 em{font-style:normal;color:#ff6a00}\
#ob-anuncio p{margin:0 0 12px;color:#cbd5e1;line-height:1.55}\
#ob-anuncio ul{margin:0 0 16px;padding:0;list-style:none;display:grid;gap:8px}#ob-anuncio li{position:relative;padding-left:26px;color:#e2e8f0;font-size:.95rem;line-height:1.45}\
#ob-anuncio li:before{content:"✓";position:absolute;left:0;top:0;width:18px;height:18px;border-radius:99px;background:#22c55e;color:#06210f;font:900 .72rem/18px Inter,sans-serif;text-align:center}\
#ob-anuncio .ac{display:flex;flex-wrap:wrap;gap:10px}#ob-anuncio .ac a{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:12px 18px;border-radius:999px;font-weight:800;text-decoration:none;color:#fff;border:1px solid rgba(255,255,255,.3)}\
#ob-anuncio .ac a.p{background:#ff6a00;border-color:#ff6a00}#ob-anuncio .nt{margin:12px 0 0;font-size:.8rem;color:#94a3b8}\
#ob-anuncio h2{display:block!important}#ob-anuncio h2 em{display:inline!important;font-style:normal!important;color:#ff6a00!important}\
#ob-anuncio .ac a{background:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;box-shadow:none!important}#ob-anuncio .ac a.p{background:#ff6a00!important;border-color:#ff6a00!important}\
#ob-anuncio.top{padding-top:96px}\
#ob-anuncio .lf{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 10px;padding:14px;border-radius:16px;background:rgba(37,211,102,.08);border:1px solid rgba(37,211,102,.35)}\
#ob-anuncio .lf b{grid-column:1/-1;color:#fff;font-size:.95rem}#ob-anuncio .lf label{display:flex;flex-direction:column;gap:4px;font-size:.78rem;color:#cbd5e1}\
#ob-anuncio .lf input,#ob-anuncio .lf select{min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.25)!important;background:#0b1220!important;color:#fff!important;padding:0 12px;font:16px Inter,sans-serif;width:100%}\
#ob-anuncio .lf .w{grid-column:1/-1}\
#ob-anuncio .wa{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;border:0;border-radius:999px;background:#25d366!important;color:#fff!important;font:800 1.02rem Inter,sans-serif;cursor:pointer;box-shadow:0 10px 26px rgba(37,211,102,.35);animation:obaW 2.4s infinite}\
#ob-anuncio .wa svg{width:24px;height:24px;fill:#fff}\
@keyframes obaW{0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}50%{box-shadow:0 0 0 12px rgba(37,211,102,0)}}\
@media(max-width:520px){#ob-anuncio .lf{grid-template-columns:1fr}}\
@keyframes obaP{0%,100%{box-shadow:0 0 0 0 rgba(255,106,0,.6)}50%{box-shadow:0 0 0 14px rgba(255,106,0,0)}}\
@media(prefers-reduced-motion:reduce){#ob-anuncio .pl span{animation:none}}\
@media(max-width:900px){#ob-anuncio .in{grid-template-columns:1fr}#ob-anuncio .ac a{flex:1 1 100%}}';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render(el) {
    if (!el || el.dataset.ok) return; el.dataset.ok = '1'; if (!bc) el.classList.add('top');
    if (!document.getElementById('ob-anuncio-css')) { var st = document.createElement('style'); st.id = 'ob-anuncio-css'; st.textContent = css; document.head.appendChild(st); }
    var ac = [T.a1, T.a2, T.a3].filter(Boolean).map(function (a, i) {
      var ext = /^https?:/.test(a[1]); return '<a class="' + (i === 0 ? 'p' : '') + '" href="' + esc(a[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a[0]) + '</a>'; }).join('');
    var WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
    if (T.form) ac = '<form class="lf" data-wa-direto><b>Solicite sua análise gratuita</b>'
      + '<label>Cidade/UF<input name="c" autocomplete="address-level2" placeholder="Ex.: Santarém/PA"></label>'
      + '<label>Área aproximada (ha)<input name="a" inputmode="decimal" placeholder="Ex.: 12"></label>'
      + '<label class="w">Matrícula do imóvel<select name="m"><option value="">Selecione</option><option>Regularizada</option><option>Em regularização</option><option>Não sei informar</option></select></label>'
      + '<label class="w">Localização (link do Google Maps ou coordenadas)<input name="l" placeholder="Cole aqui o link ou as coordenadas"></label>'
      + '<button class="wa" type="submit">' + WAI + 'Solicitar análise gratuita pelo WhatsApp</button></form>'
      + '<div class="ac" data-wa-direto><a href="' + esc(T.a2[1]) + '" target="_blank" rel="noopener">' + esc(T.a2[0]) + '</a></div>';
    el.innerHTML = '<div class="in"><div class="vd"><video preload="none" playsinline controls poster="' + POS + '"><source src="' + VID + '" type="video/mp4"></video>'
      + '<button class="pl" type="button" aria-label="Assistir ao vídeo"><span></span><b>▶ Assista · 1 min</b></button></div>'
      + '<div><span class="kk">' + esc(T.kk) + '</span><h2>' + T.h + '</h2><p>' + esc(T.p) + '</p><ul>' + T.li.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      + (T.form ? ac : '<div class="ac" data-wa-direto>' + ac + '</div>') + '<p class="nt">' + esc(T.nt) + '</p></div></div>';
    var f = el.querySelector('form.lf');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); var g = function (n) { return (f.elements[n].value || '').trim(); };
      var msg = 'Olá! Vi o vídeo no site da Office BIM e quero a análise de viabilidade gratuita do meu terreno.\n\nCidade/UF: ' + (g('c') || '') + '\nÁrea aproximada: ' + (g('a') ? g('a') + ' ha' : '') + '\nMatrícula: ' + (g('m') || '') + '\nLocalização: ' + (g('l') || '');
      var u = WA + encodeURIComponent(msg); var w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u; });
    if (location.hash === '#viabilidade') setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400);
    var v = el.querySelector('video'), b = el.querySelector('.pl');
    b.onclick = function () { b.remove(); v.play().catch(function () {}); };
    v.addEventListener('play', function () { if (b.parentNode) b.remove(); });
  }
  window.obAnuncio = render;
  var el = document.getElementById('ob-anuncio'); if (el) render(el);
})();
