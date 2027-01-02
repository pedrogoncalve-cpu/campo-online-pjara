/* Lab do Campo: livro digital (rota #estudar e #ler) e ajuste das cenas SVG.
   O conteúdo fica em conteudo/<disciplina>/<unidade>/<capitulo>.html; aqui só há código.
   app.html chama window.ESTUDAR(LAB) antes de abrir a primeira rota. */

/* ===== Cenas: ids únicos e textos legíveis no celular ===== */
window.CENA = (() => {
  let n = 0;
  // Torna únicos os ids de um SVG em texto, para que cenas iguais convivam na mesma página.
  const uid = (svg, u = 'u' + (++n)) => (window.ICN ? ICN.cena(svg) : svg)
    .replace(/(\s)id="([^"]+)"/g, (_, e, i) => `${e}id="${i}_${u}"`)
    .replace(/url\((&quot;|['"]?)#([^)'"&]+)\1\)/g, (_, q, i) => `url(#${i}_${u})`)
    .replace(/href="#([^"]+)"/g, (_, i) => `href="#${i}_${u}"`);

  const PX = 11.5;            // tamanho mínimo desejado, em px de tela
  const LONGO = 34;           // etiqueta maior que isso vira legenda abaixo da cena
  const chave = v => Object.values(v).map(x => typeof x === 'number' ? x.toFixed(3) : x).join('|');

  // Aumenta os textos pequenos sem sair da cena, da própria caixa ou por cima de outro texto.
  function fit(host, leg, v) {
    const svg = host.firstElementChild;
    if (!svg || svg.tagName.toLowerCase() !== 'svg') return;
    const L = svg.clientWidth;
    if (!L || L >= 560) { if (leg && leg.textContent) leg.textContent = ''; host._fit = null; return }
    const esc = L / 800, its = [], fora = [];
    const T = [...svg.querySelectorAll('text')].filter(el => el.textContent.trim() && !el.closest('.hqp,defs')), some = new Set();
    const ehTag = el => { const p = el.parentNode, rc = el.previousElementSibling; return rc && rc.tagName === 'rect' && p.childElementCount === 2 && rc.getAttribute('rx') === '10.5' && /^translate/.test(p.getAttribute('transform') || '') };
    const balao = el => { const p = el.parentNode, q = p.firstElementChild; return p !== svg && q.getAttribute('rx') === '20' && q.getAttribute('opacity') === '.14' ? p : el };
    const ler = el => { const t = [...el.children]; return (t.length > 1 ? t.map(x => x.textContent).join(' ') : el.textContent).replace(/\s+/g, ' ').trim() };
    T.forEach(el => {
      const tx = ler(el), p = el.parentNode;
      if (p.classList.contains('hqi')) { p.style.display = 'none'; if (tx.length > 14 && !fora.includes(tx)) fora.push(tx); return } // quadro de rodapé
      if (some.has(p)) { if (tx.length > 14) fora.push(tx); return }
      if (ehTag(el)) { if (tx.length > LONGO) { fora.push(tx); p.style.display = 'none' } else its.push({ el, g: p, tx }); return }
      if (tx.length > 46 && !/^["“]/.test(tx) && !(+el.getAttribute('font-size') >= 20)) {
        // cartão de rodapé (grupo largo e baixo): vai inteiro para a legenda, sem deixar caixa vazia
        const b = p !== svg && p.getBoundingClientRect();
        if (b && b.width > L * .6 && b.height < svg.clientHeight * .36) { some.add(p); p.style.display = 'none'; for (let q = its.length - 1; q >= 0; q--) if (its[q].el.parentNode === p) { const [m] = its.splice(q, 1); if (m.tx.length > 14) fora.push(m.tx) } fora.push(tx) }
        else { fora.push(tx); balao(el).style.display = 'none' } // balão de fala some inteiro, sem ficar vazio
        return
      }
      its.push({ el, g: null, tx });
    });
    const k = chave(v) + '#' + its.length + '#' + L;
    let F = host._fit;
    if (!F || F.k !== k) {
      const B = svg.getBoundingClientRect(), caixas = [];
      svg.querySelectorAll('rect').forEach(r => { if (r.closest('.hqp,.hqi,defs,clipPath')) return; const b = r.getBoundingClientRect(); if (b.width < L * .92 && b.width > 6) caixas.push(b) });
      const calc = its => {
      const M = its.map(({ el, g }) => {
        const b = (g || el).getBoundingClientRect(), fs = parseFloat(getComputedStyle(el).fontSize) || 12;
        const m = el.getCTM(), e = m ? Math.hypot(m.a, m.b) : esc;
        const an = g ? 'middle' : getComputedStyle(el).textAnchor;
        const pai = g ? null : caixas.filter(c => c.left <= b.left + 1 && c.right >= b.right - 1 && c.top <= b.top + 2 && c.bottom >= b.bottom - 2).sort((x, y) => x.width * x.height - y.width * y.height)[0];
        const livre = (c, k) => c.right <= b.left + b.width * k || c.left >= b.right - b.width * k || c.bottom <= b.top + b.height * k || c.top >= b.bottom - b.height * k;
        const alheias = caixas.filter(c => c.width > 30 && livre(c, .25) || livre(c, 0)); // caixas que o texto não ocupa (ou só encosta)
        return { alheias, b, fs, e, an, g: !!g, pai: pai || B, larg: pai ? pai.width : L, f: Math.max(1, Math.min(2.6, PX / (fs * e))), rot: m && Math.abs(m.b) > .05 };
      });
      const cx = m => { const { b, f, an } = m, w = b.width * f, h = b.height * f; const x = an === 'start' ? b.left : an === 'end' ? b.right - w : b.left + (b.width - w) / 2, y = m.g || m.rot ? b.top + (b.height - h) / 2 : b.bottom - b.height * .22 - h * .78; return [x, y, x + w, y + h] };
      for (let r = 0; r < 26; r++) {
        let mexeu = false; const C = M.map(cx), menos = new Set();
        M.forEach((m, i) => {
          const [a, b, c, d] = C[i], P = m.pai;
          if (m.f > 1 && (m.alheias.some(q => a < q.right && c > q.left && b + 2 < q.bottom && d - 2 > q.top) || (m.g ? c - a > B.width - 4 : a < P.left - .5 || c > P.right + .5 || b < P.top - 1.5 || d > P.bottom + 1.5))) menos.add(i);
          for (let j = i + 1; j < M.length; j++) { const q = C[j]; if (a < q[2] && c > q[0] && b + 1 < q[3] && d - 1 > q[1]) { if (m.f > 1 && m.f >= M[j].f * .9) menos.add(i); if (M[j].f > 1 && M[j].f >= m.f * .9) menos.add(j) } }
        });
        menos.forEach(i => { M[i].f = Math.max(1, M[i].f * .93); mexeu = true });
        if (!mexeu) break;
      }
      return M.map(m => { let dx = 0; if (m.g) { const [a, , c] = cx(m); dx = a < B.left + 2 ? B.left + 2 - a : c > B.right - 2 ? B.right - 2 - c : 0 } return [m.f, m.fs * m.f, dx / esc, m.f * m.fs * m.e, m.larg] }) };
      // o que continuar miúdo e for frase também vai para a legenda, o que abre espaço para o resto
      let f = calc(its); const sai = new Set(); its.forEach((x, i) => { if (f[i][3] < 8.4 && x.tx.length >= 20 && f[i][4] > L * .33 && !/[→←↑↓]|^["“]/.test(x.tx)) sai.add(i) });
      if (sai.size) { its.forEach((x, i) => { if (sai.has(i)) (x.g || balao(x.el)).style.display = 'none' }); const g = calc(its.filter((x, i) => !sai.has(i))); let n = 0; f = its.map((x, i) => sai.has(i) ? null : g[n++]) }
      host._fit = F = { k, f };
    }
    its.forEach((x, i) => { if (F.f[i] === null) { fora.push(x.tx); (x.g || balao(x.el)).style.display = 'none' } });
    if (leg) { const h = [...new Set(fora)].join('\n'); if (leg._t !== h) { leg._t = h; leg.replaceChildren(...[...new Set(fora)].map(t => { const s = document.createElement('span'); s.textContent = t; return s })) } }
    its.forEach(({ el, g }, i) => {
      const [f, fs, dx] = F.f[i] || [1]; if (!(f > 1.02)) return;
      if (g) g.setAttribute('transform', `translate(${dx.toFixed(1)} 0) ${g.getAttribute('transform')} scale(${f.toFixed(2)})`);
      else { el.style.fontSize = fs.toFixed(1) + 'px'; el.querySelectorAll('tspan[font-size]').forEach(t => { t.style.fontSize = (+t.getAttribute('font-size') * f).toFixed(1) + 'px' }) }
    });
  }
  return { uid, fit };
})();

/* ===== Livro ===== */
window.ESTUDAR = LAB => {
  const { app, XE, foot, RM } = LAB, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  window.LAB = LAB;
  const NOVOS = {}, prontos = {}, POS = {};
  // Experimento novo, criado para o livro: conteudo/<disciplina>/<unidade>/experimentos.js
  LAB.novo = (id, x) => { NOVOS[id] = { id, ...x } };
  LAB.exp = id => NOVOS[id] || LAB.sim(id);

  let PG = {}; try { PG = JSON.parse(localStorage.getItem('lab-livro') || '{}') || {} } catch (e) { }
  const pg = c => PG[c] = PG[c] || { q: [], d: [] }, grava = () => { try { localStorage.setItem('lab-livro', JSON.stringify(PG)) } catch (e) { } };
  const marca = (c, k, x) => { const L = pg(c)[k]; if (!L.includes(x)) { L.push(x); grava() } };

  const script = src => prontos[src] = prontos[src] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete prontos[src]; no(Error(src)) }; document.head.append(s) });
  const indice = () => script('conteudo/indice.js').then(() => window.INDICE);
  const param = () => new URLSearchParams(location.hash.split('?')[1] || '');
  // Fórmula curta não quebra no meio; a pontuação fica sempre colada à fórmula (U+2060).
  const curta = t => t.replace(/\\(?:d|t)?frac|\\(?:text|sqrt|left|right|mathbb|,)|[{}\s^_]/g, '').replace(/\\[a-zA-Z]+/g, '·').length <= 5;
  const tex = h => h.replace(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)([.,;:!?)”]*)/g, (m, d, i, pt) => { const t = (d || i).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); let k; try { k = katex.renderToString(t, { displayMode: !!d, throwOnError: false, strict: false }) } catch (e) { k = `<i>${XE(t)}</i>` } return d ? k : curta(t) ? `<span class="kc">${k}${pt}</span>` : pt && k.endsWith('</span></span></span>') ? k.slice(0, -21) + `${pt}</span></span></span>` : k + pt });
  const ABAS = a => `<nav class="abas" aria-label="Seções do site">${[['estudar', 'Estudar'], ['experimentos', 'Experimentos'], ['aulas', 'Modo aula']].map(([h, r], i) => `<a href="#${h}"${a === i + 1 ? ' aria-current="page"' : ''}>${r}</a>`).join('')}</nav>`;
  LAB.ABAS = ABAS;
  const aviso = (t, p) => `<main class="wrap"><div class="xbox"><h2>${t}</h2><p>${p}</p><p><a class="btn" href="#estudar">Voltar ao sumário</a></p></div></main>` + foot;
  const SEMNET = 'Este conteúdo ainda não foi guardado neste aparelho. Conecte-se à internet e abra de novo. Depois disso, a unidade inteira funciona sem internet.';
  const fonte = () => { if ($('#livro-fonte')) return; const l = document.createElement('link'); l.id = 'livro-fonte'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap'; document.head.append(l) };

  // texto de um capítulo, avisando quanto já chegou; conexão travada vira erro depois de 30 s, em vez de espera sem fim
  const baixa = async (u, anda = () => { }) => {
    const a = new AbortController(), t = setTimeout(() => a.abort(), 30000);
    try {
      const r = await fetch(u, { signal: a.signal }); if (!r.ok) throw Error(r.status); if (!r.body) return await r.text();
      const L = r.body.getReader(), D = new TextDecoder(), tam = !r.headers.get('content-encoding') && +r.headers.get('content-length') || 35000; let s = '', n = 0;
      for (; ;) { const { done, value } = await L.read(); if (done) return s + D.decode(); n += value.length; s += D.decode(value, { stream: true }); anda(Math.min(.97, n / tam)) }
    } finally { clearTimeout(t) }
  };
  // f recebe anda(0..1). A tela de carregamento (carga.js) só entra se demorar
  const espera = async (f, txt = 'Carregando', ms = 250) => { const h = location.hash; let v = 0, tx = txt; const abre = () => { if (location.hash === h) { CARGA.abre(tx); CARGA.passo(v) } }, t = ms ? setTimeout(abre, ms) : abre(); try { return await f((x, y) => { v = x; tx = y || tx; if (location.hash === h) CARGA.passo(x, y) }) } finally { clearTimeout(t) } };
  Object.assign(LAB, { PG, grava, tex, indice, script, fonte, aviso, SEMNET, baixa, espera });

  /* --- sumário: disciplina > unidade > capítulo --- */
  // #aulas é o mesmo sumário, mas cada capítulo abre direto nos slides
  LAB.XROUTES['aulas'] = () => LAB.XROUTES['estudar'](1);
  const visto = k => PG[k] && (PG[k].v || PG[k].q.length || PG[k].d.length);
  LAB.XROUTES['estudar'] = async au => {
    const R = au ? 'aulas' : 'estudar';
    LAB.kill3(); fonte(); const h0 = location.hash; let I;
    try { I = await indice() } catch (e) { if (location.hash === h0) app.innerHTML = aviso('Sumário indisponível', SEMNET); return }
    if (location.hash !== h0) return;
    const d = param().get('d'), D = d && I[d], nc = D => D.u.reduce((a, u) => a + u.c.length, 0), np = D => D.u.reduce((a, u) => a + u.c.filter(c => c.s).length, 0);
    if (!D) {
      app.innerHTML = `<header class="shead xh"><div class="wrap"><a class="back" href="#inicio">← Lab do Campo</a><h1 class="disp">${au ? 'Modo aula' : 'Estudar'}</h1><p class="ctx">${au ? 'Cada capítulo vira uma apresentação de slides, com os experimentos funcionando na tela. Escolha a disciplina e depois o capítulo.' : 'O livro digital do Lab do Campo. A teoria vem completa, com os experimentos dentro da explicação. Escolha a disciplina.'}</p></div></header><main class="wrap livro">${LAB.BUSCA || ''}<div class="pas">${LAB.PAREAS(I, k => { const D = I[k], n = nc(D), v = D.u.reduce((a, u) => a + u.c.filter(c => visto(`${k}/${u.id}/${c.id}`)).length, 0); return `<a href="#${R}?d=${k}">${window.SELO ? SELO(k) : ''}<b>${D.n}</b><small>${!au && v ? `${v} de ${n} capítulos` : `${n} capítulos`}</small>${!au && v ? `<i class="lp d-${k}" style="--q:${Math.max(.03, v / n)}"></i>` : ''}</a>` })}</div></main>` + foot; return
    }
    app.innerHTML = `<header class="shead xh"><div class="wrap"><a class="back" href="#${R}">← Todas as disciplinas</a><h1 class="disp">${window.SELO ? SELO(d) : ''}${D.n}${au ? ' em slides' : ''}</h1><p class="ctx">${D.u.length} unidades na sequência de estudo.${au ? ' Toque no capítulo para abrir a apresentação.' : ''}</p></div></header><main class="wrap livro ${LAB.DC[D.n] || ''}">${D.u.map((u, i) => `<section class="lu"><h2>Unidade ${i + 1}. ${u.t}</h2><ol>${u.c.map((c, j) => { const k = `${d}/${u.id}/${c.id}`, P = PG[k]; return c.s ? `<li><a${!au && visto(k) ? ' class="lido"' : ''} href="#ler?c=${k}${au ? '&amp;aula=1' : ''}"><b>${j + 1}. ${c.t}</b>${!au && P && P.q.length ? `<small>${P.q.length} ${P.q.length > 1 ? 'questões certas' : 'questão certa'}</small>` : ''}</a></li>` : `<li class="falta">${j + 1}. ${c.t}</li>` }).join('')}</ol></section>`).join('')}</main>` + foot
  };

  /* --- leitura --- */
  LAB.XROUTES['ler'] = async () => {
    LAB.kill3(); fonte(); const h0 = location.hash, id = (param().get('c') || '').replace(/[^a-z0-9/-]/g, ''), [d, u, c] = id.split('/');
    CARGA.abre('Abrindo o capítulo');
    let I, D, U, k, txt;
    try {
      I = await indice(); D = I[d]; U = D && D.u.find(x => x.id === u); k = U ? U.c.findIndex(x => x.id === c) : -1;
      if (k < 0 || !U.c[k].s) { if (location.hash === h0) app.innerHTML = aviso('Capítulo em preparação', 'Este capítulo ainda não foi publicado.'); return }
      const base = `conteudo/${d}/${u}/`;
      [txt] = await espera(anda => Promise.all([baixa(base + c + '.html', x => anda(.1 + x * .8)), U.x ? script(base + 'experimentos.js') : 0]), 'Abrindo o capítulo', 0);
    } catch (e) { if (location.hash === h0) app.innerHTML = aviso('Não deu para abrir o capítulo', SEMNET); return }
    if (location.hash !== h0) return;
    monta({ id, d, u, D, U, k, C: U.c[k], txt });
    if (POS[id]) scrollTo(0, POS[id]);
    guardaUnidade(d, U); pg(id).v = 1; grava(); try { localStorage.setItem('lab-ult', JSON.stringify({ c: id, t: U.c[k].t, l: `${D.n} · Unidade ${D.u.indexOf(U) + 1}: ${U.t}` })) } catch (e) { }
    const sc = param().get('s'), es = sc && !/^q/.test(sc) && !param().get('e') && document.getElementById('s' + sc.replace(/\D/g, '')); if (es) setTimeout(() => es.scrollIntoView(), 60);
    const nq = (sc || '').match(/^q(\d+)$/), eq = nq && document.querySelectorAll('.cap .cq, .cap .enqq'); if (nq) setTimeout(() => { const L = [...eq], c = L.filter(x => x.matches('.cq')), i = nq[1] - 1, x = i < c.length ? c.find(y => +y.dataset.lq === i) : L.filter(y => y.matches('.enqq'))[i - c.length]; if (x) x.scrollIntoView() }, 80);
    const ex = param().get('e'), el = ex && document.querySelector(`.cap [data-exp="${ex.replace(/[^a-z0-9-]/g, '')}"]:not([data-fig])`); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60);
    if (param().get('aula')) $('#aula').click();
  };
  // Deixa a unidade toda no cache do navegador, para estudar sem internet.
  const guardaUnidade = (d, U) => { if (navigator.serviceWorker && navigator.serviceWorker.controller) setTimeout(() => U.c.filter(c => c.s).forEach(c => fetch(`conteudo/${d}/${U.id}/${c.id}.html`).catch(() => { })), 2500) };

  // milhar com espaço fino (padrão do SI), como no texto
  const mil = s => String(s).replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1\u202f'), fmt = (c, x) => mil(LAB.fv(c, x));
  // número e unidade (e a classe do milhar) nunca se separam no fim da linha
  const junta = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('.katex,svg,script,.enqs') ? 2 : 1 }); for (let n; (n = w.nextNode());) { const t = n.data.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/(\d) (?=(?:°[CFX]|K|J|W|kJ|kW|MW|kWh|Pa|atm|cal|kcal|mol|mols|mm|cm|cm³|m|m²|m³|km|g|kg|mL|L|s|h|min)(?![\wà-ú]))/g, '$1\u00a0').replace(/([×]) (?=10[⁻⁰-⁹²³])/g, '$1\u00a0').replace(/(\d) (?=×\u00a010)/g, '$1\u00a0'); if (t !== n.data) n.data = t } };
  function monta(A) {
    const { id, D, U, k, C } = A, doc = new DOMParser().parseFromString(tex(A.txt), 'text/html');
    // o JSON é lido do texto original: suas fórmulas são processadas só na hora de mostrar
    const cru = new DOMParser().parseFromString(A.txt, 'text/html'), JC = s => { const e = cru.querySelector(`script[data-j="${s}"]`); return e ? JSON.parse(e.textContent) : null };
    const meta = JC('meta') || {}, Q = JC('questoes') || [], EN = (meta.enem || []).map(x => typeof x === 'string' ? (window.ENQD || {})[x] : x).filter(Boolean);
    const ab = doc.querySelector('header'), secs = $$('section', doc.body), n = k + 1, ui = D.u.indexOf(U) + 1;
    const rot = secs.map(s => { const t = s.dataset.t; s.removeAttribute('data-t'); return t });
    secs.forEach((s, i) => { s.id = 's' + (i + 1); const h = s.querySelector('h2'); if (h) h.innerHTML = `${i + 1}. ${h.innerHTML}` });
    const hab = (meta.bncc || []).map(h => `<li><b>${h}</b> ${LAB.BN[h.replace('EM13', '')] || ''}</li>`).join('');
    const pre = (meta.pre || []).map(p => { const m = String(p).match(/^([a-z-]+\/[a-z0-9-]+\/[a-z0-9-]+)\|(.+)$/); return m ? `<a href="#ler?c=${m[1]}">${m[2]}</a>` : p });
    const qn = secs.length + 1, NIV = ['Fixação', 'Aprofundamento', 'Desafio'];
    const viz = i => U.c[i] && U.c[i].s ? `<a href="#ler?c=${A.d}/${A.u}/${U.c[i].id}"><small>${i < k ? 'Capítulo anterior' : 'Próximo capítulo'}</small>${i + 1}. ${U.c[i].t}</a>` : '<span></span>';
    LAB.QCAP = { id, Q };
    app.innerHTML = `<div class="cap" data-cap="${id}"><div class="cbar"><div class="cw"><a href="#${param().get('aula') ? 'aulas' : 'estudar'}?d=${A.d}">← ${D.n}</a><a class="cini" href="#inicio">Início</a><button type="button" id="aula">Modo aula<span> (slides)</span></button></div></div>
<header class="capa"><div class="cw cg${meta.capa ? '' : ' so'}"><div><div class="csup">${SELO(A.d)}<span>${D.n} · Unidade ${ui}: ${U.t} · Capítulo ${n}</span></div><h1>${C.t}</h1>${ab ? ab.innerHTML : ''}</div>${meta.capa ? `<div class="cena" data-capa></div>` : ''}</div>
<div class="rot"><nav class="cw" aria-label="Seções do capítulo">${secs.map((s, i) => `<button type="button" data-vai="${s.id}">${rot[i] || (s.querySelector('h2') || {}).textContent || ''}</button>`).join('')}${Q.length ? '<button type="button" data-vai="sq">Questões</button>' : ''}</nav></div></header>
${C.s === 'rascunho' ? '<p class="casc cw">Capítulo em rascunho: o texto ainda vai passar por revisão.</p>' : ''}${pre.length ? `<div class="cw cpre"><b>Antes de começar, vale saber:</b> ${pre.join('; ')}.</div>` : ''}
<main>${secs.map(s => s.outerHTML).join('')}
${Q.length ? `<section id="sq"><h2>${qn}. Questões</h2><p class="qpl" aria-live="polite"></p>${NIV.map(nv => { const L = Q.map((q, i) => [q, i]).filter(([q]) => q.n === nv); return L.length ? `<h3>${nv}</h3>` + L.map(([q, i]) => `<div class="cq" data-lq="${i}"><div class="cqp"><b>${i + 1}.</b> ${tex(q.p)}</div>${q.o.map((o, j) => `<button type="button" data-lo="${j}"><b>${'ABCDE'[j]}</b><span>${tex(o)}</span></button>`).join('')}</div>`).join('') : '' }).join('')}</section>` : ''}
${EN.length ? `<section id="se"><h2>${qn + (Q.length ? 1 : 0)}. Questões oficiais do Enem</h2><p>Questões de provas aplicadas pelo Inep. A resolução é do Lab do Campo.</p>${EN.map(q => `<div class="qq enqq" data-ea="${q.a}"><p class="enqs"><b>Enem ${q.y}</b>, questão ${q.n}</p>${q.c.map(p => /^<table/.test(p) ? `<div class="tab">${tex(p)}</div>` : `<p>${tex(p)}</p>`).join('')}${q.f.length ? `<p class="cfon">${q.f.join(' ')}</p>` : ''}<p><b>${tex(q.i)}</b></p>${q.o.map((o, j) => `<button type="button" class="aop" data-ej="${j}"><b>${'ABCDE'[j]})</b> ${tex(o)}</button>`).join('')}<div class="fb enr" hidden><p></p><p><b>Resolução:</b> ${LAB.KIN(q.r)}</p></div></div>`).join('')}</section>` : ''}
<section id="sr" class="cref">${hab ? `<h2>Habilidades da BNCC</h2><ul>${hab}</ul>` : ''}${(meta.ref || []).length ? `<h2>Referências</h2><ul>${meta.ref.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}</section></main>
<p class="cw cprof"><a href="#plano?p=1&c=${id}">Para o professor: criar plano de aula deste capítulo</a></p><div class="cw cviz">${viz(k - 1)}${viz(k + 1)}</div></div>` + foot;
    const raiz = $('.cap'); document.documentElement.classList.remove('emaula'); junta(raiz);

    /* experimentos no texto */
    const labs = [], vivo = () => raiz.isConnected;
    const pinta = (l, t, kk) => { let s; try { s = l.x.draw(l.v, l.r, t, kk).replace(/>([^<>]*\d\.\d{3}[^<>]*)</g, (m, q) => '>' + mil(q) + '<') } catch (e) { console.error(l.x.id, e); return } l.cena.innerHTML = `<svg viewBox="0 0 800 420" role="img" aria-label="${XE('Cena: ' + l.x.t)}">${CENA.uid(s, l.u)}</svg>`; CENA.fit(l.cena, l.leg, l.v) };
    const olho = new IntersectionObserver(es => es.forEach(e => { const l = labs.find(l => l.cena === e.target); if (!l) return; if (e.isIntersecting && !l.vis && !l.mexeu) l.k0 = performance.now(); l.vis = e.isIntersecting; if (l.vis && (RM || !l.ja)) { l.ja = 1; pinta(l, RM ? 0 : performance.now() / 1000, RM ? 99 : 0) } }), { rootMargin: '80px 0px' });
    const nasce = (cena, x, v, leg) => { const l = { x, v, cena, leg, u: 'c' + labs.length, k0: performance.now(), r: x.run(v) }; labs.push(l); olho.observe(cena); return l };
    const inicial = (x, txt) => { const v = { seed: 7 }; x.c.forEach(c => v[c.id] = c.v); (txt || '').split(',').forEach(p => { const [a, b] = p.split('='); if (b !== undefined) v[a.trim()] = isNaN(+b) ? b.trim() : +b }); return v };
    let ne = 0;
    $$('[data-exp]', raiz).forEach(el => {
      const x = LAB.exp(el.dataset.exp); if (!x) { console.error('Experimento não encontrado: ' + el.dataset.exp); el.remove(); return }
      ne++; const u = 'e' + ne, v = inicial(x, el.dataset.v), so = 'fig' in el.dataset; el.classList.add('lab-l');
      const cap = `<div class="cena"></div><div class="leg"></div>`;
      if (so) { ne--; el.innerHTML = cap + (el.dataset.fig ? `<p class="lfig">${el.dataset.fig}</p>` : ''); nasce($('.cena', el), x, v, $('.leg', el)); return }
      const des = el.dataset.desafio, ok = el.dataset.ok ? new Function('v', 'r', 'return !!(' + el.dataset.ok + ')') : null;
      el.innerHTML = `<header><span>Experimento ${n}.${ne}</span><h3>${el.dataset.nome || x.t}</h3></header><div class="lg"><div>${cap}</div><div class="ctl">${x.c.map(c => c.opts ? (c.opts.length > 5 ? `<label for="${u}-${c.id}">${c.l}</label><select id="${u}-${c.id}" data-lc="${c.id}">${c.opts.map(o => `<option value="${XE(o[0])}">${o[1]}</option>`).join('')}</select>` : `<div class="l">${c.l}</div><div class="lop" role="group" aria-label="${XE(c.l)}" data-g="${c.id}">${c.opts.map((o, j) => `<button type="button" data-j="${j}">${o[1]}</button>`).join('')}</div>`) : `<label for="${u}-${c.id}">${c.l}<output></output></label><input type="range" id="${u}-${c.id}" data-lc="${c.id}" min="${c.min}" max="${c.max}" step="${c.s}">`).join('')}</div></div><div class="lres"><div class="lbig" aria-live="polite"></div><div class="lfx"></div></div>${des ? '<div class="des"></div>' : ''}${LAB.sim(x.id) ? `<a class="lvai" href="#${x.id}">Abrir o experimento completo</a>` : ''}`;
      const l = nasce($('.cena', el), x, v, $('.leg', el));
      const upd = () => {
        l.r = x.run(v);
        x.c.forEach(c => { const g = $(`[data-g="${c.id}"]`, el); if (g) return $$('button', g).forEach((b, j) => b.setAttribute('aria-pressed', c.opts[j][0] == v[c.id])); const i = $('#' + u + '-' + c.id); i.value = v[c.id]; if (!c.opts) i.previousElementSibling.lastChild.textContent = fmt(c, v[c.id]) });
        $('.lbig', el).innerHTML = `<b>${mil(l.r.big)}</b><span>${mil(l.r.bl)}</span>`; let fx = null; if (l.r.tex) fx = tex(mil(l.r.tex)); else { try { fx = window.LTEX && LTEX.fx(mil(l.r.fx)) } catch (e) { } } $('.lfx', el).innerHTML = fx || LAB.FR(mil(l.r.fx || ''));
        if (des) { const feito = l.mexeu && ok && ok(v, l.r); if (feito) marca(id, 'd', x.id); const q = $('.des', el); q.classList.toggle('ok', !!feito); q.innerHTML = `<b>${feito ? 'Desafio cumprido.' : 'Desafio:'}</b> ${des}` }
      };
      const muda = () => { l.mexeu = 1; if (!x.seguido) l.k0 = performance.now(); upd(); pinta(l, RM ? 0 : performance.now() / 1000, RM ? 99 : 0) };
      el.addEventListener('input', e => { const c = x.c.find(c => c.id === e.target.dataset.lc); if (c) { v[c.id] = c.opts ? c.opts.find(o => String(o[0]) === e.target.value)[0] : +e.target.value; muda() } });
      el.addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (b) { const c = x.c.find(c => c.id === b.parentNode.dataset.g); v[c.id] = c.opts[+b.dataset.j][0]; muda() } });
      l.upd = upd; upd();
    });
    if (meta.capa) { const x = LAB.exp(meta.capa.exp); if (x) nasce($('[data-capa]', raiz), x, inicial(x, meta.capa.v)) }
    // só as cenas visíveis são redesenhadas, no máximo ~18 vezes por segundo
    let ult = 0; const roda = a => { if (!vivo()) { olho.disconnect(); removeEventListener('scroll', rola); removeEventListener('resize', gira); document.documentElement.classList.remove('emaula'); return } requestAnimationFrame(roda); if (RM || document.hidden || a - ult < 55) return; ult = a; labs.forEach(l => { if (l.vis) pinta(l, a / 1000, Math.max(0, (a - l.k0) / 1000)) }) };
    requestAnimationFrame(roda);
    const gira = () => { if (RM) labs.forEach(l => l.ja && pinta(l, 0, 99)) }; addEventListener('resize', gira);

    /* questões */
    const placar = () => { const p = $('.qpl', raiz); if (p) p.textContent = `Você acertou ${pg(id).q.length} de ${Q.length}.` }; placar();
    raiz.addEventListener('click', e => {
      const vai = e.target.closest('[data-vai]'); if (vai) { $('#' + vai.dataset.vai).scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); return }
    });

    /* modo aula: o capítulo vira uma apresentação de slides (aula.js) */
    let onde = 0;
    $('#aula').onclick = async () => {
      try { if (!$('#aula-css')) { const l = document.createElement('link'); l.id = 'aula-css'; l.rel = 'stylesheet'; l.href = 'aula.css'; await new Promise((ok, no) => { l.onload = ok; l.onerror = () => { l.remove(); no(Error('aula.css')) }; document.head.append(l) }) } await script('aula.js') } catch (e) { $('#aula').textContent = 'Sem internet para abrir os slides'; return }
      if (!vivo() || window.AULA.viva) return; POS[id] = scrollY; const pc = U.c[k + 1];
      window.AULA({ raiz, LAB, tex, Q, EN, meta, C, D, U, n, ui, rot, RM, prox: pc && pc.s ? pc.t : '', de: onde, cheia: 1, saiu: (i, s) => { onde = i; const e = s && $('#' + s); e ? e.scrollIntoView() : scrollTo(0, 0); $('#aula').focus({ preventScroll: true }) } }); if (history.state && !param().get('aula')) { history.scrollRestoration = 'manual'; LAB.NAV.abre({ aula: 1 }) }
    };
    const rola = () => { if (vivo() && !document.documentElement.classList.contains('emaula')) POS[id] = scrollY }; const t0 = POS[id]; setTimeout(() => { if (vivo()) { if (t0) scrollTo(0, t0); addEventListener('scroll', rola, { passive: true }) } }, 80);
    LAB._labs = labs; // usado nos testes
  }
};
