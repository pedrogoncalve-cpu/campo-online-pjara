/* Experimentos novos da unidade de Ondas eletromagnéticas (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−').replace(/\./g, '\u202f'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

/* Cor aproximada de cada comprimento de onda (nm): vale só para a tela. */
const rgb = l => { const [r, g, b] = l < 440 ? [(440 - l) / 60, 0, 1] : l < 490 ? [0, (l - 440) / 50, 1] : l < 510 ? [0, 1, (510 - l) / 20] : l < 580 ? [(l - 510) / 70, 1, 0] : l < 645 ? [1, (645 - l) / 65, 0] : [1, 0, 0], f = l < 420 ? .45 + .55 * (l - 380) / 40 : l > 680 ? .7 + .3 * (720 - l) / 40 : 1; return [r, g, b].map(x => Math.max(0, x * f)) };
const cor = (l, i = 1) => 'rgb(' + rgb(l).map(x => Math.round(255 * Math.pow(Math.max(0, x * i), .8))).join() + ')';
const linha = (f, x1, x2, c, w = 4, p = 4) => { let d = ''; for (let x = x1; x <= x2 + .01; x += p) d += (d ? 'L' : 'M') + n1(x) + ' ' + n1(f(x)); return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>` };

/* Régua do espectro em escala logarítmica. Fronteiras aproximadas. E = h·c/λ, com hc = 1 240 eV·nm. */
const FX = [[-.523, 9, 'rádio', '#c9b7a6', 'rádio, TV, celular'], [-3, -.523, 'micro-ondas', '#e0c48a', 'forno, wi-fi, radar'], [-6.155, -3, 'infravermelho', '#c0392b', 'controle remoto, calor do corpo'], [-6.398, -6.155, 'luz visível', '#2e8b57', 'é a luz que enxergamos'], [-8, -6.398, 'ultravioleta', '#7a3fb0', 'sol, luz negra'], [-11, -8, 'raios X', '#2c78b0', 'radiografia'], [-99, -11, 'raios gama', '#1a1412', 'núcleo dos átomos, radioterapia']];
const TAM = [[1.5, 'um campo de futebol'], [.6, 'uma casa'], [-.5, 'uma pessoa'], [-1.6, 'uma mão'], [-2.7, 'um grão de milho'], [-4.2, 'um grão de areia'], [-5.6, 'uma célula'], [-6.6, 'uma bactéria'], [-8, 'um vírus'], [-9.5, 'uma molécula'], [-10.5, 'um átomo'], [-99, 'menos que um átomo']];
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', pot = x => { let e = Math.floor(x + 1e-9), m = Math.round(Math.pow(10, x - e) * 10) / 10; if (m >= 10) { m = 1; e++ } if (!e) return br(m, m === 1 ? 0 : 1); return (Math.abs(m - 1) < .01 ? '' : br(m, 1) + ' · ') + '10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(c => SUP[c]).join('') };
novo('regua-do-espectro', { t: 'A régua do espectro', c: [{ id: 'n', l: 'Expoente n de λ = 10ⁿ m', min: -13, max: 3, s: .1, v: 0, u: '' }],
  run: v => { const z = FX.find(q => v.n >= q[0] - 1e-9 && v.n < q[1] - 1e-9), lf = Math.log10(3e8) - v.n, le = Math.log10(1240e-9) - v.n; return { reg: z[2], le, ion: le >= 1, big: z[2], bl: 'Exemplos: ' + z[4], tex: `λ = ${pot(v.n)} m e f = c/λ = ${pot(lf)} Hz<br>Energia de cada fóton: ${pot(le)} eV${le >= 1 ? ': pode arrancar elétrons de átomos' : ''}` } },
  draw: (v, r) => { const X = n => 40 + (3 - n) * 45, x = X(v.n); let s = FUNDO; FX.forEach(q => { const a = X(Math.min(3, q[1])), b = X(Math.max(-13, q[0])); if (q[2] !== 'luz visível') s += `<rect x="${n1(a)}" y="150" width="${n1(b - a)}" height="80" fill="${q[3]}"/>` });
    for (let l = 700; l > 400; l -= 25) { const a = X(Math.log10(l * 1e-9)), b = X(Math.log10((l - 25) * 1e-9)); s += `<rect x="${n1(a)}" y="138" width="${n1(b - a + .6)}" height="104" fill="${cor(l - 12)}"/>` }
    [['rádio', 1.24, P], ['micro', -1.76, P], ['infraverm.', -4.55, '#fff'], ['UV', -7.2, '#fff'], ['raios X', -9.5, '#fff'], ['gama', -12, '#fff']].forEach(q => s += tx(X(q[1]), 199, q[0], 22, 'middle', q[2]));
    s += tx(X(-6.27), 126, 'visível', 22) + seta(310, 290, 440, 290, C, 4) + tx(300, 298, 'onda longa', 22, 'end', C) + tx(450, 298, 'frequência e energia maiores', 22, 'start', C);
    s += `<path d="M${n1(x)} 246l-15 26h30z" fill="${R}" stroke="${P}" stroke-width="2"/>` + ln(x, 132, x, 246, R, 4); const t = TAM.find(q => v.n >= q[0])[1];
    return s + tx(400, 60, r.reg, 42, 'middle', r.reg === 'luz visível' ? '#2e8b57' : P) + tx(400, 372, 'comprimento de onda do tamanho de', 24, 'middle', C) + tx(400, 404, t, 28) } });

/* Dupla fenda: Δy = λ·D/d. Fendas muito estreitas, luz de uma cor só, anteparo distante. */
novo('dupla-fenda', { t: 'A dupla fenda de Young', c: [{ id: 'l', l: 'Comprimento de onda', min: 400, max: 700, s: 10, v: 550, u: 'nm' }, { id: 'd', l: 'Distância entre as fendas', min: .1, max: .5, s: .05, v: .25, u: 'mm' }, { id: 'D', l: 'Distância até a tela', min: 1, max: 3, s: .1, v: 2, u: 'm' }],
  run: v => { const y = v.l * v.D / v.d / 1000; return { y, big: br(y, 1) + ' mm', bl: 'Entre duas franjas claras vizinhas', tex: `Δy = λ·D/d<br>Δy = ${v.l}·10⁻⁹ · ${br(v.D, 1)} / (${br(v.d, 2)}·10⁻³) = ${br(y / 1000, 4)} m` } },
  draw: (v, r) => { const c = cor(v.l), xf = 150, xt = 250 + v.D * 160, y0 = 118, a = 14 + v.d * 60, K = 14; let s = FUNDO + `<rect x="24" y="${y0 - 17}" width="66" height="34" rx="6" fill="${P}"/>` + ln(90, y0, xf, y0, c, 6);
    s += ln(xf, 34, xf, y0 - a / 2 - 4, P, 7) + ln(xf, y0 - a / 2 + 4, xf, y0 + a / 2 - 4, P, 7) + ln(xf, y0 + a / 2 + 4, xf, 202, P, 7);
    for (let i = 1; i < 6; i++) [-1, 1].forEach(q => { const R0 = i * 17, Y = y0 + q * a / 2; s += `<path d="M${n1(xf + R0 * .5)} ${n1(Y - R0 * .866)}A${R0} ${R0} 0 0 1 ${n1(xf + R0 * .5)} ${n1(Y + R0 * .866)}" fill="none" stroke="${c}" stroke-width="2.5"/>` });
    s += ln(xt, 34, xt, 202, C, 8) + ln(xf, 214, xt, 214, C, 2.5) + tx((xf + xt) / 2, 240, 'até a tela: ' + br(v.D, 1) + ' m', 24, 'middle', C) + tx(57, y0 + 46, 'laser', 24);
    s += '<rect x="40" y="258" width="720" height="104" fill="#120c0a"/>'; for (let x = -360; x < 360; x += 4) { const I = Math.cos(Math.PI * (x + 2) / K / r.y) ** 2; if (I > .02) s += `<rect x="${400 + x}" y="258" width="4.4" height="104" fill="${cor(v.l, I)}"/>` }
    const w = 10 * K; return s + ln(400, 376, 400 + w, 376, P, 3) + ln(400, 368, 400, 384, P, 3) + ln(400 + w, 368, 400 + w, 384, P, 3) + tx(400 + w + 12, 386, '10 mm', 24, 'start') + tx(40, 392, 'o que se vê na tela', 24, 'start', C) } });

/* Película de água e sabão no ar (n = 1,33), luz branca de frente. Reflexão reforçada: 2·n·e = (m + ½)·λ. */
novo('pelicula-de-sabao', { t: 'As cores da bolha de sabão', c: [{ id: 'e', l: 'Espessura da película', min: 0, max: 600, s: 5, v: 200, u: 'nm' }],
  run: v => { const ls = []; for (let m = 0; m < 8; m++) { const l = 4 * 1.33 * v.e / (2 * m + 1); if (l >= 400 && l <= 700) ls.push(l) } return { ls, big: v.e < 25 ? 'quase preta' : ls.length ? ls.map(l => br(l, 0)).join(' e ') + ' nm' : 'sem pico visível', bl: ls.length ? 'Luz visível mais refletida' : 'Nenhuma cor é reforçada ao máximo', tex: `2·n·e = 2 · 1,33 · ${v.e} = ${br(2.66 * v.e, 0)} nm<br>Reforço quando isso vale λ/2, 3λ/2, 5λ/2…` } },
  draw: (v, r) => { const I = l => Math.sin(2 * Math.PI * 1.33 * v.e / l) ** 2; let S = [0, 0, 0], N = [0, 0, 0]; for (let l = 400; l <= 700; l += 5) { const c = rgb(l), i = I(l); for (let k = 0; k < 3; k++) { S[k] += c[k] * i; N[k] += c[k] } } const cc = 'rgb(' + S.map((x, k) => Math.round(255 * Math.pow(x / N[k], .8))).join() + ')';
    let s = FUNDO + `<circle cx="170" cy="206" r="128" fill="${cc}" stroke="${P}" stroke-width="4"/><path d="M96 138Q122 100 168 98" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/>` + tx(170, 372, 'cor da luz refletida', 24, 'middle', C) + tx(170, 48, v.e + ' nm', 32);
    const X = l => 380 + (l - 400) * 1.25; for (let l = 400; l < 700; l += 5) s += `<rect x="${n1(X(l))}" y="330" width="6.6" height="22" fill="${cor(l + 2)}"/>`;
    s += ln(380, 90, 380, 330, P, 3) + ln(380, 330, 762, 330, P, 3) + linha(x => 328 - 210 * I(400 + (x - 380) / 1.25), 380, 755, R, 5, 5) + tx(392, 86, 'quanto cada cor reflete', 24, 'start', C) + tx(380, 380, '400 nm', 22, 'start', C) + tx(760, 380, '700 nm', 22, 'end', C);
    return s } });

/* Reflexão em água ou vidro, com as equações de Fresnel. Polarização total quando tg θ = n. */
novo('reflexo-polarizado', { t: 'O reflexo que o filtro apaga', c: [{ id: 'i', l: 'Ângulo de incidência', min: 0, max: 85, s: 1, v: 20, u: '°' }, { id: 'n', l: 'Superfície', opts: [[1.33, 'Água (1,33)'], [1.5, 'Vidro (1,50)']], v: 1.33 }],
  run: v => { const a = v.i * Math.PI / 180, b = Math.asin(Math.sin(a) / v.n), ca = Math.cos(a), cb = Math.cos(b), h = ((ca - v.n * cb) / (ca + v.n * cb)) ** 2, p = ((v.n * ca - cb) / (v.n * ca + cb)) ** 2, G = (h - p) / (h + p); return { b: b * 180 / Math.PI, h, p, G, big: br(G * 100, 0) + '%', bl: 'Grau de polarização da luz refletida', tex: `Vibração horizontal refletida: ${br(h * 100, 1)}%<br>Vibração no plano dos raios refletida: ${br(p * 100, 1)}%<br>Ângulo entre os raios refletido e refratado: ${br(180 - v.i - b * 180 / Math.PI, 0)}°` } },
  draw: (v, r) => { const x0 = 250, y0 = 220, a = v.i * Math.PI / 180, b = r.b * Math.PI / 180, L = 180; let s = FUNDO + `<rect x="0" y="${y0}" width="510" height="200" fill="${v.n < 1.4 ? '#8fc3dc' : '#cfe3e6'}"/>` + ln(0, y0, 510, y0, P, 3) + ln(x0, 40, x0, 400, C, 2.5, '8 7');
    s += seta(x0 - L * Math.sin(a), y0 - L * Math.cos(a), x0, y0, O, 8) + seta(x0, y0, x0 + L * Math.sin(a), y0 - L * Math.cos(a), R, 7) + seta(x0, y0, x0 + (L - 20) * Math.sin(b), y0 + (L - 20) * Math.cos(b), O, 6) + tx(16, 34, 'luz do sol', 24, 'start', '#a87400') + tx(496, 34, 'reflexo', 24, 'end', R) + tx(16, 402, v.n < 1.4 ? 'água' : 'vidro', 24, 'start');
    const B = (x, q, n, c) => { const h = Math.min(270, 270 * Math.sqrt(q)); return `<rect x="${x}" y="${n1(350 - h)}" width="80" height="${n1(h)}" fill="${c}" stroke="${P}" stroke-width="2.5"/>` + tx(x + 40, 340 - h, br(q * 100, 1) + '%', 24) + n };
    return s + ln(530, 350, 790, 350, P, 3) + B(555, r.h, tx(595, 378, 'vibração', 22) + tx(595, 402, 'horizontal', 22), R) + B(690, r.p, tx(730, 378, 'no plano', 22) + tx(730, 402, 'dos raios', 22), A) + tx(660, 34, 'quanto reflete', 24, 'middle', C) } });
}
