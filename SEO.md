# SEO e privacidade

GTM-T99PG4T4: o snippet anterior foi retirado da execução por padrão porque o contêiner não pôde ser auditado e as URLs revelam temas sensíveis. Antes de ativar, revisar todas as tags, consentimento, coleta de URLs e referenciadores, remarketing e eventos automáticos. Não ativar em páginas temáticas nem enviar dados de saúde. Não usar fallback noscript que contorne consentimento.

Snippet padrão para eventual integração após revisão:
```html
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-T99PG4T4');</script>
```

Executar node audit-seo.mjs após deploy. Confirmar URLs no Search Console e regras de domínio no Cloudflare. Revisar editorialmente as páginas de saúde e privacidade antes de expandir.