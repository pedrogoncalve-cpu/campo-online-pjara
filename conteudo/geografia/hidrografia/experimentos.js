/* Experimentos novos da unidade de Hidrografia (só existem no livro). */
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

/* modelo ilustrativo: área de recarga de 1 km²; nível depois de 10 anos de uso */
novo('agua-subterranea-por-que-o-poco-seca', { t: 'Água subterrânea: por que o poço seca', c: [{ id: 'k', l: 'Tipo de terreno', opts: [[0, 'arenito, rocha porosa'], [1, 'cristalino, rocha dura']], v: 0 }, { id: 'ch', l: 'Chuva no ano', min: 200, max: 1500, s: 50, v: 700, u: ' mm' }, { id: 'b', l: 'Água bombeada por dia', min: 0, max: 200, s: 5, v: 20, u: ' m³' }, { id: 'p', l: 'Fundura do poço', min: 10, max: 100, s: 5, v: 40, u: ' m' }],
  run: v => { const inf = v.k ? .02 : .1, por = v.k ? .01 : .1, rec = v.ch / 1000 * inf * 1e6 / 365, D = 8 + 25 * Math.min(1, v.b / rec) + Math.max(0, v.b - rec) * 3650 / (1e6 * por), c = v.b * (v.k ? .15 : .02), n = D + c, viz = D + c * .4; return { rec, D, n, viz, seco: n >= v.p, vseca: viz >= 15, big: n >= v.p ? 'poço seco' : br(n) + ' m até a água', bl: 'recarga da chuva: ' + br(rec) + ' m³ por dia · retirada: ' + br(v.b) + ' m³ por dia', tex: (v.b > rec ? 'A retirada passa da recarga, e o nível cai ano após ano.' : 'A retirada cabe na recarga.') + (viz >= 15 ? ' A cacimba do vizinho, de 15 m, secou.' : ' A cacimba do vizinho, de 15 m, ainda tem água.') } },
  draw: (v, r, t) => { const y0 = 84, Y = d => y0 + Math.min(112, d) * 2.9, yD = Y(r.D), yn = Y(r.n); let s = `<rect width="800" height="420" fill="#dcebf2"/><rect y="${y0}" width="800" height="336" fill="${v.k ? '#a9a29a' : '#ecd9ab'}"/>`;
    const nivel = `M0 ${n1(yD)}C260 ${n1(yD)} 360 ${n1(yD + (yn - yD) * .35)} 400 ${n1(yn)}C440 ${n1(yD + (yn - yD) * .35)} 540 ${n1(yD)} 800 ${n1(yD)}V420H0Z`;
    if (v.k) { s += `<rect y="${y0}" width="800" height="16" fill="#c9a878"/>`; const F = ['M40 100L96 190L70 300L130 420', 'M96 190L210 230L330 210L400 260L520 240L640 300L800 280', 'M250 100L210 230L260 340L230 420', 'M400 100V420', 'M560 100L520 240L580 350L540 420', 'M700 100L640 300L690 420', 'M70 300L260 340L400 330L580 350L800 380']; const cx = [[0, 200], [200, 330], [330, 470], [470, 620], [620, 800]]; F.forEach(d => s += lin(d, '#77706a', 8)); cx.forEach((q, i) => { const m = (q[0] + q[1]) / 2, pr = Math.exp(-Math.abs(m - 400) / 110), yy = yD + (yn - yD) * pr; s += `<svg x="${q[0]}" y="${n1(yy)}" width="${q[1] - q[0]}" height="${n1(Math.max(1, 420 - yy))}" viewBox="${q[0]} ${n1(yy)} ${q[1] - q[0]} ${n1(Math.max(1, 420 - yy))}">` + F.map(d => lin(d, AZ, 7)).join('') + '</svg>' }) }
    else { s += `<path d="${nivel}" fill="#8fbcd6"/>`; for (let i = 0; i < 90; i++) s += `<circle cx="${(i * 83) % 800}" cy="${98 + (i * 47) % 318}" r="3" fill="#b9975a"/>`; s += lin(nivel.split('V420')[0], AZ, 4) }
    s += `<rect y="${y0 - 6}" width="800" height="10" fill="#5f8a3a"/>`; const nu = Math.round(v.ch / 190); for (let i = 0; i < nu; i++) { const x = 20 + (i * 97) % 760, y = (t * 70 + i * 31) % 70; s += ln(x, y, x - 4, y + 12, AZ, 3) }
    const yv = Y(15); s += `<rect x="128" y="${y0}" width="44" height="${yv - y0}" fill="#fff" stroke="${TI}" stroke-width="4"/>` + (r.vseca ? '' : `<rect x="130" y="${n1(Y(r.viz))}" width="40" height="${n1(yv - Y(r.viz) - 2)}" fill="${AZ}"/>`) + `<rect x="120" y="${y0 - 26}" width="60" height="24" fill="#c49a6a" stroke="${TI}" stroke-width="3"/>` + halo(tx(150, 42, 'cacimba: ' + (r.vseca ? 'seca' : 'com água'), 23, 'middle', r.vseca ? VM : TI));
    const yp = Y(v.p); s += `<rect x="386" y="${y0 - 20}" width="28" height="${n1(yp - y0 + 20)}" fill="#fff" stroke="${TI}" stroke-width="4"/>` + (r.seco ? '' : `<rect x="389" y="${n1(yn)}" width="22" height="${n1(yp - yn - 2)}" fill="${AZ}"/>`) + `<path d="M400 ${y0 - 18}V34H452V52" fill="none" stroke="${TI}" stroke-width="7"/>` + (!r.seco && v.b ? `<path d="M452 54v22" stroke="${AZ}" stroke-width="${n1(3 + v.b / 30)}" stroke-dasharray="9 5" stroke-dashoffset="${n1(-t * 30)}"/>` : '');
    s += halo(tx(474, Math.min(404, yp + 4), 'fundo do poço: ' + br(v.p) + ' m', 24, 'start')); const yl = Math.min(404, yn + 8), perto = Math.abs(yl - Math.min(404, yp + 4)) < 30; s += halo(tx(474, perto ? Math.min(404, yp + 4) - 32 : yl, (r.n > 112 ? 'água abaixo de 112 m' : 'nível da água: ' + br(r.n) + ' m'), 24, 'start', r.seco ? VM : '#1d5f8f')); return s } });

}
