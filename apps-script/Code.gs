/**
 * Dashboard do Evento — Web App do Google Apps Script.
 *
 * A planilha é lida aqui, no servidor do Google, e nunca precisa de link público.
 * Quem pode abrir o painel é definido na implantação (Implantar → Gerenciar implantações).
 */

// Este script deve ficar vinculado à planilha (criado por Extensões → Apps Script dentro dela).
// Assim ele só tem acesso a essa planilha, e não a todas as planilhas da conta.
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
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Script não está vinculado à planilha (crie-o por Extensões → Apps Script)');
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Aba "' + SHEET_NAME + '" não encontrada');
  return sheet.getDataRange().getDisplayValues();
}
