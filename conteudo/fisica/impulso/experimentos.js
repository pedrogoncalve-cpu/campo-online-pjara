/* Experimentos novos da unidade de Impulso e quantidade de movimento (só existem no livro). */
{
const { novo } = LAB, br = (x, d) => LAB.br(x, d).replace('-', '−'), F = 'Source Sans 3,Segoe UI,sans-serif';
const R = '#b3101f', O = '#f2b61c', P = '#1a1412', A = '#2c78b0', C = '#5b4f4a';
const tx = (x, y, s, f = 24, a = 'middle', c = P, w = 700) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${f}" text-anchor="${a}" fill="${c}" font-weight="${w}" font-family="${F}">${s}</text>`;
const FUNDO = '<rect width="800" height="420" fill="#f7f1ea"/>', n1 = x => (+x).toFixed(1);
const ln = (x1, y1, x2, y2, c = P, w = 3, d = '') => `<path d="M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}" stroke="${c}" stroke-width="${w}" fill="none"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const seta = (x1, y1, x2, y2, c = R, w = 6) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ''; const h = Math.min(L, 9 + w * 1.7), a = Math.atan2(y2 - y1, x2 - x1), q = d => n1(x2 - Math.cos(a + d) * h) + ' ' + n1(y2 - Math.sin(a + d) * h); return ln(x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, c, w) + `<path d="M${n1(x2)} ${n1(y2)}L${q(.5)}L${q(-.5)}z" fill="${c}"/>` };

/* Pessoa de 70 kg parada em um choque: pulso triangular de força. Área = m·v; pico = 2·m·v/Δt. */
novo('mesma-parada', { t: 'A mesma parada, forças diferentes', c: [{ id: 'v', l: 'Velocidade', min: 10, max: 60, s: 5, v: 50, u: 'km/h' }, { id: 'dt', l: 'Tempo para parar', min: 40, max: 200, s: 10, v: 50, u: 'ms' }],
  run: v => { const Q = 70 * v.v / 3.6, Fm = Q / (v.dt / 1000), pico = 2 * Fm; return { Q, Fm, pico, big: br(Fm / 1000, 1) + ' kN', bl: 'Força média em uma pessoa de 70 kg', tex: `Quantidade de movimento: 70 · ${br(v.v / 3.6, 1)} ≈ ${br(Q, 0)} kg·m/s<br>\\(F=\\frac{${br(Q, 0)}}{${br(v.dt / 1000, 2)}}\\) ≈ ${br(Fm / 1000, 1)} kN<br>O peso da pessoa é só 0,7 kN` } },
  draw: (v, r) => { const X = t => 100 + t * 3.1, Y = f => 340 - f * 4.7; let s = FUNDO; for (const f of [20, 40, 60]) s += ln(100, Y(f), 730, Y(f), '#d9cfc4', 2) + tx(90, Y(f) + 8, f, 24, 'end', C, 400); for (const t of [0, 50, 100, 150, 200]) s += tx(X(t), 370, t, 24, 'middle', C, 400);
    const p = r.pico / 1000, m = r.Fm / 1000; s += `<path d="M${X(0)} ${Y(0)}L${n1(X(v.dt / 2))} ${n1(Y(p))}L${n1(X(v.dt))} ${Y(0)}z" fill="${O}" opacity=".6"/>` + ln(X(0), Y(0), X(v.dt / 2), Y(p), R, 5) + ln(X(v.dt / 2), Y(p), X(v.dt), Y(0), R, 5) + ln(X(0), Y(m), X(v.dt), Y(m), A, 4, '10 6') + ln(410, 84, 460, 84, A, 4, '10 6') + tx(740, 92, 'força média ' + br(m, 1) + ' kN', 24, 'end', A);
    return s + ln(100, 340, 740, 340) + ln(100, 340, 100, 46) + tx(112, 34, 'força (kN)', 24, 'start', C) + tx(740, 402, 'tempo (milésimos de segundo)', 24, 'end', C) + tx(740, 34, 'área = ' + br(r.Q, 0) + ' N·s', 28, 'end', R) } });

/* Dois carrinhos parados, presos por uma mola comprimida que se solta. m1·v1 = m2·v2 e E = soma das energias cinéticas. */
novo('recuo', { seguido: 1, t: 'Recuo: a mola que separa dois carrinhos', c: [{ id: 'm1', l: 'Carrinho azul', min: 1, max: 6, s: .5, v: 2, u: 'kg' }, { id: 'm2', l: 'Carrinho vermelho', min: 1, max: 6, s: .5, v: 2, u: 'kg' }, { id: 'E', l: 'Energia da mola', min: 2, max: 30, s: 1, v: 16, u: 'J' }],
  run: v => { const p = Math.sqrt(2 * v.E * v.m1 * v.m2 / (v.m1 + v.m2)), a = p / v.m1, b = p / v.m2; return { p, a, b, Ea: v.m1 * a * a / 2, Eb: v.m2 * b * b / 2, big: br(a, 1) + ' e ' + br(b, 1) + ' m/s', bl: 'Velocidades do azul e do vermelho', tex: `Azul: ${br(v.m1, 1)} · ${br(a, 2)} = ${br(p, 1)} kg·m/s para a esquerda<br>Vermelho: ${br(v.m2, 1)} · ${br(b, 2)} = ${br(p, 1)} kg·m/s para a direita<br>Soma, com sinais: zero` } },
  draw: (v, r, t, k) => { const T = 4, u = k === 99 ? 1.7 : t % T, w = Math.max(0, u - 1), larg = m => 84 + m * 8, alt = m => 40 + m * 8, q = 34, xa = 400 - 22 - larg(v.m1) - r.a * w * q, xb = 400 + 22 + r.b * w * q, y = 250;
    const car = (x, m, c) => `<rect x="${n1(x)}" y="${n1(y - 16 - alt(m))}" width="${larg(m)}" height="${n1(alt(m))}" rx="6" fill="${c}"/><circle cx="${n1(x + 18)}" cy="${y - 10}" r="10" fill="${P}"/><circle cx="${n1(x + larg(m) - 18)}" cy="${y - 10}" r="10" fill="${P}"/>` + tx(x + larg(m) / 2, y - 16 - alt(m) / 2 + 9, br(m, 1) + ' kg', 24, 'middle', '#fff');
    let p = `M378 ${y - 40}`; for (let i = 0; i < 6; i++) p += `L${n1(378 + 44 * (i + .5) / 6)} ${i % 2 ? y - 28 : y - 52}`; p += `L422 ${y - 40}`;
    let s = FUNDO + `<rect y="${y}" width="800" height="16" fill="#c9a26a"/>` + car(xa, v.m1, A) + car(xb, v.m2, R) + (w ? '' : `<path d="${p}" fill="none" stroke="${P}" stroke-width="5"/>`);
    s += tx(400, 44, w ? 'depois: movimentos opostos' : 'antes: tudo parado', 28);
    const g = 8.5; s += ln(400, 290, 400, 372, C, 2, '5 5') + (w ? seta(400, 318, 400 - r.p * g, 318, A, 9) + seta(400, 318, 400 + r.p * g, 318, R, 9) : '') + tx(40, 362, 'azul: ' + br(w ? r.p : 0, 1) + ' kg·m/s', 24, 'start', A) + tx(760, 362, 'vermelho: ' + br(w ? r.p : 0, 1) + ' kg·m/s', 24, 'end', R);
    return s + tx(400, 404, 'as setas mostram as quantidades de movimento', 22, 'middle', C, 400) } });
}
