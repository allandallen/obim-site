// Baixa o site da Office BIM guardado no Supabase Storage e monta a pasta dist para a Cloudflare Pages.
import { mkdir, writeFile, cp } from 'node:fs/promises';
import { dirname } from 'node:path';
const BASE = 'https://qjunaahcantfiscligvs.supabase.co/storage/v1/object/public/media/obim/';
const { files } = await (await fetch(BASE + 'manifest.json?t=' + Date.now())).json();
for (const f of files) {
  const r = await fetch(BASE + 'site/' + f + '?t=' + Date.now()); // evita cópia antiga em cache
  if (!r.ok) throw new Error(f + ' ' + r.status);
  const out = 'dist/' + f;
  await mkdir(dirname(out), { recursive: true });
  let buf = Buffer.from(await r.arrayBuffer());
  // imagens servidas pelo próprio site (nada mais da Hostinger)
  if (/\.(js|css|html)$/.test(f)) buf = Buffer.from(buf.toString('utf8').split('https://horizons-cdn.hostinger.com/03404b42-3ed1-43b5-9ee2-d7aa3e65abf9').join('/cdn'));
  // Apresentação da BSO (MT-020): entra o projeto geométrico e a foto aérea da obra pronta antes das fotos que já existiam
  if (/^assets\/index-[^/]+\.js$/.test(f)) { const t = buf.toString('utf8'); const re = /\{src:`\$\{\w+\}\/91fcf669543b23317359c1efe8d88fef\.jpg`,title:"Vista aérea do complexo BSO/;
    if (re.test(t)) buf = Buffer.from(t.replace(re, (m) => JSON.stringify({ src: '/obras/bso-projeto.webp', title: 'Projeto: implantação da BSO na MT-020', caption: 'Planta do projeto geométrico da Base de Serviço Operacional (BSO): faixas de desaceleração e de aceleração com tapers de 70 m, baias de caminhões, estacionamento de veículos pesados, abrigo de veículos da BSO e barreira rígida, dimensionados por quadro de velocidades (rodovia a 80 km/h).' })
      + ',' + JSON.stringify({ src: '/obras/bso-aerea.webp', title: 'Obra executada: a BSO pronta, vista de cima', caption: 'Foto aérea da base concluída: coberturas metálicas, pátio, estacionamento com vaga acessível, faixas de mudança de velocidade e zebrado executados conforme o projeto da Office BIM.' }) + ',' + m));
    else console.log('aviso: galeria da BSO não encontrada no pacote do site'); }
  await writeFile(out, buf);
}
// Assistente virtual (orbe) em todas as páginas
import { readFile } from 'node:fs/promises';
await writeFile('dist/bot.js', await readFile('public/bot.js'));
await writeFile('dist/skin.js', await readFile('public/skin.js'));
await writeFile('dist/ob-simbolo.webp', await readFile('public/ob-simbolo.webp'));
// Dois idiomas (EN | PT): tradutor e dicionário
await writeFile('dist/i18n.js', await readFile('public/i18n.js'));
await writeFile('dist/i18n-en.js', await readFile('public/i18n-en.js'));
// Página da equipe técnica (perfis dos engenheiros)
await mkdir('dist/equipe', { recursive: true });
await writeFile('dist/equipe/index.html', await readFile('public/equipe.html'));
await writeFile('dist/ewerton.webp', await readFile('public/ewerton.webp'));
await writeFile('dist/miriam.webp', await readFile('public/miriam.webp'));
await writeFile('dist/allan.webp', await readFile('public/allan.webp'));
await writeFile('dist/adrian.webp', await readFile('public/adrian.webp'));
// Fotos e vídeo das obras executadas
await mkdir('dist/obras', { recursive: true });
for (const f of await (await import('node:fs/promises')).readdir('public/obras')) await writeFile('dist/obras/' + f, await readFile('public/obras/' + f));
// Portfólios em PDF de cada profissional
import { readdir } from 'node:fs/promises';
await mkdir('dist/portfolios', { recursive: true });
for (const f of await readdir('public/portfolios')) await writeFile('dist/portfolios/' + f, await readFile('public/portfolios/' + f));
// Modelos BIM 3D para clientes (ex.: /modelos/essenza/), copiados como estão
await cp('public/modelos', 'dist/modelos', { recursive: true });
await cp('public/condominios', 'dist/condominios', { recursive: true });
// nomes novos para JS/CSS a cada publicação (navegador nunca usa versão velha)
import { rename } from 'node:fs/promises';
const tag = Date.now().toString(36);
let html0 = await readFile('dist/index.html', 'utf8');
for (const f of files.filter((x) => /^assets\/index-[^/]+\.(js|css)$/.test(x))) {
  const nf = f.replace(/\.(js|css)$/, '.' + tag + '.$1'); await rename('dist/' + f, 'dist/' + nf); html0 = html0.split('/' + f).join('/' + nf);
}
await writeFile('dist/index.html', html0);
const idx = (await readFile('dist/index.html', 'utf8')).replace('</body>', '<script src="/skin.js?v=' + Date.now().toString(36) + '" defer></script><script src="/bot.js?v=' + Date.now().toString(36) + '" defer></script></body>');
const V = Date.now().toString(36);
const i18nTag = '<script src="/i18n-en.js?v=' + V + '"></script><script src="/i18n.js?v=' + V + '"></script>';
const alt = '<link rel="alternate" hreflang="en" href="https://obim.com.br/?lang=en"><link rel="alternate" hreflang="pt-BR" href="https://obim.com.br/?lang=pt"><link rel="alternate" hreflang="x-default" href="https://obim.com.br/">';
await writeFile('dist/index.html', idx.replace('</head>', alt + i18nTag + '</head>'));
// também nas páginas estáticas (modelos 3D, equipe, condomínios)
const { readdir: rd2, stat: st2 } = await import('node:fs/promises');
async function injeta(dir) { for (const f of await rd2(dir)) { const pth = dir + '/' + f; if ((await st2(pth)).isDirectory()) await injeta(pth); else if (f.endsWith('.html')) { const h = await readFile(pth, 'utf8'); if (!h.includes('/i18n.js') && h.includes('</head>')) await writeFile(pth, h.replace('</head>', i18nTag + '</head>')); } } }
for (const d of ['dist/modelos', 'dist/condominios', 'dist/equipe']) await injeta(d);
// SPA: todas as rotas abrem o index.html
await writeFile('dist/_redirects', '/* /index.html 200\n');
await writeFile('dist/_headers', '/modelos/*\n  Cache-Control: no-cache\n/obras/*\n  Cache-Control: public, max-age=86400\n/cdn/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n');
await writeFile('dist/_routes.json', JSON.stringify({ version: 1, include: ['/', '/api/*'], exclude: [] }));
console.log('ok', files.length, 'arquivos');
