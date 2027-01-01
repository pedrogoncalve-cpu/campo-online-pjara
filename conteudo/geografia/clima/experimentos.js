/* Experimentos novos da unidade de Clima (só existem no livro). */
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

/* [cidade, tipo de clima, chuva mês a mês (mm), temperatura média mês a mês (°C)]. Normais: INMET 1991-2020 (Quixeramobim, 1981-2010), serviços nacionais de meteorologia */
const CID = [
  ['Manaus', 'equatorial', [305.6, 296.8, 320.9, 331, 233.3, 117.2, 67.1, 56.1, 79, 113.9, 188, 253.5], [26.6, 26.6, 26.6, 26.7, 27, 27.3, 27.5, 28.2, 28.6, 28.5, 28, 27.2]],
  ['Goiânia', 'tropical', [249.2, 235.8, 258.5, 137.7, 30.3, 8.4, 1.5, 9.5, 44.3, 144.1, 219.6, 271.9], [24.7, 24.7, 24.7, 24.8, 23.3, 22.3, 22.5, 24.5, 26.3, 26.2, 25, 24.8]],
  ['Quixeramobim', 'semiárido', [87.7, 77.8, 146.2, 173.1, 105.2, 55.3, 23.4, 16.3, 2.3, 1.3, 3.3, 20.9], [27.8, 27.5, 26.8, 26.4, 26, 25.7, 26.2, 27.1, 27.9, 28.2, 28.5, 28.5]],
  ['Recife', 'litorâneo úmido', [106.6, 127, 197.2, 268.9, 317.1, 390.5, 314.8, 186.7, 93.3, 52.8, 39, 61.6], [27.1, 27.3, 27.2, 26.6, 25.8, 24.8, 24.2, 24.2, 25.2, 26.1, 26.7, 27.1]],
  ['São Paulo', 'tropical de altitude', [292.1, 257.7, 229.1, 87, 66.3, 59.7, 48.4, 32.3, 83.3, 127.2, 143.9, 231.3], [23.1, 23.5, 22.5, 21.2, 18.4, 17.5, 17.2, 18.1, 19.1, 20.5, 21.2, 22.6]],
  ['Porto Alegre', 'subtropical', [120.7, 110.8, 103.3, 114.4, 112.8, 130.4, 163.5, 120.1, 147.8, 153.2, 105.5, 112.1], [25, 24.7, 23.5, 20.7, 17.2, 14.8, 14.1, 15.7, 17.2, 19.7, 21.7, 24]],
  ['Cairo', 'desértico', [4.8, 3.8, 6.3, 1.3, .2, 0, 0, 0, 0, .7, 4.3, 3.4], [14.4, 15.6, 18.3, 21.8, 25.6, 28.2, 29.1, 29.2, 27.6, 24.6, 20, 15.9]],
  ['Mumbai', 'de monções', [.6, 1.5, .1, .6, 13.2, 574.1, 868.3, 553, 306.4, 62.9, 14.9, 5.6], [23.5, 24.3, 26.7, 28.4, 29.7, 28.9, 27.3, 26.9, 27.1, 28, 27, 25.1]],
  ['Lisboa', 'mediterrâneo', [99.9, 84.9, 53.2, 68.1, 53.6, 15.9, 4.2, 6.2, 32.9, 100.8, 127.6, 126.7], [11.6, 12.7, 14.9, 15.9, 18, 21.2, 23.1, 23.5, 22.1, 18.8, 15, 12.4]],
  ['Londres', 'temperado oceânico', [58.8, 45, 38.8, 42.3, 45.9, 47.3, 45.8, 52.8, 49.6, 65.1, 66.6, 57.1], [5.6, 5.8, 7.9, 10.5, 13.7, 16.8, 19, 18.7, 15.9, 12.3, 8.4, 5.9]],
  ['Pequim', 'temperado continental', [2.7, 4.9, 8.3, 21.2, 34.2, 78.1, 185.2, 159.7, 45.5, 21.8, 7.4, 2.8], [-3.3, -.3, 6, 14.1, 19.8, 24.5, 26.5, 25.3, 20.3, 13.5, 5.1, -1.1]]];
const som = a => a.reduce((x, y) => x + y, 0), ampl = a => Math.max(...a) - Math.min(...a);
novo('dois-climogramas-lado-a-lado', { t: 'Dois climogramas, lado a lado', c: [{ id: 'a', l: 'Cidade da esquerda', opts: CID.map((c, i) => [i, c[0]]), v: 2 }, { id: 'b', l: 'Cidade da direita', opts: CID.map((c, i) => [i, c[0]]), v: 0 }],
  run: v => { const A = CID[v.a], B = CID[v.b], pa = som(A[2]), pb = som(B[2]), ta = ampl(A[3]), tb = ampl(B[3]), sec = c => c[2].filter(x => x < 60).length; return { pa, pb, ta, tb, sa: sec(A), sb: sec(B), big: br(pa) + ' × ' + br(pb) + ' mm', bl: 'chuva do ano em ' + A[0] + ' e em ' + B[0], tex: 'Diferença entre o mês mais quente e o mais frio: ' + br(ta, 1) + ' °C em ' + A[0] + ' e ' + br(tb, 1) + ' °C em ' + B[0] + '. Meses com menos de 60 mm: ' + sec(A) + ' e ' + sec(B) + '.' } },
  draw: (v, r, t, k) => { const mx = Math.max(...CID[v.a][2], ...CID[v.b][2]), M = [100, 200, 300, 400, 500, 900].find(q => q >= mx), Y0 = 340, H = 220, TY = c => Y0 - (c + 10) / 50 * H, q = k ? 1 : Math.min(1, t * .9); let s = FUNDO;
    [v.a, v.b].forEach((i, j) => { const c = CID[i], x0 = j ? 412 : 12, w = 312; s += `<rect x="${x0 - 4}" y="8" width="384" height="404" rx="10" fill="#fff"/>` + tx(x0 + 8, 42, c[0], 28, 'start', VM) + tx(x0 + 8, 72, c[1], 23, 'start', cz);
      s += ln(x0 + 6, Y0 - H, x0 + w, Y0 - H, '#cdbfae', 2) + ln(x0 + 6, TY(0), x0 + w, TY(0), '#e3b3b3', 2) + ln(x0 + 6, Y0, x0 + w, Y0, TI, 3);
      c[2].forEach((p, m) => { const h = p / M * H * q; s += `<rect x="${n1(x0 + 9 + m * 25.3)}" y="${n1(Y0 - h)}" width="19" height="${n1(Math.max(h, p > 0 ? 1.5 : 0))}" fill="${AZ}"/>` + tx(x0 + 18.5 + m * 25.3, 366, 'JFMAMJJASOND'[m], 22) });
      s += lin('M' + c[3].map((T, m) => n1(x0 + 18.5 + m * 25.3) + ' ' + n1(TY(T))).join('L'), '#fff', 9) + lin('M' + c[3].map((T, m) => n1(x0 + 18.5 + m * 25.3) + ' ' + n1(TY(T))).join('L'), VM, 5);
      s += tx(x0 + 10, Y0 - H - 8, br(M) + ' mm', 22, 'start', AZ) + tx(x0 + 372, Y0 - H + 8, '40 °C', 22, 'end', VM) + tx(x0 + 372, TY(0) + 8, '0 °C', 22, 'end', VM) + tx(x0 + 8, 398, br(som(c[2])) + ' mm no ano', 23, 'start', AZ) }); return s } });

/* média ao nível do mar por latitude (valores arredondados) e amplitude anual: modelo ilustrativo */
const TLAT = [27, 27, 25.5, 20.5, 14.5, 8.5, 0];
novo('por-que-aqui-e-mais-frio', { t: 'Por que aqui é mais frio?', c: [{ id: 'la', l: 'Latitude (sul)', min: 0, max: 60, s: 1, v: 4, u: '°' }, { id: 'al', l: 'Altitude', min: 0, max: 3000, s: 50, v: 0, u: ' m' }, { id: 'm', l: 'Distância do mar', opts: [[0, 'no litoral'], [1, 'no interior do continente']], v: 0 }],
  run: v => { const i = Math.min(5, Math.floor(v.la / 10)), f = v.la / 10 - i, T0 = TLAT[i] + (TLAT[i + 1] - TLAT[i]) * f, da = v.al * .0065, T = T0 - da, am = v.m ? 2 + .62 * v.la : .9 + .25 * v.la; return { T, am, T0, da, big: br(T, 1) + ' °C', bl: 'média do ano · do mês mais frio ao mais quente, ' + br(am, 1) + ' °C', tex: 'Em relação ao Equador, a latitude tirou ' + br(27 - T0, 1) + ' °C, e a altitude, ' + br(da, 1) + ' °C.' } },
  draw: (v, r, t) => { const yb = 356, alt = h => yb - h / 3000 * 226; let s = `<rect width="800" height="420" fill="#dcebf2"/>`; 
    s += `<path d="M${v.m ? 0 : 60} 420V${yb}L90 ${yb}L236 112L262 104L300 140L400 ${yb}V420Z" fill="#c49a6a"/>` + (r.T0 < 19.5 ? `<path d="M214 150L236 112L262 104L300 140L286 158L262 138L244 160Z" fill="#fff"/>` : '') + (v.m ? '' : `<path d="M0 372q15 -9 30 0t30 0L72 420H0Z" fill="${AZ}"/>`);
    const px = 90 + (yb - alt(v.al)) / (yb - 112) * 146, py = alt(v.al); s += ln(px, py, px, py - 44, TI, 5) + `<path d="M${n1(px)} ${n1(py - 46)}l${n1(34 + 2 * Math.sin(t * 4))} 11l-34 11Z" fill="${VM}"/>` + halo(tx(Math.max(20, px - 14), py + (v.al > 2300 ? -2 : -14), br(v.al) + ' m', 25, 'end'));
    s += `<circle cx="62" cy="68" r="48" fill="#8fbcd6" stroke="${TI}" stroke-width="3"/>` + ln(14, 68, 110, 68, '#fff', 2); const gy = 48 * Math.sin(v.la * Math.PI / 180), gx = 48 * Math.cos(v.la * Math.PI / 180); s += ln(62 - gx, 68 + gy, 62 + gx, 68 + gy, VM, 5) + tx(122, 60, br(v.la) + '° S', 25, 'start', VM);
    s += `<rect x="410" y="14" width="380" height="392" rx="10" fill="#fff"/>` + tx(426, 46, 'temperatura no ano', 24, 'start', cz); const TY = T => 210 - T * 3.6, X = m => 438 + m * 24; [[30, '30 °C'], [0, '0 °C'], [-30, '−30 °C']].forEach(q => s += ln(428, TY(q[0]), 706, TY(q[0]), q[0] ? '#d9cfc2' : TI, 2) + tx(782, TY(q[0]) + 8, q[1], 22, 'end', cz));
    const C2 = [...Array(12)].map((_, m) => r.T + r.am / 2 * Math.cos((m - .5) / 12 * 2 * Math.PI)); s += lin('M' + C2.map((T, m) => n1(X(m)) + ' ' + n1(TY(T))).join('L'), VM, 6); const mi = Math.floor(t * 1.5) % 12; s += `<circle cx="${X(mi)}" cy="${n1(TY(C2[mi]))}" r="9" fill="${O}" stroke="${TI}" stroke-width="3"/>`; for (let m = 0; m < 12; m++) s += tx(X(m), 388, 'JFMAMJJASOND'[m], 22); return s } });

}
