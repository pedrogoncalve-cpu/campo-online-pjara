/* Gera conteudo/indice.js (usado pelo site) e conteudo/SUMARIO.md a partir de conteudo/fonte/sumario-*.txt e conteudo/fonte/estado.json.
   Uso: node conteudo/fonte/gerar.js     Confere experimentos, pré-requisitos, códigos da BNCC e habilidades do Enem.
   Linha de capítulo: título | pré-requisitos | experimentos (* = retomado de outro capítulo) | novos (;) | BNCC | habilidades do Enem */
const fs = require('fs'), P = __dirname + '/../', R = P + '../', erros = [];
const app = fs.readFileSync(R + 'app.html', 'utf8'), BN = JSON.parse(app.match(/\nconst BN=(\{.*?\});/s)[1]);
const w = {}; new Function('window', fs.readFileSync(R + 'aprofunda/trilha.js', 'utf8'))(w); const existe = new Set(Object.values(w.TRILHA).flatMap(d => d.flatMap(u => u[1])));
const est = JSON.parse(fs.readFileSync(__dirname + '/estado.json', 'utf8')); // capítulo → "rascunho" | "revisado por IA" | "revisado por professor"
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const D = []; let d, u;
[1, 2, 3].flatMap(i => fs.readFileSync(__dirname + `/sumario-${i}.txt`, 'utf8').split('\n')).forEach(l => {
  if (!l.trim()) return; let m;
  if (m = l.match(/^# (\S) (\S+) (.+) (\S+)$/)) D.push(d = { L: m[1], id: m[2], n: m[3].replace('~', ' '), ar: m[4], u: [] });
  else if (m = l.match(/^## (\S+) (.+)$/)) d.u.push(u = { id: m[1], t: m[2], c: [] });
  else { const q = l.split('|').map(x => x.trim()); if (q.length !== 6) return erros.push('campos: ' + l); const sp = x => x.split(/\s+/).filter(Boolean); u.c.push({ id: slug(q[0]), t: q[0], pre: sp(q[1]), exp: sp(q[2]), novo: q[3].split(';').map(x => x.trim()).filter(Boolean), bn: q[4] === '-' ? [] : sp(q[4]), h: q[5] === '-' ? [] : sp(q[5]), k: `${d.L}${d.u.length}.${u.c.length + 1}` }) }
});
const caps = D.flatMap(d => d.u.flatMap(u => u.c.map(c => Object.assign(c, { d, u })))), porK = Object.fromEntries(caps.map(c => [c.k, c])), casa = {}, via = c => `${c.d.id}/${c.u.id}/${c.id}`;
caps.forEach(c => {
  c.pre.forEach(p => { if (!porK[p]) erros.push(`${c.k} pré-requisito ${p} não existe`); else if (p === c.k) erros.push(c.k + ' depende de si mesmo'); else if (porK[p].d === c.d && caps.indexOf(porK[p]) > caps.indexOf(c)) erros.push(`${c.k} depende de ${p}, que vem depois`) });
  c.exp.forEach(e => { const i = e.replace('*', ''); if (!existe.has(i)) erros.push(`${c.k} experimento ${i} não existe`); if (e[0] !== '*') { if (casa[i]) erros.push(`${i} em ${casa[i]} e ${c.k}`); casa[i] = c.k } });
  c.bn.forEach(b => { if (!BN[b]) erros.push(`${c.k} BNCC ${b} não existe`) }); c.h.forEach(h => { if (!(h >= 1 && h <= 30)) erros.push(`${c.k} H${h}`) });
});
existe.forEach(i => { if (!casa[i]) erros.push(i + ' sem capítulo') });
const cam = caps.map(via); cam.forEach((x, i) => { if (cam.indexOf(x) !== i) erros.push('caminho repetido ' + x) }); Object.keys(est).forEach(k => { if (!cam.includes(k)) erros.push('estado de capítulo inexistente: ' + k) });
if (erros.length) { console.log(erros.join('\n')); process.exit(1) }
const temX = u => fs.existsSync(`${P}${u.c[0].d.id}/${u.id}/experimentos.js`) ? 1 : undefined;
fs.writeFileSync(P + 'indice.js', '// Gerado por conteudo/fonte/gerar.js. Não edite aqui.\nwindow.INDICE=' + JSON.stringify(Object.fromEntries(D.map(d => [d.id, { n: d.n, u: d.u.map(u => ({ id: u.id, t: u.t, x: temX(u), c: u.c.map(c => ({ id: c.id, t: c.t, s: est[via(c)] })) })) }]))) + ';\n');
const AR = { CNT: 'Ciências da Natureza', MAT: 'Matemática', CHS: 'Ciências Humanas', LGG: 'Linguagens' }, soma = (L, f) => L.reduce((a, c) => a + f(c), 0), ex = c => c.exp.filter(e => e[0] !== '*').length;
let o = `# Sumário geral do livro digital\n\nGerado por \`node conteudo/fonte/gerar.js\` a partir de \`conteudo/fonte/sumario-*.txt\`. Não edite este arquivo.\n\n- **Pré-requisitos**: o código traz a letra da disciplina, a unidade e o capítulo. Exemplo: F8.3 é Física, unidade 8, capítulo 3.\n- **Existentes**: id do experimento no app. O asterisco (*) marca experimento retomado, que pertence a outro capítulo.\n- **BNCC**: códigos sem o prefixo EM13. Todos foram conferidos por script com a lista de habilidades que o app já traz.\n- **Enem**: habilidades H1 a H30 da matriz da área da disciplina. **Pendente**: falta conferir com o PDF oficial do Inep, que a rede da sessão bloqueou.\n- **Pendente**: falta comparar com o Documento Curricular Referencial do Ceará, pelo mesmo motivo.\n\n| Disciplina | Letra | Unidades | Capítulos | Experimentos existentes | Experimentos novos |\n|---|---|--:|--:|--:|--:|\n`;
D.forEach(d => { const C = d.u.flatMap(u => u.c); o += `| ${d.n} | ${d.L} | ${d.u.length} | ${C.length} | ${soma(C, ex)} | ${soma(C, c => c.novo.length)} |\n` });
o += `| **Total** | | **${soma(D, d => d.u.length)}** | **${caps.length}** | **${soma(caps, ex)}** | **${soma(caps, c => c.novo.length)}** |\n`;
D.forEach(d => { o += `\n## ${d.n}\n\nMatriz do Enem: ${AR[d.ar]}.\n`; d.u.forEach((u, i) => { o += `\n### ${d.L}${i + 1}. ${u.t}\n\n| Cap. | Título | Pré-requisitos | Existentes | Novos | BNCC | Enem | Estado |\n|---|---|---|---|---|---|---|---|\n`; u.c.forEach(c => { o += `| ${c.k} | ${c.t} | ${c.pre.join(', ') || '–'} | ${c.exp.map(e => e[0] === '*' ? e.slice(1) + '\\*' : e).join(', ') || '–'} | ${c.novo.join('; ') || '–'} | ${c.bn.join(', ') || 'complementar'} | ${c.h.map(h => 'H' + h).join(', ') || '–'} | ${est[via(c)] || 'a fazer'} |\n` }) }) });
fs.writeFileSync(P + 'SUMARIO.md', o); console.log(o.match(/\| Disciplina[\s\S]*?\n\n/)[0]);
