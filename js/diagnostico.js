/* ==========================================================================
   DIAGNÓSTICO DE GESTÃO INTEGRADA
   Fluxo: escolhe o negócio → escolhe o setor → vê o processo, o painel,
   os ganhos e responde 5 perguntas (nota de 0 a 5 + WhatsApp).
   Endereços diretos: /diagnostico/#incorporadora  ou  /diagnostico/#incorporadora-financeiro
   O conteúdo fica em js/diagnostico-dados.js.
   ========================================================================== */
(function () {
  'use strict';
  const D = window.DIAG;
  const raiz = document.getElementById('diagnostico');
  if (!D || !raiz) return;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
  const acharNicho = (id) => D.nichos.find((n) => n.id === id);
  const acharSetor = (n, id) => n && n.setores.find((s) => s.id === id);
  const whats = (msg) => (window.linkWhats ? window.linkWhats(msg) : 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg));

  const estado = { nicho: null, setor: null, resp: {} };
  const enviados = new Set();

  function lerHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    const [n, s] = h.split('-');
    const nicho = acharNicho(n);
    estado.nicho = nicho ? nicho.id : null;
    const setor = acharSetor(nicho, s);
    estado.setor = setor ? setor.id : null;
    estado.resp = {};
  }

  function irPara(nicho, setor) {
    const h = nicho ? (setor ? `${nicho}-${setor}` : nicho) : '';
    if (location.hash.slice(1) === h) { lerHash(); render(); return; }
    location.hash = h; // o hashchange chama render()
  }

  /* ---------- Tela 1: escolher negócio e setor ---------- */
  function telaEscolha() {
    const n = acharNicho(estado.nicho);
    const passo = n ? 2 : 1;
    document.title = 'Diagnóstico de Gestão Integrada · Matheus Albuquerque';
    return `
      <section class="pg-hero">
        <div class="container">
          <div class="kicker">Diagnóstico de Gestão Integrada</div>
          <h1>Veja como a sua empresa fica com tudo num só lugar.</h1>
          <p class="pg-hero__lead">Escolha o seu negócio e o setor que mais pesa hoje. Em 2 minutos você vê o processo, o painel e a sua nota.</p>
          <div class="dg-steps" aria-hidden="true">
            ${['Seu negócio', 'O setor', 'Processo e painel', 'Sua nota'].map((t, i) => `<span class="${i + 1 === passo ? 'on' : ''}">${i + 1} · ${t}</span>`).join('')}
          </div>
        </div>
      </section>
      <section class="dg-main">
        <div class="container">
          <h2 id="t-nicho">Qual é o seu negócio?</h2>
          <p class="dg-sub">Cada segmento tem processos e números próprios. Não achou o seu? Escolha "Outro tipo de empresa": o diagnóstico serve para qualquer negócio.</p>
          <div class="dg-nichos" role="group" aria-labelledby="t-nicho">
            ${D.nichos.map((x) => `
              <button type="button" class="dg-n${x.outro ? ' dg-n--outro' : ''}" data-nicho="${x.id}" aria-pressed="${x.id === estado.nicho}">
                ${svg(x.icone)}<div><strong>${esc(x.nome)}</strong><span>${esc(x.sub)}</span></div>
              </button>`).join('')}
          </div>
          ${n ? `
          <div class="dg-setores" id="setores">
            <h2 id="t-setor">Qual setor você quer ver?</h2>
            <p class="dg-sub">Setores ${esc(n.da)}.</p>
            <div class="dg-chips" role="group" aria-labelledby="t-setor">
              ${n.setores.map((s) => `
                <button type="button" class="dg-c" data-setor="${s.id}" aria-pressed="${s.id === estado.setor}">
                  ${s.destaque ? '<em>MAIS ESCOLHIDO</em>' : ''}<strong>${esc(s.nome)}</strong><span>${esc(s.sub)}</span>
                </button>`).join('')}
            </div>
          </div>` : ''}
        </div>
      </section>`;
  }

  /* ---------- Tela 2: resultado do setor ---------- */
  function fluxo(rotulo, etapas, cls) {
    return `<div class="dg-flow ${cls}"><b>${rotulo}</b>${etapas.map((e) => `<div class="dg-st">${esc(e[0])}<small>${esc(e[1])}</small></div>`).join('')}</div>`;
  }

  function grafico(g) {
    const max = Math.max(...g.a, ...(g.b || [0])) * 1.08 || 1;
    const pct = (v) => Math.max(1, Math.round((v / max) * 100));
    return `
      <div class="dg-bars" role="img" aria-label="${esc(g.titulo)}">
        ${g.a.map((v, i) => `<div class="dg-bar"><div><i style="height:${pct(v)}%"></i>${g.b ? `<i class="b" style="height:${pct(g.b[i])}%"></i>` : ''}</div></div>`).join('')}
      </div>
      <div class="dg-meses">${D.meses.map((m) => `<span>${m}</span>`).join('')}</div>
      <div class="dg-leg"><span><i></i>${esc(g.la)}</span>${g.b ? `<span><i class="b"></i>${esc(g.lb)}</span>` : ''}</div>`;
  }

  function telaSetor() {
    const n = acharNicho(estado.nicho);
    const s = acharSetor(n, estado.setor);
    document.title = `${s.nome} ${n.da} · Diagnóstico de Gestão Integrada`;
    return `
      <section class="pg-hero dg-head">
        <div class="container">
          <div class="dg-crumb">
            <button type="button" data-voltar="nicho">← ${esc(n.nome)}</button>
            <span class="g">${esc(s.nome)}</span>
          </div>
          <h1>${esc(s.titulo)}</h1>
          <p class="pg-hero__lead">${esc(s.lead)}</p>
          <div class="dg-tabs" role="tablist" aria-label="Setores ${esc(n.da)}">
            ${n.setores.map((x) => `<button type="button" role="tab" data-setor="${x.id}" aria-selected="${x.id === s.id}">${esc(x.nome)}</button>`).join('')}
          </div>
        </div>
      </section>
      <section class="dg-main">
        <div class="container">
          <div class="dg-block">
            <div class="dg-lbl">1 · MAPA DO PROCESSO</div>
            <h2>Como funciona hoje, e como passa a funcionar</h2>
            ${fluxo('HOJE', s.hoje, 'dg-flow--hoje')}
            ${fluxo('COM O SISTEMA', s.sistema, 'dg-flow--sis')}
          </div>

          <div class="dg-block">
            <div class="dg-lbl">2 · PAINEL</div>
            <h2>O que você vê ao abrir o sistema</h2>
            <div class="dg-kpis">
              ${s.kpis.map((k) => `<div class="dg-k"><span>${esc(k[0])}</span><strong>${esc(k[1])}</strong><small class="${k[3] || ''}">${esc(k[2])}</small></div>`).join('')}
            </div>
            <div class="dg-dash">
              <div class="dg-card"><h3>${esc(s.grafico.titulo)}</h3>${grafico(s.grafico)}</div>
              <div class="dg-card">
                <h3>${esc(s.lado.titulo)}</h3>
                ${s.lado.itens.map((it) => `<div class="dg-item"><div><strong>${esc(it[0])}</strong><span>${esc(it[1])}</span></div><div class="dg-track"><i class="${it[3] ? 'ruim' : ''}" style="width:${Math.min(100, it[2])}%"></i></div></div>`).join('')}
                <h3>${esc(s.lista.titulo)}</h3>
                <table class="dg-tab"><thead><tr>${s.lista.cols.map((c) => `<th>${esc(c)}</th>`).join('')}<th></th></tr></thead><tbody>
                  ${s.lista.linhas.map((l) => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td><td>${esc(l[2])}</td><td><span class="dg-tag ${l[4]}">${esc(l[3])}</span></td></tr>`).join('')}
                </tbody></table>
              </div>
            </div>
            <p class="dg-nota-ex">Números de exemplo. No seu sistema, os números são os da sua empresa.</p>
          </div>

          <div class="dg-block">
            <div class="dg-lbl">3 · O QUE VOCÊ GANHA</div>
            <div class="dg-ganhos">${s.ganhos.map((g) => `<div class="dg-g"><strong>${esc(g[0])}</strong>${esc(g[1])}</div>`).join('')}</div>
          </div>

          <div class="dg-block" id="seu-diagnostico">
            <div class="dg-lbl">4 · SEU DIAGNÓSTICO</div>
            <h2>Como está o setor ${esc(s.nome.toLowerCase())} ${esc(n.da)}?</h2>
            <div class="dg-diag">
              <div class="dg-card">
                ${s.perguntas.map((p, i) => `
                  <div class="dg-q"><p id="q${i}">${esc(p[0])}</p>
                    <div class="dg-yn" role="group" aria-labelledby="q${i}">
                      <button type="button" data-q="${i}" data-v="1" aria-pressed="${estado.resp[i] === 1}">Sim</button>
                      <button type="button" data-q="${i}" data-v="0" aria-pressed="${estado.resp[i] === 0}">Não</button>
                    </div>
                  </div>`).join('')}
              </div>
              <div class="dg-res" id="resultado" aria-live="polite">${resultado(n, s)}</div>
            </div>
          </div>

          <div class="dg-mais">
            <a class="link-under" href="${n.pagina}">${n.outro ? 'Ver como funciona para qualquer empresa' : `Ver a solução completa para ${esc(n.nome.toLowerCase())}`} →</a>
            <button type="button" class="link-under" data-voltar="inicio">Escolher outro negócio</button>
          </div>
        </div>
      </section>`;
  }

  function resultado(n, s) {
    const total = s.perguntas.length;
    const feitas = Object.keys(estado.resp).length;
    if (feitas < total) {
      return `<div class="dg-lbl">SUA NOTA</div><div class="dg-big">–<small> de ${total}</small></div>
        <p class="vazio">Responda as ${total} perguntas para ver a sua nota. Faltam ${total - feitas}.</p>`;
    }
    const nota = Object.values(estado.resp).reduce((a, b) => a + b, 0);
    const pontos = s.perguntas.filter((_, i) => estado.resp[i] === 0).map((p) => p[1]).slice(0, 3);
    const leitura = nota <= 1 ? 'O setor depende de esforço manual e de memória.' : nota <= 3 ? 'Existe uma base, mas com buracos que custam dinheiro.' : 'Setor bem organizado: dá para integrar e crescer sem retrabalho.';
    const msg = `Olá, Matheus! Fiz o diagnóstico: ${n.outro ? 'minha empresa é de outro segmento' : n.nome.toLowerCase()}, ${s.nome.toLowerCase()}, nota ${nota} de ${total}. Quero entender como ficaria na minha empresa.`;
    const chave = `${n.id}/${s.id}/${nota}`;
    if (!enviados.has(chave) && window.maEvento) { enviados.add(chave); window.maEvento('diag', { caso: chave }); }
    return `<div class="dg-lbl">SUA NOTA</div><div class="dg-big">${nota}<small> de ${total}</small></div>
      <h3>${leitura}</h3>
      ${pontos.length ? `<ul>${pontos.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      <a class="btn btn--primary btn--lg" href="${whats(msg)}" target="_blank" rel="noopener">Quero ver isso na minha empresa →</a>
      <p class="msg">Abre o WhatsApp com: "${esc(msg)}"</p>`;
  }

  function render() {
    const n = acharNicho(estado.nicho);
    const s = acharSetor(n, estado.setor);
    raiz.innerHTML = s ? telaSetor() : telaEscolha();
  }

  /* ---------- Eventos ---------- */
  raiz.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.nicho) {
      estado.nicho = b.dataset.nicho;
      estado.setor = null;
      history.replaceState(null, '', '#' + b.dataset.nicho);
      render();
      const alvo = document.getElementById('setores');
      if (alvo) alvo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    if (b.dataset.setor) { irPara(estado.nicho, b.dataset.setor); scrollTo(0, 0); return; }
    if (b.dataset.voltar === 'nicho') { irPara(estado.nicho, null); return; }
    if (b.dataset.voltar === 'inicio') { irPara(null, null); scrollTo(0, 0); return; }
    if (b.dataset.q !== undefined) {
      estado.resp[b.dataset.q] = Number(b.dataset.v);
      b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const n = acharNicho(estado.nicho);
      document.getElementById('resultado').innerHTML = resultado(n, acharSetor(n, estado.setor));
    }
  });

  addEventListener('hashchange', () => { lerHash(); render(); });
  lerHash();
  render();
})();
