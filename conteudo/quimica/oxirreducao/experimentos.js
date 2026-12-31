/* Experimentos novos da unidade de Oxirredução (só existem no livro). */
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

/* Oxirredução */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
/* Do mais para o menos reativo; potenciais padrão de redução em V (OpenStax, apêndice L): Mg -2,372; Zn -0,7618; Fe -0,447; H 0; Cu +0,34; Ag +0,7996. */
const MET = [['Mg', 'magnésio', 2, -2.372, '#c9ced1'], ['Zn', 'zinco', 2, -.7618, '#a9b4ba'], ['Fe', 'ferro', 2, -.447, '#7d7a78'], ['Cu', 'cobre', 2, .34, '#b8623a'], ['Ag', 'prata', 1, .7996, '#dfe5e8']];
const SOI = [['MgSO₄', 'Mg', 2, -2.372, '#dcebf3', '#c9ced1', 'magnésio'], ['ZnSO₄', 'Zn', 2, -.7618, '#dcebf3', '#a9b4ba', 'zinco'], ['FeSO₄', 'Fe', 2, -.447, '#cfe3cf', '#7d7a78', 'ferro'], ['HCl', 'H', 1, 0, '#dcebf3', '', 'hidrogênio'], ['CuSO₄', 'Cu', 2, .34, '#7fbdf0', '#b8623a', 'cobre'], ['AgNO₃', 'Ag', 1, .7996, '#dcebf3', '#dfe5e8', 'prata']];
novo('metais-em-fila', { t: 'Metais em fila: quem reage com quem', c: [{ id: 'm', l: 'Lâmina de metal', opts: MET.map((x, i) => [i, `${x[1]} (${x[0]})`]), v: 2 }, { id: 's', l: 'Solução no copo', opts: SOI.map((x, i) => [i, `${x[0]}${x[1] === 'H' ? ' (íons H⁺)' : ''}`]), v: 0 }],
  run: v => { const M = MET[v.m], S = SOI[v.s], q = M[3] < S[3] - 1e-9, c = n => n > 1 ? n + ' ' : '', sup = n => n === 2 ? '²⁺' : '⁺', b = S[2] === 1 ? M[2] : 1, a = S[2] === 2 && M[2] === 1 ? 2 : 1, el = M[2] * a, prod = S[1] === 'H' ? (el / 2 > 1 ? el / 2 + ' ' : '') + 'H₂' : c(b) + S[1]; return { q, el, big: q ? 'Reage' : 'Não reage', bl: `${M[0]} em ${S[0]}`, tex: q ? `${c(a)}${M[0]} + ${c(b)}${S[1]}${sup(S[2])} → ${c(a)}${M[0]}${sup(M[2])} + ${prod}<br>O ${M[1]} oxida: perde elétrons. ${S[1] === 'Ag' ? 'A prata' : 'O ' + S[6]} reduz: ganha elétrons.`.replace('O prata', 'A prata') : M[0] === S[1] ? 'É o mesmo metal na lâmina e na solução.' : `${M[1] === 'prata' ? 'A prata segura' : 'O ' + M[1] + ' segura'} seus elétrons com mais força que ${S[1] === 'Ag' ? 'a prata' : 'o ' + S[6]}.` } },
  draw: (v, r, t) => { let s = FUNDO; const M = MET[v.m], S = SOI[v.s]; s += `<path d="M60 70V330q0 20 20 20H400q20 0 20 -20V70" fill="#fff" fill-opacity=".6" stroke="${TI}" stroke-width="5"/><path d="M63 130H417V328q0 19 -19 19H82q-19 0 -19 -19z" fill="${S[4]}"/>`;
    s += `<rect x="205" y="46" width="70" height="264" fill="${M[4]}" stroke="${TI}" stroke-width="3"/>` + tx(240, 34, M[0], 30, 'middle');
    if (r.q && S[1] !== 'H') { for (let i = 0; i < 26; i++) { const e = i % 2, y = 140 + (i >> 1) * 13; s += `<circle cx="${e ? 279 : 201}" cy="${y}" r="${8 + i % 3 * 2}" fill="${S[5]}" stroke="${cz}" stroke-width="1.5"/>` } s += tx(320, 335, 'depósito de ' + S[1], 24, 'middle', VM) }
    if (r.q && S[1] === 'H') for (let i = 0; i < 24; i++) s += `<circle cx="${(i % 2 ? 288 + (i * .7548777 % 1) * 40 : 192 - (i * .7548777 % 1) * 40).toFixed(0)}" cy="${(145 + (i * .5698403 % 1) * 170).toFixed(0)}" r="${6 + i % 3 * 2}" fill="#fff" stroke="${AZ}" stroke-width="2.5"/>`;
    s += tx(240, 385, 'solução de ' + S[0], 26, 'middle', cz) + tx(610, 40, 'mais reativo', 24, 'middle', VM) + tx(610, 398, 'menos reativo', 24, 'middle', cz);
    const L = ['Mg', 'Zn', 'Fe', 'H', 'Cu', 'Ag']; L.forEach((n, i) => { const y = 56 + i * 53, a = n === M[0], b = n === S[1]; s += `<rect x="530" y="${y}" width="160" height="44" rx="8" fill="${a ? VM : b ? AZ : '#fff'}" stroke="${TI}" stroke-width="2.5"/>` + tx(610, y + 32, n === 'H' ? 'H⁺' : n, 28, 'middle', a || b ? '#fff' : TI) });
    const ia = L.indexOf(M[0]), ib = L.indexOf(S[1]); if (r.q) { const y1 = 78 + ia * 53, y2 = 78 + ib * 53; s += `<path d="M694 ${y1}Q770 ${(y1 + y2) / 2} 706 ${y2}" fill="none" stroke="${OU}" stroke-width="7"/><path d="M712 ${y2 - 14}L694 ${y2 + 2}L718 ${y2 + 8}z" fill="${OU}"/>` + tx(752, y1 - 8 < 40 ? 60 : y1 - 8, 'e⁻', 28, 'middle', '#a87400') }
    return s } });

}
