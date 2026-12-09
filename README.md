# VNES — Você Não Está Sozinho

Site estático em português, feito com HTML, CSS e JavaScript. O VNES é um projeto do [Via Libertas](https://vialibertas.com.br/). Escutar sem julgamentos, com apoio pelo Telegram e Discord.

## Publicação pelo GitHub Pages

Todos os arquivos do site ficam diretamente na raiz da branch `main`. Não há pasta `dist`, compilação, instalação de dependências ou workflow personalizado de GitHub Actions.

Em **Settings → Pages → Build and deployment**, configure:

- **Source:** Deploy from a branch.
- **Branch:** main.
- **Folder:** /(root).

Salve para publicar. O arquivo `.nojekyll` identifica a publicação estática e `CNAME` preserva o domínio `vnes.com.br`. O DNS precisa estar apontado para o GitHub Pages.

O GitHub administra o processo de publicação por branch. Eventuais restrições de conta ou de hospedagem precisam ser resolvidas no GitHub.

## Arquivos do site

- `index.html`: conteúdo, navegação e links de contato.
- `styles.css`: layout, cores e adaptação para celular.
- `theme.js`: modos claro, escuro e automático; guarda somente a preferência no navegador, quando permitido.
- `app.js`: controle das perguntas frequentes.
- `acolhimento.svg` e `favicon.svg`: imagens vetoriais do projeto.

Edite esses arquivos na raiz e envie as alterações para `main`. Os caminhos relativos funcionam tanto no domínio próprio quanto em `https://yeltsx.github.io/vnes/`.

## Visualização local e exportação

Com Node.js, execute `npm run dev` e abra `http://127.0.0.1:4173`. O servidor local disponibiliza somente os arquivos públicos do site.

Para criar uma versão HTML independente, execute `npm run export`. O resultado fica em `exports/VNES-Preview.html`. Essa pasta está ignorada pelo Git e não faz parte da publicação.

O Google Fonts é opcional; há fontes locais de substituição. Não há cadastro, banco de dados ou formulários. As plataformas externas têm políticas próprias.

## Google Tag Manager

O contêiner `GTM-T99PG4T4` é carregado de forma assíncrona no início do `<head>` de `index.html`, com inicialização de `dataLayer` e `gtag`. As tags e os disparadores são configurados e publicados no painel do Google Tag Manager. A instalação do contêiner, por si só, não confirma quais ferramentas de medição estão ativas.

## Busca e indexação

O título, a descrição e os metadados de compartilhamento estão em `index.html`. A página declara `https://vnes.com.br/` como endereço canônico e inclui dados estruturados de Organization, WebSite e WebPage, sem se apresentar como serviço clínico ou de emergência.

Os termos de busca aparecem em perguntas e respostas visíveis, com acolhimento e limites do serviço. A página não utiliza a tag `meta keywords`. Não foram medidos volumes de busca e não há garantia de posicionamento.

O `robots.txt` permite o rastreamento e informa o endereço de `sitemap.xml`. O sitemap pode ser enviado ao Google Search Console pelo responsável pelo domínio. Atualize `lastmod` quando houver mudanças relevantes no conteúdo.

## Proposta

O VNES oferece escuta e apoio humano, sem vínculo político ou religioso. Opiniões são compartilhadas quando solicitadas. O conteúdo acolhe assuntos difíceis de compartilhar, sem expor ou rotular grupos específicos.

O projeto não oferece diagnósticos ou psicoterapia, não substitui acompanhamento profissional e não promete resposta imediata, confidencialidade de grupos ou resultados terapêuticos.
