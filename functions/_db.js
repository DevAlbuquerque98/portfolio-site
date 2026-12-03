// Utilitários compartilhados pelas funções (Cloudflare Pages Functions + D1).
// Este arquivo não vira rota porque não exporta onRequest.

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS eventos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts TEXT NOT NULL,
    sessao TEXT, tipo TEXT, pagina TEXT, caso TEXT, para TEXT,
    org TEXT, asn INTEGER, cidade TEXT, regiao TEXT, pais TEXT,
    dispositivo TEXT, origem TEXT, segundos INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS eventos_ts ON eventos(ts)`,
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts TEXT NOT NULL,
    nome TEXT, email TEXT, empresa TEXT, caso TEXT, para TEXT,
    org TEXT, cidade TEXT, regiao TEXT, sessao TEXT
  )`,
];

let pronto = false;
export async function garantirTabelas(db) {
  if (pronto) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  pronto = true;
}

export function json(dados, status = 200) {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

// Corta e limpa textos que vêm do navegador.
export function txt(v, max = 120) {
  if (v === undefined || v === null) return null;
  const s = String(v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
  return s ? s.slice(0, max) : null;
}

// Dados de rede que a Cloudflare anexa à requisição. O IP não é guardado.
export function rede(request) {
  const cf = request.cf || {};
  return {
    org: txt(cf.asOrganization, 160),
    asn: Number.isInteger(cf.asn) ? cf.asn : null,
    cidade: txt(cf.city, 80),
    regiao: txt(cf.region, 80),
    pais: txt(cf.country, 4),
  };
}

export function agora() {
  return new Date().toISOString();
}
