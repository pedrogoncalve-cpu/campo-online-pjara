/* Lab do Campo: Treinar e acompanhar (Simulado, Trilha por série, Minha jornada e resultados para o professor), com o livro inteiro:
   questões dos capítulos, questões oficiais do Enem e questões dos experimentos. app.html chama window.TREINO(LAB).
   Dados: conteudo/treino.js (gerado por gerar.js). Progresso: lab-livro (capítulos), lab-enem (Enem), pjara-q (experimentos). */
window.TREINO = LAB => {
  const { app, XE, foot, SHEAD, XROUTES, FR, tex, PG, P: { T } } = LAB, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.'), pc = (a, b) => b ? Math.round(100 * a / b) : 0, pl = (n, a, b) => `${mil(n)} ${n === 1 ? a : b}`;
  const AREAS = [['cn', 'Ciências da Natureza', ['fisica', 'quimica', 'biologia']], ['mt', 'Matemática', ['matematica']], ['ch', 'Ciências Humanas', ['historia', 'geografia', 'filosofia', 'sociologia']], ['lg', 'Linguagens', ['portugues', 'ingles', 'espanhol', 'artes', 'educacao-fisica']]];
  const areaDe = d => AREAS.findIndex(a => a[2].includes(d));
  // série sugerida: última unidade da 1ª e da 2ª série em cada disciplina; em Português, a ordem do livro não é a das séries
  const SER = { fisica: [7, 11], matematica: [5, 9], quimica: [8, 15], biologia: [3, 7], historia: [5, 9], geografia: [5, 9], filosofia: [3, 6], sociologia: [3, 5], ingles: [1, 2], espanhol: [2, 3], artes: [2, 4], 'educacao-fisica': [1, 3] };
  const serie = (d, u, c) => d === 'portugues' ? [1, 1, 2, 2, 3, 3, 1, c < 4 ? 1 : c < 8 ? 2 : 3][u] : u < SER[d][0] ? 1 : u < SER[d][1] ? 2 : 3;
  const curto = k => { let h = 2166136261; for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return 'c_' + h.toString(36) };

  const nk = LAB.nk, ER = LAB.ER; let CAPS = null, POR = {};

  // se a carga falhar, a próxima tela tenta de novo
  let carga, feitos = 0, ouve = () => { }; const conta = p => p.then(() => ouve(++feitos / 4)), pronto = anda => { if (anda) { ouve = anda; anda(feitos / 4) } return carga = carga || Promise.all([LAB.indice(), LAB.script('conteudo/lista-experimentos.js'), LAB.script('conteudo/treino.js'), LAB.script('conteudo/totais.js')].map(conta)).then(() => {
    CAPS = []; window.CAPN = {};
    Object.entries(window.INDICE).forEach(([d, D]) => D.u.forEach((u, ui) => u.c.forEach((c, ci) => {
      if (!c.s) return; const k = `${d}/${u.id}/${c.id}`, [nq, en, pula, h] = window.TREINOD[k] || [0, '', [], ''];
      const C = { k, d, dn: D.n, u: u.id, ui, un: u.t, t: c.t, n: ci + 1, s: serie(d, ui, ci), nq, pula, en: en ? en.split(' ') : [], ex: (window.EXPI[k] || []).filter(e => !e[1] && LAB.sim(e[0])).map(e => e[0]), id: curto(k) };
      CAPS.push(C); POR[k] = C; window.CAPN[C.id] = { k, t: c.t, d: D.n, nq, h: h ? h.split(' ') : [] };
    })));
    return CAPS;
  }).catch(e => { carga = null; feitos = 0; throw e }) };
  pronto().catch(() => { });
  const comDados = async f => { const h = location.hash; try { await LAB.espera(pronto) } catch (e) { if (location.hash === h) app.innerHTML = LAB.aviso('Conteúdo indisponível', LAB.SEMNET); return } if (location.hash === h) f() };

  LAB.comDados = comDados; LAB.POR = POR; LAB.capitulo = (k, anda) => capitulo(k, anda);

  /* ---------- progresso ---------- */
  const P = k => PG[k] || { q: [], d: [] }, lido = c => !!(P(c.k).v || P(c.k).q.length || P(c.k).d.length);
  const tot = c => c.nq + c.en.length, certas = c => P(c.k).q.length + c.en.filter(e => ER[e]).length, soma = (L, f) => L.reduce((a, c) => a + f(c), 0);
  const unidades = () => { const o = new Map(); CAPS.forEach(c => { const k = c.d + '/' + c.u; if (!o.has(k)) o.set(k, { k, d: c.d, dn: c.dn, t: c.un, n: c.ui + 1, L: [] }); o.get(k).L.push(c) }); return [...o.values()] };
  // medalha da unidade: questões certas dos capítulos e do Enem; as dos experimentos da unidade também contam
  const prog = L => { const t = soma(L, tot), r = Math.min(t, soma(L, c => certas(c) + soma(c.ex, T.nOK))); return { t, r, f: t ? r / t : 0 } };
  const medal = f => f >= 1 ? 3 : f >= 2 / 3 ? 2 : f >= 1 / 3 ? 1 : 0, MNOME = ['Sem medalha', 'Bronze', 'Prata', 'Ouro'], MICO = ['', '🥉', '🥈', '🥇'];
  let fila = null, mu = null;
  // cada resposta que conta: medalha da unidade e envio à turma
  const unidadeDe = x => { const [t, a] = x.k.split('|'), c = POR[x.ctx || (t === 'c' ? a : '')] || (CAPS || []).find(c => t === 's' && c.ex.includes(a)); return c && CAPS.filter(y => y.d === c.d && y.u === c.u) };
  document.addEventListener('ciclo-antes', e => { const U = unidadeDe(e.detail); mu = U && medal(prog(U).f) });
  document.addEventListener('ciclo-depois', e => {
    const U = unidadeDe(e.detail); if (!U) return; const m = medal(prog(U).f); if (m > mu) T.toast(`<span>${MICO[m]}</span><div><b>Medalha de ${MNOME[m]}!</b><br>${U[0].un}</div>`);
    const c = POR[e.detail.ctx]; if (!c || !T.turma()) return; if (fila && fila.c !== c) manda(fila.c); if (fila) clearTimeout(fila.t); fila = { c, t: setTimeout(() => { manda(c); fila = null }, 8000) };
  });
  const manda = c => T.enviar({ tipo: 'capitulo', exp: c.id, titulo: c.t, disc: c.dn, acertos: certas(c), total: tot(c), tentativas: P(c.k).n || 0, min: 0, prevOk: 0, prevN: 0, explica: LAB.resumo('c', c.k, c.en, c.nq) });
  addEventListener('hashchange', () => { if (fila) { clearTimeout(fila.t); manda(fila.c); fila = null } });
  // capítulos no código do estudante (QR, WhatsApp e turma): [certas, total, tentativas, minutos, 0, 0, resumo por questão]
  LAB.RETR = () => { const o = {}; (CAPS || []).forEach(c => { const a = certas(c), n = P(c.k).n || 0; if (a || n) { o[c.id] = [a, tot(c), Math.max(a, n), 0, 0, 0]; const s = LAB.resumo('c', c.k, c.en, c.nq); if (s) o[c.id].push(s) } }); return o };

  /* ---------- simulado ---------- */
  let SI = T.XLS('lab-simu', null), tq = null; const guarda = () => T.XSV('lab-simu', SI), embaralha = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[L[i], L[j]] = [L[j], L[i]] } return L };
  const filtra = f => CAPS.filter(c => (f.d === 'todas' || c.d === f.d || (AREAS.find(a => a[0] === f.d) || [, , []])[2].includes(c.d)) && (f.u === 'todas' || c.u === f.u) && (f.s === '0' || String(c.s) === f.s));
  // banco: referências de questão; o texto só é carregado para as sorteadas
  const banco = (L, tipo) => { const E = new Map(), B = []; if (tipo !== 'livro') { L.forEach(c => c.en.forEach((e, i) => { if (!E.has(e)) E.set(e, { q: 'e', k: c.k, i, e }) })); L.forEach(c => c.ex.forEach(x => ((window.ENQM || {})[x] || []).forEach(r => { const q = ENQD[r], e = q && nk(q.y, q.n, c.d); if (e && !E.has(e)) E.set(e, { q: 'o', k: c.k, r, e }) }))) }
    if (tipo !== 'enem') L.forEach(c => { for (let i = 0; i < c.nq; i++)if (!c.pula.includes(i)) B.push({ q: 'c', k: c.k, i }); c.ex.forEach(x => T.QS(LAB.sim(x)).forEach((_, i) => B.push({ q: 's', k: c.k, x, i }))) }); return [[...E.values()], B] };
  const txt = {}; const capitulo = (k, anda) => txt[k] = txt[k] || LAB.baixa(`conteudo/${k}.html`, anda).then(h => { const J = t => { const m = h.match(new RegExp(`data-j="${t}">([\\s\\S]*?)</scr` + 'ipt>')); return m ? JSON.parse(m[1]) : null }; return { h, Q: J('questoes') || [], E: ((J('meta') || {}).enem || []).map(x => typeof x === 'string' ? ENQD[x] : x).filter(Boolean) } }).catch(e => { delete txt[k]; throw e });
  const enem = q => ({ en: `Enem ${q.y}, questão ${q.n}`, p: q.c.map(p => /^<table/.test(p) ? `<div class="tab">${p}</div>` : `<p>${p}</p>`).join('') + (q.f.length ? `<p class="xmut">${q.f.join(' ')}</p>` : '') + `<p><b>${q.i}</b></p>`, o: q.o, a: q.a, r: q.r });
  const resolve = async r => { const c = POR[r.k], b = { ...r, d: c.d, cap: c.t };
    if (r.q === 's') { const s = LAB.sim(r.x), q = T.QS(s)[r.i], o = T.XORD(r.x, r.i, q.o.length); return { ...b, f: 1, p: `<p>${q.p}</p>`, o: o.map(j => q.o[j]), a: o.indexOf(q.a), r: q.e, sim: s.t } }
    if (r.q === 'o') return { ...b, ...enem(ENQD[r.r]) }; const C = await capitulo(r.k); if (r.q === 'e') return { ...b, ...enem(C.E[r.i]) }; const q = C.Q[r.i]; return { ...b, p: `<p>${q.p}</p>`, o: q.o, a: q.a, r: q.r } };
  const mostra = (q, h) => q.f ? FR(h) : tex(h);
  const sorteia = (L, n) => { const g = AREAS.map((a, i) => embaralha(L.filter(r => areaDe(r.k.split('/')[0]) === i))).filter(x => x.length), o = []; while (o.length < n && g.some(x => x.length)) g.forEach(x => { if (x.length && o.length < n) o.push(x.pop()) }); return [o, embaralha(g.flat())] };
  const filtros = () => ({ tipo: $('#tt').value, d: $('#td').value, u: $('#tu').value, s: $('#ts').value });
  const atualiza = () => { const f = filtros(), D = window.INDICE[f.d], u = $('#tu'), v = u.value; if (u.dataset.d !== f.d) { u.dataset.d = f.d; u.innerHTML = '<option value="todas">Todas as unidades</option>' + (D ? D.u.map((x, i) => `<option value="${x.id}">${i + 1}. ${x.t}</option>`).join('') : ''); u.disabled = !D; if (D && D.u.some(x => x.id === v)) u.value = v; f.u = u.value } const [E, B] = banco(filtra(f), f.tipo), n = E.length + B.length; $('#tinfo').textContent = n ? `${pl(n, 'questão disponível', 'questões disponíveis')} com esses filtros.` : 'Nenhuma questão com esses filtros. Mude a unidade ou a série.'; $('#tgo').disabled = !n };
  const historico = () => T.XLS('pjara-simh', []), linhas = H => H.length ? `<table class="xt"><tr><th>Data</th><th>Filtro</th><th>Acertos</th></tr>${H.slice(-10).reverse().map(h => `<tr><td>${h.data}</td><td>${XE(h.f || '')}</td><td><b>${h.ok}/${h.n}</b> (${pc(h.ok, h.n)}%)</td></tr>`).join('')}</table>` : '';
  const menu = () => {
    const H = historico(), nE = window.TOTAIS ? window.TOTAIS.en : 0;
    app.innerHTML = SHEAD('Simulado Enem', `Questões oficiais do Enem e questões do livro. A correção aparece no final, como na prova.`, '📝') + `<main class="wrap"><div class="xbox"><div class="xg">
<label>Questões<select id="tt"><option value="enem">Oficiais do Enem</option><option value="livro">Do livro: capítulos e experimentos</option><option value="tudo">Misturadas: metade Enem, metade livro</option></select></label>
<label>Área ou disciplina<select id="td"><option value="todas">Todas</option>${AREAS.map(a => `<optgroup label="${a[1]}">${a[2].length > 1 ? `<option value="${a[0]}">Toda a área</option>` : ''}${a[2].map(d => `<option value="${d}">${window.INDICE[d].n}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label>Unidade<select id="tu"><option value="todas">Todas as unidades</option></select></label>
<label>Série<select id="ts"><option value="0">Todas as séries</option><option value="1">1ª série</option><option value="2">2ª série</option><option value="3">3ª série</option></select></label>
<label>Número de questões<select id="tn"><option>10</option><option selected>20</option><option>30</option><option>45</option></select></label></div>
<label class="xck"><input type="checkbox" id="tc" checked> Cronômetro no ritmo do Enem (3 minutos por questão)</label>
<p id="tinfo" class="xmut" role="status"></p><button class="btn" id="tgo">Começar simulado</button></div>${H.length ? `<div class="xbox"><h2>Seus simulados</h2>${linhas(H)}</div>` : ''}</main>` + foot; atualiza();
  };
  const comeca = async () => {
    const f = filtros(), n = +$('#tn').value, ct = $('#tc').checked, [E, B] = banco(filtra(f), f.tipo), b = $('#tgo'), h = location.hash; b.disabled = true; $('#tinfo').textContent = 'Montando a prova…'; let feitas = 0;
    const nome = id => { const e = $(id); return e.value === 'todas' || e.value === '0' ? '' : (e.selectedOptions[0].parentNode.label && e.selectedOptions[0].text === 'Toda a área' ? e.selectedOptions[0].parentNode.label : e.selectedOptions[0].text) }, titulo = [{ enem: 'Enem', livro: 'Livro', tudo: 'Misturado' }[f.tipo], nome('#td'), nome('#tu'), nome('#ts')].filter(Boolean).join(' · ');
    let R = [], sobra = []; if (f.tipo === 'tudo') { const a = sorteia(E, Math.ceil(n / 2)), c = sorteia(B, n - a[0].length); R = embaralha([...a[0], ...c[0]]); sobra = [...a[1], ...c[1]] } else[R, sobra] = sorteia(E.length ? E : B, n);
    // sem internet, a questão que não pôde ser carregada é trocada por outra já guardada no aparelho
    // questão que não chega em 10 segundos conta como não carregada: a prova nunca fica esperando por uma só
    const ate = Date.now() + 10000, tenta = r => new Promise(ok => { const t = setTimeout(ok, Math.max(0, ate - Date.now()), null); resolve(r).then(q => { clearTimeout(t); ok(q) }, () => { clearTimeout(t); ok(null) }) }).then(q => { feitas++; anda(feitas / R.length, `Montando a prova: ${feitas} de ${R.length}`); return q });
    let anda; const o = await LAB.espera(a => { anda = a; return Promise.all(R.map(tenta)) }, `Montando a prova: 0 de ${R.length}`); let falta = o.filter(x => !x).length;
    if (falta) for (const r of [...sobra.filter(r => 'so'.includes(r.q)), ...embaralha(banco(filtra(f), 'livro')[1].filter(r => r.q === 's'))]) { if (!o.includes(null)) break; o[o.indexOf(null)] = await resolve(r).catch(() => null) }
    if (location.hash !== h) return; const Q = o.filter(Boolean); if (!Q.length) { menu(); [['#tt', f.tipo], ['#td', f.d], ['#ts', f.s], ['#tn', n]].forEach(([a, v]) => { $(a).value = v }); atualiza(); $('#tu').value = f.u; atualiza(); $('#tinfo').textContent = 'Essas questões ainda não estão guardadas neste aparelho. Conecte-se à internet e tente de novo.'; return }
    SI = { Q, R: {}, i: 0, t0: Date.now(), lim: ct ? Q.length * 180 : 0, troca: falta, f: titulo }; guarda(); prova(); scrollTo(0, 0);
  };
  const relogio = () => { const el = $('#trel'); if (!el || !SI || SI.fim) return; const s = Math.floor((Date.now() - SI.t0) / 1000), r = SI.lim ? SI.lim - s : s; if (SI.lim && r <= 0) return termina(); el.textContent = Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); el.classList.toggle('xwarn', !!SI.lim && r < 300) };
  const fonteQ = q => `<p class="trf">${SELO(q.d, 'p')}<span>${q.en ? `<b>${q.en}</b>` : `<b>${window.INDICE[q.d].n}</b>`}<small>${q.sim ? 'Experimento: ' + q.sim : q.cap}</small></span></p>`;
  const prova = () => {
    const q = SI.Q[SI.i], n = SI.Q.length, m = SI.R[SI.i];
    app.innerHTML = SHEAD('Simulado Enem', SI.f, '📝') + `<main class="wrap trp"><div class="trb"><b>Questão ${SI.i + 1} de ${n}</b><span>${pl(Object.keys(SI.R).length, 'respondida', 'respondidas')}</span><span id="trel" class="xtimer" aria-label="Tempo"></span></div>${SI.troca && !SI.i ? '<p class="xmut">Sem internet ou com internet lenta, parte das questões foi trocada por outras já guardadas no aparelho.</p>' : ''}
<div class="xbox trq">${fonteQ(q)}<div class="tre">${mostra(q, q.p)}</div><button type="button" class="lnk" data-tv>🔊 Ouvir a questão</button>${q.o.map((o, j) => `<button type="button" class="op${m === j ? ' xsel' : ''}" data-ta="${j}" aria-pressed="${m === j}"><b>${'ABCDE'[j]})</b><span>${mostra(q, o)}</span></button>`).join('')}</div>
<div class="xnav"><button class="btn sec" data-tp="-1"${SI.i ? '' : ' disabled'}>Anterior</button>${SI.i < n - 1 ? '<button class="btn" data-tp="1">Próxima</button>' : '<button class="btn" data-tf>Finalizar</button>'}</div>
<div class="xgrid">${SI.Q.map((_, i) => `<button class="xn${i === SI.i ? ' cur' : ''}${SI.R[i] != null ? ' ok' : ''}" data-tj="${i}" aria-label="Questão ${i + 1}">${i + 1}</button>`).join('')}</div><p class="xmut" style="text-align:center"><button class="lnk" data-tf>Finalizar agora</button> · <button class="lnk" data-td>Desistir</button></p></main>` + foot;
    relogio(); clearInterval(tq); tq = setInterval(() => { if (location.hash !== '#simulado') return clearInterval(tq); relogio() }, 1000);
  };
  const termina = () => {
    clearInterval(tq); SI.fim = Date.now(); SI.ok = SI.Q.filter((q, i) => SI.R[i] === q.a).length;
    // a resposta do simulado também vale para o capítulo; como a correção já aparece, o que foi errado vai para a revisão
    SI.Q.forEach((q, i) => { if (SI.R[i] != null) LAB.registra(q.q === 'c' ? `c|${q.k}|${q.i}` : q.q === 's' ? `s|${q.x}|${q.i}` : `e|${q.e}`, SI.R[i] === q.a, 3, -1, q.k, 1) });
    const H = historico(); H.push({ data: new Date().toLocaleDateString('pt-BR'), f: SI.f, n: SI.Q.length, ok: SI.ok }); T.XSV('pjara-simh', H.slice(-50)); guarda(); T.marcaDia(); T.enviar({ tipo: 'simulado', exp: 'simulado', titulo: `Simulado (${SI.f})`, disc: SI.f, acertos: SI.ok, total: SI.Q.length, tentativas: 1, min: Math.round((SI.fim - SI.t0) / 60000) }); resultado(); scrollTo(0, 0);
  };
  const resultado = () => {
    const n = SI.Q.length, p = pc(SI.ok, n), D = {}, V = new Map(); SI.Q.forEach((q, i) => { const ok = SI.R[i] === q.a, x = D[q.d] = D[q.d] || [0, 0]; x[1]++; if (ok) x[0]++; else V.set(q.k, (V.get(q.k) || 0) + 1) }); const rev = [...V].sort((a, b) => b[1] - a[1]).slice(0, 6);
    app.innerHTML = SHEAD('Resultado do simulado', SI.f, '📝') + `<main class="wrap"><div class="xbox xres"><div class="xbig">${SI.ok}<small>/${n}</small></div><p><b>${p}% de acertos</b> em ${pl(Math.max(1, Math.round((SI.fim - SI.t0) / 60000)), 'minuto', 'minutos')}.</p>
${Object.entries(D).map(([d, [a, b]]) => `<div class="trd d-${d}">${SELO(d, 'p')}<span><b>${window.INDICE[d].n}</b><i style="--q:${a / b}"></i></span><b>${a}/${b}</b></div>`).join('')}<div class="xnav"><button class="btn" data-tn>Novo simulado</button><a class="btn sec" href="#jornada">Minha jornada</a></div></div>
${rev.length ? `<h2 class="jh">O que revisar</h2><div class="trl">${rev.map(([k, x]) => `<a class="trc" href="#ler?c=${k}">${SELO(POR[k].d, 'p')}<span><b>${POR[k].t}</b><small>${POR[k].dn} · ${pl(x, 'questão para rever', 'questões para rever')}</small></span></a>`).join('')}</div>` : ''}
<h2 class="jh">Correção</h2>${SI.Q.map((q, i) => { const m = SI.R[i], ok = m === q.a; return `<details class="xbox trq trr ${ok ? 'sim' : 'nao'}"><summary><b>${i + 1}. ${ok ? 'Acertou' : m == null ? 'Não respondida' : 'Errou'}</b><small>${q.en || q.cap}</small></summary>${fonteQ(q)}<div class="tre">${mostra(q, q.p)}</div>${q.o.map((o, j) => `<div class="op${j === q.a ? ' certo' : j === m ? ' errado' : ''}"><b>${'ABCDE'[j]})</b><span>${mostra(q, o)}${j === q.a ? ' <em>(resposta certa)</em>' : j === m ? ' <em>(sua resposta)</em>' : ''}</span></div>`).join('')}<div class="tre"><p><b>Resolução:</b> ${q.en ? LAB.KIN(q.r) : mostra(q, q.r)}</p></div><p><a class="lnk" href="#ler?c=${q.k}">Estudar o capítulo “${q.cap}”</a></p></details>` }).join('')}</main>` + foot;
  };
  XROUTES['simulado'] = () => { LAB.kill3(); LAB.fonte(); clearInterval(tq); comDados(() => SI && !SI.fim ? prova() : SI && !SI.visto ? resultado() : menu()) };
  document.addEventListener('change', e => { if (e.target.closest('#tt,#td,#tu,#ts')) atualiza() });
  document.addEventListener('click', e => {
    if (location.hash !== '#simulado') return; const t = s => e.target.closest(s); let b;
    if (t('#tgo')) return comeca(); if (t('[data-tn]')) { SI = null; guarda(); menu(); scrollTo(0, 0); return } if (!SI || SI.fim) return;
    if (b = t('[data-ta]')) { SI.R[SI.i] = +b.dataset.ta; guarda(); const y = scrollY; prova(); scrollTo(0, y); return }
    if (b = t('[data-tp]')) { SI.i = Math.max(0, Math.min(SI.Q.length - 1, SI.i + +b.dataset.tp)); guarda(); prova(); scrollTo(0, 0); return } if (b = t('[data-tj]')) { SI.i = +b.dataset.tj; guarda(); prova(); scrollTo(0, 0); return }
    if (t('[data-tf]')) { const f = SI.Q.length - Object.keys(SI.R).length; if (f && !confirm(`${f === 1 ? 'Falta 1 questão' : `Faltam ${f} questões`}. Finalizar mesmo assim?`)) return; return termina() }
    if (t('[data-td]')) { if (confirm('Desistir deste simulado?')) { SI = null; guarda(); menu(); scrollTo(0, 0) } return }
    if (t('[data-tv]')) T.falar([...$$('.trq .tre, .trq .op')].map(x => x.innerText).join('. '));
  });

  /* ---------- para revisar: o que foi errado duas vezes volta em outro dia, com outra questão do mesmo assunto ---------- */
  let RV = null; const sorte = L => L[Math.floor(Math.random() * L.length)];
  const troca = async k => { // outra questão do mesmo capítulo ou experimento; sem outra, a mesma com as alternativas em nova ordem
    const [t, a, i] = k.split('|'), x = LAB.cicloDe(k), ctx = String(x[4] || ''), s = t === 's' ? a : ctx.startsWith('s:') ? ctx.slice(2) : '';
    if (s) { const c = CAPS.find(c => c.ex.includes(s)) || { k: '', d: '', t: '' }, sm = LAB.sim(s), Q = T.QS(sm).map((_, j) => j).filter(j => t !== 's' || j !== +i), j = Q.length ? sorte(Q) : +i, q = T.QS(sm)[j]; return { f: 1, d: NDISC[sm.d], sim: sm.t, cap: c.t, p: `<p>${q.p}</p>`, o: q.o, a: q.a, r: q.e, h: s } }
    const cp = t === 'c' ? a : ctx, c = POR[cp], { Q } = await capitulo(cp), n = t === 'c' ? Q[i].n : 'Aprofundamento', V = Q.map((_, j) => j).filter(j => !(t === 'c' && j === +i) && !c.pula.includes(j)), N = V.filter(j => Q[j].n === n), q = Q[N.length ? sorte(N) : V.length ? sorte(V) : +i]; return { d: c.d, cap: c.t, p: `<p>${q.p}</p>`, o: q.o, a: q.a, r: q.r, h: 'ler?c=' + cp };
  };
  const revisa = async () => {
    const F = LAB.revisa(), h = location.hash, cab = SHEAD('Para revisar', 'O que você errou volta em outro dia, com outra questão do mesmo assunto.', ICN.svg('sequencia')), N = LAB.contas();
    if (!F.length) return app.innerHTML = cab + `<main class="wrap"><div class="xbox"><h2>Nada para revisar hoje</h2><p>${N[3] ? `${pl(N[3], 'questão volta', 'questões voltam')} a partir de amanhã.` : 'Quando você errar uma questão nas duas chances, o assunto aparece aqui no dia seguinte.'}</p><p><a class="btn" href="#estudar">Estudar</a></p></div></main>` + foot;
    const k = F[0]; let q; try { q = await troca(k) } catch (e) { if (location.hash === h) app.innerHTML = cab + `<main class="wrap"><div class="xbox"><p>Esta questão ainda não está guardada neste aparelho. Conecte-se à internet e tente de novo.</p></div></main>` + foot; return }
    if (location.hash !== h) return; RV = { k, q, o: embaralha(q.o.map((_, j) => j)), m: null, fim: false, n: F.length, cab }; rev();
  };
  const rev = () => {
    const { q, o, m, fim, n, cab } = RV, ok = m === q.a; app.innerHTML = cab + `<main class="wrap trp"><div class="trb"><b>${pl(n, 'questão para hoje', 'questões para hoje')}</b></div><div class="xbox trq">${fonteQ(q)}<div class="tre">${mostra(q, q.p)}</div>${o.map((j, i) => fim ? `<div class="op${j === q.a ? ' certo' : j === m ? ' errado' : ''}"><b>${'ABCDE'[i]})</b><span>${mostra(q, q.o[j])}</span></div>` : `<button type="button" class="op${m === j ? ' xsel' : ''}" data-ra="${j}" aria-pressed="${m === j}"><b>${'ABCDE'[i]})</b><span>${mostra(q, q.o[j])}</span></button>`).join('')}
${fim ? `<p role="status"><b class="${ok ? 'iok' : 'ino'}">${ok ? 'Certo. Assunto aprendido.' : 'Ainda não.'}</b> ${ok ? 'Agora ele conta como aprendido depois do erro.' : 'Leia a resolução e volte ao conteúdo. O assunto aparece de novo amanhã.'}</p><div class="tre"><p><b>Resolução:</b> ${mostra(q, q.r)}</p></div><div class="xnav"><a class="btn sec" href="#${q.h}">Abrir o conteúdo</a>${LAB.revisa().length ? '<button class="btn" data-rp>Próxima</button>' : '<a class="btn" href="#jornada">Concluir</a>'}</div>` : `<div class="xnav"><a class="btn sec" href="#${q.h}">Reler o conteúdo</a><button class="btn" data-rr${m == null ? ' disabled' : ''}>Responder</button></div>`}</div></main>` + foot;
  };
  XROUTES['revisar'] = () => { LAB.kill3(); LAB.fonte(); comDados(revisa) };
  document.addEventListener('click', e => { if (location.hash !== '#revisar' || !RV) return; const t = s => e.target.closest(s), b = t('[data-ra]'), y = scrollY; if (b) { RV.m = +b.dataset.ra; rev(); scrollTo(0, y) } else if (t('[data-rr]') && RV.m != null && !RV.fim) { RV.fim = true; LAB.revisada(RV.k, RV.m === RV.q.a); rev(); scrollTo(0, y) } else if (t('[data-rp]')) { RV = null; revisa(); scrollTo(0, 0) } });

  /* ---------- trilha por série ---------- */
  const estado = c => { const t = tot(c), r = certas(c); return lido(c) && t && r / t >= .6 ? 'cheio' : lido(c) ? 'meio' : '' };
  const linhaC = (c, prox) => { const s = estado(c); return `<a class="trc ${s}" href="#ler?c=${c.k}"><i class="tri" aria-hidden="true"></i><span><b>${c.n}. ${c.t}</b><small>${s === 'cheio' ? 'Concluído' : s ? 'Começado' : prox ? 'Próximo' : 'Ainda não lido'} · ${certas(c)} de ${tot(c)} questões certas</small></span></a>` };
  const velha = XROUTES['trilha'];
  XROUTES['trilha'] = () => {
    const q = new URLSearchParams(location.hash.split('?')[1] || ''); if (q.get('g') || q.get('c')) return velha(); LAB.kill3();
    comDados(() => {
      const se = +(q.get('s') || T.XLS('pjara-serie', 1)) || 1; T.XSV('pjara-serie', se); const L = CAPS.filter(c => c.s === se), U = unidades().map(u => ({ ...u, L: u.L.filter(c => c.s === se) })).filter(u => u.L.length), nl = L.filter(lido).length;
      app.innerHTML = SHEAD('Trilha de estudos', 'Os capítulos do livro na ordem sugerida para a sua série. A sua escola pode usar outra divisão.', '🧭') + `<main class="wrap"><div class="tgt">${[1, 2, 3].map(k => `<a class="xa2${k === se ? ' on' : ''}" href="#trilha?s=${k}"${k === se ? ' aria-current="page"' : ''}>${k}ª série</a>`).join('')}</div>
<div class="trg"><b>${nl} de ${L.length} capítulos lidos</b><i style="--q:${nl / L.length}"></i></div>
${Object.keys(window.INDICE).map(d => { const V = U.filter(u => u.d === d); if (!V.length) return ''; const A = V.flatMap(u => u.L), pr = A.find(c => !lido(c)), a = A.filter(lido).length; return `<details class="trs d-${d}"><summary>${SELO(d)}<span><b>${window.INDICE[d].n}</b><small>${a ? `${a} de ${A.length} capítulos lidos` : pl(A.length, 'capítulo', 'capítulos')}</small><i style="--q:${a / A.length}"></i></span></summary>${V.map(u => `<h3>Unidade ${u.n}. ${u.t}</h3><div class="trl">${u.L.map(c => linhaC(c, c === pr)).join('')}</div>`).join('')}</details>` }).join('')}
<h2 class="jh">Por tema do campo</h2><p class="xmut">Experimentos de várias disciplinas ligados ao mesmo tema, bons para projetos.</p><div class="tgt">${Object.keys(T.TGN).map(k => `<a class="xa2 sm" href="#trilha?g=${k}">${T.TGN[k][0]} ${T.TGN[k][1].split(' ')[0].replace(',', '')}</a>`).join('')}</div></main>` + foot;
    });
  };

  /* ---------- minha jornada ---------- */
  XROUTES['jornada'] = () => {
    LAB.kill3(); comDados(() => {
      const sq = T.sequencia(), S = LAB.SIMS, H = historico(), U = unidades().map(u => ({ ...u, p: prog(u.L) })), med = [0, 0, 0, 0]; U.forEach(u => med[medal(u.p.f)]++);
      const qL = soma(CAPS, c => P(c.k).q.length), qE = Object.keys(ER).length, qX = soma(S, s => T.nOK(s.id)), tt = window.TOTAIS || { q: soma(CAPS, c => c.nq), en: 0 }, todas = tt.q + tt.en + LAB.P.NQ, st = T.STAT(), vis = S.filter(s => T.nOK(s.id) || (st[s.id] && st[s.id].sec > 0)).length; let ul = null; try { ul = POR[JSON.parse(localStorage.getItem('lab-ult')).c] } catch (e) { }
      let px = ul; if (ul && estado(ul) === 'cheio') px = CAPS.slice(CAPS.indexOf(ul) + 1).find(c => c.d === ul.d && !lido(c)) || null; px = px || CAPS.find(c => !lido(c));
      app.innerHTML = SHEAD('Minha jornada', 'Seu progresso no livro, nas questões e nos experimentos. Fica guardado neste aparelho.', '🏆') + `<main class="wrap"><div class="xbox jr"><div class="fogo"><span class="fg">${ICN.svg('fogo')}</span><b>${sq.n}</b><small>dia${sq.n === 1 ? '' : 's'} seguido${sq.n === 1 ? '' : 's'}</small></div><div><p>${sq.hoje ? 'Você já estudou hoje. Volte amanhã para manter a sequência!' : sq.n ? 'Estude hoje para não perder a sequência!' : 'Responda uma questão hoje para começar sua sequência.'}</p><div class="wk">${T.semana()}</div><p class="xmut">${pl(sq.tot, 'dia', 'dias')} de estudo no total.</p></div></div>
${px ? `<a class="trc trn" href="#ler?c=${px.k}">${SELO(px.d)}<span><small>${px === ul ? 'Continue estudando' : 'Próximo capítulo'}</small><b>${px.t}</b><small>${px.dn} · ${px.un}</small></span></a>` : ''}
<div class="jn">${[[mil(CAPS.filter(lido).length), `de ${CAPS.length} capítulos lidos`], [mil(qL + qE + qX), `de ${mil(todas)} questões certas`], [mil(qE), `de ${mil(tt.en)} questões do Enem certas`], [mil(vis), `de ${S.length} experimentos com questões explorados`], [mil(H.length), H.length === 1 ? 'simulado feito' : 'simulados feitos']].map(x => `<div class="jc"><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
${(N => N.some(Boolean) ? `<h2 class="jh">Como você está aprendendo</h2><div class="jn">${[[N[1], 'de primeira'], [N[2], 'aprendidas depois do erro'], [N[0] + N[3], 'para revisar']].map(x => `<div class="jc"><b>${mil(x[0])}</b><small>${x[1]}</small></div>`).join('')}</div>${LAB.revisa().length ? `<p><a class="btn" href="#revisar">Revisar agora (${LAB.revisa().length})</a></p>` : ''}` : '')(LAB.contas())}
<h2 class="jh">Por disciplina</h2><p class="xmut">Cada unidade vale uma medalha. Bronze: 1/3 das questões certas. Prata: 2/3. Ouro: todas. Você tem ${med[3]} de ouro, ${med[2]} de prata e ${med[1]} de bronze.</p>
${Object.keys(window.INDICE).map(d => { const V = U.filter(u => u.d === d), A = V.flatMap(u => u.L), a = A.filter(lido).length, r = V.reduce((x, u) => x + u.p.r, 0), t = V.reduce((x, u) => x + u.p.t, 0); return `<details class="trs d-${d}"><summary>${SELO(d)}<span><b>${window.INDICE[d].n}</b><small>${a} de ${A.length} capítulos · ${mil(r)} de ${mil(t)} questões</small><i style="--q:${t ? r / t : 0}"></i></span></summary><div class="trl">${V.map(u => { const m = medal(u.p.f), c = u.L.find(x => !lido(x)) || u.L.find(x => estado(x) !== 'cheio') || u.L[0]; return `<a class="trc" href="#ler?c=${c.k}"><em class="trm">${MICO[m] || '<i class="tri"></i>'}</em><span><b>${u.n}. ${u.t}</b><small>${MNOME[m]} · ${u.p.r} de ${u.p.t} questões</small></span></a>` }).join('')}</div></details>` }).join('')}
<h2 class="jh">Simulados</h2>${H.length ? `<div class="xbox">${linhas(H)}</div>` : '<p class="xmut">Nenhum simulado ainda.</p>'}<p><a class="btn" href="#simulado">Fazer um simulado</a> <a class="btn sec" href="#trilha">Ver a trilha por série</a></p></main>` + foot;
    });
  };
};
