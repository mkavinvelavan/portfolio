// Netlify wrapper around the same AI-twin handler used on Vercel (api/chat.js).
import handler from '../../api/chat.js';

export default async (request, context) => {
  let body = null;
  if (request.method === 'POST') { try { body = await request.json(); } catch { body = null; } }
  const headers = Object.fromEntries(request.headers);
  headers['x-forwarded-for'] = (context && context.ip) || headers['x-nf-client-connection-ip'] || headers['x-forwarded-for'] || '';
  const req = { method: request.method, headers, body };
  return await new Promise(resolve => {
    const out = { status: 200, headers: { 'Content-Type': 'application/json' } };
    const res = {
      setHeader(k, v) { out.headers[k] = v; return res; },
      status(code) { out.status = code; return res; },
      json(data) { resolve(new Response(JSON.stringify(data), { status: out.status, headers: out.headers })); return res; },
    };
    Promise.resolve(handler(req, res)).catch(() => resolve(new Response(JSON.stringify({ error: 'Request failed' }), { status: 502, headers: out.headers })));
  });
};

export const config = { path: '/api/chat' };
