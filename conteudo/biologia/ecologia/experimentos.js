/* Experimentos novos da unidade de Ecologia (só existem no livro). */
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

const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', TI = '#1a1412', VDE = '#2e6b3a';
const vg = (x, d) => (+x).toFixed(d).replace('.', ',').replace('-', '−');
const lin = (d, c, w, f = 'none') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ps = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) };

novo('o-ciclo-do-carbono', { t: 'O ciclo do carbono', c: [{ id: 'f', l: 'Queima de carvão, petróleo e gás', min: 0, max: 15, s: 1, v: 10, u: 'bilhões de t/ano' }, { id: 'd', l: 'Desmatamento', min: 0, max: 3, s: .5, v: 1, u: 'bilhões de t/ano' }, { id: 'p', l: 'Floresta que volta a crescer', min: 0, max: 3, s: .5, v: 0, u: 'bilhões de t/ano' }, { id: 'a', l: 'Ano', min: 2025, max: 2100, s: 5, v: 2025, u: '' }],
  run: v => { const E = v.f + v.d - v.p, h = [427]; let C = 427; for (let y = 2025; y < 2100; y++) { C = Math.max(280, C + (E - .0185 * (C - 280) * 2.13) / 2.13); h.push(C) } const n = v.a - 2025, x = h[n], sink = .0185 * (x - 280) * 2.13; return { E, h, x, sink, sobe: E - sink, big: Math.round(x) + ' ppm', bl: 'de CO₂ no ar em ' + v.a, tex: `Entram no ar ${br(E, 1)} bilhões de toneladas de carbono por ano. Mar e plantas retiram ${br(sink, 1)}.` } },
  draw: (v, r, t) => { let s = `<rect width="800" height="420" fill="#f7f1ea"/><rect width="430" height="270" fill="#dcecf6"/><path d="M0 262Q120 236 250 262L250 420H0z" fill="#b99a6a"/><path d="M250 272H430V420H250z" fill="#5b9cc8"/><rect y="352" width="250" height="68" fill="#4a3a32"/>`;
    s += tx(125, 394, 'carvão e petróleo', 22, 'middle', '#fff') + tx(340, 380, 'oceano', 24, 'middle', '#fff');
    s += `<rect x="24" y="222" width="52" height="34" fill="#8a7a72" stroke="${TI}" stroke-width="3"/><rect x="58" y="188" width="14" height="36" fill="#8a7a72" stroke="${TI}" stroke-width="3"/>`; const nf = Math.round(v.f * .7); for (let i = 0; i < nf; i++) { const k = (t * .22 + i / nf) % 1; s += `<circle cx="${n1(65 + 44 * k + 8 * Math.sin(i * 2 + t))}" cy="${n1(186 - 120 * k)}" r="${n1(7 + 11 * k)}" fill="#6a5a52" opacity="${n1(.75 * (1 - k))}"/>` }
    const arv = Math.max(1, Math.round(4 - v.d + v.p)); for (let i = 0; i < Math.min(7, arv + 1); i++) { const x = 116 + i * 19; s += ln(x, 252, x, 226, '#6a4a2a', 5) + `<circle cx="${x}" cy="${212 - (i % 2) * 8}" r="15" fill="${VDE}"/>` }
    const sw = q => Math.max(0, Math.min(13, 2 + q * 1.1)); s += (v.f ? seta(36, 352, 36, 272, VM, sw(v.f)) : '') + (v.d - v.p ? (v.d > v.p ? seta(210, 196, 210, 110, VM, sw(v.d - v.p) + 2) : seta(210, 110, 210, 196, VDE, sw(v.p - v.d) + 2)) : '') + seta(344, 130, 344, 262, VDE, sw(r.sink / 2)) + tx(344, 116, 'mar', 22, 'middle', VDE) + seta(262, 130, 262, 250, VDE, sw(r.sink / 2)) + tx(262, 116, 'plantas', 22, 'middle', VDE);
    s += tx(215, 40, 'CO₂ no ar: ' + Math.round(r.x) + ' ppm', 28, 'middle', VM); const g = G(520, 46, 250, 296, 2025, 2100, 250, 850); for (const p of [300, 400, 500, 600, 700, 800]) s += ln(520, g.Y(p), 770, g.Y(p), '#dccfc2', 2) + tx(512, g.Y(p) + 8, p, 22, 'end', cz); s += ln(520, g.Y(280), 770, g.Y(280), AZ, 3, '8 6') + tx(770, g.Y(280) - 8, 'antes de 1800: 280', 22, 'end', AZ) + ln(520, 342, 770, 342, TI, 3) + tx(530, 372, '2025', 22, 'middle', cz) + tx(762, 372, '2100', 22, 'middle', cz) + tx(640, 30, 'CO₂ (ppm)', 23, 'middle', TI);
    s += poli(r.h.map((c, i) => [g.X(2025 + i), g.Y(c)]), '#c9a9a0', 4) + poli(r.h.slice(0, v.a - 2024).concat(v.a == 2025 ? [427] : []).map((c, i) => [g.X(2025 + Math.min(i, v.a - 2025)), g.Y(c)]), VM, 7); return s + `<circle cx="${n1(g.X(v.a))}" cy="${n1(g.Y(r.x))}" r="9" fill="${VM}"/>` } });

const LV = (N0, P0) => { let N = N0, P = P0; const o = [[N, P]], f = (n, p) => [.5 * n * (1 - n / 400) - .05 * n * p, .01 * n * p - .4 * p], h = .02; for (let i = 1; i <= 2000; i++) { const a = f(N, P), b = f(N + h / 2 * a[0], P + h / 2 * a[1]), c = f(N + h / 2 * b[0], P + h / 2 * b[1]), d = f(N + h * c[0], P + h * c[1]); N += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); P += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); if (i % 10 == 0) o.push([N, P]) } return o };
novo('predador-e-presa', { t: 'Predador e presa', c: [{ id: 'n', l: 'Preás no começo', min: 10, max: 150, s: 5, v: 100, u: '' }, { id: 'p', l: 'Gatos-do-mato no começo', min: 0, max: 25, s: 1, v: 6, u: '' }, { id: 't', l: 'Anos', min: 0, max: 40, s: 1, v: 20, u: '' }],
  run: v => { const o = LV(v.n, v.p), i = v.t * 5, [N, P] = o[i], all = o.map(q => q[0]), mi = Math.min(...all), ma = Math.max(...all); const dN = o[Math.min(200, i + 1)][0] - N, dP = o[Math.min(200, i + 1)][1] - P; const fs = v.p == 0 ? 'Sem gatos, os preás crescem até faltar capim' : Math.abs(dN) < .25 && Math.abs(dP) < .05 ? 'As duas populações estão quase paradas' : dN > 0 ? (dP > 0 ? 'Há muito preá: os gatos também aumentam' : 'Há poucos gatos: os preás se recuperam') : (dP > 0 ? 'Muitos gatos: os preás diminuem' : 'Falta preá: os gatos passam fome e diminuem'); return { o, N, P, mi, ma, amp: ma - mi, big: Math.round(N) + ' preás', bl: 'e ' + Math.round(P) + (Math.round(P) == 1 ? ' gato-do-mato' : ' gatos-do-mato') + ' no ano ' + v.t, tex: fs + '.' } },
  draw: (v, r, t) => { const M = Math.max(150, Math.ceil(r.ma / 50) * 50), g = G(84, 44, 610, 300, 0, 40, 0, M), k = M / 30; let s = FUNDO; for (let p = 0; p <= M; p += M > 200 ? 100 : 50) s += ln(84, g.Y(p), 694, g.Y(p), '#dccfc2', 2) + tx(74, g.Y(p) + 8, p, 22, 'end', '#a86a00') + tx(712, g.Y(p) + 8, br(p / k, 0), 22, 'start', VM); for (const x of [0, 10, 20, 30, 40]) s += tx(g.X(x), 374, x, 22, 'middle', cz);
    s += tx(84, 28, 'preás', 24, 'start', '#a86a00') + tx(694, 28, 'gatos-do-mato', 24, 'end', VM) + tx(g.X(25), 374, 'anos', 22, 'middle', cz); const n = v.t * 5 + 1, L = (j, q) => r.o.map((o, i) => [g.X(i / 5), g.Y(o[j] * q)]); s += poli(L(0, 1), '#ecd6a0', 4) + poli(L(1, k), '#ecc0c0', 4); if (n > 1) s += poli(L(0, 1).slice(0, n), '#c98a00', 7) + poli(L(1, k).slice(0, n), VM, 6);
    return s + ln(g.X(v.t), 44, g.X(v.t), 344, cz, 2, '5 5') + `<circle cx="${n1(g.X(v.t))}" cy="${n1(g.Y(r.N))}" r="${n1(9 + Math.sin(t * 3))}" fill="#c98a00"/><circle cx="${n1(g.X(v.t))}" cy="${n1(g.Y(r.P * k))}" r="${n1(9 + Math.sin(t * 3))}" fill="${VM}"/>` } });

}
