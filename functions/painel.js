// GET /painel: painel privado com as empresas que visitaram e os e-mails que liberaram cases.
// Protegido por senha (variável de ambiente PAINEL_SENHA). Usuário: qualquer um.
import { garantirTabelas } from './_db.js';
import { ehDatacenter } from './_filtro.js';

// Redes de provedores de internet, nuvem e celular: não identificam a empresa.
const PROVEDOR = /\b(vivo|telef[oô]nica|telefonica|claro|net servi|embratel|tim\b|tim s\.?a|oi\b|oi s\.?a|telemar|brasil telecom|brisanet|algar|sky|desktop|ligga|copel|unifique|vero|americanet|giga\+|mob telecom|starlink|space exploration|google|amazon|aws|microsoft|cloudflare|digitalocean|akamai|ovh|hetzner|linode|oracle|apple|facebook|meta platforms|fastly|zscaler|m247|datacamp|private internet|nordvpn|proton|mullvad|choopa|vultr|leaseweb|contabo|hostinger|locaweb|kinghost|ufinet|internet|telecom|telecomunica|provedor|fibra|wireless|banda larga|broadband|cable|mobile|celular|comunica[cç][oõ]es)\b/i;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function iguais(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

function autorizado(request, senha) {
  const h = request.headers.get('authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  try {
    const dec = atob(h.slice(6));
    return iguais(dec.slice(dec.indexOf(':') + 1), senha);
  } catch {
    return false;
  }
}

const fmtData = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const data = (iso) => (iso ? fmtData.format(new Date(iso)) : '');
const tempo = (s) => (!s ? '—' : s < 60 ? `${s}s` : `${Math.floor(s / 60)}min ${s % 60}s`);
const local = (v) => [v.cidade, v.regiao].filter(Boolean).join(', ') + (v.pais && v.pais !== 'BR' ? ` (${v.pais})` : '');
const PAGINAS = { '/': 'Início', '/diagnostico/': 'Diagnóstico', '/solucoes/': 'Soluções', '/cases/': 'Cases', '/perguntas-frequentes/': 'Perguntas' };
const nomePagina = (p) => {
  const c = String(p || '/').replace(/index\.html$/, '');
  if (PAGINAS[c]) return PAGINAS[c];
  const m = c.match(/^\/(solucoes|cases)\/([^/]+)/);
  return m ? m[2].replace(/-/g, ' ') : c;
};
const nomePara = (p) => String(p).replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const PAGINAS_LINK = [
  ['/', 'Página inicial'],
  ['/diagnostico/', 'Diagnóstico (escolhe o negócio)'],
  ['/solucoes/incorporadoras/', 'Incorporadoras e construtoras'],
  ['/solucoes/restaurantes/', 'Restaurantes (autoatendimento)'],
  ['/solucoes/provedores-de-internet/', 'Provedores de internet'],
  ['/solucoes/imobiliarias/', 'Imobiliárias'],
  ['/solucoes/clinicas-odontologicas/', 'Clínicas odontológicas'],
  ['/solucoes/consultorias-de-telecom/', 'Consultorias de telecom'],
  ['/solucoes/confeitarias/', 'Confeitarias e cafés'],
  ['/solucoes/engenharia-e-arquitetura/', 'Engenharia e arquitetura'],
  ['/solucoes/outros-segmentos/', 'Outros segmentos (qualquer empresa)'],
];

const HEAD = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' };

const CONTAR_DESDE = '2026-12-16T15:25:00.000Z';

export async function onRequestGet({ request, env }) {
  if (!env.PAINEL_SENHA) return new Response('Painel desligado: defina a variável PAINEL_SENHA no Cloudflare.', { status: 503, headers: HEAD });
  if (!autorizado(request, env.PAINEL_SENHA)) {
    return new Response('Senha necessária.', { status: 401, headers: { ...HEAD, 'www-authenticate': 'Basic realm="Painel", charset="UTF-8"' } });
  }
  if (!env.DB) return new Response('Banco D1 não ligado (binding DB).', { status: 503, headers: HEAD });

  const url = new URL(request.url);
  const dias = Math.min(Math.max(parseInt(url.searchParams.get('dias') || '30', 10) || 30, 1), 365);
  // Painel zerado em 16/12/2026 às 12:25 (Brasília), a pedido do Matheus:
  // nada antes disso aparece. O histórico antigo continua guardado no banco.
  const desde = [new Date(Date.now() - dias * 864e5).toISOString(), CONTAR_DESDE].sort()[1];

  await garantirTabelas(env.DB);
  const [sess, leads, diag] = await Promise.all([
    env.DB.prepare(
      `SELECT sessao, MIN(ts) inicio, MAX(ts) fim, MAX(para) para, MAX(org) org, MAX(cidade) cidade,
              MAX(regiao) regiao, MAX(pais) pais, MAX(dispositivo) dispositivo, MAX(segundos) segundos,
              GROUP_CONCAT(DISTINCT CASE WHEN tipo = 'caso' THEN caso END) casos, MAX(origem) origem,
              GROUP_CONCAT(DISTINCT pagina) paginas
       FROM eventos WHERE ts >= ?1 GROUP BY sessao ORDER BY fim DESC LIMIT 3000`
    ).bind(desde).all(),
    env.DB.prepare(`SELECT * FROM leads WHERE ts >= ?1 ORDER BY ts DESC LIMIT 500`).bind(desde).all(),
    env.DB.prepare(
      `SELECT ts, caso, para, org, cidade, regiao, pais FROM eventos WHERE tipo = 'diag' AND ts >= ?1 ORDER BY ts DESC LIMIT 500`
    ).bind(desde).all(),
  ]);

  // Só gente de verdade no Brasil: tira servidores de nuvem e acessos de fora
  // (vale também para visitas antigas, gravadas antes do filtro existir).
  const real = (v) => !ehDatacenter(v.org) && (v.para || v.pais === 'BR');
  const sessoes = (sess.results || []).filter(real);
  const descartadas = (sess.results || []).length - sessoes.length;
  const diags = (diag.results || []).filter(real).map((d) => {
    const [nicho, setor, nota] = String(d.caso || '').split('/');
    return { ...d, nicho, setor, nota };
  });

  // Agrupa as visitas por empresa: primeiro o link personalizado (?para=), depois a rede.
  const grupos = new Map();
  for (const s of sessoes) {
    const provedor = !s.para && (!s.org || PROVEDOR.test(s.org));
    const chave = s.para ? `para:${s.para.toLowerCase()}` : provedor ? `prov:${s.org || '?'}` : `org:${s.org}`;
    if (!grupos.has(chave)) {
      grupos.set(chave, {
        nome: s.para ? nomePara(s.para) : s.org || 'Rede não identificada',
        via: s.para ? 'link' : provedor ? 'provedor' : 'rede',
        visitas: 0, casos: new Set(), paginas: new Set(), seg: 0, ultima: s.fim, locais: new Set(), orgs: new Set(),
      });
    }
    const g = grupos.get(chave);
    g.visitas++;
    g.seg += s.segundos || 0;
    if (s.fim > g.ultima) g.ultima = s.fim;
    (s.casos || '').split(',').filter(Boolean).forEach((c) => g.casos.add(c));
    (s.paginas || '').split(',').filter(Boolean).forEach((p) => g.paginas.add(nomePagina(p)));
    const l = local(s);
    if (l) g.locais.add(l);
    if (s.org) g.orgs.add(s.org);
  }
  const lista = [...grupos.values()].sort((a, b) => (a.ultima < b.ultima ? 1 : -1));
  const empresas = lista.filter((g) => g.via !== 'provedor');
  const provedores = lista.filter((g) => g.via === 'provedor');
  const totalVisitas = sessoes.length;

  const linhaEmpresa = (g) => `
    <tr>
      <td><strong>${esc(g.nome)}</strong>${g.via === 'link' ? ' <span class="tag tag--gold">link</span>' : ''}
        ${g.via === 'link' && g.orgs.size ? `<small>rede: ${esc([...g.orgs].join(', '))}</small>` : ''}</td>
      <td>${g.visitas}</td>
      <td>${esc([...g.paginas].slice(0, 4).join(', ')) || '—'}${g.casos.size ? `<small>cases: ${esc([...g.casos].join(', '))}</small>` : ''}</td>
      <td>${tempo(g.seg)}</td>
      <td>${esc([...g.locais].slice(0, 3).join(' · ')) || '—'}</td>
      <td>${data(g.ultima)}</td>
    </tr>`;

  const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Painel · Visitas do portfólio</title>
<style>
  :root{--navy:#0A2133;--paper:#F4F2EE;--ink:#0B1F2E;--muted:#66717A;--line:#D8D3C9;--gold:#B8925A}
  *{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
  header{background:var(--navy);color:#E9E6DF;padding:24px 16px}header h1{margin:0;font:400 1.6rem Georgia,serif}
  header p{margin:4px 0 0;color:#A9B3BB}main{max-width:1100px;margin:0 auto;padding:24px 16px 60px}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:28px}
  .card{background:#fff;border:1px solid var(--line);border-radius:4px;padding:14px 16px}.card strong{display:block;font:400 1.8rem Georgia,serif}
  .card span{color:var(--muted);font-size:.85rem}h2{font:400 1.25rem Georgia,serif;margin:32px 0 10px}
  .scroll{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:4px}
  table{width:100%;border-collapse:collapse;min-width:640px}th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
  th{font-size:.75rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);background:#FAF8F5}
  td small{display:block;color:var(--muted)}tr:last-child td{border-bottom:0}
  .tag{display:inline-block;font-size:.7rem;padding:1px 6px;border-radius:3px;background:#ECE8E1;color:var(--muted);vertical-align:middle}
  .tag--gold{background:var(--gold);color:var(--navy)}.vazio{padding:16px;color:var(--muted)}
  .filtros a{color:var(--ink);margin-right:12px}.filtros a.on{font-weight:700;color:var(--gold)}
  .gerar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#fff;border:1px solid var(--line);border-radius:4px;padding:14px 16px}
  .gerar select{padding:8px 10px;border:1px solid var(--line);border-radius:4px;font:inherit;background:#fff}
  .gerar input{flex:1;min-width:200px;padding:8px 10px;border:1px solid var(--line);border-radius:4px;font:inherit}
  .gerar button{padding:8px 14px;border:0;border-radius:4px;background:var(--gold);color:var(--navy);font-weight:700;cursor:pointer}
  .gerar code{display:block;width:100%;word-break:break-all;color:var(--muted)}
  details{margin-top:8px}summary{cursor:pointer;color:var(--muted)}p.nota{color:var(--muted);font-size:.85rem}
</style></head><body>
<header><h1>Quem visitou o portfólio</h1><p>Últimos ${dias} dias · contando a partir de 16/12/2026, 12:25 · horário de Brasília</p></header>
<main>
  <p class="filtros">Período: ${[7, 30, 90, 365].map((d) => `<a href="?dias=${d}" class="${d === dias ? 'on' : ''}">${d} dias</a>`).join('')}</p>
  <div class="cards">
    <div class="card"><strong>${totalVisitas}</strong><span>visitas de pessoas reais</span></div>
    <div class="card"><strong>${diags.length}</strong><span>diagnósticos feitos</span></div>
    <div class="card"><strong>${empresas.length}</strong><span>empresas identificadas</span></div>
    <div class="card"><strong>${(leads.results || []).length}</strong><span>e-mails que liberaram cases</span></div>
    <div class="card"><strong>${provedores.reduce((n, g) => n + g.visitas, 0)}</strong><span>pessoas em internet de casa ou celular</span></div>
  </div>
  <p class="nota">Robôs, servidores de nuvem e acessos de fora do Brasil são descartados automaticamente${descartadas ? ` (${descartadas} acessos antigos escondidos neste período)` : ''}. Só conta quem rolou a página, tocou ou mexeu o mouse.</p>

  <h2>Diagnósticos feitos</h2>
  <div class="scroll">${diags.length ? `<table><thead><tr><th>Quando</th><th>Negócio</th><th>Setor</th><th>Nota</th><th>Empresa ou rede</th><th>Local</th></tr></thead><tbody>
    ${diags.map((d) => `<tr><td>${data(d.ts)}</td><td><strong>${esc(d.nicho)}</strong></td><td>${esc(d.setor)}</td><td><strong>${esc(d.nota)}</strong> de 5</td><td>${d.para ? `<span class="tag tag--gold">${esc(nomePara(d.para))}</span>` : esc(d.org || '—')}</td><td>${esc(local(d)) || '—'}</td></tr>`).join('')}
  </tbody></table>` : '<p class="vazio">Ninguém terminou o diagnóstico ainda.</p>'}</div>

  <h2>E-mails que liberaram cases</h2>
  <div class="scroll">${(leads.results || []).length ? `<table><thead><tr><th>Nome</th><th>E-mail</th><th>Empresa</th><th>Case</th><th>Local</th><th>Quando</th></tr></thead><tbody>
    ${leads.results.map((l) => `<tr><td><strong>${esc(l.nome)}</strong></td><td><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></td><td>${esc(l.empresa)}${l.para ? ` <span class="tag tag--gold">${esc(nomePara(l.para))}</span>` : ''}</td><td>${esc(l.caso || '—')}</td><td>${esc(local(l)) || '—'}</td><td>${data(l.ts)}</td></tr>`).join('')}
  </tbody></table>` : '<p class="vazio">Ninguém liberou um case ainda.</p>'}</div>

  <h2>Empresas que visitaram</h2>
  <div class="scroll">${empresas.length ? `<table><thead><tr><th>Empresa</th><th>Visitas</th><th>Páginas vistas</th><th>Tempo total</th><th>Local</th><th>Última visita</th></tr></thead><tbody>
    ${empresas.map(linhaEmpresa).join('')}</tbody></table>` : '<p class="vazio">Nenhuma empresa identificada ainda. Visitas de links personalizados e de redes próprias de empresas aparecem aqui.</p>'}</div>
  <p class="nota">"link" = veio pelo seu link personalizado (?para=). Sem a etiqueta, a empresa foi reconhecida pela rede de internet dela, o que só acontece com empresas e órgãos que têm rede própria.</p>

  <h2>Pessoas em internet de casa ou celular</h2>
  <details open><summary>${provedores.length} redes (${provedores.reduce((n, g) => n + g.visitas, 0)} visitas). São pessoas reais, mas a rede não diz a empresa.</summary>
  <div class="scroll">${provedores.length ? `<table><thead><tr><th>Rede</th><th>Visitas</th><th>Páginas vistas</th><th>Tempo total</th><th>Local</th><th>Última visita</th></tr></thead><tbody>
    ${provedores.map(linhaEmpresa).join('')}</tbody></table>` : '<p class="vazio">Nada por aqui.</p>'}</div></details>

  <h2>Criar link personalizado</h2>
  <div class="gerar">
    <input id="emp" placeholder="Nome da empresa, ex.: Construtora Alfa" />
    <select id="pg">${PAGINAS_LINK.map((p) => `<option value="${p[0]}">${esc(p[1])}</option>`).join('')}</select>
    <button type="button" id="btn">Gerar link</button>
    <code id="out"></code>
  </div>
  <p class="nota">Mande esse link para a empresa. Quando alguém abrir, a visita aparece com o nome dela aqui no painel.
  Para não contar as suas próprias visitas, abra uma vez <a href="/?eu=1">este link</a> em cada aparelho seu.</p>
</main>
<script>
  document.getElementById('btn').onclick = function () {
    var v = document.getElementById('emp').value.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!v) return;
    var pg = document.getElementById('pg').value;
    var link = location.origin + pg + '?para=' + v;
    var out = document.getElementById('out');
    out.textContent = link;
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { out.textContent = link + '  (copiado)'; });
  };
</script>
</body></html>`;
  return new Response(html, { headers: HEAD });
}
