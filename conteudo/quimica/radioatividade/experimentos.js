/* Experimentos novos da unidade de Radioatividade (só existem no livro). */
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

/* Radioatividade: γ de 662 keV (césio-137) com coeficientes do NIST; β com faixa empírica para energia máxima de 1,7 MeV (fósforo-32); α do amerício-241 */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
const RAD = [['alfa', 'α', VM], ['beta', 'β', AZ], ['gama', 'γ', VD]], BAR = [['papel', .8, .0775, '#fbf6e6'], ['alumínio', 2.7, .0746, '#cdd3d8'], ['chumbo', 11.35, .11, '#6f737b']];
const passa = (f, m, mm) => { const g = mm / 10 * BAR[m][1]; return f == 0 ? (g > .006 ? 0 : 1) : f == 1 ? (g >= .79 ? 0 : Math.exp(-9.2 * g)) : Math.exp(-BAR[m][2] * g) };
novo('papel-aluminio-chumbo', { t: 'Papel, alumínio ou chumbo?', c: [{ id: 'f', l: 'Radiação', opts: [[0, 'Alfa'], [1, 'Beta'], [2, 'Gama']], v: 0 }, { id: 'm', l: 'Barreira', opts: [[0, 'Papel'], [1, 'Alumínio'], [2, 'Chumbo']], v: 0 }, { id: 'x', l: 'Espessura da barreira', min: 0, max: 50, s: .5, v: 0, u: ' mm' }],
  run: v => { const p = 100 * passa(v.f, v.m, v.x); return { p, big: (p > 0 && p < .1 ? 'menos de 0,1' : br(p, p < 10 ? 1 : 0)) + '%', bl: 'da radiação atravessa', tex: ['Partículas alfa são pesadas e têm carga 2+. Param logo.', 'Partículas beta são elétrons rápidos. Uma chapa fina de metal as detém.', 'Raios gama não têm massa nem carga. A barreira enfraquece o feixe, mas nunca chega a zero.'][v.f] } },
  draw: (v, r, t) => { const [nm, sb, c] = RAD[v.f], B = BAR[v.m], X0 = 330, W = v.x * 3.4, X1 = X0 + W, N = 14; let s = FUNDO;
    s += `<rect x="24" y="112" width="92" height="176" rx="10" fill="#8a8f98" stroke="${TI}" stroke-width="5"/><rect x="80" y="126" width="40" height="148" fill="#f7f1ea" stroke="${TI}" stroke-width="4"/>` + tx(58, 218, sb, 46, 'middle', '#fff') + tx(70, 320, 'fonte ' + nm, 25);
    if (v.x > 0) s += `<rect x="${X0}" y="70" width="${n1(Math.max(W, 3))}" height="260" fill="${B[3]}" stroke="${TI}" stroke-width="4"/>` + tx(X0 + W / 2, 52, B[0] + ', ' + br(v.x, 1) + ' mm', 25); else s += `<path d="M${X0} 70V330" stroke="${cz}" stroke-width="3" stroke-dasharray="8 8"/>` + tx(X0, 52, 'sem barreira', 25, 'middle', cz);
    s += `<path d="M640 120H700V280H640Q620 200 640 120z" fill="#fff" stroke="${TI}" stroke-width="5"/>` + tx(700, 100, 'detector', 25) + tx(712, 212, r.p > 0 && r.p < .1 ? '&lt; 0,1%' : br(r.p, r.p < 10 ? 1 : 0) + '%', 30, 'start', r.p > 0 ? VM : VD);
    for (let i = 0; i < N; i++) { const u = (i * .618034 + .31) % 1, y = 138 + (i + .5) / N * 124; let lo = 0, hi = v.x; const vai = v.x == 0 || u < passa(v.f, v.m, v.x); if (!vai) for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (passa(v.f, v.m, m) > u) lo = m; else hi = m }
      const fim = vai ? 634 : X0 + Math.max(2, lo * 3.4), z = ((t || 0) * (v.f == 0 ? .28 : v.f == 1 ? .4 : .5) + i * .7548777) % 1, xx = 122 + z * 512;
      if (v.f == 2) { const e = Math.min(xx, fim), a = Math.max(122, xx - 74); if (a < e - 6) { let d = `M${n1(a)} ${n1(y)}`; for (let q = a; q < e; q += 6) d += `L${n1(q)} ${n1(y + 5 * Math.sin(q / 5))}`; s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="3.5"/>` } } else { const e = Math.min(xx, fim); s += `<path d="M${n1(Math.max(122, e - (v.f ? 40 : 24)))} ${n1(y)}H${n1(e)}" stroke="${c}" stroke-width="2.5" opacity=".45"/><circle cx="${n1(e)}" cy="${n1(y)}" r="${v.f ? 5 : 9}" fill="${c}" stroke="${TI}" stroke-width="2.5"/>` } }
    return s + tx(400, 378, v.f == 0 ? 'alfa: 2 prótons e 2 nêutrons, lenta e pesada' : v.f == 1 ? 'beta: um elétron que sai do núcleo' : 'gama: onda eletromagnética, como a luz', 26, 'middle', c) } });

}
