/* Experimentos novos da unidade de História da arte (só existem no livro). */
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
const quebra = (s, n) => s.split(' ').reduce((a, w) => { const u = a[a.length - 1]; if ((u + ' ' + w).trim().length <= n) a[a.length - 1] = (u + ' ' + w).trim(); else a.push(w); return a }, ['']);
const BON = (x, y, c, k) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><circle cx="0" cy="-64" r="17" fill="${c}"/><path d="M-26 0v-20q0 -24 26 -24t26 24v20z" fill="${c}"/></g>`;
const LUP = [['baixa, à esquerda', 15, -1, 'amanhecer'], ['alta, à esquerda', 45, -1, 'manhã'], ['quase a pino', 80, -1, 'meio-dia'], ['alta, à direita', 45, 1, 'tarde'], ['baixa, à direita', 15, 1, 'entardecer']], LUM = [['#f3b8a0', '#f6dcc0', '#c98a5a', '#8d6ea8', '#a9b884'], ['#a9d3ea', '#e4f0ee', '#e0b04e', '#5d86a8', '#9cc069'], ['#7fc0ea', '#d8eef8', '#f2cf66', '#6a9a78', '#b4cf5c'], ['#9cc8e6', '#f4ecd0', '#e8a848', '#6f7fb0', '#a3b85a'], ['#e88a5a', '#f8cf8c', '#c0603a', '#6a4a8c', '#93864a']];
novo('a-luz-de-caravaggio-e-a-de-monet', { t: 'A luz de Caravaggio e a de Monet', c: [{ id: 'q', l: 'Maneira de pintar', opts: [[0, 'claro-escuro barroco'], [1, 'impressionista']], v: 0 }, { id: 'p', l: 'Posição da luz', opts: LUP.map((a, i) => [i, a[0]]), v: 1 }],
  run: v => { const P = LUP[v.p], k = 1 / Math.tan(P[1] * Math.PI / 180); return { k, big: vg(k, 1) + ' vez' + (k < 1.95 ? '' : 'es'), bl: 'a altura do objeto: eis a sombra', tex: v.q ? 'Ao ar livre, ' + P[3] + ': a sombra também tem cor, e a tinta entra em manchas.' : 'Um foco só, no escuro: a luz escolhe o que você vê.' } },
  draw: (v, r, t) => { const P = LUP[v.p], e = P[2], L = Math.min(r.k, 3.7) * 78; let s = ''; if (!v.q) { s = '<rect width="800" height="420" fill="#14100e"/>'; const a = P[1] * Math.PI / 180, fx = 400 + e * 420 * Math.cos(a), fy = 262 - 420 * Math.sin(a); s += `<path d="M${n1(fx)} ${n1(Math.max(-60, fy))}L330 330H470z" fill="#f7d488" opacity="${n1(.2 + .02 * Math.sin(t * 3))}"/><rect y="318" width="800" height="102" fill="#2a1a10"/><ellipse cx="400" cy="338" rx="190" ry="28" fill="#7a4a24"/>` + `<ellipse cx="${n1(400 - e * (50 + L / 2))}" cy="342" rx="${n1(30 + L / 2)}" ry="13" fill="#050302"/>`; const J = 'M366 340q-34 -46 -12 -92q10 -18 14 -46h-12v-10h88v10h-12q4 28 14 46q22 46 -12 92z'; s += `<path d="${J}" fill="#2c130a"/>` + `<path d="${e < 0 ? 'M366 340q-34 -46 -12 -92q10 -18 14 -46h-12v-10h40v10q-16 70 -2 138z' : 'M434 340q34 -46 12 -92q-10 -18 -14 -46h12v-10h-40v10q16 70 2 138z'}" fill="#d9803c"/><path d="M${400 + e * 30} 232q${e * 14} 34 ${e * 4} 70" stroke="#ffe6b0" stroke-width="7" fill="none" stroke-linecap="round"/>`; s += `<circle cx="${400 + e * 92}" cy="322" r="20" fill="#3a0a08"/><path d="M${400 + e * 92} 302a20 20 0 0 ${e < 0 ? 0 : 1} 0 40z" fill="#d3261c"/>` + tx(400, 388, 'fundo negro, contraste forte', 24, 'middle', '#e9d3ae'); return s }
    const C = LUM[v.p], X = [90, 230, 400, 570, 710][v.p], Y = [214, 104, 62, 104, 214][v.p]; s = `<rect width="800" height="420" fill="${C[1]}"/>`; for (let i = 0; i < 90; i++) s += lin(`M${n1(ps(i, 1) * 790)} ${n1(ps(i, 2) * 240)}h${n1(24 + ps(i, 3) * 30)}`, i % 3 ? C[0] : '#fff8e8', 10); s += `<circle cx="${X}" cy="${Y}" r="26" fill="#fff3b8"/><rect y="250" width="800" height="170" fill="${C[4]}"/>`; for (let i = 0; i < 110; i++) s += lin(`M${n1(ps(i, 4) * 790)} ${n1(262 + ps(i, 5) * 150)}l${n1(12 + ps(i, 6) * 12)} -5`, [C[4], C[2], '#dfe59a', C[3]][i % 4], 6); const x0 = 400 - e * (40 + L / 2), rr = 60 + L / 2; for (let i = 0; i < 46; i++) { const u = ps(i, 7) * 2 - 1, w = (ps(i, 8) * 2 - 1) * Math.sqrt(1 - u * u); s += lin(`M${n1(x0 + u * rr)} ${n1(330 + w * 15)}h20`, i % 4 ? C[3] : '#3f5f9a', 8) }
    s += `<path d="M322 330q-14 -70 6 -92l72 -70l72 70q20 22 6 92z" fill="${C[2]}"/>`; for (let i = 0; i < 70; i++) { const u = ps(i, 9) * 2 - 1, y = 200 + ps(i, 10) * 124, m = y < 238 ? (y - 168) : 74; s += lin(`M${n1(400 + u * m * .88)} ${n1(y)}l${n1(5 + 4 * Math.sin(t + i))} 12`, u * e > .15 ? '#fbe29a' : u * e < -.25 ? C[3] : C[2], 6) } return s + `<rect x="230" y="368" width="340" height="36" rx="8" fill="#fffdf6" opacity=".85"/>` + tx(400, 394, P[3] + ': sombra de cor', 24, 'middle', TI) } });

}
