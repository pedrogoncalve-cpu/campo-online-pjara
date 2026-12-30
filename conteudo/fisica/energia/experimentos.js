/* Experimentos novos da unidade de Trabalho, energia e potência (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

/* Força que varia de F1 a F2 ao longo de d; carrinho de 20 kg, do repouso, sem atrito. W = área; v = √(2W/m). */
novo('area-do-trabalho', { t: 'A área do gráfico é o trabalho', c: [{ id: 'F1', l: 'Força no início', min: 0, max: 100, s: 5, v: 40, u: 'N' }, { id: 'F2', l: 'Força no fim', min: 0, max: 100, s: 5, v: 40, u: 'N' }, { id: 'd', l: 'Deslocamento', min: 1, max: 10, s: 1, v: 5, u: 'm' }],
  run: v => { const W = (v.F1 + v.F2) / 2 * v.d, vf = Math.sqrt(2 * W / 20); return { W, vf, big: br(W, 0) + ' J', bl: 'Trabalho da força', tex: `Área = (${v.F1} + ${v.F2}) / 2 · ${v.d} = ${br(W, 0)} J<br>Carrinho de 20 kg, do repouso, sem atrito:<br>${br(W, 0)} = 20 · v² / 2, logo v = ${br(vf, 1)} m/s` } },
  draw: (v, r) => { const X = d => 100 + d * 62, Y = f => 285 - f * 2.2; let s = FUNDO; for (const f of [50, 100]) s += ln(100, Y(f), 720, Y(f), '#d9cfc4', 2) + tx(90, Y(f) + 8, f, 24, 'end', C, 400); for (let d = 0; d <= 10; d += 2) s += tx(X(d), 316, d, 24, 'middle', C, 400);
    s += `<path d="M${X(0)} ${Y(0)}L${X(0)} ${Y(v.F1)}L${X(v.d)} ${Y(v.F2)}L${X(v.d)} ${Y(0)}z" fill="${O}" opacity=".55"/>` + ln(X(0), Y(v.F1), X(v.d), Y(v.F2), R, 6) + ln(100, 285, 735, 285) + ln(100, 285, 100, 45) + tx(112, 34, 'força (N)', 24, 'start', C) + tx(735, 346, 'deslocamento (m)', 24, 'end', C) + tx(735, 34, 'área = ' + br(r.W, 0) + ' J', 30, 'end', R);
    return s + `<rect y="398" width="800" height="22" fill="${C}"/><rect x="100" y="362" width="66" height="26" rx="4" fill="${A}"/><circle cx="116" cy="390" r="8" fill="${P}"/><circle cx="150" cy="390" r="8" fill="${P}"/>` + seta(172, 376, 172 + 14 * r.vf, 376, A, 6) + tx(190 + 14 * r.vf, 384, 'v = ' + br(r.vf, 1) + ' m/s', 24, 'start', A) } });

/* Mola horizontal sem atrito: E = k·x²/2 = m·v²/2. */
novo('mola-lancadora', { seguido: 1, t: 'A mola que lança', c: [{ id: 'k', l: 'Constante da mola', min: 50, max: 800, s: 50, v: 200, u: 'N/m' }, { id: 'x', l: 'Compressão', min: 2, max: 20, s: 1, v: 10, u: 'cm' }, { id: 'm', l: 'Massa da bola', min: .05, max: .5, s: .05, v: .1, u: 'kg' }],
  run: v => { const x = v.x / 100, Fe = v.k * x, E = v.k * x * x / 2, vf = Math.sqrt(2 * E / v.m); return { x, Fe, E, vf, big: br(vf, 1) + ' m/s', bl: 'Velocidade da bola ao sair', tex: `Força no início: ${v.k} · ${br(x, 2)} = ${br(Fe, 0)} N<br>Energia: ${v.k} · ${br(x, 2)}² / 2 = ${br(E, 2)} J<br>\\(\\frac{k\\,x^2}{2}=\\frac{m\\,v^2}{2}\\)` } },
  draw: (v, r, t, k) => { const T = 4, u = k === 99 ? 0 : t % T, slow = 1.2 / (Math.PI / 2), ph = u < 1 ? 0 : Math.min((u - 1) / slow, Math.PI / 2), c = r.x * Math.cos(ph), sai = u > 2.2 ? (u - 2.2) * (60 + r.vf * 22) : 0, L0 = 300, xm = 70 + L0 - c * 900, y = 215, n = 11; let p = `M70 ${y}`; for (let i = 0; i < n; i++) { const a = 70 + (xm - 70) * (i + .5) / n; p += `L${n1(a)} ${i % 2 ? y + 26 : y - 26}` } p += `L${n1(xm)} ${y}`;
    const Ec = r.E * Math.sin(ph) ** 2, Ee = r.E - Ec, R0 = 18 + v.m * 30, bar = (x, val, cor, lab) => { const h = 110 * val / r.E; return `<rect x="${x}" y="${n1(150 - h)}" width="70" height="${n1(h)}" fill="${cor}"/>` + tx(x + 35, 178, lab, 22) };
    let s = FUNDO + `<rect y="250" width="800" height="26" fill="#c9a26a"/><rect x="40" y="150" width="30" height="100" fill="${C}"/><path d="${p}" fill="none" stroke="${P}" stroke-width="5" stroke-linejoin="round"/><rect x="${n1(xm)}" y="180" width="10" height="70" fill="${C}"/>` + ln(370, 256, 370, 300, C, 2, '5 5') + tx(370, 322, 'mola solta', 22, 'middle', C, 400);
    const bx = xm + 12 + R0 + sai; if (bx < 850) s += `<circle cx="${n1(bx)}" cy="${n1(250 - R0)}" r="${n1(R0)}" fill="${R}"/>`;
    return s + bar(480, Ee, O, 'elástica') + bar(620, Ec, A, 'cinética') + tx(400, 372, `energia guardada: ${br(r.E, 2)} J`, 28) + tx(400, 404, 'cena em câmera lenta', 22, 'middle', C, 400) } });
}
