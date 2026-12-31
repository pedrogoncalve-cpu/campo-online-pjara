/* Experimentos novos da unidade de Equilíbrio químico (só existem no livro). */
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

/* Equilíbrio: modelo A ⇌ B, de primeira ordem nos dois sentidos, e titulação de 25 mL de ácido com NaOH 0,10 mol/L a 25 °C */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
novo('equilibrio-dinamico', { t: 'O equilíbrio é dinâmico', c: [{ id: 'f', l: 'Constante da ida (A → B)', min: 1, max: 9, s: 1, v: 3 }, { id: 'w', l: 'Constante da volta (B → A)', min: 1, max: 9, s: 1, v: 3 }, { id: 'a', l: 'A no início (o resto é B)', min: 0, max: 100, s: 10, v: 100, u: '%' }],
  run: v => { const K = v.f / v.w, B = 100 * K / (1 + K); return { K, B, A: 100 - B, big: 'K = ' + br(K, 2), bl: 'constante de equilíbrio, [B] ÷ [A]', tex: `No equilíbrio: ${br(100 - B, 0)}% de A e ${br(B, 0)}% de B.<br>Ida: ${v.f} × ${br(100 - B, 0)}% = ${br(v.f * (100 - B) / 100, 2)}. Volta: ${v.w} × ${br(B, 0)}% = ${br(v.w * B / 100, 2)}. As velocidades se igualam.` } },
  draw: (v, r, t, k) => { const q = k == null ? 12 : Math.min(k, 12), l = (v.f + v.w) * .07, Bt = u => r.B + (100 - v.a - r.B) * Math.exp(-l * u), b = Bt(q), X = u => 452 + u * 27, Y = p => 262 - p * 2.1; let s = FUNDO + `<rect x="24" y="52" width="350" height="238" rx="14" fill="#fff" stroke="${TI}" stroke-width="5"/>`;
    const N = 50, vel = .012 * (v.f * (100 - b) + v.w * b) / 100; for (let i = 0; i < N; i++) { const h = (i * .618034 + (t || 0) * vel) % 1, x = 46 + (i * .7548777 % 1) * 306 + 7 * Math.sin((t || 0) * 1.3 + i), y = 74 + (i * .5698403 % 1) * 194 + 7 * Math.cos((t || 0) * 1.1 + i * 2); s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="10" fill="${h < b / 100 ? AZ : OU}" stroke="${TI}" stroke-width="2.5"/>` }
    s += `<circle cx="76" cy="28" r="10" fill="${OU}" stroke="${TI}" stroke-width="2.5"/>` + tx(94, 37, `A: ${br(100 - b, 0)}%`, 25, 'start') + `<circle cx="250" cy="28" r="10" fill="${AZ}" stroke="${TI}" stroke-width="2.5"/>` + tx(268, 37, `B: ${br(b, 0)}%`, 25, 'start');
    [0, 50, 100].forEach(p => s += ln(X(0), Y(p), X(12), Y(p), '#d9cfc9', 2) + tx(X(0) - 8, Y(p) + 8, p, 22, 'end', cz)); s += ln(X(0), 44, X(0), Y(0), TI, 3) + ln(X(0), Y(0), X(12), Y(0), TI, 3);
    const cu = (f, u) => Array.from({ length: 49 }, (_, i) => [X(u * i / 48), Y(f(u * i / 48))]); s += `<g opacity=".25">${poli(cu(u => 100 - Bt(u), 12), OU, 6)}${poli(cu(Bt, 12), AZ, 6)}</g>` + poli(cu(u => 100 - Bt(u), q), '#c98a00', 6) + poli(cu(Bt, q), AZ, 6);
    const va = v.f * (100 - b) / 100, vb = v.w * b / 100, e = 23; s += tx(X(12), Y(0) + 28, 'tempo →', 22, 'end', cz) + tx(X(0) - 40, 34, '% de cada um', 22, 'start', cz);
    s += tx(140, 334, 'ida A → B', 24, 'end', '#a87400') + `<rect x="152" y="314" width="${n1(Math.max(3, va * e))}" height="26" fill="${OU}" stroke="${TI}" stroke-width="2.5"/>` + tx(164 + va * e, 336, br(va, 1), 24, 'start') + tx(140, 380, 'volta', 24, 'end', AZ) + `<rect x="152" y="360" width="${n1(Math.max(3, vb * e))}" height="26" fill="${AZ}" stroke="${TI}" stroke-width="2.5"/>` + tx(164 + vb * e, 382, br(vb, 1), 24, 'start');
    return s + (Math.abs(va - vb) < .06 ? tx(780, 362, 'equilíbrio: ida = volta', 26, 'end', VD) : tx(780, 362, 'velocidades diferentes', 26, 'end', VM)) } });
const Ka = [1e6, 1.8e-5], NOMES = ['clorídrico (forte)', 'acético (fraco)'];
const pHt = (a, C0, V) => { const T = 25 + V, Na = .1 * V / T, Ct = C0 * 25 / T; let lo = 0, hi = 14; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, H = 10 ** -m; if (H + Na > 1e-14 / H + Ct * Ka[a] / (Ka[a] + H)) lo = m; else hi = m } return (lo + hi) / 2 };
const mist = (p, a, b, c1, c2) => { const f = Math.max(0, Math.min(1, (p - a) / (b - a))); return 'rgb(' + c1.map((x, i) => Math.round(x + (c2[i] - x) * f)).join(',') + ')' };
novo('titulacao', { t: 'Titulação gota a gota', c: [{ id: 'a', l: 'Ácido no frasco', opts: [[0, 'Clorídrico'], [1, 'Acético']], v: 0 }, { id: 'C', l: 'Concentração do ácido', min: .04, max: .16, s: .02, v: .1, u: ' mol/L' }, { id: 'n', l: 'Indicador', opts: [[0, 'Fenolftaleína'], [1, 'Alaranjado de metila']], v: 0 }, { id: 'V', l: 'NaOH 0,10 mol/L gotejado', min: 0, max: 50, s: .5, v: 10, u: ' mL' }],
  run: v => { const pH = pHt(v.a, v.C, v.V), Ve = v.C * 250, d = v.V - Ve; return { pH, Ve, d, big: 'pH ' + br(pH, 1), bl: 'da mistura no frasco', tex: `25 mL de ácido ${NOMES[v.a]} a ${br(v.C, 2)} mol/L.<br>${Math.abs(d) < .01 ? 'Ponto de equivalência: ácido e base em quantidades iguais.' : d < 0 ? 'Ainda sobra ácido.' : 'Já sobra base.'} A faixa colorida do gráfico marca onde o indicador muda de cor.` } },
  draw: (v, r, t) => { const cor = v.n ? mist(r.pH, 3.1, 4.4, [222, 74, 52], [244, 196, 60]) : mist(r.pH, 8.2, 10, [226, 240, 248], [226, 60, 140]); let s = FUNDO;
    s += `<rect x="118" y="16" width="34" height="190" rx="4" fill="#fff" stroke="${TI}" stroke-width="4"/><rect x="121" y="${n1(20 + v.V * 3.2)}" width="28" height="${n1(183 - v.V * 3.2)}" fill="#bcdff2"/><path d="M128 206h14v24h-14z" fill="#fff" stroke="${TI}" stroke-width="3"/><path d="M112 214h46" stroke="${TI}" stroke-width="6"/>`;
    for (let i = 0; i < 5; i++) s += ln(118, 24 + i * 40, 130, 24 + i * 40, TI, 2); const g = ((t || 0) * .9) % 1; if (v.V > 0) s += `<circle cx="135" cy="${n1(236 + g * 70)}" r="5" fill="${AZ}"/>`;
    const lv = 330 - v.V * .5; s += `<path d="M112 236V286L52 384q-6 12 8 12H210q14 0 8 -12L158 286V236" fill="#fff" stroke="${TI}" stroke-width="5"/><path d="M${n1(112 - (lv - 286) * .612)} ${n1(lv)}H${n1(158 + (lv - 286) * .612)}L215 384q5 9 -6 9H61q-11 0 -6 -9z" fill="${cor}"/>` + tx(166, 60, 'NaOH', 24, 'start', AZ) + tx(166, 90, br(v.V, 1) + ' mL', 24, 'start', AZ);
    const X = q => 340 + q * 8.6, Y = p => 356 - p * 22; for (let p = 0; p <= 14; p += 2) s += ln(X(0), Y(p), X(50), Y(p), '#d9cfc9', 2) + (p % 4 ? '' : tx(X(0) - 8, Y(p) + 8, p, 22, 'end', cz)); for (let q = 0; q <= 50; q += 10) s += tx(X(q), 382, q, 22, 'middle', cz);
    const [p1, p2, nm] = v.n ? [3.1, 4.4, 'alaranjado'] : [8.2, 10, 'fenolftaleína']; s += `<rect x="${X(0)}" y="${n1(Y(p2))}" width="430" height="${n1((p2 - p1) * 22)}" fill="${v.n ? '#f2b61c' : '#e23c8c'}" opacity=".28"/>` + tx(X(50) - 4, Y(p1) - (v.n ? 6 : 9), nm, 22, 'end', v.n ? '#8a5a00' : '#a3175e');
    s += ln(X(0), 40, X(0), Y(0), TI, 3) + ln(X(0), Y(0), X(50), Y(0), TI, 3) + poli(Array.from({ length: 201 }, (_, i) => [X(i / 4), Y(pHt(v.a, v.C, i / 4))]), VM, 5) + `<circle cx="${n1(X(v.V))}" cy="${n1(Y(r.pH))}" r="11" fill="${OU}" stroke="${TI}" stroke-width="3.5"/>`;
    return s + tx(X(0) - 26, 34, 'pH', 24, 'start') + tx(778, 34, 'volume de NaOH (mL) →', 22, 'end', cz) } });

}
