// Office BIM — nova pele visual (cores vivas, tipografia forte, movimento). Aplicada por cima do site atual.
(() => {
  if (window.__obSkin) return; window.__obSkin = 1;
  const q = new URLSearchParams(location.search);
  if (q.has('antigo')) { try { localStorage.setItem('ob-skin', '0'); } catch (e) {} }
  if (q.has('novo')) { try { localStorage.setItem('ob-skin', '1'); } catch (e) {} }
  let on = true; try { on = localStorage.getItem('ob-skin') !== '0'; } catch (e) {}
  if (!on) return;
  const L = document.createElement('link'); L.rel = 'stylesheet'; L.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap'; document.head.append(L);
  const css = `
:root,.dark{--background:224 52% 4%;--foreground:210 40% 98%;--card:224 45% 8%;--card-foreground:210 40% 98%;--popover:224 45% 8%;--popover-foreground:210 40% 98%;
  --primary:217 91% 56%;--primary-foreground:0 0% 100%;--secondary:222 40% 12%;--secondary-foreground:210 40% 98%;--muted:222 42% 9%;--muted-foreground:215 25% 72%;
  --accent:217 91% 56%;--accent-foreground:0 0% 100%;--border:218 45% 18%;--input:218 45% 18%;--ring:217 91% 56%;--radius:.9rem}
html{scroll-behavior:smooth}
body{background:hsl(224 52% 4%);color:hsl(210 40% 98%);font-family:Inter,system-ui,sans-serif}
h1,h2,h3,.font-display{font-family:"Space Grotesk",Inter,system-ui,sans-serif!important;letter-spacing:-.02em}
main>section{position:relative}
main>section:nth-of-type(odd)::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(56,189,248,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,.05) 1px,transparent 1px);background-size:44px 44px;mask-image:radial-gradient(ellipse at 50% 30%,#000 30%,transparent 75%);z-index:0}
main>section>*{position:relative;z-index:1}
.bg-muted\\/40{background:linear-gradient(180deg,hsl(224 48% 6%),hsl(224 52% 4%))!important}
/* topo */
header{background:rgba(5,8,18,.72)!important;backdrop-filter:blur(14px) saturate(1.4);border-bottom:1px solid rgba(255,255,255,.07)}
#top{background:radial-gradient(900px 520px at 85% 15%,rgba(37,99,235,.20),transparent 60%),radial-gradient(800px 600px at 0% 100%,rgba(8,145,178,.14),transparent 60%),hsl(224 52% 4%)!important}
#top h1{font-size:clamp(2.4rem,5.2vw,4.6rem)!important;line-height:1.02!important;font-weight:700!important}
#top h1 .ob-hl{background:linear-gradient(90deg,#93c5fd,#60a5fa);-webkit-background-clip:text;background-clip:text;color:transparent}
#top p{color:#cbd5e1}
#top img{border-radius:22px!important;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08),0 0 80px rgba(37,99,235,.18);animation:obFloat 7s ease-in-out infinite}
@keyframes obFloat{50%{transform:translateY(-10px)}}
/* botões */
main a[href*="wa.me"],header a[href*="wa.me"],main .bg-accent,header .bg-accent{background:linear-gradient(135deg,#2563eb,#1d4ed8)!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 12px 30px rgba(37,99,235,.35);transition:transform .2s,box-shadow .2s}
main a[href*="wa.me"]:hover,header a[href*="wa.me"]:hover,main .bg-accent:hover{transform:translateY(-2px);box-shadow:0 18px 40px rgba(37,99,235,.5)}
main a.inline-flex.border,main button.inline-flex.border:not(.flex-col){border-radius:999px!important;border-color:rgba(255,255,255,.22)!important;backdrop-filter:blur(8px)}
main button.group.flex-col{border-radius:18px!important;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015))!important;border-color:rgba(255,255,255,.08)!important;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s}
main button.group.flex-col:hover{transform:translateY(-6px);border-color:rgba(96,165,250,.5)!important;box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 50px rgba(37,99,235,.14)}
.text-accent{color:#60a5fa!important}
/* números */
main>section:nth-of-type(3){background:linear-gradient(90deg,rgba(0,48,120,.25),rgba(0,120,144,.12))!important}
main>section:nth-of-type(3) dd{font-size:clamp(1.6rem,2.8vw,2.4rem)!important;background:linear-gradient(90deg,#fff,#9fe3f0);-webkit-background-clip:text;background-clip:text;color:transparent}
/* cartões e imagens */
main article,.rounded-lg,.rounded-xl{border-radius:18px!important}
main article,main .border.bg-card,main .bg-card{background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.015))!important;border:1px solid rgba(255,255,255,.08)!important;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s}
main article:hover,main .bg-card:hover{transform:translateY(-6px);border-color:rgba(96,165,250,.5)!important;box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 0 1px rgba(96,165,250,.2),0 0 50px rgba(37,99,235,.14)}
main article img{transition:transform .8s cubic-bezier(.2,.8,.2,1)}main article:hover img{transform:scale(1.06)}
/* rótulos de seção 01 / 02 */
.ob-kick{display:inline-flex!important;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(0,120,144,.14);border:1px solid rgba(34,211,238,.35);color:#7dd3e6!important;letter-spacing:.14em}
.ob-kick::before{content:"";width:7px;height:7px;border-radius:50%;background:#22d3ee;box-shadow:0 0 12px #22d3ee}
main h2{font-size:clamp(1.9rem,3.6vw,3.1rem)!important;line-height:1.08!important}
/* faixa de tecnologias */
.ob-marq{overflow:hidden;border-block:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02);padding:16px 0}
.ob-marq div{display:flex;gap:46px;width:max-content;animation:obMarq 38s linear infinite;font:600 .95rem "Space Grotesk",Inter,sans-serif;letter-spacing:.12em;color:#94a3b8;text-transform:uppercase}
.ob-marq span{display:flex;align-items:center;gap:46px}.ob-marq span::after{content:"◆";color:#3b82f6;font-size:.6rem}
@keyframes obMarq{to{transform:translateX(-50%)}}
/* barra de progresso e entrada ao rolar */
.ob-prog{position:fixed;top:0;left:0;height:3px;z-index:9998;background:linear-gradient(90deg,#2563eb,#38bdf8);width:0;box-shadow:0 0 12px rgba(37,99,235,.6)}
.ob-rv{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.8,.2,1)}.ob-rv.in{opacity:1;transform:none}

.ob-bc{position:fixed;left:16px;bottom:18px;z-index:60;display:flex;align-items:center;gap:9px;padding:7px 14px 7px 9px;border-radius:999px;background:rgba(8,12,26,.85);border:1px solid rgba(59,130,246,.45);backdrop-filter:blur(10px);box-shadow:0 10px 30px rgba(0,0,0,.4);color:#fff!important;text-decoration:none!important;font-family:Inter,sans-serif;transition:transform .2s}
.ob-bc:hover{transform:translateY(-2px)}.ob-bc img{height:26px;width:auto}.ob-bc span{display:flex;flex-direction:column;line-height:1.05}.ob-bc small{font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:#93c5fd}.ob-bc b{font-size:.92rem}
@media(max-width:700px){.ob-bc{padding:6px;left:12px;bottom:16px}.ob-bc span{display:none}.ob-bc img{height:30px}}

.ob-wa{display:inline-flex;align-items:center;gap:8px;margin:14px auto 0;padding:10px 18px;width:max-content;border-radius:999px;font:700 .9rem Inter,sans-serif;text-decoration:none!important;background:#16a34a;color:#fff!important;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.ob-wa-w{display:flex;justify-content:center;padding:6px 0 14px}
@media (prefers-reduced-motion:reduce){.ob-rv{opacity:1;transform:none}#top img,.ob-marq div{animation:none}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const prog = document.createElement('div'); prog.className = 'ob-prog'; document.body.append(prog);
  addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  const TECH = ['Revit', 'Civil 3D', 'InfraWorks', 'Navisworks', 'BIM 360', 'GNSS / RTK', 'Estação Total', 'ONR / SIG-RI', 'REURB', 'BIM 5D', 'Clash Detection', 'Concreto Protendido', 'Estruturas Metálicas'];
  const enhance = () => {
    const main = document.querySelector('main'); if (!main) return false;
    const secs = [...main.querySelectorAll(':scope > section')]; if (secs.length < 4) return false;
    // título do topo: destaca o final da frase
    const h1 = document.querySelector('#top h1'); if (h1 && !h1.dataset.ob) { h1.dataset.ob = 1; const t = h1.textContent; const k = t.indexOf(':'); if (k > 0) h1.innerHTML = t.slice(0, k + 1) + ' <span class="ob-hl">' + t.slice(k + 1).trim() + '</span>'; }
    // logo do topo: símbolo sem caixa branca
    document.querySelectorAll('header img, footer img').forEach((lg) => { if (lg.dataset.ob || lg.offsetWidth > 140) return; lg.dataset.ob = 1; lg.src = '/ob-simbolo.webp'; lg.style.background = 'transparent'; lg.style.padding = '0'; lg.style.objectFit = 'contain'; const p = lg.parentElement; if (p && p.tagName !== 'HEADER') { p.style.background = 'transparent'; p.style.boxShadow = 'none'; p.style.border = '0'; } });
    // atalho para a escola (BIM CURSOS) no canto inferior esquerdo
    if (!document.querySelector('.ob-bc')) { const b = document.createElement('a'); b.className = 'ob-bc'; b.href = 'https://bimcursos.com'; b.target = '_blank'; b.rel = 'noopener';
      b.innerHTML = '<img src="https://bimcursos-plataforma.pages.dev/assets/brand/bimcursos-b.webp?v=4" alt=""><span><small>Nossa escola</small><b>BIM Cursos</b></span>'; document.body.append(b); }
    // WhatsApp: um único lugar. No computador fica no topo; no celular (onde o topo esconde) vira um botão pequeno acima do atalho da escola
    if (!document.querySelector('.ob-wa') && document.querySelector('footer')) { const w = document.createElement('a'); w.className = 'ob-wa'; w.href = 'https://wa.me/5593991863444'; w.target = '_blank'; w.rel = 'noopener'; w.setAttribute('aria-label', 'WhatsApp Office BIM'); const ft = document.querySelector('footer');
      w.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z"/></svg> WhatsApp Office BIM'; const wr = document.createElement('div'); wr.className = 'ob-wa-w'; wr.append(w); ft.prepend(wr); }
    // rótulos "01 / SOBRE..." viram etiquetas
    main.querySelectorAll('p,span,div').forEach((el) => { if (el.children.length === 0 && /^\d{2} \/ /.test(el.textContent.trim()) && !el.classList.contains('ob-kick')) el.classList.add('ob-kick'); });
    // faixa de tecnologias depois dos números
    if (!main.querySelector('.ob-marq') && secs[2]) { const m = document.createElement('div'); m.className = 'ob-marq'; const row = TECH.map((x) => `<span>${x}</span>`).join(''); m.innerHTML = `<div>${row}${row}</div>`; secs[2].append(m); }
    // WhatsApp flutuante sai do canto (o assistente fica lá); o contato continua no topo, nos botões e no rodapé
    document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach((a) => { if (a.closest('header,.bot,.ob-wa') || a.classList.contains('ob-wa')) return; let e = a; while (e && e !== document.body) { if (getComputedStyle(e).position === 'fixed') { e.style.display = 'none'; break; } e = e.parentElement; } });
    renomeia();
    // entrada suave ao rolar
    if (io) main.querySelectorAll(':scope > section:not(#top) h2, :scope > section article, :scope > section button.group.flex-col, :scope > section dl > div').forEach((el) => { if (!el.classList.contains('ob-rv')) { el.classList.add('ob-rv'); io.observe(el); } });
    return true;
  };
  // WhatsApp fica só no topo; os botões do meio da página abrem o assistente (que monta o orçamento)
  document.addEventListener('click', (e) => { const a = e.target.closest('main a[href*="wa.me"], main a[href*="whatsapp"], header a[href*="wa.me"], header a[href*="whatsapp"]'); if (!a || a.closest('[data-wa-direto]')) return; e.preventDefault(); a.setAttribute('data-open-bot', ''); }, true);
  const renomeia = () => document.querySelectorAll('main a[href*="wa.me"], main a[href*="whatsapp"], header a[href*="wa.me"], header a[href*="whatsapp"]').forEach((a) => { if (a.closest('[data-wa-direto]')) return; a.setAttribute('data-open-bot', '');
    a.querySelectorAll('*').forEach(() => {}); const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { n.nodeValue = n.nodeValue.replace(/no whatsapp/i, 'com o assistente').replace(/falar com o comercial/i, 'Falar com o assistente').replace(/whatsapp office bim/i, 'Atendimento Office BIM').replace(/falar com a office bim/i, 'Falar com o assistente'); } });
  let n = 0; const t = setInterval(() => { if (enhance() || ++n > 40) clearInterval(t); }, 250);
  new MutationObserver(() => { clearTimeout(window.__obT); window.__obT = setTimeout(enhance, 300); }).observe(document.documentElement, { childList: true, subtree: true });
})();

// Acorda o assistente ao abrir o site, para a primeira resposta sair rápida
try { setTimeout(() => fetch('https://qjunaahcantfiscligvs.supabase.co/functions/v1/assistente', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: 'sb_publishable_IeLlzcOWO7bc6eUyhvnMWg_jtEbMh32' }, body: '{"warm":true}', keepalive: true }).catch(() => {}), 1500); } catch (e) {}

// Equipe técnica: faixa na página inicial (antes do convite final) e link no rodapé
(function equipe() {
  const css = document.createElement('style');
  css.textContent = `.ob-team{max-width:1120px;margin:40px auto;padding:26px 20px;border:1px solid #1e293b;border-radius:22px;background:linear-gradient(180deg,#0f172a,#0b1220);color:#e2e8f0;display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:center}
  .ob-team h2{margin:6px 0;font-size:1.6rem}.ob-team p{color:#94a3b8;margin:0}.ob-tc{display:flex;gap:14px;align-items:center;background:#0b1220;border:1px solid #1e293b;border-radius:16px;padding:12px;text-decoration:none;color:#e2e8f0}
  .ob-tc img,.ob-tc i{width:72px;height:72px;border-radius:14px;object-fit:cover;flex:none}.ob-tc i{display:grid;place-items:center;font-style:normal;font-weight:800;background:linear-gradient(135deg,#1d4ed8,#7c3aed)}.ob-tc b{display:block}.ob-tc small{color:#38bdf8}
  .ob-team .lst{display:grid;gap:10px}@media(max-width:820px){.ob-team{grid-template-columns:1fr;margin:24px 12px}}`;
  document.head.append(css);
  const put = () => {
    if (location.pathname !== '/' || document.querySelector('.ob-team')) return;
    const main = document.querySelector('main'); if (!main) return; const secs = main.querySelectorAll(':scope > section, :scope > div > section'); if (secs.length < 4) return;
    const t = document.createElement('section'); t.className = 'ob-team';
    t.innerHTML = `<div><span class="ob-kick">05 / EQUIPE TÉCNICA</span><h2>Especialistas em BIM</h2><p>Quem coordena e assina os seus projetos: engenheiros e especialistas em BIM, com registro no CREA, BIM Managers e professores da BIM Cursos.</p><p style="margin-top:12px"><a href="/equipe" style="color:#38bdf8;font-weight:700">Ver perfis completos →</a></p></div>
      <div class="lst"><a class="ob-tc" href="/equipe#allan"><img src="/allan.webp" alt=""><span><b>Allan Dallen Almeida de Sousa</b><small>Mestrado e Doutorado · Edificações e Infraestrutura em BIM</small></span></a>
      <a class="ob-tc" href="/equipe#ewerton"><img src="/ewerton.webp" alt=""><span><b>Ewerton Henrique Almeida da Silva</b><small>BIM Manager · Edificações e Infraestrutura em BIM</small></span></a>
      <a class="ob-tc" href="/equipe#miriam"><img src="/miriam.webp" alt=""><span><b>Miriam Mônica Viegas Miranda</b><small>Especialista · Edificações e Infraestrutura em BIM</small></span></a>
      <a class="ob-tc" href="/equipe#adrian"><img src="/adrian.webp" alt=""><span><b>Adrian Wallace Santos Aguiar</b><small>Engenheiro Civil e Cartográfico · Perito Judicial · Execução de obras</small></span></a>
      </div>`;
    secs[secs.length - 1].before(t);
  };
  const foot = () => { const f = document.querySelector('footer'); if (f && !f.querySelector('.ob-eq')) { const a = document.createElement('a'); a.className = 'ob-eq'; a.href = '/equipe'; a.textContent = 'Equipe técnica'; a.style.cssText = 'display:block;text-align:center;color:#38bdf8;font-weight:700;padding:8px 0'; f.prepend(a); } };
  const tick = () => { put(); foot(); }; setInterval(tick, 1500); tick();
})();

// Vitrine de obras de impacto logo abaixo do topo da página inicial
(function obras() {
  const css = document.createElement('style');
  css.textContent = `.ob-works{max-width:1180px;margin:34px auto 10px;padding:0 20px;color:#e2e8f0}
  .ob-works .hd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:16px}
  .ob-works .hd h2{margin:6px 0 4px;font-size:clamp(1.6rem,3.4vw,2.4rem);line-height:1.1}.ob-works .hd p{margin:0;color:#94a3b8;max-width:640px}
  .ob-works .hd a{color:#38bdf8;font-weight:700;text-decoration:none;white-space:nowrap}
  .ob-wg{display:grid;grid-template-columns:1.6fr 1fr;grid-template-rows:1fr 1fr;gap:14px;min-height:520px}
  .ob-wc{position:relative;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#0b1220;text-decoration:none;color:#fff;display:block;min-height:240px;box-shadow:0 30px 70px rgba(0,0,0,.45)}
  .ob-wc.big{grid-row:1/3}
  .ob-wc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s}
  .ob-wc:hover img{transform:scale(1.05)}
  .ob-wc::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(2,6,23,0) 35%,rgba(2,6,23,.92))}
  .ob-wc .tx{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:20px}
  .ob-wc .tg{display:inline-block;font:700 .7rem Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;background:rgba(37,99,235,.85);padding:5px 10px;border-radius:999px;margin-bottom:8px}
  .ob-wc h3{margin:0 0 4px;font-size:clamp(1.1rem,2.2vw,1.6rem);line-height:1.15}.ob-wc p{margin:0;color:#cbd5e1;font-size:.92rem}
  .ob-wc .pl{position:absolute;right:18px;top:18px;z-index:2;display:flex;align-items:center;gap:8px;background:rgba(2,6,23,.7);border:1px solid rgba(255,255,255,.25);padding:8px 14px;border-radius:999px;font:700 .85rem Inter,sans-serif;color:#fff;cursor:pointer}
  .ob-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px}
  .ob-nums div{background:#0b1220;border:1px solid #1e293b;border-radius:16px;padding:14px;text-align:center}.ob-nums b{display:block;font:700 1.6rem "Space Grotesk",Inter,sans-serif;background:linear-gradient(90deg,#93c5fd,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent}.ob-nums span{font-size:.78rem;color:#94a3b8}
.ob-rh{margin:26px 0 10px}.ob-rh h3{margin:6px 0 4px;font-size:clamp(1.2rem,2.6vw,1.7rem);line-height:1.15}.ob-rh p{margin:0;color:#94a3b8;max-width:760px;text-align:justify;hyphens:auto}
  .ob-rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 12px;scrollbar-width:thin;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent);mask-image:linear-gradient(90deg,#000 92%,transparent)}
  .ob-rc{flex:0 0 clamp(220px,26vw,300px);scroll-snap-align:start;position:relative;aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.08);color:#fff;text-decoration:none;background:#0b1220}
  .ob-rc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.ob-rc:hover img{transform:scale(1.05)}
  .ob-rc span{position:absolute;left:0;right:0;bottom:0;padding:26px 12px 10px;background:linear-gradient(180deg,transparent,rgba(2,6,23,.92));display:block}.ob-rc b{display:block;font-size:.88rem;line-height:1.2}.ob-rc small{display:block;color:#94a3b8;font-size:.72rem;margin-top:2px}
  @media(max-width:820px){.ob-rc{flex-basis:72vw}}
  .ob-vm{position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.9);display:grid;place-items:center;padding:16px}.ob-vm video{width:min(1000px,100%);max-height:85vh;border-radius:16px;background:#000}.ob-vm button{position:absolute;top:16px;right:16px;background:#fff;border:0;border-radius:50%;width:40px;height:40px;font-size:1.1rem;cursor:pointer}
  @media(max-width:820px){.ob-wg{grid-template-columns:1fr;grid-template-rows:auto;min-height:0}.ob-wc.big{grid-row:auto;min-height:340px}.ob-nums{grid-template-columns:repeat(2,1fr)}}`;
  document.head.append(css);
  const put = () => {
    if (location.pathname !== '/' || document.querySelector('.ob-works')) return;
    const main = document.querySelector('main'); if (!main) return; const secs = main.querySelectorAll(':scope > section, :scope > div > section'); if (secs.length < 2) return;
    const w = document.createElement('section'); w.className = 'ob-works';
    w.innerHTML = `<div class="hd"><div><span class="ob-kick">OBRAS E PROJETOS DE DESTAQUE</span><h2>Da modelagem BIM à obra executada</h2><p>Projetos e execuções de grande porte da Office BIM na Amazônia: armazenagem de grãos, estrutura portuária e infraestrutura rodoviária.</p></div><a href="/equipe#execucao">Ver todas as obras →</a></div>
      <div class="ob-wg">
        <a class="ob-wc big" href="/equipe#execucao"><img src="/obras/fh-19.webp" alt="Vista aérea dos silos da FH Agro" loading="lazy"><span class="pl" data-ob-video="/obras/fh-tour.mp4">▶ Tour pela obra</span><div class="tx"><span class="tg">Armazenagem de grãos</span><h3>FH Agro · Mojuí dos Campos/PA</h3><p>Unidade armazenadora com silos, moega, torre de elevadores e barracão graneleiro: do projeto em BIM à execução.</p></div></a>
        <a class="ob-wc" href="/equipe#execucao"><img src="/obras/cn-9.webp" alt="Vista aérea do porto e armazéns da Calha Norte" loading="lazy"><div class="tx"><span class="tg">Portuário</span><h3>Porto e armazenagem Calha Norte · Santarém/PA</h3><p>Píer sobre estacas, galpões e pátio, com locação por GNSS e estação total.</p></div></a>
        <a class="ob-wc" href="/equipe#execucao"><img src="/obras/rod-1.webp" alt="Execução rodoviária e terraplenagem" loading="lazy"><div class="tx"><span class="tg">Infraestrutura rodoviária</span><h3>Rodovias e terraplenagem</h3><p>Adequação da MT-020 (SINFRA-MT), complexo BSO e topografia de campo.</p></div></a>
      </div>
      <div class="ob-rh"><span class="ob-kick">OPERAÇÕES PORTUÁRIAS · ARMAZENAGEM · TOPOGRAFIA</span><h3>Obras executadas e acompanhadas em campo</h3><p>Levantamento, locação e controle geométrico com GNSS RTK e estação total pela equipe Office BIM, do píer da Calha Norte aos silos da FH Agro e às rodovias.</p></div>
      <div class="ob-rail"><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-9.webp" alt="Vista aérea geral — porto e armazenamento" loading="lazy"><span><b>Vista aérea geral — porto e armazenamento</b><small>Calha Norte · Santarém/PA</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-3.webp" alt="Píer sobre estacas — vista aérea" loading="lazy"><span><b>Píer sobre estacas — vista aérea</b><small>Calha Norte · obra portuária</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-8.webp" alt="Estação total no píer" loading="lazy"><span><b>Estação total no píer</b><small>Calha Norte · topografia de obra</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-5.webp" alt="Galpões junto ao porto" loading="lazy"><span><b>Galpões junto ao porto</b><small>Calha Norte · estação total</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-1.webp" alt="Locação das fundações dos galpões" loading="lazy"><span><b>Locação das fundações dos galpões</b><small>Calha Norte · GNSS e estação total</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-4.webp" alt="GNSS na montagem da estrutura metálica" loading="lazy"><span><b>GNSS na montagem da estrutura metálica</b><small>Calha Norte · controle geométrico</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-6.webp" alt="Acompanhamento de fundações profundas" loading="lazy"><span><b>Acompanhamento de fundações profundas</b><small>Calha Norte · execução</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-2.webp" alt="GNSS RTK na terraplenagem do pátio" loading="lazy"><span><b>GNSS RTK na terraplenagem do pátio</b><small>Calha Norte · terraplenagem</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/cn-7.webp" alt="GNSS no aterro, com vista do porto" loading="lazy"><span><b>GNSS no aterro, com vista do porto</b><small>Calha Norte · topografia</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/fh-20.webp" alt="Silos e barracão — vista aérea" loading="lazy"><span><b>Silos e barracão — vista aérea</b><small>FH Agro · armazenagem de grãos</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/fh-proj-1.webp" alt="Projeto 3D — silos e transportadores" loading="lazy"><span><b>Projeto 3D — silos e transportadores</b><small>FH Agro · projeto em BIM</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/fh-2.webp" alt="Silos, moega e barracão graneleiro" loading="lazy"><span><b>Silos, moega e barracão graneleiro</b><small>FH Agro · executado</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/rod-3.webp" alt="Topografia com estação total" loading="lazy"><span><b>Topografia com estação total</b><small>Execução rodoviária</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/rod-4.webp" alt="Levantamento GNSS no corte" loading="lazy"><span><b>Levantamento GNSS no corte</b><small>Execução rodoviária</small></span></a><a class="ob-rc" href="/equipe#execucao"><img src="/obras/rod-2.webp" alt="Equipe de campo na plataforma" loading="lazy"><span><b>Equipe de campo na plataforma</b><small>Execução rodoviária</small></span></a></div>
      <div class="ob-rh"><span class="ob-kick">INTERIORES E LAYOUT COMERCIAL · PROJETO EM DESTAQUE</span><h3>JS Construções: loja de materiais de construção</h3><p>Layout, setorização, mobiliário e marcenaria em BIM, com renders fotorrealistas e caderno técnico de montagem. Cada corredor, gôndola e ponto elétrico pensado antes da obra.</p></div>
      <div class="ob-rail"><a class="ob-rc" href="/equipe#js"><img src="/obras/js-1.webp" alt="Vista aérea da loja — layout completo em 3D" loading="lazy"><span><b>Vista aérea da loja — layout completo em 3D</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-2.webp" alt="Entrada principal da loja" loading="lazy"><span><b>Entrada principal da loja</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-3.webp" alt="Caixas e balcão de atendimento" loading="lazy"><span><b>Caixas e balcão de atendimento</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-4.webp" alt="Setor de tintas e pintura" loading="lazy"><span><b>Setor de tintas e pintura</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-6.webp" alt="Showroom de pias e louças" loading="lazy"><span><b>Showroom de pias e louças</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-9.webp" alt="Painel de ferramentas e TV de ofertas" loading="lazy"><span><b>Painel de ferramentas e TV de ofertas</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-11.webp" alt="Acessórios de pintura" loading="lazy"><span><b>Acessórios de pintura</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-13.webp" alt="Escritório no mezanino" loading="lazy"><span><b>Escritório no mezanino</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-16.webp" alt="Painel ripado com a marca" loading="lazy"><span><b>Painel ripado com a marca</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-17.webp" alt="Escritório de notas — vista aérea" loading="lazy"><span><b>Escritório de notas — vista aérea</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-19.webp" alt="Planta de layout e setorização" loading="lazy"><span><b>Planta de layout e setorização</b><small>JS Construções · Oriximiná/PA</small></span></a><a class="ob-rc" href="/equipe#js"><img src="/obras/js-21.webp" alt="Caixas — marcenaria detalhada" loading="lazy"><span><b>Caixas — marcenaria detalhada</b><small>JS Construções · Oriximiná/PA</small></span></a></div>
      <div class="ob-nums"><div><b>+10 mi</b><span>m² projetados em BIM</span></div><div><b>+20</b><span>empreendimentos de grande porte</span></div><div><b>Desde 2013</b><span>projetando e executando</span></div><div><b>+52 mil</b><span>alunos formados na BIM Cursos</span></div></div>`;
    secs[0].after(w);
    w.querySelector('[data-ob-video]')?.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); const m = document.createElement('div'); m.className = 'ob-vm'; m.innerHTML = `<video src="${e.currentTarget.dataset.obVideo}" controls autoplay playsinline></video><button aria-label="Fechar">✕</button>`; m.addEventListener('click', (k) => { if (k.target === m || k.target.tagName === 'BUTTON') m.remove(); }); document.body.append(m); });
  };
  setInterval(put, 1500); put();
})();

// "Voltar ao topo" (mesmo estilo da BIM CURSOS e do Uhull)
(() => {
  if (window.__obSubir) return; window.__obSubir = 1;
  const st = document.createElement('style');
  st.textContent = '.ob-subir{position:fixed;left:50%;top:calc(var(--ob-toph,64px) + 10px);transform:translate(-50%,-14px);opacity:0;pointer-events:none;z-index:9000;display:flex;align-items:center;gap:6px;background:rgba(10,14,28,.94);color:#fff;border:1px solid rgba(148,163,184,.35);border-radius:999px;padding:10px 18px;font:800 .9rem/1 Inter,system-ui,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45);backdrop-filter:blur(8px);cursor:pointer;transition:.25s}.ob-subir.on{opacity:1;pointer-events:auto;transform:translate(-50%,0)}@media print{.ob-subir{display:none}}';
  document.head.appendChild(st);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'ob-subir'; b.textContent = '↑ Voltar ao topo';
  b.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const add = () => document.body && !document.body.contains(b) && document.body.appendChild(b);
  const mede = () => { const h = document.querySelector('header,nav'); const r = h && h.getBoundingClientRect(); document.documentElement.style.setProperty('--ob-toph', (r && r.top <= 0 && r.bottom > 0 ? r.bottom : 0) + 'px'); };
  let tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { add(); mede(); b.classList.toggle('on', scrollY > 900); tick = false; }); }, { passive: true });
  addEventListener('resize', mede);
})();

// WhatsApp com mensagem pronta (diz de onde a pessoa veio)
(() => { if (window.__obWaTxt) return; window.__obWaTxt = 1;
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href*="wa.me/"],a[href*="api.whatsapp.com"]'); if (!a || a.hasAttribute('data-open-bot')) return;
    try { const u = new URL(a.href); if (u.searchParams.get('text')) return; const p = location.pathname; let t;
      const art = a.closest('article,[id]'); const quem = art && art.querySelector('h2,h3') ? art.querySelector('h2,h3').textContent.trim().replace(/\s+/g, ' ') : '';
      if (p.startsWith('/equipe')) t = quem && quem.length < 60 ? `Olá! Vim pelo site da Office BIM, na página da equipe, e gostaria de falar com ${quem} sobre um projeto ou serviço de engenharia.` : 'Olá! Vim pela página da equipe da Office BIM e gostaria de falar sobre um projeto, uma obra ou um serviço de topografia.';
      else t = 'Olá! Vim pelo site da Office BIM e gostaria de um orçamento de projeto de edificações ou infraestrutura em BIM.';
      u.searchParams.set('text', t); a.href = u.toString(); } catch {} }, true);
})();

// Página inicial organizada: 1) 3D de abertura  2) modelo interativo do Essenza (com o que o cliente ganha)  3) apresentação  4) obras executadas  5) projetos  6) serviços  7) BIM + IA e números
// 7) ecossistema (BIM CURSOS ao vivo, app Uhull, franquia)  8) equipe  9) convite. Sem números repetidos.
(() => { if (window.__obOrdem) return; window.__obOrdem = 1;
  const css = document.createElement('style');
  css.textContent = `.ob-3d-top{padding-top:68px!important}.ob-3d-top>div{display:flex;flex-direction:column;padding-top:10px!important}.ob-3d-top>div>div:first-child{order:2;margin-top:18px;border-bottom:0!important;padding-bottom:0!important}.ob-3d-top>div>div:nth-child(2){order:1;margin-top:0!important}.ob-3d-top h2{font-size:clamp(1.7rem,4vw,2.8rem)!important}
  .ob-proj{max-width:1180px;margin:10px auto 30px;padding:0 20px;color:#e2e8f0}
  .ob-eco{max-width:1180px;margin:40px auto;padding:0 20px;color:#e2e8f0}.ob-eco>h2{margin:6px 0 6px;font-size:clamp(1.5rem,3.2vw,2.2rem)}.ob-eco>p{color:#94a3b8;margin:0 0 18px;max-width:760px}
  .ob-eg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.ob-ec{position:relative;border-radius:22px;padding:22px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(160deg,#111a33,#0b1220);display:flex;flex-direction:column;gap:12px;overflow:hidden;transition:transform .3s,border-color .3s}
  .ob-ec:hover{transform:translateY(-4px);border-color:rgba(227,6,19,.55)}.ob-ec img.lg{height:44px;width:auto;align-self:flex-start}.ob-ec h3{margin:0;font-size:1.25rem}.ob-ec p{margin:0;color:#cbd5e1;font-size:.93rem;line-height:1.5}
  .ob-ec .nm{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ob-ec .nm div{background:rgba(255,255,255,.05);border-radius:14px;padding:10px;text-align:center}.ob-ec .nm b{display:block;font:800 1.35rem "Space Grotesk",Inter,sans-serif;color:#ff8a95}.ob-ec .nm span{font-size:.72rem;color:#94a3b8}
  .ob-ec .go{margin-top:auto;display:inline-flex;justify-content:center;gap:6px;padding:12px 16px;border-radius:999px;background:#e30613;color:#fff;font-weight:800;text-decoration:none}.ob-ec .go.alt{background:transparent;border:1px solid rgba(255,255,255,.3)}
  .ob-ec .lv{display:inline-flex;align-items:center;gap:6px;font-size:.72rem;color:#86efac}.ob-ec .lv i{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:obpulse 1.6s infinite}
  @keyframes obpulse{70%{box-shadow:0 0 0 8px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
  .ob-ec ul{margin:0;padding-left:18px;color:#cbd5e1;font-size:.9rem;line-height:1.6}
  @media(max-width:900px){.ob-eg{grid-template-columns:1fr}}
  .ob-ess{max-width:1180px;margin:40px auto 10px;padding:0 20px;color:#e2e8f0}
  .ob-ess .bx{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:0;border-radius:24px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:linear-gradient(160deg,#0f1d3d,#0b1220)}
  .ob-ess .im{position:relative;display:block;min-height:320px;background:#0b1a33}.ob-ess .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:10px}
  .ob-ess .im span{position:absolute;left:16px;bottom:16px;background:#e30613;color:#fff;font-weight:800;padding:10px 16px;border-radius:999px;font-size:.9rem}
  .ob-ess .tx{padding:28px;display:flex;flex-direction:column;gap:12px}
  .ob-ess h2{margin:0;font-size:clamp(1.6rem,3.4vw,2.4rem);line-height:1.08}.ob-ess p{margin:0;color:#cbd5e1;line-height:1.55}
  .ob-ess .ch{display:flex;flex-wrap:wrap;gap:6px}.ob-ess .ch b{font:600 .78rem Inter,sans-serif;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}
  .ob-ess .nm{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ob-ess .nm div{background:rgba(255,255,255,.05);border-radius:14px;padding:10px 6px;text-align:center}.ob-ess .nm b{display:block;font:800 1.3rem "Space Grotesk",Inter,sans-serif;color:#ff8a95}.ob-ess .nm span{font-size:.7rem;color:#94a3b8}
  .ob-ess .ac{display:flex;gap:14px;align-items:center;margin-top:auto;flex-wrap:wrap}.ob-ess .ac a.go{display:inline-flex;padding:14px 22px;border-radius:999px;background:#e30613;color:#fff;font-weight:800;text-decoration:none}
  .ob-ess .go2{display:inline-flex;padding:13px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.3);color:#fff;font-weight:700;text-decoration:none}
  .ob-ess .loc{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font-size:.85rem;color:#cbd5e1}.ob-ess .loc a{color:#ff8a95;font-weight:700;text-decoration:none}
  .ob-ess .pulse{animation:obEssP 2.2s ease-in-out infinite}@keyframes obEssP{0%,100%{box-shadow:0 0 0 0 rgba(227,6,19,.6)}50%{box-shadow:0 0 0 12px rgba(227,6,19,0)}}
  .ob-ess .im img{transition:transform 6s ease}.ob-ess .bx:hover .im img{transform:scale(1.08) rotate(-1deg)}
  @media (prefers-reduced-motion:reduce){.ob-ess .pulse{animation:none}}
  .ob-ess{margin-top:10px!important}.ob-ess-t{margin:26px 0 12px;font-size:clamp(1.2rem,2.4vw,1.6rem)}
  .ob-ess-ed{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.ob-ess-ed div{border-radius:18px;padding:18px;background:linear-gradient(160deg,#111a33,#0b1220);border:1px solid rgba(255,255,255,.1)}
  .ob-ess-ed span{font-size:1.7rem}.ob-ess-ed b{display:block;margin:8px 0 6px;font-size:1rem}.ob-ess-ed p{margin:0;color:#cbd5e1;font-size:.9rem;line-height:1.5}
  .ob-ess-how{margin:14px 0 0;padding:12px 16px;border-radius:14px;background:rgba(227,6,19,.1);border:1px solid rgba(227,6,19,.35);color:#e2e8f0;font-size:.92rem}.ob-ess-how a{color:#ff8a95;font-weight:700}
  @media(max-width:900px){.ob-ess-ed{grid-template-columns:1fr 1fr}}@media(max-width:520px){.ob-ess-ed{grid-template-columns:1fr}}
  .ob-ess .qr{display:flex;align-items:center;gap:10px;font-size:.78rem;color:#94a3b8;max-width:220px}.ob-ess .qr img{width:76px;height:76px;border-radius:8px;background:#fff;padding:4px}
  @media(max-width:900px){.ob-ess .bx{grid-template-columns:1fr}.ob-ess .im{min-height:240px}.ob-ess .nm{grid-template-columns:repeat(2,1fr)}.ob-ess .qr{display:none}}`;
  document.head.append(css);
  const SB = 'https://qjunaahcantfiscligvs.supabase.co', KEY = 'sb_publishable_IeLlzcOWO7bc6eUyhvnMWg_jtEbMh32';
  const fmt = (n) => Number(n).toLocaleString('pt-BR');
  let stats = null; const getStats = async () => { try { const r = await fetch(SB + '/rest/v1/rpc/public_stats', { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: '{}' }); const j = await r.json(); stats = Array.isArray(j) ? j[0] : j; } catch (e) {} return stats; };
  const pinta = () => { if (!stats) return; document.querySelectorAll('[data-bc]').forEach((el) => { const v = stats[el.dataset.bc]; if (v != null) el.textContent = '+' + fmt(v); }); };
  const sec = (re) => [...document.querySelectorAll('main > section, main > div > section')].find((s) => re.test((s.querySelector('h2')?.textContent || '')));
  const arruma = () => {
    if (location.pathname !== '/') return false;
    const main = document.querySelector('main'); const hero = document.getElementById('top'); const works = document.querySelector('.ob-works');
    const s3d = sec(/Explore o modelo BIM/i), sobre = sec(/Intelig[eê]ncia Artificial e BIM/i), portf = sec(/Projetos otimizados/i), serv = sec(/Disciplinas integradas/i), parc = sec(/Indica[cç][oõ]es/i), team = document.querySelector('.ob-team');
    if (!main || !hero || !works || !s3d || !sobre || !portf) return false;
    const pai = hero.parentElement; if (pai.dataset.obOrd && pai.querySelector('#ob-vitrine')) return true;
    const stat = [...pai.children].find((s) => s !== works && /Desde 2013/.test(s.textContent) && /Ativos/i.test(s.textContent));
    // números repetidos e projeto (JS) saem da faixa de obras executadas
    works.querySelector('.ob-nums')?.remove();
    const rhs = [...works.querySelectorAll('.ob-rh')]; const jsH = rhs.find((h) => /JS Constru/.test(h.textContent));
    const proj = document.createElement('section'); proj.className = 'ob-proj';
    if (jsH) { const rail = jsH.nextElementSibling; jsH.querySelector('.ob-kick').textContent = 'PROJETO DE EDIFICAÇÃO · INTERIORES E LAYOUT COMERCIAL'; proj.append(jsH); if (rail?.classList.contains('ob-rail')) proj.append(rail); }
    const hk = works.querySelector('.hd .ob-kick'); if (hk) hk.textContent = 'OBRAS EXECUTADAS';
    const h2w = works.querySelector('.hd h2'); if (h2w) h2w.textContent = 'Tour pelas obras: da modelagem BIM à execução';
    const h3d = s3d.querySelector('h2'); if (h3d) h3d.textContent = 'Explore o modelo BIM de edificações e infraestrutura da Office BIM em 3D';
    s3d.classList.add('ob-3d-top');
    // ecossistema: BIM CURSOS ao vivo, app Uhull, franquia
    const eco = document.createElement('section'); eco.className = 'ob-eco';
    eco.innerHTML = `<span class="ob-kick">ECOSSISTEMA OFFICE BIM</span><h2>Projeto, ensino e tecnologia no mesmo grupo</h2><p>Além dos projetos e obras, a Office BIM forma profissionais pela BIM CURSOS e desenvolve sistemas inteligentes, como o aplicativo Uhull.</p>
      <div class="ob-eg">
        <article class="ob-ec"><img class="lg" src="https://bimcursos.com/assets/brand/bimcursos-logo-w.webp" alt="BIM CURSOS"><span class="lv"><i></i> números ao vivo da plataforma</span><h3>BIM CURSOS: referência em formação BIM</h3><p>A mesma precisão dos nossos projetos executivos, ensinada para profissionais do Brasil e de outros países.</p>
          <div class="nm"><div><b data-bc="students">+62.000</b><span>alunos</span></div><div><b data-bc="certificates">+14.800</b><span>certificados</span></div></div><a class="go" href="https://bimcursos.com" target="_blank" rel="noopener">Conhecer a BIM CURSOS →</a></article>
        <article class="ob-ec"><img class="lg" src="https://bimcursos.com/assets/uhull/slide-01.webp" alt="" style="height:120px;width:100%;object-fit:cover;border-radius:14px"><h3>Uhull: aplicativo de materiais e serviços</h3><p>Sistema inteligente que conecta lojas de materiais de construção, prestadores de serviço e clientes, com pedidos, entregas e pagamentos no app.</p>
          <ul><li>Lojas, entregadores e profissionais no mesmo app</li><li>Também desenvolvemos sistemas e aplicativos sob medida para a sua empresa</li></ul><a class="go alt" href="https://bimcursos.com/uhull" target="_blank" rel="noopener">Conhecer o app Uhull →</a></article>
        <article class="ob-ec"><span style="font-size:2.4rem">🚀</span><h3>Franquia: leve o Uhull para a sua cidade</h3><p>Seja franqueado do Uhull: cadastre lojas e profissionais da sua região e ganhe comissão sobre cada venda feita pelo aplicativo.</p>
          <ul><li>Suporte, treinamento e materiais de divulgação</li><li>Simulador de ganhos na página da franquia</li></ul><a class="go" href="https://bimcursos.com/uhull#franquia" target="_blank" rel="noopener">Quero ser franqueado →</a></article>
      </div>`;
    // vitrine: modelo BIM interativo do Condomínio Essenza (/modelos/essenza/)
    const ess = document.createElement('section'); ess.className = 'ob-ess'; ess.id = 'essenza';
    ess.innerHTML = `<span class="ob-kick">MODELOS BIM INTERATIVOS</span>
      <h3 class="ob-ess-t">Por que um modelo BIM interativo faz diferença na sua obra</h3>
      <div class="ob-ess-ed">
        <div><span>👀</span><b>Veja a obra antes de construir</b><p>Passeie pelo empreendimento rua por rua e lote por lote, no computador ou no celular, antes de gastar com a obra.</p></div>
        <div><span>👆</span><b>Toque e descubra</b><p>Cada tubo, poço de visita, poste e lote mostra as informações do projeto: dimensões, cotas, materiais e quantidades.</p></div>
        <div><span>🧩</span><b>Conflito resolvido no projeto, não na obra</b><p>As redes são cruzadas no modelo federado e os choques são resolvidos antes. No Villagran e no Essenza: zero interferências pendentes.</p></div>
        <div><span>💰</span><b>Orçamento que confere com a obra</b><p>Os quantitativos saem direto do modelo, o que reduz erro de orçamento, aditivo e desperdício de material.</p></div>
      </div>
      <p class="ob-ess-how"><b>Como usar:</b> 1) abra o <a href="/modelos/villagran/#apresentacao">Villagran</a> ou o <a href="/modelos/essenza/#apresentacao">Essenza</a> · 2) gire e aproxime com o dedo ou o mouse · 3) toque em qualquer elemento para ver as informações · 4) ligue e desligue as disciplinas.</p>`;
    // vitrine no topo: Villagran e Essenza (script compartilhado com a BIM CURSOS: /modelos/vitrine.js)
    // vídeo de apresentação (estudo de viabilidade gratuito) no topo: script compartilhado com a BIM CURSOS (/modelos/anuncio.js)
    const adv = document.createElement('section'); adv.id = 'ob-anuncio';
    if (!document.querySelector('script[data-ob-adv]')) { const sa = document.createElement('script'); sa.src = '/modelos/anuncio.js?v=' + Date.now().toString(36); sa.dataset.obAdv = '1'; sa.onload = () => window.obAnuncio && window.obAnuncio(adv); document.head.append(sa); }
    const vit = document.createElement('section'); vit.id = 'ob-vitrine';
    if (!document.querySelector('script[data-ob-vit]')) { const sc = document.createElement('script'); sc.src = '/modelos/vitrine.js?v=' + Date.now().toString(36); sc.dataset.obVit = '1'; sc.onload = () => { window.obVitrine && window.obVitrine(vit); window.obVitrineOutros && window.obVitrineOutros(vit2); }; document.head.append(sc); }
    const vit2 = document.querySelector('#ob-vitrine-outros') || document.createElement('section'); vit2.id = 'ob-vitrine-outros';
    // ordem final
    // o modelo interativo do Essenza vem logo depois do 3D de abertura (antes ficava no meio/fim da página)
    const ordem = [vit, adv, s3d, hero, works, vit2, portf, proj, ess, serv, sobre, stat, parc, eco, team].filter(Boolean);
    // só muda a ordem visual (CSS): não mexe na árvore do React
    pai.append(adv, vit, vit2, ess, proj, eco); if (window.obVitrine) window.obVitrine(vit); if (window.obVitrineOutros) window.obVitrineOutros(vit2); if (window.obAnuncio) window.obAnuncio(adv); pai.style.display = 'flex'; pai.style.flexDirection = 'column';
    [...pai.children].forEach((el) => { const i = ordem.indexOf(el); el.style.order = i >= 0 ? String(i) : '100'; });
    pai.dataset.obOrd = '1'; getStats().then(pinta); if (!window.__obStat) window.__obStat = setInterval(() => getStats().then(pinta), 60000);
    // rodapé: bloco da BIM CURSOS com o símbolo dela e números ao vivo
    const fb = [...document.querySelectorAll('footer section')].find((s) => /Forma[cç][aã]o BIM/i.test(s.textContent));
    if (fb) { const im = fb.querySelector('img'); if (im) { im.src = 'https://bimcursos.com/assets/brand/bimcursos-logo-w.webp'; im.alt = 'BIM CURSOS'; im.style.objectFit = 'contain'; }
      const w = document.createTreeWalker(fb, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/52\.?000|52 mil/.test(n.nodeValue)) { n.nodeValue = n.nodeValue.replace(/Mais de 52\.000/, 'Mais de 62.000'); n.parentElement.setAttribute('data-bc-txt', ''); } }
    return true; };
  // número do WhatsApp não aparece em lugar nenhum: só o botão
  const semNumero = () => { document.querySelectorAll('footer span, footer a, footer p, footer li').forEach((el) => { if (el.children.length) return; const t = el.textContent;
      if (/^\s*\(?\d{2}\)?\s?9?\s?\d{4,5}[-\s]?\d{4}\s*$/.test(t)) { const p = el.parentElement; if (p && p.textContent.trim().length < 45 && !p.matches('footer')) p.style.display = 'none'; else el.style.display = 'none'; } });
    document.querySelectorAll('footer a').forEach((a) => { if (/^\s*WhatsApp Office BIM\s*$/i.test(a.textContent)) a.textContent = 'Fale com a gente no WhatsApp'; }); };
  let k = 0; const t = setInterval(() => { semNumero(); if (arruma() || ++k > 60) { clearInterval(t); semNumero(); } }, 300);
  // quem entra por outra página e depois volta ao início também vê a vitrine e a ordem certa
  setInterval(() => { if (location.pathname === '/' && !document.querySelector('main #ob-vitrine')) arruma(); }, 1200);
  new MutationObserver(() => { clearTimeout(window.__obSN); window.__obSN = setTimeout(semNumero, 400); }).observe(document.documentElement, { childList: true, subtree: true });
})();

// Visual mais impactante (sem mexer na estrutura): entrada suave das seções, títulos com destaque,
// cartões que reagem ao toque/mouse, números que contam e barra de progresso de leitura
(() => { if (window.__obFx) return; window.__obFx = 1;
  const st = document.createElement('style');
  st.textContent = `
  html{scroll-behavior:smooth}
  .ob-prog{position:fixed;left:0;top:0;height:3px;width:0;z-index:9999;background:linear-gradient(90deg,#e30613,#ff8a95,#7c3aed);box-shadow:0 0 12px rgba(227,6,19,.6);transition:width .1s linear;pointer-events:none}
  .ob-rv{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
  .ob-rv.ob-in{opacity:1;transform:none}
  main section h2{letter-spacing:-.02em}
  main section h2 .ob-acc{background:linear-gradient(90deg,#ff8a3d,#ffd166);-webkit-background-clip:text;background-clip:text;color:transparent}
  .ob-works .ob-wc,.ob-rc,.ob-tc,.ob-ec,.ob-proj .ob-rc{transition:transform .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s ease,border-color .35s ease}
  .ob-works .ob-wc:hover,.ob-rc:hover,.ob-tc:hover{transform:translateY(-6px);box-shadow:0 22px 50px rgba(0,0,0,.45),0 0 0 1px rgba(227,6,19,.45)}
  .ob-works img,.ob-rc img,.ob-proj img{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
  .ob-works .ob-wc:hover img,.ob-rc:hover img{transform:scale(1.06)}
  main a[href*="wa.me"],main .go{position:relative;overflow:hidden}
  main a[href*="wa.me"]::after,main .go::after{content:"";position:absolute;inset:0;transform:translateX(-120%);background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%);animation:obBrilho 3.8s ease-in-out infinite}
  @keyframes obBrilho{0%,60%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
  @media (prefers-reduced-motion:reduce){.ob-rv{opacity:1!important;transform:none!important}main a[href*="wa.me"]::after,main .go::after{animation:none}}`;
  document.head.append(st);
  const bar = document.createElement('div'); bar.className = 'ob-prog'; document.body.append(bar);
  addEventListener('scroll', () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); bar.style.width = (p * 100).toFixed(1) + '%'; }, { passive: true });
  // destaca a última palavra-chave dos títulos principais
  const realca = () => document.querySelectorAll('.ob-works h2, .ob-eco h2, .ob-team h2, .ob-proj h2').forEach((h) => { if (h.dataset.obAcc || h.children.length || h.closest('.bot')) return; h.dataset.obAcc = 1;
    const t = h.textContent; const m = t.match(/^(.*?)(\b(?:BIM|3D|execução|obra|IA|lucro|grupo|BIM\.?)\b)([^]*)$/i); if (!m) return; h.innerHTML = '';
    h.append(document.createTextNode(m[1])); const s = document.createElement('span'); s.className = 'ob-acc'; s.textContent = m[2]; h.append(s, document.createTextNode(m[3])); });
  // entrada das seções ao rolar (só quem está fora da tela; o que já aparece não pisca)
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ob-in'); io.unobserve(e.target); } }), { threshold: 0.12 }) : null;
  const revela = () => { if (!io) return; document.querySelectorAll('main section:not([data-ob-rv])').forEach((s) => { s.dataset.obRv = 1; if (s.id === 'top') return; const r = s.getBoundingClientRect(); if (r.top < innerHeight * 0.9) return; s.classList.add('ob-rv'); io.observe(s); }); };
  // números que contam (ex.: +20, 500.000, 10 milhões) quando aparecem
  const conta = (el) => { const t = el.textContent.trim(); const m = t.match(/^([^\d]*)(\d{1,3}(?:\.\d{3})*|\d+)(.*)$/); if (!m || el.dataset.obCnt) return; el.dataset.obCnt = 1;
    const fim = +m[2].replace(/\./g, ''); if (!fim || fim === 2013) return; const t0 = performance.now(), dur = 1400;
    const f = (now) => { const k = Math.min(1, (now - t0) / dur), v = Math.round(fim * (1 - Math.pow(1 - k, 3))); el.textContent = m[1] + v.toLocaleString('pt-BR') + m[3]; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const ion = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { conta(e.target); ion.unobserve(e.target); } }), { threshold: 0.6 }) : null;
  const numeros = () => { if (!ion) return; document.querySelectorAll('.ob-works b, .ob-team b, .ob-proj b').forEach((b) => { if (b.dataset.obN || b.children.length || b.closest('[data-bc]') || b.hasAttribute('data-bc')) return; if (!/^\+?\d[\d.]*\s*(mil|milh(ões|ão)|m²|%)?/i.test(b.textContent.trim())) return; b.dataset.obN = 1; ion.observe(b); }); };
  const tudo = () => { realca(); revela(); numeros(); };
  let k = 0; const t = setInterval(() => { tudo(); if (++k > 20) clearInterval(t); }, 500);
})();

// Botão verde do WhatsApp em todas as páginas (direto, sem o assistente)
(() => { if (window.__obWaFab) return; window.__obWaFab = 1;
  const st = document.createElement('style');
  st.textContent = '.ob-wafab{position:fixed!important;left:16px;bottom:78px;z-index:9001;display:flex!important;visibility:visible!important;opacity:1!important;align-items:center;gap:8px;background:#25d366;color:#fff!important;text-decoration:none;font:800 .92rem/1 Inter,system-ui,sans-serif;padding:12px 16px;border-radius:999px;box-shadow:0 10px 26px rgba(0,0,0,.35)}.ob-wafab svg{width:22px;height:22px;fill:#fff}.ob-wafab:hover{filter:brightness(1.05)}@media(max-width:520px){.ob-wafab span{display:none}.ob-wafab{padding:13px}}';
  document.head.appendChild(st);
  const a = document.createElement('a'); a.className = 'ob-wafab'; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-wa-direto', ''); a.setAttribute('aria-label', 'Falar com a Office BIM no WhatsApp');
  a.href = 'https://wa.me/5593991863444?text=' + encodeURIComponent('Olá! Vim pelo site da Office BIM e gostaria de um orçamento ou da análise de viabilidade gratuita do meu terreno.');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg><span>WhatsApp</span>';
  const add = () => { if (document.body && !document.body.contains(a)) document.body.appendChild(a); }; add(); setInterval(add, 2000);
})();

// Modelos 3D: link no menu, vitrine em Cases & Projetos e galeria com um cartão por projeto
(() => { if (window.__obCases) return; window.__obCases = 1;
  const st = document.createElement('style');
  st.textContent = `[data-ob-n]{position:relative}[data-ob-n]::after{content:attr(data-ob-n);position:absolute;right:14px;top:14px;z-index:5;background:#e30613;color:#fff;font:800 .74rem/1 Inter,sans-serif;padding:8px 12px;border-radius:99px;pointer-events:none}
  main #ob-vitrine:not(.ob-vit-cases){padding-top:96px!important}
  .ob-mais{display:flex;justify-content:center;margin:26px 0 0}.ob-mais button{min-height:48px;padding:0 24px;border-radius:99px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font:800 .95rem Inter,sans-serif;cursor:pointer}.ob-mais button:hover{border-color:#e30613;color:#ff8a95}`;
  document.head.append(st);
  const GR = [/^BSO\b/i, /^Gin[áa]sio/i, /^Loteamento Urbano/i, /^Loteamento Eldorado/i, /^Estrutura em (CA|Concreto)/i, /Minera[cç][aã]o|Material Explorado/i];
  let aberto = false;
  const menu = () => document.querySelectorAll('header a[href="/contato"], footer a[href="/contato"], [role="dialog"] a[href="/contato"]').forEach((a) => {
    if (/or[cç]amento|comercial/i.test(a.textContent)) return;
    const li = a.closest('li'), alvo = li && li.children.length === 1 ? li : a, pai = alvo.parentElement; if (!pai || pai.querySelector('[data-ob-m3d]')) return;
    const c = alvo.cloneNode(true), l = c.matches('a') ? c : c.querySelector('a'); l.href = '/modelos/'; l.removeAttribute('aria-current'); l.dataset.obM3d = '1'; l.textContent = 'Modelos 3D'; alvo.before(c); });
  const vitrine = (sec) => {
    if (document.querySelector('.ob-vit-cases')) return;
    const v = document.createElement('section'); v.id = 'ob-vitrine'; v.className = 'ob-vit-cases'; sec.before(v); const v2 = document.createElement('section'); v2.id = 'ob-vitrine-outros'; v2.className = 'ob-vit-cases'; v.after(v2);
    if (window.obVitrine) { window.obVitrineOutros && window.obVitrineOutros(v2); return window.obVitrine(v); }
    const s = document.createElement('script'); s.src = '/modelos/vitrine.js?v=' + Date.now().toString(36); s.onload = () => { window.obVitrine && window.obVitrine(v); window.obVitrineOutros && window.obVitrineOutros(v2); }; document.head.append(s); };
  const galeria = (sec) => {
    const itens = [...sec.querySelectorAll('button h3')].map((h) => ({ t: h.textContent.trim(), el: h.closest('button').parentElement })); if (!itens.length) return;
    const n = GR.map((re) => itens.filter((i) => re.test(i.t))); let fora = 0;
    itens.forEach((i) => { const g = n.find((x) => x.includes(i)), k = g ? g.indexOf(i) : 0, some = k > 0 && !aberto; if (some) fora++;
      const d = some ? 'none' : ''; if (i.el.style.display !== d) i.el.style.display = d;
      const q = g && k === 0 && g.length > 1 && !aberto ? g.length + ' imagens' : ''; if (q) { if (i.el.dataset.obN !== q) i.el.dataset.obN = q; } else if (i.el.dataset.obN) delete i.el.dataset.obN; });
    const grade = itens[0].el.parentElement; let b = sec.querySelector('.ob-mais');
    if (!b) { b = document.createElement('div'); b.className = 'ob-mais'; b.innerHTML = '<button type="button"></button>'; b.firstChild.onclick = () => { aberto = !aberto; galeria(sec); }; grade.after(b); }
    const tx = aberto ? 'Mostrar um cartão por projeto' : 'Ver todas as imagens (+' + fora + ')'; if (b.firstChild.textContent !== tx) b.firstChild.textContent = tx;
    b.style.display = aberto || fora ? '' : 'none'; };
  // página inicial: um cartão por projeto na galeria (o resto fica em Cases & Projetos)
  const inicio = () => { const h = [...document.querySelectorAll('main h2')].find((x) => /Projetos otimizados/i.test(x.textContent)); const sec = h && h.closest('section'); if (!sec) return;
    const it = [...sec.querySelectorAll('button h3')].map((x) => ({ t: x.textContent, el: x.closest('button').parentElement }));
    [/BSO/i, /Minera[cç][aã]o|Material Explorado|Declividade/i, /^Loteamento/i].forEach((re) => it.filter((i) => re.test(i.t)).slice(1).forEach((i) => { if (i.el.style.display !== 'none') i.el.style.display = 'none'; })); };
  const passo = () => { menu(); if (location.pathname === '/') inicio();
    if (location.pathname.replace(/\/$/, '') !== '/cases') { document.querySelectorAll('.ob-vit-cases').forEach((e) => e.remove()); aberto = false; return; }
    const h = [...document.querySelectorAll('main h2')].find((x) => /Galeria de projetos executados/i.test(x.textContent)); const sec = h && (h.closest('section') || h.closest('main > div > *')); if (!sec) return;
    vitrine(sec); galeria(sec); };
  setInterval(passo, 500); passo();
})();

// Identidade visual Office BIM (cores do símbolo): azul #0079A0 para ações, vermelho #E30613 para destaques, magenta #B7137D de apoio.
(() => {
  if (window.__obMarca) return; window.__obMarca = 1;
  const st = document.createElement('style'); st.id = 'ob-marca';
  st.textContent = `
:root,.dark{--ob-azul:#0079a0;--ob-azul-2:#00a6c8;--ob-azul-3:#5cc8e6;--ob-vermelho:#e30613;--ob-magenta:#b7137d;--ob-fundo:#050c18;--ob-fundo-2:#0a1628;--ob-linha:rgba(255,255,255,.09);
  --primary:193 100% 39%;--accent:193 100% 39%;--ring:193 100% 39%;--background:216 66% 6%}
body{background:var(--ob-fundo)!important;-webkit-font-smoothing:antialiased}
::selection{background:rgba(0,166,200,.35)}
/* títulos: hierarquia única */
main h2{letter-spacing:-.025em!important}
main h2 em,main h2 .text-accent,.text-accent{color:var(--ob-azul-3)!important}
#top h1 .ob-hl{background:linear-gradient(90deg,#7fd8ef,var(--ob-azul-2))!important;-webkit-background-clip:text;background-clip:text;color:transparent}
#top{background:radial-gradient(900px 520px at 85% 15%,rgba(0,121,160,.24),transparent 60%),radial-gradient(700px 520px at 0% 100%,rgba(183,19,125,.10),transparent 60%),var(--ob-fundo)!important}
/* rótulo de seção (kicker) igual em todo o site */
.ob-kick,#ob-vitrine .kk,#ob-vitrine-outros .kk,#ob-anuncio .kk{display:inline-flex!important;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(0,121,160,.14)!important;border:1px solid rgba(92,200,230,.35)!important;color:#8fdcf0!important;font:700 .74rem Inter,system-ui,sans-serif!important;letter-spacing:.14em!important;text-transform:uppercase}
.ob-kick::before{background:var(--ob-azul-2)!important;box-shadow:0 0 12px var(--ob-azul-2)!important}
/* botões: primário azul da marca, secundário contorno */
main a[href*="wa.me"],header a[href*="wa.me"],main .bg-accent,header .bg-accent,main .bg-primary,header .bg-primary{background:linear-gradient(135deg,var(--ob-azul),var(--ob-azul-2))!important;box-shadow:0 12px 28px rgba(0,121,160,.35)!important}
main a[href*="wa.me"]:hover,header a[href*="wa.me"]:hover,main .bg-accent:hover,main .bg-primary:hover{box-shadow:0 18px 40px rgba(0,166,200,.45)!important}
main a.inline-flex.border:hover,main button.inline-flex.border:hover{border-color:var(--ob-azul-3)!important;color:#fff!important}
/* cartões */
main article:hover,main .bg-card:hover,main button.group.flex-col:hover{border-color:rgba(92,200,230,.55)!important;box-shadow:0 24px 60px rgba(0,0,0,.45),0 0 0 1px rgba(92,200,230,.18),0 0 50px rgba(0,121,160,.16)!important}
/* números */
main>section:nth-of-type(3){background:linear-gradient(90deg,rgba(0,121,160,.18),rgba(183,19,125,.08))!important}
main>section:nth-of-type(3) dd{background:linear-gradient(90deg,#fff,#8fdcf0)!important;-webkit-background-clip:text;background-clip:text;color:transparent}
/* detalhes */
.ob-prog{background:linear-gradient(90deg,var(--ob-azul),var(--ob-azul-2),var(--ob-magenta))!important;box-shadow:0 0 12px rgba(0,166,200,.6)!important}
.ob-marq span::after{color:var(--ob-vermelho)!important}
main>section:nth-of-type(odd)::before{background-image:linear-gradient(rgba(92,200,230,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(92,200,230,.045) 1px,transparent 1px)!important}
header{background:rgba(5,12,24,.78)!important;border-bottom:1px solid var(--ob-linha)!important}
header nav a:hover,header nav a[aria-current]{color:var(--ob-azul-3)!important}
#ob-lang button.on{background:var(--ob-azul)!important}
.ob-bc{border-color:rgba(92,200,230,.45)!important}.ob-bc small{color:#8fdcf0!important}
footer{border-top:1px solid var(--ob-linha)!important}
footer a:hover{color:var(--ob-azul-3)!important}
/* vitrine e anúncio na mesma paleta */
#ob-vitrine,#ob-vitrine-outros,#ob-anuncio{background:radial-gradient(1000px 460px at 12% -10%,rgba(0,121,160,.20),transparent 60%),linear-gradient(180deg,var(--ob-fundo-2),#0b1d38)!important}
#ob-vitrine .ac a:not(.p):hover,#ob-vitrine-outros .mc:hover{border-color:var(--ob-azul-3)!important}
#ob-vitrine h2 em,#ob-vitrine-outros h2 em{color:#ff4d5a!important}
`;
  (document.head || document.documentElement).appendChild(st);
})();

// Modo claro / escuro (botão ☀️/🌙 ao lado do idioma; começa pelo tema do aparelho; a escolha fica salva)
(() => {
  if (window.__obTema) return; window.__obTema = 1;
  let t = null; try { t = localStorage.getItem('ob-tema'); } catch (e) {}
  if (!t) t = matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro';
  const aplica = () => document.documentElement.classList.toggle('ob-claro', t === 'claro'); aplica();
  const st = document.createElement('style'); st.id = 'ob-claro-css';
  const C = 'html.ob-claro';
  st.textContent = `
${C},${C} .dark{--background:210 40% 98%;--foreground:222 47% 11%;--card:0 0% 100%;--card-foreground:222 47% 11%;--popover:0 0% 100%;--popover-foreground:222 47% 11%;--secondary:210 40% 94%;--secondary-foreground:222 47% 11%;--muted:210 40% 95%;--muted-foreground:215 19% 38%;--border:214 32% 86%;--input:214 32% 86%;--ob-fundo:#f5f8fc;--ob-fundo-2:#eef4fa;--ob-linha:rgba(15,23,42,.1);color-scheme:light}
${C} body{background:#f5f8fc!important;color:#0f172a!important}
${C} header,${C} header.dark,${C} .dark header{background:rgba(255,255,255,.9)!important;border-bottom:1px solid rgba(15,23,42,.08)!important}
${C} header a,${C} header span,${C} header button:not(.bg-accent){color:#0f172a}
${C} header nav a:hover{color:#0079a0!important}
${C} #top{background:radial-gradient(900px 520px at 85% 15%,rgba(0,121,160,.14),transparent 60%),radial-gradient(700px 520px at 0% 100%,rgba(183,19,125,.07),transparent 60%),#f5f8fc!important}
${C} main>section:nth-of-type(odd)::before{background-image:linear-gradient(rgba(0,121,160,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,121,160,.06) 1px,transparent 1px)!important}
${C} .bg-muted\\/40{background:linear-gradient(180deg,#eef4fa,#f5f8fc)!important}
${C} main article,${C} main .bg-card,${C} main button.group.flex-col{background:#fff!important;border:1px solid rgba(15,23,42,.08)!important;box-shadow:0 10px 30px rgba(15,23,42,.06)}
${C} .text-accent,${C} main h2 em{color:#0079a0!important}
${C} .ob-kick,${C} #ob-vitrine .kk,${C} #ob-vitrine-outros .kk,${C} #ob-anuncio .kk{background:rgba(0,121,160,.08)!important;color:#006688!important;border-color:rgba(0,121,160,.3)!important}
/* seções próprias (vitrine, anúncio, obras, ecossistema, equipe) */
${C} #ob-vitrine,${C} #ob-vitrine-outros,${C} #ob-anuncio{background:radial-gradient(1000px 460px at 12% -10%,rgba(0,121,160,.10),transparent 60%),linear-gradient(180deg,#eef4fa,#f5f8fc)!important;color:#0f172a!important}
${C} #ob-vitrine h2,${C} #ob-vitrine-outros h2,${C} #ob-anuncio h2,${C} #ob-vitrine-outros .mt b{color:#0b1220!important}
${C} #ob-vitrine .sub,${C} #ob-vitrine-outros .sub,${C} #ob-vitrine .how,${C} #ob-vitrine .tx>p,${C} #ob-vitrine-outros .mt p,${C} #ob-anuncio p,${C} #ob-anuncio li{color:#334155!important}
${C} #ob-vitrine .cd,${C} #ob-vitrine-outros .mc{background:#fff!important;border-color:rgba(15,23,42,.1)!important;box-shadow:0 14px 40px rgba(15,23,42,.08)!important}
${C} #ob-vitrine .nm div{background:#f1f6fb!important;border-color:rgba(15,23,42,.06)!important}${C} #ob-vitrine .nm span{color:#64748b!important}${C} #ob-vitrine .nm b{color:#c4101d!important}
${C} #ob-vitrine .ac a:not(.p){color:#0f172a!important;border-color:rgba(15,23,42,.2)!important}
${C} .ob-works,${C} .ob-proj,${C} .ob-eco,${C} .ob-ess{color:#0f172a!important}
${C} .ob-works .hd p,${C} .ob-rh p,${C} .ob-eco>p,${C} .ob-team p{color:#475569!important}
${C} .ob-ec,${C} .ob-team,${C} .ob-ess .bx{background:#fff!important;border-color:rgba(15,23,42,.1)!important;color:#0f172a!important;box-shadow:0 14px 40px rgba(15,23,42,.07)}
${C} .ob-ec p,${C} .ob-ec ul{color:#334155!important}${C} .ob-ec .nm div{background:#f1f6fb!important}${C} .ob-ec .go.alt{color:#0f172a!important;border-color:rgba(15,23,42,.25)!important}
${C} .ob-ess .im{background:#eef4fa!important}
${C} footer{background:#eef4fa!important;color:#0f172a}${C} footer p,${C} footer li,${C} footer span{color:#334155}
${C} #ob-lang{background:rgba(255,255,255,.9)!important;border-color:rgba(15,23,42,.12)!important}${C} #ob-lang button{color:#334155!important}${C} #ob-lang button.on{color:#fff!important}

${C} #top .text-white,${C} main .dark .text-white:not(.bg-accent):not(.bg-primary){color:#0b1220!important}
${C} #ob-anuncio h2,${C} #ob-anuncio .sv h3,${C} #ob-anuncio .lf b,${C} #ob-anuncio .eb b,${C} #ob-anuncio .eb strong{color:#0b1220!important}
${C} #ob-anuncio p,${C} #ob-anuncio li,${C} #ob-anuncio .lf label,${C} #ob-anuncio .eb small,${C} #ob-anuncio .eb span{color:#334155!important}
${C} #ob-anuncio .lf input,${C} #ob-anuncio .lf select,${C} #ob-anuncio .lf textarea{background:#fff!important;color:#0f172a!important;border-color:rgba(15,23,42,.2)!important}
${C} #ob-anuncio .lf{background:#ecfdf3!important;border-color:rgba(21,128,61,.25)!important}
${C} #ob-anuncio .eb{background:#fff1f2!important;color:#0b1220!important}${C} #ob-anuncio .eb small{color:#9f1239!important}${C} #ob-anuncio .nt{color:#475569!important}
${C} #ob-anuncio a:not(.p):not(.wa):not(.sc):not(.eb),${C} #ob-anuncio button:not(.wa){color:#0f172a}
${C} #ob-anuncio .ac a:not(.p){color:#0f172a!important;border-color:rgba(15,23,42,.25)!important}
${C} .ob-marq{background:#eef4fa!important;border-color:rgba(15,23,42,.08)!important}${C} .ob-marq div{color:#475569!important}
/* botão do tema */
#ob-tema{position:fixed;top:12px;right:16px;z-index:9999;width:40px;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(8,13,28,.82);color:#fff;font-size:17px;cursor:pointer;backdrop-filter:blur(8px)}
${C} #ob-tema{background:rgba(255,255,255,.9);border-color:rgba(15,23,42,.12)}
@media(max-width:768px){#ob-tema{top:auto;bottom:130px;right:12px}}
`;
  (document.head || document.documentElement).appendChild(st);
  const botao = () => { if (!document.body) return; let b = document.getElementById('ob-tema'); if (!b) { b = document.createElement('button'); b.id = 'ob-tema'; b.type = 'button'; b.setAttribute('data-no-i18n', ''); document.body.append(b);
      b.onclick = () => { t = t === 'claro' ? 'escuro' : 'claro'; try { localStorage.setItem('ob-tema', t); } catch (e) {} aplica(); botao(); }; }
    b.textContent = t === 'claro' ? '🌙' : '☀️'; b.title = t === 'claro' ? 'Modo escuro / Dark mode' : 'Modo claro / Light mode'; b.setAttribute('aria-label', b.title);
    const l = document.getElementById('ob-lang'); if (l && innerWidth > 768) l.style.right = '64px'; };
  if (document.body) botao(); else document.addEventListener('DOMContentLoaded', botao); setTimeout(botao, 1500);
})();
