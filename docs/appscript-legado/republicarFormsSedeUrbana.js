// Diagnóstico/correção pontual: algumas das 8 linhas novas de Sede Urbana
// (2026-11-10) deram "Desculpe. Não foi possível publicar o documento." ao
// abrir o Link Preenchimento, mesmo a linha estando "OK" — mesmo sintoma do
// bug de Forms nascendo em rascunho (ver geracaoFormsLegado-STANDALONE.js),
// mas o setPublished(true) de dentro de criarFormParaUnidade_ não
// "pegou"/propagou dessa vez. Este script força de novo, só nas linhas da
// aba "Índice (nova)" (não mexe na aba original).
//
// COMO USAR: colar no MESMO projeto standalone "Pesquisa de Satisfação"
// (tem que estar nesse projeto pra reconhecer INDICE_SHEET_ID etc já
// declarados em geracaoFormsLegado-STANDALONE.js) e rodar
// republicarFormsIndiceNova().

function republicarFormsIndiceNova() {
  const ss = SpreadsheetApp.openById(INDICE_SHEET_ID);
  const aba = ss.getSheetByName(INDICE_ABA_NOVA);
  if (!aba) {
    Logger.log('Aba "%s" não encontrada.', INDICE_ABA_NOVA);
    return;
  }

  const dados = aba.getDataRange().getValues();
  const header = dados[0];
  const colLinkEdicao = header.indexOf('Link Edição');
  const colStatus = header.indexOf('Status');

  let verificadas = 0;
  let republicadas = 0;
  let comErro = [];

  for (let i = 1; i < dados.length; i++) {
    const linkEdicao = dados[i][colLinkEdicao];
    if (!linkEdicao) continue; // linha ainda não processada (Fase 2 não rodou nela)

    verificadas++;
    try {
      // Link de edição é tipo .../forms/d/FORM_ID/edit — extrai o ID.
      const match = linkEdicao.match(/\/forms\/d\/([^/]+)/);
      if (!match) { comErro.push(`linha ${i + 1}: não extraiu ID de "${linkEdicao}"`); continue; }

      const form = FormApp.openById(match[1]);
      if (!form.isPublished()) {
        form.setPublished(true);
        republicadas++;
        Logger.log('Linha %s: estava despublicado, republicado agora — "%s".', i + 1, form.getTitle());
      }
    } catch (e) {
      comErro.push(`linha ${i + 1}: ${e.message}`);
    }
  }

  Logger.log('Verificadas: %s. Republicadas agora: %s.', verificadas, republicadas);
  if (comErro.length > 0) {
    Logger.log('Erros (%s):', comErro.length);
    comErro.forEach(e => Logger.log('  - ' + e));
  }
}
