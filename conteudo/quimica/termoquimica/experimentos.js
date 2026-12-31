/* Experimentos novos da unidade de Termoquímica (só existem no livro). */
{
const { novo } = LAB, br = (x, d = 0) => (+x).toLocaleString('pt-BR', { maximumFractionDigits: d }).replace(/^-0$/, '0').replace('-', '−').replace(/\./g, '\u202f'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

const VD = '#2e8b57', NEG = '#2c78b0', MAD = '#d8b98a';
const poli = (p, c = P, w = 5) => `<path d="M${p.map(q => n1(q[0]) + ' ' + n1(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const caixa = (x, y, w, h, t, c = '#fff', f = 26) => `<rect x="${n1(x)}" y="${n1(y)}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="${P}" stroke-width="4"/>` + tx(x + w / 2, y + h / 2 + f * .35, t, f);

/* Gráficos: leva (x, y) do plano para a tela; eixos com marcas. */
const G = (x0, y0, w, h, a, b, c, d) => ({ X: x => x0 + (x - a) / (b - a) * w, Y: y => y0 + h - (y - c) / (d - c) * h, x0, y0, w, h, a, b, c, d });
const halo = q => q.replace('<text', '<text stroke="#f7f1ea" stroke-width="6" paint-order="stroke"');
const eix = (g, px, py, lx, ly, f = 22) => { const yb = g.Y(Math.max(g.c, Math.min(g.d, 0))), xb = g.X(Math.max(g.a, Math.min(g.b, 0))); let s = ''; px.forEach(p => { const x = g.X(p); s += ln(x, g.y0, x, g.y0 + g.h, '#dccfc2', 2) + (p || g.a === 0 ? tx(x, yb + 25, br(p, 1), f, 'middle', C) : '') }); py.forEach(p => { const y = g.Y(p); s += ln(g.x0, y, g.x0 + g.w, y, '#dccfc2', 2) + (p ? tx(xb - 8, y + 8, br(p), f, 'end', C) : '') }); return s + seta(g.x0, yb, g.x0 + g.w + 14, yb, P, 4) + seta(xb, g.y0 + g.h, xb, g.y0 - 14, P, 4) + halo(tx(g.x0 + g.w + 12, yb - 12, lx, 24, 'end')) + halo(tx(xb + 12, g.y0 + 6, ly, 24, 'start')) };
const curva = (g, f, a, b, c = R, w = 6, n = 120) => { let p = [], s = ''; const sai = () => { if (p.length > 1) s += poli(p, c, w); p = [] }; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (y >= g.c - 1e-9 && y <= g.d + 1e-9) p.push([g.X(x), g.Y(y)]); else { if (p.length || i < n) { const xa = a + (b - a) * (i + (p.length ? -1 : 1)) / n, ya = f(xa), lim = y > g.d ? g.d : g.c; if (ya >= g.c && ya <= g.d) { const q = xa + (x - xa) * (lim - ya) / (y - ya); if (p.length) { p.push([g.X(q), g.Y(lim)]); sai() } else p.push([g.X(q), g.Y(lim)]) } } else sai() } } sai(); return s };
const bola = (x, y, c = O, r = 11) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c}" stroke="${P}" stroke-width="4"/>`;
const sg = (x, d) => (x < 0 ? '− ' : '+ ') + br(Math.abs(x), d);

const ret2 = (x, y, w, h, c, l = 2) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(w, 0))}" height="${n1(Math.max(h, 0))}" fill="${c}" stroke="${P}" stroke-width="${l}"/>`;
const GR = Math.PI / 180, gz = (x, d = 1) => br(x, d) + '°', FO = '#f7f1ea';
const pt = (x, y, a, r) => [x + Math.cos(a * GR) * r, y - Math.sin(a * GR) * r];
/* Setor de a até b (graus, sentido anti-horário). */
const setor = (x, y, r, a, b, c = O, op = 1, w = 3) => { const [x1, y1] = pt(x, y, a, r), [x2, y2] = pt(x, y, b, r); return `<path d="M${n1(x)} ${n1(y)}L${n1(x1)} ${n1(y1)}A${n1(r)} ${n1(r)} 0 ${b - a > 180 ? 1 : 0} 0 ${n1(x2)} ${n1(y2)}z" fill="${c}" fill-opacity="${op}" stroke="${P}" stroke-width="${w}"/>` };
const area = (p, c, op = 1, l = P, w = 4) => `<path d="M${p.map(q => n1(q[0]) + ' ' + n1(q[1])).join('L')}z" fill="${c}" fill-opacity="${op}" stroke="${l}" stroke-width="${w}" stroke-linejoin="round"/>`;
/* Coluna de texto à direita: [texto, tamanho, cor, espaço antes]. */
const colu = (L, x = 566, y = 26) => L.map(([a, f = 24, c = P, g = 8]) => { y += f + g; return tx(x, y, a, f, 'start', c) }).join('');
const reto = (p, a, b, u = 18) => { const n = q => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / L * u, (q[1] - p[1]) / L * u] }, i = n(a), j = n(b); return poli([[p[0] + i[0], p[1] + i[1]], [p[0] + i[0] + j[0], p[1] + i[1] + j[1]], [p[0] + j[0], p[1] + j[1]]], P, 3) };
const meio = (a, b, d = 0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(a[0] + b[0]) / 2 - (b[1] - a[1]) / L * d, (a[1] + b[1]) / 2 + (b[0] - a[0]) / L * d + 8] };
const rot = (a, b, d, s, c = P, f = 26, an = 'middle') => { const m = meio(a, b, d); return halo(tx(m[0], m[1], s, f, an, c)) };
const ig = (x, d = 2) => (Math.abs(x * 10 ** d - Math.round(x * 10 ** d)) < 1e-7 ? ' = ' : ' ≈ ') + br(x, d);

const ig2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? '=' : '\\approx ';

/* Termoquímica: entalpias de combustão a 25 °C, em kJ/mol, com água líquida (OpenStax, Chemistry 2e, seção 5.3), arredondadas */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#a87400', TI = '#1a1412';
const EQS = [['C + O₂ → CO₂', -394, { 'C': -1, 'O₂': -1, 'CO₂': 1 }], ['H₂ + ½ O₂ → H₂O', -286, { 'H₂': -1, 'O₂': -.5, 'H₂O': 1 }], ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', -891, { 'CH₄': -1, 'O₂': -2, 'CO₂': 1, 'H₂O': 2 }]];
const sin = x => x > 0 ? '+' + br(x, 0) : x < 0 ? '−' + br(-x, 0) : '0';
const soma = v => { const N = {}, K = [v.a, v.b, v.c]; EQS.forEach((e, i) => { for (const q in e[2]) N[q] = (N[q] || 0) + K[i] * e[2][q] }); const L = s => Object.keys(N).filter(q => N[q] * s > 0).map(q => { const x = Math.abs(N[q]), t = Math.floor(x), m = x - t > .1 ? '½' : ''; return (x === 1 ? '' : (t || '') + m + ' ') + q }).join(' + '); return L(-1) || L(1) ? L(-1) + ' → ' + L(1) : 'nada muda' };
novo('lei-de-hess', { t: 'O caminho não importa: lei de Hess', c: [{ id: 'a', l: 'Equação 1: multiplicar por', min: -2, max: 2, s: 1, v: 1 }, { id: 'b', l: 'Equação 2: multiplicar por', min: -2, max: 2, s: 1, v: 0 }, { id: 'c', l: 'Equação 3: multiplicar por', min: -1, max: 1, s: 1, v: 0 }],
  run: v => { const P = [v.a * EQS[0][1], v.b * EQS[1][1], v.c * EQS[2][1]], H = P[0] + P[1] + P[2]; return { P, H, big: sin(H) + ' kJ', bl: 'ΔH da soma', tex: `Soma: ${soma(v)}.<br>ΔH = ${P.map(x => x < 0 ? '(' + sin(x) + ')' : x ? br(x, 0) : '0').join(' + ')} = ${sin(H)} kJ.<br>Um número negativo inverte a equação e troca o sinal do ΔH.` } },
  draw: (v, r) => { const K = [v.a, v.b, v.c], CO = [AZ, OU, '#2e8b57']; let s = FUNDO;
    EQS.forEach((e, i) => { const y = 62 + i * 88, on = K[i] !== 0; s += `<g opacity="${on ? 1 : .4}"><rect x="18" y="${y - 38}" width="420" height="74" rx="10" fill="#fff" stroke="${CO[i]}" stroke-width="4"/>` + tx(32, y - 8, e[0], 25, 'start') + tx(32, y + 25, `× ${K[i] < 0 ? '(−' + -K[i] + ')' : K[i]}${K[i] < 0 ? '  invertida' : ''}`, 24, 'start', CO[i]) + tx(424, y + 25, sin(r.P[i]) + ' kJ', 24, 'end', CO[i]) + '</g>' });
    const N = [0]; r.P.forEach(x => N.push(N[N.length - 1] + x)); const mx = Math.max(...N, 0), mn = Math.min(...N, 0), y0 = 58, h = 205, esc = mx > mn ? h / (mx - mn) : 0, Y = q => mx > mn ? y0 + (mx - q) * esc : 160;
    const X = i => 478 + i * 74, sg = (x, a, b, c, w) => { const d = b > a ? 1 : -1; if (Math.abs(b - a) < 3) return `<path d="M${x - 24} ${a.toFixed(1)}h48" stroke="${c}" stroke-width="${w}"/>`; const t = Math.min(18, Math.abs(b - a) * .6); return `<path d="M${x} ${a.toFixed(1)}V${(b - d * t).toFixed(1)}" stroke="${c}" stroke-width="${w}"/><path d="M${x - 12} ${(b - d * t).toFixed(1)}h24l-12 ${(d * t).toFixed(1)}z" fill="${c}"/>` };
    s += `<path d="M454 ${Y(0).toFixed(1)}H790" stroke="${cz}" stroke-width="2.5" stroke-dasharray="8 6"/><path d="M454 ${Y(r.H).toFixed(1)}H790" stroke="${VM}" stroke-width="2.5" stroke-dasharray="3 6"/>`;
    for (let i = 0; i < 3; i++) if (K[i]) s += sg(X(i), Y(N[i]), Y(N[i + 1]), CO[i], 9);
    s += sg(740, Y(0), Y(r.H), VM, 14) + tx(478, 32, 'três passos', 22, 'start', cz) + tx(790, 32, 'direto', 22, 'end', VM);
    return s + `<rect x="18" y="292" width="764" height="94" rx="10" fill="#fff4cf" stroke="${TI}" stroke-width="3"/>` + tx(400, 328, soma(v), 28, 'middle') + tx(400, 368, `ΔH = ${sin(r.H)} kJ`, 30, 'middle', VM) } });

}
