/* Experimentos novos da unidade de Óptica geométrica (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−').replace(/\./g, '\u202f'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

const ang = (x, y, L, g) => [x + L * Math.sin(g * Math.PI / 180), y - L * Math.cos(g * Math.PI / 180)];

/* Fonte extensa, objeto opaco e tela a 200 cm da fonte. Semelhança de triângulos: sombra = O + (O − S)·b/a; contorno da penumbra = O + (O + S)·b/a. */
novo('sombra-e-penumbra', { t: 'Sombra, penumbra e eclipses', c: [{ id: 'S', l: 'Tamanho da fonte de luz', min: 0, max: 20, s: 1, v: 4, u: 'cm' }, { id: 'O', l: 'Tamanho do objeto', min: 4, max: 16, s: 1, v: 10, u: 'cm' }, { id: 'a', l: 'Distância da fonte ao objeto', min: 80, max: 160, s: 5, v: 100, u: 'cm' }],
  run: v => { const b = 200 - v.a, U = v.O + (v.O - v.S) * b / v.a, X = v.O + (v.O + v.S) * b / v.a, pen = (X - Math.abs(U)) / 2; return { b, U, X, pen, big: U > 1e-9 ? br(U, 1) + ' cm' : 'não há', bl: 'Sombra total na tela', tex: `Fonte a ${br(v.a, 0)} cm do objeto; tela a ${br(b, 0)} cm dele<br>${v.S === 0 ? 'Fonte pontual: sombra de contorno nítido, sem penumbra' : `Com a penumbra: ${br(X, 1)} cm`}` } },
  draw: (v, r) => { const q = 5, xf = 50, xt = 650, e = (xt - xf) / 200, xo = xf + v.a * e, y = 215, s = v.S * q / 2, o = v.O * q / 2, u = r.U * q / 2, p = r.X * q / 2;
    let f = '<rect width="800" height="420" fill="#2b2624"/>';
    const poli = (a, c) => `<path d="M${a.map(z => n1(z[0]) + ' ' + n1(z[1])).join('L')}z" fill="${c}"/>`;
    f += poli([[xf, y - s], [xt, y - 190], [xt, y + 190], [xf, y + s]], '#6b5f3a') + poli([[xo, y - o], [xt, y - p], [xt, y + p], [xo, y + o]], '#453d2c');
    if (r.U > 0) f += poli([[xo, y - o], [xt, y - u], [xt, y + u], [xo, y + o]], '#0c0a09'); else f += poli([[xo, y - o], [xo + (xt - xo) * v.O / (v.O - r.U), y], [xo, y + o]], '#0c0a09');
    f += ln(xf, y - s, xt, y + (r.U > 0 ? p : p), O, 2, '7 5') + ln(xf, y + s, xt, y - p, O, 2, '7 5');
    f += `<rect x="${xt}" y="20" width="26" height="390" fill="#fff3c4"/><rect x="${xt}" y="${n1(y - p)}" width="26" height="${n1(2 * p)}" fill="#8d8264"/>` + (r.U > 0 ? `<rect x="${xt}" y="${n1(y - u)}" width="26" height="${n1(2 * u)}" fill="#0c0a09"/>` : '');
    f += `<ellipse cx="${xf}" cy="${y}" rx="${n1(Math.max(7, s * .5))}" ry="${n1(Math.max(7, s))}" fill="#ffd94a"/><ellipse cx="${n1(xo)}" cy="${y}" rx="${n1(o * .45)}" ry="${n1(o)}" fill="#8b949c" stroke="#fff" stroke-width="2"/>`;
    const W = '#fff'; return f + tx(24, 398, 'fonte', 24, 'start', W) + tx(xo, 398, 'objeto', 24, 'middle', W) + tx(686, 44, 'tela', 24, 'start', W) + (r.U > 0 ? tx(686, y + 8, 'sombra', 22, 'start', W) : tx(686, y + 8, 'anel', 22, 'start', W)) + (r.pen * q > 24 ? tx(686, y - (p + Math.abs(u)) / 2 + 8, 'penumbra', 22, 'start', O) : '') + tx(24, 40, r.U > 0 ? 'há sombra total na tela' : 'a sombra termina antes da tela', 26, 'start', W) } });

/* Raio fixo e espelho plano que gira de g: a incidência passa a i + g e o raio refletido gira 2g. */
novo('espelho-que-gira', { t: 'O raio no espelho que gira', c: [{ id: 'i', l: 'Ângulo do raio com a vertical', min: 0, max: 55, s: 1, v: 30, u: '°' }, { id: 'g', l: 'Giro do espelho', min: 0, max: 15, s: 1, v: 0, u: '°' }],
  run: v => { const a = v.i + v.g; return { a, giro: 2 * v.g, big: a + '°', bl: 'Ângulo de incidência = ângulo de reflexão', tex: `Incidência, medida a partir da normal: ${v.i}° + ${v.g}° = ${a}°<br>O raio refletido girou ${2 * v.g}°` } },
  draw: (v, r) => { const x = 400, y = 330, L = 290, [ix, iy] = ang(x, y, L, -v.i), [rx, ry] = ang(x, y, L, v.i + 2 * v.g), [nx, ny] = ang(x, y, 250, v.g), [ox, oy] = ang(x, y, L, v.i), m = (R0, a, b, c) => { const [p, q] = ang(x, y, R0, a), [s, t] = ang(x, y, R0, b); return b - a < 1 ? '' : `<path d="M${n1(p)} ${n1(q)}A${R0} ${R0} 0 0 1 ${n1(s)} ${n1(t)}" fill="none" stroke="${c}" stroke-width="4"/>` };
    let s = FUNDO + `<g transform="rotate(${v.g} ${x} ${y})"><rect x="180" y="${y}" width="440" height="16" fill="#8fc3dc" stroke="${P}" stroke-width="2.5"/>` + Array.from({ length: 15 }, (_, k) => ln(192 + k * 29, y + 30, 206 + k * 29, y + 17, C, 2)).join('') + '</g>' + ln(x, y, nx, ny, C, 3, '9 7') + tx(nx + (v.g ? 8 : 0), ny - 8, 'normal', 24, v.g ? 'start' : 'middle', C);
    if (v.g) s += ln(x, y, ox, oy, '#c9a9a4', 4, '6 7');
    s += ln(ix, iy, x, y, R, 5) + seta(ix, iy, (ix + x) / 2, (iy + y) / 2, R, 5) + seta(x, y, rx, ry, A, 5) + m(80, -v.i, v.g, R) + m(94, v.g, v.i + 2 * v.g, A);
    return s + tx(30, 46, 'raio incidente', 26, 'start', R) + tx(770, 46, 'raio refletido', 26, 'end', A) + tx(30, 82, r.a + '°', 30, 'start', R) + tx(770, 82, r.a + '°', 30, 'end', A) } });

/* Dois espelhos planos em ângulo, objeto na bissetriz: N = 360°/α − 1. */
novo('dois-espelhos', { t: 'Dois espelhos, muitas imagens', c: [{ id: 'a', l: 'Ângulo entre os espelhos', opts: [[120, '120°'], [90, '90°'], [72, '72°'], [60, '60°'], [45, '45°'], [30, '30°']], v: 90 }],
  run: v => { const N = 360 / v.a - 1; return { N, big: N + ' imagens', bl: 'Além do próprio objeto', tex: `N = 360°/${v.a}° − 1 = ${N}` } },
  draw: (v, r) => { const x = 400, y = 212, H = 150; let s = FUNDO + `<circle cx="${x}" cy="${y}" r="${H}" fill="none" stroke="#cfc3b6" stroke-width="2.5" stroke-dasharray="6 7"/>`;
    for (let k = 0; k <= r.N; k++) { const a = 180 + k * v.a, [px, py] = ang(x, y, H, a), im = k > 0; s += `<g transform="translate(${n1(px)} ${n1(py)}) rotate(${a}) scale(${Math.min(k, r.N + 1 - k) % 2 ? -1 : 1} 1)" opacity="${im ? .55 : 1}"><path d="M0 -26L15 18H-15z" fill="${im ? A : R}" stroke="${P}" stroke-width="2.5"/><circle cx="15" cy="0" r="6" fill="${O}" stroke="${P}" stroke-width="2"/></g>` }
    [-1, 1].forEach(z => { const [mx, my] = ang(x, y, 205, 180 + z * v.a / 2); s += ln(x, y, mx, my, '#8fc3dc', 12) + ln(x, y, mx, my, P, 2) });
    return s + tx(30, 48, 'visto de cima', 26, 'start', C) + tx(30, 380, 'vermelho: objeto', 26, 'start', R) + tx(770, 380, 'azul: imagens', 26, 'end', A) + tx(770, 48, 'ângulo: ' + v.a + '°', 26, 'end') } });

/* Construção de imagens com raios próximos do eixo. p em cm; f < 0 para espelho convexo e lente divergente. */
const conj = (f, p) => { const d = 1 / f - 1 / p; return Math.abs(d) < 1e-9 ? Infinity : 1 / d };
const tipo = (pl, A) => !isFinite(pl) ? 'não se forma' : (pl > 0 ? 'real, invertida' : 'virtual, direita') + (Math.abs(Math.abs(A) - 1) < .01 ? ', igual' : Math.abs(A) > 1 ? ', maior' : ', menor');
const cont = (pl, A, f, p) => isFinite(pl) ? `1/p′ = 1/(${br(f, 0)}) − 1/${br(p, 0)}, logo p′ = ${br(pl, 1)} cm<br>A = −p′/p = ${br(A, 2)}`.replace('1/(' + br(Math.abs(f), 0) + ')', '1/' + br(Math.abs(f), 0)) : 'Objeto no foco: os raios saem paralelos e não se encontram';
const obj = (x, y, h, c, d) => ln(x, y, x, y - h + Math.sign(h) * 10, c, 7, d) + `<path d="M${n1(x)} ${n1(y - h)}l-10 ${h > 0 ? 17 : -17}h20z" fill="${c}"/>`;
/* sentido z: +1 a luz segue para a direita (lente), −1 volta para a esquerda (espelho) */
const raios = (x0, y, xo, h, xi, hi, z, fx) => { let s = ''; [[h, O], [0, '#2e8b57']].forEach(([hp, c]) => { const y1 = y - hp; s += ln(xo, y - h, x0, y1, c, 4); if (xi === null) { const m = z * h / (x0 - xo), X = z > 0 ? 800 : 0; s += ln(x0, y1, X, y1 + m * (X - x0), c, 4) } else { const real = (xi - x0) * z > 0, m = (y - hi - y1) / (xi - x0), X = z > 0 ? 800 : 0; s += ln(x0, y1, X, y1 + m * (X - x0), c, 4); if (!real) s += ln(x0, y1, xi, y - hi, c, 2.5, '7 6') } }); return s };

novo('imagem-no-espelho-curvo', { t: 'Construa a imagem no espelho curvo', c: [{ id: 't', l: 'Espelho', opts: [[1, 'Côncavo'], [-1, 'Convexo']], v: 1 }, { id: 'f', l: 'Distância focal', min: 10, max: 30, s: 5, v: 20, u: 'cm' }, { id: 'p', l: 'Distância do objeto', min: 5, max: 85, s: 1, v: 60, u: 'cm' }],
  run: v => { const f = v.t * v.f, pl = conj(f, v.p), A = isFinite(pl) ? -pl / v.p : Infinity; return { pl, A, big: isFinite(pl) ? br(Math.abs(A), 2) + '×' : 'sem imagem', bl: isFinite(pl) ? 'Imagem ' + tipo(pl, A) : 'Objeto no foco', tex: cont(pl, A, f, v.p) } },
  draw: (v, r) => { const q = 6, x0 = 570, y = 215, h = 56, X = p => x0 - p * q, xo = X(v.p), ok = isFinite(r.pl), xi = ok ? X(r.pl) : null, hi = ok ? h * r.A : 0, b = v.t > 0 ? -34 : 34;
    let s = FUNDO + ln(0, y, 800, y, C, 2) + raios(x0, y, xo, h, xi, hi, -1);
    s += `<path d="M${x0 + b} 45Q${x0 - b * .9} ${y} ${x0 + b} 385" fill="none" stroke="${A}" stroke-width="9"/><path d="M${x0 + b + 8} 45Q${x0 - b * .9 + 8} ${y} ${x0 + b + 8} 385" fill="none" stroke="${P}" stroke-width="2"/>`;
    [['F', v.t * v.f], ['C', 2 * v.t * v.f]].forEach(([n, d]) => { s += `<circle cx="${X(d)}" cy="${y}" r="6" fill="${P}"/>` + tx(X(d), y + 34, n, 26) });
    s += obj(xo, y, h, R) + (ok ? obj(xi, y, Math.max(-400, Math.min(400, hi)), A, r.pl > 0 ? '' : '9 6') : '');
    return s + tx(24, 40, 'objeto', 26, 'start', R) + tx(150, 40, ok ? (xi < 0 || xi > 800 || Math.abs(hi) > 200 ? 'imagem fora da cena' : 'imagem') : '', 26, 'start', A) } });

novo('imagem-na-lente', { t: 'Construa a imagem na lente', c: [{ id: 't', l: 'Lente', opts: [[1, 'Convergente'], [-1, 'Divergente']], v: 1 }, { id: 'f', l: 'Distância focal', min: 10, max: 30, s: 5, v: 15, u: 'cm' }, { id: 'p', l: 'Distância do objeto', min: 5, max: 70, s: 1, v: 45, u: 'cm' }],
  run: v => { const f = v.t * v.f, pl = conj(f, v.p), A = isFinite(pl) ? -pl / v.p : Infinity; return { pl, A, big: isFinite(pl) ? br(Math.abs(A), 2) + '×' : 'sem imagem', bl: isFinite(pl) ? 'Imagem ' + tipo(pl, A) : 'Objeto no foco', tex: cont(pl, A, f, v.p) } },
  draw: (v, r) => { const q = 5.4, x0 = 400, y = 215, h = 56, xo = x0 - v.p * q, ok = isFinite(r.pl), xi = ok ? x0 + r.pl * q : null, hi = ok ? h * r.A : 0;
    let s = FUNDO + ln(0, y, 800, y, C, 2);
    s += (v.t > 0 ? `<path d="M400 60Q442 ${y} 400 370Q358 ${y} 400 60z"` : `<path d="M376 60H424Q396 ${y} 424 370H376Q404 ${y} 376 60z"`) + ` fill="#bfe0ee" stroke="${A}" stroke-width="3"/>` + raios(x0, y, xo, h, xi, hi, 1);
    [-2, -1, 1, 2].forEach(k => { const X = x0 + k * v.f * q; if (X > 12 && X < 788) s += `<circle cx="${n1(X)}" cy="${y}" r="6" fill="${P}"/>` + tx(X, y + 34, Math.abs(k) > 1 ? '2F' : 'F', 26) });
    s += obj(xo, y, h, R) + (ok ? obj(xi, y, Math.max(-400, Math.min(400, hi)), A, r.pl > 0 ? '' : '9 6') : '');
    return s + tx(24, 40, 'objeto', 26, 'start', R) + tx(150, 40, ok ? (xi < 0 || xi > 800 || Math.abs(hi) > 200 ? 'imagem fora da cena' : 'imagem') : '', 26, 'start', A) } });

/* Luz que tenta sair de um meio transparente para o ar: Snell e ângulo limite. A espessura dos raios é só ilustrativa. */
novo('reflexao-total', { t: 'Reflexão total', c: [{ id: 'n', l: 'Meio de onde a luz vem', opts: [[1.33, 'Água (1,33)'], [1.5, 'Vidro (1,50)'], [2.42, 'Diamante (2,42)']], v: 1.33 }, { id: 'i', l: 'Ângulo de incidência', min: 0, max: 85, s: 1, v: 30, u: '°' }],
  run: v => { const lim = Math.asin(1 / v.n) * 180 / Math.PI, s = v.n * Math.sin(v.i * Math.PI / 180), tot = s >= 1, r2 = tot ? 90 : Math.asin(s) * 180 / Math.PI; return { lim, tot, r2, big: tot ? 'reflexão total' : br(r2, 0) + '°', bl: tot ? 'Nenhuma luz sai para o ar' : 'Ângulo de refração no ar', tex: `${br(v.n, 2)} · sen ${v.i}° = ${br(s, 2)}${tot ? ', maior que 1: não há refração' : ''}<br>Ângulo limite: ${br(lim, 1)}°` } },
  draw: (v, r) => { const x = 400, y = 190, [ix, iy] = ang(x, y, 260, 180 + v.i), [fx, fy] = ang(x, y, 260, 180 - v.i), [tx2, ty] = ang(x, y, 175, r.r2);
    const cor = v.n < 1.4 ? '#8fc3dc' : v.n < 2 ? '#cfe6e2' : '#d9d4ee';
    let s = FUNDO + `<rect y="${y}" width="800" height="230" fill="${cor}"/>` + ln(0, y, 800, y, P, 3) + ln(x, 20, x, 400, C, 2.5, '8 7');
    s += ln(ix, iy, x, y, R, 7) + seta(ix, iy, (ix + x) / 2, (iy + y) / 2, R, 7) + seta(x, y, fx, fy, R, r.tot ? 7 : 2.5) + (r.tot ? '' : seta(x, y, tx2, ty, R, 6));
    return s + tx(24, 44, 'ar', 26, 'start', C) + tx(24, 392, v.n < 1.4 ? 'água' : v.n < 2 ? 'vidro' : 'diamante', 26, 'start') + tx(776, 392, r.tot ? 'tudo volta' : 'uma parte volta', 26, 'end') + tx(776, 44, r.tot ? 'nada sai' : 'sai a ' + br(r.r2, 0) + '°', 28, 'end', r.tot ? R : P) + tx(392, 372, v.i + '°', 26, 'end') } });

/* Olho reduzido: uma lente a 2,00 cm da retina. Nítido se a imagem cair na retina. No desenho, o desvio está ampliado. */
novo('olho-que-focaliza', { t: 'O olho que focaliza', c: [{ id: 'd', l: 'Distância do objeto', min: 10, max: 300, s: 5, v: 300, u: 'cm' }, { id: 'f', l: 'Distância focal do olho', min: 1.7, max: 2.1, s: .01, v: 1.99, u: 'cm' }],
  run: v => { const im = 1 / (1 / v.f - 1 / v.d), e = im - 2, ok = Math.abs(e) < .012, V = 100 / v.f; return { im, ok, V, big: ok ? 'nítida' : 'borrada', bl: ok ? 'A imagem cai na retina' : e < 0 ? 'A imagem se forma antes da retina' : 'A imagem se formaria atrás da retina', tex: `1/${br(v.f, 2)} = 1/${br(v.d, 0)} + 1/p′, logo p′ = ${br(im, 2)} cm<br>Vergência do olho: ${br(V, 1)} di` } },
  draw: (v, r) => { const xl = 440, xr = 702, y = 210, h = 62, xi = xr + (r.im - 2) * 280, xo = xl - 70 - Math.min(v.d, 160) * 2.1, w = (2.12 - v.f) * 62 + 8;
    let s = FUNDO + `<circle cx="566" cy="${y}" r="142" fill="#fff" stroke="${P}" stroke-width="4"/><path d="M${xr - 22} ${y - 84}A142 142 0 0 1 ${xr - 22} ${y + 84}" fill="none" stroke="${O}" stroke-width="11"/>`;
    const longe = v.d > 160, xs = longe ? 0 : xo;
    [-1, 1].forEach(z => { const yl = y + z * h, y0 = longe ? yl - z * h * xl / (xl + v.d * 2.1) * .5 : y; s += ln(xs, y0, xl, yl, O, 4); const X = Math.min(xr + 14, 800), m = -z * h / (xi - xl); s += ln(xl, yl, X, yl + m * (X - xl), O, 4) });
    s += `<ellipse cx="${xl}" cy="${y}" rx="${n1(w)}" ry="76" fill="#bfe0ee" stroke="${A}" stroke-width="3.5"/>` + (xi < 780 ? `<circle cx="${n1(xi)}" cy="${y}" r="9" fill="${r.ok ? '#2e8b57' : R}" stroke="#fff" stroke-width="2"/>` : '');
    if (!longe) s += `<circle cx="${n1(xo)}" cy="${y}" r="11" fill="${R}"/>`;
    return s + tx(24, 46, longe ? 'objeto distante' : 'objeto a ' + br(v.d, 0) + ' cm', 26, 'start', R) + tx(xl, 398, 'córnea e cristalino', 24, 'middle', A) + tx(716, 398, 'retina', 24, 'middle', '#a87400') + tx(776, 46, r.ok ? 'imagem nítida' : 'imagem borrada', 26, 'end', r.ok ? '#2e8b57' : R) } });
}
