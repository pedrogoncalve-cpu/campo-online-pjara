/* Experimentos novos da unidade de Reações químicas (só existem no livro). */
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

/* Reações */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
/* Massas arredondadas: Mg 24, O 16. Proporção fixa 3 : 2. */
novo('a-receita-fixa', { t: 'A receita fixa de Proust', c: [{ id: 'a', l: 'Magnésio', min: 0, max: 24, s: 1, v: 12, u: 'g' }, { id: 'b', l: 'Oxigênio', min: 0, max: 24, s: 1, v: 16, u: 'g' }],
  run: v => { const k = Math.min(v.a / 3, v.b / 2), sa = v.a - 3 * k, sb = v.b - 2 * k, p = 5 * k; return { p, sa, sb, big: br(p, 1) + ' g', bl: 'Óxido de magnésio formado', tex: `Antes: ${v.a} + ${v.b} = ${v.a + v.b} g.<br>Depois: ${br(p, 1)} g de óxido${sa > .01 ? ' + ' + br(sa, 1) + ' g de magnésio que sobrou' : sb > .01 ? ' + ' + br(sb, 1) + ' g de oxigênio que sobrou' : ', sem sobra'}.` } },
  draw: (v, r) => { let s = FUNDO; const H = m => m * 6.2, col = (x, partes, t) => { let y = 340; partes.forEach(([m, c, n]) => { if (m < .05) return; const h = H(m); y -= h; s += `<rect x="${x}" y="${y.toFixed(1)}" width="150" height="${h.toFixed(1)}" fill="${c}" stroke="${TI}" stroke-width="3"/>`; if (h > 26) s += tx(x + 75, y + h / 2 + 9, n, 26, 'middle') }); s += tx(x + 75, 376, t, 26, 'middle', cz) };
    s += `<path d="M50 341H750" stroke="${TI}" stroke-width="5"/>`; col(110, [[v.a, '#c9c1ba', 'Mg ' + v.a + ' g'], [v.b, '#efa59f', 'O₂ ' + v.b + ' g']], 'antes'); col(500, [[r.p, '#f7e3a1', 'MgO ' + br(r.p, 1) + ' g'], [r.sa, '#c9c1ba', 'Mg ' + br(r.sa, 1) + ' g'], [r.sb, '#efa59f', 'O₂ ' + br(r.sb, 1) + ' g']], 'depois');
    return s + `<path d="M300 200H440" stroke="${VM}" stroke-width="8"/><path d="M440 178l34 22l-34 22z" fill="${VM}"/>` + tx(372, 170, 'queima', 28, 'middle', VM) + tx(372, 252, v.a + v.b + ' g', 30, 'middle') + tx(372, 284, 'nos dois lados', 24, 'middle', cz) } });

const FRA = [['NaCl', 'cloreto de sódio', 'Na', 'Cl'], ['AgNO₃', 'nitrato de prata', 'Ag', 'NO3'], ['CaCl₂', 'cloreto de cálcio', 'Ca', 'Cl'], ['Na₂CO₃', 'carbonato de sódio', 'Na', 'CO3'], ['HCl', 'ácido clorídrico', 'H', 'Cl'], ['NaOH', 'hidróxido de sódio', 'Na', 'OH'], ['CuSO₄', 'sulfato de cobre', 'Cu', 'SO4'], ['KNO₃', 'nitrato de potássio', 'K', 'NO3']];
const RXI = { AgCl: ['ppt', 'Ag⁺ + Cl⁻ → AgCl', 'cloreto de prata, sólido branco', '#fff'], AgCO3: ['ppt', '2 Ag⁺ + CO₃²⁻ → Ag₂CO₃', 'carbonato de prata, sólido amarelado', '#f1e6b0'], AgOH: ['ppt', '2 Ag⁺ + 2 OH⁻ → Ag₂O + H₂O', 'óxido de prata, sólido marrom', '#6b4a33'], CaCO3: ['ppt', 'Ca²⁺ + CO₃²⁻ → CaCO₃', 'carbonato de cálcio, sólido branco', '#fff'], CuOH: ['ppt', 'Cu²⁺ + 2 OH⁻ → Cu(OH)₂', 'hidróxido de cobre, sólido azul-claro', '#8cc3ea'], CuCO3: ['ppt', '', 'carbonato básico de cobre, sólido azul-esverdeado', '#7cc4b4'], AgSO4: ['pou', '2 Ag⁺ + SO₄²⁻ → Ag₂SO₄', 'sulfato de prata, pouco solúvel', '#fff'], CaOH: ['pou', 'Ca²⁺ + 2 OH⁻ → Ca(OH)₂', 'hidróxido de cálcio, pouco solúvel', '#fff'], CaSO4: ['pou', 'Ca²⁺ + SO₄²⁻ → CaSO₄', 'sulfato de cálcio, pouco solúvel', '#fff'], HCO3: ['gas', '2 H⁺ + CO₃²⁻ → H₂O + CO₂', 'gás carbônico', ''], HOH: ['neu', 'H⁺ + OH⁻ → H₂O', 'água', ''] };
novo('misture-e-observe', { t: 'Misture e observe: haverá reação?', c: [{ id: 'a', l: 'Frasco da esquerda', opts: FRA.map((x, i) => [i, `${x[0]} (${x[1]})`]), v: 0 }, { id: 'b', l: 'Frasco da direita', opts: FRA.map((x, i) => [i, `${x[0]} (${x[1]})`]), v: 7 }],
  run: v => { const A = FRA[v.a], B = FRA[v.b], q = v.a === v.b ? null : RXI[A[2] + B[3]] || RXI[B[2] + A[3]], k = q ? q[0] : 'nada'; return { k, q, big: { ppt: 'Precipitou', pou: 'Turvou', gas: 'Borbulhou', neu: 'Esquentou', nada: 'Nada mudou' }[k], bl: `${A[0]} + ${B[0]}`, tex: k === 'nada' ? (v.a === v.b ? 'É a mesma solução nos dois frascos.' : 'Os íons só se misturaram. Nenhum par formou sólido, gás ou água.') : `Formou-se ${q[2]}.${q[1] ? '<br>' + q[1] : ''}${k === 'pou' ? '<br>Em soluções muito diluídas, nada se vê.' : k === 'neu' ? '<br>Só o termômetro denuncia a reação.' : ''}` } },
  draw: (v, r) => { let s = FUNDO; const A = FRA[v.a], B = FRA[v.b], cor = q => q[0] === 'CuSO₄' ? '#7fbdf0' : '#dcebf3', tubo = (x, q) => { s += `<path d="M${x} 60v120a38 38 0 0 0 76 0V60z" fill="#fff" fill-opacity=".6" stroke="${TI}" stroke-width="4"/><path d="M${x + 3} 100v80a35 35 0 0 0 70 0v-80z" fill="${cor(q)}"/>` + tx(x + 38, 44, q[0], 30) }; tubo(70, A); tubo(230, B); s += tx(188, 150, '+', 46);
    s += `<path d="M345 150H415" stroke="${VM}" stroke-width="7"/><path d="M415 132l28 18l-28 18z" fill="${VM}"/>`;
    const cu = (A[0] === 'CuSO₄' || B[0] === 'CuSO₄'), mix = cu ? (r.k === 'ppt' ? '#d3e8f3' : '#b1d7f2') : '#dcebf3'; s += `<path d="M490 60V320q0 20 20 20H720q20 0 20 -20V60" fill="#fff" fill-opacity=".6" stroke="${TI}" stroke-width="5"/><path d="M493 130H737V318q0 19 -19 19H512q-19 0 -19 -19z" fill="${r.k === 'pou' ? (cu ? '#c6dfec' : '#eef0ee') : mix}"/>`;
    if (r.k === 'ppt' || r.k === 'pou') { const c = r.q[3]; for (let i = 0; i < (r.k === 'ppt' ? 34 : 18); i++) s += `<circle cx="${(508 + (Math.sin(i * 12.9898) * 43758.55 % 1 + 1) % 1 * 214).toFixed(0)}" cy="${(146 + (Math.sin(i * 78.233) * 12543.21 % 1 + 1) % 1 * 134).toFixed(0)}" r="5" fill="${c}" stroke="${cz}" stroke-width="1.5"/>`; const h = r.k === 'ppt' ? 46 : 18; s += `<path d="M494 ${336 - h}Q615 ${322 - h} 736 ${336 - h}V318q0 18 -18 18H512q-18 0 -18 -18z" fill="${c}" stroke="${cz}" stroke-width="2"/>` }
    if (r.k === 'gas') for (let i = 0; i < 26; i++) s += `<circle cx="${510 + (i * 67) % 210}" cy="${96 + (i * 53) % 225}" r="${5 + i % 4 * 2.5}" fill="#fff" stroke="${AZ}" stroke-width="2.5"/>`;
    if (r.k === 'neu') s += `<rect x="604" y="80" width="22" height="200" rx="11" fill="#fff" stroke="${TI}" stroke-width="3"/><rect x="610" y="120" width="10" height="150" fill="${VM}"/><circle cx="615" cy="288" r="20" fill="${VM}" stroke="${TI}" stroke-width="3"/>`;
    return s + tx(188, 300, { ppt: 'sólido no fundo', pou: 'sólido em suspensão', gas: 'gás escapando', neu: 'líquido mais quente', nada: 'líquido igual' }[r.k], 30, 'middle', r.k === 'nada' ? cz : VM) + tx(615, 380, 'depois de misturar', 24, 'middle', cz) } });

}
