/* Lab do Campo: tela inicial, busca, lista de experimentos na ordem do livro e barra de navegação.
   app.html chama window.PORTAL(LAB) depois de window.ESTUDAR(LAB). Dados: conteudo/indice.js e conteudo/lista-experimentos.js. */
window.PORTAL = LAB => {
  const { app, XE, foot, P: H } = LAB, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.'), pl = (n, a, b) => `${mil(n)} ${n === 1 ? a : b}`;
  const AREAS = [['Ciências da Natureza', ['fisica', 'quimica', 'biologia']], ['Matemática', ['matematica']], ['Ciências Humanas', ['historia', 'geografia', 'filosofia', 'sociologia']], ['Linguagens', ['portugues', 'ingles', 'espanhol', 'artes', 'educacao-fisica']]];
  const dados = () => Promise.all([LAB.indice(), LAB.script('conteudo/lista-experimentos.js'), LAB.script('conteudo/totais.js')]).then(() => [window.INDICE, window.EXPI]);
  const caps = D => D.u.flatMap(u => u.c.filter(c => c.s)), lido = k => LAB.PG[k] && (LAB.PG[k].v || LAB.PG[k].q.length || LAB.PG[k].d.length);
  const qtd = (X, d) => Object.keys(X).reduce((a, k) => a + (k.startsWith(d + '/') ? X[k].length : 0), 0);
  const nome = e => e[1] || (LAB.sim(e[0]) || {}).t || e[0], vai = (k, e) => e[1] ? `#ler?c=${k}&amp;e=${e[0]}` : '#' + e[0];
  const areas = (I, f) => AREAS.map(([a, L]) => `<section class="pa"><h2>${a}</h2><div class="pd">${L.filter(d => I[d]).map(f).join('')}</div></section>`).join('');

  /* busca por capítulo e por experimento */
  // Cada capítulo entra com título, seções, termos em destaque e palavras do texto (conteudo/busca.js); acento, plural, letra dobrada e erro pequeno de digitação não atrapalham.
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036fºª°]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const rad = w => w.length < 4 ? w : w.replace(/^h/, '').replace(/ph/g, 'f').replace(/z/g, 's').replace(/y/g, 'i').replace(/([a-z])\1+/g, '$1').replace(/oes$|aes$/, 'ao').replace(/([aeou])is$/, '$1l').replace(/ns$/, 'm').replace(/([^s])s$/, '$1');
  const VAZIAS = new Set('a o as os um uma de do da dos das e em no na nos nas com por para que qual quais como ao aos se sobre the of calcular fazer tudo aula exercicio exercicios'.split(' ')), NUM = { primeiro: '1', primeira: '1', segundo: '2', segunda: '2', terceiro: '3', terceira: '3' };
  const pal = s => norm(s).split(' ').filter(w => w && !VAZIAS.has(w)).map(rad);
  const BUSCA = `<form class="pb" role="search"><label for="pbq">Buscar assunto</label><input id="pbq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Buscar: fotossíntese, crase, juros…">${ICN.svg('busca')}<div class="pbr" id="pbr" aria-live="polite"></div></form>`;
  const TELAS = [['Plano de aula', 'plano', 'planejamento planejar professor roteiro word'], ['Simulado Enem', 'simulado', 'questoes provas vestibular treinar'], ['Modo aula', 'aulas', 'slides apresentacao projetar'], ['Experimentos', 'experimentos', 'simulacoes laboratorio'], ['Trilha por série', 'trilha', 'serie temas geradores'], ['Minha jornada', 'jornada', 'medalhas progresso pontos'], ['Minha turma', 'turma', 'codigo professor'], ['Enviar resultados ao professor', 'enviar', 'qr code whatsapp'], ['BNCC e descritores', 'bncc', 'habilidades saeb'], ['Professor', 'professor', 'turmas avaliacoes diagnostico']];
  let tb, voc, ordem = 0;
  const indexa = async () => {
    const [I, X] = await dados(); await LAB.script('conteudo/busca.js'); if (tb) return; const B = window.BUSCAI, L = [];
    const doc = (x, F) => { x.p = new Map(); F.forEach(([w, txt, sec]) => pal(txt).forEach(t => { const a = x.p.get(t); if (!a || a[0] < w) x.p.set(t, [w, sec]) })); x.f = F.filter(f => f[0] > 4).map(f => [f[0], ' ' + pal(f[1]).join(' '), f[2]]); L.push(x) };
    Object.entries(I).forEach(([d, D]) => {
      doc({ g: 0, t: D.n, l: `${caps(D).length} capítulos`, h: '#estudar?d=' + d, d }, [[12, D.n]]);
      D.u.forEach(u => u.c.forEach(c => {
        if (!c.s) return; const k = `${d}/${u.id}/${c.id}`, [S, T, K] = B[k] || [[], '', ''];
        doc({ g: 1, t: c.t, l: `${D.n} · ${u.t}`, h: '#ler?c=' + k, d, S }, [[12, c.t], ...S.map((s, i) => [/^(Erros|Resumo|Para não errar|Em resumo)/.test(s) ? 1 : 7, s, i]), [5, T.replace(/\|/g, ' ')], [4, u.t], [3, D.n], [2, K]]);
        (X[k] || []).forEach(e => { const s = LAB.sim(e[0]) || {}; doc({ g: 2, t: nome(e), l: `${D.n} · ${c.t}`, h: vai(k, e), d }, [[12, nome(e)], [6, s.enem || ''], [5, c.t], [3, (s.ctx || '').replace(/<[^>]+>/g, ' ')], [3, D.n], [1.5, T.replace(/\|/g, ' ')]]) })
      }))
    });
    TELAS.forEach(([t, h, x]) => doc({ g: 0, t, l: 'Abrir esta tela', h: '#' + h, ic: h }, [[12, t], [7, x]]));
    voc = new Map(); L.forEach(x => x.p.forEach((_, w) => voc.set(w, (voc.get(w) || 0) + 1))); tb = L;
  };
  // distância de edição, só até o limite m
  const longe = (a, b, m) => { if (Math.abs(a.length - b.length) > m) return 9; let v = [...Array(b.length + 1).keys()], w; for (let i = 1; i <= a.length; i++) { const n = [i]; let q = i; for (let j = 1; j <= b.length; j++) { n[j] = Math.min(v[j] + 1, n[j - 1] + 1, v[j - 1] + (a[i - 1] !== b[j - 1])); if (w && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) n[j] = Math.min(n[j], w[j - 2] + 1); if (n[j] < q) q = n[j] } if (q > m) return 9; w = v; v = n } return v[b.length] };
  const parecidas = t => { const o = new Map(), c = t.length; voc.forEach((_, w) => { if (w === t) o.set(w, 1); else if (w.startsWith(t)) o.set(w, c < 3 ? .3 : .5 + .4 * c / w.length); else if (c > 5) { let i = 0; while (i < c && w[i] === t[i]) i++; if (i >= 5 && i >= c * .7 && i >= w.length * .6) o.set(w, .45) } }); if (NUM[t] && voc.has(NUM[t])) o.set(NUM[t], .9); if (c > 4 && ![...o.values()].some(v => v > .6)) { const m = c > 8 ? 2 : 1; voc.forEach((_, w) => { const q = w.length > 3 && longe(t, w, m); if (q && q <= m && (o.get(w) || 0) < .6) o.set(w, q === 1 ? .6 : .4) }) } return o };
  const acha = q => {
    const P = [...new Set(pal(q))], T = (P.length ? P : norm(q).split(' ').map(rad)).map(parecidas), fr = ' ' + P.join(' '), N = tb.length;
    const peso = T.map(o => { let n = 0; o.forEach((v, w) => { if (v > .55) n += voc.get(w) }); return 1 + Math.log(N / Math.min(N, Math.max(1, n))) }), tot = peso.reduce((a, b) => a + b, 0);
    const R = []; tb.forEach(x => {
      let s = 0, cob = 0, sec, ms = 0; T.forEach((o, i) => { let m = 0, c; if (o.size < x.p.size) o.forEach((v, w) => { const a = x.p.get(w); if (a && a[0] * v > m) { m = a[0] * v; c = a[1] } }); else x.p.forEach((a, w) => { const v = o.get(w); if (v && a[0] * v > m) { m = a[0] * v; c = a[1] } }); if (m) { s += m * peso[i]; cob += peso[i]; if (c != null && m > ms) { ms = m; sec = c } } });
      if (!cob) return; if (T.length > 1 || fr.length > 4) { let b = 0; x.f.forEach(([w, t, c]) => { const v = w * (w === 12 ? .8 : 1.2); if (v > b && (t + ' ').includes(fr)) { b = v; if (c != null) sec = c; else if (w === 12) sec = null } }); s += b * tot } cob /= tot; if (cob < .5) return; if (x.g === 0 && (cob < 1 || s < 6 * tot)) return; R.push([s / tot * cob * cob, x, sec, cob > .99]) });
    const topo = R.reduce((m, r) => Math.max(m, r[0]), 0), qual = (x, c) => { let b = 0, k = c; x.S.forEach((t, i) => { const W = pal(t); let n = 0; T.forEach((o, j) => { n += Math.max(0, ...W.map(w => o.get(w) || 0)) * peso[j] }); if (n > b + 1e-9) { b = n; k = i } }); return k };
    return [0, 1, 2].map(g => { let L = R.filter(r => r[1].g === g).sort((a, b) => b[0] - a[0]); if (L.some(r => r[3])) L = L.filter(r => r[3]); return L.filter(r => r[0] > Math.max(L[0][0] * .22, topo * .12)).map(([n, x, c]) => ({ ...x, n, sec: c == null ? c : qual(x, c) })) });
  };
  const linha = x => `<a href="${x.h}${x.sec != null ? `&amp;s=${x.sec + 1}` : ''}">${x.ic ? `<span class="selo p">${ICN.svg(x.ic)}</span>` : SELO(x.d, 'p')}<b>${x.t}</b><small>${x.l}${x.sec != null ? `<br>Seção ${x.sec + 1}: ${x.S[x.sec]}` : ''}</small></a>`;
  const grupo = (L, t) => L.length ? `<section><h3>${t}</h3>${L.slice(0, 6).map(linha).join('')}${L.length > 6 ? `<div hidden>${L.slice(6, 30).map(linha).join('')}</div><button type="button" class="pmais">Mostrar mais ${Math.min(24, L.length - 6)}</button>` : ''}</section>` : '';
  const busca = async q => {
    await indexa(); const [D, C, E] = acha(q), g = [grupo(C, 'No livro'), grupo(E, 'Experimentos')]; if (location.hash.startsWith('#experimentos')) g.reverse();
    return grupo(D, 'Ir para') + g.join('') || `<p>Nada encontrado para “${XE(q)}”. Confira a escrita ou tente outra palavra.</p>`;
  };
  LAB.ACHA = async q => { await indexa(); return acha(q) };
  document.addEventListener('focusin', e => { if (e.target.id === 'pbq') indexa().catch(() => { }) });
  document.addEventListener('input', async e => { if (e.target.id !== 'pbq') return; const q = e.target.value.trim(), r = $('#pbr'), n = ++ordem; if (q.length < 2) { r.innerHTML = ''; return } if (!tb && !r.innerHTML) r.innerHTML = '<p>Buscando…</p>'; try { const h = await busca(q); if (n === ordem) r.innerHTML = h } catch (x) { if (n === ordem) r.innerHTML = '<p>A busca precisa de internet na primeira vez.</p>' } });
  document.addEventListener('click', e => { const b = e.target.closest('.pmais'); if (b) { const d = b.previousElementSibling; d.hidden = false; b.remove(); $('a', d).focus() } });
  document.addEventListener('submit', e => { if (e.target.matches('.pb')) { e.preventDefault(); const a = $('#pbr a'); if (a) a.focus(); else document.activeElement.blur() } });

  /* tela inicial */
  const inicio = async () => {
    LAB.kill3(); const h0 = location.hash; let u; try { u = JSON.parse(localStorage.getItem('lab-ult')) } catch (e) { }
    app.innerHTML = `<header class="hero"><div class="wrap"><div class="htop">${H.LOGO}<button class="inst${H.standalone ? '' : ' on'}" id="inst">⬇ Instalar app</button></div><h1 class="brand">O que vamos aprender <span>hoje?</span></h1><div class="let" id="ptag"></div><div class="ajuda" id="ajuda"></div>${BUSCA}</div></header>
<div class="wrap">${H.TRIB()}${u && u.c ? `<a class="pu d-${XE(u.c.split('/')[0])}" href="#ler?c=${XE(u.c)}">${SELO(XE(u.c.split('/')[0]))}<small>Continue de onde parou</small><b>${XE(u.t)}</b><span>${XE(u.l)}</span><i class="pp" id="pup"></i></a>` : ''}</div>
<main class="wrap">${H.XGRP()}</main>` + foot;
    try {
      const [I, X] = await dados(); if (location.hash !== h0) return;
      const nc = Object.values(I).reduce((a, D) => a + caps(D).length, 0), ne = Object.values(X).reduce((a, L) => a + L.length, 0);
      // letreiro: exercícios = questões dos experimentos (LAB.P.NQ) + questões dos capítulos + questões oficiais do Enem
      const t = window.TOTAIS, L = [[Object.keys(I).length, 'disciplinas'], [nc, 'capítulos'], [ne, 'experimentos'], [H.NQ + t.q + t.en, 'exercícios'], [t.en, 'questões do Enem']].map(([n, x]) => [mil(n), x]), fita = L.map(([n, x]) => `<span><b>${n}</b> ${x}</span>${ICN.svg('estrela')}`).join(''), pt = $('#ptag');
      pt.innerHTML = `<p class="soler">${L.map(x => x.join(' ')).join(', ')}.</p><div class="lt" aria-hidden="true"><div>${fita}</div><div>${fita}</div></div>`; pt.onclick = () => pt.classList.toggle('para');
      if (u && u.c) { const [d, n] = u.c.split('/'), U = I[d] && I[d].u.find(x => x.id === n); if (U) $('#pup').style.setProperty('--p', U.c.filter(c => lido(`${d}/${n}/${c.id}`)).length / U.c.length * 100 + '%') }
      $('.porta-e small').textContent = `${nc} capítulos com experimentos`; $('.porta-x small').textContent = `${ne} simulações, na ordem do livro`;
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
