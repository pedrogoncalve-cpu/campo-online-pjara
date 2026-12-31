/* Experimentos novos da unidade de Moléculas da vida (só existem no livro). */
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

/* Moléculas da vida */
const cz = '#5b4f4a', VM = '#b3101f', AZ = '#2c78b0', TI = '#1a1412', vg = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',').replace(/^-(?=0,?0*$)/, '').replace('-', '−');
/* Sorteio repetível: mesma semente, mesmas plantas */
const sorte = s => { let a = (s * 2654435761) >>> 0; const u = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }; return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(6.2831853 * u()) };
const lavoura = v => { const g = sorte(v.s * 97 + 5), a = [], b = []; for (let i = 0; i < 30; i++) { a.push(30 + 5 * g()); b.push(30 + 5 * g() + (v.p == 0 ? 7 : 0) + (v.a == 1 ? 7 : 0)) } const m = z => z.slice(0, v.n).reduce((x, y) => x + y, 0) / v.n; const ma = m(a), mb = m(b), mar = 2 * 5 * Math.sqrt(2 / v.n); return { a, b, ma, mb, dif: mb - ma, mar } };
novo('planeje-um-experimento', { t: 'Planeje um experimento controlado', c: [{ id: 'p', l: 'O que testar', opts: [[0, 'Esterco'], [1, 'Pó sem efeito']], v: 0 }, { id: 'n', l: 'Plantas por grupo', min: 2, max: 30, s: 1, v: 4, u: '' }, { id: 'a', l: 'Água nos dois grupos', opts: [[0, 'Igual'], [1, 'Mais no tratado']], v: 0 }, { id: 's', l: 'Teste número', min: 1, max: 12, s: 1, v: 1, u: '' }],
  run: v => { const k = lavoura(v), pas = Math.abs(k.dif) > k.mar; return { dif: k.dif, mar: k.mar, passa: pas ? 1 : 0, big: (k.dif > 0 ? '+' : '') + vg(k.dif, 1) + ' cm', bl: 'diferença entre as médias', tex: 'Margem do acaso: cerca de ' + vg(k.mar, 1) + ' cm. ' + (v.a == 1 ? 'Conclusão impossível: além do produto, a água também mudou.' : pas ? 'A diferença passa da margem: difícil ser só acaso.' : 'A diferença cabe na margem: pode ser só acaso.') } },
  draw: (v, r, t) => { const k = lavoura(v), base = 316, E = 4.2; let s = FUNDO; const grupo = (L, m, x0, c, nome) => { s += `<rect x="${x0}" y="${base}" width="340" height="16" fill="#8a5a34"/>`; const n = v.n, d = 320 / n; for (let i = 0; i < n; i++) { const x = x0 + 10 + d * (i + .5), h = L[i] * E, o = Math.sin(t * 1.3 + i) * 2, w = Math.min(15, d * .6); s += `<path d="M${n1(x)} ${base}Q${n1(x + o)} ${n1(base - h / 2)} ${n1(x + o)} ${n1(base - h)}" stroke="#3b7d3a" stroke-width="${n < 14 ? 5 : 3}" fill="none"/>`; for (let j = 1; j < 4; j++) { const y = base - h * j / 3.6, z = j % 2 ? 1 : -1; s += `<path d="M${n1(x + o * .7)} ${n1(y)}q${n1(z * w * .5)} -12 ${n1(z * w)} -6" stroke="#4f9a4a" stroke-width="${n < 14 ? 5 : 3}" fill="none" stroke-linecap="round"/>` } } const y = base - m * E; s += `<path d="M${x0} ${n1(y)}H${x0 + 340}" stroke="${c}" stroke-width="3.5" stroke-dasharray="10 7"/>` + tx(x0 + 170, 362, nome, 25, 'middle', TI) + tx(x0 + 170, 391, 'média ' + vg(m, 1) + ' cm', 24, 'middle', c) };
    grupo(k.a, k.ma, 40, AZ, 'grupo controle'); grupo(k.b, k.mb, 420, VM, v.p ? 'com o pó' : 'com esterco');
    if (v.a) for (let i = 0; i < 5; i++) { const u = (t * .7 + i * .2) % 1; s += `<path d="M${460 + i * 65} ${n1(70 + u * 40)}q-7 11 0 16q7 -5 0 -16Z" fill="${AZ}" opacity="${n1(1 - u)}"/>` }
    return s + tx(400, 46, v.a ? 'duas coisas mudaram: não dá para concluir' : r.passa ? 'a diferença passa da margem do acaso' : 'a diferença pode ser só acaso', 28, 'middle', v.a ? VM : r.passa ? VD : cz) } });
/* Cadeia-modelo de 16 aminoácidos em rede 4 × 4: os quatro do miolo são hidrofóbicos */
const CEN = [5, 6, 9, 10], RED = [...Array(16)].map((_, i) => { const l = i >> 2, c = l % 2 ? 3 - i % 4 : i % 4; return [c, l] });
const dobra = v => { const mi = v.m > 0 && CEN.includes(v.m - 1), Tm = 65 - 4 * (v.H - 7) ** 2 - (mi ? 30 : 0), f = 1 / (1 + Math.exp((v.T - Tm) / 3)); return { mi, Tm, f } };
novo('a-proteina-que-se-dobra', { t: 'A proteína que se dobra', c: [{ id: 'T', l: 'Temperatura', min: 20, max: 90, s: 1, v: 37, u: ' °C' }, { id: 'H', l: 'pH', min: 3, max: 11, s: .5, v: 7, u: '' }, { id: 'm', l: 'Aminoácido trocado (0 = nenhum)', min: 0, max: 16, s: 1, v: 0, u: '' }],
  run: v => { const k = dobra(v), p = 100 * k.f; return { dob: p, big: vg(p, 0) + '%', bl: 'das moléculas dobradas', tex: (v.m == 0 ? 'Sequência normal. ' : k.mi ? 'Troca no miolo: entrou um aminoácido que atrai água. ' : 'Troca na superfície: quase não faz diferença. ') + (p > 90 ? 'Forma certa: a proteína funciona.' : p < 10 ? 'Desnaturada: perdeu a forma e a função.' : 'Parte das moléculas perdeu a forma.') } },
  draw: (v, r, t) => { const k = dobra(v), f = k.f, q = f * f * (3 - 2 * f); let s = FUNDO; const Q = RED.map(([c, l], i) => { const xd = 400 + (c - 1.5) * 72, yd = 208 + (l - 1.5) * 66, xu = 60 + i * 45.3, yu = 208 + Math.sin(i * 1.15 + t * .9) * 62 + Math.sin(i * .5 + t * .6) * 18, w = 1.5 + 5 * (1 - q); return [xu + (xd - xu) * q + Math.sin(t * 2 + i * 2) * w * .5, yu + (yd - yu) * q + Math.cos(t * 1.7 + i) * w * .5] });
    s += `<path d="M${Q.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L')}" fill="none" stroke="${TI}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
    Q.forEach((p, i) => { const h = CEN.includes(i), tr = v.m - 1 == i; s += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="20" fill="${tr ? VM : h ? '#e2a72e' : '#7fb4dc'}" stroke="${TI}" stroke-width="2.5"/>` + tx(p[0], p[1] + 8, String(i + 1), 22, 'middle', tr ? '#fff' : TI) });
    return s + tx(400, 46, f > .9 ? 'dobrada: funciona' : f < .1 ? 'desnaturada: a sequência é a mesma, a forma não' : 'moléculas abrindo e fechando', 28, 'middle', f > .9 ? VD : VM) + `<circle cx="70" cy="376" r="12" fill="#e2a72e" stroke="${TI}" stroke-width="2"/><circle cx="330" cy="376" r="12" fill="#7fb4dc" stroke="${TI}" stroke-width="2"/><circle cx="560" cy="376" r="12" fill="${VM}" stroke="${TI}" stroke-width="2"/>` + tx(90, 384, 'evita a água', 24, 'start', cz) + tx(350, 384, 'atrai a água', 24, 'start', cz) + tx(580, 384, 'trocado', 24, 'start', cz) } });

}
