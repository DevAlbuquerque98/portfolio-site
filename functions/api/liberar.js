// POST /api/liberar: libera os cases completos para quem deixa um e-mail corporativo.
import { garantirTabelas, json, txt, rede, agora } from '../_db.js';

// Provedores de e-mail pessoal: não contam como e-mail da empresa.
const GRATIS = new Set([
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.com.br', 'outlook.com', 'outlook.com.br',
  'live.com', 'live.com.br', 'msn.com', 'yahoo.com', 'yahoo.com.br', 'ymail.com', 'rocketmail.com',
  'icloud.com', 'me.com', 'mac.com', 'aol.com', 'uol.com.br', 'bol.com.br', 'terra.com.br',
  'ig.com.br', 'r7.com', 'zipmail.com.br', 'globo.com', 'globomail.com', 'oi.com.br',
  'protonmail.com', 'proton.me', 'pm.me', 'gmx.com', 'gmx.net', 'mail.com', 'yandex.com',
  'zoho.com', 'tutanota.com', 'hey.com', 'fastmail.com', 'qq.com', '163.com',
]);

const EMAIL = /^[^\s@]{1,64}@([a-z0-9-]{1,63}\.)+[a-z]{2,24}$/i;

async function temMX(dominio) {
  try {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(dominio)}&type=MX`, {
      headers: { accept: 'application/dns-json' },
    });
    if (!r.ok) return true; // na dúvida, não bloqueia o visitante
    const d = await r.json();
    return Array.isArray(d.Answer) && d.Answer.some((a) => a.type === 15);
  } catch {
    return true;
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false, erro: 'sem-banco' }, 503);
  let b;
  try {
    b = JSON.parse(await request.text());
  } catch {
    return json({ ok: false, erro: 'invalido' }, 400);
  }

  const nome = txt(b.nome, 100);
  const email = (txt(b.email, 160) || '').toLowerCase();
  const empresa = txt(b.empresa, 120);
  if (!nome || !empresa) return json({ ok: false, erro: 'campos' }, 400);
  if (b.consentimento !== true) return json({ ok: false, erro: 'consentimento' }, 400);
  if (!EMAIL.test(email)) return json({ ok: false, erro: 'email' }, 400);

  const dominio = email.split('@')[1];
  if (GRATIS.has(dominio)) return json({ ok: false, erro: 'email-pessoal' }, 400);
  if (!(await temMX(dominio))) return json({ ok: false, erro: 'dominio' }, 400);

  const r = rede(request);
  await garantirTabelas(env.DB);
  await env.DB.prepare(
    `INSERT INTO leads (ts, nome, email, empresa, caso, para, org, cidade, regiao, sessao)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
  ).bind(agora(), nome, email, empresa, txt(b.caso, 80), txt(b.para, 80), r.org, r.cidade, r.regiao, txt(b.sessao, 40)).run();

  return json({ ok: true });
}
