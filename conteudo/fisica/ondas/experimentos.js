/* Experimentos novos da unidade de Ondulatória e acústica (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−').replace(/\./g, '\u202f'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

const linha = (f, x1, x2, c, w = 5, p = 4) => { let d = ''; for (let x = x1; x <= x2 + .01; x += p) d += (d ? 'L' : 'M') + n1(x) + ' ' + n1(f(x)); return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>` };
let NID = 0;
const PI2 = 2 * Math.PI;

/* Pêndulo simples, oscilações pequenas: T = 2π·√(L/g). A abertura do desenho é fixa em 12°. */
novo('pendulo-simples', { t: 'O que muda o período do pêndulo', c: [{ id: 'L', l: 'Comprimento do fio', min: .2, max: 4, s: .05, v: 1, u: 'm' }, { id: 'm', l: 'Massa do corpo', min: 1, max: 10, s: 1, v: 2, u: 'kg' }, { id: 'g', l: 'Lugar', opts: [[9.8, 'Terra (9,8 m/s²)'], [1.6, 'Lua (1,6 m/s²)']], v: 9.8 }],
  run: v => { const T = PI2 * Math.sqrt(v.L / v.g); return { T, big: br(T, 2) + ' s', bl: 'Período de oscilação', tex: `T = 2π·√(L/g) = 2π·√(${br(v.L, 2)}/${br(v.g, 1)})<br>Frequência: ${br(1 / T, 2)} Hz. A massa não entra na conta` } },
  draw: (v, r, t) => { const x0 = 250, y0 = 40, e = 78, a = 12 * Math.PI / 180 * Math.cos(PI2 * t / r.T), l = 26 + v.L * e, x = x0 + l * Math.sin(a), y = y0 + l * Math.cos(a), R0 = 11 + v.m * 1.5;
    let s = FUNDO + ln(90, y0, 410, y0, P, 8) + ln(x0, y0, x0, 400, '#cfc3b6', 2.5, '7 7') + ln(x0, y0, x, y, C, 4) + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(R0)}" fill="${R}" stroke="${P}" stroke-width="3"/>`;
    s += tx(x0 + 60, y0 + l / 2 + 26, br(v.L, 2) + ' m', 26, 'start', C) + tx(610, 60, 'uma ida e volta', 26, 'middle', C) + `<circle cx="610" cy="190" r="96" fill="#fff" stroke="${P}" stroke-width="4"/>`;
    const f = (t / r.T) % 1, A0 = f * PI2; s += `<path d="M610 190V94A96 96 0 ${f > .5 ? 1 : 0} 1 ${n1(610 + 96 * Math.sin(A0))} ${n1(190 - 96 * Math.cos(A0))}z" fill="${O}"/>`;
    return s + tx(610, 336, br(r.T, 2) + ' s', 40) + tx(610, 382, v.g < 5 ? 'na Lua' : 'na Terra', 26, 'middle', C) } });

/* Massa-mola sem atrito: T = 2π·√(m/k), x = A·cos(ωt). */
novo('massa-e-mola', { t: 'Massa, mola e o gráfico da oscilação', c: [{ id: 'm', l: 'Massa', min: .5, max: 8, s: .5, v: 2, u: 'kg' }, { id: 'k', l: 'Constante da mola', min: 50, max: 400, s: 10, v: 80, u: 'N/m' }, { id: 'A', l: 'Amplitude', min: 5, max: 20, s: 1, v: 12, u: 'cm' }],
  run: v => { const T = PI2 * Math.sqrt(v.m / v.k), E = v.k * v.A * v.A / 2e4, vm = v.A / 100 * PI2 / T; return { T, E, vm, big: br(T, 2) + ' s', bl: 'Período de oscilação', tex: `T = 2π·√(m/k) = 2π·√(${br(v.m, 1)}/${v.k})<br>Energia: k·A²/2 = ${br(E, 2)} J<br>Velocidade máxima: ${br(vm, 2)} m/s` } },
  draw: (v, r, t) => { const x0 = 190, e = 5.2, X = v.A * e * Math.cos(PI2 * t / r.T), x = x0 + X + 60, y = 130; let z = `M22 ${y}`; for (let i = 0; i < 14; i++) z += `L${n1(22 + (x - 36 - 22) * (i + .5) / 14)} ${y + (i % 2 ? 22 : -22)}`;
    let s = FUNDO + ln(20, 60, 20, 172, P, 8) + ln(16, 172, 480, 172, P, 5) + `<path d="${z}L${n1(x - 36)} ${y}" fill="none" stroke="${C}" stroke-width="4"/><rect x="${n1(x - 36)}" y="${y - 40}" width="72" height="80" rx="6" fill="${R}" stroke="${P}" stroke-width="3"/>` + tx(x, y + 9, br(v.m, 1) + ' kg', 22, 'middle', '#fff') + ln(x0 + 60, 60, x0 + 60, 188, A, 3, '7 6') + tx(x0 + 60, 46, 'equilíbrio', 24, 'middle', A);
    s += ln(60, 300, 780, 300, P, 3) + ln(60, 206, 60, 398, P, 3) + tx(70, 224, 'posição', 22, 'start', C) + tx(780, 398, 'tempo (4 s)', 22, 'end', C) + linha(q => 300 - v.A * 3.4 * Math.cos(PI2 * ((q - 60) / 180) / r.T), 60, 780, A, 4) + (() => { const q = 60 + 180 * (t % 4); return `<circle cx="${n1(q)}" cy="${n1(300 - v.A * 3.4 * Math.cos(PI2 * (t % 4) / r.T))}" r="9" fill="${R}" stroke="#fff" stroke-width="2"/>` })();
    return s + tx(560, 80, 'período', 26, 'start', C) + tx(560, 124, br(r.T, 2) + ' s', 38, 'start') } });

/* Onda transversal ou longitudinal que se propaga com v = λ·f. O ponto vermelho só oscila. */
novo('onda-que-passa', { t: 'A onda passa, a matéria fica', c: [{ id: 't', l: 'Tipo de onda', opts: [[0, 'Transversal'], [1, 'Longitudinal']], v: 0 }, { id: 'f', l: 'Frequência', min: .2, max: 2, s: .1, v: .5, u: 'Hz' }, { id: 'L', l: 'Comprimento de onda', min: 1, max: 4, s: .5, v: 2, u: 'm' }],
  run: v => { const c = v.L * v.f; return { c, big: br(c, 2) + ' m/s', bl: 'Velocidade da onda', tex: `v = λ · f = ${br(v.L, 1)} · ${br(v.f, 1)} = ${br(c, 2)} m/s<br>Período: T = 1/f = ${br(1 / v.f, 2)} s` } },
  draw: (v, r, t) => { const e = 95, l = v.L * e, w = PI2 * v.f * t, y = 200, xm = 400; let s = FUNDO; const N = 41, dx = 20;
    if (!v.t) { s += linha(x => y - 70 * Math.sin(PI2 * x / l - w), 0, 800, '#b9aca2', 4); for (let i = 0; i < N; i++) { const x = i * dx, m = x === xm; if (!m) s += `<circle cx="${x}" cy="${n1(y - 70 * Math.sin(PI2 * x / l - w))}" r="6" fill="${A}"/>` } const ym = y - 70 * Math.sin(PI2 * xm / l - w); s += ln(xm, y - 70, xm, y + 70, R, 3) + `<circle cx="${xm}" cy="${n1(ym)}" r="12" fill="${R}" stroke="#fff" stroke-width="3"/>` }
    else { const am = Math.min(28, l * .14); for (let i = -2; i < 60; i++) { const x = i * 14, u = x + am * Math.sin(PI2 * x / l - w); s += ln(u, y - 56, u, y + 56, A, 4) } const u = xm + am * Math.sin(PI2 * xm / l - w); s += ln(xm - am, y + 80, xm + am, y + 80, R, 3) + ln(u, y - 64, u, y + 80, R, 8) + `<circle cx="${n1(u)}" cy="${y + 80}" r="10" fill="${R}"/>` }
    const a = 40; s += ln(a, 334, a + l, 334, P, 3) + ln(a, 322, a, 346, P, 3) + ln(a + l, 322, a + l, 346, P, 3) + tx(a + l / 2, 374, 'λ = ' + br(v.L, 1) + ' m', 26);
    return s + seta(610, 60, 760, 60, O, 8) + tx(596, 69, 'a onda avança', 26, 'end', C) + tx(776, 396, 'o ponto vermelho só oscila', 24, 'end', R) } });

/* Pulso em corda esticada: v = √(F/μ). */
novo('pulso-na-corda', { t: 'O pulso na corda esticada', c: [{ id: 'F', l: 'Tração na corda', min: 10, max: 200, s: 5, v: 50, u: 'N' }, { id: 'u', l: 'Massa de cada metro', min: 20, max: 200, s: 5, v: 125, u: 'g/m' }],
  run: v => { const c = Math.sqrt(v.F / (v.u / 1000)), t10 = 10 / c; return { c, t10, big: br(c, 1) + ' m/s', bl: 'Velocidade do pulso', tex: `v = √(F/μ) = √(${v.F}/${br(v.u / 1000, 3)})<br>Para percorrer 10 m: ${br(t10, 2)} s` } },
  draw: (v, r, t, k) => { const lento = 4, T = r.t10 * lento, f = k === 99 ? .45 : (t % (T + .6)) / T, xp = 60 + Math.min(f, 1.05) * 680, y = 220, w = 3 + v.u / 22;
    let s = FUNDO + linha(x => y - 74 * Math.exp(-(((x - xp) / 34) ** 2)), 60, 740, R, w) + `<rect x="30" y="${y - 46}" width="30" height="92" fill="${C}"/><rect x="740" y="${y - 46}" width="30" height="92" fill="${C}"/>` + ln(60, 330, 740, 330, P, 3) + ln(60, 318, 60, 342, P, 3) + ln(740, 318, 740, 342, P, 3) + tx(400, 368, '10 m', 28);
    return s + seta(xp + 46, y - 92, xp + 46 + Math.min(120, 20 + r.c * 1.4), y - 92, A, 7) + tx(30, 52, 'tração: ' + v.F + ' N', 26, 'start') + tx(770, 52, v.u + ' g em cada metro', 26, 'end') + tx(30, 402, 'mostrado 4 vezes mais devagar', 22, 'start', C) } });

/* Superposição de duas ondas de mesma frequência no mesmo ponto. Amplitude: √(A² + B² + 2AB·cos φ). */
novo('soma-de-ondas', { t: 'Duas ondas no mesmo lugar', c: [{ id: 'a', l: 'Amplitude da onda 1', min: 0, max: 4, s: .5, v: 3, u: 'cm' }, { id: 'b', l: 'Amplitude da onda 2', min: 0, max: 4, s: .5, v: 3, u: 'cm' }, { id: 'd', l: 'Atraso da onda 2', min: 0, max: 2, s: .05, v: 0, u: 'λ' }],
  run: v => { const ph = PI2 * v.d, S = Math.sqrt(Math.max(0, v.a * v.a + v.b * v.b + 2 * v.a * v.b * Math.cos(ph))), mx = v.a + v.b, mn = Math.abs(v.a - v.b); return { S, big: br(S, 1) + ' cm', bl: Math.abs(S - mx) < 1e-6 ? 'Amplitude: interferência construtiva' : Math.abs(S - mn) < 1e-6 ? 'Amplitude: interferência destrutiva' : 'Amplitude da soma: caso intermediário', tex: `Maior soma possível: ${br(mx, 1)} cm<br>Menor soma possível: ${br(mn, 1)} cm` } },
  draw: (v, r, t) => { const l = 260, w = PI2 * .4 * t, e = 11, f = (A0, d) => x => A0 * e * Math.sin(PI2 * x / l - w - PI2 * d), f1 = f(v.a, 0), f2 = f(v.b, v.d);
    return FUNDO + ln(0, 100, 800, 100, '#cfc3b6', 2) + linha(x => 100 - f1(x), 0, 800, A, 4) + linha(x => 100 - f2(x), 0, 800, O, 4) + ln(0, 300, 800, 300, '#cfc3b6', 2) + linha(x => 300 - f1(x) - f2(x), 0, 800, R, 6) + tx(20, 34, 'onda 1', 26, 'start', A) + tx(130, 34, 'onda 2', 26, 'start', '#a87400') + tx(20, 200, 'soma das duas', 26, 'start', R) } });

/* Onda que passa para água de outra profundidade: v = √(g·h); f constante; Snell. Águas rasas em relação a λ. */
novo('onda-no-raso', { t: 'A onda chega ao raso', c: [{ id: 'i', l: 'Ângulo de incidência', min: 0, max: 60, s: 1, v: 40, u: '°' }, { id: 'a', l: 'Fundura antes', min: 10, max: 90, s: 5, v: 80, u: 'cm' }, { id: 'b', l: 'Fundura depois', min: 10, max: 90, s: 5, v: 20, u: 'cm' }],
  run: v => { const v1 = Math.sqrt(9.8 * v.a / 100), v2 = Math.sqrt(9.8 * v.b / 100), s = Math.sin(v.i * Math.PI / 180) * v2 / v1, tot = s >= 1, r2 = tot ? 90 : Math.asin(s) * 180 / Math.PI; return { v1, v2, tot, r2, big: tot ? 'reflexão total' : br(r2, 0) + '°', bl: tot ? 'A onda não passa para o outro lado' : 'Ângulo de refração', tex: `Velocidade antes: ${br(v1, 2)} m/s; depois: ${br(v2, 2)} m/s<br>A frequência não muda. O comprimento de onda fica ${br(v2 / v1, 2)} vez o de antes` } },
  draw: (v, r, t) => { const x0 = 400, y0 = 210, L1 = 74, L2 = L1 * r.v2 / r.v1, cor = h => h < 35 ? '#b9dbe8' : h < 65 ? '#8fc3dc' : '#6fa9c9', f = (t * .6) % 1; const id = 'or' + (NID = (NID || 0) + 1); let s = `<defs><clipPath id="${id}a"><rect width="400" height="420"/></clipPath><clipPath id="${id}b"><rect x="400" width="400" height="420"/></clipPath></defs><rect width="400" height="420" fill="${cor(v.a)}"/><rect x="400" width="400" height="420" fill="${cor(v.b)}"/>`;
    const frentes = (ang, L, cl) => { const a = ang * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a); let q = `<g clip-path="url(#${id}${cl})">`; for (let k = -14; k <= 14; k++) { const d = (k + f) * L, cx = x0 + ux * d, cy = y0 + uy * d; q += ln(cx - uy * 700, cy + ux * 700, cx + uy * 700, cy - ux * 700, '#fff', 5) } return q + '</g>' };
    s += frentes(v.i, L1, 'a'); if (!r.tot) s += frentes(r.r2, L2, 'b'); s += ln(400, 0, 400, 420, P, 4) + ln(180, 210, 620, 210, P, 2.5, '8 7');
    const g = d => d * Math.PI / 180; s += seta(400 - 210 * Math.cos(g(v.i)), 210 + 210 * Math.sin(g(v.i)), 400, 210, R, 7) + (r.tot ? seta(400, 210, 400 - 190 * Math.cos(g(v.i)), 210 - 190 * Math.sin(g(v.i)), R, 7) : seta(400, 210, 400 + 200 * Math.cos(g(r.r2)), 210 - 200 * Math.sin(g(r.r2)), R, 7));
    const et = (x, s2, an) => `<rect x="${x}" y="14" width="236" height="40" rx="8" fill="#fff" opacity=".9"/>` + tx(x + 118, 43, s2, 26); return s + et(14, 'fundura: ' + v.a + ' cm') + et(550, 'fundura: ' + v.b + ' cm') } });

/* Soma de três harmônicos, com as três fases iguais. Intensidades relativas. */
novo('receita-do-timbre', { t: 'A receita do timbre', c: [{ id: 'a', l: '1º harmônico (220 Hz)', min: 0, max: 100, s: 5, v: 100, u: '%' }, { id: 'b', l: '2º harmônico (440 Hz)', min: 0, max: 100, s: 5, v: 0, u: '%' }, { id: 'c', l: '3º harmônico (660 Hz)', min: 0, max: 100, s: 5, v: 0, u: '%' }],
  run: v => { const f = v.a > 0 ? 220 : v.b > 0 && v.c > 0 ? 220 : v.b > 0 ? 440 : v.c > 0 ? 660 : 0, n = (v.a > 0) + (v.b > 0) + (v.c > 0); return { f, n, big: f ? f + ' Hz' : 'silêncio', bl: f ? 'Frequência com que o desenho se repete' : 'Nenhum harmônico', tex: n > 1 ? 'Som com vários harmônicos: a forma mudou, mas a altura é dada pela repetição' : n ? 'Som puro: só uma frequência, como o de um diapasão' : 'Aumente algum dos harmônicos' } },
  draw: (v, r) => { const l = 260, y = 220, tot = Math.max(1, (v.a + v.b + v.c) / 100), e = 130 / Math.max(1, tot * .8), f = x => y - e * (v.a * Math.sin(PI2 * x / l) + v.b * Math.sin(2 * PI2 * x / l) + v.c * Math.sin(3 * PI2 * x / l)) / 100;
    let s = FUNDO + ln(0, y, 800, y, '#cfc3b6', 2); for (let i = 0; i < 4; i++) s += ln(10 + i * l, 70, 10 + i * l, 370, '#cfc3b6', 2.5, '6 7');
    return s + linha(x => f(x - 10), 10, 790, r.n > 1 ? R : A, 6, 2) + tx(24, 44, r.n > 1 ? 'som composto' : r.n ? 'som puro' : 'silêncio', 28, 'start', r.n > 1 ? R : A) + tx(140, 404, '1/220 s', 24, 'middle', C) } });

/* Fonte que se move com vf; ouvinte à direita, que pode andar ao encontro dela. Som a 340 m/s. */
novo('frentes-de-onda', { t: 'As frentes de onda espremidas', c: [{ id: 'vf', l: 'Velocidade da fonte', min: 0, max: 510, s: 5, v: 0, u: 'm/s' }, { id: 'vo', l: 'Velocidade do ouvinte', min: 0, max: 40, s: 2, v: 0, u: 'm/s' }, { id: 'f', l: 'Frequência da fonte', min: 100, max: 1000, s: 50, v: 500, u: 'Hz' }],
  run: v => { const M = v.vf / 340, sup = M >= 1, fo = sup ? NaN : v.f * (340 + v.vo) / (340 - v.vf); return { M, sup, fo: sup ? 0 : fo, big: sup ? 'onda de choque' : br(fo, 0) + ' Hz', bl: sup ? 'A fonte alcança o próprio som' : 'Frequência percebida antes de a fonte passar', tex: sup ? `Velocidade da fonte: ${br(M, 2)} vez a do som<br>${M > 1 ? 'Ângulo do cone: sen θ = 340/' + v.vf + ', θ = ' + br(Math.asin(1 / M) * 180 / Math.PI, 0) + '°' : 'As frentes se acumulam bem na frente da fonte'}` : `f′ = f·(v + v<sub>o</sub>)/(v − v<sub>f</sub>)<br>f′ = ${v.f}·${340 + v.vo}/${340 - v.vf} = ${br(fo, 0)} Hz` } },
  draw: (v, r, t) => { const x = r.sup ? 560 : 400, y = 200, D = 46, f = (t * .5) % 1; let s = FUNDO;
    for (let k = 9; k >= 0; k--) { const q = (k + f) * D, cx = x - q * r.M; s += `<circle cx="${n1(cx)}" cy="${y}" r="${n1(q)}" fill="none" stroke="${A}" stroke-width="3.5" opacity="${n1(1 - (k + f) / 11)}"/>` }
    if (r.M > 1) { const a = Math.asin(1 / r.M), L = 700; s += ln(x, y, x - L * Math.cos(a), y - L * Math.sin(a), R, 5) + ln(x, y, x - L * Math.cos(a), y + L * Math.sin(a), R, 5) }
    s += `<circle cx="${x}" cy="${y}" r="13" fill="${R}" stroke="#fff" stroke-width="3"/>` + (v.vf ? seta(x + 16, y, x + 40 + v.vf * .16, y, R, 7) : '');
    s += `<circle cx="744" cy="${y - 26}" r="16" fill="#b9825c" stroke="${P}" stroke-width="3"/><path d="M724 ${y + 46}V${y + 6}Q744 ${y - 14} 764 ${y + 6}V${y + 46}z" fill="${O}" stroke="${P}" stroke-width="3"/>` + (v.vo ? seta(716, y + 66, 716 - 20 - v.vo, y + 66, P, 6) : '');
    return s + tx(744, y + 100, 'ouvinte', 24) + tx(24, 44, r.sup ? 'fonte tão rápida quanto o som, ou mais' : v.vf ? 'na frente: frentes espremidas' : 'fonte parada', 26, 'start', C) + tx(24, 398, v.vf && !r.sup ? 'atrás: frentes afastadas' : '', 26, 'start', C) } });
}
