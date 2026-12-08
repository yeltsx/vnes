# VNES — Você Não Está Sozinho

Site estático em português, feito com HTML, CSS e JavaScript. Sem WordPress, dependências de execução, cadastro, banco de dados ou rastreamento.

## Visualização local

Requer Node.js. Execute `npm run dev` e abra http://127.0.0.1:4173.

## Publicação

O site está pronto para publicação direta pela branch no GitHub Pages, sem instalar dependências ou executar uma compilação.

1. Envie este projeto para a branch `main` de um repositório no GitHub.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **Deploy from a branch**.
3. Escolha a branch **main** e a pasta **/(root)**. Salve.
4. O GitHub publica a página a cada atualização da branch. O domínio configurado está em `CNAME`: `vnes.com.br`.

O `index.html` na raiz abre o site e carrega os arquivos em `dist/`. O arquivo `.nojekyll` permite a publicação estática direta. O conteúdo de origem continua em `dist/index.html`; depois de editá-lo, execute `node export-preview.mjs` para atualizar a entrada da raiz e a visualização independente. Os caminhos relativos também funcionam em endereços como `https://usuario.github.io/vnes/`.

O workflow `.github/workflows/pages.yml` também publica `dist/` automaticamente em pushes para `main` e pode ser iniciado manualmente. Para usar esse modo, configure a origem do Pages como **GitHub Actions**. A entrada da raiz continua disponível para quem usa o modo por branch.

No GitHub Free, o repositório precisa ser público para usar Pages. Repositórios privados exigem um plano compatível, como GitHub Pro. O site publicado no Pages normalmente é público mesmo quando o repositório é privado.

O conteúdo de `dist/` também pode ser hospedado em qualquer hospedagem estática. A configuração local de outro serviço de hospedagem está ignorada pelo Git e não deve ser enviada ao GitHub.

## Edição

- `dist/index.html`: textos e links do Telegram/Discord.
- `dist/styles.css`: cores, fontes, layout e adaptação para celular.
- `dist/app.js`: comportamento do FAQ; conteúdo e links funcionam sem JavaScript.
- `dist/theme.js`: alternância entre modo claro, escuro e automático. A preferência é guardada apenas no navegador, quando permitido.
- `export-preview.mjs`: gera a versão independente em `exports/VNES-Preview.html` com `node export-preview.mjs`.
- `dist/acolhimento.svg`: ilustração vetorial original.

O Google Fonts é opcional: fontes locais de substituição estão definidas. Não há cookies, analytics ou formulários neste site. O armazenamento local guarda somente a escolha de tema. As plataformas externas têm políticas próprias.

## Conteúdo de apoio

O contato de emergência é externo ao VNES: https://www.gov.br/saude/pt-br/composicao/saes/samu-192 (emergência, 192; consultado em 7 de dezembro de 2026). O site diferencia apoio humano de atendimento clínico e não promete disponibilidade imediata, confidencialidade de grupos ou resultados terapêuticos. A linguagem acolhe assuntos difíceis de compartilhar e pessoas que não encontraram acolhimento nos espaços tradicionais, sem expor ou rotular grupos específicos.
