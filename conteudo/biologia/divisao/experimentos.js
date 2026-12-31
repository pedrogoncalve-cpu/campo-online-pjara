/* Experimentos novos da unidade de Divisão celular, reprodução e desenvolvimento (só existem no livro). */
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

/* Divisão celular, reprodução e desenvolvimento */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', TI = '#1a1412', vg = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',').replace('-', '−');
/* Cromátide: cápsula vertical com ponta colorida; p = [cor do corpo, cor da ponta] */
const fita = (x, y, h, p) => `<rect x="${n1(x - 6)}" y="${n1(y - h)}" width="12" height="${n1(2 * h)}" rx="6" fill="${p[0]}"/>` + (p[1] !== p[0] ? `<path d="M${n1(x - 6)} ${n1(y + h * .45)}h12V${n1(y + h - 6)}a6 6 0 0 1 -12 0Z" fill="${p[1]}"/>` : '');
const cro = c => c.f.length === 2 ? fita(c.x - 7.5, c.y, c.h, c.f[0]) + fita(c.x + 7.5, c.y, c.h, c.f[1]) + `<circle cx="${n1(c.x)}" cy="${n1(c.y - c.h * .12)}" r="6.5" fill="${TI}"/>` : fita(c.x, c.y, c.h, c.f[0]) + `<circle cx="${n1(c.x)}" cy="${n1(c.y - c.h * .12)}" r="4.5" fill="${TI}"/>`;
const L = 34, S = 19, sl = [AZ, AZ], sm = [VM, VM];
const divide = v => {
  const tr = v.d == 1 && v.x == 1, nd = v.d == 1 && v.x == 2, e = v.e;
  const LP = [sl, tr && e > 1 ? [AZ, VM] : sl], LM = [tr && e > 1 ? [VM, AZ] : sm, sm], SP = [sl, sl], SM = [sm, sm];
  const c = (x, y, h, f) => ({ x, y, h, f }), pos = [[-62, -32], [48, -48], [-30, 52], [62, 38]], tod = [[L, LP], [L, LM], [S, SP], [S, SM]];
  const um = (chr, rx = 190, ry = 132, nuc = 0) => [{ x: 400, y: 212, rx, ry, nuc, chr }];
  if (e == 0) return { nome: 'começo da interfase', cel: um(tod.map(([h, f], i) => c(pos[i][0], pos[i][1], h, [f[0]])), 150, 128, 1) };
  if (e == 1) return { nome: 'DNA duplicado (fase S)', cel: um(tod.map(([h, f], i) => c(pos[i][0], pos[i][1], h, f)), 165, 130, 1) };
  if (v.d == 0) {
    if (e == 2) return { nome: 'prófase', cel: um(tod.map(([h, f], i) => c(pos[i][0] * 1.3, pos[i][1] * 1.1, h, f)), 175, 130, 2) };
    const ys = [-88, -14, 46, 92];
    if (e == 3) return { nome: 'metáfase', fuso: 1, cel: um(tod.map(([h, f], i) => c(0, ys[i], h, f))) };
    const lado = (s, dx) => tod.map(([h, f], i) => c(s * dx, ys[i], h, [f[s < 0 ? 0 : 1]]));
    if (e == 4) return { nome: 'anáfase', fuso: 1, cel: um([...lado(-1, 78), ...lado(1, 78)], 215, 128) };
    const nu = s => tod.map(([h, f], i) => c((i % 2 ? 26 : -26), i < 2 ? -34 : 38, h, [f[s]]));
    if (e == 5) return { nome: 'telófase', junto: 1, cel: [0, 1].map(s => ({ x: 400 + (s ? 112 : -112), y: 212, rx: 122, ry: 118, nuc: 1, chr: nu(s) })) };
    return { nome: 'duas células iguais', cel: [0, 1].map(s => ({ x: 400 + (s ? 150 : -150), y: 212, rx: 118, ry: 118, nuc: 1, chr: nu(s) })) };
  }
  const sE = v.p ? SM : SP, sD = v.p ? SP : SM;
  if (e == 2) return { nome: 'prófase I: os pares se juntam', cel: um([c(-72, -10, L, LP), c(-41, -10, L, LM), c(48, 16, S, SP), c(79, 16, S, SM)], 175, 130, 2) };
  if (e == 3) return { nome: 'metáfase I: pares no meio', fuso: 1, cel: um([c(-16, -52, L, LP), c(16, -52, L, LM), c(-16, 48, S, sE), c(16, 48, S, sD)]) };
  if (e == 4) return { nome: 'anáfase I: o par se separa', fuso: 1, cel: um([c(-96, -52, L, LP), c(nd ? -58 : 92, -52, L, LM), c(-92, 48, S, sE), c(92, 48, S, sD)], 215, 128) };
  const A = [LP, ...(nd ? [LM] : [])].map(f => [L, f]).concat([[S, sE]]), B = (nd ? [] : [[L, LM]]).concat([[S, sD]]);
  if (e == 5) return { nome: 'metáfase II: duas células', fuso: 2, cel: [A, B].map((K, s) => ({ x: s ? 560 : 240, y: 212, rx: 132, ry: 122, chr: K.map(([h, f], i) => c(0, K.length == 1 ? 0 : K.length == 2 ? [-32, 44][i] : [-74, 2, 66][i], h, f)) })) };
  return { nome: 'quatro células com metade', cel: [A, A, B, B].map((K, i) => ({ x: 112 + i * 192, y: 212, rx: 88, ry: 88, nuc: 1, chr: K.map(([h, f], j) => c((j - (K.length - 1) / 2) * 32, 0, h, [f[i % 2]])) })) };
};
novo('siga-os-cromossomos', { t: 'Mitose e meiose: siga os cromossomos', c: [{ id: 'd', l: 'Divisão', opts: [[0, 'Mitose'], [1, 'Meiose']], v: 0 }, { id: 'e', l: 'Etapa', min: 0, max: 6, s: 1, v: 0, u: '' }, { id: 'x', l: 'Na meiose, o par', opts: [[0, 'Não troca'], [1, 'Troca pedaços'], [2, 'Não se separa']], v: 0 }, { id: 'p', l: 'Na meiose, a fila', opts: [[0, 'Arranjo 1'], [1, 'Arranjo 2']], v: 0 }],
  run: v => { const k = divide(v), C = k.cel.map(q => q.chr.length), D = k.cel.map(q => q.chr.reduce((a, b) => a + b.f.length, 0)), u = a => [...new Set(a)].join(' ou '), tip = new Set(k.cel.map(q => q.chr.map(b => b.h + b.f.map(f => f.join()).join('/')).join(';'))).size, on = k.junto ? 'núcleo' : 'célula';
    return { crom: C[0], dna: D[0], cel: C.length, tipos: tip, big: u(C), bl: (C[0] === 1 ? 'cromossomo' : 'cromossomos') + ' em cada ' + on, tex: 'Moléculas de DNA em cada ' + on + ': ' + u(D) + '. ' + (v.e < 6 ? (v.d == 0 && v.e == 4 ? 'As cópias se separaram: cada uma já conta como cromossomo.' : 'Azul: veio do pai. Vermelho: veio da mãe.') : v.d == 0 ? 'As duas células têm o mesmo conjunto da célula inicial.' : v.x == 2 ? 'O par longo foi inteiro para um lado: sobra em duas células e falta nas outras duas.' : `Combinações diferentes entre as quatro: ${tip}.`) } },
  draw: (v, r, t) => { const k = divide(v); let s = FUNDO; k.cel.forEach((q, i) => { const o = Math.sin(t * 1.1 + i * 2) * 1.6;
      s += `<ellipse cx="${q.x}" cy="${q.y}" rx="${n1(q.rx + o)}" ry="${n1(q.ry - o)}" fill="#fbe9d3" stroke="#c98a35" stroke-width="5"/>` });
    if (k.junto) s += `<rect x="391" y="180" width="18" height="64" fill="#fbe9d3"/>`;
    k.cel.forEach((q, i) => { if (q.nuc) s += `<ellipse cx="${q.x}" cy="${q.y}" rx="${n1(q.rx * .76)}" ry="${n1(q.ry * .78)}" fill="#eadcf1" stroke="#6d4b8a" stroke-width="3.5" stroke-dasharray="${q.nuc == 2 ? '6 16' : '16 5'}"/>`;
      if (k.fuso) { const X = q.rx - 14; q.chr.forEach(c => { [-1, 1].forEach(z => { if (c.x === 0 || c.x * z > 0) s += `<path d="M${n1(q.x + z * X)} ${q.y}L${n1(q.x + c.x)} ${n1(q.y + c.y - c.h * .12)}" stroke="#7d8f86" stroke-width="2.5" fill="none"/>` }) }); [-1, 1].forEach(z => { s += `<circle cx="${n1(q.x + z * X)}" cy="${q.y}" r="7" fill="#4c7a5d"/>` }) }
      q.chr.forEach((c, j) => { s += cro({ ...c, x: q.x + c.x + Math.sin(t * 1.3 + j * 1.7 + i) * 1.8, y: q.y + c.y + Math.cos(t * 1.1 + j) * 1.8 }) }) });
    return s + tx(400, 44, k.nome, 30, 'middle', TI) + tx(400, 388, `cromossomos: ${r.big}   ·   moléculas de DNA: ${[...new Set(k.cel.map(q => q.chr.reduce((a, b) => a + b.f.length, 0)))].join(' ou ')}`, 25, 'middle', cz) } });
/* Clivagem: volume total constante, divisões ao mesmo tempo */
const OVO = [100, 1200];
novo('do-zigoto-ao-embriao', { t: 'Do zigoto ao embrião', c: [{ id: 'n', l: 'Rodadas de divisão', min: 0, max: 9, s: 1, v: 0, u: '' }, { id: 'o', l: 'Embrião', opts: [[0, 'De gente'], [1, 'De sapo']], v: 0 }],
  run: v => { const N = 2 ** v.n, D = OVO[v.o] / Math.cbrt(N); return { N, D, big: vg(D, D < 100 ? 1 : 0).replace(/,0$/, '') + ' µm', bl: 'de diâmetro, em média, cada célula', tex: N < 2 ? 'Uma célula só: o zigoto. Aumente as rodadas.' : `Células: ${N}. O embrião não cresceu: o volume total é o mesmo do zigoto. Somadas, as superfícies das células cresceram ${vg(Math.cbrt(N), 1).replace(/,0$/, '')} vezes.` } },
  draw: (v, r, t) => { const N = r.N, R = 138, X = 210, Y = 214, q = R / Math.cbrt(N), nome = N < 2 ? 'zigoto' : N < 16 ? 'clivagem' : N < 128 ? 'mórula' : v.o ? 'blástula' : 'blastocisto'; let s = FUNDO;
    s += `<circle cx="${X}" cy="${Y}" r="${R + 13}" fill="#eef6fb" stroke="#9cc4de" stroke-width="7"/>`;
    const cel = (x, y, a, f, i) => { const o = Math.sin(t * 1.4 + i) * a * .03; s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(a + o)}" fill="${f}" stroke="#a5562c" stroke-width="${a > 20 ? 4 : 2}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(a * .3)}" fill="#7d4f9a"/>` };
    const F = '#f6c9a0', T = '#8fbfdf';
    if (N == 1) cel(X, Y, R, F, 0); else if (N == 2) [-1, 1].forEach((z, i) => cel(X + z * R * .5, Y, R * .62, F, i));
    else if (N == 4) [[-.45, -.32], [.45, -.32], [0, .5], [.02, -.02]].forEach(([a, b], i) => cel(X + a * R, Y + b * R, R * .5, F, i));
    else if (N < 128) { const M = N == 8 ? 8 : N == 16 ? 14 : N == 32 ? 26 : 44; for (let i = 0; i < M; i++) { const d = (R - q * .8) * Math.sqrt((i + .5) / M), a = i * 2.39996; cel(X + d * Math.cos(a), Y + d * Math.sin(a), q * .95, F, i) } }
    else { const m = Math.round(6.2832 * (R - q) / (1.75 * q)), cam = v.o ? 2 : 1; for (let k = cam - 1; k >= 0; k--) for (let i = 0; i < m; i++) { const a = i * 6.28319 / m + k * .2, d = R - q - k * q * 1.6; cel(X + d * Math.cos(a), Y + d * Math.sin(a), q * .95, v.o ? F : T, i) }
      const M = v.o ? 0 : Math.round(m * .75); for (let i = 0; i < M; i++) { const d = 46 * Math.sqrt((i + .5) / M), a = i * 2.39996; cel(X + d * Math.cos(a) * 1.35, Y - R + 2 * q + 40 + d * Math.sin(a) * .8, q * .95, F, i) } s += tx(X, Y + (v.o ? 8 : 44), 'cavidade', 23, 'middle', cz) }
    s += tx(X, 40, nome, 30, 'middle', TI) + tx(X, 393, N + (N < 2 ? ' célula' : ' células'), 25, 'middle', cz);
    const W = 610, a = 118 / Math.cbrt(N); s += `<circle cx="${W}" cy="${Y - 14}" r="118" fill="none" stroke="${cz}" stroke-width="3" stroke-dasharray="9 8"/>`; cel(W, Y - 14, a, F, 3);
    s += tx(W, 46, 'célula e zigoto (tracejado)', 23, 'middle', cz) + tx(W, 362, r.big, 32, 'middle', VM) + (N > 127 && !v.o ? tx(W, 393, 'azul: placenta · laranja: embrião', 22, 'middle', cz) : '');
    return s } });

}
