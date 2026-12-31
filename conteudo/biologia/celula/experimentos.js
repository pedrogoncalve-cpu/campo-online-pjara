/* Experimentos novos da unidade de Citologia e metabolismo (só existem no livro). */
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

/* Citologia e metabolismo */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', TI = '#1a1412', vg = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',').replace(/^-(?=0,?0*$)/, '').replace('-', '−');
/* Retículo → Golgi → vesícula → fora: três passagens seguidas, com tempo médio de 15, 20 e 40 min */
const rota = v => { const a = 1 / 15, b = 1 / 20, c = 1 / 40, t = v.t, f = v.f; if (f == 1) return { C: 1, R: 0, G: 0, V: 0, S: 0 }; if (f == 2) return { C: 0, R: 1, G: 0, V: 0, S: 0 }; const e = Math.exp, R = e(-a * t); if (f == 3) return { C: 0, R, G: 1 - R, V: 0, S: 0 }; const G = a / (b - a) * (e(-a * t) - e(-b * t)), V = a * b * (e(-a * t) / ((b - a) * (c - a)) + e(-b * t) / ((a - b) * (c - b)) + e(-c * t) / ((a - c) * (b - c))); return { C: 0, R, G, V, S: Math.max(0, 1 - R - G - V) } };
novo('siga-a-proteina', { t: 'Por dentro da célula: siga a proteína', c: [{ id: 't', l: 'Tempo depois de fabricada', min: 0, max: 180, s: 2, v: 4, u: ' min' }, { id: 'f', l: 'Estado da célula', opts: [[0, 'Tudo normal'], [1, 'Sem peptídeo sinal'], [2, 'Sem ATP'], [3, 'Golgi parado']], v: 0 }],
  run: v => { const k = rota(v), p = x => 100 * x; return { R: p(k.R), G: p(k.G), V: p(k.V), S: p(k.S), big: vg(p(k.S), 0) + '%', bl: 'das proteínas já fora da célula', tex: ['No caminho normal, a proteína passa por retículo, complexo golgiense e vesícula antes de sair.', 'Sem o peptídeo sinal, o ribossomo não se prende ao retículo: a proteína fica solta no citosol.', 'Sem ATP, as vesículas não se formam nem andam: tudo fica parado no retículo.', 'As vesículas chegam ao complexo golgiense, mas nada sai dele.'][v.f] } },
  draw: (v, r, t) => { const k = rota(v), F = [1 - k.R - k.C, k.V + k.S, k.S], cl = (x) => Math.max(0, Math.min(1, x)); let s = FUNDO;
    s += `<path d="M20 200Q20 62 200 62H560Q640 62 640 200Q640 338 560 338H200Q20 338 20 200Z" fill="#f6ead2" stroke="#c98a3a" stroke-width="7"/>`;
    s += `<circle cx="104" cy="196" r="60" fill="#cdb7dd" stroke="#6d4b8a" stroke-width="5" stroke-dasharray="26 7"/><circle cx="92" cy="188" r="17" fill="#6d4b8a"/>` + tx(108, 284, 'núcleo', 22, 'middle', '#3d2752');
    for (let i = 0; i < 4; i++) { s += `<path d="M${184 + i * 24} 112q18 42 0 84t0 84" fill="none" stroke="#5b8fb9" stroke-width="11" stroke-linecap="round"/>`; for (let j = 0; j < 7; j++) { const y = 118 + j * 26, x = 184 + i * 24 + 10 * Math.sin((y - 112) / 84 * Math.PI); s += `<circle cx="${n1(x - 8)}" cy="${y}" r="4" fill="${TI}"/>` } }
    for (let i = 0; i < 4; i++) s += `<path d="M${352 + i * 22} 134q30 66 0 132" fill="none" stroke="#d08a2e" stroke-width="12" stroke-linecap="round"/>`;
    [[300, 92, -8], [470, 306, 6]].forEach(([x, y, a]) => { s += `<g transform="translate(${x} ${y}) rotate(${a})" opacity="${v.f == 2 ? .35 : 1}"><rect x="-36" y="-16" width="72" height="32" rx="16" fill="#e59a86" stroke="#a2402a" stroke-width="3"/><path d="M-24 -10v18M-10 10v-18M4 -10v18M18 10v-18" stroke="#a2402a" stroke-width="3"/></g>` });
    if (v.f != 1 && v.f != 2) for (let i = 0; i < 3; i++) s += `<circle cx="${[520, 566, 528][i]}" cy="${[150, 200, 250][i] + Math.sin(t + i) * 3}" r="21" fill="#fff" stroke="#c98a3a" stroke-width="4"/>`;
    const L = i => { const a = (i * 7) % 10, b = i >> 2; return [[184 + (i % 4) * 24 + 8, 124 + b * 16.5], [354 + (i % 4) * 22 + 11, 144 + b * 12.5], [[520, 566, 528][i % 3] + ((i >> 1) % 3 - 1) * 9, [150, 200, 250][i % 3] + ((i >> 2) % 3 - 1) * 9], [676 + (a % 5) * 24, 96 + b * 22 + (a % 2) * 8]] };
    for (let i = 0; i < 40; i++) { const u = (i + .5) / 40, w = .025; let x, y; if (k.C) { x = 296 + ((i * .7549 + .3) % 1) * 290; y = 92 + ((i * .5698 + .1) % 1) * 216 } else { const Q = L(i), q = F.map(z => cl((z - u) / w + .5)); [x, y] = Q[0]; for (let j = 0; j < 3; j++) { x += (Q[j + 1][0] - x) * q[j]; y += (Q[j + 1][1] - y) * q[j] } } s += `<circle cx="${n1(x + Math.sin(t * 2 + i) * 2)}" cy="${n1(y + Math.cos(t * 1.7 + i * 2) * 2)}" r="6.5" fill="${VM}" stroke="#fff" stroke-width="1.5"/>` }
    const pc = x => Math.round(100 * x) + '%';
    s += tx(330, 44, ['proteína para exportação', 'proteína perdida no citosol', 'sem ATP, o transporte para', 'acúmulo no complexo golgiense'][v.f], 28, 'middle', v.f ? VM : VD) + tx(720, 66, 'fora', 24, 'middle', TI);
    [[224, 'retículo', k.R], [385, 'golgiense', k.G], [545, 'vesículas', k.V], [715, 'fora', k.S]].forEach(([x, n, z]) => { s += tx(x, 364, n, 22, 'middle', cz) + tx(x, 391, pc(z), 26, 'middle', TI) });
    if (k.C) s += tx(70, 364, 'citosol', 22, 'middle', cz) + tx(70, 391, '100%', 26, 'middle', VM);
    return s } });

}
