/* Testes do Lab do Campo.  Uso: python3 -m http.server 8765 &  node testes/testar.js [livro|cenas|paginas|offline]
   livro: capítulos publicados; cenas: contas e desenhos dos experimentos; paginas: links antigos a 360 px; offline: sem internet.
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
      const p = await nova(w); await p.goto(U + '#estudar'); await p.waitForSelector('.lds'); await ver(p, 'estudar ' + w);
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
  if (faz('cenas')) {
    const p = await nova(360); await p.goto(U + '#estudar'); await p.waitForSelector('.lds');
    const r = await p.evaluate(() => { const o = [], t = new Set(Object.values(TRILHA).flatMap(d => d.flatMap(u => u[1]))); LAB.SIMS.forEach(s => { if (!t.has(s.id)) o.push(s.id + ' fora da trilha'); for (const q of ['v', 'min', 'max']) { const v = { seed: 7 }; s.c.forEach(c => v[c.id] = c.opts ? (q === 'v' ? c.v : c.opts[q === 'min' ? 0 : c.opts.length - 1][0]) : c[q]); try { const r = s.run(v), h0 = s.draw(v, r, 1, 4), h = CENA.uid(h0, 'z'), def = i => h0.includes(`id="${i}"`); if (/NaN(?!O(₂|₃|<sub>)|₃|<sub>3)|undefined/.test(h + r.big + r.fx)) o.push(s.id + ' inválido em ' + q); const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); for (const m of h.matchAll(/url\(#([^)]+)\)/g)) if (!ids.has(m[1]) && def(m[1].slice(0, -2))) { o.push(s.id + ' referência sem id ' + m[1]); break } } catch (e) { o.push(s.id + ' ' + q + ' ' + e.message) } } }); return { o, n: LAB.SIMS.length } });
    r.o.forEach(x => falha(x)); console.log('cenas', r.n); await p.context().close()
  }
  if (faz('paginas')) {
    const p = await nova(360); await p.goto(U); await p.waitForSelector('.grid'); const ids = await p.evaluate(() => LAB.SIMS.map(s => s.id));
    for (const h of ['inicio', 'simulado', 'jornada', 'trilha', 'turma', 'professor', 'enviar', 'bncc', 'aval', 'roteiro?s=' + ids[0]]) { await p.evaluate(h => { location.hash = '#' + h }, h); await p.waitForTimeout(350); await ver(p, '#' + h) }
    const [pi, pn] = (process.env.PARTE || '1/1').split('/').map(Number);
    for (const id of ids.filter((_, i) => i % pn === pi - 1)) { await p.evaluate(h => { location.hash = '#' + h }, id); await p.waitForTimeout(110); const t = await p.evaluate(id => { const s = LAB.sim(id), h = document.querySelector('h1'); return !!document.getElementById('sc') && h && document.querySelectorAll('.qq').length > 0 }, id); if (!t) falha(id, 'página do experimento não abriu'); await ver(p, '#' + id) }
    console.log('páginas', ids.length); await p.context().close()
  }
  if (faz('offline')) {
    const p = await nova(360); await p.goto(U); await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready }); await p.waitForTimeout(1500); await p.goto(U + '#estudar'); await p.reload(); await p.waitForSelector('.lds');
    const c = await p.evaluate(() => Object.entries(INDICE).flatMap(([d, D]) => D.u.flatMap(u => u.c.filter(c => c.s).map(c => `${d}/${u.id}/${c.id}`)))[0]); await p.goto(U + '#ler?c=' + c); await p.waitForSelector('.cap'); await p.waitForTimeout(3500);
    await p.context().setOffline(true); await p.reload(); try { await p.waitForSelector('.cap .cena svg', { timeout: 8000 }); console.log('offline: capítulo ok') } catch (e) { falha('capítulo não abre offline') }
    for (const h of ['#estudar', '#cafe-no-fogao']) { await p.goto(U + h); await p.reload(); await p.waitForTimeout(800); await ver(p, 'offline ' + h) }
    await p.context().setOffline(false); await p.context().close()
  }
  await b.close(); console.log(falhas ? falhas + ' falha(s)' : 'TUDO CERTO'); process.exit(falhas ? 1 : 0)
})();
