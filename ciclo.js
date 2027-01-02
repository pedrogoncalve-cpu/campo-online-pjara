/* Lab do Campo: ciclo do erro. Vale para as questões dos capítulos (.cq), dos experimentos (.qq[data-q]) e do Enem (.enqq).
   1ª resposta com grau de certeza → se errar, releitura do conceito → uma segunda chance → resolução → revisão em outro dia (#revisar, em treino.js).
   Guarda em lab-ciclo: chave → [situação, certeza, 1ª alternativa errada, dia da revisão, contexto].
   Chave: c|capítulo|i, s|experimento|i, e|ano-número. Situação: 0 errou uma vez, 1 de primeira, 2 depois do erro, 3 precisa de ajuda. Certeza: 0 chute, 1 dúvida, 2 certeza, 3 não perguntada. */
window.CICLO = LAB => {
  const { app, PG, FR, tex, P: { T } } = LAB, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const L = T.XLS('lab-ciclo', {}), ER = LAB.ER = T.XLS('lab-enem', {}), rota = () => location.hash.slice(1).split('?'), capAberto = () => rota()[0] === 'ler' ? new URLSearchParams(rota()[1]).get('c') : '';
  const hoje = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5) }, avisa = (n, x) => document.dispatchEvent(new CustomEvent(n, { detail: x }));
  LAB.nk = (y, n, d) => `${String(y).replace(/\s+/g, '')}-${String(n).replace(/\(.*\)|\s+|-(in|es)$/g, '')}${d === 'ingles' ? '-in' : d === 'espanhol' ? '-es' : ''}`;
  const ja = k => { const [t, a, i] = k.split('|'); return t === 'c' ? !!PG[a] && PG[a].q.includes(+i) : t === 's' ? T.feita(a, +i) : !!ER[a] };
  const acerta = k => { const [t, a, i] = k.split('|'); if (t === 'c') { const g = PG[a] = PG[a] || { q: [], d: [] }; if (!g.q.includes(+i)) g.q.push(+i); LAB.grava() } else if (t === 's') T.acerto(a, +i); else { ER[a] = 1; T.XSV('lab-enem', ER) } };
  // uma resposta que conta; c = certeza; vista = a resolução já foi mostrada (simulado): não há segunda chance
  const registra = LAB.registra = (k, ok, c, alt, ctx, vista) => {
    const x = L[k], [t, a, i] = k.split('|'); if ((x && x[0] > 0 && !(vista && x[0] === 3 && ok && x[3] <= hoje())) || (!x && ja(k))) return;
    if (t === 's') T.tenta(a, +i); else { const cp = t === 'c' ? a : ctx; if (cp && PG[cp]) { PG[cp].n = (PG[cp].n || 0) + 1; LAB.grava() } }
    const s = ok ? (x ? 2 : 1) : x || vista ? 3 : 0; L[k] = [s, x ? x[1] : c, x ? x[2] : ok ? -1 : alt, s === 3 ? hoje() + 1 : 0, ctx || 0]; if (ok) acerta(k); T.XSV('lab-ciclo', L); T.marcaDia(); return s;
  };
  LAB.revisa = () => Object.keys(L).filter(k => L[k][0] === 3 && L[k][3] <= hoje()); LAB.cicloDe = k => L[k];
  LAB.revisada = (k, ok) => { if (ok) { L[k][0] = 2; acerta(k) } else L[k][3] = hoje() + 1; T.XSV('lab-ciclo', L); T.marcaDia() };
  LAB.contas = () => { const o = [0, 0, 0, 0]; for (const k in L) o[L[k][0]]++; return o };
  // resumo para o professor: dois caracteres por questão respondida (número em base 36 e letra = situação × 4 + certeza)
  LAB.resumo = (t, id, en = [], nq = 0) => { let o = ''; for (let i = 0; i < 36; i++) { const x = L[t === 'c' && i >= nq ? 'e|' + en[i - nq] : `${t}|${id}|${i}`]; if (x) o += i.toString(36) + String.fromCharCode(97 + x[0] * 4 + x[1]) } return o && 'v2' + o };
  LAB.leResumo = s => /^v2/.test(s || '') ? (s.slice(2).match(/[0-9a-z][a-p]/g) || []).map(p => { const n = p.charCodeAt(1) - 97; return { i: parseInt(p[0], 36), s: n >> 2, c: n & 3 } }) : [];

  /* ---------- na tela ---------- */
  const B = new WeakMap(), lidoEm = {}; let volta = null;
  const bloco = el => {
    if (B.has(el)) return B.get(el); let b;
    if (el.matches('.cq')) { const k = capAberto(), i = +el.dataset.lq, q = LAB.QCAP && LAB.QCAP.id === k && LAB.QCAP.Q[i]; if (!q) return; b = { k: `c|${k}|${i}`, n: 'questão ' + (i + 1), a: q.a, bt: $$('[data-lo]', el), v: x => +x.dataset.lo, r: () => tex(q.r), tx: [q.p, q.o[q.a], q.r].join(' '), ctx: k } }
    else if (el.matches('.enqq')) { const k = capAberto(), s = LAB.sim(rota()[0]), m = $('.enqs', el).textContent.match(/Enem (\d{4}.*?),?\s+questão (.+)/), d = k ? k.split('/')[0] : s ? NDISC[s.d] : '', rs = $('.enr', el).lastElementChild, a = +el.dataset.ea; b = { k: 'e|' + LAB.nk(m[1], m[2].trim(), d), n: 'questão do Enem', a, bt: $$('.aop', el), v: x => +x.dataset.ej, r: () => rs.innerHTML.replace(/^\s*<b>Resolução:<\/b>\s*/, ''), tx: el.textContent, ctx: k || (s ? 's:' + s.id : '') } }
    else { const s = LAB.sim(rota()[0]), i = +el.dataset.q, q = s && T.QS(s)[i]; if (!q) return; b = { k: `s|${s.id}|${i}`, n: 'questão ' + (i + 1), a: q.a, bt: $$('[data-o]', el), v: x => +x.dataset.o, r: () => FR(q.e), tx: q.p, ctx: '' } }
    b.el = el; b.ui = document.createElement('div'); b.ui.className = 'cic'; b.ui.setAttribute('role', 'status'); b.ui.tabIndex = -1; el.append(b.ui); el.classList.add('ciq'); el.dataset.ck = b.k; b.bt.forEach(x => x.classList.add('alt')); B.set(el, b); return b;
  };
  const LT = 'ABCDE', letra = b => LT[b.bt.findIndex(x => b.v(x) === b.a)], FALTA = b => { const t = lidoEm[b.k]; return t ? Math.max(0, Math.ceil((window.CICT || 20) - (Date.now() - t) / 1000)) : -1 };
  const CERT = ['Chutei', 'Estou em dúvida', 'Tenho certeza'];
  const pinta = b => {
    const x = L[b.k], fim = b.tr ? b.tr === 2 : x ? x[0] > 0 : ja(b.k), pend = !b.tr && x && x[0] === 0, f = pend ? FALTA(b) : 0;
    b.bt.forEach(o => { const v = b.v(o); o.disabled = fim || f !== 0 || (pend && v === x[2]); o.classList.toggle('am', !fim && b.sel === v); o.classList.toggle('ac', fim && v === b.a); o.classList.toggle('ae', b.tr ? fim && b.sel === v && v !== b.a : !!x && (v === x[2] || (x[0] === 3 && v === b.e2)) && v !== b.a); o.setAttribute('aria-pressed', b.sel === v) });
    b.el.dataset.sit = b.tr ? 'treino' : x ? x[0] : fim ? 'antiga' : '';
    const res = `<div class="cir"><b>Resolução:</b> ${b.r()}</div>`, de = '<button type="button" class="cil" data-ci="tr">Treinar de novo</button>';
    if (b.tr === 2) return b.ui.innerHTML = `<p><b class="${b.sel === b.a ? 'iok' : 'ino'}">${b.sel === b.a ? 'Certo.' : `Não foi dessa vez. A resposta é ${letra(b)}.`}</b> Foi treino: não muda o resultado.</p>${res}${de}`;
    if (b.tr) return b.ui.innerHTML = b.sel == null ? '<p class="cin">Treino: não muda o resultado.</p>' : '<div class="cib"><button type="button" data-ci="ok">Conferir</button></div>';
    if (fim && !x) return b.ui.innerHTML = `<p><b class="iok">Você já tinha acertado esta questão.</b></p>${res}${de}`;
    if (fim) return b.ui.innerHTML = `<p>${x[0] === 1 ? x[1] === 0 ? '<b class="iok">Certo, mas foi no chute.</b> Leia a resolução para entender o motivo.' : '<b class="iok">Certo, de primeira.</b>' : x[0] === 2 ? '<b class="iok">Certo. Você aprendeu depois do erro.</b> Vale o mesmo que acertar de primeira.' : `<b class="ino">A resposta é ${letra(b)}.</b> Leia a resolução com calma. O assunto volta em outro dia, com outra questão, em <a href="#revisar">Para revisar</a>.`}</p>${res}${de}`;
    if (pend) return b.ui.innerHTML = f < 0 ? `<p><b class="ino">Ainda não é essa.</b> ${x[1] === 2 ? 'Você tinha certeza, então vale descobrir o que enganou você.' : 'Antes da segunda chance, volte ao conceito.'}</p><div class="cib"><button type="button" data-ci="ler">${alvo(b).t}</button></div>` : f ? `<p class="cin">Releia com calma. Segunda chance em <b data-cif>${f}</b> s.</p>` : b.sel == null ? '<p class="cin"><b>Segunda chance.</b> Leia o enunciado de novo e escolha outra alternativa.</p>' : '<div class="cib"><button type="button" data-ci="ok">Responder</button></div>';
    b.ui.innerHTML = b.sel == null ? '' : `<p class="cin"><b>Para responder, diga como chegou nessa alternativa.</b> Seu professor pode ver, e isso não tira ponto.</p><div class="cib">${[2, 1, 0].map(c => `<button type="button" data-ci="${c}">${CERT[c]}</button>`).join('')}</div>`;
  };
  // trecho do capítulo que mais combina com a questão (palavras raras em comum); no experimento, a simulação
  const PAL = s => (s.replace(/<[^>]+>|\\[a-z]+/gi, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z]{4,}/g) || []).map(p => p.slice(0, 6));
  // índice da parte [título, texto] que mais combina com a pergunta
  LAB.combina = (q, S) => {
    const D = S.map(([h, x]) => { const o = {}; PAL(x).forEach(p => o[p] = (o[p] || 0) + 1); PAL(h).forEach(p => o[p] = (o[p] || 0) + 3); return o }), W = [...new Set(PAL(q))]; let m = -1, r = 0;
    D.forEach((o, i) => { const n = Math.sqrt(Object.values(o).reduce((x, y) => x + y, 0)), v = W.reduce((x, p) => x + (o[p] ? (1 + Math.log(o[p])) * Math.log(1 + S.length / D.filter(z => z[p]).length) : 0), 0) / Math.sqrt(n); if (v > m) { m = v; r = i } }); return r;
  };
  const alvo = b => {
    if (b.al) return b.al; const S = $$('.cap main > section:not(#sq):not(#se):not(#sr)').filter(s => $('h2', s) && !/resumo|erros comuns/i.test($('h2', s).textContent)); if (!S.length) return b.al = { el: $('#sc') || app, t: 'Voltar à simulação' };
    const s = S[LAB.combina(b.tx, S.map(s => [$('h2', s).textContent, s.textContent]))];
    return b.al = { el: s, t: `Reler: ${$('h2', s).textContent.replace(/^\d+\.\s*/, '')}` };
  };
  const tira = () => { if (volta) { clearInterval(volta.t); volta.el.remove(); volta = null } };
  const vaiLer = b => {
    lidoEm[b.k] = Date.now(); tira(); const e = document.createElement('button'); e.type = 'button'; e.className = 'civ'; document.body.append(e); volta = { el: e, t: 0 };
    const at = () => { const f = FALTA(b); e.textContent = f ? `Voltar à ${b.n} (${f} s)` : `Voltar à ${b.n}`; e.classList.toggle('ok', !f); if (!b.el.isConnected) return tira(); if (f) { const s = $('[data-cif]', b.ui); if (s) s.textContent = f; else pinta(b) } else { clearInterval(volta.t); pinta(b) } };
    pinta(b); at(); if (volta) volta.t = setInterval(at, 500); e.onclick = () => { tira(); pinta(b); if (FALTA(b)) { const t = setInterval(() => { if (!b.el.isConnected) return clearInterval(t); const f = FALTA(b), s = $('[data-cif]', b.ui); if (s && f) s.textContent = f; if (!f) { clearInterval(t); pinta(b) } }, 500) } b.el.scrollIntoView({ block: 'start' }) };
    alvo(b).el.scrollIntoView({ block: 'start' });
  };
  addEventListener('hashchange', tira);
  const responde = (b, c) => {
    const ok = b.sel === b.a, x = { k: b.k, ctx: b.ctx, ok }; if (!ok) b.e2 = b.sel; avisa('ciclo-antes', x); registra(b.k, ok, c, b.sel, b.ctx); b.sel = null; pinta(b); b.ui.focus({ preventScroll: true });
    const p = $('.qpl'), c2 = capAberto(), s = LAB.sim(rota()[0]), q = $('#qsc'); if (p && c2 && LAB.QCAP) p.textContent = `Você acertou ${PG[c2].q.length} de ${LAB.QCAP.Q.length}.`; if (q && s) q.textContent = T.nOK(s.id) + ' de ' + T.QS(s).length; avisa('ciclo-depois', x);
  };
  app.addEventListener('click', e => {
    const el = e.target.closest('.cq, .enqq, .qq[data-q]'); if (!el || e.target.closest('a')) return; const b = bloco(el); if (!b) return; const o = e.target.closest('.alt'), c = e.target.closest('[data-ci]');
    if (o && !o.disabled) { b.sel = b.v(o); return pinta(b) } if (!c) return; const v = c.dataset.ci;
    if (v === 'tr') { b.tr = 1; b.sel = null; return pinta(b) } if (v === 'ler') return vaiLer(b); if (b.sel == null) return;
    if (b.tr) { b.tr = 2; return pinta(b) } responde(b, v === 'ok' ? 3 : +v);
  });
  const REGRA = '<p class="cig"><b>Como funciona:</b> você tem duas chances. Se errar a primeira, releia o conceito e tente de novo. Acertar depois de estudar vale o mesmo que acertar de primeira.</p>';
  const prepara = () => { const N = $$('.cq:not([data-ck]), .enqq:not([data-ck]), .qq[data-q]:not([data-ck])', app); if (!N.length) return; if (!$('.cig', app)) { const p = $('.qpl', app) || $('.q h2', app) || N[0].previousElementSibling; if (p) p.insertAdjacentHTML('afterend', REGRA) } N.forEach(el => { const b = bloco(el); if (b) pinta(b) }) };
  new MutationObserver(prepara).observe(app, { childList: true }); prepara();
};
