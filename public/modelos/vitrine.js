/* Vitrine dos modelos BIM 3D da Office BIM.
   O mesmo arquivo é publicado em obim.com.br/modelos/vitrine.js e bimcursos.com/modelos/vitrine.js
   (fonte única: os dois sites mostram sempre os mesmos modelos). Uso: <section id="ob-vitrine"></section> + este script. */
(function () {
  var M = [
    { slug: 'villagran', cat: 'cond', resumo: '207 lotes com viário, drenagem, esgoto com ETE, água e energia no mesmo modelo.', novo: true, nome: 'Condomínio Villagran · Rios Village Marina', curto: 'Villagran', cidade: 'Ananindeua/PA', sub: 'infraestrutura completa em BIM',
      img: '/modelos/villagran/capa_aerea.webp', img2: '/modelos/villagran/capa_rua.webp',
      txt: 'Viário com interseções e rotatórias, 207 lotes, drenagem, esgoto com ETE, água com reservatório elevado e rede elétrica, tudo compatibilizado no mesmo modelo.',
      nums: [['207', 'lotes'], ['8', 'disciplinas'], ['2.365', 'elementos BIM'], ['0', 'interferências']] },
    { slug: 'essenza', cat: 'cond', resumo: '119 lotes com terraplenagem, drenagem, esgoto, água e energia compatibilizados.', nome: 'Condomínio Essenza', curto: 'Essenza', cidade: 'Santarém/PA',
      img: '/modelos/essenza/fachada_card.webp', img2: '/modelos/essenza/preview.webp',
      txt: 'Viário com terraplenagem, 119 lotes, drenagem, esgoto com ETE, água com reservatório e energia, tudo compatibilizado no mesmo modelo.',
      nums: [['119', 'lotes'], ['8', 'disciplinas'], ['1.266', 'elementos BIM'], ['0', 'choques físicos']] },
    { slug: 'base-silo-sl24', cat: 'est', resumo: 'Fundação de silo com 16 estacas, viga anel e todas as armaduras em 3D, barra a barra.', so3d: true, novo: true, nome: 'Base de Silo Metálico · Estrutural', curto: 'Base de silo', cidade: 'Santarém/PA', sub: 'projeto estrutural em BIM com armaduras em 3D',
      img: '/modelos/base-silo-sl24/capa_armadura.webp', img2: '/modelos/base-silo-sl24/preview.webp',
      txt: 'Base de silo de 7,27 m para armazém de grãos: 16 estacas hélice contínua, blocos de coroamento, viga anel 35 × 80 com nichos de ancoragem e todas as armaduras no diâmetro real, com dobras no raio do pino e compatibilizadas barra a barra.',
      nums: [['16', 'estacas Ø50'], ['35×80', 'viga anel'], ['1.157', 'elementos BIM'], ['0', 'interferências']] },
    { slug: 'morarbem', cat: 'terra', resumo: 'Três platôs escalonados com volumes de corte e aterro e pontos de locação para o RTK.', novo: true, nome: 'Residencial Morar Bem · Terraplenagem', curto: 'Morar Bem', cidade: 'Santarém/PA', sub: 'terraplenagem de platôs em BIM',
      img: '/modelos/morarbem/capa_3d.webp', img2: '/modelos/morarbem/capa_platos.webp',
      txt: 'Terraplenagem de três platôs escalonados no Civil 3D, encaixados na rua da frente projetada primeiro: platôs planos a 1,5%, entrada de veículos no nível da calçada, muros de contenção, notas de serviço DER com volumes, curvas de nível e pontos de locação para o RTK.',
      nums: [['3', 'platôs'], ['1.072 m³', 'corte'], ['595 m³', 'aterro'], ['88', 'pontos de locação']] }
  ];
  var CAT = { cond: 'Condomínios e loteamentos', est: 'Estruturas', terra: 'Terraplenagem' };
  var css = '\
#ob-vitrine{position:relative;color:#e2e8f0;background:linear-gradient(180deg,#0b1220,#0f1d3d);padding:56px 18px 60px;font-family:Inter,system-ui,sans-serif}\
#ob-vitrine *{box-sizing:border-box}\
#ob-vitrine .in{max-width:1220px;margin:0 auto}\
#ob-vitrine .kk{display:inline-flex;align-items:center;gap:8px;font:700 .78rem Inter,sans-serif;letter-spacing:.1em;color:#93c5fd;text-transform:uppercase}\
#ob-vitrine .kk i{width:8px;height:8px;border-radius:9px;background:#22c55e}\
#ob-vitrine h2{margin:10px 0 8px;font:800 clamp(1.7rem,3.6vw,2.6rem)/1.08 "Space Grotesk",Inter,sans-serif;color:#fff}\
#ob-vitrine h2 em{font-style:normal;color:#60a5fa}\
#ob-vitrine .sub{margin:0 0 20px;color:#cbd5e1;max-width:720px;line-height:1.55}\
#ob-vitrine .fl{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}\
#ob-vitrine .fl button{font:700 .88rem Inter,sans-serif;color:#cbd5e1;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:99px;padding:9px 16px;cursor:pointer}\
#ob-vitrine .fl button.on{background:#2563eb;border-color:#2563eb;color:#fff}\
#ob-vitrine .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:18px}\
#ob-vitrine .cd{border-radius:18px;overflow:hidden;background:#0b1a33;border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;transition:transform .2s,border-color .2s}\
#ob-vitrine .cd:hover{transform:translateY(-3px);border-color:rgba(96,165,250,.6)}\
#ob-vitrine .cd[hidden]{display:none}\
#ob-vitrine .im{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#0b1a33}\
#ob-vitrine .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .8s,transform 6s}\
#ob-vitrine .im img.b{opacity:0}#ob-vitrine .cd.alt .im img.b{opacity:1}#ob-vitrine .cd.alt .im img.a{opacity:0}#ob-vitrine .cd:hover .im img{transform:scale(1.05)}\
#ob-vitrine .play{position:absolute;right:12px;bottom:12px;width:48px;height:48px;border-radius:99px;background:#2563eb;display:grid;place-items:center;box-shadow:0 6px 20px rgba(0,0,0,.4)}\
#ob-vitrine .play:before{content:"";margin-left:4px;border-left:15px solid #fff;border-top:9px solid transparent;border-bottom:9px solid transparent}\
#ob-vitrine .bd{position:absolute;left:12px;top:12px;display:flex;gap:6px}\
#ob-vitrine .bd b{color:#fff;font:800 .7rem Inter,sans-serif;padding:5px 10px;border-radius:99px;background:rgba(11,18,32,.78);border:1px solid rgba(255,255,255,.2)}\
#ob-vitrine .bd b.n{background:#f97316;border-color:#f97316}\
#ob-vitrine .tx{padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px;flex:1}\
#ob-vitrine .tx h3{margin:0;font:800 1.12rem/1.2 "Space Grotesk",Inter,sans-serif;color:#fff}\
#ob-vitrine .tx .lc{margin:-4px 0 0;color:#94a3b8;font-size:.82rem}\
#ob-vitrine .tx>p{margin:0;color:#cbd5e1;line-height:1.45;font-size:.9rem}\
#ob-vitrine .nm{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:auto}\
#ob-vitrine .nm div{background:rgba(255,255,255,.05);border-radius:10px;padding:7px 4px;text-align:center}\
#ob-vitrine .nm b{display:block;font:800 1rem "Space Grotesk",Inter,sans-serif;color:#93c5fd}#ob-vitrine .nm span{font-size:.66rem;color:#94a3b8}\
#ob-vitrine .ac{display:grid;grid-template-columns:1fr 1fr;gap:8px}\
#ob-vitrine .ac a{display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:12px;font-weight:800;font-size:.86rem;text-decoration:none;color:#fff;border:1px solid rgba(255,255,255,.25)}\
#ob-vitrine .ac a.p{background:#2563eb;border-color:#2563eb}#ob-vitrine .ac a:hover{filter:brightness(1.12)}\
#ob-vitrine .how{margin:20px 0 0;color:#94a3b8;font-size:.86rem}\
@media(max-width:600px){#ob-vitrine{padding:40px 12px 44px}#ob-vitrine .gr{grid-template-columns:1fr}}';
  function card(m) {
    var u = '/modelos/' + m.slug + '/';
    return '<article class="cd" data-c="' + m.cat + '"><a class="im" href="' + u + '#apresentacao" aria-label="Assistir a apresentação do ' + m.nome + '">' +
      '<img class="a" src="' + m.img + '" alt="Modelo BIM 3D do ' + m.nome + '" loading="lazy"><img class="b" src="' + m.img2 + '" alt="" loading="lazy">' +
      '<span class="bd">' + (m.novo ? '<b class="n">NOVO</b>' : '') + '<b>' + CAT[m.cat] + '</b></span><span class="play" aria-hidden="true"></span></a>' +
      '<div class="tx"><h3>' + m.nome + '</h3><p class="lc">📍 ' + m.cidade + '</p><p>' + m.resumo + '</p>' +
      '<div class="nm">' + m.nums.slice(0, 3).map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="ac"><a class="p" href="' + u + '#apresentacao">▶ Apresentação</a><a href="' + u + '">Explorar em 3D</a></div></div></article>';
  }
  function render(el) {
    if (!el || el.dataset.ok) return; el.dataset.ok = '1';
    if (!document.getElementById('ob-vit-css')) { var st = document.createElement('style'); st.id = 'ob-vit-css'; st.textContent = css; document.head.appendChild(st); }
    var cats = Object.keys(CAT).filter(function (c) { return M.some(function (m) { return m.cat === c; }); });
    el.innerHTML = '<div class="in"><span class="kk"><i></i>Portfólio BIM interativo</span>' +
      '<h2>Nossos projetos em <em>BIM 3D</em>: abra e explore</h2>' +
      '<p class="sub">Condomínios, estruturas e terraplenagem modelados de verdade. Toque em um projeto: a apresentação começa sozinha, e você pode girar, aproximar e tocar em cada elemento. Funciona no celular e no computador.</p>' +
      '<div class="fl"><button class="on" data-f="">Todos (' + M.length + ')</button>' + cats.map(function (c) { return '<button data-f="' + c + '">' + CAT[c] + '</button>'; }).join('') + '</div>' +
      '<div class="gr">' + M.map(card).join('') + '</div>' +
      '<p class="how">Como usar: toque em ▶ Apresentação · gire e aproxime com o dedo ou o mouse · toque em um elemento para ver as informações.</p></div>';
    el.querySelector('.fl').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; el.querySelectorAll('.fl button').forEach(function (x) { x.classList.toggle('on', x === b); }); el.querySelectorAll('.cd').forEach(function (c) { c.hidden = !!b.dataset.f && c.dataset.c !== b.dataset.f; }); };
    var cards = el.querySelectorAll('.cd'); var k = 0;
    setInterval(function () { k++; cards.forEach(function (c, i) { c.classList.toggle('alt', (k + i) % 2 === 1); }); }, 4500);
  }
  // a seção "outros" foi unificada na vitrine principal
  window.obVitrineOutros = function (el) { if (el) el.style.display = 'none'; };
  window.obVitrine = render;
  function boot() { render(document.getElementById('ob-vitrine')); window.obVitrineOutros(document.getElementById('ob-vitrine-outros')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
