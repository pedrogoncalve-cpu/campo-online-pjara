/* Experimentos novos da unidade de Hidrostática e fluidos (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−').replace(/\./g, '\u202f'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

/* Força sobre uma base apoiada em solo mole. O limite de 50 kPa e o quanto afunda são ilustrativos; p = F/A é exata. */
novo('forca-e-area', { t: 'Do que depende a pressão: força e área', c: [{ id: 'F', l: 'Força sobre a base', min: 100, max: 1000, s: 50, v: 600, u: 'N' }, { id: 'A', l: 'Área da base', min: 10, max: 400, s: 5, v: 40, u: 'cm²' }],
  run: v => { const p = v.F / v.A * 10, af = p > 50 + 1e-9; return { p, af, big: br(p, 0) + ' kPa', bl: af ? 'Pressão: a base afunda' : 'Pressão: o solo aguenta', tex: `p = F/A = ${br(v.F, 0)} N / ${br(v.A / 1e4, 4)} m²<br>Limite deste solo no modelo: 50 kPa` } },
  draw: (v, r) => { const w = Math.sqrt(v.A) * 14, s = r.af ? Math.min(118, 14 + 26 * Math.log2(r.p / 50)) : 0, g = 262, y = g + s, h = 40 + v.F * .07, x = 400;
    return FUNDO + `<path d="M0 420V${g}H${n1(x - w / 2 - 3)}V${n1(y)}H${n1(x + w / 2 + 3)}V${g}H800V420z" fill="#b98f5e" stroke="${P}" stroke-width="2.5"/>`
      + `<rect x="${n1(x - w / 2)}" y="${n1(y - 16)}" width="${n1(w)}" height="16" fill="#8b949c" stroke="${P}" stroke-width="2.5"/><rect x="${x - 13}" y="${n1(y - 126)}" width="26" height="110" fill="#c79a5b" stroke="${P}" stroke-width="2.5"/><rect x="${x - 55}" y="${n1(y - 126 - h)}" width="110" height="${n1(h)}" rx="8" fill="${O}" stroke="${P}" stroke-width="2.5"/>`
      + tx(x, y - 126 - h / 2 + 9, br(v.F, 0) + ' N', 26) + (() => { let a = ''; const n = Math.max(2, Math.round(w / 34)), e = Math.min(52, 10 + r.p * .22); for (let i = 0; i < n; i++) { const X = x - w / 2 + w * (i + .5) / n; if (y + 6 + e < 418) a += seta(X, y + 4, X, y + 6 + e, R, 4) } return a })()
      + tx(40, 50, r.af ? 'afunda' : 'não afunda', 30, 'start', r.af ? R : P) + tx(40, 86, 'área: ' + br(v.A, 0) + ' cm²', 26, 'start', C) + tx(40, 300, 'solo mole', 26, 'start', '#fff') } });

/* Mergulho: p = p0 + ρ·g·h, com ρ constante e g = 9,8. */
novo('mergulho-no-acude', { t: 'A pressão no mergulho', c: [{ id: 'h', l: 'Profundidade', min: 0, max: 40, s: .5, v: 5, u: 'm' }, { id: 'd', l: 'Água', opts: [[1000, 'Doce (açude)'], [1025, 'Salgada (mar)']], v: 1000 }, { id: 'p0', l: 'Pressão do ar', opts: [[101, 'Nível do mar: 101 kPa'], [70, 'Montanha: 70 kPa']], v: 101 }],
  run: v => { const pl = v.d * 9.8 * v.h / 1000, p = v.p0 + pl; return { pl, p, big: br(p, 0) + ' kPa', bl: 'Pressão total sobre o mergulhador', tex: `Só da água: ${br(v.d, 0)} · 9,8 · ${br(v.h, 1)} = ${br(pl, 0)} kPa<br>p = ${v.p0} + ${br(pl, 0)} = ${br(p, 0)} kPa` } },
  draw: (v, r) => { const y0 = 76, y = y0 + v.h * 7.4, e = .55, b = 400, X = 590;
    let s = FUNDO + `<rect x="0" y="${y0}" width="470" height="344" fill="${v.d > 1010 ? '#6fa9c9' : '#8fc3dc'}"/>` + ln(0, y0, 470, y0, A, 4);
    for (let i = 10; i <= 40; i += 10) s += ln(0, y0 + i * 7.4, 24, y0 + i * 7.4, P, 3) + tx(32, y0 + i * 7.4 + 8, i + ' m', 24, 'start');
    s += `<g transform="translate(250 ${n1(y + 14)})"><ellipse cx="0" cy="0" rx="44" ry="13" fill="#24323c"/><circle cx="54" cy="-2" r="13" fill="#b9825c" stroke="${P}" stroke-width="2"/><rect x="-26" y="-25" width="46" height="13" rx="6" fill="${O}" stroke="${P}" stroke-width="2"/><path d="M-42 0L-84 -9M-42 3L-84 13" stroke="#24323c" stroke-width="9" stroke-linecap="round"/></g>`;
    if (v.h > 2) s += seta(400, y0 + 2, 400, y + 12, R, 4) + tx(410, y0 + v.h * 3.7 + 14, 'h', 28, 'start', R);
    return s + tx(30, 44, 'ar', 26, 'start', C) + `<rect x="${X}" y="${n1(b - v.p0 * e)}" width="90" height="${n1(v.p0 * e)}" fill="${O}" stroke="${P}" stroke-width="2.5"/><rect x="${X}" y="${n1(b - r.p * e)}" width="90" height="${n1(r.pl * e)}" fill="${A}" stroke="${P}" stroke-width="2.5"/>` + tx(X + 100, b - v.p0 * e / 2 + 8, 'ar', 26, 'start') + (r.pl > 40 ? tx(X + 100, b - (v.p0 + r.pl / 2) * e + 8, 'água', 26, 'start', A) : '') + tx(X + 45, b - r.p * e - 14, br(r.p, 0) + ' kPa', 28) } });

/* Recipiente fechado com êmbolo e três medidores (0, 1 e 2 m abaixo do êmbolo). Pressões acima da atmosférica; êmbolo leve e sem atrito. */
novo('embolo-e-medidores', { t: 'O êmbolo e os três medidores', c: [{ id: 'F', l: 'Força no êmbolo', min: 0, max: 400, s: 10, v: 0, u: 'N' }, { id: 'A', l: 'Área do êmbolo', min: 50, max: 200, s: 10, v: 100, u: 'cm²' }],
  run: v => { const d = v.F / v.A * 10, m = [0, 9.8, 19.6].map(x => x + d); return { d, a: m[0], b: m[1], c: m[2], big: '+' + br(d, 1) + ' kPa', bl: 'Acréscimo em todos os medidores', tex: `Δp = F/A = ${br(v.F, 0)} N / ${br(v.A / 1e4, 3)} m²<br>Δp = ${br(d, 1)} kPa, igual em cima, no meio e embaixo` } },
  draw: (v, r) => { const w = 90 + v.A * .7, x = 210, y0 = 150, H = 230;
    let s = FUNDO + `<path d="M${n1(x - w / 2)} ${y0 - 40}V${y0 + H}H${n1(x + w / 2)}V${y0 - 40}" fill="none" stroke="${P}" stroke-width="7"/><rect x="${n1(x - w / 2 + 3)}" y="${y0}" width="${n1(w - 6)}" height="${H - 3}" fill="#8fc3dc"/><rect x="${n1(x - w / 2 + 4)}" y="${y0 - 18}" width="${n1(w - 8)}" height="18" fill="#8b949c" stroke="${P}" stroke-width="2.5"/>`;
    if (v.F > 0) s += seta(x, y0 - 34 - v.F * .2, x, y0 - 20, R, 8); s += tx(x + 22, y0 - 64, br(v.F, 0) + ' N', 28, 'start', R);
    [['0 m', r.a, 0], ['1 m', r.b, 1], ['2 m', r.c, 2]].forEach(([n, p, i]) => { const Y = y0 + 14 + i * 98; s += ln(x + w / 2, Y, 400, Y, C, 5) + `<circle cx="432" cy="${Y}" r="32" fill="#fff" stroke="${P}" stroke-width="3.5"/>`; const a = (-120 + Math.min(240, p * 2.4)) * Math.PI / 180; s += ln(432, Y, 432 + 25 * Math.sin(a), Y - 25 * Math.cos(a), R, 5) + tx(480, Y + 10, br(p, 1) + ' kPa', 28, 'start') + tx(650, Y + 10, n, 26, 'start', C) });
    return s + tx(480, 74, 'pressão', 26, 'start', C) + tx(650, 74, 'prof.', 26, 'start', C) } });

/* Bloco maciço pendurado em um dinamômetro e mergulhado aos poucos. T = m·g − ρ·V_sub·g. */
novo('pedra-no-dinamometro', { t: 'O peso aparente dentro da água', c: [{ id: 'm', l: 'Bloco', opts: [[2700, 'Granito'], [7860, 'Ferro'], [11300, 'Chumbo']], v: 2700 }, { id: 'V', l: 'Volume do bloco', min: 1, max: 8, s: .5, v: 4, u: 'L' }, { id: 's', l: 'Parte mergulhada', min: 0, max: 100, s: 5, v: 0, u: '%' }, { id: 'l', l: 'Líquido', opts: [[1000, 'Água doce'], [1025, 'Água do mar'], [1260, 'Glicerina']], v: 1000 }],
  run: v => { const W = v.m * v.V / 1000 * 9.8, E = v.l * v.V * v.s / 1e5 * 9.8, T = W - E; return { W, E, T, big: br(T, 0) + ' N', bl: 'Leitura do dinamômetro', tex: `Peso: ${br(v.m * v.V / 1000, 1)} kg · 9,8 = ${br(W, 0)} N<br>Empuxo: ${br(v.l, 0)} · ${br(v.V * v.s / 1e5, 4)} · 9,8 = ${br(E, 1)} N` } },
  draw: (v, r) => { const a = 48 * Math.cbrt(v.V), x = 260, wl = 250, y = wl - a + a * v.s / 100, f = 110 / Math.max(r.W, 60);
    let s = FUNDO + `<rect x="120" y="${wl}" width="280" height="150" fill="${v.l > 1200 ? '#e3d6a5' : '#8fc3dc'}"/><path d="M118 220V402H402V220" fill="none" stroke="${P}" stroke-width="6"/>` + ln(150, 14, 370, 14, P, 8) + ln(x, 14, x, y, C, 3) + `<rect x="${x - 17}" y="28" width="34" height="78" rx="7" fill="#fff" stroke="${P}" stroke-width="3"/>` + ln(x - 10, 46 + r.T / r.W * 44, x + 10, 46 + r.T / r.W * 44, R, 5)
      + `<rect x="${n1(x - a / 2)}" y="${n1(y)}" width="${n1(a)}" height="${n1(a)}" rx="5" fill="${v.m < 3000 ? '#a9a29b' : v.m < 9000 ? '#6d7780' : '#4b5560'}" stroke="${P}" stroke-width="2.5"/>`;
    s += tx(x + 32, 76, br(r.T, 0) + ' N', 28, 'start');
    const X = 590, Y = 215; s += `<rect x="${X - 26}" y="${Y - 26}" width="52" height="52" rx="4" fill="#a9a29b" stroke="${P}" stroke-width="2.5"/>` + seta(X, Y + 26, X, Y + 30 + r.W * f, R) + tx(X + 18, Y + 60 + r.W * f * .5, 'peso', 26, 'start', R) + seta(X - 14, Y - 26, X - 14, Y - 30 - r.T * f, C) + tx(X - 30, Y - 50, 'fio', 26, 'end', C) + (r.E * f > 6 ? seta(X + 14, Y - 26, X + 14, Y - 28 - r.E * f, A) + tx(X + 32, Y - 50, 'empuxo', 26, 'start', A) : '');
    return s } });

/* Cano horizontal que estreita: continuidade + Bernoulli sem atrito. Entrada com 100 kPa acima da atmosfera. */
novo('cano-que-estreita', { t: 'O cano que estreita', c: [{ id: 'Q', l: 'Vazão', min: 10, max: 90, s: 5, v: 40, u: 'L/min' }, { id: 'D', l: 'Diâmetro da parte larga', min: 30, max: 60, s: 5, v: 40, u: 'mm' }, { id: 'd', l: 'Diâmetro da parte estreita', min: 15, max: 30, s: 1, v: 25, u: 'mm' }],
  run: v => { const q = v.Q / 6e4, A1 = Math.PI * (v.D / 2e3) ** 2, A2 = Math.PI * (v.d / 2e3) ** 2, v1 = q / A1, v2 = q / A2, p2 = 100 - .5 * (v2 * v2 - v1 * v1); return { v1, v2, p2, big: br(v2, 1) + ' m/s', bl: 'Velocidade na parte estreita', tex: `Parte larga: ${br(v1, 2)} m/s e 100 kPa<br>Parte estreita: ${br(v2, 2)} m/s e ${br(p2, 1)} kPa` } },
  draw: (v, r, t, k) => { const y = 290, q = 2.1, a = v.D * q / 2, b = v.d * q / 2, x1 = 380, x2 = 450;
    let s = FUNDO + `<path d="M0 ${y - a}H${x1}L${x2} ${y - b}H800V${y + b}H${x2}L${x1} ${y + a}H0z" fill="#8fc3dc" stroke="${P}" stroke-width="4"/>`;
    /* gotas igualmente espaçadas em volume: ficam mais longe umas das outras no trecho estreito */
    const S1 = v.D * v.D, S2 = v.d * v.d, V1 = 415 * S1, VT = V1 + 385 * S2, n = 14, passo = VT / n, des = (r.v1 * 60 * S1 * t) % passo;
    for (let i = 0; i < n; i++) { const V = i * passo + des, x = V < V1 ? V / S1 : 415 + (V - V1) / S2, l = i % 3 - 1, m = x < x1 ? a : x > x2 ? b : a + (b - a) * (x - x1) / (x2 - x1); s += `<circle cx="${n1(x)}" cy="${n1(y + l * m * .55)}" r="6" fill="${A}"/>` }
    [[170, 100, a, r.v1], [630, r.p2, b, r.v2]].forEach(([x, p, m, u]) => { s += `<rect x="${x - 16}" y="${n1(y - m - 4 - 110)}" width="32" height="110" fill="#fff" stroke="${P}" stroke-width="3"/><rect x="${x - 14}" y="${n1(y - m - 4 - p * 1.06)}" width="28" height="${n1(p * 1.06)}" fill="${R}"/>` + tx(x + 28, y - m - 60, br(p, 1) + ' kPa', 26, 'start', R) + tx(x, y + a + 44, br(u, 1) + ' m/s', 28, 'middle', A) });
    return s + tx(30, 44, 'pressão em vermelho, velocidade em azul', 26, 'start', C) } });

/* Reservatório aberto com furo: v = √(2g·h) e alcance x = 2√(h·y), sem perdas nem resistência do ar. */
novo('furo-na-caixa', { t: 'O furo na caixa-d’água', c: [{ id: 'H', l: 'Nível da água', min: .6, max: 2, s: .1, v: 1.6, u: 'm' }, { id: 'y', l: 'Altura do furo', min: .1, max: 1.9, s: .05, v: .3, u: 'm' }],
  run: v => { const h = v.H - v.y, seco = h <= 1e-9, u = seco ? 0 : Math.sqrt(19.6 * h), x = seco ? 0 : 2 * Math.sqrt(h * v.y); return { h: Math.max(h, 0), u, x, seco, big: seco ? 'não sai água' : br(u, 1) + ' m/s', bl: seco ? 'O furo está acima do nível' : 'Velocidade da água no furo', tex: seco ? 'Sem coluna de água acima do furo, não há jato' : `v = √(2 · 9,8 · ${br(h, 2)}) = ${br(u, 1)} m/s<br>O jato cai a ${br(x, 2)} m da caixa` } },
  draw: (v, r) => { const q = 165, g = 380, x0 = 240, Y = z => g - z * q; let j = '';
    if (!r.seco) { for (let i = 0; i <= 20; i++) { const X = r.x * i / 20, T = X / r.u; j += (i ? 'L' : 'M') + n1(x0 + X * q) + ' ' + n1(Y(v.y - 4.9 * T * T)) } }
    return FUNDO + `<rect y="${g}" width="800" height="40" fill="#cdbd9f"/><rect x="90" y="${n1(Y(v.H))}" width="150" height="${n1(v.H * q)}" fill="#8fc3dc"/><path d="M90 ${Y(2.1)}V${g}H240V${Y(2.1)}" fill="none" stroke="${P}" stroke-width="6"/>` + (j ? `<path d="${j}" fill="none" stroke="${A}" stroke-width="9" stroke-linecap="round"/>` : '') + `<circle cx="240" cy="${n1(Y(v.y))}" r="7" fill="#fff" stroke="${P}" stroke-width="3"/>`
      + (r.h > .12 ? seta(66, Y(v.H), 66, Y(v.y), R, 4) + tx(54, Y(v.y + r.h / 2) + 8, 'h', 28, 'end', R) : '') + (r.seco ? '' : seta(x0 + 6, 404, x0 + Math.max(r.x * q, 26), 404, P, 4) + tx(x0 + r.x * q + 14, 412, br(r.x, 2) + ' m', 26, 'start')) + tx(560, 60, 'nível: ' + br(v.H, 1) + ' m', 26, 'start', A) + tx(560, 96, 'furo: ' + br(v.y, 2) + ' m', 26, 'start') } });

/* Vento sobre o telhado: Δp = ½·ρ·v² (ar parado e em pressão normal dentro da casa). Modelo de primeira aproximação. */
novo('vento-no-telhado', { t: 'O vento no telhado', c: [{ id: 'v', l: 'Vento sobre o telhado', min: 0, max: 150, s: 5, v: 40, u: 'km/h' }, { id: 'A', l: 'Área do telhado', min: 20, max: 120, s: 10, v: 60, u: 'm²' }, { id: 'm', l: 'Cobertura', opts: [[6, 'Metálica: 6 kg/m²'], [18, 'Fibrocimento: 18 kg/m²'], [50, 'Cerâmica: 50 kg/m²']], v: 18 }],
  run: v => { const u = v.v / 3.6, d = .6 * u * u, E = d * v.A, W = v.m * 9.8 * v.A, sai = E > W; return { d, E, W, sai, big: br(E / 1000, 1) + ' kN', bl: sai ? 'Força para cima: vence o peso' : 'Força para cima: menor que o peso', tex: `Δp = ½ · 1,2 · ${br(u, 1)}² = ${br(d, 0)} Pa<br>Peso da cobertura: ${br(W / 1000, 1)} kN` } },
  draw: (v, r, t, k) => { const L = 150 + v.A * 1.9, x = 400, y = 262, up = r.sai ? 34 : 0, a = x - L / 2, b = x + L / 2, f = 74 / Math.max(r.E, r.W);
    let s = FUNDO + `<rect y="380" width="800" height="40" fill="#cdbd9f"/><rect x="${n1(a + 18)}" y="${y}" width="${n1(L - 36)}" height="118" fill="#f3dfc0" stroke="${P}" stroke-width="3"/>`;
    for (let i = 0; i < 3; i++) { const e = y - 24 - i * 34, h = y - 106 - up - i * 20, c = `M10 ${e}C${n1(a - 10)} ${e} ${n1(a + 40)} ${h} ${x} ${h}S${n1(b + 10)} ${e} 790 ${e}`; if (v.v > 0) s += `<path d="${c}" fill="none" stroke="${A}" stroke-width="4" stroke-dasharray="26 14" stroke-dashoffset="${n1(-(t * (30 + v.v * 2.4)) % 40)}"/>` }
    s += `<path d="M${n1(a)} ${y - up}L${x} ${y - 84 - up}L${n1(b)} ${y - up}z" fill="${r.sai ? '#e08a72' : '#b5583a'}" stroke="${P}" stroke-width="3"/>`;
    s += (r.E > 0 ? seta(x - 20, y - 6 - up, x - 20, y - 8 - up - r.E * f, O, 7) : '') + seta(x + 20, y - 46 - up, x + 20, y - 44 - up + r.W * f, P, 7);
    return s + tx(30, 44, v.v > 0 ? 'vento: ' + br(v.v, 0) + ' km/h' : 'sem vento', 28, 'start', A) + tx(770, 44, r.sai ? 'o telhado levanta' : 'o telhado fica', 28, 'end', r.sai ? R : P) + tx(x, 340, 'ar parado', 26, 'middle', C) } });
}
