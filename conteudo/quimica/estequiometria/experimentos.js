/* Experimentos novos da unidade de Estequiometria (só existem no livro). */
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

/* Estequiometria */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
const COR = { N: '#4a7fc1', H: '#ffffff', O: '#d6402f', C: '#4a4442' };
/* Cada molécula: átomos [elemento, dx, dy, raio] */
const MOL = { 'N₂': [['N', -9, 0, 12], ['N', 9, 0, 12]], 'H₂': [['H', -7, 0, 9], ['H', 7, 0, 9]], 'O₂': [['O', -9, 0, 12], ['O', 9, 0, 12]], 'CH₄': [['H', -13, -8, 7], ['H', 13, -8, 7], ['H', -11, 11, 7], ['H', 11, 11, 7], ['C', 0, 0, 12]], 'NH₃': [['H', -13, 8, 8], ['H', 13, 8, 8], ['H', 0, 15, 8], ['N', 0, 0, 12]], 'H₂O': [['H', -12, 9, 8], ['H', 12, 9, 8], ['O', 0, 0, 12]], 'CO₂': [['O', -14, 0, 9], ['O', 14, 0, 9], ['C', 0, 0, 11]] };
const RE = [['Produção de amônia', 'N₂', 1, 'H₂', 3, [['NH₃', 2]], 'N₂ + 3 H₂ → 2 NH₃'], ['Formação de água', 'H₂', 2, 'O₂', 1, [['H₂O', 2]], '2 H₂ + O₂ → 2 H₂O'], ['Queima do metano', 'CH₄', 1, 'O₂', 2, [['CO₂', 1], ['H₂O', 2]], 'CH₄ + 2 O₂ → CO₂ + 2 H₂O']];
const desm = (k, x, y, e = 1) => MOL[k].map(a => `<circle cx="${(x + a[1] * e).toFixed(1)}" cy="${(y + a[2] * e).toFixed(1)}" r="${(a[3] * e).toFixed(1)}" fill="${COR[a[0]]}" stroke="${TI}" stroke-width="2"/>`).join('');
novo('reagente-limitante', { t: 'O reagente que acaba primeiro', c: [{ id: 'e', l: 'Reação', opts: RE.map((q, i) => [i, q[0]]), v: 0 }, { id: 'a', l: 'Moléculas do 1º reagente', min: 1, max: 12, s: 1, v: 3, u: '' }, { id: 'b', l: 'Moléculas do 2º reagente', min: 1, max: 12, s: 1, v: 6, u: '' }],
  run: v => { const q = RE[v.e], x = Math.floor(Math.min(v.a / q[2], v.b / q[4]) + 1e-9), sa = v.a - x * q[2], sb = v.b - x * q[4], ra = v.a / q[2], rb = v.b / q[4], lim = Math.abs(ra - rb) < 1e-9 ? '' : ra < rb ? q[1] : q[3], p = q[5].map(k => [k[0], k[1] * x]); return { x, sa, sb, lim, p, big: p.map(k => `${k[1]} ${k[0]}`).join(' + '), bl: 'moléculas formadas', tex: `${q[6]}<br>Sobram ${sa} ${q[1]} e ${sb} ${q[3]}. ${lim ? 'Reagente limitante: ' + lim + '.' : 'Proporção exata: nenhum é limitante.'}` } },
  draw: (v, r) => { const q = RE[v.e]; let s = FUNDO; s += `<rect x="14" y="56" width="356" height="330" rx="14" fill="#fff" stroke="${TI}" stroke-width="3"/><rect x="430" y="56" width="356" height="330" rx="14" fill="#fff" stroke="${TI}" stroke-width="3"/><path d="M380 222H408" stroke="${OU}" stroke-width="10"/><path d="M404 204L424 222L404 240z" fill="${OU}"/>` + tx(192, 40, 'antes', 28, 'middle', cz) + tx(608, 40, 'depois', 28, 'middle', cz);
    const bl = (k, n, x0, y0, c) => { let g = tx(x0 + 8, y0 + 4, `${n} ${k}`, 26, 'start', c || TI); for (let i = 0; i < n; i++) g += desm(k, x0 + 30 + i % 6 * 56, y0 + 34 + (i / 6 | 0) * 42); return g };
    s += bl(q[1], v.a, 24, 92, AZ) + bl(q[3], v.b, 24, 244, AZ);
    const L = r.p.filter(k => k[1]).map(k => [k[0], k[1], '']); if (r.sa) L.push([q[1], r.sa, 1]); if (r.sb) L.push([q[3], r.sb, 1]);
    let y = 88; L.forEach(k => { const n = k[1], l = Math.ceil(n / 8); s += tx(448, y + 4, `${n} ${k[0]}${k[2] ? (n > 1 ? ' sobram' : ' sobra') : (n > 1 ? ' formadas' : ' formada')}`, 24, 'start', k[2] ? VM : VD); for (let i = 0; i < n; i++) s += desm(k[0], 466 + i % 8 * 41, y + 26 + (i / 8 | 0) * 32, .8); y += 70 + (l - 1) * 30 });
    return s } });

}
