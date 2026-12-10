/**
 * Dashboard do Evento — Web App do Google Apps Script.
 *
 * A planilha é lida aqui, no servidor do Google, e nunca precisa de link público.
 * Quem pode abrir o painel é definido na implantação (Implantar → Gerenciar implantações).
 */

const SHEET_ID   = '1YpbQ2k3uSBfVhu4Ryfp8ZNH4HJwfIR2qQjHhuz9Hy4o';
const SHEET_NAME = 'Base';

/** Serve a página do painel. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Dashboard do Evento')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Chamado pelo painel (google.script.run) a cada atualização.
 * Retorna a aba como matriz de textos, já formatados como aparecem na planilha;
 * a primeira linha é o cabeçalho.
 */
function getSheetValues() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Aba "' + SHEET_NAME + '" não encontrada');
  return sheet.getDataRange().getDisplayValues();
}
