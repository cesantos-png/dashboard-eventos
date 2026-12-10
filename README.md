# Dashboard do Evento

Painel de cadastros que lê a aba `Base` da planilha do evento. Roda como
**Web App do Google Apps Script**: a planilha é lida no servidor do Google,
então **não precisa de link público**, e o acesso ao painel fica restrito às
contas da empresa.

## Arquivos

| Arquivo | O que é |
|---|---|
| `apps-script/Code.gs` | Código do servidor: serve a página e lê a aba `SHEET_NAME` da planilha à qual o script está vinculado. |
| `apps-script/Index.html` | O painel (HTML, CSS e JavaScript). |
| `apps-script/appsscript.json` | Manifesto: fuso horário, permissão restrita à própria planilha e configuração do Web App. |

## Como publicar (primeira vez)

1. Abra a planilha → **Extensões → Apps Script**.
2. No arquivo `Código.gs`, apague o conteúdo e cole o de `apps-script/Code.gs`.
3. Clique em **+ → HTML**, dê o nome `Index` (exatamente assim) e cole o conteúdo de `apps-script/Index.html`.
4. (Opcional, recomendado) Em **Configurações do projeto**, marque
   *"Mostrar o arquivo de manifesto appsscript.json"* e cole o conteúdo de
   `apps-script/appsscript.json`. Isso limita o script a acessar **só esta planilha**
   (e não todas as planilhas da sua conta).
5. **Implantar → Nova implantação → tipo: App da Web**:
   - **Executar como:** Eu
   - **Quem pode acessar:** Qualquer pessoa em ahi.com.br
6. Autorize quando pedido e copie a **URL do app da Web** (termina em `/exec`). Esse é o link do painel.
7. Na planilha, deixe **Compartilhar → Acesso geral = Restrito**.

## Menu "Dashboard" na planilha

O `Code.gs` cria um menu **Dashboard → Abrir dashboard** na barra da planilha, que abre o
painel numa nova aba. Depois de publicar, cole a URL `/exec` na constante `DASHBOARD_URL`
do `Code.gs`. O menu aparece para quem pode **editar** a planilha, e cada pessoa autoriza
o script na primeira vez que usa o menu.

## Como atualizar depois de mudar o código

Cole os arquivos alterados no editor e vá em **Implantar → Gerenciar implantações →
✏️ (editar) → Versão: Nova versão → Implantar**. A URL `/exec` continua a mesma.

## Quem consegue ver os dados

- **Executar como "Eu"** (padrão acima): qualquer conta `@ahi.com.br` que abrir o
  link vê o painel; a planilha pode ficar compartilhada só com quem a edita.
- Para restringir a um grupo menor, troque para **Executar como: usuário que acessa o app**
  e compartilhe a planilha (Leitor) só com essas pessoas. Cada uma autoriza o app no
  primeiro acesso.
