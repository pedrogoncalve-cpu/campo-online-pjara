/* Experimentos novos da unidade de Tabela periódica (só existem no livro). */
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

/* Tabela */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
/* Raio covalente: Cordero e outros, 2008 (pm). Energia de ionização: NIST (eV), convertida em kJ/mol por 96,485. Eletronegatividade: escala de Pauling; 0 = sem valor. */
const ELT = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' '), NTB = 'hidrogênio hélio lítio berílio boro carbono nitrogênio oxigênio flúor neônio sódio magnésio alumínio silício fósforo enxofre cloro argônio potássio cálcio escândio titânio vanádio cromo manganês ferro cobalto níquel cobre zinco gálio germânio arsênio selênio bromo criptônio'.split(' ');
const PRP = [['Raio do átomo', 'pm', 250, [31, 28, 128, 96, 84, 76, 71, 66, 57, 58, 166, 141, 121, 111, 107, 105, 102, 106, 203, 176, 170, 160, 153, 139, 139, 132, 126, 124, 132, 122, 122, 120, 119, 120, 120, 116]], ['Energia de ionização', 'kJ/mol', 2600, [13.598, 24.587, 5.392, 9.323, 8.298, 11.26, 14.534, 13.618, 17.423, 21.565, 5.139, 7.646, 5.986, 8.152, 10.487, 10.36, 12.968, 15.76, 4.341, 6.113, 6.561, 6.828, 6.746, 6.767, 7.434, 7.902, 7.881, 7.64, 7.726, 9.394, 5.999, 7.899, 9.789, 9.752, 11.814, 14].map(x => x * 96.485)], ['Eletronegatividade', '', 4.4, [2.2, 0, .98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0, .93, 1.31, 1.61, 1.9, 2.19, 2.58, 3.16, 0, .82, 1, 1.36, 1.54, 1.63, 1.66, 1.55, 1.83, 1.88, 1.91, 1.9, 1.65, 1.81, 2.01, 2.18, 2.55, 2.96, 0]]];
const perT = z => z < 3 ? 1 : z < 11 ? 2 : z < 19 ? 3 : 4, grpT = z => z === 1 ? 1 : z === 2 ? 18 : z < 5 ? z - 2 : z < 11 ? z + 8 : z < 13 ? z - 10 : z < 19 ? z : z - 18;
novo('o-sobe-e-desce-das-propriedades', { t: 'O sobe e desce das propriedades', c: [{ id: 'p', l: 'Propriedade', opts: PRP.map((x, i) => [i, x[0]]), v: 0 }, { id: 'Z', l: 'Elemento (número atômico)', min: 1, max: 36, s: 1, v: 11, u: '' }],
  run: v => { const [n, u, , D] = PRP[v.p], x = D[v.Z - 1], a = v.Z > 1 ? D[v.Z - 2] : 0, mesmo = v.Z > 1 && perT(v.Z) === perT(v.Z - 1), f = y => v.p === 2 ? br(y, 2) : br(y, 0); return { x, cai: mesmo && x < a, mesmo, big: x ? f(x) + (u ? ' ' + u : '') : 'sem valor', bl: `${n}: ${NTB[v.Z - 1]} (${ELT[v.Z - 1]})`, tex: `${perT(v.Z)}º período, grupo ${grpT(v.Z)}.<br>${v.Z === 1 ? 'É o primeiro da lista.' : !x ? 'Os gases nobres leves quase não formam ligações: não recebem valor nesta escala.' : !mesmo ? `Começou um período novo${v.p === 0 ? ': há uma camada a mais, e o raio salta.' : v.p === 1 ? ': o elétron de fora está mais longe, e o valor despenca.' : '.'}` : `Em relação ao vizinho da esquerda (${ELT[v.Z - 2]}), o valor ${Math.abs(x - a) < .5 && v.p < 2 ? 'ficou igual' : x > a ? 'subiu' : 'caiu'}.`}` } },
  draw: (v, r) => { const [n, u, mx, D] = PRP[v.p], X = z => 78 + (z - 1) * 20.2, Y = y => 362 - y / mx * 290; let s = FUNDO; [[3, 10], [19, 36]].forEach(([a, b]) => s += `<rect x="${(X(a) - 10).toFixed(1)}" y="56" width="${((b - a + 1) * 20.2).toFixed(1)}" height="306" fill="#eadfd3"/>`);
    ['1º', '2º período', '3º período', '4º período'].forEach((q, i) => s += tx([X(1.5), X(6.5), X(14.5), X(27.5)][i], 394, q, 24, 'middle', cz)); s += `<path d="M66 56V362H796" stroke="${TI}" stroke-width="3" fill="none"/>`;
    let P = [], L = ''; D.forEach((y, i) => { if (y) P.push([X(i + 1), Y(y)]); else { if (P.length) L += 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'); P = [] } }); if (P.length) L += 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'); s += `<path d="${L}" stroke="${cz}" stroke-width="3" fill="none"/>`;
    D.forEach((y, i) => { if (!y) return; const z = i + 1, g = grpT(z), c = g === 1 && z > 1 ? VM : g === 18 ? '#7a4fa3' : g === 17 ? AZ : '#fff'; s += `<circle cx="${X(z).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6.5" fill="${c}" stroke="${TI}" stroke-width="2"/>` });
    const y = D[v.Z - 1] || 0, xx = X(v.Z), yy = Y(y); s += `<circle cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" r="13" fill="none" stroke="${VM}" stroke-width="5"/>` + tx(Math.max(96, Math.min(770, xx)), Math.max(82, yy - 22), ELT[v.Z - 1], 32, 'middle', VM);
    return s + tx(16, 36, n + (u ? ' (' + u + ')' : ''), 26, 'start') + `<circle cx="462" cy="28" r="8" fill="${VM}"/>` + tx(476, 36, 'grupo 1', 22, 'start') + `<circle cx="610" cy="28" r="8" fill="${AZ}"/>` + tx(624, 36, '17', 22, 'start') + `<circle cx="690" cy="28" r="8" fill="#7a4fa3"/>` + tx(704, 36, '18', 22, 'start') } });

/* Massas atômicas abreviadas da IUPAC. */
const TRI = [['Lítio', 'Li', 6.94, 'Sódio', 'Na', 22.99, 'Potássio', 'K', 39.1], ['Enxofre', 'S', 32.06, 'Selênio', 'Se', 78.97, 'Telúrio', 'Te', 127.6], ['Cloro', 'Cl', 35.45, 'Bromo', 'Br', 79.9, 'Iodo', 'I', 126.9], ['Cálcio', 'Ca', 40.08, 'Estrôncio', 'Sr', 87.62, 'Bário', 'Ba', 137.33]];
novo('adivinhe-o-elemento-do-meio', { t: 'Adivinhe o elemento do meio', c: [{ id: 'e', l: 'Trio de elementos parecidos', opts: TRI.map((x, i) => [i, `${x[1]}, ${x[4]}, ${x[7]}`]), v: 0 }, { id: 'm', l: 'Seu palpite para a massa do elemento do meio', min: 0, max: 150, s: 1, v: 60, u: 'u' }],
  run: v => { const T3 = TRI[v.e], err = Math.abs(v.m - T3[5]), ok = err <= 2; return { err, ok, big: ok ? 'Acertou' : v.m > T3[5] ? 'Pesado demais' : 'Leve demais', bl: `${T3[3]} com ${v.m} u`, tex: `${T3[0]}: ${br(T3[2], 2)} u. ${T3[6]}: ${br(T3[8], 2)} u.<br>${ok ? `A massa medida é ${br(T3[5], 2)} u. A média dos vizinhos dá ${br((T3[2] + T3[8]) / 2, 2)} u.` : 'Os três reagem de modo parecido. Use os dois vizinhos para prever o do meio.'}` } },
  draw: (v, r) => { const T3 = TRI[v.e]; let s = FUNDO; const card = (y, sy, n, m, c) => `<rect x="60" y="${y}" width="250" height="112" rx="8" fill="${c}" stroke="${TI}" stroke-width="4"/>` + tx(112, y + 72, sy, 52) + tx(294, y + 48, n, 26, 'end') + tx(294, y + 86, m, 28, 'end', VM);
    s += card(22, T3[1], T3[0], br(T3[2], 2), '#fff') + card(150, T3[4], T3[3], r.ok ? br(T3[5], 2) : '?', r.ok ? '#d5ead9' : '#f8dfa0') + card(278, T3[7], T3[6], br(T3[8], 2), '#fff');
    const Y = m => 30 + m / 150 * 350; s += `<path d="M560 30V380" stroke="${TI}" stroke-width="4"/>`; for (let m = 0; m <= 150; m += 25) s += `<path d="M560 ${Y(m)}h-14" stroke="${TI}" stroke-width="3"/>` + tx(538, Y(m) + 8, m, 22, 'end', cz);
    [[T3[2], T3[1]], [T3[8], T3[7]]].forEach(([m, q]) => s += `<circle cx="560" cy="${Y(m).toFixed(1)}" r="11" fill="${AZ}"/>` + tx(584, Y(m) + 9, q, 28, 'start', AZ));
    return s + `<path d="M572 ${Y(v.m).toFixed(1)}l26 -14v28z" fill="${r.ok ? '#2e8b57' : VM}"/>` + tx(606, Y(v.m) + 9, r.ok ? T3[4] + ' é aqui' : 'palpite', 28, 'start', r.ok ? '#2e8b57' : VM) + tx(700, 30, 'massa (u)', 24, 'middle', cz) } });

}
