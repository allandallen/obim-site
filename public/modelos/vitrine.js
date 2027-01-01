/* Vitrine dos modelos BIM 3D da Office BIM.
   O mesmo arquivo é publicado em obim.com.br/modelos/vitrine.js e bimcursos.com/modelos/vitrine.js
   (fonte única: os dois sites mostram sempre os mesmos modelos). Uso: <section id="ob-vitrine"></section> + este script. */
(function () {
  var M = [
    { slug: 'villagran', novo: true, nome: 'Condomínio Villagran · Rios Village Marina', curto: 'Villagran', cidade: 'Ananindeua/PA', sub: 'infraestrutura completa em BIM',
      img: '/modelos/villagran/capa_aerea.webp', img2: '/modelos/villagran/capa_rua.webp',
      txt: 'Viário com interseções e rotatórias, 207 lotes, drenagem, esgoto com ETE, água com reservatório elevado e rede elétrica, tudo compatibilizado no mesmo modelo.',
      nums: [['207', 'lotes'], ['8', 'disciplinas'], ['2.365', 'elementos BIM'], ['0', 'interferências']] },
    { slug: 'essenza', nome: 'Condomínio Essenza', curto: 'Essenza', cidade: 'Santarém/PA',
      img: '/modelos/essenza/fachada_card.webp', img2: '/modelos/essenza/preview.webp',
      txt: 'Viário com terraplenagem, 119 lotes, drenagem, esgoto com ETE, água com reservatório e energia, tudo compatibilizado no mesmo modelo.',
      nums: [['119', 'lotes'], ['8', 'disciplinas'], ['1.266', 'elementos BIM'], ['0', 'choques físicos']] },
    { slug: 'base-silo-sl24', resumo: 'Fundação de silo com 16 estacas, viga anel e todas as armaduras em 3D, barra a barra.', so3d: true, novo: true, nome: 'Base de Silo Metálico · Estrutural', curto: 'Base de silo', cidade: 'Santarém/PA', sub: 'projeto estrutural em BIM com armaduras em 3D',
      img: '/modelos/base-silo-sl24/capa_armadura.webp', img2: '/modelos/base-silo-sl24/preview.webp',
      txt: 'Base de silo de 7,27 m para armazém de grãos: 16 estacas hélice contínua, blocos de coroamento, viga anel 35 × 80 com nichos de ancoragem e todas as armaduras no diâmetro real, com dobras no raio do pino e compatibilizadas barra a barra.',
      nums: [['16', 'estacas Ø50'], ['35×80', 'viga anel'], ['1.157', 'elementos BIM'], ['0', 'interferências']] },
    { slug: 'morarbem', resumo: 'Três platôs escalonados com volumes de corte e aterro e pontos de locação para o RTK.', novo: true, nome: 'Residencial Morar Bem · Terraplenagem', curto: 'Morar Bem', cidade: 'Santarém/PA', sub: 'terraplenagem de platôs em BIM',
      img: '/modelos/morarbem/capa_3d.webp', img2: '/modelos/morarbem/capa_platos.webp',
      txt: 'Terraplenagem de três platôs escalonados no Civil 3D, encaixados na rua da frente projetada primeiro: platôs planos a 1,5%, entrada de veículos no nível da calçada, muros de contenção, notas de serviço DER com volumes, curvas de nível e pontos de locação para o RTK.',
      nums: [['3', 'platôs'], ['1.072 m³', 'corte'], ['595 m³', 'aterro'], ['88', 'pontos de locação']] }
  ];
  var css = '\
#ob-vitrine{--o:#ff6a00;--o2:#ffb36b;position:relative;color:#e2e8f0;background:radial-gradient(1200px 500px at 15% -10%,rgba(255,106,0,.18),transparent 60%),linear-gradient(180deg,#0b1220,#0f1d3d);padding:34px 18px 40px;font-family:Inter,system-ui,sans-serif;overflow:hidden}\
#ob-vitrine *{box-sizing:border-box}\
#ob-vitrine .in{max-width:1220px;margin:0 auto}\
#ob-vitrine .kk{display:inline-flex;align-items:center;gap:8px;font:700 .78rem Inter,sans-serif;letter-spacing:.08em;color:var(--o2);text-transform:uppercase}\
#ob-vitrine .kk i{width:8px;height:8px;border-radius:9px;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:obvP 1.8s infinite}\
#ob-vitrine h2{margin:8px 0 6px;font:800 clamp(1.7rem,3.8vw,2.8rem)/1.06 "Space Grotesk",Inter,sans-serif;color:#fff}\
#ob-vitrine h2 em{font-style:normal;color:var(--o)}\
#ob-vitrine .sub{margin:0 0 22px;color:#cbd5e1;max-width:760px;line-height:1.55;font-size:1.02rem}\
#ob-vitrine .gr{display:grid;grid-template-columns:1.12fr 1fr;gap:18px}\
#ob-vitrine .cd{position:relative;border-radius:22px;overflow:hidden;background:#0b1a33;border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;min-height:520px;box-shadow:0 20px 60px rgba(0,0,0,.35)}\
#ob-vitrine .im{position:relative;display:block;flex:1;min-height:260px;overflow:hidden;background:#0b1a33}\
#ob-vitrine .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 7s ease,opacity .8s}\
#ob-vitrine .im img.b{opacity:0}#ob-vitrine .cd:hover .im img.a{transform:scale(1.07)}#ob-vitrine .cd.alt .im img.b{opacity:1}#ob-vitrine .cd.alt .im img.a{opacity:0}\
#ob-vitrine .im:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,18,32,0) 45%,rgba(11,18,32,.92))}\
#ob-vitrine .play{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:2;width:78px;height:78px;border-radius:99px;background:var(--o);display:grid;place-items:center;box-shadow:0 0 0 0 rgba(255,106,0,.6);animation:obvP 2.2s infinite;transition:transform .2s}\
#ob-vitrine .play:before{content:"";margin-left:6px;border-left:24px solid #fff;border-top:15px solid transparent;border-bottom:15px solid transparent}\
#ob-vitrine .im:hover .play{transform:translate(-50%,-50%) scale(1.08)}\
#ob-vitrine .bd{position:absolute;left:16px;top:16px;z-index:2;display:flex;gap:6px;flex-wrap:wrap}\
#ob-vitrine .bd b{color:#fff;font:800 .74rem Inter,sans-serif;padding:6px 11px;border-radius:99px;background:rgba(11,18,32,.75);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(4px)}\
#ob-vitrine .bd b.n{background:var(--o);border-color:var(--o)}\
#ob-vitrine .tt{position:absolute;left:18px;right:18px;bottom:14px;z-index:2}\
#ob-vitrine .tt h3{margin:0;font:800 clamp(1.25rem,2.4vw,1.75rem)/1.1 "Space Grotesk",Inter,sans-serif;color:#fff}\
#ob-vitrine .tt p{margin:4px 0 0;color:#cbd5e1;font-size:.9rem}\
#ob-vitrine .tx{padding:14px 18px 18px;display:flex;flex-direction:column;gap:12px}\
#ob-vitrine .tx>p{margin:0;color:#cbd5e1;line-height:1.5;font-size:.95rem}\
#ob-vitrine .nm{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\
#ob-vitrine .nm div{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:9px 4px;text-align:center}\
#ob-vitrine .nm b{display:block;font:800 1.25rem "Space Grotesk",Inter,sans-serif;color:var(--o2)}#ob-vitrine .nm span{font-size:.68rem;color:#94a3b8}\
#ob-vitrine .ac{display:flex;gap:8px;flex-wrap:wrap}\
#ob-vitrine .ac a{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 16px;border-radius:99px;font-weight:800;font-size:.92rem;text-decoration:none;color:#fff;border:1px solid rgba(255,255,255,.28)}\
#ob-vitrine .ac a.p{background:var(--o);border-color:var(--o);flex:1 1 220px}#ob-vitrine .ac a:hover{filter:brightness(1.1)}\
#ob-vitrine .how{margin:18px 0 0;display:flex;gap:10px 22px;flex-wrap:wrap;color:#94a3b8;font-size:.88rem}#ob-vitrine .how b{color:#e2e8f0}\
@keyframes obvP{0%,100%{box-shadow:0 0 0 0 rgba(255,106,0,.55)}50%{box-shadow:0 0 0 14px rgba(255,106,0,0)}}\
@media(prefers-reduced-motion:reduce){#ob-vitrine .play,#ob-vitrine .kk i{animation:none}}\
@media(max-width:900px){#ob-vitrine .gr{grid-template-columns:1fr}#ob-vitrine .cd{min-height:0}#ob-vitrine .im{min-height:230px;flex:none;height:56vw;max-height:340px}#ob-vitrine .nm{grid-template-columns:repeat(2,1fr)}#ob-vitrine{padding:26px 12px 30px}#ob-vitrine .ac a{flex:1 1 45%}#ob-vitrine .ac a.p{flex:1 1 100%}}\
#ob-vitrine-outros{--o:#ff6a00;--o2:#ffb36b;position:relative;color:#e2e8f0;background:linear-gradient(180deg,#0f1d3d,#0b1220);font-family:Inter,system-ui,sans-serif;padding:36px 18px 40px!important}\
#ob-vitrine-outros *{box-sizing:border-box}\
#ob-vitrine-outros .in{max-width:1220px;margin:0 auto}\
#ob-vitrine-outros .kk{display:inline-flex;align-items:center;gap:8px;font:700 .78rem Inter,sans-serif;letter-spacing:.08em;color:var(--o2);text-transform:uppercase}\
#ob-vitrine-outros .kk i{width:8px;height:8px;border-radius:9px;background:#22c55e}\
#ob-vitrine-outros h2{margin:8px 0 6px;font-weight:800;font-family:"Space Grotesk",Inter,sans-serif;line-height:1.1;color:#fff}\
#ob-vitrine-outros h2 em{font-style:normal;color:var(--o)}\
#ob-vitrine-outros .sub{color:#cbd5e1;max-width:760px;line-height:1.55}\
#ob-vitrine-outros .play{position:absolute;border-radius:99px;background:var(--o);display:grid;place-items:center}\
#ob-vitrine-outros .play:before{content:"";border-left:solid #fff;border-top:solid transparent;border-bottom:solid transparent}\
#ob-vitrine-outros h2{font-size:clamp(1.3rem,2.6vw,1.8rem)!important}\
#ob-vitrine-outros .sub{margin-bottom:14px}\
#ob-vitrine-outros .gm{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,320px));gap:14px}\
#ob-vitrine-outros .mc{display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#0b1a33;border:1px solid rgba(255,255,255,.12);text-decoration:none;color:#e2e8f0;transition:transform .2s,border-color .2s}\
#ob-vitrine-outros .mc:hover{transform:translateY(-3px);border-color:var(--o)}\
#ob-vitrine-outros .mi{position:relative;aspect-ratio:16/9;overflow:hidden}\
#ob-vitrine-outros .mi img{width:100%;height:100%;object-fit:cover;display:block}\
#ob-vitrine-outros .mi .play{width:46px;height:46px;top:auto;left:auto;right:10px;bottom:10px;transform:none;animation:none}\
#ob-vitrine-outros .mi .play:before{border-left-width:14px;border-top-width:9px;border-bottom-width:9px;margin-left:4px}\
#ob-vitrine-outros .mt{padding:10px 12px 12px}\
#ob-vitrine-outros .mt b{display:block;color:#fff;font:800 1rem/1.2 "Space Grotesk",Inter,sans-serif}\
#ob-vitrine-outros .mt small{display:block;color:#94a3b8;margin:3px 0 6px;font-size:.78rem}\
#ob-vitrine-outros .mt p{margin:0;color:#cbd5e1;font-size:.86rem;line-height:1.4}\
@media(max-width:600px){#ob-vitrine-outros .gm{grid-template-columns:1fr}}';
  function card(m) {
    var u = '/modelos/' + m.slug + '/';
    return '<article class="cd" data-s="' + m.slug + '"><a class="im" href="' + u + '#apresentacao" aria-label="Assistir a apresentação do ' + m.nome + '">' +
      '<img class="a" src="' + m.img + '" alt="Modelo BIM 3D do ' + m.nome + '" loading="eager"><img class="b" src="' + m.img2 + '" alt="" loading="lazy">' +
      '<span class="bd">' + (m.novo ? '<b class="n">NOVO</b>' : '') + '<b>Modelo BIM interativo</b></span><span class="play" aria-hidden="true"></span>' +
      '<span class="tt"><h3>' + m.nome + '</h3><p>📍 ' + m.cidade + ' · ' + (m.sub || 'infraestrutura completa em BIM') + '</p></span></a>' +
      '<div class="tx"><p>' + m.txt + '</p><div class="nm">' + m.nums.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="ac"><a class="p" href="' + u + '#apresentacao">▶ Assistir a apresentação</a><a href="' + u + '">Explorar em 3D</a>' + (m.so3d ? '' : '<a href="' + u + '#entregaveis">Pranchas e memoriais</a><a href="' + u + '#local">Ver no mapa</a>') + '</div></div></article>';
  }
  function mini(m) { var u = '/modelos/' + m.slug + '/';
    return '<a class="mc" href="' + u + '#apresentacao" aria-label="Assistir a apresentação do ' + m.nome + '"><span class="mi"><img src="' + m.img + '" alt="Modelo BIM 3D do ' + m.nome + '" loading="lazy"><span class="play" aria-hidden="true"></span></span>' +
      '<span class="mt"><b>' + m.nome + '</b><small>📍 ' + m.cidade + ' · ' + (m.sub || '') + '</small><p>' + (m.resumo || '') + '</p></span></a>'; }
  var COND = { villagran: 1, essenza: 1 };
  function render(el, outros) {
    if (!el || el.dataset.ok) return; el.dataset.ok = '1';
    if (!document.getElementById('ob-vit-css')) { var st = document.createElement('style'); st.id = 'ob-vit-css'; st.textContent = css; document.head.appendChild(st); }
    var L = M.filter(function (m) { return outros ? !COND[m.slug] : !!COND[m.slug]; });
    if (!L.length) { el.style.display = 'none'; return; }
    el.innerHTML = outros
      ? '<div class="in"><span class="kk"><i></i>Outros projetos em BIM 3D</span>' +
        '<h2>Além de loteamentos e condomínios, <em>também projetamos</em></h2>' +
        '<p class="sub">Estruturas, terraplenagem e obras especiais. Toque no card para ver a apresentação em 3D.</p>' +
        '<div class="gm">' + L.map(mini).join('') + '</div></div>'
      : '<div class="in"><span class="kk"><i></i>Projetos reais · abra e explore agora</span>' +
        '<h2>Nossos condomínios em <em>BIM 3D</em>, do viário à última ligação</h2>' +
        '<p class="sub">Clique em um projeto: a apresentação começa sozinha. Gire, aproxime e toque em qualquer tubo, poste, poço de visita ou lote para ver as informações. Funciona no celular e no computador, sem instalar nada.</p>' +
        '<div class="gr">' + L.map(card).join('') + '</div>' +
        '<div class="how"><span><b>1.</b> Toque em “Assistir a apresentação”</span><span><b>2.</b> Gire e aproxime com o dedo ou o mouse</span><span><b>3.</b> Toque em um elemento para ver as propriedades</span><span><b>4.</b> Veja as pranchas, os memoriais e a compatibilização</span></div></div>';
    var cards = el.querySelectorAll('.cd'); var k = 0;
    setInterval(function () { k++; cards.forEach(function (c, i) { c.classList.toggle('alt', (k + i) % 2 === 1); }); }, 4500);
  }
  window.obVitrineOutros = function (el) { render(el, true); };
  window.obVitrine = render;
  function boot() { render(document.getElementById('ob-vitrine')); render(document.getElementById('ob-vitrine-outros'), true); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
