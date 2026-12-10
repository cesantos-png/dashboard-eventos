/**
 * Dashboard do Evento — Web App do Google Apps Script.
 *
 * A planilha é lida aqui, no servidor do Google, e nunca precisa de link público.
 * Quem pode abrir o painel é definido na implantação (Implantar → Gerenciar implantações).
 */

// Este script deve ficar vinculado à planilha (criado por Extensões → Apps Script dentro dela).
// Assim ele só tem acesso a essa planilha, e não a todas as planilhas da conta.
const SHEET_NAME = 'Base';

// Link do painel usado pelo menu da planilha. Cole aqui a URL do App da Web (a que termina em /exec).
// Se ficar vazio, o script tenta descobrir a URL sozinho (pode vir a versão /dev para quem edita o script).
const DASHBOARD_URL = '';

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

/** Cria o menu "Dashboard" na planilha (roda sozinho sempre que a planilha é aberta). */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Dashboard')
    .addItem('Abrir dashboard', 'abrirDashboard')
    .addToUi();
}

/** Abre o painel em uma nova aba; se o navegador bloquear, mostra um botão para abrir. */
function abrirDashboard() {
  const url = DASHBOARD_URL || ScriptApp.getService().getUrl();
  const ui = SpreadsheetApp.getUi();
  if (!url) {
    ui.alert('O dashboard ainda não foi publicado. Use Implantar → Nova implantação → App da Web no editor do Apps Script.');
    return;
  }
  const template = HtmlService.createTemplate(
    '<div style="font-family:Arial,sans-serif;font-size:14px;text-align:center;padding-top:8px">' +
    '<a href="<?= url ?>" target="_blank" onclick="setTimeout(google.script.host.close, 300)"' +
    ' style="display:inline-block;padding:10px 18px;background:#1b2d41;color:#fff;border-radius:6px;text-decoration:none">' +
    'Abrir dashboard</a></div>' +
    '<script>if (window.open(<?!= JSON.stringify(url) ?>, "_blank")) google.script.host.close();</script>'
  );
  template.url = url;
  ui.showModelessDialog(template.evaluate().setWidth(260).setHeight(80), 'Dashboard');
}
