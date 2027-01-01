/* Lab do Campo: Modo aula. Transforma o capítulo aberto em uma apresentação de slides, sem arquivo à parte.
   Regras: uma ideia por slide, frases curtas na tela, o texto completo nas notas do professor.
   No capítulo, data-slide="texto" troca o que um parágrafo mostra; data-slide="" deixa o parágrafo só nas notas. */
window.AULA = X => {
  const { raiz, LAB, tex, Q, EN, meta, C, D, U, n, ui, rot, RM, prox } = X, { XE } = LAB, H = document.documentElement;
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const pal = s => (s.trim().match(/[^\s]+/g) || []).length, txt = e => (e.textContent || '').replace(/\s+/g, ' ').trim();
  const cria = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e };
  const visivel = e => { const k = e.cloneNode(true); $$('.katex-mathml', k).forEach(x => x.remove()); return txt(k) };

  /* ---------- do texto para a frase do slide ---------- */
  const ABREV = /(?:\b(?:a\.C|d\.C|séc|sécs|Dr|Dra|Sr|Sra|St|Sto|Sta|p|pp|ex|cap|fig|art|n|nº|vol|ed|c|ca|vs|etc|[A-Z])\.)$/;
  // separa o parágrafo em frases, guardando negritos e fórmulas inteiros
  const frases = p => {
    const L = [[]], poe = x => L[L.length - 1].push(x), ultimo = () => L[L.length - 1].map(x => x.textContent).join('');
    p.childNodes.forEach(nd => {
      if (nd.nodeType !== 3) { if (nd.nodeType === 1) { poe(nd.cloneNode(true)); if (/[.!?…]["”)]?\s*$/.test(nd.textContent) && nd.tagName !== 'SPAN') nd._fim = 1, L._q = 1 } return }
      const t = nd.data.replace(/\s+/g, ' '); let a = 0; const re = /[.!?…]["”)]*\s+(?=["“(¿\[]?[A-ZÁÉÍÓÚÂÊÔÀÃÕÇ0-9])/g;
      if (L._q && /^\s+["“(]?[A-ZÁÉÍÓÚÂÊÔÀÃÕÇ0-9]/.test(t) && ultimo().trim() && !ABREV.test(ultimo().trim())) L.push([]); L._q = 0;
      for (let m; (m = re.exec(t));) { const ate = t.slice(a, m.index + 1); if (m[0][0] === '.' && ABREV.test(ultimo() + ate)) continue; poe(document.createTextNode(t.slice(a, m.index + m[0].length).trimEnd())); L.push([]); a = m.index + m[0].length }
      if (t.slice(a)) poe(document.createTextNode(t.slice(a)));
    });
    return L.map(ns => { const s = cria('span'); s.append(...ns); s._t = visivel(s); s._n = pal(s._t); return s }).filter(s => s._n);
  };
  const SOLTA = /^(Isso|Isto|Esse|Essa|Esses|Essas|Este|Esta|Estes|Estas|Ele|Ela|Eles|Elas|Aquele|Aquela|Nele|Nela|Nesse|Nessa|Nisso|Desse|Dessa|Disso|Daí|Aí|Ali|Lá|Os dois|As duas|Ambos|Ambas|Mas|Também|Só que|O mesmo|A mesma|Os outros|As outras|O outro|A outra|E |Nem |Já |Aqui|Foi |Era |Eram |São |É |Tem |Têm |Seu |Sua |Seus |Suas |Por quê|A primeira|A segunda|A terceira|O primeiro|O segundo|O terceiro|No primeiro|No segundo|Na primeira|Na segunda|Nos dois|Nas duas|Vale |Basta |Repare|Note|Observe|Imagine|Pense|Depois |Depois,|Entre outros|Juntos|Juntas|Outro |Outra |Outros |Outras )/;
  const APONTA = /\b(abaixo|acima|a seguir|seguinte|figura|no mapa|gráfico ao|experimento|simulação|neste capítulo|no capítulo|próximo capítulo|como vimos|veremos|veja|compare|confira|mexa|arraste|tabela)\b/i;
  const LIGA = /^(Por isso|Assim|Porém|Ou seja|Logo|Portanto|Então|Afinal|Na verdade|Em resumo|Além disso|No entanto|Ainda assim|Com isso|Desse modo|Dessa forma|É por isso que|Também)[,:]?\s+/;
  const maiuscula = s => { const w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT); let nd; while ((nd = w.nextNode())) if (nd.data.trim()) { if (!nd.parentElement.closest('.katex')) nd.data = nd.data.trimStart().replace(/^["“(]?[a-zà-ú]/, c => c.toUpperCase()); break } return s };
  const limpa = s => { const a = s.firstChild; if (a && a.nodeType === 3) { const m = a.data.trimStart().match(LIGA); if (m) { a.data = a.data.trimStart().slice(m[0].length); maiuscula(s) } } s.querySelectorAll('a').forEach(x => x.replaceWith(...x.childNodes)); return s };
  const PRESA = /\b(dess[ae]s?|ness[ae]s?|diss?o|nisso|isso|dele|dela|deles|delas|nele|nela|neles|nelas|ele|ela|eles|elas|aí|daí|o mesmo|os demais|as demais)\b/i, SEMDONO = /^(Em|No|Na|Nos|Nas|Com|Por|Aos|Ao|Depois|Antes)\b[^,]{1,40}, [a-zà-ú]+(ou|eu|iu|aram|eram|iram|ava|ia)\b|^(Propôs|Recebeu|Criou|Fez|Perdeu|Ganhou|Vieram|Veio|Ficou|Passou|Chegou|Nascia|Nasceu|Havia|Cada)\b/;
  const AVISA = /^(O modelo|A simulação|O experimento|A cena|O quadro|A animação|O simulador|O desenho|Na vida real|Na prática)\b/;
  // frase que depende da anterior: pronome sem dono ou verbo sem sujeito
  const pende = t => SOLTA.test(t) || PRESA.test(t.split(/[,;:]/)[0]) || SEMDONO.test(t) || /^(Daí|Conquist|Serve|Servia|É |São |Era |Eram |Foi |Foram |Tem |Têm |Tinha|[A-Z][a-zà-ú]{2,}(ou|eu|iu|aram|eram|iram|avam?|iam?) )/.test(t) && !/^(Seu|Meu|Museu|Europeu|Filosofia|Energia|Biologia|Magia|História|Geografia|Sociologia|Água|Teoria|Maria|Ou|Eu|Deu|Economia|Família|Havia|Houve)\b/.test(t) && !/^[A-Z][a-zà-ú]+(ia|ou) (é|são|era|foi)\b/.test(t);
  const nota = (s, i) => { const t = s._t; let v = 0; const def = !!s.querySelector('b,strong'); if (PRESA.test(t)) v -= def ? 1 : 3; if (!def && s._n < 6) v -= 4; if (/^(Um|Uma) (é|são|era) /.test(t)) v -= 4; if (SEMDONO.test(t)) v -= 3; if (AVISA.test(t)) v -= 4; if (/^(Os|As|O|A) [^.]{0,60}, que [^,.]+\.$/.test(t)) v -= 4; if (s.querySelector('b,strong')) v += 5; if (i === 0) v += 2; if (s._n >= 6 && s._n <= 22) v += 2; if (s._n > 30) v -= 3; if (s._n > 42) v -= 4; if (s._n < 4) v -= 4; if (/\d/.test(t) || s.querySelector('.katex')) v += 1; if (SOLTA.test(t)) v -= def ? 2 : 5; if (APONTA.test(t)) v -= 5; if (/[:;]$/.test(t)) v -= 5; if (/\?$/.test(t)) v -= 3; return v };
  // escolhe o que vai para a tela: a definição (termo em negrito) ou a frase que sustenta a ideia
  const resume = (p, max, forca) => {
    if (p.dataset && p.dataset.slide !== undefined) return p.dataset.slide ? [cria('span', '', tex(p.dataset.slide))] : [];
    const F = frases(p), N = F.reduce((a, s) => a + s._n, 0); if (!F.length) return [];
    const P = F.map(nota), ord = F.map((_, i) => i).sort((a, b) => P[b] - P[a] || a - b), fica = [], q = max || (N > 60 ? 2 : 1);
    for (const i of ord) { if (fica.length >= q || P[i] < (fica.length ? 4 : forca ? -99 : 1)) break; fica.push(i) }
    [...fica].forEach(i => { if (i && pende(F[i]._t) && !fica.includes(i - 1) && F[i - 1]._n + F[i]._n < 52 && !APONTA.test(F[i - 1]._t)) fica.push(i - 1) });
    return fica.sort((a, b) => a - b).map(i => limpa(F[i]));
  };
  const inteira = p => { const s = cria('span'); s.append(...[...p.childNodes].map(x => x.cloneNode(true))); return s };
  const curta = (p, lim = 34) => pal(visivel(p)) <= lim ? [inteira(p)] : resume(p, 0, 1);

  /* ---------- montagem dos slides ---------- */
  const SL = []; let sec = 0, secT = '', tit = '', notas = [], exN = 0, figN = 0;
  const slide = (o) => { const s = { sec, secT, tit, notas, itens: [], ...o }; notas = []; SL.push(s); return s };
  const par = html => notas.push(html);
  const item = (e, peso, tipo = 'b') => ({ e, peso, tipo });
  let fila = []; // frases à espera de slide
  const peso = L => L.reduce((a, x) => a + x.peso, 0);
  const solta = () => {
    // frase sozinha e sem conceito novo não ganha slide: junta ao anterior ou fica nas notas
    if (fila.length === 1 && fila[0].tipo === 'b' && !$('b,strong', fila[0].e)) { const a = SL[SL.length - 1]; if (a && a.sec === sec && a.tit === tit && a.k === 'txt' && a.itens.length < 3) { a.itens.push(fila.pop()); a.notas.push(...notas); notas = []; return } if (a && a.sec === sec) { fila = []; a.notas.push(...notas); notas = []; return } }
    while (fila.length) { let L = []; while (fila.length && L.length < 4 && (!L.length || peso(L) + fila[0].peso <= 62)) L.push(fila.shift()); if (fila.length === 1 && L.length > 2) fila.unshift(L.pop()); const resto = notas; notas = []; const s = slide({ k: 'txt', itens: L }); if (fila.length) notas = []; s.notas = resto } };
  const proporcao = f => { const s = $('svg', f), v = s && s.viewBox && s.viewBox.baseVal; if (v && v.width) return v.width / v.height; const i = $('img', f); return i && +i.getAttribute('width') ? +i.getAttribute('width') / +i.getAttribute('height') : 1.6 };
  const comFigura = (no, leg, ar, tipo) => {
    let L = []; if (ar < 2.15) { while (fila.length && L.length < 3 && peso(L) + fila[fila.length - 1].peso <= 52) L.unshift(fila.pop()) }
    const meus = notas; if (fila.length) { notas = []; solta() } notas = meus; slide({ k: 'fig', no, leg, itens: L, largo: ar >= 2.15, tipo }) };
  const legenda = c => { if (!c) return null; par('<b>Figura.</b> ' + c.innerHTML); const q = c.cloneNode(true), cr = $('small', q); if (cr) cr.remove(); const F = frases(q), s = cria('p', 'dleg'); let m = 0; for (const f of F) { if (m && m + f._n > 26) break; m += f._n; s.append(f, ' ') } if (cr) { const d = cria('small'); d.textContent = cr.textContent; s.append(d) } return s }; // o crédito da foto aparece sempre
  const tabela = el => { solta(); const t = el.tagName === 'TABLE' ? el : $('table', el), cab = $$('tr', t).filter(r => $('th', r) && !$('td', r)), L = $$('tr', t).filter(r => !cab.includes(r)), cp = $('caption', t), por = L.length > 9 ? Math.ceil(L.length / Math.ceil(L.length / 7)) : L.length;
    for (let i = 0; i < L.length; i += por) { const N = cria('table'); cab.forEach(r => N.append(r.cloneNode(true))); L.slice(i, i + por).forEach(r => N.append(r.cloneNode(true))); const d = cria('div', 'dtab'); d.append(N); if (cp) d.append(cria('p', 'dleg', cp.innerHTML)); slide({ k: 'tab', itens: [item(d, 1, 'x')] }) } };
  const verso = c => { if ($$('br', c).length + $$('.v', c).length > 11) c.classList.add('poema'); return c };
  const citacao = el => { const c = verso(el.cloneNode(true)); solta(); slide({ k: 'cit', itens: [item(c, 1, 'x')] }) };
  const linhasF = k => Math.max(1, ...$$('.mtable>[class*=col-align]>.vlist-t>.vlist-r:first-child>.vlist', k).map(v => v.children.length));
  const pesa = s => pal(visivel(s)) + $$('.katex-display', s).reduce((a, k) => a + 12 * linhasF(k), 0);
  const exemplo = el => {
    solta(); const h = $('h3,h4', el), t0 = tit; tit = h ? h.innerHTML : 'Exemplo'; let enun = null, passos = [], figs = [], cit = null;
    const passo = (e, num) => { par(e.innerHTML); if (pal(visivel(e)) < 22 && /experimento|simula/i.test(txt(e))) return; const F = curta(e, 46); const s = cria('span'); F.forEach(f => s.append(f, ' ')); passos.push(item(s, pesa(s), num ? 'n' : 'p')) };
    [...el.children].forEach(c => { if (c === h) return;
      if (c.matches('blockquote')) { cit = verso(c.cloneNode(true)); return }
      if (c.matches('figure') || $('svg', c) && !c.matches('p,ol,ul')) { figs.push(c); return }
      if (c.matches('table,.tab')) { passos.push(item(c.cloneNode(true), 30, 'x')); return }
      if (c.matches('.katex-display')) { passos.push(item(c.cloneNode(true), pesa(cria('i', '', c.outerHTML)), 'f')); return }
      if (c.matches('ol,ul')) return [...c.children].forEach(l => passo(l, c.tagName === 'OL'));
      if (!enun && !passos.length) { par(c.innerHTML); enun = item(inteira(c), pal(visivel(c)), 'en'); return }
      passo(c) });
    if (!el.children.length || (!enun && !passos.length && !cit)) { par(el.innerHTML); passos = resume(el, 3).map(f => item(f, f._n)) }
    if (cit) slide({ k: 'cit', itens: [item(cit, 1, 'x')] });
    figs.forEach(f => slide({ k: 'fig', no: f, leg: legenda($('figcaption', f)), itens: enun ? [enun] : [], largo: !enun || proporcao(f) >= 2.15 }));
    if (figs.length && enun && passos.length) enun = { ...enun, e: enun.e.cloneNode(true) };
    const tudo = notas; notas = []; let L = [], soma = enun ? enun.peso : 0, pri = 1, num = 0; const geral = soma + peso(passos), meta_ = geral <= (passos.some(p => /katex-display/.test(p.e.innerHTML)) ? 92 : 128) && passos.length < 8 ? 999 : Math.max(62, geral / Math.ceil(geral / 92) + 8);
    const fecha = () => { const s = slide({ k: 'ex', itens: (pri && enun ? [enun] : []).concat(L), cont: !pri, ini: num + 1 }); s.notas = tudo; num += L.filter(x => x.tipo === 'n').length; pri = 0; L = []; soma = 0 };
    passos.forEach(p => { if (L.length && (soma + p.peso > meta_ || L.length > 6)) fecha(); L.push(p); soma += p.peso }); if (L.length || pri) fecha(); notas = []; tit = t0;
  };
  const lista = (el, k, nome, por) => { solta(); const t0 = tit, h = $('h3,h4', el); tit = h ? h.innerHTML : nome; const li = $$('li', el); let L = [], ini = 1;
    const fecha = () => { if (L.length) slide({ k, itens: L, cont: ini > 1 }); L = []; ini++ };
    li.forEach(l => { const s = cria('span'), b = l.firstElementChild, cab = b && b.matches('b,strong') && !txt(l).indexOf(txt(b)); curta(l, cab ? 40 : 34).forEach(f => s.append(f, ' ')); if (cab && !$('b,strong', s)) s.prepend(b.cloneNode(true), ' '); const p = pal(visivel(s)); if (L.length && (L.length >= por || peso(L) + p > (k === 'err' ? 84 : 96))) fecha(); par(l.innerHTML); L.push(item(s, p)) }); fecha(); tit = t0 };
  const anota = h => { const s = SL[SL.length - 1]; (fila.length || !s ? notas : s.notas).push(h) };
  const bloco = el => {
    if (el.matches('script,style')) return;
    if (el.matches('h2')) { solta(); tit = el.innerHTML.replace(/^\d+\.\s*/, ''); return }
    if (el.matches('h3,h4')) { solta(); tit = el.innerHTML; return }
    if (el.matches('[data-exp]')) {
      const fig = 'fig' in el.dataset; if (fig) return comFigura(el, null, 1.9, 'cena');
      solta(); const t0 = tit; tit = txt($('h3', el) || el); slide({ k: 'exp', no: el, num: txt($('header span', el) || el), desafio: el.dataset.desafio }); tit = t0; return }
    if (el.matches('figure')) return comFigura(el, legenda($('figcaption', el)), proporcao(el));
    if (el.matches('table,.tab')) return tabela(el);
    if (el.matches('blockquote')) return citacao(el);
    if (el.matches('.ex')) return exemplo(el);
    if (el.matches('.sintese')) return lista(el, 'sin', 'Resumo', 4);
    if (el.matches('.erros')) return lista(el, 'err', 'Erros comuns', 3);
    if (el.matches('.katex-display')) { fila.push(item(el.cloneNode(true), 16, 'f')); return }
    if (el.matches('.onde')) { par(el.innerHTML); fila.push(item(inteira(el), pal(visivel(el)) * .5, 'o')); return }
    if (el.matches('.at')) { const u = SL[SL.length - 1], t = txt(el); if (u && u.k === 'exp' && !fila.length && !/^(Atenção|Cuidado)/.test(t)) { u.notas.push(el.innerHTML); return }
      solta(); const t0 = tit; tit = 'Atenção'; par(el.innerHTML); const c = el.cloneNode(true), b = c.firstElementChild; if (b && /^(Atenção|Cuidado|Importante)\W*$/i.test(txt(b))) b.remove(); slide({ k: 'at', itens: curta(c, 46).map(f => item(maiuscula(f), pal(visivel(f)))) }); tit = t0; return }
    if (el.matches('ul,ol')) { [...el.children].forEach(l => { par(l.innerHTML); const s = cria('span'); curta(l, 30).forEach(f => s.append(f, ' ')); const u = s.lastElementChild && s.lastElementChild.lastChild; if (u && u.nodeType === 3) u.data = u.data.replace(/;\s*$/, '.'); fila.push(item(s, pal(visivel(s)))) }); return }
    if (el.matches('pre')) { fila.push(item(el.cloneNode(true), 20, 'x')); return }
    if (el.matches('p')) {
      const dis = $$('.katex-display', el); par(el.innerHTML);
      if (dis.length) { const c = el.cloneNode(true); $$('.katex-display', c).forEach(x => x.remove()); resume(c).forEach(f => fila.push(item(f, f._n || pal(txt(f))))); dis.forEach(d => fila.push(item(d.cloneNode(true), 16, 'f'))); return }
      resume(el).forEach(f => fila.push(item(f, pal(visivel(f))))); return }
    if (el.children.length) return [...el.children].forEach(bloco);
    if (txt(el)) { par(el.innerHTML); resume(el).forEach(f => fila.push(item(f, pal(visivel(f))))) }
  };

  // abertura
  const cap = $('header.capa', raiz), abre = $$('.cg>div:first-child>p', cap), perg = [], sit = [];
  slide({ k: 'capa', no: $('[data-capa]', raiz), tit: C.t });
  abre.forEach(p => { par(p.innerHTML); frases(p).forEach(f => /\?["”)]*$/.test(f._t) ? perg.push(f) : perg.length || sit.push(f)) });
  { let m = 0; const S = []; for (const f of sit) { if (S.length && (m + f._n > 44 || S.length > 2)) break; S.push(item(f, f._n, 'p')); m += f._n } slide({ k: 'per', tit: 'Para começar', itens: S.concat(perg.slice(0, 3).map(f => item(f, f._n, 'q'))) }) }
  const secs = $$('main>section', raiz).filter(s => !/^(sq|se|sr)$/.test(s.id)); const rotS = slide({ k: 'rot', tit: 'Roteiro da aula' });
  secs.forEach((s, i) => { sec = i + 1; secT = rot[i] || ''; tit = ''; notas = []; const a = SL.length; [...s.children].forEach(bloco); solta(); if (SL.length === a) { const p = $('p,li', s); if (p) { fila = resume(p, 1, 1).map(f => item(f, 40)); const S0 = SL.length; while (fila.length) slide({ k: 'txt', itens: [fila.shift()] }) } } if (SL.length > a) SL[a].id = s.id; if (notas.length && SL.length > a) SL[SL.length - 1].notas.push(...notas); notas = [] });
  rotS.itens = secs.map((s, i) => { const k = Math.max(0, SL.findIndex(x => x.id === s.id)), b = cria('button', 'drot', `<b>${i + 1}</b><span>${(h => h ? h.innerHTML.replace(/^\d+\.\s*/, '') : rot[i])($('h2', s))}</span>`); b.type = 'button'; b.onclick = () => ir(k, 1); return item(b, 1, 'r') });
  // questões para a turma: uma de cada nível e até duas do Enem que caibam na tela
  sec = 0; secT = 'Questões'; const breve = h => { const c = cria('div', '', h); if (pal(visivel(c)) <= 40) return h; let m = 0, o = cria('div'); for (const f of frases(c)) { if (m && m + f._n > 40) break; m += f._n; if (!/^Resposta/.test(f._t)) o.append(f, ' ') } return o.innerHTML }; const tam = q => pal(q.p) + q.o.join(' ').length / 6;
  ['Fixação', 'Aprofundamento', 'Desafio'].forEach(nv => { const L = Q.filter(q => q.n === nv && !/<(svg|img|table)/.test(q.p)).sort((a, b) => tam(a) - tam(b)), q = L[Math.floor(L.length / 2)]; if (q) { par(tex(q.r)); slide({ k: 'qst', q: { p: tex(q.p), o: q.o.map(tex), a: q.a, r: breve(tex(q.r)) }, t: tam(q), tit: nv }) } });
  EN.filter(q => !q.f.length && !q.c.concat(q.o).some(p => /<(img|table|svg)/.test(p))).map(q => ({ q, t: pal(q.c.join(' ')) + pal(q.i) + pal(q.o.join(' ')) })).filter(x => x.t < 135).sort((a, b) => a.t - b.t).slice(0, 2).forEach(({ q }) => { par(LAB.KIN(q.r)); slide({ k: 'qst', q: { p: q.c.map(p => `<p>${tex(p)}</p>`).join('') + `<p><b>${tex(q.i)}</b></p>`, o: q.o.map(tex), a: q.a, r: breve(LAB.KIN(q.r)) }, t: 99, tit: `Enem ${q.y}, questão ${q.n}` }) });
  secT = ''; slide({ k: 'fim', tit: 'Para continuar' });

  /* ---------- tela ---------- */
  const K = { tudo: 0, ...(() => { try { return JSON.parse(localStorage.getItem('lab-aula') || '{}') } catch (e) { return {} } })() }, salva = () => { try { localStorage.setItem('lab-aula', JSON.stringify(K)) } catch (e) { } };
  const d = cria('div', 'dk'); d.id = 'deck'; d.tabIndex = -1; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Apresentação de slides');
  const BT = [['ant', '‹', 'Anterior'], ['prox', '›', 'Avançar'], ['pos', '', 'Lista de slides'], ['gab', 'Gabarito', 'Mostrar o gabarito'], ['cane', 'Caneta', 'Riscar sobre o slide'], ['apaga', 'Apagar', 'Apagar os riscos'], ['notas', 'Notas', 'Notas do professor'], ['cheia', 'Tela cheia', 'Tela cheia'], ['mais', 'Mais', 'Mais opções'], ['sai', 'Sair', 'Voltar ao capítulo']];
  d.innerHTML = `<div class="ds" aria-live="polite"></div><canvas class="dcv" hidden></canvas><div class="dlz" hidden></div><aside class="dno" hidden></aside><div class="dpn" hidden></div><div class="dpt" hidden></div><div class="dpg"><i></i></div><div class="dbar" role="toolbar" aria-label="Controles da apresentação">${BT.map(([a, b, c]) => `<button type="button" data-b="${a}" aria-label="${c}" title="${c}">${b}</button>`).join('')}</div>`;
  const pal0 = $('.ds', d), bar = $('.dbar', d), cv = $('.dcv', d), B = {}; $$('[data-b]', d).forEach(b => B[b.dataset.b] = b);
  let at = -1, r = 0, no = null, marco = null, aberto = 0, gab = 0, riscos = {}, jan = null, t0 = 0, trava = null, rel = 0;
  const guarda = () => { const fx = no && $('.lg .lfx', no); if (fx) $('.lres', no).append(fx); if (no && marco) { marco.replaceWith(no); no = marco = null } };
  const traz = (e, onde) => { marco = document.createComment('aula'); e.replaceWith(marco); no = e; onde.append(e) };
  const REV = s => s.k === 'rot' || s.k === 'cit' || s.k === 'tab' ? 0 : s.itens.length;
  const passosDe = s => s.k === 'qst' ? 1 : Math.max(0, REV(s) - (s.k === 'fig' ? 0 : 1)); // o primeiro item já aparece
  const vert = () => innerHeight > innerWidth * 1.05;
  // fórmula mais larga que o slide: diminui só ela
  const estreita = c => $$('.katex-display', c).forEach(f => { f.style.fontSize = ''; const L = f.clientWidth, m = Math.max(0, ...$$('.base', f).map(b => b.getBoundingClientRect().width)); if (m > L - 2 && L) f.style.fontSize = (parseFloat(getComputedStyle(f).fontSize) * (L - 6) / m).toFixed(1) + 'px' });
  const cabe = () => { const c = $('.dco', pal0); if (!c) return 1; const s = SL[at], q = /^(txt|at|per|ex|sin|err)$/.test(s.k) ? peso(s.itens) : 99, k0 = s.itens.some(x => /[fx]/.test(x.tipo)) ? 1.05 : q < 32 ? 1.3 : q < 46 ? 1.18 : q < 66 ? 1.08 : 1; let k = k0; const passa = () => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1 || $$('.dit', c).some(x => x.scrollWidth > x.clientWidth + 1); pal0.style.setProperty('--k', k); while (k > .56 && passa()) { k -= .04; pal0.style.setProperty('--k', k) } estreita(c); const ruim = passa(); c.classList.toggle('rola', ruim); return ruim ? 0 : k };
  const medida = () => { const v = vert(); d.classList.toggle('vert', v); d.style.setProperty('--u', (v ? innerWidth / 640 : Math.min(innerWidth / 1280, innerHeight / 690)) + 'px') };
  const mostra = (i, rev) => {
    guarda(); const s = SL[i]; at = i; gab = 0; const P = passosDe(s); r = rev === undefined ? (K.tudo && s.k !== 'qst' ? P : 0) : Math.min(P, rev);
    pal0.className = 'ds k-' + s.k + (s.largo ? ' largo' : '') + (s.k === 'qst' && (s.t > 50 || /katex-display|<br/.test(s.q.p)) ? ' duas' : s.k === 'qst' && s.q.o.every(o => pal(visivel(cria('i', '', o))) < 5) ? ' curtas' : '') + (RM ? '' : ' entra'); pal0.innerHTML = ''; void pal0.offsetWidth;
    const cab = cria('div', 'dca'), co = cria('div', 'dco');
    if (s.k !== 'capa') cab.innerHTML = `<div class="dsu">${s.k === 'exp' ? s.num : s.sec ? `${s.sec}. ${s.secT}` : s.secT || D.n}</div><h2>${s.tit}${s.cont ? ' <small>(continuação)</small>' : ''}</h2>`;
    const bota = (x, k, onde) => { const e = cria('div', 'dit t-' + x.tipo); if (x.tipo === 'n') e.dataset.n = k; e.append(x.e); onde.append(e); return e };
    if (s.k === 'capa') { co.innerHTML = `<div class="dcp"><div class="dsu">${D.n}, Unidade ${ui}: ${U.t}</div><h1>${C.t}</h1><p>Capítulo ${n}</p></div><div class="dce"></div>`; if (s.no) traz(s.no, $('.dce', co)) }
    else if (s.k === 'qst') { co.innerHTML = `<div class="dqp">${s.q.p}</div><div class="dqo">${s.q.o.map((o, j) => `<button type="button" data-alt="${j}"><b>${'ABCDE'[j]}</b><span>${o}</span></button>`).join('')}</div><div class="dqr" hidden><b>Resposta: ${'ABCDE'[s.q.a]}.</b> ${s.q.r}</div>` }
    else if (s.k === 'fim') { const H1 = (meta.bncc || []).join(', '); co.innerHTML = `<ul class="dfi"><li><b>Em casa:</b> refaça a leitura do capítulo e resolva as ${Q.length} questões no livro, com resolução comentada.</li>${EN.length ? `<li><b>No Enem:</b> ${EN.length > 1 ? `há ${EN.length} questões oficiais` : 'há uma questão oficial'} no fim do capítulo.</li>` : ''}${prox ? `<li><b>Próxima aula:</b> ${prox}.</li>` : ''}</ul><p class="dleg">Lab do Campo, ${D.n}, Unidade ${ui}, Capítulo ${n}.${H1 ? ` BNCC: ${H1}.` : ''} As fontes estão nas referências do capítulo.</p>` }
    else if (s.k === 'exp') { const e = cria('div', 'dex'); co.append(e); traz(s.no, e); $('.lg>div', s.no).append($('.lfx', s.no)); if (LAB.exp(s.no.dataset.exp).c.length > 4) pal0.classList.add('muitos') }
    else if (s.k === 'fig') { const a = cria('div', 'dtx'), f = cria('div', 'dfg'); s.itens.forEach((x, j) => bota(x, j, a)); if (s.itens.length) co.append(a); co.append(f); traz(s.no, f); if (s.leg) f.append(s.leg) }
    else { let q = s.ini || 1; s.itens.forEach(x => bota(x, x.tipo === 'n' ? q++ : 0, co)) }
    if (s.itens.length === 1 && s.k === 'txt' && s.itens[0].peso < 26) pal0.classList.add('so');
    pal0.append(cab, co, cria('div', 'dnu', `<span>${s.k === 'capa' ? 'Lab do Campo' : C.t}</span><span>${i + 1}</span>`));
    s.fit = cabe(); pinta(); B.gab.hidden = s.k !== 'qst'; limpaCv(); atualiza(); const e = document.activeElement; if (!e || e === document.body || !d.contains(e) || !e.isConnected) d.focus({ preventScroll: true });
  };
  const pinta = () => { const s = SL[at]; $$('.dit', pal0).forEach((e, j) => e.classList.toggle('esp', s.k === 'qst' || REV(s) ? j > r : false)); if (s.k === 'qst') mostraGab(r > 0) };
  const mostraGab = on => { const s = SL[at]; if (s.k !== 'qst') return; gab = on ? 1 : 0; r = gab; const R = $('.dqr', pal0); R.hidden = !on; $$('[data-alt]', pal0).forEach((b, j) => b.classList.toggle('c', on && j === s.q.a)); s.fit = cabe(); B.gab.setAttribute('aria-pressed', !!on) };
  const ir = (i, limpo) => { fecha(); mostra(Math.max(0, Math.min(SL.length - 1, i)), limpo ? undefined : 0) };
  const avanca = () => { if (aberto) return fecha(); if (escuro()) return preta(0); const s = SL[at]; if (r < passosDe(s)) { r++; pinta(); atualiza() } else if (at < SL.length - 1) mostra(at + 1) };
  const volta = () => { if (aberto) return fecha(); if (escuro()) return preta(0); if (r > 0 && SL[at].k === 'qst') { r = 0; pinta() } else if (at > 0) mostra(at - 1, 99) };
  const escuro = () => !$('.dpt', d).hidden, preta = on => { $('.dpt', d).hidden = !on };
  const relogio = () => { const m = Math.floor((Date.now() - t0) / 60000), s = Math.floor((Date.now() - t0) / 1000) % 60; return `${m}:${String(s).padStart(2, '0')}` };
  const textoNotas = s => s.notas.length ? s.notas.map(x => `<p>${x}</p>`).join('') : `<p>${s.k === 'exp' ? 'Peça uma previsão antes de mexer nos controles. Depois, proponha o desafio.' : 'Sem notas neste slide.'}</p>`;
  const atualiza = () => {
    const s = SL[at]; B.pos.textContent = `${at + 1} de ${SL.length}`; B.ant.disabled = !at; B.prox.disabled = at === SL.length - 1 && r >= passosDe(s); $('.dpg i', d).style.width = (at + 1) / SL.length * 100 + '%';
    $('.dno', d).innerHTML = `<h3>Notas</h3>${textoNotas(s)}`; B.cane.setAttribute('aria-pressed', d.classList.contains('risca')); B.apaga.hidden = !d.classList.contains('risca');
    if (jan && !jan.closed) { const w = jan.document, p = SL[at + 1]; w.getElementById('a').innerHTML = `${at + 1} de ${SL.length}: ${s.tit || C.t}`; w.getElementById('p').innerHTML = p ? 'A seguir: ' + (p.tit || '') : 'Último slide'; w.getElementById('n').innerHTML = textoNotas(s); w.getElementById('n').scrollTop = 0 }
  };
  const professor = () => {
    if (jan && !jan.closed) return jan.focus(); try { jan = window.open('', 'lab-professor', 'width=760,height=640') } catch (e) { jan = null }
    if (!jan) { $('.dno', d).hidden = false; return }
    const w = jan.document, css = $$('link[rel=stylesheet]').filter(l => /katex|tex/i.test(l.href)).map(l => `<link rel="stylesheet" href="${l.href}">`).join('');
    w.open(); w.write(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Tela do professor</title>${css}<style>body{margin:0;font:20px/1.55 'Source Sans 3','Segoe UI',sans-serif;background:#1a1412;color:#f3ebe4;height:100vh;display:flex;flex-direction:column}header{display:flex;justify-content:space-between;gap:20px;padding:16px 22px;background:#000}#t{font-size:34px;font-weight:700;color:#f2b61c}#a{font-weight:700;font-size:22px}#n{flex:1;overflow:auto;padding:8px 22px}footer{display:flex;gap:12px;padding:14px 22px;background:#000}button{font:inherit;font-weight:700;min-height:52px;padding:0 22px;border:0;border-radius:8px;background:#f2b61c;color:#1a1412;flex:1}.katex-mathml{display:none}</style><header><div><div id="a"></div><div id="p"></div></div><div id="t">0:00</div></header><div id="n"></div><footer><button id="v">Voltar</button><button id="s">Avançar</button></footer></html>`); w.close();
    w.getElementById('v').onclick = volta; w.getElementById('s').onclick = avanca; w.addEventListener('keydown', tecla); atualiza() };
  const painel = (nome, h) => { const p = $('.dpn', d); if (aberto === nome) return fecha(); aberto = nome; p.innerHTML = '<button type="button" class="dfe" data-b="fecha">Fechar</button>' + h; p.hidden = false; const f = $('.at,.dli button', p); f && f.focus() };
  const fecha = () => { aberto = 0; $('.dpn', d).hidden = true };
  const lista_ = () => { let ult = null; painel('lista', `<h3>Slides</h3><div class="dli">${SL.map((s, i) => { const g = s.sec ? `${s.sec}. ${s.secT}` : s.secT || 'Abertura', cabg = g !== ult ? `<h4>${g}</h4>` : ''; ult = g; return `${cabg}<button type="button" data-ir="${i}"${i === at ? ' class="at" aria-current="true"' : ''}><b>${i + 1}</b><span>${s.tit}${s.cont ? ' (continuação)' : ''}</span></button>` }).join('')}</div>`) };
  const ajuda = () => painel('mais', `<h3>Mais opções</h3><div class="dli">${[['cane', 'Caneta', 'riscar sobre o slide', 1], ['notas', 'Notas', 'o texto completo do capítulo para este slide', 1], ['cheia', 'Tela cheia', 'usar a tela toda', 1], ['prof', 'Tela do professor', 'abre outra janela com as notas, o próximo slide e o relógio'], ['laser', d.classList.contains('aponta') ? 'Desligar o ponteiro' : 'Ponteiro luminoso', 'um ponto vermelho segue o cursor'], ['tudo', K.tudo ? 'Revelar por partes' : 'Mostrar tudo de uma vez', K.tudo ? 'cada toque mostra um item' : 'o slide abre completo'], ['preta', 'Escurecer a tela', 'para a turma olhar para você']].map(([a, b, c, v]) => `<button type="button" data-b="${a}"${v ? ' class="sv"' : ''}><span><b>${b}</b><br>${c}</span></button>`).join('')}</div><h3 style="margin-top:22px">Teclado e passador de slides</h3><table>${[['→ ou espaço', 'avançar'], ['←', 'voltar'], ['Número e Enter', 'ir ao slide'], ['I', 'lista de slides'], ['G', 'gabarito'], ['C', 'caneta'], ['L', 'ponteiro'], ['N', 'notas'], ['B', 'escurecer'], ['F', 'tela cheia'], ['Esc', 'sair']].map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table><p>No celular, deslize para os lados ou toque no slide para avançar.</p>`);

  /* caneta e ponteiro */
  const limpaCv = () => { const q = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * q; cv.height = innerHeight * q; const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#d01225'; g.lineWidth = Math.max(3, innerWidth / 320); (riscos[at] || []).forEach(L => { g.beginPath(); L.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * innerWidth, y * innerHeight)); g.stroke() }); cv.hidden = !(riscos[at] || []).length && !d.classList.contains('risca') };
  let linha = null; cv.addEventListener('pointerdown', e => { linha = [[e.clientX / innerWidth, e.clientY / innerHeight]]; (riscos[at] = riscos[at] || []).push(linha); cv.setPointerCapture(e.pointerId) });
  cv.addEventListener('pointermove', e => { if (!linha) return; const a = linha[linha.length - 1], b = [e.clientX / innerWidth, e.clientY / innerHeight]; linha.push(b); const g = cv.getContext('2d'); g.beginPath(); g.moveTo(a[0] * innerWidth, a[1] * innerHeight); g.lineTo(b[0] * innerWidth, b[1] * innerHeight); g.stroke() });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, () => linha = null));
  const modo = m => { const on = !d.classList.contains(m); d.classList.remove('risca', 'aponta'); if (on) d.classList.add(m); $('.dlz', d).hidden = !(on && m === 'aponta'); limpaCv(); atualiza() };

  const cheia = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (H.requestFullscreen) H.requestFullscreen().catch(() => { }) };
  const acao = { fecha, ant: volta, prox: avanca, pos: lista_, gab: () => mostraGab(!gab), cane: () => { fecha(); modo('risca') }, apaga: () => { riscos[at] = []; limpaCv() }, laser: () => { fecha(); modo('aponta') }, notas: () => { fecha(); const e = $('.dno', d); e.hidden = !e.hidden; B.notas.setAttribute('aria-pressed', !e.hidden) }, prof: () => { fecha(); professor() }, tudo: () => { fecha(); K.tudo = K.tudo ? 0 : 1; salva(); if (K.tudo && SL[at].k !== 'qst') { r = passosDe(SL[at]); pinta() } atualiza() }, preta: () => { fecha(); preta(1) }, cheia: () => { fecha(); cheia() }, mais: ajuda, sai: () => sair() };
  let num = '';
  function tecla(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return; const k = e.key, campo = e.target.matches && e.target.matches('input,select,textarea'); if (campo && !/^(PageDown|PageUp|Escape)$/.test(k)) return;
    const bt = e.target.matches && e.target.matches('button,a'), vai = f => { e.preventDefault(); f() };
    if (/^\d$/.test(k)) { num += k; return } if (k === 'Enter' && num) { const i = +num - 1; num = ''; return vai(() => ir(i, 1)) } num = '';
    if (k === 'ArrowRight' || k === 'PageDown' || k === 'ArrowDown' && !aberto) return vai(avanca); if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' && !aberto) return vai(volta); if ((k === ' ' || k === 'Enter') && !bt) return vai(avanca);
    if (k === 'Home') return vai(() => ir(0, 1)); if (k === 'End') return vai(() => ir(SL.length - 1, 1));
    if (k === 'Escape') return vai(() => aberto ? fecha() : escuro() ? preta(0) : d.classList.contains('risca') ? modo('risca') : sair());
    const a = { i: 'pos', g: 'gab', c: 'cane', l: 'laser', n: 'notas', b: 'preta', '.': 'preta', f: 'cheia', '?': 'mais' }[k.toLowerCase()]; if (a) { if (a === 'gab' && SL[at].k !== 'qst') return; if (a === 'preta' && escuro()) return preta(0); vai(acao[a]) }
  }
  d.addEventListener('click', e => {
    const b = e.target.closest('[data-b]'); if (b) return acao[b.dataset.b](); const j = e.target.closest('[data-ir]'); if (j) return ir(+j.dataset.ir, 1);
    const a = e.target.closest('[data-alt]'); if (a) { const ok = +a.dataset.alt === SL[at].q.a; $$('[data-alt]', d).forEach(x => x.classList.remove('e')); if (ok) mostraGab(1); else a.classList.add('e'); return atualiza() }
    if (escuro()) return preta(0); if (aberto) { if (!e.target.closest('.dpn')) fecha(); return }
    if (e.target.closest('button,a,input,select,label,.lab-l,.dno,.dbar') || d.classList.contains('risca') || String(getSelection())) return; avanca() });
  let tx = null; d.addEventListener('touchstart', e => { tx = e.touches.length === 1 && !e.target.closest('input,select,.dcv,.dbar,.dpn,.dno,.dtab') ? [e.touches[0].clientX, e.touches[0].clientY] : null }, { passive: true });
  d.addEventListener('touchend', e => { if (!tx) return; const x = e.changedTouches[0].clientX - tx[0], y = e.changedTouches[0].clientY - tx[1]; tx = null; if (Math.abs(x) > 50 && Math.abs(x) > 1.6 * Math.abs(y)) x < 0 ? avanca() : volta() }, { passive: true });
  // depois de mexer num controle, as setas voltam a passar os slides
  d.addEventListener('pointerup', e => { const c = e.target; if (c.matches('input[type=range]')) setTimeout(() => c.blur(), 0) });
  const acorda = () => { d.classList.remove('quieto'); clearTimeout(rel); rel = setTimeout(() => { if (!aberto && !bar.contains(document.activeElement)) d.classList.add('quieto') }, 3200) };
  d.addEventListener('pointermove', e => { acorda(); if (d.classList.contains('aponta')) $('.dlz', d).style.transform = `translate(${e.clientX}px,${e.clientY}px)` }); d.addEventListener('pointerdown', acorda);
  const tam_ = () => { medida(); SL[at].fit = cabe(); limpaCv() }, tique = setInterval(() => { if (!raiz.isConnected) return fim(); if (jan && !jan.closed) jan.document.getElementById('t').textContent = relogio() }, 1000);
  const naoDorme = () => { if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').then(x => trava = x).catch(() => { }) };
  const fim = () => { clearInterval(tique); clearTimeout(rel); removeEventListener('keydown', tecla); removeEventListener('resize', tam_); document.removeEventListener('visibilitychange', naoDorme); removeEventListener('hashchange', fim); H.classList.remove('emaula'); if (trava) trava.release().catch(() => { }); if (jan && !jan.closed) jan.close(); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); window.AULA.viva = null };
  const sair = () => { const s = SL[at]; guarda(); d.remove(); fim(); X.saiu(at, s.sec ? 's' + s.sec : s.k === 'qst' ? 'sq' : ''); if (history.state && history.state.aula) history.back() };
  raiz.append(d); H.classList.add('emaula'); addEventListener('keydown', tecla); addEventListener('resize', tam_); document.addEventListener('visibilitychange', naoDorme); addEventListener('hashchange', fim);
  t0 = Date.now(); medida(); naoDorme(); acorda(); mostra(Math.min(SL.length - 1, X.de || 0));
  if (X.cheia && H.requestFullscreen && !document.fullscreenElement) H.requestFullscreen().catch(() => { });
  return window.AULA.viva = { SL, ir: i => ir(i, 1), avanca, volta, sair, passosDe, estado: () => ({ at, r }) };
};
