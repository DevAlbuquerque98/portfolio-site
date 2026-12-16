// POST /api/evento: registra visita, abertura de case e tempo na página.
import { garantirTabelas, json, txt, rede, agora } from '../_db.js';
import { visitaValida } from '../_filtro.js';

const TIPOS = new Set(['visita', 'caso', 'tempo', 'diag']);

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false, erro: 'sem-banco' }, 503);
  let b;
  try {
    b = JSON.parse(await request.text());
  } catch {
    return json({ ok: false }, 400);
  }
  const tipo = txt(b.tipo, 10);
  if (!TIPOS.has(tipo)) return json({ ok: false }, 400);

  const r = rede(request);
  // Robôs, nuvem e acessos de fora do Brasil: responde ok e não grava nada.
  const ua = request.headers.get('user-agent') || '';
  if (!visitaValida({ pais: r.pais, org: r.org, ua, para: txt(b.para, 80) })) return json({ ok: true });
  if (b.humano !== true) return json({ ok: true });

  const seg = Number.parseInt(b.segundos, 10);
  await garantirTabelas(env.DB);
  await env.DB.prepare(
    `INSERT INTO eventos (ts, sessao, tipo, pagina, caso, para, org, asn, cidade, regiao, pais, dispositivo, origem, segundos)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)`
  ).bind(
    agora(), txt(b.sessao, 40), tipo, txt(b.pagina, 200), txt(b.caso, 80), txt(b.para, 80),
    r.org, r.asn, r.cidade, r.regiao, r.pais, txt(b.dispositivo, 20), txt(b.origem, 200),
    Number.isFinite(seg) ? Math.max(0, Math.min(seg, 86400)) : null
  ).run();
  return json({ ok: true });
}

// GET /api/evento: o site usa só para saber se a captação está ligada.
export function onRequestGet({ env }) {
  return json({ ok: Boolean(env.DB) });
}
