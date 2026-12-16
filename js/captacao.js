/* =========================================================
   Captação de visitas (só funciona hospedado no Cloudflare)
   - link personalizado ?para=empresa
   - registro de visita, case aberto e tempo na página (sem IP)
   - case completo liberado com e-mail corporativo
   No GitHub Pages ou abrindo o arquivo local, nada disso liga.
   ========================================================= */
(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* modo privado */ } },
  };

  // 1. Link personalizado: guarda a empresa e cumprimenta no topo.
  const paraUrl = (params.get('para') || '').trim().slice(0, 60);
  if (paraUrl) ls.set('ma_para', paraUrl);
  const para = paraUrl || ls.get('ma_para') || '';
  const nomeEmpresa = para.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  if (nomeEmpresa) {
    const kicker = document.querySelector('.hero .kicker');
    if (kicker) {
      const s = document.createElement('span');
      s.className = 'kicker__para';
      s.textContent = ' · Preparado para ' + nomeEmpresa;
      kicker.appendChild(s);
    }
  }

  // Suas próprias visitas: abra /?eu=1 uma vez em cada aparelho.
  if (params.has('eu')) ls.set('ma_eu', '1');

  // 2. A captação só liga no Cloudflare (domínio próprio ou endereço .pages.dev), ou com ?teste-captacao.
  const ativo = /(^|\.)(ess\.dev\.br|portfolio-ess-9uu\.pages\.dev)$/i.test(location.hostname) || params.has('teste-captacao');
  if (!ativo) return;
  const ignorar = ls.get('ma_eu') === '1';

  let sessao = null;
  try {
    sessao = sessionStorage.getItem('ma_sid');
    if (!sessao) {
      sessao = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).slice(0, 36);
      sessionStorage.setItem('ma_sid', sessao);
    }
  } catch (e) { sessao = 'x' + Date.now(); }

  const dispositivo = matchMedia('(max-width: 760px)').matches ? 'celular' : 'computador';
  const base = { sessao, para: para || null, dispositivo, pagina: location.pathname };

  // Só conta gente de verdade: o primeiro registro sai depois de um gesto humano
  // (rolar, tocar, mexer o mouse ou teclar). Robôs e navegadores automáticos não contam.
  const automatico = navigator.webdriver === true || /headless|bot|crawl|spider|lighthouse|preview/i.test(navigator.userAgent || '');
  let humano = false;
  const fila = [];
  function marcarHumano() {
    if (humano) return;
    humano = true;
    ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart', 'wheel'].forEach((ev) => removeEventListener(ev, marcarHumano, true));
    fila.splice(0).forEach((f) => enviar(f[0], f[1], f[2]));
  }
  ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart', 'wheel'].forEach((ev) => addEventListener(ev, marcarHumano, { capture: true, passive: true }));

  function enviar(tipo, extra, beacon) {
    if (ignorar || automatico) return;
    if (!humano) { fila.push([tipo, extra, beacon]); return; }
    const corpo = JSON.stringify(Object.assign({ tipo, humano: true }, base, extra || {}));
    if (beacon && navigator.sendBeacon) {
      navigator.sendBeacon('/api/evento', new Blob([corpo], { type: 'application/json' }));
      return;
    }
    fetch('/api/evento', { method: 'POST', headers: { 'content-type': 'application/json' }, body: corpo, keepalive: true }).catch(() => {});
  }

  let origem = null;
  try { if (document.referrer && new URL(document.referrer).host !== location.host) origem = new URL(document.referrer).host; } catch (e) { /* sem origem */ }
  enviar('visita', { origem });

  // Outras páginas (ex.: diagnóstico) registram eventos por aqui.
  window.maEvento = enviar;

  // Tempo na página: conta só enquanto a aba está visível.
  let acumulado = 0;
  let desde = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      acumulado += Date.now() - desde;
      enviar('tempo', { segundos: Math.round(acumulado / 1000) }, true);
    } else {
      desde = Date.now();
    }
  });

  // 3. Case completo liberado por e-mail corporativo.
  const MOSTRAR = 2; // blocos do case que ficam abertos para todos
  const liberado = () => ls.get('ma_liberado') === '1';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const ERROS = {
    'email-pessoal': 'Use o e-mail da sua empresa. Gmail, Hotmail e outros e-mails pessoais não liberam o case.',
    dominio: 'Não encontrei esse domínio de e-mail. Confira se está escrito certo.',
    email: 'Esse e-mail não parece válido.',
    campos: 'Preencha nome, e-mail e empresa.',
    consentimento: 'Marque a caixa de autorização para continuar.',
  };

  function trancar(corpo, caso) {
    const blocos = Array.from(corpo.querySelectorAll(':scope > .case__block'));
    if (blocos.length <= MOSTRAR) return;
    const escondidos = blocos.slice(MOSTRAR);
    escondidos.forEach((b) => { b.hidden = true; });

    const gate = document.createElement('section');
    gate.className = 'case__gate';
    gate.innerHTML = `
      <span class="kicker">Case completo</span>
      <h4>Veja as telas, como foi feito e o resultado</h4>
      <p>Deixe o e-mail da sua empresa e libere todos os cases deste portfólio. Leva 10 segundos.</p>
      <form novalidate>
        <label><span>Seu nome</span><input name="nome" autocomplete="name" required maxlength="100" /></label>
        <label><span>E-mail corporativo</span><input name="email" type="email" autocomplete="email" required maxlength="160" placeholder="voce@suaempresa.com.br" /></label>
        <label><span>Empresa</span><input name="empresa" autocomplete="organization" required maxlength="120" value="${esc(nomeEmpresa)}" /></label>
        <label class="case__gate-check"><input type="checkbox" name="consentimento" required />
          <span>Autorizo o Matheus a guardar estes dados para falar comigo sobre este assunto. <a href="privacidade.html" target="_blank" rel="noopener">Aviso de privacidade</a></span></label>
        <p class="case__gate-erro" role="alert" hidden></p>
        <button class="btn btn--primary" type="submit">Liberar o case completo</button>
      </form>`;
    const primeiroEscondido = escondidos[0];
    primeiroEscondido.parentNode.insertBefore(gate, primeiroEscondido);

    const form = gate.querySelector('form');
    const erro = gate.querySelector('.case__gate-erro');
    const botao = form.querySelector('button');

    function abrir() {
      ls.set('ma_liberado', '1');
      gate.remove();
      escondidos.forEach((b) => { b.hidden = false; });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      erro.hidden = true;
      const f = new FormData(form);
      const dados = {
        nome: (f.get('nome') || '').trim(),
        email: (f.get('email') || '').trim(),
        empresa: (f.get('empresa') || '').trim(),
        consentimento: f.get('consentimento') === 'on',
        caso, para: para || null, sessao,
      };
      const local = !dados.nome || !dados.empresa ? 'campos' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email) ? 'email' : !dados.consentimento ? 'consentimento' : null;
      if (local) { erro.textContent = ERROS[local]; erro.hidden = false; return; }

      botao.disabled = true;
      botao.textContent = 'Liberando...';
      try {
        const r = await fetch('/api/liberar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dados) });
        const j = await r.json().catch(() => ({}));
        if (j.ok) { abrir(); return; }
        if (ERROS[j.erro]) {
          erro.textContent = ERROS[j.erro];
          erro.hidden = false;
        } else {
          abrir(); // falha do servidor: não pune o visitante
        }
      } catch (err) {
        abrir();
      } finally {
        botao.disabled = false;
        botao.textContent = 'Liberar o case completo';
      }
    });
  }

  document.addEventListener('caso:aberto', (e) => {
    const d = e.detail || {};
    enviar('caso', { caso: d.id });
    if (!liberado() && d.corpo) trancar(d.corpo, d.id);
  });
})();
