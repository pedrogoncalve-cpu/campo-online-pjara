/* Experimentos novos da unidade de Cinética química (só existem no livro). */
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

/* Cinética: relação de Arrhenius, R = 8,314 J/(mol·K). O catalisador do experimento baixa a energia de ativação em 30% (valor ilustrativo). */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
const sinal = x => (x > 0 ? '+' : x < 0 ? '−' : '') + br(Math.abs(x), 0);
const vezes = k => k >= 1e6 ? br(k / 1e6, k < 1e7 ? 1 : 0) + ' milhões de vezes' : k >= 100 ? br(k, 0) + ' vezes' : k >= .1 ? br(k, k < 10 ? 2 : 1) + (k < 2 ? ' vez' : ' vezes') : br(k, 4) + ' vez';
novo('caminho-do-catalisador', { t: 'O caminho da energia com e sem catalisador', c: [{ id: 'c', l: 'Catalisador', opts: [[0, 'Sem'], [1, 'Com']], v: 0 }, { id: 'E', l: 'Ativação sem catalisador', min: 40, max: 120, s: 5, v: 80, u: ' kJ/mol' }, { id: 'D', l: 'ΔH da reação', min: -60, max: 30, s: 10, v: -40, u: ' kJ/mol' }, { id: 'T', l: 'Temperatura', min: 5, max: 80, s: 1, v: 25, u: ' °C' }],
  run: v => { const Ea = v.c ? v.E * .7 : v.E, k = Math.exp(v.E * 1000 / (8.314 * 298.15) - Ea * 1000 / (8.314 * (v.T + 273.15))); return { Ea, k, big: vezes(k), bl: 'a rapidez da mesma reação a 25 °C, sem catalisador', tex: `Energia de ativação: ${br(Ea, 0)} kJ/mol.<br>ΔH: ${sinal(v.D)} kJ/mol, ${v.D < 0 ? 'reação exotérmica' : v.D > 0 ? 'reação endotérmica' : 'sem troca de calor'}. O catalisador não muda o ΔH.` } },
  draw: (v, r, t) => { const e = 1.6, yR = 258, yP = yR - v.D * e, cv = Ea => u => { const yT = yR - Ea * e; return u < .22 ? yR : u < .5 ? yR + (yT - yR) * (1 - Math.cos(Math.PI * (u - .22) / .28)) / 2 : u < .78 ? yT + (yP - yT) * (1 - Math.cos(Math.PI * (u - .5) / .28)) / 2 : yP }, X = u => 70 + u * 560, tr = (f, c, w, d) => `<path d="${Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 60).toFixed(1)} ${f(i / 60).toFixed(1)}`).join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
    const f = cv(r.Ea); let s = FUNDO + `<path d="M52 385V34" stroke="${TI}" stroke-width="3"/><path d="M44 40h16l-8 -18z" fill="${TI}"/>` + tx(70, 34, 'energia', 22, 'start', cz) + tx(780, 34, 'andamento da reação →', 22, 'end', cz);
    s += `<path d="M${X(.2)} ${yR}H760" stroke="${cz}" stroke-width="2" stroke-dasharray="6 6"/>`; if (v.c) s += tr(cv(v.E), '#a89c96', 4, '9 8');
    s += tr(f, v.c ? VD : VM, 7);
    const nx = Math.max(0, Math.min(8, Math.round(2 + 1.3 * Math.log10(r.k)))); for (let i = 0; i < 8; i++) { const w = (t * .22 + i * .381966) % 1, pas = i < nx, u = pas ? .04 + .92 * w : .04 + (.18 + .05 * (i % 4)) * Math.sin(Math.PI * w); s += `<circle cx="${X(u).toFixed(1)}" cy="${(f(u) - 13).toFixed(1)}" r="10" fill="${pas && u > .5 ? AZ : OU}" stroke="${TI}" stroke-width="2.5"/>` }
    const yT = yR - r.Ea * e; s += `<path d="M${X(.5)} ${yR}V${(yT + 20).toFixed(1)}" stroke="${v.c ? VD : VM}" stroke-width="3"/><path d="M${X(.5) - 9} ${(yT + 22).toFixed(1)}h18l-9 -16z" fill="${v.c ? VD : VM}"/>` + `<text x="${X(.5)}" y="${yR + 28}" text-anchor="middle" font-size="24" font-weight="700" fill="${v.c ? VD : VM}">Ea = ${br(r.Ea, 0)}</text>`;
    if (v.D) { const d = v.D < 0 ? 1 : -1; s += `<path d="M700 ${yR}V${(yP - d * 14).toFixed(1)}" stroke="${AZ}" stroke-width="5"/><path d="M690 ${(yP - d * 15).toFixed(1)}h20l-10 ${d * 15}z" fill="${AZ}"/>` } s += tx(716, v.D < 0 ? yR - 10 : yR + 28, `ΔH = ${sinal(v.D)}`, 22, 'middle', AZ);
    return s + tx(X(.13), yR + 34, 'reagentes', 22, 'middle') + tx(X(.89), yP + 30, 'produtos', 22, 'middle') } });

}
