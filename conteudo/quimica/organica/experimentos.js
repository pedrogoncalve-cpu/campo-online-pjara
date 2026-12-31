/* Experimentos novos da unidade de Química orgânica (só existem no livro). */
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

/* Cadeia de carbono: regras da Iupac para alcanos, alcenos e alcinos de cadeia aberta, com até dois ramos metila */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', TI = '#1a1412';
const PRF = ['', 'met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct'], SB = s => String(s).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const cadeia = v => {
  const q = v.r == 0 ? 0 : v.r == 3 ? 2 : 1, p = v.r == 2 ? 3 : 2, pontas = v.r == 2 && v.n == 3, L = pontas ? 4 : v.n, c = v.n + q, h = 2 * c + 2 - 2 * v.g;
  const lig2 = q && p == 2 ? (1 + v.g) + 1 + q : 0, ok = lig2 <= 4, ram = q > 0 && !pontas;
  const pos = v.g == 0 ? Math.min(p, v.n + 1 - p) : p, me = ram ? (q == 2 ? '2,2-dimetil' : pos + '-metil') : '', base = PRF[L], fim = ['ano', 'eno', 'ino'][v.g];
  const nome = me + (me && base[0] == 'h' ? '-' : '') + base + (v.g && (L > 3 || ram) ? '-1-' + fim : fim); return { q, p, pontas, L, c, h, lig2, ok, ram, nome }
};
novo('monte-a-cadeia-de-carbono', { t: 'Monte a cadeia de carbono', c: [{ id: 'n', l: 'Carbonos em linha', min: 3, max: 8, s: 1, v: 4, u: '' }, { id: 'g', l: 'Ligação entre C1 e C2', opts: [[0, 'Simples'], [1, 'Dupla'], [2, 'Tripla']], v: 0 }, { id: 'r', l: 'Ramos CH₃', opts: [[0, 'Nenhum'], [1, 'Um no C2'], [2, 'Um no C3'], [3, 'Dois no C2']], v: 0 }, { id: 'd', l: 'Desenho', opts: [[0, 'Com letras'], [1, 'Em linhas']], v: 0 }],
  run: v => { const k = cadeia(v); if (!k.ok) return { c: 0, h: 0, m: 0, ram: 0, ok: 0, big: 'Não existe', bl: 'o C2 ficaria com ' + k.lig2 + ' ligações', tex: 'O carbono faz quatro ligações. Tire um ramo do C2 ou troque a ligação múltipla.' };
    return { c: k.c, h: k.h, m: 12 * k.c + k.h, ram: k.ram ? 1 : 0, ok: 1, big: 'C' + SB(k.c) + 'H' + SB(k.h), bl: k.nome, tex: (k.pontas ? 'Ramo na ponta não é ramo: a cadeia só ficou mais comprida. ' : '') + ['Alcano', 'Alceno', 'Alcino'][v.g] + ' de cadeia aberta, ' + (k.ram ? 'ramificada' : 'normal') + ' e ' + (v.g ? 'insaturada' : 'saturada') + '. Massa molar: ' + (12 * k.c + k.h) + ' g/mol.' } },
  draw: (v, r, t) => { const k = cadeia(v), n = v.n, D = Math.min(112, 660 / (n - 1)), X0 = 400 - D * (n - 1) / 2; let s = FUNDO; const at = [], bd = [];
    for (let i = 0; i < n; i++) at.push({ x: X0 + i * D, y: 198 + (i % 2 ? -34 : 34), b: 0, m: 0 });
    for (let i = 1; i < n; i++) bd.push([i - 1, i, i == 1 ? v.g + 1 : 1]);
    const ramo = (i, dx, dy) => { at.push({ x: at[i].x + dx, y: at[i].y + dy, b: 0, m: 1 }); bd.push([i, at.length - 1, 1]) };
    if (v.r == 1) ramo(1, 0, -92); if (v.r == 2) { if (n == 3) ramo(2, D * .9, -68); else ramo(2, 0, 92) } if (v.r == 3) { ramo(1, -46, -84); ramo(1, 46, -84) }
    for (const [a, b, m] of bd) { at[a].b += m; at[b].b += m; const p = at[a], q = at[b], L = Math.hypot(q.x - p.x, q.y - p.y), ux = -(q.y - p.y) / L, uy = (q.x - p.x) / L; for (const o of [[0], [-6, 6], [-10, 0, 10]][m - 1]) s += `<path d="M${n1(p.x + ux * o)} ${n1(p.y + uy * o)}L${n1(q.x + ux * o)} ${n1(q.y + uy * o)}" stroke="${m > 1 ? VM : TI}" stroke-width="5" stroke-linecap="round"/>` }
    at.forEach((a, i) => { const mau = a.b > 4, h = 4 - a.b; if (v.d == 0 || mau) { const w = mau || h == 0 ? 34 : h == 1 ? 48 : 60; s += `<rect x="${n1(a.x - w / 2)}" y="${n1(a.y - 19)}" width="${w}" height="38" rx="9" fill="${mau ? VM : a.m ? '#dfeefa' : '#fff'}" stroke="${mau ? VM : a.m ? AZ : cz}" stroke-width="2.5"/>` + tx(a.x, a.y + 9, mau || h == 0 ? 'C' : 'CH' + (h > 1 ? SB(h) : ''), 25, 'middle', mau ? '#fff' : a.m ? AZ : TI) } else s += `<circle cx="${n1(a.x)}" cy="${n1(a.y)}" r="6" fill="${a.m ? AZ : TI}"/>`; });
    for (let i = 0; i < n; i++) { const alto = i % 2, bx = v.r == 2 && i == 2 && n > 3; s += tx(at[i].x + (bx ? 34 : 0), at[i].y + (alto && !(v.r == 1 || v.r == 3) ? -30 : alto && i != 1 ? -30 : 46), String(i + 1), 23, 'middle', cz) }
    return s + tx(400, 46, r.ok ? k.nome : 'carbono com ' + k.lig2 + ' ligações: não existe', 30, 'middle', r.ok ? VD : VM) + tx(400, 384, v.d ? 'cada ponta ou dobra é um carbono; os H não aparecem' : 'cada carbono completa quatro ligações com hidrogênios', 25, 'middle', cz) } });

}
