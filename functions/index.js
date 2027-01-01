// Página inicial: entrega o país num cookie, para o site já abrir no idioma certo, sem piscar
export async function onRequest({ request, next }) {
  const r = await next(), p = request.cf?.country || '';
  if (!/^[A-Z]{2}$/.test(p) || !/text\/html/.test(r.headers.get('content-type') || '')) return r;
  const n = new Response(r.body, r); n.headers.append('Set-Cookie', `ob-pais=${p}; Path=/; Max-Age=86400; SameSite=Lax; Secure`); n.headers.set('Cache-Control', 'private, no-cache'); return n;
}
