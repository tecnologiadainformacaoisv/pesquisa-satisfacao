// Cadastro de novas unidades de Lavras da Mangabeira recebidas do analista
// de qualidade em 2026-11-10 — mesmo padrão idempotente de
// popularEquipamentosFase2b() (expansaoEquipamentosFase2b.js).
//
// "UBS Mangabeira" (item da lista original do analista) NÃO entra aqui de
// propósito — já é duplicata de "UBS Lavras da Mangabeira", confirmado em
// 2026-09-09 contra o documento oficial com CNES (ver
// expansaoEquipamentosFase2b.js, linha ~175).
//
// "Sede Urbana 1/4" entra como o analista mandou, literal, sem split.
//
// COMO USAR: colar no projeto Apps Script PRINCIPAL (o mesmo de codigo.js,
// vinculado à planilha 1b-QuMPD99jZm36JqC3A1tSzhkAaRfjKPvhqalnw_jmw) e rodar
// popularEquipamentosSedeUrbana() uma vez. Não sobe pro git de verdade —
// esta cópia aqui em docs/ é só referência, igual aos scripts legados
// anteriores.

const UNIDADES_SEDE_URBANA = [
  ['Lavras da Mangabeira', 'Sede Urbana 1/4'],
  ['Lavras da Mangabeira', 'Sede Urbana 2'],
  ['Lavras da Mangabeira', 'Sede Urbana 3'],
  ['Lavras da Mangabeira', 'Sede Urbana 4'],
];

function normalizarParaComparacaoSedeUrbana_(s) {
  return String(s || '').trim().toLowerCase().normalize('NFC');
}

function popularEquipamentosSedeUrbana() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) {
    Logger.log('Outra execução em andamento — abortando esta.');
    return;
  }

  try {
    const sheet = getOrCreateEquipamentosSheet();

    const existentes = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues()
          .map(r => `${normalizarParaComparacaoSedeUrbana_(r[0])}||${normalizarParaComparacaoSedeUrbana_(r[1])}`)
      : [];

    const puladas = [];
    const novas = UNIDADES_SEDE_URBANA
      .filter(([municipio, unidade]) => {
        const jaExiste = existentes.includes(`${normalizarParaComparacaoSedeUrbana_(municipio)}||${normalizarParaComparacaoSedeUrbana_(unidade)}`);
        if (jaExiste) puladas.push(`${municipio} / ${unidade}`);
        return !jaExiste;
      })
      .map(([municipio, unidade]) => [municipio, unidade, true]);

    if (novas.length > 0) {
      sheet.getRange(sheet.getLastRow() + 1, 1, novas.length, 3).setValues(novas);
    }

    Logger.log(`Sede Urbana: ${novas.length} unidade(s) nova(s) cadastrada(s) de ${UNIDADES_SEDE_URBANA.length} na lista (${puladas.length} já existiam: ${puladas.join('; ') || '—'}).`);

  } finally {
    lock.releaseLock();
  }
}
