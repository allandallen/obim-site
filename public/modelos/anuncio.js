/* Vídeo de apresentação da Office BIM (estudo de viabilidade de loteamentos e condomínios).
   O mesmo arquivo é publicado em obim.com.br/modelos/anuncio.js e bimcursos.com/modelos/anuncio.js.
   Uso: <section id="ob-anuncio"></section> + este script. Na BIM CURSOS o texto apresenta a Office BIM aos alunos. */
(function () {
  var WA = 'https://wa.me/5593991863444?text=';
  var SB = 'https://qjunaahcantfiscligvs.supabase.co', SBK = 'sb_publishable_IeLlzcOWO7bc6eUyhvnMWg_jtEbMh32';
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
    kk: 'ESTUDO DE VIABILIDADE GRATUITO · INFRAESTRUTURA EM BIM',
    h: 'Tem um grande terreno ou uma obra de infraestrutura? <em>Fale com a Office BIM</em>',
    p: 'Para loteamentos e condomínios, fazemos a análise de viabilidade gratuita: quantos lotes cabem, o traçado das ruas e o potencial do empreendimento. Também projetamos rodovias, terraplenagem, bases armazenadoras, portos e edificações.',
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
#ob-anuncio .lf .w{grid-column:1/-1}#ob-anuncio .lf .ms{grid-column:1/-1;color:#86efac;font-size:.82rem;min-height:1em}#ob-anuncio .lf .ms.er{color:#fca5a5}\
#ob-anuncio .sv{max-width:1220px;margin:26px auto 0}#ob-anuncio .sv h3{margin:0 0 12px;color:#fff;font:800 clamp(1.15rem,2.2vw,1.5rem) "Space Grotesk",Inter,sans-serif}\
#ob-anuncio .sg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}#ob-anuncio .sc{position:relative;display:block;aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.12);color:#fff!important;text-decoration:none;background:#0b1220}\
#ob-anuncio .sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}#ob-anuncio .sc:hover img{transform:scale(1.05)}\
#ob-anuncio .sc span{position:absolute;left:0;right:0;bottom:0;padding:28px 12px 10px;background:linear-gradient(180deg,transparent,rgba(2,6,23,.94))}#ob-anuncio .sc b{display:block;font-size:.95rem;line-height:1.2}#ob-anuncio .sc small{display:block;color:#cbd5e1;font-size:.76rem;margin-top:3px;line-height:1.35}\
@media(max-width:900px){#ob-anuncio .sg{grid-template-columns:repeat(2,minmax(0,1fr))}}\
#ob-anuncio .wa{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:10px;min-height:54px;border:0;border-radius:999px;background:#25d366!important;color:#fff!important;font:800 1.02rem Inter,sans-serif;cursor:pointer;box-shadow:0 10px 26px rgba(37,211,102,.35);animation:obaW 2.4s infinite}\
#ob-anuncio .wa svg{width:24px;height:24px;fill:#fff}\
@keyframes obaW{0%,100%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}50%{box-shadow:0 0 0 12px rgba(37,211,102,0)}}\
@media(max-width:520px){#ob-anuncio .lf{grid-template-columns:1fr}}\
@keyframes obaP{0%,100%{box-shadow:0 0 0 0 rgba(255,106,0,.6)}50%{box-shadow:0 0 0 14px rgba(255,106,0,0)}}\
@media(prefers-reduced-motion:reduce){#ob-anuncio .pl span{animation:none}}\
@media(max-width:900px){#ob-anuncio .in{grid-template-columns:1fr}#ob-anuncio .ac a{flex:1 1 100%}}';
  // Botão "Como entregamos o seu estudo": abre uma janela com prazo, conteúdo e próximos passos (só no site da Office BIM)
  css += '\
#ob-anuncio .eb{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:12px 16px;border-radius:16px;border:1.5px solid #ff6a00!important;background:rgba(255,106,0,.12)!important;color:#fff!important;font:800 1rem/1.25 Inter,sans-serif;text-align:left;cursor:pointer}\
#ob-anuncio .eb i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#ff6a00;font-style:normal;font-size:1.2rem}#ob-anuncio .eb small{display:block;margin-top:2px;font:500 .84rem Inter,sans-serif;color:#ffd9bd}#ob-anuncio .eb u{margin-left:auto;text-decoration:none;font-size:1.3rem;color:#ffb36b}\
dialog.ob-est{width:min(760px,calc(100vw - 20px));max-height:calc(100dvh - 24px);margin:auto;padding:0;border:1px solid rgba(255,255,255,.16);border-radius:20px;background:#0f1a33;color:#e2e8f0;font-family:Inter,system-ui,sans-serif;overflow:auto;overscroll-behavior:contain}dialog.ob-est::backdrop{background:rgba(2,6,23,.8)}\
.ob-est *{box-sizing:border-box}.ob-est header{position:sticky!important;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:14px 18px;background:#0f1a33!important;border-bottom:1px solid rgba(255,255,255,.1)}.ob-est header h2{margin:0!important;flex:1;font:800 1.2rem/1.2 "Space Grotesk",Inter,sans-serif!important;color:#fff}\
.ob-est .x{flex:none;width:44px;height:44px;border-radius:99px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;font-size:1.2rem;cursor:pointer}.ob-est .bd{padding:18px}\
.ob-est .pz{display:flex;align-items:center;gap:16px;padding:16px;border-radius:16px;background:rgba(255,106,0,.14);border:1px solid rgba(255,106,0,.5)}.ob-est .pz b{flex:none;font:800 2rem/1 "Space Grotesk",Inter,sans-serif;color:#ff8a3c}.ob-est .pz span{font-size:.93rem;line-height:1.45}\
.ob-est h3{margin:22px 0 10px;font:800 1.05rem "Space Grotesk",Inter,sans-serif;color:#fff}.ob-est ol{margin:0;padding:0;list-style:none;display:grid;gap:12px;counter-reset:e}.ob-est ol li{counter-increment:e;position:relative;padding-left:44px;font-size:.93rem;line-height:1.45;color:#cbd5e1}.ob-est ol li:before{content:counter(e);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:99px;background:#1d4ed8;color:#fff;font:800 .9rem/30px Inter,sans-serif;text-align:center}.ob-est ol b{display:block;color:#fff}\
.ob-est .gl{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ob-est figure{margin:0}.ob-est figure.w{grid-column:1/-1}.ob-est figure img{display:block;width:100%;height:auto;background:#fff;border-radius:12px;border:1px solid rgba(255,255,255,.14)}.ob-est figcaption{margin-top:5px;font-size:.82rem;line-height:1.35;color:#cbd5e1}\
.ob-est .ad{position:relative;aspect-ratio:1300/1180;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.16);--p:50%}.ob-est .ad img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ob-est .ad .dp{clip-path:inset(0 0 0 var(--p))}.ob-est .ad i{position:absolute;top:0;bottom:0;left:var(--p);width:3px;margin-left:-1px;background:#fff}.ob-est .ad i:after{content:"⇆";position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:99px;background:#ff6a00;color:#fff;font:800 1.2rem/44px Inter,sans-serif;text-align:center}.ob-est .ad span{position:absolute;top:10px;padding:5px 11px;border-radius:99px;background:rgba(2,6,23,.8);color:#fff;font-size:.78rem;font-weight:700}.ob-est .l1{left:10px}.ob-est .l2{right:10px}.ob-est .ad input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.ob-est .ad input:focus-visible{opacity:.25}\
.ob-est .it{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:7px;font-size:.93rem}.ob-est .it li:before{content:"✓";margin-right:9px;color:#4ade80;font-weight:900}\
.ob-est .bt{display:grid;gap:10px;margin-top:20px}.ob-est .bt a,.ob-est .bt button{display:flex;align-items:center;justify-content:center;min-height:50px;padding:10px 18px;border-radius:99px;font:800 1rem Inter,sans-serif;text-decoration:none;text-align:center;cursor:pointer;color:#fff;border:1px solid rgba(255,255,255,.35);background:transparent}.ob-est .bt .p{background:#ff6a00;border-color:#ff6a00}.ob-est .nt{margin:14px 0 0;font-size:.8rem;line-height:1.45;color:#94a3b8}';
  var EST = '<header><h2>Como entregamos o seu estudo</h2><button class="x" type="button" aria-label="Fechar">✕</button></header><div class="bd">'
    + '<div class="pz"><b>2 dias</b><span>É o prazo para o seu estudo de viabilidade ficar pronto, contado de quando recebemos a localização e os dados do terreno.</span></div>'
    + '<h3>Veja o terreno virar loteamento</h3><div class="ad"><img src="/obras/estudo-antes.webp?v=2" alt="Terreno visto de cima, antes do estudo"><img class="dp" src="/obras/estudo-depois.webp?v=2" alt="O mesmo terreno com ruas, quadras e lotes desenhados"><span class="l1">Antes</span><span class="l2">Depois</span><i></i><input type="range" min="0" max="100" value="50" aria-label="Arraste para comparar antes e depois"></div>'
    + '<h3>O que você recebe, em PDF pelo WhatsApp</h3><div class="gl"><figure class="w"><img src="/obras/estudo-lotes.webp?v=2" width="1370" height="732" alt="Quadra inteira com 26 lotes numerados e medidos" loading="lazy"><figcaption>Cada quadra inteira, com número, medida e área dos lotes</figcaption></figure><figure><img src="/obras/estudo-planta.webp?v=2" alt="Planta geral do loteamento" loading="lazy"><figcaption>Planta geral do loteamento</figcaption></figure><figure><img src="/obras/estudo-rua.webp?v=2" alt="Corte da rua com calçadas e redes" loading="lazy"><figcaption>Ruas, calçadas e redes</figcaption></figure></div>'
    + '<ul class="it"><li>Conferência da lei do município</li><li>Custo estimado da obra</li><li>Previsão de vendas e retorno</li></ul>'
    + '<h3>E depois do estudo?</h3><ol><li><b>Conversamos</b>Tiramos dúvidas e ajustamos o traçado e os lotes.</li><li><b>Confirmamos</b>Matrícula, zoneamento e diretrizes da Prefeitura.</li><li><b>Projeto completo</b>Proposta com valor fechado ou permuta em lotes.</li></ol>'
    + '<div class="bt"><button class="p" type="button" data-ir>Quero o meu estudo gratuito</button><a href="/obras/modelo-estudo-viabilidade.pdf?v=2" target="_blank" rel="noopener">Abrir o modelo completo (PDF)</a></div>'
    + '<p class="nt">Custos, vendas e retorno são estimativas, e a aprovação depende da Prefeitura e do cartório. Sem levantamento do terreno, as medidas são aproximadas.</p></div>';
  function estudo(el) {
    var d = document.querySelector('dialog.ob-est');
    if (!d) { d = document.createElement('dialog'); d.className = 'ob-est'; d.setAttribute('aria-label', 'Como entregamos o seu estudo'); d.innerHTML = EST; document.body.appendChild(d);
      d.querySelector('.x').onclick = function () { d.close(); };
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
      var ad = d.querySelector('.ad'); ad.querySelector('input').oninput = function () { ad.style.setProperty('--p', this.value + '%'); };
      d.querySelector('[data-ir]').onclick = function () { d.close(); var f = el.querySelector('form.lf'); if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.elements.n.focus({ preventScroll: true }); } }; }
    d.showModal(); d.scrollTop = 0;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render(el) {
    if (!el || el.dataset.ok) return; el.dataset.ok = '1'; if (!bc) el.classList.add('top');
    if (!document.getElementById('ob-anuncio-css')) { var st = document.createElement('style'); st.id = 'ob-anuncio-css'; st.textContent = css; document.head.appendChild(st); }
    var ac = [T.a1, T.a2, T.a3].filter(Boolean).map(function (a, i) {
      var ext = /^https?:/.test(a[1]); return '<a class="' + (i === 0 ? 'p' : '') + '" href="' + esc(a[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a[0]) + '</a>'; }).join('');
    var WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
    if (T.form) ac = '<form class="lf" data-wa-direto novalidate><b>Fale com a gente: resposta pelo WhatsApp</b>'
      + '<label>Nome<input name="n" autocomplete="name" required placeholder="Seu nome"></label>'
      + '<label>WhatsApp com DDD<input name="t" type="tel" autocomplete="tel" inputmode="tel" required placeholder="(48) 99999-9999"></label>'
      + '<label>E-mail<input name="e" type="email" autocomplete="email" required placeholder="voce@email.com"></label>'
      + '<label>Cidade/UF<input name="c" autocomplete="address-level2" placeholder="Ex.: Florianópolis/SC"></label>'
      + '<label class="w">O que você precisa?<select name="s"><option>Análise de viabilidade de loteamento ou condomínio (gratuita)</option><option>Projeto de rodovia ou sistema viário</option><option>Terraplenagem, medição de volumes e cubagem (mineração)</option><option>Base armazenadora, porto ou implantação industrial</option><option>Projeto de edificação</option><option>Quero ser parceiro técnico (até 30% do contrato)</option><option>Outro serviço</option></select></label>'
      + '<button class="wa" type="submit">' + WAI + 'Enviar e falar no WhatsApp</button><small class="ms" role="status"></small></form>'
      + '<div class="ac" data-wa-direto><a href="' + esc(T.a2[1]) + '" target="_blank" rel="noopener">' + esc(T.a2[0]) + '</a></div>';
    el.innerHTML = '<div class="in"><div class="vd"><video preload="none" playsinline controls poster="' + POS + '"><source src="' + VID + '" type="video/mp4"></video>'
      + '<button class="pl" type="button" aria-label="Assistir ao vídeo"><span></span><b>▶ Assista · 1 min</b></button></div>'
      + '<div><span class="kk">' + esc(T.kk) + '</span><h2>' + T.h + '</h2><p>' + esc(T.p) + '</p><ul>' + T.li.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      + (T.form ? '<button class="eb" type="button"><i>📄</i><span>Como entregamos o seu estudo<small>Pronto em 2 dias · veja um exemplo</small></span><u>›</u></button>' + ac : '<div class="ac" data-wa-direto>' + ac + '</div>') + '<p class="nt">' + esc(T.nt) + '</p></div></div>'
      + (T.form ? '<div class="sv"><h3>Além de loteamentos e condomínios, também projetamos</h3><div class="sg">'
        + [['/obras/bso-projeto.webp', 'Rodovias e sistema viário', 'Projeto geométrico, terraplenagem, pavimentação e sinalização: BSO na MT-020'],
           ['/obras/rod-2.webp', 'Terraplenagem e mineração', 'Medição de volumes, cubagem de pilhas e cavas, corte e aterro'],
           ['/obras/fh-19.webp', 'Bases armazenadoras', 'Implantação de silos, moega e pátios: FH Agro, Mojuí dos Campos/PA'],
           ['/obras/cn-9.webp', 'Portos e edificações', 'Píer, galpões e pátio: Calha Norte, Santarém/PA']].map(function (c) {
          return '<a class="sc" href="/equipe#execucao"><img src="' + c[0] + '" alt="' + esc(c[1]) + '" loading="lazy"><span><b>' + esc(c[1]) + '</b><small>' + esc(c[2]) + '</small></span></a>'; }).join('')
        + '</div></div>' : '');
    var eb = el.querySelector('.eb'); if (eb) eb.onclick = function () { estudo(el); };
    var f = el.querySelector('form.lf');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); var g = function (k) { return (f.elements[k].value || '').trim(); }, ms = f.querySelector('.ms');
      var d = { nome: g('n'), telefone: g('t'), email: g('e').toLowerCase(), cidade: g('c'), servico: g('s') };
      ms.className = 'ms er';
      if (d.nome.length < 2) { ms.textContent = 'Informe o seu nome.'; f.elements.n.focus(); return; }
      if (d.telefone.replace(/\D/g, '').length < 10) { ms.textContent = 'Informe o WhatsApp com DDD.'; f.elements.t.focus(); return; }
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(d.email)) { ms.textContent = 'Informe um e-mail válido.'; f.elements.e.focus(); return; }
      ms.className = 'ms'; ms.textContent = 'Enviando…';
      var msg = 'Olá! Sou ' + d.nome + (d.cidade ? ', de ' + d.cidade : '') + '. Vim pelo site da Office BIM.\nPreciso de: ' + d.servico + '.\nE-mail: ' + d.email;
      var u = WA + encodeURIComponent(msg), w = window.open('', '_blank');
      var q = new URLSearchParams(location.search), origem = [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ') || document.referrer || 'site';
      var rpc = function (fn, body) { return fetch(SB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: SBK, 'content-type': 'application/json' }, body: JSON.stringify({ p: body }) }).then(function (r) { if (!r.ok) throw r; return r; }); };
      var fim = function () { ms.textContent = 'Recebemos seus dados! Abrindo o WhatsApp…'; if (w) w.location.href = u; else location.href = u; };
      rpc('lead_viabilidade', { nome: d.nome, telefone: d.telefone, email: d.email, cidade: d.cidade, origem: origem + ' · ' + d.servico })
        .catch(function () { return rpc('lead_salvar', { nome: d.nome, telefone: d.telefone, email: d.email, cidade: d.cidade, site: 'obim', protocolo: 'viabilidade' }); })
        .then(fim, fim); });
    if (location.hash === '#viabilidade') setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400);
    var v = el.querySelector('video'), b = el.querySelector('.pl');
    b.onclick = function () { b.remove(); v.play().catch(function () {}); };
    v.addEventListener('play', function () { if (b.parentNode) b.remove(); });
  }
  window.obAnuncio = render;
  var el = document.getElementById('ob-anuncio'); if (el) render(el);
})();
