/* Experimentos novos da unidade de Gases (só existem no livro). */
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

/* Gases */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
const GAS = [['N₂', '#4a7fc1'], ['O₂', '#d6402f'], ['He', '#f2b61c']];
/* 27 °C fixos: RT = 0,082 × 300 = 24,6 atm·L/mol */
novo('pressao-parcial', { t: 'Cada gás faz a sua parte: a pressão parcial', c: [{ id: 'a', l: 'Nitrogênio (N₂)', min: 0, max: 5, s: .5, v: 2, u: ' mol' }, { id: 'b', l: 'Oxigênio (O₂)', min: 0, max: 5, s: .5, v: 1, u: ' mol' }, { id: 'h', l: 'Hélio (He)', min: 0, max: 5, s: .5, v: 0, u: ' mol' }, { id: 'V', l: 'Volume do cilindro', opts: [[12.3, '12,3 L'], [24.6, '24,6 L'], [49.2, '49,2 L']], v: 24.6 }],
  run: v => { const N = [v.a, v.b, v.h], n = v.a + v.b + v.h, p = N.map(x => x * 24.6 / v.V), P = n * 24.6 / v.V, x = N.map(q => n ? q / n : 0); return { p, P, n, x, big: br(P, 2) + ' atm', bl: 'Pressão total', tex: n ? GAS.map((g, i) => `${g[0]}: ${br(x[i] * 100, 0)}% das partículas → ${br(p[i], 2)} atm`).join('<br>') : 'O cilindro está vazio: não há pressão.' } },
  draw: (v, r, t) => { const H = { 12.3: 75, 24.6: 150, 49.2: 300 }[v.V], b = 372, y0 = b - H; let s = FUNDO; s += `<rect x="40" y="${y0}" width="270" height="${H}" fill="#fff"/>`; const N = [v.a, v.b, v.h]; let k = 0;
    N.forEach((q, i) => { for (let j = 0; j < q * 4; j++) { k++; const x = 56 + (k * .7548777 % 1) * 238 + 5 * Math.sin((t || 0) * 3 + k), y = y0 + 12 + (k * .5698403 % 1) * (H - 24) + 4 * Math.cos((t || 0) * 2.6 + 2 * k); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="${GAS[i][1]}" stroke="${TI}" stroke-width="1.5"/>` } });
    s += `<path d="M40 40V${b}H310V40" fill="none" stroke="${TI}" stroke-width="6"/><rect x="43" y="${y0 - 16}" width="264" height="16" fill="${cz}"/><rect x="165" y="14" width="20" height="${y0 - 28}" fill="${cz}"/>`;
    s += tx(350, 46, 'pressão de cada gás', 26, 'start', cz); const W = 300, m = r.P || 1;
    GAS.forEach((g, i) => { const y = 70 + i * 66; s += tx(350, y + 34, g[0], 28, 'start', TI) + `<rect x="410" y="${y}" width="${(W * r.p[i] / m).toFixed(1)}" height="46" fill="${g[1]}" stroke="${TI}" stroke-width="2"/>` + tx(418 + W * r.p[i] / m, y + 32, br(r.p[i], 2), 24, 'start', TI) });
    let x = 410; s += tx(348, 315, 'total', 22, 'start', VM); GAS.forEach((g, i) => { const w = W * r.p[i] / m; s += `<rect x="${x.toFixed(1)}" y="282" width="${w.toFixed(1)}" height="50" fill="${g[1]}" stroke="${TI}" stroke-width="2"/>`; x += w });
    return s + (r.P ? tx(718, 315, br(r.P, 2), 24, 'start', VM) : '') + tx(560, 374, 'atm, a 27 °C', 22, 'middle', cz) } });

}
