/* Experimentos novos da unidade de Ética e política hoje (só existem no livro). */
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
const GTE = (x, y, c, k = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${k})"><circle cx="0" cy="-44" r="11" fill="${c}"/><path d="M-15 0V-18q0 -12 15 -12t15 12V0Z" fill="${c}"/></g>`;
const SOC = [['Igualdade total', [5, 5, 5, 5]], ['Mercado sem freio', [2, 5, 12, 21]], ['Diferença que ajuda', [7, 8, 10, 13]], ['Casta de senhores', [1, 1, 3, 30]]];
novo('antes-de-nascer', { t: 'Antes de nascer', c: [{ id: 's', l: 'Sociedade', opts: SOC.map((x, i) => [i, x[0]]), v: 0 }, { id: 'u', l: 'O véu', opts: [[0, 'não sei quem serei'], [1, 'já sei: nasci no alto'], [2, 'já sei: nasci embaixo']], v: 0 }],
  run: v => { const q = SOC[v.s][1], soma = q.reduce((a, b) => a + b, 0), pior = q[0]; return { q, soma, pior, big: 'pior lugar: ' + pior, bl: 'soma: ' + soma + ' · melhor lugar: ' + q[3], tex: v.u == 1 ? 'Quem já nasceu no alto tende a achar justa a sociedade que o favorece.' : v.u == 2 ? 'Quem nasceu embaixo só olha a primeira barra.' : 'Sem saber qual barra será a minha, confiro primeiro a menor: ela pode ser a minha.' } },
  draw: (v, r, t) => { let s = '<rect width="800" height="420" fill="#fbf6ee"/>' + tx(400, 42, SOC[v.s][0], 32, 'middle', TI) + '<path d="M40 340H760" stroke="#8a7d72" stroke-width="4"/>'; const eu = v.u == 1 ? 3 : v.u == 2 ? 0 : Math.floor(t * 1.2) % 4; r.q.forEach((q, i) => { const x = 130 + i * 180, h = q * 7.6, c = i == eu ? VM : AZ; s += `<rect x="${x - 46}" y="${n1(340 - h)}" width="92" height="${n1(h)}" fill="${c}" opacity="${i == eu ? 1 : .55}"/>` + (h > 200 ? tx(x - 60, 330 - h + 40, q, 30, 'end', TI) : tx(x, 340 - h - 62, q, 30, 'middle', TI)) + (h > 200 ? '' : GTE(x, 340 - h, c, .95)) + tx(x, 372, ['pior', '', '', 'melhor'][i], 25, 'middle', TI) }); return s + tx(400, 404, v.u ? 'você: a barra vermelha' : 'você: qualquer uma delas', 27, 'middle', VM) } });
const CRED = [[[55, 1], [60, 1], [65, 1], [70, 1], [75, 1], [80, 1], [85, 1], [90, 1], [25, 0], [35, 0], [45, 0], [60, 0]], [[35, 1], [40, 1], [45, 1], [50, 1], [55, 1], [60, 1], [70, 1], [80, 1], [10, 0], [20, 0], [30, 0], [50, 0]]];
novo('inteligencia-artificial-quem-decide', { t: 'Inteligência artificial: quem decide?', c: [{ id: 'c', l: 'Nota mínima para aprovar', min: 20, max: 80, s: 5, v: 60 }, { id: 'p', l: 'Quem decide', opts: [[0, 'só a máquina'], [1, 'pessoa revê os recusados']], v: 0 }],
  run: v => { const ap = ([n, b]) => n >= v.c || (v.p && b && n >= v.c - 25), g = CRED.map(G => ({ neg: G.filter(x => x[1] && !ap(x)).length, mal: G.filter(x => !x[1] && ap(x)).length })); return { ap, g, big: g[1].neg + ' de 8', bl: 'bons pagadores do sítio recusados (na cidade: ' + g[0].neg + ' de 8)', tex: 'Maus pagadores aprovados: ' + (g[0].mal + g[1].mal) + ' de 8. ' + (v.p ? 'Quem revê conversa, pede papéis e corrige parte das recusas.' : 'A mesma nota para todos pode errar mais com um grupo.') } },
  draw: (v, r, t) => { const X = n => 130 + n * 6.3; let s = '<rect width="800" height="420" fill="#fbf6ee"/>'; CRED.forEach((G, k) => { const y = 142 + k * 152; s += tx(20, y - 88, k ? 'sítio' : 'cidade', 28, 'start', TI) + `<path d="M${X(0)} ${y}H${X(100)}" stroke="#8a7d72" stroke-width="3"/>`; G.forEach(x => { const ok = r.ap(x), e = x[1] && !ok; s += `<g transform="translate(${n1(X(x[0]))} ${n1(y - (x[1] ? 0 : -46) + (e ? 2 * Math.sin(t * 5) : 0))}) scale(.78)" opacity="${ok || x[1] ? 1 : .5}"><circle cx="0" cy="-44" r="11" fill="${x[1] ? VDE : '#8a7d72'}"/><path d="M-15 0V-18q0 -12 15 -12t15 12V0Z" fill="${x[1] ? VDE : '#8a7d72'}"/>${e ? `<path d="M-15 -58L15 2M15 -58L-15 2" stroke="${VM}" stroke-width="6"/>` : ''}</g>` }) }); s += `<path d="M${n1(X(v.c) - 13)} 30V344" stroke="${VM}" stroke-width="5" stroke-dasharray="12 8"/>` + tx(X(v.c) - 4, 28, 'nota ' + v.c, 26, v.c > 60 ? 'end' : 'start', VM); return s + GTE(40, 404, VDE, .7) + tx(58, 400, 'paga', 25, 'start', TI) + GTE(160, 404, '#8a7d72', .7) + tx(178, 400, 'não paga', 25, 'start', TI) + `<path d="M330 376l22 24M352 376l-22 24" stroke="${VM}" stroke-width="6"/>` + tx(366, 400, 'paga, mas foi recusado', 25, 'start', TI) } });

}
