/* Experimentos novos da unidade de Espaço agrário (só existem no livro). */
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

/* Constituição, arts. 184 a 186 e 243; Lei 8.629/1993, art. 6º; STF, ADI 3865 (2023) */
const TRAB = ['dentro da lei', 'irregular', 'análogo à escravidão'], FIM = { q: ['Perde a terra sem receber', 'Trabalho análogo à escravidão leva à expropriação, sem indenização, qualquer que seja o tamanho.'], t: ['Não pode ser desapropriada', 'Pequena ou média propriedade, com até 15 módulos fiscais, de quem só tem essa terra, não entra na reforma agrária.'], f: ['Não pode ser desapropriada', 'É produtiva e cumpre a função social.'], d: ['Pode ser desapropriada', 'O dono recebe indenização, mas em títulos da dívida agrária.'] };
novo('a-terra-cumpre-a-funcao-social', { t: 'A terra cumpre a função social?', c: [{ id: 'm', l: 'Tamanho (módulos)', min: 1, max: 60, s: 1, v: 30, u: '' }, { id: 'u', l: 'Terra usada', min: 0, max: 100, s: 10, v: 40, u: '%' }, { id: 'e', l: 'Eficiência', min: 0, max: 200, s: 10, v: 60, u: '%' }, { id: 'n', l: 'Lei ambiental', opts: [[1, 'cumpre'], [0, 'não cumpre']], v: 1 }, { id: 't', l: 'Trabalho', opts: TRAB.map((x, i) => [i, x]), v: 0 }],
  run: v => { const pr = v.u >= 80 && v.e >= 100, fs = pr && v.n == 1 && v.t == 0, k = v.t == 2 ? 'q' : v.m <= 15 ? 't' : fs ? 'f' : 'd'; const fal = []; if (v.u < 80) fal.push('usa menos de 80% da terra'); if (v.e < 100) fal.push('eficiência abaixo de 100%'); if (v.n == 0) fal.push('descumpre a lei ambiental'); if (v.t == 1) fal.push('descumpre a lei trabalhista');
    return { pr, fs, k, big: FIM[k][0], bl: v.m <= 4 ? 'pequena propriedade' : v.m <= 15 ? 'média propriedade' : 'grande propriedade', tex: FIM[k][1] + (k == 'd' ? ' Motivo: ' + fal.join('; ') + '.' : '') } },
  draw: (v, r) => { let s = '<rect width="800" height="420" fill="#fbf6ee"/>'; const L = Math.round(Math.sqrt(v.m / 60) * 250 + 66), x0 = 196 - L / 2, y0 = 218 - L / 2, h = L * .8; s += `<rect x="${n1(x0)}" y="${n1(y0)}" width="${L}" height="${L}" fill="#d9c69a" stroke="${TI}" stroke-width="3"/>` + `<rect x="${n1(x0)}" y="${n1(y0)}" width="${L}" height="${n1(L * .2)}" fill="${v.n == 1 ? '#3f7d47' : '#b98a55'}"/>`;
    const hu = h * v.u / 100; s += `<rect x="${n1(x0)}" y="${n1(y0 + L - hu)}" width="${L}" height="${n1(hu)}" fill="#a9b84a"/>`; const nl = Math.round(hu / 13); for (let i = 0; i < nl; i++) s += `<path d="M${n1(x0 + 6)} ${n1(y0 + L - 7 - i * 13)}H${n1(x0 + L - 6)}" stroke="#5f7a2c" stroke-width="${n1(1 + v.e / 50)}" stroke-dasharray="7 4"/>`;
    if (v.n == 1) { const q = Math.floor(L / 20); for (let i = 0; i < q; i++) s += `<circle cx="${n1(x0 + 10 + i * 20)}" cy="${n1(y0 + L * .1)}" r="${n1(Math.min(9, L * .08))}" fill="#2e6b3a"/>` } s += tx(196, 402, r.bl, 22, 'middle', cz) + (L > 150 ? halo(tx(196, y0 + L * .1 + 8, v.n == 1 ? 'mata protegida' : 'mata derrubada', 22, 'middle', v.n == 1 ? VDE : VM)) : '');
    [['terra usada: ' + v.u + '%', v.u >= 80], ['eficiência: ' + v.e + '%', v.e >= 100], ['meio ambiente', v.n == 1], ['trabalho', v.t == 0]].forEach(([t, ok], i) => { const y = 78 + i * 60; s += `<circle cx="446" cy="${y}" r="19" fill="${ok ? VDE : VM}"/>` + (ok ? lin(`M437 ${y}l7 8 12-16`, '#fff', 5) : lin(`M438 ${y - 8}l16 16M454 ${y - 8}l-16 16`, '#fff', 5)) + tx(478, y + 8, t, 24, 'start', TI) });
    const c = r.k == 'q' ? VM : r.k == 'd' ? '#a85a00' : VDE; s += `<rect x="420" y="302" width="360" height="82" rx="10" fill="${c}"/>` + tx(600, 336, r.k == 'q' ? 'perde a terra' : r.k == 'd' ? 'pode ser' : 'não pode ser', 24, 'middle', '#fff') + tx(600, 368, r.k == 'q' ? 'sem indenização' : 'desapropriada', 24, 'middle', '#fff'); return s } });
const REA = x => 'R$ ' + (Math.round(x * 100) / 100).toFixed(2).replace('.', ',');
novo('o-caminho-do-alimento-ate-o-prato', { t: 'O caminho do alimento até o prato', c: [{ id: 'p', l: 'Preço pago na roça', min: 1, max: 5, s: .5, v: 2, u: ' R$/kg' }, { id: 'i', l: 'Intermediários', min: 0, max: 4, s: 1, v: 3, u: '' }, { id: 'm', l: 'Acréscimo de cada um', min: 10, max: 60, s: 5, v: 30, u: '%' }, { id: 'f', l: 'Frete e embalagem', min: 0, max: 2, s: .5, v: 1, u: ' R$/kg' }, { id: 'd', l: 'Estraga no caminho', min: 0, max: 40, s: 5, v: 20, u: '%' }],
  run: v => { const b = (v.p + v.f) / (1 - v.d / 100), F = b * Math.pow(1 + v.m / 100, v.i), q = 100 * v.p / F; return { F, q, pe: b - v.p - v.f, ma: F - b, big: REA(F) + ' por quilo', bl: 'é o que o consumidor paga', tex: 'Ficam na roça ' + REA(v.p) + ', ou ' + Math.round(q) + '% do preço final.' } },
  draw: (v, r) => { let s = '<rect width="800" height="420" fill="#fbf6ee"/><rect y="176" width="800" height="16" fill="#8a7a6a"/>'; const N = v.i + 2, X = i => 70 + i * 660 / (N - 1); for (let i = 0; i < N; i++) { const x = X(i); if (!i) s += `<path d="M${x - 44} 176V116L${x} 84L${x + 44} 116V176Z" fill="#dfb98a"/><path d="M${x - 54} 120L${x} 78L${x + 54} 120" stroke="${VM}" stroke-width="9" fill="none"/>` + tx(x, 46, 'roça', 24, 'middle', TI); else if (i == N - 1) s += `<circle cx="${x}" cy="130" r="44" fill="#fff" stroke="${cz}" stroke-width="4"/><circle cx="${x}" cy="130" r="26" fill="#a9b84a"/>` + tx(x, 46, 'prato', 24, 'middle', TI); else s += `<rect x="${x - 40}" y="112" width="80" height="64" fill="${AZ}"/><path d="M${x - 46} 112H${x + 46}V96H${x - 46}Z" fill="#c78a12"/>` + tx(x, 154, '+' + v.m + '%', 22, 'middle', '#fff') }
    for (let i = 0; i < N - 1; i++) { const a = X(i) + 62, b = X(i + 1) - 62; s += b - a > 14 ? `<path d="M${n1(a)} 142H${n1(b - 12)}" stroke="${TI}" stroke-width="5"/><path d="M${n1(b)} 142l-16-10v20Z" fill="${TI}"/>` : '' }
    const P = [[v.p, VDE, 'roça'], [v.f, '#c78a12', 'frete'], [r.pe, VM, 'perda'], [r.ma, AZ, 'intermediários']]; let x = 30; P.forEach(([y, c]) => { const w = 740 * y / r.F; s += `<rect x="${n1(x)}" y="234" width="${n1(w)}" height="62" fill="${c}"/>`; x += w });
    s += tx(30, 222, 'na roça: ' + Math.round(r.q) + '%', 24, 'start', VDE); P.forEach(([y, c, t], i) => { const X0 = [30, 196, 372, 548][i]; s += `<rect x="${X0}" y="322" width="24" height="24" rx="4" fill="${c}"/>` + tx(X0 + 32, 342, t, 22, 'start', TI) + tx(X0 + 32, 374, REA(y), 22, 'start', cz) }); return s } });

}
