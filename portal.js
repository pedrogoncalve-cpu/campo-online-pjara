/* Lab do Campo: tela inicial, busca, lista de experimentos na ordem do livro e barra de navegação.
   app.html chama window.PORTAL(LAB) depois de window.ESTUDAR(LAB). Dados: conteudo/indice.js e conteudo/lista-experimentos.js. */
window.PORTAL = LAB => {
  const { app, XE, foot, P: H } = LAB, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.'), pl = (n, a, b) => `${mil(n)} ${n === 1 ? a : b}`;
  const AREAS = [['Ciências da Natureza', ['fisica', 'quimica', 'biologia']], ['Matemática', ['matematica']], ['Ciências Humanas', ['historia', 'geografia', 'filosofia', 'sociologia']], ['Linguagens', ['portugues', 'ingles', 'espanhol', 'artes', 'educacao-fisica']]];
  const dados = () => Promise.all([LAB.indice(), LAB.script('conteudo/lista-experimentos.js')]).then(() => [window.INDICE, window.EXPI]);
  const caps = D => D.u.flatMap(u => u.c.filter(c => c.s)), lido = k => LAB.PG[k] && (LAB.PG[k].v || LAB.PG[k].q.length || LAB.PG[k].d.length);
  const qtd = (X, d) => Object.keys(X).reduce((a, k) => a + (k.startsWith(d + '/') ? X[k].length : 0), 0);
  const nome = e => e[1] || (LAB.sim(e[0]) || {}).t || e[0], vai = (k, e) => e[1] ? `#ler?c=${k}&amp;e=${e[0]}` : '#' + e[0];
  const areas = (I, f) => AREAS.map(([a, L]) => `<section class="pa"><h2>${a}</h2><div class="pd">${L.filter(d => I[d]).map(f).join('')}</div></section>`).join('');

  /* busca por capítulo e por experimento */
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const BUSCA = `<form class="pb" role="search"><label for="pbq">Buscar assunto</label><input id="pbq" type="search" autocomplete="off" placeholder="Buscar: fotossíntese, crase, juros…">${ICN.svg('busca')}<div class="pbr" id="pbr" aria-live="polite"></div></form>`;
  let tb = [];
  const busca = async q => {
    const [I, X] = await dados();
    if (!tb.length) Object.entries(I).forEach(([d, D]) => D.u.forEach(u => u.c.forEach(c => { if (!c.s) return; const k = `${d}/${u.id}/${c.id}`; tb.push({ n: norm(c.t), s: norm(D.n + ' ' + u.t), t: c.t, l: `${D.n} · ${u.t}`, h: '#ler?c=' + k, c: 1, d }); (X[k] || []).forEach(e => tb.push({ n: norm(nome(e)), s: norm(D.n + ' ' + c.t), t: nome(e), l: `${D.n} · ${c.t}`, h: vai(k, e), d })) })));
    const P = norm(q).split(/\s+/).filter(Boolean), nota = x => P.reduce((a, p) => a && ((i => i < 0 ? (x.s.includes(p) ? 1 : 0) : i && x.n[i - 1] !== ' ' ? 2 : 4)(x.n.indexOf(p)) && a + ((i => i < 0 ? 1 : i && x.n[i - 1] !== ' ' ? 2 : 4)(x.n.indexOf(p)))), 1);
    const R = tb.map(x => [nota(x), x]).filter(r => r[0]).sort((a, b) => b[0] - a[0]).map(r => r[1]), g = (L, t) => L.length ? `<h3>${t}</h3>${L.slice(0, 6).map(x => `<a href="${x.h}">${SELO(x.d, 'p')}<b>${x.t}</b><small>${x.l}</small></a>`).join('')}` : '';
    return g(R.filter(x => x.c), 'No livro') + g(R.filter(x => !x.c), 'Experimentos') || '<p>Nada encontrado. Tente uma palavra mais curta.</p>';
  };
  document.addEventListener('input', async e => { if (e.target.id !== 'pbq') return; const q = e.target.value.trim(), r = $('#pbr'); if (q.length < 2) { r.innerHTML = ''; return } try { const h = await busca(q); if (e.target.value.trim() === q) r.innerHTML = h } catch (x) { r.innerHTML = '<p>A busca precisa de internet na primeira vez.</p>' } });
  document.addEventListener('submit', e => { if (e.target.matches('.pb')) { e.preventDefault(); const a = $('#pbr a'); if (a) location.hash = a.getAttribute('href') } });

  /* tela inicial */
  const inicio = async () => {
    LAB.kill3(); const h0 = location.hash; let u; try { u = JSON.parse(localStorage.getItem('lab-ult')) } catch (e) { }
    app.innerHTML = `<header class="hero"><div class="wrap"><div class="htop">${H.LOGO}<button class="inst${H.standalone ? '' : ' on'}" id="inst">⬇ Instalar app</button></div><h1 class="brand">O que vamos aprender <span>hoje?</span></h1><p class="tag" id="ptag">O livro digital do ensino médio, com os experimentos dentro da explicação.</p><div class="ajuda" id="ajuda"></div>${BUSCA}</div></header>
<div class="wrap">${u && u.c ? `<a class="pu d-${XE(u.c.split('/')[0])}" href="#ler?c=${XE(u.c)}">${SELO(XE(u.c.split('/')[0]))}<small>Continue de onde parou</small><b>${XE(u.t)}</b><span>${XE(u.l)}</span><i class="pp" id="pup"></i></a>` : ''}${H.TRIB()}</div>
<main class="wrap">${H.XGRP()}</main>` + foot;
    try {
      const [I, X] = await dados(); if (location.hash !== h0) return;
      const nc = Object.values(I).reduce((a, D) => a + caps(D).length, 0), ne = Object.values(X).reduce((a, L) => a + L.length, 0);
      $('#ptag').textContent = `${Object.keys(I).length} disciplinas, ${nc} capítulos e ${ne} experimentos.`;
      if (u && u.c) { const [d, n] = u.c.split('/'), U = I[d] && I[d].u.find(x => x.id === n); if (U) $('#pup').style.setProperty('--p', U.c.filter(c => lido(`${d}/${n}/${c.id}`)).length / U.c.length * 100 + '%') }
      $('.porta-e small').textContent = `${nc} capítulos, com os experimentos dentro da explicação`; $('.porta-x small').textContent = `${ne} simulações, na ordem do livro`;
    } catch (e) { }
  };
  LAB.PAREAS = areas; LAB.BUSCA = BUSCA;
  LAB.XROUTES[''] = LAB.XROUTES['inicio'] = inicio;

  /* experimentos, na ordem do livro */
  LAB.XROUTES['experimentos'] = async () => {
    LAB.kill3(); LAB.fonte(); const h0 = location.hash, q = new URLSearchParams(h0.split('?')[1] || ''); let I, X;
    try { [I, X] = await dados() } catch (e) { if (location.hash === h0) app.innerHTML = LAB.aviso('Lista indisponível', LAB.SEMNET); return }
    if (location.hash !== h0) return;
    const d = q.get('d'), D = d && I[d], ne = Object.values(X).reduce((a, L) => a + L.length, 0);
    if (!D) { app.innerHTML = `<header class="shead xh"><div class="wrap"><a class="back" href="#inicio">← Lab do Campo</a><h1 class="disp">Experimentos</h1><p class="ctx">${ne} simulações para mexer, na mesma ordem do livro. Escolha a disciplina.</p></div></header><main class="wrap livro">${BUSCA}<div class="pas">${areas(I, d => `<a href="#experimentos?d=${d}">${SELO(d)}<b>${I[d].n}</b><small>${pl(qtd(X, d), 'experimento', 'experimentos')}</small></a>`)}</div></main>` + foot; return }
    const U = D.u.filter(u => u.c.some(c => (X[`${d}/${u.id}/${c.id}`] || []).length)), u = U.find(x => x.id === q.get('u')) || U[0], iu = D.u.indexOf(u) + 1;
    app.innerHTML = `<header class="shead xh"><div class="wrap"><a class="back" href="#experimentos">← Experimentos</a><h1 class="disp">${SELO(d)}${D.n}</h1><p class="ctx">${pl(qtd(X, d), 'experimento', 'experimentos')}, por unidade do livro.</p></div></header><main class="wrap livro ${LAB.DC[D.n] || ''}"><div class="psel"><label for="pun">Unidade</label><select id="pun">${U.map(x => `<option value="${x.id}"${x === u ? ' selected' : ''}>${D.u.indexOf(x) + 1}. ${x.t}</option>`).join('')}</select></div>
${u.c.map((c, j) => { const k = `${d}/${u.id}/${c.id}`, L = X[k] || []; return L.length ? `<section class="pc"><h2>${iu}.${j + 1} ${c.t}</h2><p><a href="#ler?c=${k}">Ler o capítulo</a></p><div class="pg">${L.map(e => `<a href="${vai(k, e)}"><span class="pt" ${e[1] ? `data-nv="${d}/${u.id}|${e[0]}"` : `data-th="${e[0]}"`}></span><b>${nome(e)}</b></a>`).join('')}</div></section>` : '' }).join('')}
<div class="cviz pviz">${[-1, 1].map(s => { const v = U[U.indexOf(u) + s]; return v ? `<a href="#experimentos?d=${d}&amp;u=${v.id}"><small>${s < 0 ? 'Unidade anterior' : 'Próxima unidade'}</small>${v.t}</a>` : '<span></span>' }).join('')}</div></main>` + foot;
    $('#pun').onchange = e => { LAB.NAV.troca = true; location.replace(`#experimentos?d=${d}&u=${e.target.value}`) };
    H.lazyThumbs();
    // miniatura dos experimentos que só existem no livro
    const nv = $$('[data-nv]'); if (nv.length) try {
      await LAB.script(`conteudo/${d}/${u.id}/experimentos.js`);
      const ob = new IntersectionObserver(E => E.forEach(en => { if (!en.isIntersecting) return; ob.unobserve(en.target); const x = LAB.exp(en.target.dataset.nv.split('|')[1]); if (!x) return; const v = { seed: 7 }; x.c.forEach(c => v[c.id] = c.v); try { en.target.innerHTML = `<svg viewBox="0 0 800 420" aria-hidden="true">${CENA.uid(x.draw(v, x.run(v), 0, 99))}</svg>` } catch (e) { } }), { rootMargin: '300px 0px' }); nv.forEach(e => ob.observe(e));
    } catch (e) { }
  };

  // na página do experimento, o capítulo do livro em que ele aparece
  LAB.NOLIVRO = async id => { try { const [I, X] = await dados(), k = Object.keys(X).find(k => X[k].some(e => e[0] === id)), e = $('#pnl'); if (!k || !e || location.hash.slice(1).split('?')[0] !== id) return; const [d, u, c] = k.split('/'), C = I[d].u.find(x => x.id === u).c.find(x => x.id === c); e.innerHTML = `No livro: <a href="#ler?c=${k}">${C.t}</a>` } catch (x) { } };

  /* barra de navegação: embaixo no celular, no alto no computador */
  const nav = $('#pnav'); nav.innerHTML = `<button type="button">← Voltar</button>` + [['inicio', 'Início'], ['estudar', 'Estudar'], ['experimentos', 'Experimentos'], ['aulas', 'Aulas'], ['simulado', 'Simulado']].map(([h, t]) => `<a href="#${h}">${ICN.svg(h)}<span>${t}</span></a>`).join('');
  $('button', nav).onclick = () => LAB.NAV.atras();
  // a página veste a cor da disciplina: classe d-<disciplina> no <body> (cores em disciplinas.css)
  const disc = h => { const q = new URLSearchParams(location.hash.split('?')[1] || ''), s = LAB.sim(h), d = s ? NDISC[s.d] : h === 'ler' ? (q.get('c') || '').split('/')[0] : ['estudar', 'aulas', 'experimentos'].includes(h) ? q.get('d') : ''; document.body.className = document.body.className.replace(/\bd-[a-z-]+|\btemd\b/g, '').trim(); if (d && Object.values(NDISC).includes(d)) document.body.classList.add('temd', 'd-' + d) };
  const marca = () => { const h = location.hash.slice(1).split('?')[0] || 'inicio', at = LAB.sim(h) ? 'experimentos' : h === 'ler' ? '' : h; nav.hidden = h === 'ler'; document.body.classList.toggle('cpnav', h !== 'ler'); nav.classList.toggle('pini', h === 'inicio'); disc(h); $$('a', nav).forEach(a => a.getAttribute('href') === '#' + at ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')) };
  // roda dentro de route(), antes de a tela ser montada e rolada
  const bar = LAB.NAV.barra; LAB.NAV.barra = function () { bar.call(this); marca() };
};
