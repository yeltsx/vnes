# VNES — Você Não Está Sozinho

Site estático em português, feito com HTML, CSS e JavaScript. Sem WordPress, dependências de execução, cadastro, banco de dados ou rastreamento.

## Visualização local

Requer Node.js. Execute `npm run dev` e abra http://127.0.0.1:4173.

## Publicação

O site já inclui a publicação automática no GitHub Pages em `.github/workflows/pages.yml`.

1. Envie este projeto para a branch `main` de um repositório no GitHub.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
3. Faça um push em `main` ou execute **Actions → Publish VNES to GitHub Pages → Run workflow**.
4. O endereço publicado aparece na execução do workflow e na seção **Settings → Pages**.

O workflow envia somente `dist/` para a hospedagem. Não há dependências para instalar nem etapa de compilação. Os caminhos relativos também funcionam em endereços como `https://usuario.github.io/vnes/`.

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
