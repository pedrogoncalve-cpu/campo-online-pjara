/* Experimentos novos da unidade de Eletroquímica (só existem no livro). */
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

/* Eletroquímica: potenciais-padrão de redução a 25 °C (OpenStax, apêndice L) e lei de Faraday; pilha ideal, corrente fixa de 0,50 A */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', OU = '#f2b61c', TI = '#1a1412';
const MET = [['Mg', 'magnésio', -2.37, 24.3, 2, '#d5d8da', '#eef4f7'], ['Zn', 'zinco', -.76, 65.4, 2, '#aab4bb', '#eef4f7'], ['Fe', 'ferro', -.44, 55.8, 2, '#7d7f86', '#dcebd8'], ['Cu', 'cobre', .34, 63.5, 2, '#c8703a', '#7fbfe6'], ['Ag', 'prata', .8, 107.9, 1, '#e4e4e8', '#eef4f7']], fz = 96500, v2 = x => x.toFixed(2).replace('.', ',').replace('-', '−');
novo('pilha-de-daniell', { t: 'A pilha de Daniell', c: [{ id: 'a', l: 'Metal da esquerda', opts: MET.map((m, i) => [i, m[0]]), v: 1 }, { id: 'b', l: 'Metal da direita', opts: MET.map((m, i) => [i, m[0]]), v: 3 }, { id: 'h', l: 'Tempo ligada, a 0,50 A', min: 0, max: 10, s: .5, v: 2, u: ' h' }],
  run: v => { const A = MET[v.a], B = MET[v.b], U = Math.abs(B[2] - A[2]), ig = v.a == v.b, esq = A[2] < B[2], n = ig ? 0 : .5 * v.h * 3600 / fz, O = esq ? A : B, Q = esq ? B : A, mo = n / O[4] * O[3], mr = n / Q[4] * Q[3]; return { U, ig, esq, n, mo, mr, big: v2(U) + ' V', bl: 'tensão da pilha, nas condições-padrão', tex: ig ? 'Metais iguais: não há diferença de potencial, e a pilha não funciona.' : `Ânodo (−): ${O[1]}, que oxida e perde ${br(mo, 1)} g.<br>Cátodo (+): ${Q[1]}, que ganha ${br(mr, 1)} g.<br>${v2(Q[2])} − (${v2(O[2])}) = ${v2(U)} V.` } },
  draw: (v, r, t) => { let s = FUNDO; const cop = (x, M, sinal, dm) => { const w = Math.max(12, 34 + dm * 1.1); return `<path d="M${x - 105} 190V378q0 12 12 12H${x + 93}q12 0 12 -12V190" fill="#fff" stroke="${TI}" stroke-width="5"/><path d="M${x - 102} 236h204v140q0 11 -11 11h-182q-11 0 -11 -11z" fill="${M[6]}"/><rect x="${n1(x - w / 2)}" y="128" width="${n1(w)}" height="216" fill="${M[5]}" stroke="${TI}" stroke-width="4"/>` + tx(x, 376, M[0] + (M[4] > 1 ? '²⁺' : '⁺') + ' na água', 22) + tx(x + (x < 400 ? -38 : 38), 160, M[0] + sinal, 28, x < 400 ? 'end' : 'start') };
    const A = MET[v.a], B = MET[v.b], sa = r.ig ? '' : r.esq ? ' (−)' : ' (+)', sb = r.ig ? '' : r.esq ? ' (+)' : ' (−)';
    s += cop(170, A, sa, r.ig ? 0 : r.esq ? -r.mo : r.mr) + cop(630, B, sb, r.ig ? 0 : r.esq ? r.mr : -r.mo);
    s += `<path d="M232 300V204q0 -20 20 -20H548q20 0 20 20V300" fill="none" stroke="${TI}" stroke-width="34"/><path d="M232 298V204q0 -20 20 -20H548q20 0 20 20V298" fill="none" stroke="#f3e6b8" stroke-width="26"/>` + tx(400, 193, 'ponte salina', 23);
    s += `<path d="M170 128V62H630V128" fill="none" stroke="${TI}" stroke-width="5"/>`; const L = 592, p = q => q < 66 ? [170, 128 - q] : q < 526 ? [104 + q, 62] : [630, q - 464];
    if (!r.ig) for (let i = 0; i < 9; i++) { let q = (i * L / 9 + (t || 0) * 45) % L; if (!r.esq) q = L - q; const [x, y] = p(q); s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="9" fill="${OU}" stroke="${TI}" stroke-width="3"/>` }
    s += `<rect x="322" y="22" width="156" height="80" rx="12" fill="#fff" stroke="${TI}" stroke-width="5"/>` + tx(400, 74, v2(r.U) + ' V', 34, 'middle', r.ig ? VM : VD) + (r.ig ? '' : tx(400, 136, r.esq ? 'elétrons →' : '← elétrons', 24, 'middle', '#a87400'));
    return s + (r.ig ? tx(400, 250, 'sem reação', 26, 'middle', VM) : tx(400, 330, r.esq ? '← ânions' : 'ânions →', 22, 'middle', cz) + tx(400, 360, r.esq ? 'cátions →' : '← cátions', 22, 'middle', cz)) } });
novo('eletrolise-da-agua', { t: 'Eletrólise da água', c: [{ id: 'i', l: 'Corrente elétrica', min: .1, max: 2, s: .1, v: .5, u: ' A' }, { id: 't', l: 'Tempo ligado', min: 0, max: 60, s: 1, v: 10, u: ' min' }],
  run: v => { const Q = v.i * v.t * 60, n = Q / fz, h = n / 2 * 24.8, o = n / 4 * 24.8; return { Q, n, h, o, big: br(h * 1000, 0) + ' mL de H₂', bl: 'e ' + br(o * 1000, 0) + ' mL de O₂, a 25 °C e 1 bar', tex: `Carga: ${br(v.i, 1)} A × ${br(v.t * 60, 0)} s = ${br(Q, 0)} C.<br>Elétrons: ${br(Q, 0)} ÷ 96${'\u202f'}500 = ${br(n, 4)} mol.<br>H₂: 1 mol a cada 2 de elétrons. O₂: 1 a cada 4.` } },
  draw: (v, r, t) => { let s = FUNDO; s += `<path d="M150 200V372q0 14 14 14H506q14 0 14 -14V200" fill="#fff" stroke="${TI}" stroke-width="5"/><path d="M153 226H517V370q0 13 -13 13H166q-13 0 -13 -13z" fill="#cfe7f5"/>`;
    const tubo = (x, vol, nome, cor, cel) => { const y0 = 40, H = 270, q = Math.min(1, vol) * (H - 8); let u = `<rect x="${x - 38}" y="${y0}" width="76" height="${H}" rx="10" fill="#cfe7f5" stroke="${TI}" stroke-width="4"/><path d="M${x - 36} ${n1(y0 + 2 + q)}V${y0 + 10}q0 -8 8 -8H${x + 28}q8 0 8 8V${n1(y0 + 2 + q)}z" fill="#fff"/><path d="M${x - 36} ${n1(y0 + 2 + q)}H${x + 36}" stroke="${AZ}" stroke-width="3"/><rect x="${x - 34}" y="${y0 + H - 3}" width="68" height="6" fill="#cfe7f5"/>`; for (let i = 1; i < 10; i++) u += ln(x - 36, y0 + 2 + i * .1 * (H - 8), x - (i % 5 ? 24 : 12), y0 + 2 + i * .1 * (H - 8), cz, 2);
      u += `<rect x="${x - 7}" y="262" width="14" height="84" fill="#7d7f86" stroke="${TI}" stroke-width="3"/>`; const nb = Math.round(v.i * cel); if (v.t > 0) for (let i = 0; i < nb; i++) { const topo = y0 + 8 + q, z = (i * .618034 + (t || 0) * .35) % 1, y = 262 - z * (262 - topo); if (262 - topo > 12) u += `<circle cx="${n1(x + (i * .7548777 % 1 - .5) * 50)}" cy="${n1(y)}" r="5" fill="#fff" stroke="${cor}" stroke-width="2.5"/>` } return u + tx(x, 30, nome, 25, 'middle', cor) };
    s += tubo(235, r.h, 'H₂ (cátodo −)', AZ, 10) + tubo(435, r.o, 'O₂ (ânodo +)', VM, 5);
    s += `<rect x="566" y="250" width="200" height="92" rx="10" fill="#fff" stroke="${TI}" stroke-width="5"/>` + tx(606, 312, '−', 44, 'middle', AZ) + tx(726, 312, '+', 44, 'middle', VM) + tx(666, 305, br(v.i, 1) + ' A', 26) + `<path d="M435 344V362H726V342" fill="none" stroke="${VM}" stroke-width="5"/><path d="M235 344V376H606V342" fill="none" stroke="${AZ}" stroke-width="5"/>`;
    s += tx(666, 62, br(r.h * 1000, 0) + ' mL de H₂', 28, 'middle', AZ) + tx(666, 104, br(r.o * 1000, 0) + ' mL de O₂', 28, 'middle', VM) + tx(666, 150, 'sempre 2 para 1', 24, 'middle', cz) + tx(666, 236, 'fonte elétrica', 24);
    return s } });

}
