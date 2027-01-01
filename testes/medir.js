// Mede cada capítulo e aponta os que ficaram abaixo do padrão de Física.
// node testes/medir.js [disciplina[/unidade]]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', 'conteudo', process.argv[2] || '');
const MIN = { palavras: 1150, secoes: 5, exemplos: 4, figuras: 1, experimentos: 1, questoes: 12, enem: 1, referencias: 2 };
const lista = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? lista(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const conta = (s, r) => (s.match(r) || []).length, json = (s, n) => JSON.parse(s.match(new RegExp('data-j="' + n + '">([\\s\\S]*?)</script>'))[1]);
let ruins = 0; const L = lista(R).map(f => {
  const s = fs.readFileSync(f, 'utf8'), m = json(s, 'meta'), q = json(s, 'questoes'), c = s.replace(/<script[\s\S]*?<\/script>/g, ''), t = c.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ');
  const v = { palavras: t.split(/\s+/).filter(Boolean).length, secoes: conta(c, /<section/g), exemplos: conta(c, /class="ex"/g), figuras: conta(c, /<figure>/g), experimentos: conta(c, /data-exp=/g), questoes: ['Fixação', 'Aprofundamento', 'Desafio'].every(k => q.some(x => x.n === k)) ? q.filter(x => ['Fixação', 'Aprofundamento', 'Desafio'].includes(x.n)).length : 0, enem: (m.enem || []).length, referencias: (m.ref || []).length };
  const mal = [...c.matchAll(/data-v="([^"]*)"/g), ...[...JSON.stringify(m.capa || '').matchAll(/"v":"([^"]*)"/g)]].map(x => x[1]).filter(x => x && !/^[\w-]+=[^=;]+(,[\w-]+=[^=;]+)*$/.test(x)); if (mal.length) { ruins++; console.log(path.basename(f) + ': valores iniciais mal escritos: ' + mal.join(' | ')) }
  const solto = c.replace(/<header[\s\S]*?<\/header>|<section[\s\S]*?<\/section>|<!--[\s\S]*?-->/g, '').trim(); if (solto) { ruins++; console.log(path.basename(f) + ': fora de <section>, não aparece no site: ' + solto.slice(0, 80)) }
  const falta = Object.keys(MIN).filter(k => v[k] < MIN[k]).map(k => `${k} ${v[k]} (mínimo ${MIN[k]})`); if (falta.length) { ruins++; console.log(path.relative(path.join(__dirname, '..', 'conteudo'), f) + ': ' + falta.join('; ')) } return v });
const med = k => L.map(v => v[k]).sort((a, b) => a - b)[Math.floor(L.length / 2)];
if (L.length) console.log(L.length + ' capítulos. Medianas: ' + Object.keys(MIN).map(k => k + ' ' + med(k)).join(', '));
console.log(ruins ? ruins + ' ABAIXO DO PADRÃO' : 'TUDO CERTO'); process.exitCode = ruins ? 1 : 0;
