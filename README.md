# Voo de Mel — Abelhas sem ferrão do Espírito Santo

Portal educativo em português do Brasil sobre as abelhas nativas sem ferrão (Meliponini) do Espírito Santo, suas plantas fornecedoras de recursos florais e a meliponicultura responsável, com citação explícita de fontes científicas e legais.

- **Nome público do site:** Voo de Mel (slogan: *Conhecer para preservar*).
- **Repositório:** `codewaveoficial/abelhudos` (`https://github.com/codewaveoficial/abelhudos`).
- **Endereço público configurado para o GitHub Pages:** `https://codewaveoficial.github.io/abelhudos/`.

## Executar localmente

```sh
npm ci
npm run dev       # Vite em http://localhost:5173 (ou porta livre)
npm run build     # tsc -b + vite build + scripts/generate-sitemap.mjs -> dist/
npm run preview   # serve localmente o resultado da compilação
```

Para rodar o gerador de `sitemap.xml` (e gravar `<link rel="canonical">` correto nas páginas), informe `VITE_SITE_URL` com o endereço HTTPS completo publicado, sem barra final:

```sh
# Build de raiz (domínio próprio ou repositório <usuario>.github.io)
VITE_SITE_URL=https://codewaveoficial.github.io/abelhudos npm run build

# Build simulando exatamente a subpasta de projeto no GitHub Pages (/abelhudos/)
VITE_BASE_PATH=/abelhudos/ VITE_SITE_URL=https://codewaveoficial.github.io/abelhudos npm run build
```

## O que está publicado no portal

Todas as rotas internas usam `HashRouter` e links montados com `routeHref('/rota')`, que gera `${BASE_URL}#/rota`. Para âncoras dentro de uma página, use `routeHref('/rota#id-da-secao')` (o componente `Shell` cuida da rolagem para a âncora). Nunca use `href="#secao"` isolado, pois isso alteraria a rota do hash.

- **`/`** — Página inicial completa: destaque de espécies do ES, quadro 40 espécies na revisão (10 fotos CC verificadas no portal e cartões ilustrados de favos onde falta foto local verificada — nunca foto de outra espécie), seção de **Plantas para abelhas** (6 destaques com foto, recursos florais separados), 5 guias completos de meliponicultura, seção de vídeo oficial click-to-load, destaque da uruçu-capixaba (*Melipona capixaba*, endêmica e EN), curiosidades completas, banner do **Caderno de observação** e transparência de método.
- **`/conheca-as-abelhas`** — Catálogo das **40 espécies em 18 gêneros** citadas para o ES na revisão do Incaper (Teixeira, Oliveira & Tosta, *Incaper em Revista*, 2024/publicado online em 2025, DOI `10.54682/ier.v.15.p106.123`):
  - **12 fichas completas** (`popularBeeSlugs`) em `/abelhas/:slug` — 9 com foto local CC verificada e 3 com arte de favos e explicação amigável.
  - **28 resumos breves** (`#outras-especies`, `beeBriefBySlug`), com `Partamona helleri` mostrando sua foto CC junto do texto — totalizando as 10 fotos CC visíveis no portal. URLs antigas `/abelhas/:slug` das 28 redirecionam para o respectivo resumo.
  - Busca sem acento, filtros que cobrem as 40, quadro **39 espécies na Lei nº 11.077/2019 × 40 na revisão científica** (`#lei-vs-revisao`) e CONAMA 496/2020 (`#legislacao-manejo`).
  - `/abelhas/tetragonisca-angustula#pastagem` — as **47 plantas visitadas pela jataí** numa propriedade de horticultura orgânica em Santa Maria de Jetibá (Ferreira et al., 2020).
- **`/plantas-para-abelhas`** e **`/plantas/:slug`** — Guia curado com **15 fichas recomendadas** (`src/data/plantGuides.ts`, em `plantGuides.tsx`/`plantsGuide.tsx`), separando com rigor **néctar, pólen e óleo floral** (ex.: acerola oferece óleo floral e pólen e **muito pouco néctar**; mirtáceas como pitanga/goiaba/jabuticaba são ricas em pólen). As outras 37 plantas do estudo de Jetibá abrem ficha honesta de **“Observação de um estudo local”**, com família botânica e estação registrada.
- **`/meliponicultura`** e **`/meliponicultura/:slug`** — **5 guias completos** (`src/data/guides/*.ts` via `guidesContent.ts`), todos com `status: 'publicado'`: `primeiros-passos`, `preparar-iscas`, `local-do-meliponario`, `alimentacao` e `manejo-responsavel`. Cada guia tem sumário, pontos-chave, box legal, seções completas, passo a passo, **checklist interativo**, FAQ em `<details>`, **vídeos oficiais** e bibliografia comentada.
  - **Legislação tratada com cuidado:** ocorrência natural, proibição de retirar ninhos da natureza (art. 6º da Lei ES), até **49 colônias sem AMF** (e AMF no Iema a partir de 50 colônias conforme IN Iema nº 006-N/2021 e IN nº 011-N/2023), identificação das colônias, plano diretor municipal, comércio apenas de colônias de multiplicação própria, e ressalvas explícitas sobre **iscas** (recomendando anuência/conferência com o Iema) e **uruçu-capixaba** (art. 16).
- **`/curiosidades`** e **`/curiosidades/:slug`** — **3 curiosidades completas e publicadas**: `polinizacao` (recursos florais, ocorrência de espécies sociais, solitárias e mamangavas, polinização por vibração), `todas-produzem-mel` (solitárias vs. meliponíneas, umidade natural de 25%–35% conforme ISPN, cerume e normas sanitárias) e `entrada-do-ninho` (exemplos reais da revisão do Incaper para o ES, sem prometer identificação só pela portinha). Também há `/artigos/jardins-polinizadores`.
- **`/diario`** — **Caderno de observação do visitante** (linkado no menu como **Caderno**). Não é um diário fictício do autor: é uma ferramenta real de anotações (data, local, planta, grupo aparente, recurso buscado, porte aparente, quantidade e observações), persistida **somente no `localStorage` do próprio navegador** (chave `voo-de-mel:caderno:v1`, acessada dentro de `try/catch` para lidar bem com modo anônimo/preview restrito), com botões para apagar uma nota, limpar tudo (com confirmação), **Copiar** (com alternativas para clipboard API bloqueada) e **Baixar `.txt`**.
- **`/nosso-projeto`** — Método editorial, independência institucional, o que já está publicado e `#fontes` com a bibliografia consolidada.
- **`/contato`** — Orientação por situação com modelos de mensagem prontos para copiar e canais públicos oficiais confirmados do **Iema** (regras, iscas e AMF) e do **Incaper — Fazenda Experimental de Linhares (Estação das Abelhas)**, além do repositório público do GitHub para sugestões de correção no conteúdo. O portal não finge ter caixa de e-mail, SAC ou serviço de remoção de ninhos.
- **`/privacidade`** — Explica com exatidão `localStorage` do Caderno, vídeos do YouTube só após clique (`youtube-nocookie.com`) e QR externo só após envio do formulário.
- **`/aviso-iscas`** — Gerador de placa de aviso com Código QR (marca **Voo de Mel**), apontando para `.../#/abelhas-sem-ferrao` (guia rápido também acessível pelo botão do cabeçalho “Abelhas sem ferrão”). A imagem do QR (`api.qrserver.com`) só é solicitada ao clicar em gerar.
- **Página 404 (`*`)** — Rotas inexistentes mostram página amigável de “Página não encontrada” com atalhos. **Não há rota nem link de `/admin` ou painel editorial.**

## Vídeos oficiais e privacidade (`src/components/VideoCard.tsx` e `src/data/portalVideos.ts`)

- Só indicamos vídeos cujos IDs pertencem a canais oficiais verificados — principalmente a série **“Saiba mais” da A.B.E.L.H.A.** e o **Curso de Meliponicultura da Embrapa Meio Ambiente** (pesquisador Cristiano Menezes).
- Em repouso, cada card mostra uma **ilustração vetorial própria** (SVG local temático, sem buscar thumbnails externas) + título, canal, duração/contexto, lista de o que você vai aprender e nota contextualizando o que vale para as espécies do Espírito Santo (por exemplo, lembrando que divisão mostrada em mandaguari varia por espécie, e que hotel para **abelha solitária** não é colmeia de mel).
- **Nenhum `<iframe>` do YouTube e nenhuma conexão com o YouTube são feitos em repouso.** Só ao clicar em “Assistir ao vídeo” é montado o iframe `https://www.youtube-nocookie.com/embed/<ID>?autoplay=1&rel=0` com políticas de referer restritas, com botão para recolher o player e link direto para abrir no YouTube.

## Arquitetura de dados e tipos

- `src/types.ts` — tipos compartilhados (`Species`, `Plant`, `Article` com `videoIds`/`relatedLinks`, `LearningGuide` com `sections`, `steps`, `checklist`, `faq`, `videoIds`, `sources`, `relatedLinks`, além de `PortalVideo` e `Source`).
- `src/data/content.ts` — espécies (40), plantas observadas em Jetibá (47, com família botânica), `featuredArticle`, `sources` consolidados e reexporta `guides` (`guidesContent.ts`) e `curiosities` (`curiositiesContent.ts`); `diary` é uma lista vazia (`JournalEntry[]`) mantida para compatibilidade com `contentService` — a rota `/diario` usa o Caderno do visitante.
- Os arquivos em `src/data/` que fazem parte do grafo importado por `scripts/generate-sitemap.mjs` usam **extensão `.ts` explícita nos imports** (o script roda direto no Node com suporte nativo a tipos apagáveis).
- `src/components/RichText.tsx` — renderiza o corpo de texto em Markdown leve (`## `, `- `, `1. ` e parágrafos) convertendo `**negrito**`, `*itálico*` e `[texto](/rota)` em elementos React reais, **sem** `dangerouslySetInnerHTML` (seguro e sem asteriscos sobrando).
- Todas as fotos e fontes tipográficas (`@fontsource-variable` Manrope e Newsreader) são **locais** (`public/images/` e bundle do Vite), com créditos, autor e licença CC documentados em `public/images/CREDITOS.md` e visíveis nas fichas. A foto da jataí usa `object-fit: contain` para não cortar o crédito na margem da imagem.

## Publicação no GitHub Pages (`codewaveoficial/abelhudos`)

O site está preparado para rodar em subpasta de projeto — especificamente em **`https://codewaveoficial.github.io/abelhudos/`** (com `VITE_BASE_PATH=/abelhudos/`). Não há nenhuma URL interna hardcoded apontando para raiz `/`.

O workflow `.github/workflows/deploy-pages.yml` já está no repositório:
- dispara em pushes para a branch **`main`** e manualmente (`workflow_dispatch`, botão **Run workflow** na aba **Actions**);
- calcula `VITE_BASE_PATH` (`/abelhudos/` porque o nome do repositório é `abelhudos`, diferente de `codewaveoficial.github.io`) e `VITE_SITE_URL` (`https://codewaveoficial.github.io/abelhudos`);
- roda `npm ci` e `npm run build` (inclui geração do `sitemap.xml` com as URLs `#/...` e `robots.txt`);
- envia `dist` com `actions/upload-pages-artifact` e publica com `actions/deploy-pages` na branch `github-pages`;
- `public/.nojekyll` já está presente.

### O que precisa ser feito no GitHub para publicar de verdade

1. **Unir o conteúdo aprovado na branch `main` e enviar ao GitHub** (`git push origin main`), pois o workflow de produção escuta a branch `main`.
2. **Trocar o modo do GitHub Pages de “Deploy from a branch” (`legacy`) para “GitHub Actions”**:
   - No GitHub, abra o repositório `codewaveoficial/abelhudos` → **Settings** → **Pages**.
   - Em **Build and deployment → Source**, escolha **`GitHub Actions`** (em vez de *Deploy from a branch*).
   - Alternativa via terminal (com permissão de administrador): `gh api repos/codewaveoficial/abelhudos/pages -X PUT -f build_type=workflow` (ou reconfigurar conforme resposta da API).
   - Essa troca é essencial: enquanto o Pages estiver em `legacy` servindo arquivos crus da pasta `/` da `main`, ele **não executa `npm run build`** e não serve a pasta `dist/`.
3. **Conferir a publicação:** na aba **Actions**, acompanhar “Publicar Voo de Mel no GitHub Pages”. Ao ficar verde, abrir `https://codewaveoficial.github.io/abelhudos/` e testar `https://codewaveoficial.github.io/abelhudos/#/meliponicultura` e recarregar (F5) uma página interna — como usamos `HashRouter`, sempre recarrega sem erro 404 do servidor.
