/* Testes do Lab do Campo.  Uso: python3 -m http.server 8765 &  node testes/testar.js [livro|slides|cenas|paginas|offline]
   livro: capítulos publicados; slides: modo aula de cada capítulo; cenas: contas e desenhos dos experimentos; paginas: links antigos a 360 px; offline: sem internet.
   Para dividir as páginas: PARTE=1/3, PARTE=2/3, PARTE=3/3. */
const { chromium } = require('playwright'), U = 'http://localhost:8765/app.html', so = process.argv.slice(2), faz = x => !so.length || so.includes(x);
let falhas = 0; const falha = (...a) => { falhas++; console.log('FALHA', ...a) };
(async () => {
  const b = await chromium.launch();
  const nova = async (w, h = 740) => { const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.erros = []; p.on('pageerror', e => p.erros.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) p.erros.push(m.text()) }); await p.route(/fonts\.g/, r => r.abort()); return p };
  const ver = async (p, onde) => { const r = await p.evaluate(() => { const h = document.getElementById('app'), t = h.innerHTML, L = document.documentElement.clientWidth, m = t.match(/NaN(?!O(₂|₃|<sub>)|₃|<sub>3)|undefined|Infinity/); const est = [...h.querySelectorAll('*')].find(e => { const q = e.getBoundingClientRect(); if (q.right <= L + 1 || !q.width || e.closest('svg,.katex,.hero,.masc,.ticker,.rot,.tab,.wd,.ptw,.lveq,.fx,.enrol')) return false; for (let x = e.parentElement; x && x !== h; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o !== 'visible') return false } return true }); return { nan: m && t.slice(Math.max(0, m.index - 60), m.index + 20), larg: document.documentElement.scrollWidth - L, est: est && est.tagName + '.' + est.className, n: t.length } });
    if (r.nan) falha(onde, 'valor inválido:', r.nan); if (r.larg > 0 || r.est) falha(onde, 'estouro', r.larg, r.est); if (r.n < 800) falha(onde, 'página vazia'); if (p.erros.length) { falha(onde, p.erros.slice(0, 3)); p.erros.length = 0 } };

  if (faz('livro')) {
    let caps; for (const w of [360, 1200]) {
      const p = await nova(w); await p.goto(U + '#estudar'); await p.waitForSelector('.pas'); await ver(p, 'estudar ' + w);
      caps = await p.evaluate(() => Object.entries(INDICE).flatMap(([d, D]) => D.u.flatMap(u => u.c.filter(c => c.s).map(c => `${d}/${u.id}/${c.id}`))));
      for (const d of await p.evaluate(() => Object.keys(INDICE))) { await p.goto(U + '#estudar?d=' + d); await p.waitForSelector('.lu'); await ver(p, 'estudar ' + d + ' ' + w) }
      for (const c of caps.filter((_, i) => { const [k, n] = (process.env.PARTE || '1/1').split('/').map(Number); return i % n === k - 1 })) {
        await p.goto(U + '#ler?c=' + c); try { await p.waitForSelector('.cap', { timeout: 8000 }) } catch (e) { falha(c, 'não abriu'); continue }
        const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(90) }
        await ver(p, c + ' ' + w);
        const r = await p.evaluate(largo => { const ids = [...document.querySelectorAll('.cap [id]')].map(e => e.id), rep = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
          let z = 1; const rnd = () => (z = z * 48271 % 2147483647) / 2147483647, des = []; (largo ? [] : document.querySelectorAll('.cap [data-ok]')).forEach(el => { const x = LAB.exp(el.dataset.exp), ok = new Function('v', 'r', 'return !!(' + el.dataset.ok + ')'); let achou = 0, tot = 0; const vals = x.c.map(c => { if (c.opts) return c.opts.map(o => o[0]); const n = Math.round((c.max - c.min) / c.s), o = []; for (let i = 0; i <= n; i++)o.push(+(c.min + i * c.s).toFixed(6)); return o });
            const ini = { seed: 7 }; x.c.forEach(c => ini[c.id] = c.v); (el.dataset.v || '').split(',').forEach(q => { const [a, b] = q.split('='); if (b !== undefined) ini[a.trim()] = isNaN(+b) ? b : +b }); if (ok(ini, x.run(ini))) des.push(x.id + ': desafio já começa cumprido');
            const N = vals.reduce((a, v) => a * v.length, 1), lim = Math.min(N, 20000); for (let i = 0; i < lim; i++) { let k = N <= 20000 ? i : Math.floor(rnd() * N); const v = { seed: 7 }; x.c.forEach((c, j) => { v[c.id] = vals[j][k % vals[j].length]; k = Math.floor(k / vals[j].length) }); tot++; const r = x.run(v); if (/NaN(?!O(₂|₃|<sub>)|₃|<sub>3)|undefined|Infinity/.test(r.big + r.bl + (r.tex || r.fx || ''))) { des.push(x.id + ': valor inválido em ' + JSON.stringify(v)); break } if (ok(v, r)) achou++ } if (!achou && N > 20000) for (let p = 0; p < vals.length && !achou; p++) for (let q = p + 1; q < vals.length && !achou; q++) for (const A of vals[p]) { if (achou) break; for (const B of vals[q]) { const v = { ...ini, [x.c[p].id]: A, [x.c[q].id]: B }; if (ok(v, x.run(v))) { achou++; break } } } for (let i = 0; !achou && N > 20000 && i < 4e5; i++) { let k = i; const v = { seed: 7 }; x.c.forEach((c, j) => { const V = vals[j]; v[c.id] = N <= 7e4 ? V[k % V.length] : rnd() < .5 ? [V[0], V[V.length - 1], ini[c.id]][Math.floor(rnd() * 3)] : V[Math.floor(rnd() * V.length)]; k = Math.floor(k / V.length) }); if (ok(v, x.run(v))) achou++ } if (!achou) des.push(x.id + ': desafio impossível') });
          const cq = [...document.querySelectorAll('.cq')]; cq.forEach(q => { for (const b of q.querySelectorAll('button')) { b.click(); break } if (q.querySelector('.cr').hidden || !q.querySelector('.c')) des.push('questão ' + q.dataset.lq + ' não corrige') }); document.querySelector('.cap main>section').click(); if (!document.querySelector('.cap')) des.push('clique no texto tira do capítulo');
          const kx = document.querySelectorAll('.cap .katex-error').length + [...document.querySelectorAll('.cap p,.cap button,.cap li')].filter(e => /\\[([]/.test(e.textContent)).length; return { rep, des, kx, px: Math.min(...[...document.querySelectorAll('.cap .cena text')].filter(t => t.getBoundingClientRect().height > 0).map(t => { const m = t.getCTM(); return parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b) })) } });
        if (r.rep.length) falha(c, 'ids repetidos', r.rep); r.des.forEach(x => falha(c, x)); if (r.kx) falha(c, 'fórmula com erro', r.kx); console.log('ok?', c, w, 'menor texto de cena', r.px.toFixed(1) + 'px');
      }
      await p.context().close()
    }
  }
  if (faz('slides')) {
    const [pk, pn] = (process.env.PARTE || '1/1').split('/').map(Number);
    for (const [w, h] of [[1280, 720], [390, 844]]) {
      const p = await nova(w, h); await p.goto(U + '#estudar'); await p.waitForSelector('.pas');
      const caps = (await p.evaluate(() => Object.entries(INDICE).flatMap(([d, D]) => D.u.flatMap(u => u.c.filter(c => c.s).map(c => `${d}/${u.id}/${c.id}`))))).filter((_, i) => i % pn === pk - 1);
      for (const c of caps) {
        await p.goto(U + '#ler?c=' + c); try { await p.waitForSelector(`.cap[data-cap="${c}"]`, { timeout: 8000 }); await p.evaluate(() => document.querySelector('#aula').click()); await p.waitForSelector('#deck .ds h1', { timeout: 8000 }) } catch (e) { falha(c, 'slides não abriram'); continue }
        const r = await p.evaluate(deitado => { const A = AULA.viva, o = [], exps = new Set(); A.SL.forEach((s, i) => { A.ir(i); for (let j = A.passosDe(s); j > 0; j--)A.avanca(); const e = document.querySelector('#deck .ds'), n = `slide ${i + 1} (${s.k}) `, L = document.documentElement.clientWidth;
          if (/NaN(?!O(₂|₃|<sub>)|₃|<sub>3)|undefined/.test(e.innerHTML)) o.push(n + 'valor inválido'); if (e.querySelector('.katex-error')) o.push(n + 'fórmula com erro'); if (e.textContent.replace(/\s+/g, '').length < 12) o.push(n + 'vazio'); if (deitado && !s.fit) o.push(n + 'não coube');
          const x = [...e.querySelectorAll('p,li,h1,h2,button,td,th,figure,.katex-display>.katex>.katex-html>.base,.cena')].find(q => { const b = q.getBoundingClientRect(); return b.width && b.right > L + 1 && !q.closest('.dtab,svg') }); if (x) o.push(n + 'estouro em ' + x.tagName + ' ' + x.textContent.slice(0, 40)); if (s.k === 'exp') exps.add(s.no) });
          const q = A.SL.length, antes = document.querySelectorAll('[data-exp]').length; A.sair(); const fora = [...exps].filter(e => !e.isConnected || !e.closest('.cap main>section')).length; if (fora || document.querySelectorAll('.cap [data-exp]').length !== antes) o.push('experimento não voltou ao texto'); if (document.querySelector('#deck') || document.documentElement.classList.contains('emaula')) o.push('não saiu'); if (q < 15 || q > 70) o.push(q + ' slides'); return { o, q } }, w > h);
        r.o.forEach(x => falha(c, w, x)); if (p.erros.length) { falha(c, w, p.erros.slice(0, 3)); p.erros.length = 0 } console.log('ok?', c, w, r.q, 'slides');
      }
      if (pk === 1 && w > h) { // comandos de quem apresenta
        await p.evaluate(() => document.querySelector('#aula').click()); await p.waitForSelector('#deck .dco'); const at = () => p.evaluate(() => AULA.viva.estado().at), K = k => p.keyboard.press(k), diz = async (x, m) => { if (!x) falha('slides', m) };
        await K('End'); const fim = await at(); await K('Home'); await diz(fim > 10 && await at() === 0, 'Home e End'); await K('ArrowRight'); await diz(await at() === 1, 'seta'); await K('ArrowLeft'); await diz(await at() === 0, 'voltar'); await K('5'); await K('Enter'); await diz(await at() === 4, 'número e Enter');
        const q = await p.evaluate(() => AULA.viva.SL.findIndex(s => s.k === 'qst')); await p.evaluate(i => AULA.viva.ir(i), q); await diz(!await p.$('#deck .dqo .c'), 'gabarito aparece antes da hora'); await K('g'); await diz(await p.$('#deck .dqo .c'), 'gabarito'); await K('b'); await diz(await p.isVisible('#deck .dpt'), 'tela escura'); await K('b'); await K('n'); await diz(await p.isVisible('#deck .dno'), 'notas'); await K('n'); await K('i'); await diz(await p.isVisible('#deck .dpn'), 'lista'); await K('i');
        await K('c'); await p.mouse.move(300, 300); await p.mouse.down(); await p.mouse.move(500, 400); await p.mouse.up(); await diz(await p.evaluate(() => { const c = document.querySelector('.dcv'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(Boolean) }), 'caneta'); await K('c'); await K('Escape'); await diz(!await p.$('#deck'), 'sair'); if (p.erros.length) falha('slides, comandos', p.erros.slice(0, 3));
      }
      await p.context().close()
    }
  }
  if (faz('cenas')) {
    const p = await nova(360); await p.goto(U + '#estudar'); await p.waitForSelector('.pas');
    const r = await p.evaluate(() => { const o = [], t = new Set(Object.values(TRILHA).flatMap(d => d.flatMap(u => u[1]))); LAB.SIMS.forEach(s => { if (!t.has(s.id)) o.push(s.id + ' fora da trilha'); for (const q of ['v', 'min', 'max']) { const v = { seed: 7 }; s.c.forEach(c => v[c.id] = c.opts ? (q === 'v' ? c.v : c.opts[q === 'min' ? 0 : c.opts.length - 1][0]) : c[q]); try { const r = s.run(v), h0 = s.draw(v, r, 1, 4), h = CENA.uid(h0, 'z'), def = i => h0.includes(`id="${i}"`); if (/NaN(?!O(₂|₃|<sub>)|₃|<sub>3)|undefined/.test(h + r.big + r.fx)) o.push(s.id + ' inválido em ' + q); const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); for (const m of h.matchAll(/url\(#([^)]+)\)/g)) if (!ids.has(m[1]) && def(m[1].slice(0, -2))) { o.push(s.id + ' referência sem id ' + m[1]); break } } catch (e) { o.push(s.id + ' ' + q + ' ' + e.message) } } }); return { o, n: LAB.SIMS.length } });
    r.o.forEach(x => falha(x)); console.log('cenas', r.n); await p.context().close()
  }
  if (faz('paginas')) {
    const p = await nova(360); await p.goto(U + '#experimentos'); await p.waitForSelector('.pd'); const ids = await p.evaluate(() => LAB.SIMS.map(s => s.id));
    for (const h of ['inicio', 'experimentos', 'aulas', 'simulado', 'jornada', 'trilha', 'turma', 'professor', 'enviar', 'bncc', 'aval', 'roteiro?s=' + ids[0], ...['fisica', 'quimica', 'biologia', 'matematica', 'historia', 'geografia', 'filosofia', 'sociologia', 'portugues', 'ingles', 'espanhol', 'artes', 'educacao-fisica'].flatMap(d => ['estudar', 'aulas', 'experimentos'].map(r => r + '?d=' + d))]) { await p.evaluate(h => { location.hash = '#' + h }, h); await p.waitForTimeout(350); await ver(p, '#' + h) }
    const [pi, pn] = (process.env.PARTE || '1/1').split('/').map(Number);
    for (const id of ids.filter((_, i) => i % pn === pi - 1)) { await p.evaluate(h => { location.hash = '#' + h }, id); await p.waitForTimeout(110); const t = await p.evaluate(id => { const s = LAB.sim(id), h = document.querySelector('h1'); return !!document.getElementById('sc') && h && document.querySelectorAll('.qq').length > 0 }, id); if (!t) falha(id, 'página do experimento não abriu'); await ver(p, '#' + id) }
    console.log('páginas', ids.length); await p.context().close()
  }
  if (faz('voltar')) { // Voltar sobe um nível por vez: [caminho percorrido, telas esperadas a cada Voltar]
    const C = 'ler?c=fisica/cinematica/movimento-uniforme', C2 = 'ler?c=historia/antiguidade/grecia-antiga', F = ['estudar?d=fisica', 'estudar', 'inicio'], H = ['estudar?d=historia', 'estudar', 'inicio'], X = ['experimentos?d=fisica', 'experimentos', 'inicio'];
    const casos = [[['inicio', 'estudar', 'estudar?d=fisica', C], F], [['inicio', C], F], [[C], F], [['estudar?d=historia', C2, C], F], [['inicio', 'estudar', 'estudar?d=fisica', C, 'ler?c=fisica/cinematica/movimento-circular', C2], H], [['trilha', 'estudar'], ['inicio']],
      [['inicio', 'onibus-escolar'], X], [['onibus-escolar'], X], [['experimentos?d=fisica&u=cinematica', 'onibus-escolar', 'cafe-no-fogao'], X], [[C, 'onibus-escolar'], [C, ...F]], [['trilha', 'onibus-escolar', 'cafe-no-fogao'], ['trilha', 'inicio']], [['roteiro?s=onibus-escolar'], ['onibus-escolar', ...X]],
      [[C + '&aula=1'], ['aulas?d=fisica', 'aulas', 'inicio']], [['inicio', 'simulado', 'jornada', 'enviar'], ['inicio']], [['estudar', 'inicio'], []], [['professor', 'bncc', 'onibus-escolar'], ['bncc', 'inicio']]];
    for (const [ida, volta] of casos) for (const modo of ['celular', 'tela']) {
      const p = await nova(360); await p.goto(U + '#' + ida[0]); await p.waitForTimeout(900); const em = () => p.evaluate(() => (location.hash.slice(1) || 'inicio').replace(/&u=[^&]*/, ''));
      for (const h of ida.slice(1)) { await p.evaluate(h => { location.hash = '#' + h }, h); await p.waitForTimeout(450) }
      const o = []; for (const q of volta) { const b = modo === 'tela' && await p.$('#navb:not([hidden]) button'); if (b) await b.click(); else await p.evaluate(() => history.back()); await p.waitForTimeout(450); o.push(await em()) }
      if (o.join(' > ') !== volta.join(' > ')) falha('voltar', modo, ida.join(' > '), 'deu', o.join(' > ')); if (await em() === 'inicio' && !await p.$('.trib')) falha('voltar: tela inicial não apareceu', ida.join(' > ')); if (p.erros.length) falha('voltar', p.erros.slice(0, 2)); await p.context().close()
    }
    console.log('voltar', casos.length)
  }
  if (faz('busca')) { // [o que o aluno digita, texto que tem de aparecer entre os três primeiros capítulos ou experimentos]
    const casos = [['forca de atrito', 'tração e atrito'], ['fotosintese', 'Fotossíntese'], ['velocidade media', 'Movimento uniforme'], ['bhaskara', 'Função quadrática'], ['segundo grau', '2º grau'], ['verbo to be', 'Presente'], ['revolucao franceza', 'Revolução Francesa'], ['leis de newton', 'As três leis de Newton'], ['ph', 'pH, hidrólise'], ['forró', 'Música nordestina'], ['capoeira', 'Capoeira'], ['como calcular porcentagem', 'Porcentagem'], ['simulado', 'Simulado Enem'], ['física', 'Física'], ['celulas', 'A célula'], ['juros', 'Juros simples']];
    const p = await nova(360); await p.goto(U + '#inicio'); await p.waitForSelector('#pbq');
    for (const [q, t] of casos) { await p.fill('#pbq', q); try { await p.waitForFunction(t => [...document.querySelectorAll('#pbr section')].some(s => [...s.querySelectorAll('a')].slice(0, 3).some(a => a.textContent.includes(t))), t, { timeout: 5000 }) } catch (e) { falha('busca', q, 'não mostrou', t) } await ver(p, 'busca ' + q) }
    await p.fill('#pbq', 'xqzwk'); await p.waitForTimeout(400); if (!/Nada encontrado/.test(await p.textContent('#pbr'))) falha('busca sem resultado sem aviso');
    await p.fill('#pbq', 'agua'); await p.waitForSelector('.pmais'); const n = await p.locator('#pbr a:visible').count(); await p.click('.pmais'); if (await p.locator('#pbr a:visible').count() <= n) falha('mostrar mais');
    await p.fill('#pbq', 'velocidade media'); await p.waitForTimeout(400); await p.click('#pbr a[href*="movimento-uniforme&s="]'); await p.waitForSelector('.cap'); await p.waitForTimeout(700); const y = await p.evaluate(() => { const s = new URLSearchParams(location.hash.split('?')[1]).get('s'), r = document.getElementById('s' + s).getBoundingClientRect(); return r.top }); if (y < -5 || y > 200) falha('busca não abriu na seção', y); if (p.erros.length) falha('busca', p.erros.slice(0, 2)); console.log('busca', casos.length); await p.context().close()
  }
  if (faz('offline')) {
    const p = await nova(360); await p.goto(U); await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready }); await p.waitForTimeout(1500); await p.goto(U + '#estudar'); await p.reload(); await p.waitForSelector('.pas');
    const c = await p.evaluate(() => Object.entries(INDICE).flatMap(([d, D]) => D.u.flatMap(u => u.c.filter(c => c.s).map(c => `${d}/${u.id}/${c.id}`)))[0]); await p.goto(U + '#ler?c=' + c); await p.waitForSelector('.cap'); await p.waitForTimeout(3500);
    await p.context().setOffline(true); await p.reload(); try { await p.waitForSelector('.cap .cena svg', { timeout: 8000 }); console.log('offline: capítulo ok') } catch (e) { falha('capítulo não abre offline') }
    for (const h of ['#estudar', '#cafe-no-fogao']) { await p.goto(U + h); await p.reload(); await p.waitForTimeout(800); await ver(p, 'offline ' + h) }
    await p.context().setOffline(false); await p.context().close()
  }
  await b.close(); console.log(falhas ? falhas + ' falha(s)' : 'TUDO CERTO'); process.exit(falhas ? 1 : 0)
})();
