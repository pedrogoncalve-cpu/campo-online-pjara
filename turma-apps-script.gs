// Campo Online PJARA: acompanhamento da turma
// Cole este código em Extensões > Apps Script da sua planilha Google.
// 1) Troque a SENHA abaixo por uma senha só sua.
// 2) Implantar > Nova implantação > Tipo: App da Web
//    Executar como: Eu  |  Quem pode acessar: Qualquer pessoa
// 3) Copie o endereço do App da Web (termina em /exec) e cole na página "Professor" do app.

const SENHA = 'troque-esta-senha';
const ABA = 'Respostas';
const COLS = ['Data', 'Turma', 'Estudante', 'Tipo', 'Experimento', 'Título', 'Disciplina',
  'Acertos', 'Total', 'Tentativas', 'Minutos', 'Previsões certas', 'Previsões testadas', 'Explicação'];

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLS.length).setFontWeight('bold').setBackground('#c8102e').setFontColor('#ffffff');
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const lim = (x, n) => String(x == null ? '' : x).slice(0, n);
    aba_().appendRow([new Date(), lim(d.turma, 40), lim(d.nome, 80), lim(d.tipo, 20), lim(d.exp, 60),
      lim(d.titulo, 120), lim(d.disc, 20), Number(d.acertos) || 0, Number(d.total) || 0,
      Number(d.tentativas) || 0, Number(d.min) || 0, Number(d.prevOk) || 0, Number(d.prevN) || 0,
      lim(d.explica, 1000)]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.senha !== SENHA) return out_({ ok: false, erro: 'senha' });
  const v = aba_().getDataRange().getValues();
  const turma = String(p.turma || '').trim().toLowerCase();
  const rows = v.slice(1).filter(r => !turma || String(r[1]).trim().toLowerCase() === turma)
    .map(r => [r[0] instanceof Date ? r[0].toISOString() : r[0]].concat(r.slice(1)));
  return out_({ ok: true, cols: COLS, rows: rows });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
