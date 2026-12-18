/* ==========================================================================
   GERADOR DAS PÁGINAS ESTÁTICAS
   --------------------------------------------------------------------------
   Gera, a partir de tools/nichos.mjs e js/dados.js:
     /solucoes/                 lista de segmentos
     /solucoes/<slug>/          uma página por segmento (campanhas)
     /cases/ e /cases/<id>/     um resumo público de cada case
     /perguntas-frequentes/
     /diagnostico/              casca da página (o conteúdo vem do JS)
     /sitemap.xml
   Rodar depois de editar o conteúdo:   node tools/gerar-paginas.mjs
   Não precisa instalar nada (só Node 18+).
   ========================================================================== */
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { NICHOS, FAQ_GERAL } from './nichos.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://ess.dev.br';
const HOJE = new Date().toISOString().slice(0, 10);
const LINKEDIN = 'https://www.linkedin.com/in/matheus-albuquerque371';

// Lê os cases de js/dados.js
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(RAIZ, 'js/dados.js'), 'utf8'), ctx);
const PROJETOS = ctx.window.PORTFOLIO.projetos;
const SLUG_CASE = { sisjogos: 'sisjogos', scm: 'scm-gestao-integrada', itamaraty: 'arquivo-historico-itamaraty' };
const slugCase = (p) => SLUG_CASE[p.id] || p.id;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, '\\u003c');

function escrever(rel, html) {
  const arq = join(RAIZ, rel);
  mkdirSync(dirname(arq), { recursive: true });
  writeFileSync(arq, html);
  console.log('  ✓', rel);
}

const ORG = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#empresa`,
  name: 'Matheus Albuquerque · Soluções tecnológicas para empresas',
  url: `${SITE}/`,
  telephone: '+55-61-99869-3512',
  image: `${SITE}/assets/img/og-image.jpg`,
  areaServed: { '@type': 'AdministrativeArea', name: 'Distrito Federal' },
  address: { '@type': 'PostalAddress', addressLocality: 'Brasília', addressRegion: 'DF', addressCountry: 'BR' },
  sameAs: [LINKEDIN],
};

/* ---------- Moldura comum ---------- */
function pagina({ caminho, title, desc, wa, corpo, ld = [], scripts = '', robots = 'index, follow' }) {
  const url = SITE + caminho;
  const nav = [['/solucoes/', 'Soluções'], ['/diagnostico/', 'Diagnóstico'], ['/cases/', 'Cases'], ['/perguntas-frequentes/', 'Perguntas'], ['/#contato', 'Contato']];
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="author" content="Matheus Albuquerque" />
  <meta name="theme-color" content="#0A2133" />
  <meta name="robots" content="${robots}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/assets/img/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/css/style.css" />
  <link rel="stylesheet" href="/css/paginas.css" />
${[ORG, ...ld].map((o) => `  <script type="application/ld+json">\n${json({ '@context': 'https://schema.org', ...o })}\n  </script>`).join('\n')}
</head>
<body data-wa="${esc(wa)}">
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="nav" id="nav">
    <div class="nav__inner container">
      <a href="/" class="nav__brand" aria-label="Matheus Albuquerque, página inicial">
        <span class="nav__mark" aria-hidden="true">MA</span>
        <span class="nav__name">Matheus Albuquerque</span>
      </a>
      <nav class="nav__links" aria-label="Seções">
        ${nav.map(([h, t]) => `<a href="${h}"${caminho.startsWith(h) && h !== '/#contato' ? ' class="is-active" aria-current="page"' : ''}>${t}</a>`).join('\n        ')}
      </nav>
      <a class="btn btn--primary btn--sm nav__cta" data-whatsapp target="_blank" rel="noopener">Chamar no WhatsApp</a>
      <button class="nav__toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-mobile"><span></span><span></span></button>
    </div>
  </header>
  <div class="menu-mobile" id="menu-mobile" aria-hidden="true">
    <nav aria-label="Menu">
      <a href="/">Início</a>
      ${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('\n      ')}
    </nav>
    <a class="btn btn--primary btn--lg" data-whatsapp target="_blank" rel="noopener">Chamar no WhatsApp</a>
  </div>

  <main id="conteudo">
${corpo}
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <div>
        <strong>Matheus Albuquerque</strong>
        <span>Soluções tecnológicas para empresas · Brasília, DF</span>
      </div>
      <span class="footer__links">© <span data-year>2026</span> · <a href="/solucoes/">Soluções</a> · <a href="/diagnostico/">Diagnóstico</a> · <a href="/privacidade.html">Privacidade</a></span>
    </div>
  </footer>

  <script src="/js/paginas.js" defer></script>
${scripts}  <script src="/js/captacao.js" defer></script>
</body>
</html>
`;
}

const ctaFinal = (titulo, texto, diag) => `
    <section class="pg-cta">
      <div class="container">
        <h2>${esc(titulo)}</h2>
        <p>${esc(texto)}</p>
        <div class="pg-hero__ctas">
          <a class="btn btn--primary btn--lg" data-whatsapp target="_blank" rel="noopener">Falar no WhatsApp →</a>
          <a class="link-under" href="/diagnostico/${diag ? '#' + diag : ''}">Fazer o diagnóstico grátis</a>
        </div>
      </div>
    </section>`;

const faqLd = (lista) => ({ '@type': 'FAQPage', mainEntity: lista.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const migalhas = (itens) => ({ '@type': 'BreadcrumbList', itemListElement: itens.map(([nome, url], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: SITE + url })) });

const urls = [['/', '1.0'], ['/diagnostico/', '0.9'], ['/solucoes/', '0.9'], ['/cases/', '0.7'], ['/perguntas-frequentes/', '0.6']];

/* ---------- /solucoes/<slug>/ ---------- */
const DIAG_SRC = readFileSync(join(RAIZ, 'js/diagnostico-dados.js'), 'utf8');
const dctx = { window: {} };
vm.runInNewContext(DIAG_SRC, dctx);
const DIAG = dctx.window.DIAG;

for (const n of NICHOS) {
  const caminho = `/solucoes/${n.slug}/`;
  urls.push([caminho, '0.8']);
  const dn = DIAG.nichos.find((x) => x.id === n.diag);
  const corpo = `
    <section class="pg-hero hero">
      <div class="container">
        <p class="crumbs"><a href="/">Início</a> / <a href="/solucoes/">Soluções</a> / ${esc(n.nome)}</p>
        <div class="kicker" style="margin-top:1.2rem">${esc(n.nome)} · Brasília, DF</div>
        <h1>${esc(n.h1)}</h1>
        <p class="pg-hero__lead">${esc(n.lead)}</p>
        <div class="pg-hero__ctas">
          <a class="btn btn--primary btn--lg" data-whatsapp target="_blank" rel="noopener">Falar no WhatsApp →</a>
          <a class="link-under" href="/diagnostico/#${n.diag}">Veja a gestão integrada ${esc(dn ? dn.da : '')} funcionando</a>
        </div>
      </div>
    </section>

    <section class="pg-sec">
      <div class="container">
        <div class="kicker">Para quem é</div>
        <h2>Se algum destes pontos parece com a sua rotina, vale a conversa.</h2>
        <ul class="checklist" style="margin-top:1.8rem">
          ${n.sinais.map((s) => `<li><span aria-hidden="true" style="color:var(--gold);font-weight:800">✓</span> ${esc(s)}</li>`).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="pg-sec pg-sec--alt">
      <div class="container">
        <div class="kicker">O que você ganha</div>
        <h2>Tudo num só lugar, com números em que dá para confiar.</h2>
        <div class="cards">
          ${n.ganhos.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n          ')}
        </div>
        ${n.extra ? `<p class="section__lead" style="margin-top:1.8rem;max-width:70ch">${esc(n.extra)}</p>` : ''}
      </div>
    </section>

    ${dn ? `<section class="pg-sec">
      <div class="container">
        <div class="kicker">Setores</div>
        <h2>Veja cada setor funcionando, com mapa do processo e painel.</h2>
        <p class="section__lead">Clique num setor para ver como ele fica integrado e fazer o diagnóstico em 2 minutos.</p>
        <div class="mods">
          ${dn.setores.map((s) => `<a href="/diagnostico/#${dn.id}-${s.id}">${esc(s.nome)}</a>`).join('\n          ')}
        </div>
      </div>
    </section>` : ''}

    <section class="pg-sec pg-sec--alt">
      <div class="container prova">
        <div>
          <div class="kicker">Por que comigo</div>
          <h2>${esc(n.prova.titulo)}</h2>
          <div style="margin-top:1.2rem">${n.prova.texto.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
          ${n.prova.link ? `<a class="link-under" href="${n.prova.link[0]}">${esc(n.prova.link[1])} →</a>` : ''}
        </div>
        <div class="prova__nums">
          ${n.prova.nums.map(([v, r]) => `<div><strong>${esc(v)}</strong><span>${esc(r)}</span></div>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="pg-sec">
      <div class="container">
        <div class="kicker">Como funciona</div>
        <h2>Primeiro o problema da sua empresa. Depois o sistema.</h2>
        <ol class="steps" style="margin-top:2rem">
          <li><span class="steps__num">01</span><h3>Descoberta</h3><p>Converso com quem faz o trabalho e mapeio o processo atual, onde ele trava e o que precisa mudar.</p></li>
          <li><span class="steps__num">02</span><h3>Desenho da solução</h3><p>Escopo, etapas e valor claros antes da primeira linha de código.</p></li>
          <li><span class="steps__num">03</span><h3>Demonstração</h3><p>Você vê o sistema rodando antes da entrega, na linguagem do seu negócio.</p></li>
          <li><span class="steps__num">04</span><h3>Entrega e acompanhamento</h3><p>Implanto, treino a equipe e acompanho até a operação rodar sozinha.</p></li>
        </ol>
      </div>
    </section>

    <section class="pg-sec pg-sec--alt">
      <div class="container">
        <div class="kicker">Perguntas frequentes</div>
        <h2>O que costumam me perguntar.</h2>
        <div class="faq">
          ${n.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n          ')}
        </div>
      </div>
    </section>
${ctaFinal('Vamos conversar 20 minutos sobre a sua operação?', 'Me conte onde a sua empresa perde tempo hoje. Eu mostro o que dá para resolver e por onde começar, sem compromisso.', n.diag)}`;
  escrever(`solucoes/${n.slug}/index.html`, pagina({
    caminho, title: `${n.title} · Matheus Albuquerque`, desc: n.desc, wa: n.wa, corpo,
    ld: [
      { '@type': 'Service', name: n.title, description: n.desc, serviceType: 'Desenvolvimento de sistema de gestão sob medida', provider: { '@id': `${SITE}/#empresa` }, areaServed: { '@type': 'AdministrativeArea', name: 'Distrito Federal' }, url: SITE + caminho },
      faqLd(n.faq),
      migalhas([['Início', '/'], ['Soluções', '/solucoes/'], [n.nome, caminho]]),
    ],
  }));
}

/* ---------- /solucoes/ ---------- */
escrever('solucoes/index.html', pagina({
  caminho: '/solucoes/',
  title: 'Soluções por segmento · Sistemas de gestão sob medida no DF · Matheus Albuquerque',
  desc: 'Sistemas de gestão integrada sob medida para incorporadoras, restaurantes, provedores de internet, imobiliárias, clínicas odontológicas, consultorias de telecom, confeitarias e escritórios de engenharia no DF.',
  wa: 'Olá, Matheus! Vi as soluções no seu site e quero conversar sobre a minha empresa.',
  corpo: `
    <section class="pg-hero hero">
      <div class="container">
        <div class="kicker">Soluções por segmento</div>
        <h1>Gestão integrada feita para o seu tipo de empresa.</h1>
        <p class="pg-hero__lead">Cada segmento tem processos, prazos e números próprios. Escolha o seu e veja o que muda.</p>
        <div class="pg-hero__ctas"><a class="btn btn--primary btn--lg" href="/diagnostico/">Fazer o diagnóstico grátis →</a></div>
      </div>
    </section>
    <section class="pg-sec">
      <div class="container">
        <div class="cards">
          ${NICHOS.map((n) => `<a class="card card--link" href="/solucoes/${n.slug}/"><h3>${esc(n.nome)}</h3><p>${esc(n.lead)}</p><span class="mais">Ver a solução →</span></a>`).join('\n          ')}
        </div>
      </div>
    </section>
${ctaFinal('Não achou o seu segmento?', 'O método é o mesmo para qualquer empresa: entender a operação, desenhar a solução e entregar o sistema funcionando. Me chama no WhatsApp.')}`,
  ld: [migalhas([['Início', '/'], ['Soluções', '/solucoes/']])],
}));

/* ---------- /cases/ ---------- */
for (const p of PROJETOS) {
  const caminho = `/cases/${slugCase(p)}/`;
  urls.push([caminho, '0.6']);
  escrever(`cases/${slugCase(p)}/index.html`, pagina({
    caminho,
    title: `${p.tituloCurto || p.titulo} · Case · Matheus Albuquerque`,
    desc: p.resumo,
    wa: `Olá, Matheus! Vi o case ${p.tituloCurto || p.titulo} e quero conversar sobre algo parecido na minha empresa.`,
    corpo: `
    <section class="pg-hero hero">
      <div class="container">
        <p class="crumbs"><a href="/">Início</a> / <a href="/cases/">Cases</a> / ${esc(p.tituloCurto || p.titulo)}</p>
        <div class="kicker" style="margin-top:1.2rem">${esc(p.segmento)}</div>
        <h1>${esc(p.titulo)}</h1>
        <p class="pg-hero__lead">${esc(p.resumo)}</p>
        ${(p.destaques || []).length ? `<div class="case-dest">${p.destaques.map((d) => `<div><strong>${esc(d.valor)}</strong><span>${esc(d.rotulo)}</span></div>`).join('')}</div>` : ''}
      </div>
    </section>
    <section class="pg-sec">
      <div class="container texto">
        <div class="kicker">Visão geral</div>
        <p style="margin-top:1rem">${esc(p.visaoGeral)}</p>
        <div class="kicker" style="margin-top:2.4rem">O desafio</div>
        <p style="margin-top:1rem">${esc(p.desafio)}</p>
        <div class="pg-hero__ctas">
          <a class="btn btn--primary btn--lg" href="/#caso-${esc(p.id)}">Ver o case completo: solução, telas e resultado →</a>
        </div>
      </div>
    </section>
${ctaFinal('Sua empresa tem um desafio parecido?', 'Me conte em poucas linhas. Numa conversa rápida eu mostro o que dá para resolver com software.')}`,
    ld: [
      { '@type': 'Article', headline: p.titulo, description: p.resumo, author: { '@type': 'Person', name: 'Matheus Albuquerque' }, url: SITE + caminho },
      migalhas([['Início', '/'], ['Cases', '/cases/'], [p.tituloCurto || p.titulo, caminho]]),
    ],
  }));
}
escrever('cases/index.html', pagina({
  caminho: '/cases/',
  title: 'Cases · Projetos que saíram do papel e viraram sistema · Matheus Albuquerque',
  desc: 'Cases de sistemas de gestão e software empresarial: o problema, a solução e o resultado de cada projeto.',
  wa: 'Olá, Matheus! Vi os seus cases e quero conversar sobre a minha empresa.',
  corpo: `
    <section class="pg-hero hero">
      <div class="container">
        <div class="kicker">Cases</div>
        <h1>Projetos que saíram do papel e viraram sistema.</h1>
        <p class="pg-hero__lead">O problema, a solução e o resultado de cada projeto.</p>
      </div>
    </section>
    <section class="pg-sec">
      <div class="container">
        <div class="cards">
          ${PROJETOS.map((p) => `<a class="card card--link" href="/cases/${slugCase(p)}/"><h3>${esc(p.tituloCurto || p.titulo)}</h3><p>${esc(p.resumo)}</p><span class="mais">Ver o case →</span></a>`).join('\n          ')}
        </div>
      </div>
    </section>
${ctaFinal('Quer um resultado assim na sua empresa?', 'Comece pelo diagnóstico ou me chame no WhatsApp para uma conversa de 20 minutos.')}`,
  ld: [migalhas([['Início', '/'], ['Cases', '/cases/']])],
}));

/* ---------- /perguntas-frequentes/ ---------- */
const todasFaq = [...FAQ_GERAL];
escrever('perguntas-frequentes/index.html', pagina({
  caminho: '/perguntas-frequentes/',
  title: 'Perguntas frequentes sobre sistemas de gestão sob medida · Matheus Albuquerque',
  desc: 'Quanto custa um sistema sob medida, quanto tempo leva, de quem são os dados e como funciona a gestão integrada. Respostas diretas.',
  wa: 'Olá, Matheus! Li as perguntas frequentes e quero tirar uma dúvida.',
  corpo: `
    <section class="pg-hero hero">
      <div class="container">
        <div class="kicker">Perguntas frequentes</div>
        <h1>Respostas diretas antes da primeira conversa.</h1>
      </div>
    </section>
    <section class="pg-sec">
      <div class="container">
        <div class="faq">
          ${todasFaq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n          ')}
          ${NICHOS.map((n) => `<h3>${esc(n.nome)}</h3>${n.faq.filter((f) => !FAQ_GERAL.includes(f)).map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<p style="padding:.4rem 0 .2rem"><a class="link-under" href="/solucoes/${n.slug}/">Ver a solução para ${esc(n.curto)} →</a></p>`).join('\n          ')}
        </div>
      </div>
    </section>
${ctaFinal('Ficou alguma dúvida?', 'Me chama no WhatsApp. Respondo pessoalmente.')}`,
  ld: [faqLd([...todasFaq, ...NICHOS.flatMap((n) => n.faq.filter((f) => !FAQ_GERAL.includes(f)))]), migalhas([['Início', '/'], ['Perguntas frequentes', '/perguntas-frequentes/']])],
}));

/* ---------- /diagnostico/ (casca) ---------- */
escrever('diagnostico/index.html', pagina({
  caminho: '/diagnostico/',
  title: 'Diagnóstico de Gestão Integrada grátis · Matheus Albuquerque',
  desc: 'Escolha o seu negócio e o setor e veja em 2 minutos como fica a gestão integrada: mapa do processo, painel com os números e a sua nota de 0 a 5.',
  wa: 'Olá, Matheus! Vi o diagnóstico de gestão integrada e quero conversar.',
  corpo: `
    <div id="diagnostico">
      <section class="pg-hero">
        <div class="container">
          <div class="kicker">Diagnóstico de Gestão Integrada</div>
          <h1>Veja como a sua empresa fica com tudo num só lugar.</h1>
          <p class="pg-hero__lead">Escolha o seu negócio e o setor que mais pesa hoje. Em 2 minutos você vê o processo, o painel e a sua nota.</p>
        </div>
      </section>
      <section class="dg-main"><div class="container">
        <h2>Segmentos</h2>
        <ul class="segs" style="margin-top:1rem">
          ${NICHOS.map((n) => `<li><a${n.outro ? ' class="segs__outro"' : ''} href="/solucoes/${n.slug}/"><strong>${esc(n.nome)}</strong><span>${esc(n.lead)}</span></a></li>`).join('\n          ')}
        </ul>
        <noscript><p>Ative o JavaScript para fazer o diagnóstico interativo.</p></noscript>
      </div></section>
    </div>`,
  scripts: '  <script src="/js/diagnostico-dados.js" defer></script>\n  <script src="/js/diagnostico.js" defer></script>\n',
  ld: [{ '@type': 'WebApplication', name: 'Diagnóstico de Gestão Integrada', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, url: `${SITE}/diagnostico/` }],
}));

/* ---------- 404 ----------
   Sem este arquivo, a Cloudflare devolve a página inicial (status 200) para
   qualquer endereço errado, e o Google lê isso como conteúdo duplicado. */
escrever('404.html', pagina({
  caminho: '/404.html',
  title: 'Página não encontrada · Matheus Albuquerque',
  desc: 'Esta página não existe. Veja as soluções por segmento ou faça o diagnóstico gratuito.',
  wa: 'Olá, Matheus! Vim pelo site e quero conversar.',
  robots: 'noindex, follow',
  corpo: `
    <section class="pg-hero hero">
      <div class="container">
        <div class="kicker">Erro 404</div>
        <h1>Esta página não existe.</h1>
        <p class="pg-hero__lead">O endereço pode ter mudado. Escolha um caminho abaixo.</p>
        <div class="pg-hero__ctas">
          <a class="btn btn--primary btn--lg" href="/diagnostico/">Fazer o diagnóstico grátis →</a>
          <a class="link-under" href="/solucoes/">Ver soluções por segmento</a>
          <a class="link-under" href="/">Ir para o início</a>
        </div>
      </div>
    </section>`
}));

/* ---------- sitemap ---------- */
writeFileSync(join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${HOJE}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
console.log('  ✓ sitemap.xml (' + urls.length + ' endereços)');
