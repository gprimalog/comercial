# GPrima Comercial · página de entrada (GitHub Pages)

Esta página abre o painel com o ícone e o nome do Grupo Prima, no navegador e na tela do celular.

## 1. Ajuste no Apps Script (duas linhas no `doGet`)

1. Abra o Apps Script do painel, arquivo **Código**.
2. Procure a função `doGet`. Ela começa com `function doGet() {`.
3. Troque esta linha:
   ```js
       .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
   ```
   por estas duas:
   ```js
       .setFaviconUrl('https://SEU-USUARIO.github.io/comercial/icones/favicon-48.png')
       .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
   ```
   Troque `SEU-USUARIO` pelo nome da conta ou da organização no GitHub.
4. Salve e vá em **Implantar → Gerenciar implantações → lápis → Nova versão → Implantar**.

A linha `ALLOWALL` deixa o painel abrir dentro da página de entrada. A segurança não muda: os dados continuam só para quem estiver logado e cadastrado.

## 2. Publicar no GitHub Pages
1. No GitHub do bot@, crie um repositório **público** chamado `comercial`. O plano gratuito só publica Pages de repositório público, e nesta página não há nenhum dado nem senha.
2. Clique em **Add file → Upload files** e envie **todo o conteúdo desta pasta**: `index.html`, `manifest.webmanifest`, `sw.js` e a pasta `icones`. Depois clique em **Commit changes**.
3. Vá em **Settings → Pages → Branch: main / (root) → Save**.
4. Em 1 ou 2 minutos, o endereço fica pronto: `https://SEU-USUARIO.github.io/comercial/`.

## 3. Instalar no celular
- **Android (Chrome):** abra o endereço → menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone (Safari):** abra o endereço → botão Compartilhar → **Adicionar à Tela de Início**.

## Observações
- Dentro da página de entrada, o Google pode não reconhecer o login automático do @grupoprimalog. Nesse caso, a pessoa entra com o **código por e-mail**, como os parceiros.
- Se o navegador bloquear o painel dentro da página, aparece o botão **Abrir o painel**, que abre o link direto.
- Se você publicar uma implantação nova com outro link, troque o endereço no `index.html`, na linha marcada com ⚠️.
- **Depois do Natal:** troque os arquivos da pasta `icones` pela versão sem gorro.
