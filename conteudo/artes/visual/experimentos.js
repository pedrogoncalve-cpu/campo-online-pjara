/* Experimentos novos da unidade de Cor, forma e imagem (só existem no livro). */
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
const PEL = ['ponto', 'linha', 'plano'], PEO = [['em fila', 'ordem, calma', 'Distâncias iguais: o olho anda sem susto.'], ['espalhados', 'agitação', 'Sem direção comum, o olho pula de um lado para outro.'], ['agrupados', 'foco, tensão', 'O que fica junto vira um corpo só e puxa o olhar.'], ['crescendo', 'movimento, profundidade', 'O maior parece mais perto, e o conjunto parece andar.']], PEC = ['#b3101f', '#2c78b0', '#d9a520', '#1a1412'];
novo('ponto-linha-e-plano-componha', { t: 'Ponto, linha e plano: componha', c: [{ id: 'e', l: 'Elemento', opts: PEL.map((a, i) => [i, a]), v: 0 }, { id: 'n', l: 'Quantidade', min: 1, max: 12, s: 1, v: 5, u: '' }, { id: 'o', l: 'Organização', opts: PEO.map((a, i) => [i, a[0]]), v: 0 }],
  run: v => { const o = PEO[v.o], N = v.n; return { big: N === 1 ? 'presença' : o[1], bl: N === 1 ? 'um elemento só: o vazio em volta fala tanto quanto ele' : 'é o que a composição costuma sugerir', tex: N === 1 ? 'Com um elemento, a organização não aparece: só a posição.' : o[2] } },
  draw: (v, r, t) => { let s = `<rect width="800" height="420" fill="#efe6d8"/><rect x="60" y="20" width="680" height="376" fill="#fffdf8" stroke="#1a1412" stroke-width="5"/>`, P = []; for (let i = 0; i < v.n; i++) { const a = (i + .5) / v.n, q = v.n === 1 ? 0 : v.o; P.push(q === 0 ? [90 + a * 620, 208, 1, 0] : q === 1 ? [110 + ps(i, 1) * 580, 65 + ps(i, 2) * 285, .6 + ps(i, 3) * .8, ps(i, 4) * 180] : q === 2 ? [505 + Math.cos(i * 2.4) * (14 + 23 * Math.sqrt(i)), 160 + Math.sin(i * 2.4) * (14 + 23 * Math.sqrt(i)), .8, i * 15] : [90 + 590 * a * a + 10, 330 - 210 * a * a, .35 + 1.35 * a, -18]) }
    const w = Math.min(1.5, 7 / Math.max(4, v.n)); P.forEach((p, i) => { const c = PEC[i % 4], k = p[2] * w * (1 + .025 * Math.sin(t * 2 + i)), x = n1(p[0]), y = n1(p[1]); s += v.e === 0 ? `<circle cx="${x}" cy="${y}" r="${n1(24 * k)}" fill="${c}"/>` : v.e === 1 ? `<g transform="translate(${x} ${y}) rotate(${n1(v.o === 0 ? 0 : p[3])})"><path d="M0 ${n1(-78 * k)}V${n1(78 * k)}" stroke="${c}" stroke-width="${n1(Math.max(4, 9 * k))}" stroke-linecap="round"/></g>` : `<g transform="translate(${x} ${y}) rotate(${n1(p[3])})"><rect x="${n1(-32 * k)}" y="${n1(-44 * k)}" width="${n1(64 * k)}" height="${n1(88 * k)}" fill="${c}" opacity=".88"/></g>` }); return s } });

}
