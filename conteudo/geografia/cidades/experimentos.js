/* Experimentos novos da unidade de Urbanização (só existem no livro). */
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

/* modelo de limiar (Christaller): cada serviço precisa de um público mínimo; valores ilustrativos, em mil pessoas */
const SERV = [['padaria', 3, 2], ['agência bancária', 15, 30], ['loja de eletrodomésticos', 30, 50], ['universidade pública', 120, 100], ['hospital com UTI', 200, 120], ['aeroporto com voos diários', 800, 150]];
novo('que-servico-cabe-na-cidade', { t: 'Que serviço cabe na cidade?', c: [{ id: 's', l: 'Serviço', opts: SERV.map((x, i) => [i, x[0]]), v: 3 }, { id: 'p', l: 'População da cidade', min: 10, max: 300, s: 10, v: 20, u: ' mil' }, { id: 'v', l: 'População dos municípios vizinhos', min: 0, max: 600, s: 20, v: 100, u: ' mil' }, { id: 'd', l: 'Distância da metrópole', min: 20, max: 400, s: 20, v: 200, u: ' km' }],
  run: v => { const [n, L, al] = SERV[v.s], f = Math.min(1, v.d / (2 * al)), viz = v.s == 0 ? 0 : v.v * f, T = Math.round(v.p * (v.s < 3 ? 1 : .4 + .6 * f) + viz), q = T / L; return { L, f, T, q, ok: q >= 1, big: q >= 1 ? 'Cabe: ' + n : 'Não cabe: ' + n, bl: 'público de ' + br(T) + ' mil; precisa de ' + br(L) + ' mil', tex: q >= 1 ? (q >= 2 ? 'Há público para mais de um.' : 'Há público para se manter.') : f < 1 ? 'Parte dos clientes prefere ir à metrópole.' : 'Falta gente. O morador precisa viajar a uma cidade maior.' } },
  draw: (v, r, t) => { let s = '<rect width="800" height="420" fill="#efe7d6"/><path d="M0 250H800" stroke="#9a8f86" stroke-width="10"/><path d="M0 250H800" stroke="#fff" stroke-width="2" stroke-dasharray="14 12"/>'; const R = 46 + Math.sqrt(v.p) * 1.9, X = 230, mx = 480 + v.d * .62; const n = Math.round(v.v / 50);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .5, x = X + Math.cos(a) * 172, y = 218 + Math.sin(a) * 118, go = i / n < r.f && v.s > 0; s += `<path d="M${n1(x)} ${n1(y)}L${X} 218" stroke="${go ? VDE : '#b9aea2'}" stroke-width="${go ? 5 : 2}" ${go ? '' : 'stroke-dasharray="5 7"'}/><circle cx="${n1(x)}" cy="${n1(y)}" r="13" fill="#b07a3a" stroke="#fff" stroke-width="2"/>` }
    s += `<circle cx="${X}" cy="218" r="${n1(R)}" fill="${r.ok ? VDE : VM}" stroke="#fff" stroke-width="4"/>` + tx(X, 212, v.p + ' mil', 24, 'middle', '#fff') + tx(X, 240, r.ok ? 'cabe' : 'não cabe', 22, 'middle', '#fff');
    s += `<circle cx="${n1(mx)}" cy="250" r="60" fill="${AZ}" stroke="#fff" stroke-width="4"/>` + tx(mx, 258, 'metrópole', 22, 'middle', '#fff') + tx(mx, 332, v.d + ' km', 22, 'middle', cz);
    const w = Math.min(1, r.q) * 380; s += `<rect x="160" y="362" width="380" height="26" rx="6" fill="#fff" stroke="${cz}" stroke-width="2"/><rect x="160" y="362" width="${n1(w)}" height="26" rx="6" fill="${r.ok ? VDE : VM}"/>` + tx(150, 383, 'público', 22, 'end', cz) + tx(552, 383, br(Math.round(r.q * 100)) + '% do mínimo', 22, 'start', cz); return s } });
/* drenagem: vazão de pico = C × i × A, com C médio; 1 mm/h em 1 ha = 10 m³/h */
novo('a-rua-que-alaga', { t: 'A rua que alaga', c: [{ id: 'i', l: 'Chuva em uma hora', min: 10, max: 120, s: 10, v: 60, u: ' mm' }, { id: 'c', l: 'Solo coberto de asfalto e concreto', min: 10, max: 90, s: 10, v: 80, u: '%' }, { id: 'j', l: 'Parque e jardim que guardam água', min: 0, max: 20, s: 5, v: 0, u: ' mm' }, { id: 'l', l: 'Bueiros entupidos de lixo', min: 0, max: 80, s: 20, v: 40, u: '%' }],
  run: v => { const C = .15 + .8 * (v.c / 100), esc = Math.max(0, C * v.i - v.j), cap = 40 * (1 - v.l / 100), al = Math.max(0, esc - cap), h = al * 1.5; return { C, esc, cap, al, h, big: h < .5 ? 'A rua não alaga' : 'Água a ' + br(Math.round(h)) + ' cm na rua', bl: 'escorrem ' + vg(esc, 0) + ' mm; os bueiros levam ' + vg(cap, 0) + ' mm', tex: 'De cada 100 litros de chuva, ' + Math.round(C * 100) + ' escorrem sem entrar no solo.' } },
  draw: (v, r, t) => { let s = '<rect width="800" height="420" fill="#c9d6de"/><path d="M0 330H800V420H0Z" fill="#8a6a4a"/><path d="M0 318H800V334H0Z" fill="#5b5b5b"/>'; const nb = Math.round(v.c / 15); for (let i = 0; i < 7; i++) { const x = 20 + i * 112; if (i < nb) { const h = 90 + i * 47 % 80; s += `<rect x="${x}" y="${318 - h}" width="84" height="${h}" fill="#a8988c" stroke="#5b4f4a" stroke-width="2"/>`; for (let k = 0; k < Math.floor(h / 34); k++) s += `<rect x="${x + 14}" y="${318 - h + 12 + k * 34}" width="20" height="18" fill="#f2e6a0"/><rect x="${x + 50}" y="${318 - h + 12 + k * 34}" width="20" height="18" fill="#f2e6a0"/>` } else s += `<path d="M${x + 42} 318V250" stroke="#6b4a2a" stroke-width="8"/><circle cx="${x + 42}" cy="232" r="36" fill="${VDE}"/>` }
    const H = Math.min(120, r.h * 1.1); if (H > .5) s += `<rect y="${n1(318 - H)}" width="800" height="${n1(H)}" fill="#3f7ea6" opacity=".78"/><path d="M0 ${n1(318 - H)}H800" stroke="#fff" stroke-width="3"/>`;
    const nc = Math.round(v.i / 3); for (let i = 0; i < nc; i++) { const x = (i * 97) % 800, y = ((i * 53 + (t || 0) * 260) % 250) + 50; s += `<path d="M${x} ${n1(y)}l-4 16" stroke="${AZ}" stroke-width="2.5"/>` }
    s += '<rect x="0" y="0" width="800" height="44" fill="#1a1412" opacity=".8"/>' + tx(400, 31, 'chuva de ' + v.i + ' mm em uma hora', 24, 'middle', '#fff');
    s += `<rect x="20" y="346" width="760" height="62" rx="8" fill="#fff" opacity=".93"/>` + tx(40, 385, 'escorre: ' + vg(r.esc, 0) + ' mm', 24, 'start', AZ) + tx(400, 385, 'bueiro leva: ' + vg(r.cap, 0) + ' mm', 24, 'middle', cz) + tx(760, 385, 'sobra: ' + vg(r.al, 0) + ' mm', 24, 'end', r.al > .5 ? VM : VDE); return s } });

}
