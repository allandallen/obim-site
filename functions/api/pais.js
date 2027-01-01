// País de quem acessa (informado pela Cloudflare), para escolher o idioma
const pais = (r) => (/^[A-Z]{2}$/.test(r.cf?.country || '') ? r.cf.country : '');
export const onRequestGet = ({ request }) => new Response(JSON.stringify({ pais: pais(request) }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store', 'Set-Cookie': `ob-pais=${pais(request)}; Path=/; Max-Age=86400; SameSite=Lax; Secure` } });
