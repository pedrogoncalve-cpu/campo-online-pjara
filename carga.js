/* Lab do Campo: tela de carregamento. Uma planta cresce conforme o conteúdo chega (progresso real); tocar nela rega.
   CARGA.abre(texto) mostra a tela em #app; CARGA.passo(0..1, texto) avança. A tela sai quando a rota escreve em #app. */
window.CARGA = (() => {
  const $ = s => document.querySelector(s); let q = 0, base = 0;
  const html = t => `<div class="crg"><button type="button" class="crgb" aria-label="Regar a planta enquanto carrega"><svg viewBox="0 0 120 120" aria-hidden="true"><path class="crgc" d="M26 104H94"/><g class="crgp"><path class="crgh" pathLength="1" d="M60 104C60 86 57 66 60 38"/><path class="crgf f1" d="M60 88C45 88 37 79 35 68C50 68 59 75 60 88Z"/><path class="crgf f2" d="M59 70C73 70 81 62 83 51C69 51 60 58 59 70Z"/><path class="crge" d="M60 15l3.9 8.3 9.1 1.1-6.7 6.3 1.7 9-8-4.4-8 4.4 1.7-9-6.7-6.3 9.1-1.1z"/></g></svg></button><p role="status">${t}</p><div class="crgl" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="100"><i></i></div><small><b>0%</b> · Toque na planta para regar</small><small class="crgs">A internet está lenta. Aguarde um pouco.</small></div>`;
  const passo = (v, t) => {
    const e = $('.crg'); if (!e) return; q = Math.max(q, base + (1 - base) * Math.max(0, Math.min(1, v || 0))); const n = Math.round(q * 100);
    e.style.setProperty('--q', q.toFixed(3)); $('.crg b').textContent = n + '%'; $('.crgl').setAttribute('aria-valuenow', n); if (t && $('.crg p').textContent !== t) $('.crg p').textContent = t;
  };
  // se a tela já está aberta, continua de onde parou, sem voltar para trás
  const abre = t => { const e = $('.crg'); if (e) { base = q; return passo(0, t) } q = base = 0; $('#app').innerHTML = html(t); passo(.04) };
  document.addEventListener('click', e => {
    const b = e.target.closest('.crgb'); if (!b) return; const s = b.firstChild, p = $('.crgp'), g = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    g.setAttribute('class', 'crgd'); g.setAttribute('d', 'M0 0C4 6 6 8 6 12A6 6 0 0 1-6 12C-6 8-4 6 0 0Z'); g.style.setProperty('--x', 36 + Math.random() * 48 + 'px'); s.append(g); setTimeout(() => g.remove(), 800);
    p.classList.remove('rega'); p.getBoundingClientRect(); p.classList.add('rega');
  });
  // primeira abertura: o app tem cerca de 3,6 milhões de letras; mede os arquivos que já chegaram e o texto já lido
  abre('Abrindo o Lab do Campo');
  const olha = setInterval(() => { const S = document.scripts, u = S[S.length - 1]; let n = 0; if (u && !u.src) for (const c of u.childNodes) n += c.length; const r = performance.getEntriesByType('resource').filter(e => /\.(js|css)/.test(e.name)).length; passo(Math.min(1, r / 45) * .6 + Math.min(1, n / 36e5) * .25) }, 200);
  document.addEventListener('DOMContentLoaded', () => clearInterval(olha));
  return { abre, passo };
})();
