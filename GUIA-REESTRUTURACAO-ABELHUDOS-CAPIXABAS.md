# Guia de reestruturação — Abelhudos Capixabas

Este documento é o mapa de trabalho do site. Vamos atualizar o estado das tarefas conforme cada parte for redesenhada, revisada e conferida.

## Identidade aprovada

- **Nome:** Abelhudos Capixabas
- **Assinatura:** Um mundo de abelhas nativas
- **Paleta:** Mata e mel
  - Verde mata: `#173D32`
  - Mel dourado: `#E7AD3B`
  - Creme claro: `#F7F4EA`
  - Verde folha: `#71845D`
  - Grafite: `#29312C`
- **Personalidade:** profissional, moderna, acolhedora, curiosa e com humor leve.
- **Princípio editorial:** brincar no tom e nos detalhes; tratar identificação, conservação, manejo e fontes com rigor e clareza.
- **Território inicial:** Espírito Santo, sem apresentar registros locais como se fossem universais.

## Como usar este guia

- `Concluído`: implementado e conferido.
- `Em andamento`: trabalho iniciado, ainda falta fechar algum item.
- `Pendente`: ainda não iniciado.
- Ao concluir uma etapa, atualizar o estado, registrar a data e anotar qualquer decisão ou item que dependa de conteúdo, imagem ou validação externa.

## Andamento geral

| Frente | Estado | Observações |
|---|---|---|
| Identidade e direção visual | Concluído | Nome, assinatura e paleta aprovados. |
| Página inicial | Concluído | Nova estrutura e estilo implementados; compilação passou. |
| Cabeçalho e rodapé | Concluído | Identidade atualizada e aprovada; a revisão responsiva geral continua na etapa final. |
| Resumo educativo por QR | Em andamento | Nova página `/abelhas-sem-ferrao`; gerador de aviso direcionado a ela. Revisar no navegador e testar o QR após publicar em HTTPS. |
| Catálogo de abelhas | Em andamento | A versão recuperada exibe somente as quatro espécies cujas imagens identificadas estão presentes no projeto. O histórico registra 22 fotos anteriormente conferidas; recuperar e integrar as 18 imagens e créditos ausentes antes de marcar como concluído. |
| Fichas de espécies | Em andamento | Dossiês internos de pesquisa concluídos para 40 espécies; cinco fichas públicas aprofundadas e as demais ainda precisam de conteúdo editorial próprio. |
| Páginas internas | Em andamento | Há estruturas funcionais, mas algumas áreas ainda exibem demonstrações, textos genéricos ou conteúdo em preparação. |
| Revisão funcional e responsiva do site | Pendente | Fazer depois das etapas visuais, com atenção a busca, filtros, links e estados vazios. |

## Auditoria da estrutura e prioridades — 09/12/2026

Esta auditoria compara o guia com as rotas e os conteúdos atualmente implementados. A seção de pasto da Jataí e a página educativa do QR estão integradas nesta revisão. O catálogo visual foi limitado às fotos presentes; recuperar as 18 imagens documentadas como aprovadas continua pendente.

### 1. Abelhas: transformar pesquisa interna em fichas públicas

Os 40 dossiês de pesquisa estão registrados neste guia. No site, cinco espécies têm ficha aprofundada; a maioria das outras rotas apresenta somente o resumo bibliográfico, sem a pesquisa detalhada. O guia registra 22 espécies com fotos conferidas na etapa anterior; no diretório recuperado para esta publicação, só quatro arquivos de imagem de abelhas estão presentes, então o site exibe apenas essas quatro e não cria cartões vazios. Próximo trabalho: recuperar as outras 18 imagens e créditos, e depois consolidar um modelo de ficha e migrar conteúdo espécie por espécie, sem publicar como fato o que as fontes deixam em aberto.

Cada ficha deve ter, quando houver evidência, identidade e nomes, reconhecimento, ocorrência com localidades, ninho e comportamento, recursos florais/pasto, polinização, meliponicultura/conservação, lacunas e fontes. “Pasto” deve significar recursos e plantas observados em estudos, com espécie, local e período identificados; não uma recomendação universal de plantio.

### 2. Flores e pasto: reduzir a seção independente e reaproveitar os dados

A antiga página “Plantas para Abelhas” reunia 47 plantas cultivadas observadas em visitas de Jataí numa propriedade de Santa Maria de Jetibá. Os registros foram integrados à ficha da Jataí como uma lista filtrável, mantendo a fonte, o local, a estação registrada e a ressalva de que visita não comprova preferência, qualidade do pasto ou polinização. A navegação principal e a chamada da Home agora levam ao contexto da própria espécie. As rotas antigas de plantas redirecionam para essa seção, preservando links existentes.

**Decisão aplicada:** não manter uma biblioteca independente por enquanto. Os 47 registros continuam no site junto da ficha que os contextualiza; não foram atribuídos às outras espécies nem apagados. Uma biblioteca separada só fará sentido quando houver observações comparáveis de várias abelhas e, se desejado, dados botânicos independentes sobre cultivo e fenologia.

### 3. Meliponicultura: dar conteúdo próprio a cada guia

A página de índice e as cinco rotas de guia já existem, mas a página individual repete o mesmo texto introdutório para qualquer tema. Dois guias estão marcados como publicados e três como em revisão. Antes de divulgar como biblioteca completa, escrever cada conteúdo com fontes adequadas, diferenciar noções educativas de instruções práticas, revisar orientações legais do IEMA e mostrar o estado editorial real no cartão e na página.

### 4. Conteúdo editorial e comunidade

Curiosidades e artigos têm rotas implementadas, mas há textos de demonstração, rascunhos e páginas com poucas fontes. Revisar cada status antes de tratar o conteúdo como publicação final. O Diário está vazio e usa uma entrada de exemplo; publicar relatos somente quando houver registros reais com data, contexto e autorização de imagem. A página de Contato ainda informa que os canais estão em preparação: definir um canal oficial antes de promovê-la como contato ativo.

### 5. Consistência da marca e páginas de apoio

O nome aprovado “Abelhudos Capixabas” foi uniformizado nos textos institucionais, cartões e navegação. A página de privacidade foi revisada para descrever fontes Google, imagens externas e o serviço de QR com data atualizada. A área editorial explica que não tem autenticação/API; manter esse bloqueio claro até existir infraestrutura real.

### 6. Fechamento antes da publicação ampla

Depois de estruturar o conteúdo, fazer uma revisão integrada de celular e desktop: navegação, foco e teclado, contraste, textos alternativos, links, imagens, estados vazios, metadados, páginas inexistentes e fluxo do QR. O QR impresso só pode ser confirmado com o endereço HTTPS definitivo publicado. Atualizar fontes legais e de conservação na data em que cada página for publicada.

### Ordem de trabalho recomendada

1. Consolidar e aprovar o modelo da ficha aprofundada.
2. Publicar as fichas do catálogo de 22 espécies, começando pelas cinco já aprofundadas no projeto e depois aproveitando seus dossiês internos.
3. Revisar visualmente em desktop e celular a nova seção integrada dos 47 registros de plantas.
4. Escrever os guias de meliponicultura que ainda estão em revisão.
5. Revisar curiosidades/artigos; preparar Diário e Contato com conteúdo/canais reais ou mantê-los claramente sinalizados como em preparação.
6. Uniformizar marca e privacidade; executar a revisão final acessível, responsiva e do QR publicado.

## Etapa 1 — Página inicial

**Estado: Em andamento — refinamento da experiência**

- [x] Aplicar o nome Abelhudos Capixabas e a assinatura aprovada.
- [x] Criar uma abertura visual com mensagem clara e chamadas para ação.
- [x] Apresentar o propósito do projeto.
- [x] Destacar espécies do catálogo e contextualizar os registros.
- [x] Criar caminhos para meliponicultura, plantas e curiosidades.
- [x] Fechar com convite para conhecer e compartilhar o projeto.
- [x] Adaptar a Home para telas menores.
- [x] Atualizar o título e os metadados principais do site.
- [x] Compilar o projeto sem erros.
- [x] Destacar uma espécie para orientar quem está chegando ao catálogo.
- [x] Agrupar resultados por gênero e recolher grupos para reduzir a rolagem inicial.
- [ ] Conferir interações dos grupos recolhíveis e o percurso até a primeira ficha aprofundada.

**Arquivos principais:** `src/pages/catalog.tsx`, `src/styles.css`, `src/components/site.tsx` e `index.html`.

## Etapa especial — Resumo educativo por QR

**Estado: Em andamento**

- [x] Criar uma página curta e adaptada a celular em `/abelhas-sem-ferrao`.
- [x] Explicar a diferença entre abelhas nativas sem ferrão e a abelha-do-mel.
- [x] Esclarecer que “sem ferrão” não significa ausência de defesa.
- [x] Orientar a pessoa a não mexer na isca.
- [x] Incluir fontes de referência e caminhos para continuar pelo catálogo e pela Home.
- [x] Direcionar o QR gerado em `/aviso-iscas` para o resumo educativo.
- [x] Conferir a página no navegador em desktop e celular.
- [x] Conferir que o botão da página educativa leva à Home.
- [x] Conferir no gerador que o QR recebe o caminho `/abelhas-sem-ferrao` antes de solicitar a imagem.
- [ ] Depois de publicar o endereço HTTPS definitivo, gerar e escanear o QR impresso para confirmar todo o percurso.

**Fontes do texto:** Instituto Butantan e IEMA. A página apresenta informação introdutória; não é orientação para manejar ou identificar um ninho.

## Etapa 2 — Abelhas

O catálogo visual funciona como porta de entrada para as 22 espécies com imagens verificadas. A pesquisa interna dos 40 táxons da revisão estadual está registrada nos dossiês deste guia. A etapa pública seguinte é consolidar o modelo e transformar os dossiês em fichas aprofundadas, priorizando as espécies presentes no catálogo.

### Catálogo — `/conheca-as-abelhas`

**Estado: Concluído**

- [x] Redesenhar cabeçalho da página e introdução ao catálogo.
- [x] Melhorar busca por nome popular, científico, gênero e município; busca sem acento também funciona.
- [x] Organizar os filtros por gênero e disponibilidade de fotografia identificada.
- [x] Melhorar cartões, contagem de resultados, ação para limpar filtros e estado sem resultados.
- [x] Preservar avisos sobre escopo, registros e fotografias pendentes.
- [x] Conferir o layout em celular e testar busca, filtros e limpeza.
- [x] Compilar o projeto sem erros.

### Ficha de espécie — `/abelhas/:slug`

**Estado: Em andamento — dossiês internos completos; fichas públicas em produção**

Os dossiês internos das 40 espécies estão reunidos neste documento. Cinco espécies já têm conteúdo aprofundado no site; as demais rotas ainda não refletem esses dossiês de forma individual. Validar e completar o modelo público com as fontes, ressalvas e imagens correspondentes, avançando espécie por espécie.

#### Método de pesquisa por espécie

1. Confirmar o nome científico aceito e registrar sinônimos ou controvérsias taxonômicas relevantes.
2. Pesquisar fontes primárias e institucionais: artigos revisados por pares, revisões taxonômicas, Incaper, IEMA, Embrapa e museus/universidades.
3. Reunir evidências sobre nomes populares, identificação, distribuição, registros no Espírito Santo, habitat, ninho, comportamento, alimentação, defesa, ecologia e conservação.
4. Distinguir o que foi observado em um estudo local do que pode ser generalizado para a espécie. Um registro municipal não prova que a espécie ainda esteja presente ali.
5. Guardar uma fonte junto de cada grupo de afirmações, com autoria/instituição, ano, URL e nota sobre o alcance da evidência.
6. Marcar incertezas, divergências e lacunas em linguagem clara; não preencher lacunas com estimativas populares sem fonte confiável.
7. Validar textos, imagens, créditos e licenças antes de publicar a ficha. Não apresentar a página como orientação para captura, transferência ou manejo.

#### Conteúdo previsto para cada ficha

- Identidade: nome científico, autoria taxonômica quando confirmada, nomes populares e variações regionais.
- Reconhecimento: tamanho e características documentadas, com aviso de que foto ou nome popular não garantem identificação segura.
- Onde ocorre: contexto geográfico, registros capixabas e limites da amostragem/publicação usada.
- Vida no ninho: cavidade/substrato, entrada, arquitetura e organização social quando houver evidência.
- Ecologia: recursos florais e polinização, sempre com local e método do estudo; defesa e comportamento apenas quando documentados.
- Conservação e relação com meliponicultura: situação, autoridade e data da consulta; separar informação legal vigente de conteúdo biológico.
- O que ainda não sabemos: dúvidas taxonômicas, dados locais escassos e temas que exigem novas fontes.
- Fontes consultadas, créditos e licença das imagens.

#### Jataí — dossiê de pesquisa

**Estado: Pesquisa iniciada; primeira versão aprofundada inserida no site, ainda precisa de revisão final.**

##### Triagem do resumo do Google enviado pelo projeto

Usamos os trechos como mapa de dúvidas populares e termos de busca, não como fonte final. Decisões editoriais:

| Afirmação sugerida | Decisão para a ficha |
|---|---|
| Mede cerca de 4–5 mm e é dourada/amarelada | Incluir como aproximação para as operárias, sem tratar cor e tamanho como identificação suficiente. |
| Adapta-se “a qualquer lugar” do Brasil e é “dócil” | Qualificar: tem ampla distribuição e flexibilidade de ninho, mas depende do ambiente; não chamar de dócil sem explicar sua defesa. |
| Faz um “pito” de cera/cérume, às vezes ramificado; “sete-portas”/“três-portas” | Usar “tubo de entrada de cerume”; não generalizar ramificações nem nomes populares variados como traços diagnósticos. |
| Não pica, mas belisca/defende com guardas | Explicar que não tem ferrão funcional, mas conta com guardas especializadas e pode morder. |
| É a mais fácil e pode ser criada em apartamento | Dizer que é uma escolha comum para iniciantes e que o manejo pode ser padronizado; não garantir facilidade nem recomendar apartamento sem avaliação do entorno e da colônia. |
| Mel/própolis têm efeitos antimicrobianos e anti-inflamatórios | Informar que há pesquisas químicas e de laboratório; isso não comprova benefício clínico nem autoriza alegação de tratamento. Não atribuir propriedades terapêuticas aos produtos. |

##### Identidade e taxonomia

- Nome tratado nesta ficha: *Tetragonisca angustula* (Latreille, 1811), abelha nativa sem ferrão da tribo Meliponini, família Apidae. “Jataí” é um nome popular bem documentado, mas pode também designar outras abelhas em usos locais.
- **Atenção à taxonomia:** fontes antigas chamam *Tetragonisca fiebrigi* de subespécie (*T. angustula fiebrigi*). O Catálogo Moure lista hoje *T. angustula* e *T. fiebrigi* como espécies distintas, assim como estudos taxonômicos. Portanto, descrições antigas, mapas e dados de manejo que agrupam as duas precisam ser lidos com essa diferença em mente. A identificação de uma colônia não deve ser feita apenas por nome popular ou fotografia comum.
- A A.B.E.L.H.A. apresenta a Jataí como formadora de colônia, sem ferrão funcional e usuária de cavidades preexistentes. “Sem ferrão” não quer dizer sem defesa: há guardas na entrada e operárias que pairam diante dela.

##### Distribuição e adaptação

- Fontes científicas descrevem *T. angustula* como amplamente distribuída, do sul do México ao sul do Brasil, e registrada em diferentes regiões brasileiras. Podemos dizer **amplamente distribuída e capaz de ocupar ambientes diversos**, inclusive cidades, mas não “vive em qualquer lugar do Brasil”: presença local depende de clima, cavidades para ninho, alimento, água, conectividade e pressão ambiental.
- A flexibilidade é especialmente bem documentada na escolha do local do ninho: ocos em árvores e outras cavidades naturais, além de estruturas construídas, como paredes e vãos em edificações. Estudos recentes mostram que o tipo de cavidade se relaciona com diferenças nas colônias; adaptar-se a ambientes urbanos não significa que a urbanização seja sempre favorável.
- Um estudo brasileiro de 2025 encontrou diferenças morfológicas das asas ao comparar áreas urbanas, semi-naturais e rurais, interpretadas como compatíveis com estresse ambiental maior no ambiente urbano. Assim, a ficha deve falar de **tolerância/adaptação**, sem sugerir imunidade a perda de vegetação, falta de alimento, calor, pesticidas ou poluição.
- O catálogo atual cita Santa Teresa e Domingos Martins com base na revisão estadual do Incaper. Na ficha, esses nomes devem permanecer como municípios mencionados na fonte, não como confirmação de ocupação atual ou como lista completa da distribuição capixaba.

##### Reconhecimento e ninho

- Revisões descrevem as espécies do gênero *Tetragonisca* como pequenas, em torno de 4–5 mm; estudos de *T. angustula* também registram operárias perto de 5 mm. A coloração costuma ser descrita como dourada/amarelada. São pistas introdutórias, não uma identificação definitiva; há espécies parecidas e a taxonomia de *Tetragonisca* requer atenção.
- Constrói o ninho em cavidade já existente. A entrada pode formar um tubo de cerume; não tratar comprimento ou ramificações como padrão universal. Literatura sobre a espécie descreve guardas paradas no tubo e guardas em voo pairado perto da entrada. A arquitetura participa da defesa.
- A colônia tem divisão de tarefas. Estudos de história natural documentaram os dois tipos de guarda; em uma população estudada, a maioria das guardas observadas ficava na entrada e parte também pairava. São resultados de condições e colônias específicas, não números fixos para toda colônia.
- A espécie não tem ferrão funcional, mas pode defender o ninho por mordida e por comportamento de guarda. A ficha deve incentivar observação à distância e nunca convidar a tocar no tubo ou abrir a cavidade.

##### Alimentação e “pasto meliponícola”

- A Jataí coleta néctar e pólen em muitas plantas; análises de pólen corroboram um comportamento generalista. Em um estudo de um ano com colônias na Cidade Universitária da USP, foram identificadas visitas a 180 espécies vegetais de 45 famílias. Isso demonstra amplitude, mas é um levantamento de um local e período, não uma lista universal.
- **Evidências do Espírito Santo:** estudo em propriedade orgânica de Santa Maria de Jetibá registrou forrageamento em plantas cultivadas ao longo das quatro estações, com destaque para Asteraceae e visitas de Apiaceae em todas as estações observadas. Outro levantamento de cargas polínicas no Parque Estadual da Cachoeira da Fumaça, em Alegre, apontou Fabaceae e Myrtaceae como famílias importantes naquela área protegida.
- Para explicar o pasto meliponícola, falar em oferta contínua e diversificada de néctar, pólen e materiais de ninho no entorno. O conjunto adequado muda com município, altitude, vegetação, solo, estação e uso do terreno. Não anunciar uma “planta ideal” ou um calendário estadual a partir de um estudo pontual.
- Um manual da Embrapa Florestas para restauração de Reserva Legal no Paraná usa a Jataí como espécie-alvo por sua rusticidade, ampla distribuição e facilidade de padronizar a caixa/manejo. O mesmo manual recomenda avaliar a oferta local de flores no entorno e cita aroeira como recurso importante; sua tabela de plantas e épocas foi montada para a Floresta Ombrófila Mista do Paraná. **Não copiar esse calendário como recomendação para o Espírito Santo.**
- Para uma página local, priorizar flora nativa adequada ao ecossistema capixaba e evidência de visita/recursos florais na região. A lista de cultivos visitados em Santa Maria de Jetibá pode ser apresentada como observação daquele estudo, sem prometer que cada planta sirva em todo jardim.

##### Polinização e importância ecológica

- Ao visitar flores para obter alimento, a Jataí pode transportar pólen e atuar como polinizadora. O papel e a intensidade variam conforme a planta, o ambiente e o desenho do estudo. Evitar frases genéricas como “poliniza todas as culturas” ou atribuir aumento de produtividade sem estudo específico do cultivo.
- Sua persistência em ambientes antropizados a torna uma espécie útil para educação ambiental urbana, mas jardins floridos não substituem habitats naturais nem garantem sozinhos a sobrevivência de uma colônia.

##### Meliponicultura: por que é considerada uma boa espécie para começar?

- Há respaldo técnico para apresentar a Jataí como uma espécie **frequentemente escolhida por iniciantes**: é comum em muitas regiões, aceita cavidades artificiais e, no manual da Embrapa Florestas, o manejo aparece como relativamente fácil de padronizar. Isso é uma comparação prática, não significa que cuidar dela seja automático ou sem responsabilidade.
- “Boa para começar” deve vir acompanhado de condições: aprender antes de manejar, oferecer local protegido e alimento floral no entorno, manter água e caixa adequadas, observar a colônia sem aberturas desnecessárias, obter colônias de origem regular e procurar capacitação para divisão/transferência. Esses cuidados dependem do contexto e não serão publicados como receita detalhada nesta ficha introdutória.
- Não prometer produção fixa de mel. Produção depende de força da colônia, floradas, clima, caixa e manejo; a prioridade é manter a colônia saudável. O dossiê não recomenda colheita nem atribui propriedades medicinais ao mel.
- O resumo do Google menciona produtos “mais líquidos” e efeitos antimicrobianos/anti-inflamatórios. Estudos de composição e testes in vitro podem investigar essas propriedades, mas o resultado varia entre amostras e origem floral e não prova eficácia terapêutica em pessoas. A ficha pode mencionar a pesquisa com esse limite explícito, nunca promover mel/própolis como tratamento.
- No Espírito Santo, a página vigente do IEMA informa que criação e comercialização devem ocorrer dentro da área natural da espécie e descreve os requisitos estaduais por número de colônias. Como as regras podem mudar, a ficha deve apontar para o IEMA e não congelar detalhes administrativos como se fossem permanentes. Fonte consultada em 08/12/2026.

##### Conservação, lacunas e decisões editoriais

- A amplitude geográfica e a presença em cidades não são prova de que todas as populações estejam seguras. Evitar atribuir categoria de ameaça sem uma avaliação oficial vigente e específica para o táxon.
- Os principais limites reunidos até agora: dados de alimentação têm forte variação local; parte da literatura mais antiga agrupa *T. angustula* e *T. fiebrigi*; municípios da revisão estadual são registros bibliográficos; número de produção de mel não é universal; e adaptação urbana convive com efeitos negativos da urbanização.
- A publicação da ficha fica condicionada a uma checagem final da taxonomia com a edição corrente do Catálogo Moure, conferência da tabela municipal do Incaper e revisão da redação biológica e legal. Na ficha do site, usar seções curtas, links de referência e notas de contexto; o dossiê completo permanece neste guia editorial.

##### Fontes do dossiê

Consultadas em 08/12/2026. A fonte mais didática para o panorama de criação é o manual da Embrapa Florestas, lido com o recorte regional do Paraná em mente.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Schühli, Wolff & Hladczuk — Pequeno manual de criação de jataí, Embrapa Florestas (2023)](https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1156873/1/EmbrapaFlorestas-2023-ModelosRestauracaoReservaLegalAraucaria-cap5.pdf) | Por que escolheram Jataí para restauração, padronização, rusticidade, local de instalação e observação do pasto floral. | Capítulo aplicado à restauração de Reserva Legal na região da Floresta Ombrófila Mista do Paraná; não transportar recomendações de flora/calendário ao ES. |
| [Catálogo de Abelhas Moure — Meliponini (2023)](https://moure.cria.org.br/catalogue/id/catalogue?id=117394) | Referência taxonômica; lista *T. angustula* e *T. fiebrigi* separadamente. | Catálogo online indica atualização em 17/07/2023. |
| [Ramalho et al. — Ocorrência de cromossomos B em *Tetragonisca* (2011)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3085378/) | Diferenciação taxonômica e distribuição ampla de *T. angustula*. | Artigo técnico especializado; explicar sem sobrecarregar a ficha popular. |
| [Engel et al. — Stingless bee classification and biology (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10401200/) | Tamanho geral de espécies de *Tetragonisca* (4–5 mm) e ressalva de complexo taxonômico em *T. angustula*. | Caracteres de gênero não servem, sozinhos, para identificar uma espécie. |
| [Imperatriz-Fonseca et al. — Hábitos de coleta de *T. angustula* (1984)](https://revistas.usp.br/bolzoo/article/download/122174/118916/0) | Visitação a 180 espécies/45 famílias e plasticidade alimentar. | Amostras de algumas colônias em um campus da USP em 1981; não é um levantamento nacional atual. |
| [Ferreira et al. — Plantas cultivadas visitadas na região serrana do ES (2020)](https://ojs.brazilianjournals.com.br/ojs/index.php/BRJD/article/view/19878) | Visitas em diferentes estações em uma propriedade orgânica de Santa Maria de Jetibá. | Evidência local de visitação; não constitui recomendação universal de plantio nem prova de polinização eficiente de cada cultivo. |
| [Simioni et al. — Cargas polínicas no Parque Estadual da Cachoeira da Fumaça, Alegre-ES](https://dtihost.sfo2.digitaloceanspaces.com/sbotanicab/64CNBot/resumo-ins19186-id5288.pdf) | Evidência estadual sobre famílias de plantas usadas como recurso. | Resumo de congresso com coleta de janeiro a dezembro de 2012 em uma unidade de conservação. |
| [Andreazzi, Dallacqua & Aranda — asas em gradiente de urbanização (2025)](https://doi.org/10.1590/0001-3765202520241101) | Distribuição ampla, uso de substratos diversos e possível estresse associado à urbanização. | Comparação de três áreas; não permite concluir que toda cidade tenha o mesmo efeito. |
| [Grüter, Kärcher & Ratnieks — defesa natural do ninho (2011)](https://www.scielo.br/j/ne/a/9jqvvjnPSfZrfdcjWMTdXcw/) | Guardas na entrada e em voo; organização da defesa. | Observações em colônias de uma fazenda em São Paulo. |
| [Sommeijer et al. — casta de guardas especializada (2012)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3268333/) | Diferenças morfológicas entre guardas e forrageiras em colônias pesquisadas. | Não converter medidas amostrais em dimensão fixa para toda colônia. |
| [Shackleton et al. — mordida defensiva em abelhas sem ferrão (2015)](https://doi.org/10.1007/s00265-014-1840-6) | Observa respostas de mordida em ensaios com espécies e colônias de São Paulo, incluindo *T. angustula*. | Há variação entre colônias; não rotular toda Jataí como “dócil” nem como “agressiva”. |
| [DeMera & Angert — atividade antimicrobiana do mel de Jataí (2004)](https://doi.org/10.1051/apido:2004033) | Comparação in vitro entre amostras de *T. angustula* e *A. mellifera* de regiões da Costa Rica. | A atividade variou com a região; o estudo não comprovou superioridade medicinal geral nem eficácia clínica. |
| [Silveira et al. — revisão de visitas florais e atividades biológicas de produtos (2023)](https://pubmed.ncbi.nlm.nih.gov/37985410/) | Revisão de pesquisas sobre flores visitadas e composição de mel, própolis e outros produtos. | Estudos químicos/laboratoriais não equivalem a benefício médico comprovado. |
| [A.B.E.L.H.A. — ficha de *T. angustula*](https://abelha.org.br/tetragonisca-angustula/) | Nome popular, ausência de ferrão funcional, colônia e ninho em cavidade preexistente. | Ficha introdutória, complementar às fontes científicas. |
| [Abelhando Mundo Afora — canal educativo](https://www.youtube.com/channel/UCejimp4LoBCmdHlurLTf81g) | Fonte complementar de linguagem prática, experiências de meliponicultura e ideias de educação sobre pasto floral. | Usar como pista para novas perguntas e exemplos; não copiar textos, não usar como única fonte para afirmações biológicas/legais e não generalizar um manejo para o ES sem validação regional. |
| [Incaper em Revista, v. 15 (2024)](https://doi.org/10.54682/ier.v.15.p106.123) | Registros estaduais e contexto dos municípios capixabas do catálogo. | Conferir a tabela original antes da versão pública da ficha. |
| [IEMA — Autorização de Manejo de Fauna/Meliponicultura](https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura) | Referência oficial de regras para criação no Espírito Santo. | Página consultada em 08/12/2026; verificar atualizações antes de republicar requisitos. |

#### Uruçu-capixaba — dossiê de pesquisa

**Estado: pesquisa concluída para a primeira versão da ficha; conteúdo inserido no site e precisa de revisão final.**

##### Identidade, distribuição e habitat

*Melipona capixaba* Moure & Camargo, 1994 é uma abelha nativa sem ferrão endêmica das montanhas do Espírito Santo. A revisão do Incaper registra nomes populares uruçu-preta, uruçu-negra, uruçu-das-terras-frias e uruçu-capixaba; descreve operárias de cerca de 11 mm. Resende et al. (2014) encontraram sua ocorrência em altitudes de 800–1.200 m, associada à Floresta Ombrófila Densa Montana, numa área estimada em cerca de 3.450 km². Esses valores vêm do estudo de distribuição, não são um limite fisiológico universal.

Os municípios da revisão estadual são registros bibliográficos. Não devem ser interpretados como prova de presença atual de colônias. O Livro Vermelho nacional também alerta que alguns registros podem refletir introdução, reforçando a necessidade de distinguir distribuição natural de registros compilados.

##### Ninho e ecologia

A revisão do Incaper descreve ninho em cavidade de árvore, com entrada em forma de trombeta, geralmente perto do solo. A espécie é polinizadora; uma nota científica documentou uma operária transportando polinário de orquídea. É um exemplo de interação, não um inventário completo de plantas polinizadas.

##### Recursos florais e limites do “pasto”

Serra et al. (2013) analisaram pólen de operárias e potes de alimento em três localidades capixabas. Myrtaceae e Melastomataceae foram importantes; Eucalyptus foi frequente durante boa parte do ano, e outras plantas nativas, ruderais, frutíferas e ornamentais apareceram nos períodos em que aquele pólen não dominava. Os resultados são locais e não constituem recomendação para plantar eucalipto. Os autores dizem que os efeitos de seus componentes no desenvolvimento da abelha ainda não eram conhecidos. A ficha comunica diversidade de recursos e contexto, sem transformar achados pontuais em calendário universal.

##### Conservação e categorias de ameaça

- O *Livro Vermelho da Fauna Brasileira Ameaçada de Extinção* (ICMBio, 2018) classifica a espécie como **Em Perigo (EN)** em âmbito nacional. O texto descreve habitat fragmentado, desmatamento, perda de substratos de nidificação, retirada predatória de ninhos e risco de hibridação associado à introdução de *Melipona scutellaris* fora de sua área natural.
- A lista estadual consultada no IEMA classifica *M. capixaba* como **Vulnerável (VU)** no Espírito Santo. São avaliações de escalas e datas distintas; a ficha apresenta cada categoria junto da autoridade correspondente e não tenta conciliá-las como se fossem uma única classificação.
- Esta é uma espécie de conservação sensível. A ficha não ensina captura, remoção de ninho ou transferência. Recomenda-se consultar os órgãos ambientais para informações atuais sobre criação e manejo.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://doi.org/10.54682/ier.v.15.p106.123) | Nomes populares, tamanho aproximado, descrição do ninho e contexto dos registros capixabas. | Revisão de registros bibliográficos; não comprova presença atual em cada município. |
| [Resende et al. — distribuição e conservação de *M. capixaba* (2014)](https://periodicos.uefs.br/index.php/sociobiology/article/view/631) | Altitude, vegetação, clima e estimativa da área de distribuição. | Dados de uma amostragem em habitat natural; não assumir que todo ponto dentro da área tenha colônia atual. |
| [Serra et al. — recursos poliníferos de *M. capixaba* (2013)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3646618/) | Composição do pólen em três localidades e uso de recursos ao longo de um ano. | Evidência localizada; ocorrência de pólen não equivale a recomendação de plantio ou avaliação nutricional completa. |
| [Livro Vermelho da Fauna Brasileira — Invertebrados Terrestres (ICMBio, 2018)](https://smastr16.blob.core.windows.net/portaleducacaoambiental/sites/11/2025/11/livro_vermelho_2018_vol7.pdf) | Categoria nacional EN e ameaças descritas. | Avaliação nacional publicada em 2018; distinguir da categoria estadual. |
| [Lista estadual de fauna ameaçada (IEMA)](https://iema.es.gov.br/fauna_lista) | Categoria estadual VU. | Página oficial consultada em 08/12/2026; consultar versão vigente antes de republicar. |
| [Resende et al. — visitação de orquídea por *M. capixaba* (2008)](https://www.scielo.br/j/ne/a/BjJkMT5FFryYgTW8g7mHjrS/?lang=pt) | Exemplo documentado de interação com orquídea. | Nota de uma observação, não uma lista de plantas nem medida de eficácia de polinização. |

#### Mirim-mosquito — dossiê de pesquisa

**Estado: pesquisa concluída para a primeira versão da ficha; conteúdo inserido no site e precisa de revisão final.**

##### Identidade e nomes populares

*Plebeia droryana* (Friese, 1900) é uma abelha social nativa sem ferrão. A revisão do Incaper registra no ES os nomes inhati, jatahy-mosquito, miri-guaçu e mosquitinho; “Mirim-mosquito” é o nome adotado no catálogo do projeto. Operárias têm cerca de 3,5 mm, corpo predominantemente escuro e marcas amarelas. O Catálogo Moure lista muitas espécies de *Plebeia*, e nomes como “mirim” e “mosquito” são usados para mais de um táxon. Portanto, nome popular, tamanho ou fotografia comum não garantem identificação segura.

##### Distribuição e ninho

O Catálogo Moure reúne registros de *P. droryana* em várias regiões do Brasil e outros países neotropicais. No Espírito Santo, Teixeira et al. (Incaper, 2024) citam Conceição da Barra e o Parque Estadual de Itaúnas. Esses são registros bibliográficos, não prova de ocupação atual. A revisão descreve nidificação em diversos substratos, comum também em áreas urbanas; entrada curta e discreta de cerume, por vezes dupla; favos horizontais ou helicoidais e invólucro.

##### Defesa: pequena não significa sem defesa

A publicação estadual descreve a abelha como pequena e mansa, mas “mansa” não deve ser traduzido como ausência de defesa. O Instituto Butantan relata guardas de Mirim-droryana perseguindo intrusos perto do ninho. Como a resposta depende da colônia e da situação, a orientação pública é observar de longe e não tocar ou bloquear a entrada.

##### Alimentação, pasto e polinização

A espécie coleta recursos florais, incluindo néctar e pólen, além de resinas para a colônia. Moura et al. (2024) compararam atividade de forrageamento de três espécies de abelhas sem ferrão em três cenários de uso e cobertura do solo. *P. droryana* coletou mais néctar e resina no cenário com vegetação densa do que no cenário agrícola daquele estudo. Isso é uma evidência ecológica importante, mas não define preferência universal nem lista de plantas recomendadas para o Espírito Santo. A ficha fala em recursos e conservação da vegetação, sem publicar um calendário de “pasto” local não pesquisado.

Como visitante de flores, pode participar da polinização; não foi encontrada evidência aqui para afirmar polinização eficaz de uma cultura específica no ES. A ficha evita associar a espécie a uma cultura por extrapolação de estudos de outros estados.

##### Conservação e manejo responsável

O Livro Vermelho do ICMBio registra a avaliação nacional de 2014 como **Menos Preocupante (LC)**, publicada na edição de 2018. Essa categoria não significa que toda população local esteja livre de riscos. A ficha registra que alterações de cobertura vegetal podem reduzir a coleta de recursos e não extrapola esse estudo para uma avaliação estadual. A espécie não é endêmica do Espírito Santo. A página é educativa e não contém instruções de captura, transferência ou divisão; criação deve respeitar legislação, origem legal e identificação confirmada.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://doi.org/10.54682/ier.v.15.p106.123) | Registros capixabas, nomes populares, tamanho, aparência, nidificação e arquitetura do ninho. | Revisão bibliográfica estadual; registros não confirmam ocupação atual. |
| [Catálogo de Abelhas Moure — *Plebeia droryana* (CRIA)](https://moure.cria.org.br/catalogue?id=117388) | Taxonomia e contexto de distribuição da espécie. | Catálogo online; nomes populares não são identificadores diagnósticos. |
| [Mirim — *Plebeia droryana*, Jardim Botânico da USP-RP](https://sites.usp.br/jardimdabotanicausprp/mirim-plebeia-droryana/) | Síntese educativa sobre aparência, tamanho e ninho. | Os números apresentados são resumos gerais; a ficha privilegia as medidas e registros da revisão regional quando disponíveis. |
| [Moura et al. — forrageamento e aspectos ambientais (2024)](https://pubmed.ncbi.nlm.nih.gov/39354267/) | Relação entre cobertura vegetal e coleta de néctar/resina por *P. droryana*. | Comparação de três ambientes com colônias instaladas; não transforma o resultado em recomendação de plantio para o ES. |
| [Instituto Butantan — abelhas nativas sem ferrão no parque](https://butantan.gov.br/butantan-educa/abelhas-nativas-sem-ferrao-parque-do-instituto-butantan-abriga-mais-de-uma-centena-de-ninhos-e-quase-dez-especies) | Observações de guardas e perseguição defensiva de *P. droryana*. | Relato em parque de São Paulo; comportamento não deve ser tratado como resposta idêntica de toda colônia. |
| [Livro Vermelho da Fauna Brasileira — Invertebrados Terrestres (ICMBio, 2018)](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Categoria nacional LC, avaliação de 2014. | Não traduzir a categoria nacional em garantia sobre o estado de populações locais nem inventar uma categoria estadual. |

#### Mombução — dossiê de pesquisa

**Estado: pesquisa concluída para a primeira versão da ficha; conteúdo inserido no site e precisa de revisão final.**

##### Identidade e distribuição

*Cephalotrigona capitata* (Smith, 1854) é uma abelha social nativa sem ferrão. Entre os nomes populares registrados estão mombucão, papa-terra, abelha-papaterra, currunchos, guare-negro e outros. O catálogo do projeto usa **Mombução (papa-terra)**. A revisão do Incaper descreve operárias de porte médio, em torno de 8,6 mm, com coloração castanho-enegrecida.

O Incaper reúne registros em vários estados brasileiros, inclusive no Espírito Santo, mas não aponta municípios capixabas específicos para esta espécie. A ficha não inventa localização municipal nem transforma o mapa de outros estados em ocorrência local confirmada.

##### Ninho

A revisão do Incaper registra nidificação em ocos de árvores. A entrada não forma um tubo projetado: é uma pequena saliência que funciona como plataforma de pouso e decolagem. Os favos de cria são horizontais e protegidos por invólucro. Publicações educativas de outras regiões descrevem variações arquitetônicas; sem estudo estadual detalhado, a ficha mantém o resumo de referência regional.

##### Recursos florais e produtos da colônia

Há registros de plantas visitadas em literatura histórica, incluindo *Waltheria viscosissima* e *Stylosanthes angustifolia*, citadas nas referências reunidas pelo Catálogo Moure. São registros pontuais, não lista de preferência nem calendário para o Espírito Santo. A ficha descreve a coleta de recursos florais sem apresentar um “pasto ideal” não estudado para a região.

Um estudo publicado em 2023 caracterizou amostras de mel de *C. capitata*, apontando predominância de aroma e sabor ácidos/cítricos para aquelas amostras. Não inferir que todo mel da espécie tenha perfil idêntico, quantidade de produção fixa ou efeito medicinal. A composição depende de contexto e as análises de qualidade não são comprovação terapêutica.

##### Conservação e manejo responsável

O Livro Vermelho do ICMBio registra para *C. capitata* a categoria nacional **Menos Preocupante (LC)**, com avaliação de 2014 publicada na edição de 2018. Trata-se de uma avaliação nacional datada; a ficha não a apresenta como uma garantia para todas as populações locais nem inventa uma categoria estadual atual. A conservação de árvores maduras com cavidades e da vegetação ao redor é relevante para manter locais de nidificação e recursos.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://doi.org/10.54682/ier.v.15.p106.123) | Nomes populares, dimensão aproximada, aparência, nidificação em ocos de árvores e entrada sem tubo. | A revisão não aponta municípios específicos para esta espécie no estado. |
| [Catálogo de Abelhas Moure — *Cephalotrigona capitata* (CRIA)](https://moure.cria.org.br/catalogue?id=117746) | Nome científico, variações populares, literatura de nidificação e registros históricos de plantas visitadas. | Agrega referências de épocas e regiões diferentes; não tratar como inventário local do ES. |
| [Alves et al. — distribuição e arquitetura do ninho na Bahia (2019)](https://doi.org/10.2478/jas-2019-0006) | Contexto comparativo de distribuição e arquitetura dos ninhos. | Estudo regional na Bahia, sem transferir densidades ou resultados diretamente para o Espírito Santo. |
| [Moreira et al. — qualidade do mel de abelhas sem ferrão (Food Chemistry, 2023)](https://doi.org/10.1016/j.foodchem.2022.134306) | Perfil sensorial de amostras de mel da Mombução. | Resultados de amostras estudadas; não indicam sabor invariável, produtividade típica ou benefício clínico. |
| [Livro Vermelho da Fauna Brasileira — Invertebrados Terrestres (ICMBio, 2018)](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Categoria nacional LC, avaliação datada de 2014. | Não é avaliação estadual e não equivale a garantia de segurança de populações locais. |
| [Oliveira et al. — Guia ilustrado das abelhas das Reservas Amanã e Mamirauá](https://repositorio.ufba.br/bitstream/ri/23672/1/Guia%20Ilustrado%20das%20Abelhas%20%E2%80%9CSem-Ferr%C3%A3o%E2%80%9D%20das%20Reservas%20Aman%C3%A3%20e%20Mamirau%C3%A1%2C%20Brasil.pdf) | Complemento de morfologia, ninho e variedade de nomes populares. | Observações das reservas amazônicas; usar com contexto regional explícito. |

#### Mirim-preguiça — dossiê de pesquisa

**Estado: pesquisa concluída para a primeira versão da ficha; conteúdo inserido no site e precisa de revisão final.**

##### Identidade e distribuição

*Friesella schrottkyi* (Friese, 1900) é uma abelha social nativa sem ferrão e o único táxon listado atualmente no gênero *Friesella* no Catálogo Moure consultado. O catálogo registra o nome popular mirim-preguiça; a revisão do Incaper também cita mosquito-remela. As operárias têm em torno de 3 mm.

O Incaper confirma a espécie no Espírito Santo, mas não especifica município. O Catálogo Moure lista ES, MG, PR e SP e apresenta municípios para alguns estados, sem localidades capixabas. A ficha não completa o mapa com suposições nem considera município sem registro como ausência da espécie.

##### Ninho e atividade

A revisão do Incaper descreve ninhos em cavidades diversas, inclusive em contextos urbanos. A entrada é curta e estreita, de cerume claro, e é fechada à noite. A estrutura de cria é intermediária entre favos compactos e células em cachos e não tem invólucro, conforme as referências resumidas pelo Incaper. Algumas fontes educativas descrevem a entrada como pouco saliente; a ficha usa a síntese da revisão estadual.

O apelido “preguiça” alude ao ritmo de forrageamento: fontes descrevem atividade concentrada nas horas mais quentes do dia. Um estudo publicado em 1991 na região de São Paulo relatou atividade ao longo do ano e visitas a 52 espécies vegetais de 26 famílias. Esses dados não estabelecem horário fixo nem calendário floral capixaba.

##### Organização social e alimentação

Colônias pequenas e células reais aparecem nas descrições da espécie. Imperatriz-Fonseca e Kleinert (1998) observaram operárias depositando ovos reprodutivos em períodos curtos, em colônia de laboratório de São Paulo, antes e depois da partida de enxame. A ficha inclui esse dado como curiosidade especializada e não o generaliza para todas as colônias.

O estudo de Cortopassi-Laurino, Knoll e Ribeiro registrou visitação a 52 espécies de 26 famílias na região de São Paulo. É evidência de diversidade de recursos naquele contexto, não uma lista universal. A ficha não atribui polinização de uma cultura específica no ES sem pesquisa local correspondente.

##### Conservação e riscos

O Livro Vermelho do ICMBio registra a avaliação nacional de 2014 como **Menos Preocupante (LC)**, publicada na edição de 2018. Esta avaliação não garante segurança de toda população local e não equivale a uma avaliação estadual atual.

Rodrigues et al. (2016) testaram dois fertilizantes foliares com metais em exposições orais e por contato. Encontraram efeito sobre a sobrevivência e efeitos subletais em comportamentos específicos das operárias. São bioensaios com exposições definidas, não uma medição de declínio populacional em campo; a ficha comunica o risco de forma proporcional ao desenho experimental.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://doi.org/10.54682/ier.v.15.p106.123) | Nome popular, distribuição estadual, tamanho, nidificação, entrada e células de cria. | Não aponta município capixaba específico para *F. schrottkyi*. |
| [Catálogo de Abelhas Moure — *Friesella schrottkyi* (CRIA)](https://moure.cria.org.br/catalogue?id=117684) | Taxonomia, nome comum e distribuição registrada. | Catálogo online; não registra municípios do ES para esta espécie. |
| [Mirim-preguiça, Jardim Botânico da USP-RP](https://sites.usp.br/jardimdabotanicausprp/mirim-preguica-friesella-schrottkyi/) | Síntese educativa de tamanho e fechamento noturno da entrada. | Fonte introdutória; priorizar a revisão estadual para estrutura do ninho. |
| [Cortopassi-Laurino, Knoll & Ribeiro — Food plant preferences (1991)](https://doi.org/10.17660/ActaHortic.1991.288.63) | Registro de 52 plantas de 26 famílias e atividade nas horas quentes. | Estudo regional, antigo e realizado na região de São Paulo; não é calendário do ES. |
| [Imperatriz-Fonseca & Kleinert — reprodução de operárias (1998)](https://doi.org/10.1127/entomologia/23/1998/169) | Observação sobre postura reprodutiva em períodos curtos. | Colônia mantida em laboratório; não generalizar frequência para toda colônia. |
| [Rodrigues et al. — efeitos de fertilizantes foliares (2016)](https://doi.org/10.1093/jee/tow044) | Bioensaios sobre sobrevivência e comportamento após exposições específicas. | Não mede efeito demográfico de campo nem impacto de todos os fertilizantes. |
| [Livro Vermelho da Fauna Brasileira — Invertebrados Terrestres (ICMBio, 2018)](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Categoria nacional LC, avaliação datada de 2014. | Categoria nacional histórica; não garante segurança local nem atualiza automaticamente a lista estadual. |

#### Frieseomelitta dispar — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e taxonomia

*Frieseomelitta dispar* (Moure, 1950) é uma abelha nativa sem ferrão da tribo Meliponini e exclusiva do Brasil segundo a revisão do Incaper. A lei capixaba de 2019 inclui a espécie entre as abelhas de ocorrência no estado, mas não informa um nome popular. A revisão estadual também não lista um nome popular para ela. Por isso, neste projeto, o nome de referência é o científico; não atribuir “moça-branca” automaticamente, pois esse nome aparece associado a outras espécies de *Frieseomelitta* e varia entre regiões.

**Cuidado com registros antigos:** trabalhos anteriores usaram a combinação *Frieseomelitta varia dispar* (ou *Tetragona varia dispar*). O Catálogo Moure atual reconhece *F. dispar* como espécie válida, e o ITIS lista as combinações antigas como sinônimos. A revisão do Incaper alerta que *F. dispar* se assemelha muito a *F. varia* e que um registro de *F. varia* em Santa Teresa pode ter sido identificado incorretamente. Assim, os dados antigos com “*varia dispar*” podem ser úteis como contexto histórico, mas devem ser apresentados com a identificação antiga explícita, sem os tratar como confirmação inequívoca de toda característica da espécie atual.

##### Distribuição e ocorrência no Espírito Santo

A literatura compilada pelo Incaper registra a espécie na Bahia, no Espírito Santo e em Minas Gerais; algumas listas também incluem a Paraíba, mas a própria revisão cita uma hipótese de erro de identificação para esse registro. No Espírito Santo, a revisão relaciona Baixo Guandu, Conceição da Barra, Itaguaçu, Colatina (Itapina), Linhares e São Roque do Canaã, com base em registro atribuído a trabalho “in prep.”. Esses nomes indicam localidades documentadas na literatura compilada, não um levantamento atual de populações, e não comprovam presença atual em cada município.

##### Reconhecimento e ninho

A descrição publicada na revisão estadual caracteriza uma abelha pequena, por volta de 5 mm, de tegumento predominantemente enegrecido, pernas em grande parte amarelo-âmbar e manchas amarelo-vivas na face e nas genas. A espécie também é descrita com abdômen subtriangular e tíbia posterior em forma de raquete. Esses traços vêm de descrição técnica e não são suficientes para identificar com segurança uma abelha em foto; a semelhança com *F. varia* exige cautela.

A revisão do Incaper informa nidificação em espécies arbóreas. A referência associada é um estudo de ninhos na Caatinga nordestina, publicado em 2004, que usou o nome *F. varia dispar*. Nesse trabalho, foram encontrados ninhos em árvores, inclusive em *Caesalpinia pyramidalis* e *Schinopsis brasiliensis*. O estudo discute que disponibilidade de cavidades, alterações da vegetação e viés de coleta limitam conclusões sobre preferência por árvores. Portanto, não transformar essas espécies de árvore em uma lista de hospedeiras preferenciais no Espírito Santo.

##### Alimentação, “pasto” e polinização

Não localizamos, nesta etapa, estudo aberto que identifique plantas visitadas especificamente por *F. dispar* com segurança taxonômica suficiente para montar um calendário de pasto capixaba. Há uma revisão de recursos florais de *Frieseomelitta*, mas seus resultados são agregados e abrangem várias espécies e identificações históricas; não permitem atribuir à *F. dispar* uma planta, preferência ou época de floração. A ficha deve dizer que ela participa da dinâmica de polinização como abelha visitante de flores em termos gerais, sem atribuir polinização de cultura específica ou calendário local sem fonte própria.

##### Meliponicultura, conservação e lacunas

As fontes reunidas aqui não sustentam afirmar que *F. dispar* seja uma das espécies mais fáceis para iniciantes, nem permitem publicar produtividade típica, propriedades do mel, comportamento defensivo detalhado ou medidas de caixa. Esses tópicos permanecem em aberto. A ficha deve evitar recomendações de captura, transferência ou multiplicação e priorizar observação e conservação do habitat.

A lei estadual consultada inclui a espécie na lista de ocorrência e determina que a criação respeite a área natural de ocorrência e as autorizações cabíveis. Como regras e procedimentos podem mudar, qualquer texto público sobre criação deve remeter ao IEMA e pedir conferência da orientação vigente, sem substituir a consulta ao órgão.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira, Oliveira & Tosta — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2025)](https://revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Taxonomia usada pela revisão, aparência, tamanho, registros municipais e ressalva sobre confusão com *F. varia*. | A lista municipal é compilada de literatura; parte dela vem de referência “in prep.”, não de monitoramento atual. |
| [Catálogo de Abelhas Moure — *Frieseomelitta dispar*](https://moure.cria.org.br/catalogue?id=117392) | Nome aceito, histórico de combinações e distribuição compilada. | Catálogo taxonômico e bibliográfico; registros de épocas e regiões diferentes. |
| [ITIS — *Frieseomelitta dispar*](https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=763739) | Confirma nome válido e registra combinações antigas como sinônimos. | Base taxonômica secundária; usada para corroborar nomenclatura. |
| [Martins et al. — Espécies arbóreas utilizadas para nidificação por abelhas sem ferrão (2004)](https://www.scielo.br/j/bn/a/v8WJDkQJcSk5xwPjs5JCwJd/) | Contexto de nidificação arbórea e alerta sobre cavidades e disponibilidade de habitat. | Estudo feito no Seridó (PB/RN); o nome usado foi *F. varia dispar*, combinação histórica; não extrapolar as plantas para o ES. |
| [Ramalho et al. — Utilization of floral resources by bees of the genus *Frieseomelitta* (2007)](https://www.scielo.br/j/ne/a/pLr6RpvJBCz6X3BgjqyhGKC/) | Revisão do gênero e contexto dos limites de dados de plantas visitadas. | Resultados de várias espécies; não oferece base suficiente para calendário específico de *F. dispar* no ES. |
| [Lei estadual nº 11.077/2019, Diário Oficial do Espírito Santo](https://incaper.es.gov.br/Media/PDF/lei11077_a%20cria%C3%A7%C3%A3o%20de%20abelhas%20nativas%20%281%29.pdf) | Lista a espécie como ocorrência estadual e estabelece contexto legal para criação e manejo. | Texto legal consultado em 08/12/2026; verificar IEMA e legislação vigente antes de qualquer atividade. |

#### Frieseomelitta meadewaldoi — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. Conteúdo pronto para revisão editorial antes de virar ficha pública.**

##### Identidade, nomes e história taxonômica

*Frieseomelitta meadewaldoi* (Cockerell, 1915) é uma abelha nativa sem ferrão, exclusiva do Brasil conforme as fontes consultadas. A revisão do Incaper registra os nomes moça-branca, caveca e perna-longa no Espírito Santo e aponta ocorrência também na Bahia, em Minas Gerais e na Paraíba; outra compilação inclui Sergipe. Como nomes populares variam e “moça-branca” também é usado para outras *Frieseomelitta*, a ficha deve manter o nome científico em destaque.

O artigo taxonômico de Oliveira, Urban e Engel (2011) examinou material-tipo e estabilizou o uso do nome *F. meadewaldoi*. Tratou *Tetragona francoi* e *Trigona (Frieseomelitta) freiremaiai* como sinônimos mais recentes de *F. meadewaldoi*. O artigo também chama atenção para antigos erros de identificação com *F. doederleini*. Assim, nomes antigos e fotos sem procedência taxonômica precisam de cautela: podem não representar esta espécie.

##### Distribuição e registros capixabas

A revisão estadual lista os municípios de Fundão, Guarapari, Serra (Jacaraípe e Nova Almeida), Santa Teresa, Colatina e São Roque do Canaã. O artigo taxonômico de 2011 documenta exemplares de localidades que incluem Fundão, Guarapari, Jacaraípe, Nova Almeida, Santa Teresa e São Roque. Esses registros confirmam a base bibliográfica para a ocorrência no estado, mas não são um levantamento atual de tamanho ou tendência das populações.

##### Reconhecimento e ninho

As operárias medem em torno de 6,45 mm. A descrição técnica registra tegumento amarelo-pálido a amarelo-âmbar, com uma área retangular escura na parte superior da face; abdômen alongado e tíbia posterior em forma de clava ou taco. São características para orientar a leitura, não um método de identificação por fotografia. A identificação segura depende de caracteres morfológicos examinados em conjunto.

Segundo a síntese do Incaper, a espécie nidifica em madeiras secas e verdes. A entrada descrita por Moure é pequena, com cerca de 3 mm de diâmetro, feita de cera escura; em ninhos populosos, a publicação relata de quatro a 20 operárias guardando a entrada. Trata-se de observação da arquitetura e guarda reportada na fonte, não de uma medida invariável para toda colônia.

##### Alimentação, pasto e polinização

Há um estudo diretamente voltado ao nicho trófico de *F. meadewaldoi*, com quatro colônias instaladas em um remanescente de Mata Atlântica na microrregião de Alagoinhas, Bahia, acompanhadas por um ano. A análise de 31 amostras de pólen identificou 42 tipos polínicos de 20 famílias ao longo do ano; Fabaceae, Myrtaceae, Anacardiaceae e Loranthaceae tiveram destaque. Entre as fontes importantes registradas estavam *Coutobea*, *Eucalyptus*, *Ligaria teretiflora*, *Mimosa pudica*, *Mollugo verticillata*, *Myrcia*, *Richardia grandiflora* e *Tapirira guianensis*.

O estudo encontrou alternância de plantas utilizadas e concentração temporária em algumas fontes. Isso mostra que o uso muda com a disponibilidade local de flores, mesmo sem diferença estatística na diversidade total entre estações ou relação com chuva e temperatura. É um bom ponto para explicar “pasto” com contexto, mas não é calendário para o Espírito Santo: foi uma área e um conjunto pequeno de colônias na Bahia. A presença de *Eucalyptus* na amostra tampouco deve virar recomendação genérica de plantio; a ficha deve priorizar conservação da vegetação nativa e indicar que recursos florais dependem do lugar.

Como visitante de flores que coleta pólen, a espécie participa das interações de polinização. As fontes desta pesquisa não demonstram eficiência em cultura agrícola específica nem permitem prometer aumento de produção; a ficha deve ficar no que os dados apoiam.

##### Meliponicultura responsável, conservação e lacunas

As fontes descrevem ninho e coleta de pólen, mas não sustentam um guia prático completo de criação para iniciantes, uma produção anual típica de mel, propriedades medicinais, calendário de colheita ou dimensões de caixa recomendadas para o Espírito Santo. Não apresentar a espécie como “fácil” sem fonte comparativa específica. Uma ficha futura pode explicar sua história natural e os registros de alimentação, priorizando observação sem perturbar o ninho.

A lei estadual consultada inclui a espécie na lista de ocorrência no Espírito Santo e condiciona criação e manejo à área natural de ocorrência e às autorizações cabíveis. Regras e procedimentos podem mudar; orientar a pessoa a consultar o IEMA antes de qualquer atividade e não publicar instrução de captura, transporte ou multiplicação baseada apenas neste dossiê.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira, Oliveira & Tosta — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2025)](https://revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Nomes populares, estados, municípios capixabas, tamanho, aparência e descrição do ninho. | Revisão de registros publicados; não estima abundância atual. |
| [Oliveira, Urban & Engel — The identity of *Frieseomelitta meadewaldoi* (2011)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3142687/) | Delimitação taxonômica, sinônimos, caracteres diagnósticos e localidades de espécimes, inclusive ES. | Artigo taxonômico; não é estudo de abundância, comportamento de colônia ou calendário floral. |
| [Batista, Lima & Santos — Sazonalidade no nicho trófico de *F. meadewaldoi* (2022)](https://doi.org/10.33447/paubrasilia.2022.e0094) | Estudo de pólen: 42 tipos polínicos, famílias e fontes importantes ao longo de um ano. | Quatro colônias e 31 amostras em um remanescente de Mata Atlântica na Bahia; não extrapolar como calendário capixaba. O artigo tem licença CC BY, com atribuição necessária em eventual reutilização. |
| [Lei estadual nº 11.077/2019, Diário Oficial do Espírito Santo](https://incaper.es.gov.br/Media/PDF/lei11077_a%20cria%C3%A7%C3%A3o%20de%20abelhas%20nativas%20%281%29.pdf) | Inclui a espécie entre as de ocorrência no ES e estabelece o contexto legal para criação e manejo. | Texto consultado em 08/12/2026; conferir com o IEMA a orientação vigente antes de atividade prática. |

#### Lestrimelitta ehrhardti — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e distribuição

*Lestrimelitta ehrhardti* Friese, 1931 é uma abelha nativa sem ferrão do gênero *Lestrimelitta*. A revisão do Incaper registra “abelha-limão” como nome popular, mas nomes como iratim/abelha-limão também podem ser usados para outras abelhas cleptobióticas. Para evitar confusão, a ficha deve sempre exibir o nome científico.

O Catálogo Moure e a revisão estadual registram a espécie no Espírito Santo, com localidades conhecidas em Colatina e Conceição da Barra. O Catálogo Moure também lista registros em Alagoas, Minas Gerais, Paraná, Rio de Janeiro, Santa Catarina e São Paulo. Essa distribuição compilada resume registros de coleção e literatura; não representa um mapa de abundância nem confirma a situação atual das populações em cada município.

##### Reconhecimento

Operárias medem cerca de 6,17 mm. A revisão taxonômica de Marchi e Melo destaca uma combinação diagnóstica: cerdas eretas longas distribuídas pela cabeça e pelo escapo, manchas amarelo-marfim nas áreas inferiores ao redor dos olhos e metassoma castanho-ferrugíneo. A identificação exige observar vários caracteres morfológicos; cor isolada ou fotografia de qualidade comum não bastam para distinguir espécies parecidas do gênero.

##### Comportamento cleptobiótico e ninho

As espécies de *Lestrimelitta* são cleptobióticas obrigatórias: obtêm recursos atacando ninhos de outras abelhas. A revisão de Marchi e Melo explica que não coletam néctar ou pólen diretamente nas flores. A síntese técnica da Embrapa descreve o roubo de mel, pólen, alimento larval e cerume; operárias podem transportar recursos no papo ou nas tíbias posteriores, pois não têm as estruturas de coleta de pólen típicas de outras abelhas.

Há um registro direto de *L. ehrhardti* invadindo uma colônia de *Melipona quadrifasciata quadrifasciata* em Castro, Paraná. A colônia hospedeira estava em uma cavidade de árvore; durante a invasão, as abelhas cleptobióticas modificaram a entrada com cerume. É um caso histórico bem documentado, não prova de que essa seja a única hospedeira ou a estratégia invariável da espécie.

A revisão do Incaper descreve favos de cria horizontais com invólucro grosso para *L. ehrhardti*. A literatura mais antiga relata que a espécie era conhecida de pouquíssimos exemplares e localidades; essa observação de 1963 é histórica. Revisões e catálogos posteriores ampliaram os registros, portanto não chamar a espécie de “raríssima” hoje sem uma avaliação atual de abundância ou ameaça.

##### Flores, polinização e meliponicultura

Não há “pasto” floral próprio a apresentar: a espécie não depende de coleta de néctar e pólen nas flores. Por isso, a ficha não deve listá-la como polinizadora direta nem atribuir a ela produtividade de mel. Ela participa das relações ecológicas entre colônias por meio da cleptobiose, comportamento que pode afetar as reservas e a cria das colônias atacadas.

Para o público meliponicultor, é importante explicar o comportamento sem transformar a abelha em vilã ou recomendar a destruição de ninhos. A ficha pode dizer que ataques são uma interação natural e que dúvidas sobre colônias manejadas devem ser encaminhadas a orientação técnica. Não foram localizados dados sólidos para recomendar criação como espécie de iniciação, medidas de caixa, produtividade ou manejo específico de *L. ehrhardti*.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira, Oliveira & Tosta — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2025)](https://revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Nome popular, registros de Colatina e Conceição da Barra, tamanho, diagnose e estrutura do ninho. | Revisão de registros publicados; não estima abundância atual. |
| [Marchi & Melo — Revisão taxonômica das espécies brasileiras de *Lestrimelitta* (2006)](https://www.scielo.br/j/rbent/a/k4wBsMNdjmpNQV6RG93XzHm/) | Diagnóstico morfológico e contexto cleptobiótico do gênero. | A biologia comportamental detalhada é desigual entre espécies; separar dados de gênero dos dados de *L. ehrhardti*. |
| [Catálogo de Abelhas Moure — *Lestrimelitta ehrhardti*](https://moure.cria.org.br/catalogue?id=118508) | Nome científico, localidade-tipo e localidades brasileiras registradas, incluindo ES. | Catálogo de registros bibliográficos e de coleções, não levantamento populacional. |
| [Sakagami & Laroca — Additional observations on the habits of the cleptobiotic stingless bees of the genus *Lestrimelitta* (1963)](https://eprints.lib.hokudai.ac.jp/repo/huscap/all/27377/15%282%29_P319-339.pdf) | Relato direto de invasão de um ninho de *M. quadrifasciata* por *L. ehrhardti*, em uma cavidade arbórea no Paraná. | Observação de uma colônia e de uma localidade; não generalizar para todos os hospedeiros ou regiões. |
| [Venturieri et al. — 500 perguntas e respostas sobre meliponicultura, Embrapa (2024)](https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1163928/2/500P500R-Meliponicultura.pdf) | Explicação acessível sobre cleptobiose obrigatória em *Lestrimelitta* e recursos pilhados. | A descrição do mecanismo é principalmente baseada em estudos de *L. limao*, não exclusivamente de *L. ehrhardti*. |
| [Engel et al. — Stingless bee classification and biology (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10401200/) | Contexto atualizado do gênero e de mecanismos de ataque em *Lestrimelitta*. | Síntese de gênero; os mecanismos podem variar entre espécies. |

#### Lestrimelitta rufipes — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e distribuição

*Lestrimelitta rufipes* (Friese, 1903) é uma abelha nativa sem ferrão cleptobiótica. Marchi e Melo estabilizaram a espécie como táxon válido na revisão de 2006; ela havia sido descrita originalmente como *Trigona (Lestrimelitta) limao* var. *rufipes*. Não confundir *L. rufipes* com *L. rufa* ou *L. limao*, espécies distintas do mesmo gênero.

Os nomes populares registrados incluem limão e iraxim (também grafado iraxin). “Abelha-limão” e “limão” são nomes usados para diferentes abelhas *Lestrimelitta*, então o nome científico deve aparecer com destaque. A espécie tem distribuição ampla no Brasil e registros na Argentina e no Peru. No Espírito Santo, há registros em Santa Teresa e Linhares: a revisão taxonômica lista 16 operárias coletadas em Santa Teresa em 1966 e uma operária de Linhares em 1996. O Incaper também compila ambos os municípios. São registros documentais, não uma estimativa de população atual.

##### Reconhecimento

Operárias têm cerca de 7,25 mm e corpo predominantemente castanho, polido e brilhante; pernas castanho-avermelhadas e cerdas mais evidentes em partes do tórax e pernas ajudam na diagnose. A revisão taxonômica usa caracteres microscópicos, incluindo a forma alongada do espiráculo propodeal e o padrão de cerdas, para separá-la de espécies próximas. Assim, a ficha não deve sugerir identificação segura apenas pelo nome “limão”, pela cor ou por uma foto comum.

##### Nidificação e cleptobiose

Um guia de campo das Reservas Amanã e Mamirauá registra um ninho de *L. rufipes* em árvore viva, num roçado junto a uma área de várzea associada à terra firme. A entrada não pôde ser observada em detalhe porque estava alta. O guia menciona tubos longos e ramificados como descrições para o gênero, não como uma medição feita naquele ninho específico.

Como outras *Lestrimelitta*, *L. rufipes* depende de saques a ninhos de outras abelhas para obter recursos. Um estudo na Amazônia central documentou ataque a uma colônia de *Scaptotrigona* sp.; em seguida, operárias de *Duckeola ghilianii* perseguiram as saqueadoras e ajudaram a proteger a colônia atacada. A observação ocorreu em um meliponário no Amazonas, depois que a colônia de *Scaptotrigona* já havia sido localizada sob ataque e transferida para lá.

Outro estudo no Sul Fluminense reuniu relatos locais de pilhagem de quatro colônias de Jataí e duas de Iraí por *L. rufipes*. Segundo os meliponicultores, uma colônia de Jataí foi perdida e as colônias de Iraí ficaram muito enfraquecidas. Os autores também coletaram oito operárias em armadilhas odoríferas durante um estudo de fragmento de Mata Atlântica. Como os relatos de ataques não foram um experimento controlado, devem ser apresentados como observações locais, não como frequência ou resultado inevitável para qualquer colônia.

##### Flores, polinização e meliponicultura

Não existe calendário de pasto floral para a espécie: o comportamento cleptobiótico substitui a coleta regular de néctar e pólen nas flores. A ficha não deve apresentá-la como polinizadora direta nem atribuir produção própria de mel. Os recursos obtidos por pilhagem podem ser guardados pela colônia, mas isso não constitui evidência de produção melífera comparável à de espécies que coletam nas flores.

Por depender de saques, a espécie não deve ser apresentada como abelha de iniciação ou recomendada para manter junto a meliponários. Isso não justifica tratar a abelha como praga a exterminar: a ficha deve explicar sua história natural e desencorajar a destruição de ninhos. Orientações sobre colônias manejadas e legislação devem ser conferidas com assistência técnica e o IEMA; o dossiê não traz instruções de captura, transporte ou controle.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira, Oliveira & Tosta — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2025)](https://revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Nomes populares, ocorrência em Santa Teresa e Linhares, descrição e tamanho aproximado. | Compila literatura; não estima abundância atual. |
| [Marchi & Melo — Revisão taxonômica das espécies brasileiras de *Lestrimelitta* (2006)](https://www.scielo.br/j/rbent/a/k4wBsMNdjmpNQV6RG93XzHm/) | Nome válido, história nomenclatural, identificação, morfologia e registros em coleções. | A morfologia descrita é técnica; não é guia de identificação por foto. |
| [Alves et al. — Nota sobre *Lestrimelitta rufipes* atraídas por iscas odoríferas (2011)](https://www.scielo.br/j/bn/a/JTqjykmyQcCsvmCpGdGx4gn/) | Registra oito operárias coletadas e relatos de ataques a Jataí e Iraí no Sul Fluminense. | Os ataques foram relatos de criadores; não quantificam frequência nem permitem generalização. |
| [Rech, Schwade & Schwade — Abelhas-sem-ferrão amazônicas defendem meliponários contra saques de outras abelhas (2013)](https://www.scielo.br/j/aa/a/3XpgJ3Wqy79bbNpqTYMb3LC/) | Observação direta de ataque de *L. rufipes* a *Scaptotrigona* sp. e resposta defensiva de *Duckeola ghilianii*. | Um caso em meliponário no Amazonas, com a colônia hospedeira relocada durante o acompanhamento. |
| [Oliveira et al. — Guia ilustrado das abelhas sem ferrão das Reservas Amanã e Mamirauá (2013)](https://repositorio.ufba.br/bitstream/ri/23672/1/Guia%20Ilustrado%20das%20Abelhas%20%E2%80%9CSem-Ferr%C3%A3o%E2%80%9D%20das%20Reservas%20Aman%C3%A3%20e%20Mamirau%C3%A1%2C%20Brasil.pdf) | Nome popular, morfologia, registro de ninho em árvore viva e limites de observação da entrada. | Dados de uma área amazônica; a descrição de tubos longos refere-se ao gênero. |

#### Leurotrigona muelleri — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência

*Leurotrigona muelleri* (Friese, 1900) é uma abelha nativa sem ferrão conhecida como lambe-olhos e também registrada como mirim. O nome “lambe-olhos” vem de um comportamento observado em que algumas abelhas procuram umidade e sais na pele e nas secreções próximas aos olhos. Isso não deve ser descrito como comportamento obrigatório de toda colônia ou indivíduo. O catálogo Moure também registra o nome histórico *Melipona lilliput* como nomen nudum, isto é, um nome publicado sem descrição taxonômica válida.

A revisão do Incaper e o Catálogo Moure listam a espécie no Espírito Santo, além de muitos outros estados brasileiros; Moure também compila registros do Paraguai e Peru. Essas listas são registros conhecidos na literatura e em coleções, não uma medida de abundância atual. As fontes consultadas aqui não permitem afirmar uma distribuição uniforme em todo o Brasil.

##### Reconhecimento

É uma das menores abelhas sem ferrão, com cerca de 2,5 mm em uma descrição educativa do Jardim Botânico da USP. A página descreve corpo preto e brilhante e asas relativamente longas. O tamanho diminuto é uma boa característica introdutória, mas não basta para confirmar uma identificação em campo: a ficha deve combinar foto de qualidade, localidade e referência taxonômica, sem sugerir que qualquer abelha minúscula e escura seja esta espécie.

##### Ninho e organização

A revisão capixaba reúne registros de ninhos em ocos de árvores e cavidades artificiais, como mourões, postes, alicerces de pedra, tijolos e tubulações. A entrada pode formar um tubo curto de cerume escuro, com aproximadamente 0,5 cm de diâmetro. O mesmo trabalho descreve células de cria agrupadas sem invólucro, enquanto a página do Jardim Botânico mostra cerume muito claro e potes de alimento feitos de cera amarelada e translúcida. As cores variam entre estruturas e descrições; não devem ser transformadas em regra diagnóstica rígida.

O capítulo técnico de Mateus, Menezes e Vollet-Neto é dedicado à arquitetura do ninho e à biologia da espécie, e descreve células de cria diminutas comparadas a pérolas. A ficha pública pode usar essa imagem didática, atribuindo-a aos autores, sem afirmar que todos os ninhos tenham forma idêntica.

##### Alimentação, flores e relevância ecológica

Uma pesquisa de campo realizada em dois agroecossistemas orgânicos da região central serrana do Espírito Santo estudou pólen coletado por *L. muelleri* e Jataí. A coleta ocorreu em outubro e novembro de 2017, com duas colônias de cada espécie em cada propriedade. Os tipos de pólen encontrados variaram entre os locais. Em uma das propriedades, Cannabaceae foi a família mais constante e frequente nas amostras atribuídas à lambe-olhos; isso é um resultado local e sazonal, não uma preferência universal nem uma lista de plantas recomendada para todo o estado.

O estudo confirma a coleta de pólen e a participação da espécie na interação com a flora local, mas identificou os grãos principalmente até família botânica e cobriu poucos meses e colônias. Portanto, não fornece calendário anual de pasto, ranking estadual de plantas, nem comprovação de eficiência na polinização de uma cultura específica.

##### Meliponicultura e cuidados de comunicação

O tamanho diminuto torna o reconhecimento e o manejo mais delicados do que o tom de “abelha fácil para iniciantes” sugeriria. As fontes reunidas não trazem dados robustos e comparáveis de produtividade ou recomendação para colheita de mel; a página não deve prometer produção comercial ou tratar a lambe-olhos como espécie de alto rendimento. O valor apresentado com segurança é sua biologia singular, sua coleta de pólen e seu uso em educação e observação, conforme a literatura técnica.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira, Oliveira & Tosta — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2025)](https://revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Ocorrência estadual, nomes, locais de nidificação, entrada e arquitetura básica do ninho. | Revisão de registros; não estima abundância ou distribuição uniforme. |
| [Catálogo de Abelhas Moure — *Leurotrigona muelleri*](https://moure.cria.org.br/catalogue?id=117694) | Nome aceito, nomes populares, distribuição compilada e nota nomenclatural sobre *Melipona lilliput*. | Catálogo taxonômico e de registros, não guia de campo nem levantamento populacional. |
| [Jardim Botânico da USP — Lambe-olhos](https://sites.usp.br/jardimdabotanicausprp/lambe-olhos-leurotrigona-muelleri/) | Tamanho aproximado, aparência, comportamento associado ao nome popular e imagens de estruturas do ninho. | Material educativo; o comportamento não deve ser generalizado a todos os indivíduos. |
| [Rodrigues — Uso de recursos florais por abelhas sem ferrão em agroecossistemas orgânicos no ES (2017)](https://repositorio.ifes.edu.br/bitstreams/b6c0f48d-89d9-4244-9fd9-86d403e0678c/download) | Evidência local sobre pólen coletado em duas propriedades de Santa Teresa e Santa Maria de Jetibá. | Amostragem em outubro e novembro, poucas colônias e identificação do pólen principalmente até família. |
| [Resumo do estudo nos Cadernos de Agroecologia](https://cadernos.aba-agroecologia.org.br/cadernos/article/download/3073/4512/) | Síntese dos resultados sobre recursos florais das duas espécies estudadas. | Resumo de congresso; interpretar junto ao recorte temporal e geográfico do trabalho. |
| [Mateus, Menezes & Vollet-Neto — *Leurotrigona muelleri*, a pequena pérola entre as abelhas sem ferrão (2013), registro bibliográfico Embrapa](https://www.bdpa.cnptia.embrapa.br/consulta/busca?b=ad&biblioteca=CPATU&busca=%28autoria%3A%22MENEZES%2C+C.%22%29&id=973759&paginaAtual=1&paginacao=t&qFacets=%28autoria%3A%22MENEZES%2C+C.%22%29&sort=) | Confirma capítulo técnico dedicado à biologia, arquitetura do ninho e educação. | Texto integral indicado como restrito no registro consultado; não atribuir ao capítulo detalhes além do resumo bibliográfico disponível. |

#### Melipona bicolor — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência

*Melipona bicolor* Lepeletier, 1836 é uma abelha nativa sem ferrão conhecida, entre outros nomes, como guaraipo, guarabú, pé-de-pau e urusu-pé-de-pão. Os nomes populares variam conforme a região; “guaraipo” é o escolhido para o catálogo. A revisão do Incaper identifica a forma presente no Espírito Santo como *M. bicolor bicolor* e registra ocorrências em Domingos Martins e Santa Teresa. O Catálogo Moure também lista os dois municípios, além de localidades em outros estados e no Paraguai.

O catálogo taxonômico trata a espécie como composta por duas subespécies, *M. bicolor bicolor* e *M. bicolor schencki*, e observa que diferenças de coloração podem estar relacionadas a fatores como clima e altitude. Por isso, não se deve apresentar toda a variação de cor como diferença simples entre espécies nem usar uma foto de forma sulina para representar sem ressalva a população capixaba.

##### Reconhecimento

É uma abelha de porte médio a grande e corpo robusto, com pilosidade abundante. A revisão capixaba descreve cerca de 8,1 mm, corpo castanho-escuro, tórax castanho-ferrugíneo e uma linha amarela mediana no clípeo; outra referência citada na mesma revisão dá cerca de 11 mm. A variação nas medidas entre fontes recomenda usar “cerca de 8–11 mm” como faixa aproximada, nunca como único critério de identificação. A coloração também varia: há formas mais claras e formas melânicas escuras.

##### Ambiente e ninho

No Espírito Santo, a literatura associa a espécie a ambientes úmidos e de altitude, incluindo trechos de Mata Atlântica, áreas florestadas e margens úmidas de rios e córregos. Ninhos são encontrados geralmente em cavidades na base de árvores, embora também existam registros em ocos mais altos. O nome “pé-de-pau” é coerente com o hábito mais comum de nidificação, mas não significa que todo ninho esteja ao nível do solo.

Uma página técnica do Laboratório de Abelhas da USP apresenta imagens da entrada e do interior do ninho e descreve potes de alimento que podem ultrapassar 4 cm de diâmetro, com tamanho que varia conforme o estado da colônia. Guias descrevem entradas de barro e resina; como a aparência e o substrato podem variar, a ficha deve mostrar isso como padrão observado, sem exigir uma forma única para identificar a espécie.

##### Comportamento social singular

Uma característica marcante de *M. bicolor* é a poliginia facultativa: em algumas colônias, mais de uma rainha fecundada e poedeira pode conviver por períodos prolongados. Estudos acompanharam colônias monogínicas e poligínicas e mostram que a coexistência de rainhas não é apenas uma fase breve. Isso não significa que todas as colônias tenham várias rainhas, nem que mais rainhas tornem automaticamente a colônia mais produtiva; o artigo experimental não encontrou produtividade superior nas colônias poligínicas.

##### Recursos florais e sazonalidade

Não localizamos um calendário de pasto floral específico para *M. bicolor bicolor* no Espírito Santo. Um estudo sazonal feito no Sul do Brasil acompanhou cinco colônias de *M. bicolor schencki* em cada estação e registrou coleta de néctar/água, pólen e materiais de construção. O voo foi mais intenso na primavera e no verão e variou com as condições meteorológicas e com fatores não medidos, como necessidades da colônia e disponibilidade de flores. É evidência útil sobre a subespécie sulina, mas não deve ser convertida diretamente em calendário ou recomendação de plantio para a guaraipo capixaba.

##### Meliponicultura e conservação

Há estudos e manuais de meliponicultura voltados à espécie, mas a existência de material de manejo não torna apropriado recomendar captura ou transferência de ninhos silvestres. Para o guia, a abordagem deve privilegiar colônias de origem regular, conservação de árvores ocas e áreas úmidas e orientação técnica local. Não encontramos, nas fontes específicas consultadas, uma estimativa confiável de produtividade anual aplicável à população capixaba; evitar promessas de litros por colônia e generalizações sobre facilidade de criação.

##### Fontes do dossiê

Consultadas em 08/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://www.revista.incaper.es.gov.br/index.php/ojs/article/view/43) | Registros capixabas, nomes populares, subespécie no ES, tamanho, coloração, habitat e locais de nidificação. | Revisão bibliográfica; não estima abundância atual nem oferece calendário de recursos florais. |
| [Catálogo de Abelhas Moure — *Melipona bicolor*](https://moure.cria.org.br/catalogue/catalogue?id=117839) | Nomenclatura, tratamento das subespécies e distribuição com registros de Domingos Martins e Santa Teresa. | Compilação taxonômica e de localidades publicadas, não levantamento populacional. |
| [Laboratório de Abelhas da USP — *Melipona bicolor bicolor*](https://www.beesp.ib.usp.br/melipona_bicolor_bicolor.htm) | Fotos da entrada e interior do ninho; variação de cor e tamanho dos potes. | Página de referência técnica; características do ninho variam entre colônias. |
| [Velthuis, De Vries & Imperatriz-Fonseca — The polygyny of *Melipona bicolor* (2006)](https://www.apidologie.org/articles/apido/pdf/2006/02/m6033sp.pdf) | Evidência experimental sobre poliginia facultativa e convivência prolongada de rainhas. | Poliginia é facultativa; não implica produtividade superior. |
| [Ferreira Junior, Blochtein & Moraes — Padrão sazonal de voo e coleta de recursos de *M. bicolor schencki* (2010)](https://www.scielo.br/j/rbent/a/m4YLSfMg9X9ZPWw4yTyp8Bx/?lang=en) | Dados de coleta sazonal e influência meteorológica em cinco colônias por estação. | Estudo da subespécie *schencki* no Sul do Brasil; não representa diretamente *M. bicolor bicolor* no ES. |

#### Melipona fuliginosa — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência

*Melipona fuliginosa* Lepeletier, 1836, do subgênero *Michmelia*, é conhecida como uruçu-boi e por vários outros nomes regionais, entre eles uruçu-preto, mel-de-anta, tapieira e mandury-preto. O nome popular varia bastante entre regiões; por isso, o catálogo usa uruçu-boi junto ao nome científico. A revisão taxonômica separa *M. fuliginosa* de espécies antes confundidas com ela, como *M. titania* e *M. fallax*; registros antigos sob esses nomes podem não corresponder à espécie atual.

A espécie tem distribuição ampla na América do Sul, desde as Guianas até o Sudeste do Brasil. No Espírito Santo, há exemplares de Linhares, Parque de Sooretama, coletados em maio de 1953; o Catálogo Moure também compila registros em Domingos Martins e Sooretama. São localidades de registros históricos e de coleções, e não evidência de população atual. A revisão taxonômica afirma que a espécie é relativamente rara e associa sua distribuição atlântica a áreas de mata, com possível desaparecimento local em regiões muito devastadas. Não foi localizada uma estimativa recente de abundância para o estado.

##### Reconhecimento

É uma das maiores abelhas sem ferrão: a revisão taxonômica indica cerca de 12–14 mm, enquanto um guia fotográfico de identificação usa aproximadamente 15 mm. É robusta e predominantemente negra. A revisão especializada aponta como caráter diagnóstico a pilosidade densa e plumosa nos segmentos dorsais II–V do abdômen (tergos), em operárias e machos. A ficha introdutória pode falar do porte e da aparência escura, mas deve advertir que a confirmação exige observar caracteres especializados e comparar espécies próximas.

##### Ninho e defesa

Os dois ninhos estudados diretamente na natureza pela revisão taxonômica estavam em ocos de árvores vivas, um em floresta de várzea e outro em floresta de terra firme. A entrada de um deles ficava a 80 cm do solo; o outro estava a 4 m acima do nível da água durante a cheia. Um guia de identificação descreve a entrada como tubo de barro e resina, frequentemente ornamentado por resinas coloridas e com sementes aderidas. Como a evidência direta de ninhos é pequena, a ficha não deve transformar uma altura ou ornamentação particular em regra para todo ninho.

O estudo descreve defesa em grupo: as abelhas reagem em grande número, voam rapidamente e mordem de forma insistente; a observação relata que não perseguiram além de 5–10 m e que normalmente havia quatro a seis guardas no tubo de entrada. Esses dados vêm de poucas observações e não devem virar uma promessa de comportamento idêntico em qualquer colônia.

##### Alimentação, pilhagem e interações

Há relatos científicos de *M. fuliginosa* pilhando ninhos de outras abelhas sociais. Um relato citado pela revisão descreve invasão de ninhos de *M. flavolineata* no Pará; outras fontes registram ataques a *M. titania*. Esses episódios são importantes para compreender sua ecologia, mas não demonstram que a espécie dependa exclusivamente de pilhagem. A revisão não a classifica como cleptobiótica obrigatória, como as abelhas do gênero *Lestrimelitta*; a ficha deve evitar essa equivalência.

Não localizamos calendário de pasto floral nem estudo de recursos florais voltado à população capixaba. Há pesquisas sobre pólen coletado por *Melipona* na Amazônia que incluem a uruçu-boi, mas elas não permitem recomendar plantas ou inferir a dieta das colônias do Espírito Santo. A espécie deve ser contextualizada como parte das relações ecológicas de florestas maduras e sombreadas, sem atribuir polinização específica de culturas sem evidência.

##### Meliponicultura e conservação

A literatura especializada registra tentativas históricas malsucedidas de manter a espécie em caixas de madeira, além de observações antigas de comportamento defensivo forte e pouca produção de mel. Uma dessas referências, de 1845, atribuía parte dos comentários a uma abelha provavelmente identificada como *M. fuliginosa*; por isso, não se deve tratar a avaliação sobre produção como medida contemporânea. O conjunto disponível recomenda cautela: não apresentar a uruçu-boi como espécie fácil para iniciantes, produtora comercial de mel ou adequada para captura e transferência de ninhos silvestres. Em ações de educação, destacar a raridade dos registros capixabas e a conservação de árvores ocas e áreas florestais.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Camargo & Pedro — Revisão das espécies de *Melipona* do grupo *fuliginosa* (2008)](https://www.scielo.br/j/rbent/a/grGMPPtjVS9sLGKVwwZHsnR/?lang=pt) | Taxonomia, distinção de espécies próximas, tamanho, habitat, dois ninhos observados, defesa, relatos de pilhagem e histórico de criação. | Os dados diretos de nidificação são de apenas dois ninhos amazônicos; algumas notas são relatos publicados ou comunicações pessoais citadas. |
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Registra exemplares examinados de Sooretama, coletados em 1953, e compila nomes e locais capixabas. | O registro é histórico e não comprova presença atual. |
| [Catálogo de Abelhas Moure — *Melipona fuliginosa*](https://moure.cria.org.br/catalogue?id=118576) | Nome aceito, nomes populares, sinonímia e localidades compiladas, incluindo Domingos Martins e Sooretama. | Catálogo de referências e coleções, sem estimativa populacional atual. |
| [Guia Fotográfico de Identificação de Abelhas sem Ferrão para Resgate em Áreas de Supressão Florestal (2019)](https://www.itv.org/wp-content/uploads/2020/01/2019_Guia-Identificacao-de-Abelhas_Oficial.pdf) | Aparência, tamanho aproximado e descrição da entrada com barro, resina e sementes. | Guia regional de identificação; não substitui revisão taxonômica para confirmação da espécie. |
| [ICMBio — Livro Vermelho da Fauna Brasileira Ameaçada de Extinção, volume 1 (2018)](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Consulta à avaliação nacional citada para a espécie. | Registra *M. fuliginosa* como LC (Pouco Preocupante) na avaliação de 2014; isso não elimina lacunas locais nem demonstra situação atual no Espírito Santo. |

#### Melipona marginata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência

*Melipona marginata* Lepeletier, 1836 é conhecida como manduri, manduri-menor, minduri, gurupu-do-miúdo e taipeira, entre outros nomes regionais. A revisão do Incaper registra no Espírito Santo a subespécie *M. marginata carioca*. O Catálogo Moure considera *M. marginata* politípica, com *M. marginata marginata* e *M. marginata carioca*, e observa que a coloração dos pelos também pode variar conforme fatores como clima e altitude. Portanto, cor isolada não é suficiente para identificar subespécie.

Para o Espírito Santo, a revisão estadual compila localidades como Domingos Martins, Linhares, Santa Teresa e Sooretama. O Catálogo Moure lista Domingos Martins, Linhares e Santa Teresa. São registros bibliográficos e de coleções, não uma estimativa de abundância atual. A espécie é associada predominantemente a áreas de Mata Atlântica; registros de outras regiões e de outras linhagens não devem ser tratados como se descrevessem a população capixaba.

##### Reconhecimento

É uma das menores abelhas do gênero *Melipona*, descrita em material educativo como tendo aproximadamente 7 mm. A página do Laboratório de Abelhas da USP apresenta operárias castanho-escuras, tórax com pelos castanho-ferrugíneos e uma linha amarela no clípeo. A revisão taxonômica é mais detalhada e exige observar vários caracteres; por isso, o catálogo pode apresentar o tamanho pequeno e o padrão de cor como pistas, mas não como identificação definitiva por fotografia.

##### Ninho e arquitetura

Os ninhos são normalmente instalados em cavidades, sobretudo ocos de árvores. Há também observações em estruturas de taipa e cavidades artificiais, mas não devem ser apresentadas como preferência principal. A entrada característica fica no centro de linhas convergentes de barro e resina, formando um pequeno orifício pelo qual pode passar uma abelha por vez; uma referência citada pelo Incaper dá cerca de 4,5 mm de diâmetro.

Os favos de cria podem ser horizontais ou helicoidais e ficam envolvidos por invólucro. Os potes de alimento são descritos como alongados, mas suas dimensões e organização podem variar entre colônias. Fotos educativas de ninhos ajudam a mostrar essas estruturas sem sugerir que a entrada ou o arranjo interno sejam idênticos em toda colônia.

##### Alimentação e ritmo de atividade

Manduris coletam pólen e néctar, mas não localizamos um calendário floral publicado para *M. marginata carioca* no Espírito Santo. Um estudo de atividade externa acompanhou duas colônias de uma forma do Sul então identificada como *M. marginata obscurior*: o horário e a intensidade de voo variaram conforme a estação e fatores como temperatura e radiação solar, e a coleta de pólen foi mais tardia no período frio. Como o estudo é de outra região e linhagem, os números não devem virar regra para a manduri capixaba.

##### Comportamento e cuidado na aproximação

Fontes de identificação e manejo descrevem a espécie como defensiva quando o ninho é perturbado. Por ser uma abelha sem ferrão funcional, não injeta veneno por ferroada, mas pode morder e defender a entrada. A ficha deve evitar chamar a manduri simplesmente de “mansa” ou sugerir que seja seguro abrir um ninho sem conhecimento adequado.

##### Meliponicultura e conservação

O tamanho reduzido da colônia não autoriza estimar produção de mel nem prometer rendimento: os números de produção encontrados em páginas populares não estavam acompanhados de evidência comparável específica para a população capixaba. Estudos antigos alertam que destruição de habitat e extração predatória de mel pressionaram algumas populações chamadas de manduri no Sul e em Minas Gerais. Esse dado histórico reforça a importância de preservar cavidades de árvores e evitar retirada de ninhos silvestres, mas não constitui por si só uma avaliação atual do estado de conservação da subespécie capixaba.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Nomes populares, subespécies, localidades capixabas e medida histórica da entrada do ninho. | Revisão bibliográfica; não estima abundância nem fornece calendário floral atual. |
| [Catálogo de Abelhas Moure — *Melipona marginata*](https://moure.cria.org.br/catalogue/catalogue/catalogue?id=117833) | Tratamento taxonômico de *M. m. carioca*, variação de coloração e registros de localidades no ES. | Compilação taxonômica e de localidades publicadas, não levantamento populacional. |
| [Laboratório de Abelhas da USP — Manduri (*Melipona marginata*)](https://www.beesp.ib.usp.br/melipona_marginata_marginata.htm) | Imagens de espécimes e estruturas do ninho, nomes populares, padrão de entrada, favos e potes. | Página didática que reúne referências clássicas; não substitui identificação taxonômica especializada. |
| [Borges & Blochtein — Atividades externas de *Melipona marginata obscurior* em diferentes épocas do ano (2005)](https://www.scielo.br/j/rbzool/a/tFWd9L9H8dqRVNXMPGsQRKC/?lang=pt) | Exemplo de como temperatura, radiação e estação influenciam atividade de voo e coleta de pólen. | Duas colônias no Rio Grande do Sul sob nome taxonômico antigo; não extrapolar diretamente para *M. marginata carioca* no ES. |
| [Werneck & Faria-Mucci — Variação sazonal das condições internas de colônias de *M. marginata obscurior* (2006)](https://www.scielo.br/j/rbzool/a/xf8kzZj6PjG4KVsYdSSTCXy/) | Contexto sobre ninhos, cavidades, ciclo sazonal e impactos de exploração e perda de habitat. | Pesquisa realizada no Rio Grande do Sul com linhagem identificada historicamente como *obscurior*; não representa diretamente a subespécie capixaba. |

#### Melipona mondury — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência

*Melipona mondury* Smith, 1863 é conhecida como uruçu-amarela e também como bugia, mondury, monduri, tuiuva, tujuva, tujuba e mondiri. O nome popular “uruçu-amarela” também é aplicado a outras espécies, por isso a ficha deve sempre mostrar o nome científico com destaque.

Por muito tempo, populações da Mata Atlântica foram confundidas com *Melipona rufiventris*. Estudos morfológicos e genéticos sustentaram o reconhecimento de *M. mondury* como espécie distinta: na síntese atual, *M. mondury* corresponde às populações associadas à Mata Atlântica e *M. rufiventris* às populações de Cerrado. Uma foto ou a cor amarelada, sozinhas, não bastam para separar espécies próximas.

A revisão do Incaper registra *M. mondury* em 16 municípios capixabas: Anchieta, Barra de São Francisco (Córrego do Ita), Cariacica, Colatina, Conceição da Barra, Domingos Martins, Guarapari, Itarana, Linhares, Santa Leopoldina, Santa Teresa (São João de Petrópolis), São Domingos do Norte, São Mateus, São Roque do Canaã, Sooretama e Viana. A revisão cita também exemplares de Santa Teresa examinados em trabalhos taxonômicos. O Catálogo Moure reúne registros de vários estados brasileiros; listas de localidades documentam ocorrências publicadas, não abundância atual.

##### Reconhecimento

É uma abelha de porte médio a grande, de corpo robusto e pilosidade amarelada ou castanho-amarelada. Há diferenças sutis em relação a *M. rufiventris*, incluindo tamanho e características dos pelos das pernas e do abdômen; são caracteres técnicos que exigem comparação cuidadosa. Para a página de divulgação, priorizar uma fotografia identificada e o nome científico, sem oferecer identificação definitiva baseada apenas na cor ou no nome “uruçu-amarela”.

##### Habitat e ninho

A espécie é associada à Mata Atlântica úmida e a fragmentos florestais com árvores grandes e cavidades naturais. Um estudo de campo na Bahia encontrou seis ninhos em ocos de árvores vivas, em diferentes espécies vegetais, dentro de fragmentos relativamente preservados. Esses registros ilustram o uso de cavidades, mas não formam uma lista de árvores hospedeiras para o Espírito Santo.

A entrada é feita de barro/argila, cera, resina e própolis (geoprópolis), formando um orifício central rodeado por raios convergentes. O material pode apresentar coloração avermelhada, que varia com a resina utilizada, e uma abelha guarda foi observada junto à entrada. O orifício permite a passagem de uma abelha por vez. Os discos de cria podem estar em arranjo horizontal ou helicoidal, envolvidos por invólucro de cerume; o estudo associa essa estrutura à regulação da temperatura da cria.

No estudo baiano, as cavidades naturais tinham volume médio de 18,4 L e diâmetro médio de 15,8 cm; as colônias continham de seis a 15 discos de cria. Esses valores descrevem uma amostra de ninhos naturais, não especificações obrigatórias para caixas. O artigo observou que colônias em caixas tinham, em média, menos indivíduos do que ninhos naturais, e recomendou considerar o tamanho dos ninhos e a oferta de alimento local ao definir caixas para manejo.

##### Alimentação, flores e polinização

Uma pesquisa palinológica em fragmento de Mata Atlântica na Bahia examinou mel, pólen armazenado e cargas de pólen de operárias. O inventário botânico da área identificou 46 espécies vegetais de 43 gêneros e 24 famílias. Entre os tipos de pólen encontrados nas amostras, apareceram com frequência Myrtaceae e Melastomataceae; o conjunto também registrou Fabaceae, Sapindaceae e Solanaceae. O estudo mostra que a espécie utiliza diversidade de plantas naquele local, mas seus resultados não são um calendário de pasto nem uma lista automática de plantio para o Espírito Santo.

O estudo de nidificação mediu potes que continham, em média, cerca de 15,85 mL de mel e 12,56 g de pólen por pote. Esses são valores de armazenamento de potes de uma amostra baiana; não representam a produção anual por colônia nem a quantidade segura de colher. A documentação consultada não fornece calendário floral próprio da população capixaba.

##### Meliponicultura e conservação

A espécie tem potencial para manejo e polinização, mas suas necessidades de cavidades arbóreas, áreas de Mata Atlântica e recursos florais precisam orientar qualquer prática. O estudo de 19 colônias (13 em caixas e seis em cavidades naturais mantidas em cultura) recomendou menos manipulação e caixas dimensionadas com base na arquitetura dos ninhos e nos recursos disponíveis. O material não justifica transferir ninhos silvestres por iniciativa própria nem prometer rendimento anual de mel.

Na avaliação do ICMBio datada de 2021 e publicada em 2023, *M. mondury* foi classificada como Menos Preocupante (LC) no nível nacional. A mesma ficha registra ameaças e ressalta que limites de distribuição do grupo *rufiventris* ainda precisam ser revistos. A categoria nacional não significa que toda população local seja abundante ou que fragmentos florestais não precisem de proteção.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Nome científico, nomes populares e 16 municípios capixabas com registros compilados; ninho e distinção histórica de *M. rufiventris*. | Revisão de registros publicados; não estima abundância atual. |
| [Catálogo de Abelhas Moure — *Melipona mondury*](https://moure.cria.org.br/catalogue/distr-leaflet?id=117827&lang=pt) | Nome aceito, posição taxonômica e localidades compiladas. | Catálogo de registros bibliográficos e coleções, não levantamento populacional. |
| [Viana et al. — Bionomia de *Melipona mondury* em relação ao comportamento de nidificação (2015)](https://www.scielo.br/j/bn/a/RcyBTHCKpmJXW6q6yFvzj7x/?format=html&lang=en) | Amostra de 19 colônias na Bahia, cavidades, entrada, arquitetura, potes, tamanho populacional e implicações para manejo. | Estudo numa região da Bahia; medições amostrais não são padrões fixos nem previsão de produção anual. |
| [Lopes et al. — Flora visitada por *Melipona mondury* em fragmento de Mata Atlântica na Bahia (2022)](https://doi.org/10.1080/00173134.2022.2071984) | Evidência palinológica de diversidade de recursos florais visitados. | Estudo regional na Bahia; não define calendário de pasto para o ES. |
| [Circular Técnica — Registros históricos e atuais de *Melipona mondury* e do grupo *rufiventris* (2024)](https://www.agricultura.rs.gov.br/upload/arquivos/202404/11103046-circular-20-registro-historico-meliponia-final.pdf) | Contexto histórico da separação de *M. mondury* e *M. rufiventris* e diferenças morfológicas. | Síntese taxonômica; detalhes de pelos e medidas são técnicos e não devem ser reduzidos a um teste visual simples. |
| [ICMBio/SALVE — Ficha de avaliação de *Melipona mondury*](https://salve.icmbio.gov.br/salve-api/api/fichaEspecie?cache=true&download=true&language=pt-br&sqFichaVersao=24641) | Categoria nacional LC, avaliação de 2021 publicada em 2023 e observação sobre a revisão pendente dos limites de distribuição do grupo. | Avaliação de escala nacional; a categoria não avalia cada população municipal. |

#### Melipona quadrifasciata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência no Espírito Santo

*Melipona quadrifasciata* Lepeletier, 1836 é uma abelha nativa sem ferrão social conhecida principalmente como mandaçaia. O nome científico abrange duas formas tradicionalmente reconhecidas: *M. q. quadrifasciata* e *M. q. anthidioides*. A revisão do Incaper registra no Espírito Santo a subespécie *anthidioides*, com localidades documentadas em Domingos Martins e Santa Teresa. São registros publicados, não um levantamento atual de abundância ou de distribuição contínua no estado.

##### Reconhecimento

É uma abelha de porte médio a grande, de corpo escuro com quatro faixas amarelas no abdômen. A continuidade dessas faixas é uma pista clássica: em *M. q. quadrifasciata* elas atravessam o meio do abdômen; em *M. q. anthidioides*, ficam interrompidas. A revisão estadual informa média de aproximadamente 8,2 mm, enquanto o plano da Embrapa descreve operárias em torno de 10–11 mm. Como medidas variam conforme fonte, população e critério de medição, não usar tamanho isolado para identificar uma abelha. A ficha deve destacar nome científico e imagem com procedência confiável.

##### Habitat, ninho e organização da colônia

A espécie instala ninhos sobretudo em cavidades, incluindo ocos de árvores. A revisão do Incaper também compila registros excepcionais em formigueiros de saúvas, ninhos de joão-de-barro e caixas de *Apis*; não tratar essas ocorrências como locais típicos ou recomendados. A entrada de barro costuma formar um tubo curto, com orifício de cerca de 8 mm que permite a passagem de uma abelha por vez. A área de cria pode ter discos horizontais ou em arranjo helicoidal, protegidos por um invólucro de cerume.

É uma espécie eusocial: a colônia possui rainha, operárias e machos. A Circular Técnica da Embrapa cita estimativas de 300 a 1.500 indivíduos. Essa amplitude é uma referência geral, não uma contagem garantida ou meta para qualquer colônia; idade, época, condições ambientais e método de observação alteram o que se encontra.

##### Alimentação, pasto e polinização

Como outras abelhas, coleta néctar e pólen em diferentes plantas. Um estudo de colônias em fragmento florestal no estado de São Paulo encontrou pólen de várias famílias, com registros de Eucalyptus, Melastomataceae, Myrcia e Solanaceae entre as amostras. Isso ilustra uma dieta variada e dependente da oferta local, mas não é calendário de floração para o Espírito Santo nem uma lista de plantio pronta. Para orientar o público capixaba, priorizar diversidade de plantas nativas, floração distribuída ao longo do ano e conservação de áreas verdes; não prometer que uma espécie vegetal isolada sustente uma colônia.

A mandaçaia também é estudada como polinizadora de tomateiro. A Embrapa publicou um plano técnico para aclimatação e manejo em casas de vegetação, com orientações sobre estrutura, luminosidade e temperatura. O documento apresenta resultados experimentais com cultivares e condições controladas; essa aplicação não deve ser transformada em promessa de aumento de produção em toda lavoura ou ambiente.

##### Meliponicultura e cuidados

O plano da Embrapa mostra um uso aplicado da espécie em polinização agrícola e oferece orientações específicas para casas de vegetação. Isso não significa que qualquer varanda ou caixa improvisada seja adequada. O manejo precisa respeitar as condições ambientais, a origem regional das abelhas e as regras vigentes; a aquisição deve ser feita de criador regularizado, sem retirada de ninhos da natureza. As fontes reunidas não sustentam uma estimativa única de produção anual de mel para colônias capixabas nem um calendário de pasto local.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Subespécie indicada para o ES, localidades compiladas, aparência, tamanho, locais de nidificação, entrada e arquitetura dos favos. | Revisão bibliográfica; os registros municipais não estimam abundância atual. |
| [Embrapa — Plano de manejo da mandaçaia para polinização de tomateiros em casas de vegetação (2024)](https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1163496/1/AINFOCIT-98-Plano-de-manejo-da-abelha-sem-ferrao-Melipona-quadrifasciatafinal-10-04.pdf) | Biologia social, tamanho aproximado de operárias e população, distribuição compilada, aplicação em tomate e condições de manejo em estufa. | Plano voltado a casas de vegetação e experimento agrícola; não define manejo doméstico universal. |
| [Abreu — Atividade externa e recursos florais de *Melipona quadrifasciata anthidioides* (dissertação, USP)](https://teses.usp.br/teses/disponiveis/59/59131/tde-20072011-175455/pt-br.html) | Observações de voo e variedade de pólen/recursos florais usados por colônias monitoradas. | Pesquisa em Mogi das Cruzes, SP, com cinco colônias; não é calendário floral capixaba. |
| [Antonini et al. — Pollen and nectar harvesting by *M. q. anthidioides* in an urban forest fragment (2006)](https://www.tandfonline.com/doi/abs/10.1080/01650520600683088) | Contexto de coleta de pólen e néctar em fragmento florestal urbano. | Estudo localizado; não representa todas as populações nem a oferta de flores no ES. |

#### Melipona quinquefasciata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência no Espírito Santo

*Melipona quinquefasciata* Lepeletier, 1836, do subgênero *Melikerria*, é uma abelha nativa sem ferrão conhecida como mandaçaia-do-chão, uruçu-do-chão e uruçu-do-chão. Outros nomes populares variam regionalmente. A espécie está registrada no Sul do Espírito Santo; a revisão estadual cita essa ocorrência histórica, mas não identifica municípios capixabas. Portanto, a ficha deve informar a ocorrência estadual sem inventar localidades precisas nem sugerir que esteja presente em todo o território.

##### Reconhecimento e ambiente

Descrições de operárias indicam cerca de 9–10,5 mm, corpo predominantemente castanho-escuro, pilosidade densa e cinco faixas amareladas no abdômen. Essas características ajudam a apresentar a espécie, mas não bastam para identificação definitiva em uma fotografia, especialmente sem escala ou confirmação de especialista.

A espécie é associada a áreas abertas de altitude, como Cerrado, campos rupestres e campos de altitude. Na Chapada Diamantina, Bahia, os registros estudados ocorrem em áreas elevadas; a distribuição ecológica não deve ser simplificada para “vive em qualquer solo” nem generalizada para todo o Espírito Santo.

##### Ninho subterrâneo

Seu traço mais marcante é nidificar no solo, em cavidades subterrâneas naturais ou estruturas abandonadas, como formigueiros e cupinzeiros. Na superfície, costuma haver uma torre de entrada feita de terra e outros materiais. A profundidade varia bastante com o local: a revisão do Incaper compila valores de 40 cm a 4,80 m; em estudo no Cariri, a média registrada foi de 1,29 m, com alta variação entre ninhos. Esses números descrevem amostras de localidades diferentes, não uma profundidade padrão.

Um estudo no Parque Estadual Veredas do Peruaçu localizou 18 ninhos; cinco foram escavados e transferidos a caixas racionais. Os ninhos observados tinham envoltório externo de batume (barro ou argila misturados a resina), discos de cria horizontais protegidos por invólucro de cera e potes de alimento ao redor da área de cria. A transferência bem-sucedida naquela experiência não é recomendação para escavar ninhos silvestres: esse trabalho exige conhecimento, autorização e justificativa de conservação.

##### Alimentação, flores e polinização

Há registros de visitas florais a plantas como girassol (*Helianthus annuus*), assa-peixe (*Vernonia brasiliana*), pau-terra (*Qualea parviflora*) e espécies de *Manihot*, além de outras plantas relatadas em estudos regionais. As fontes consultadas não formam um calendário anual confiável nem uma lista de pasto específica para o Espírito Santo. Na ficha, explicar que as fontes de néctar e pólen dependem da vegetação e da estação, valorizando a conservação de campos nativos e áreas de Cerrado e Mata Atlântica onde a espécie ocorre.

Pesquisas de manejo no Ceará e em Pernambuco observaram que a atividade de voo e a coleta de pólen, néctar e água mudam com temperatura, luz, umidade e estação. Os horários e faixas ambientais medidos nesses meliponários são resultados locais, não parâmetros universais para ajustar caixas no ES.

##### Meliponicultura e conservação

Como o ninho fica escondido sob o solo, a espécie pode ser particularmente vulnerável à escavação e à retirada de mel: destruir a estrutura subterrânea pode comprometer toda a colônia. Estudos relatam exploração extrativista em partes do Nordeste e destacam riscos ligados à conversão de áreas naturais; isso documenta ameaças regionais, mas não substitui uma avaliação atual do estado de conservação da população capixaba.

Existem estudos experimentais sobre manutenção em caixas e potes cerâmicos, mas as fontes reunidas não sustentam recomendação universal de modelo, produtividade de mel ou facilidade para iniciantes. Qualquer criação deve usar colônias de origem regularizada e respeitar as regras vigentes. A ficha pública deve priorizar a observação do habitat e a proteção do solo, evitando instruções de escavação ou captura de ninhos.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Ocorrência no Sul do ES, nomes populares, nidificação subterrânea e profundidades compiladas. | Revisão bibliográfica; não identifica municípios para a espécie nem mede abundância atual. |
| [São Thiago et al. — Ecologia da nidificação no Parque Estadual Veredas do Peruaçu (MG)](https://periodicos.meioambiente.mg.gov.br/MB/pt_BR/article/download/59/31/124) | Número de ninhos localizados, torre de entrada, batume, arquitetura interna e observações de transferência experimental. | Estudo localizado em Minas Gerais; a transferência experimental não é recomendação para retirada de ninhos silvestres. |
| [Cruz — Aspectos bioecológicos de interesse zootécnico da uruçu-do-chão (UFC, 2016)](https://repositorio.ufc.br/handle/riufc/22511) | Ninhos, profundidade, atividade de voo, influência de clima e tipos de recipiente e inimigos naturais observados. | Pesquisa no Planalto do Araripe, Ceará e Pernambuco; resultados não são calendário ou parâmetro para o ES. |
| [Castro et al. — Distribuição geográfica e notas sobre ninhos na Bahia (2023)](https://www.entomobrasilis.org/index.php/ebras/article/download/e1040/1542/10593) | Aparência, porte, habitat de altitude e arquitetura da entrada subterrânea. | Estudo baiano; não representa diretamente a população capixaba. |
| [Catálogo de Abelhas Moure — *Melipona quinquefasciata*](https://moure.cria.org.br/catalogue/catalogue?id=117842) | Nomes, referências taxonômicas, registros de nidificação subterrânea e literatura sobre plantas visitadas. | Catálogo bibliográfico; as referências agregam épocas e localidades distintas. |

#### Nannotrigona testaceicornis — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência no Espírito Santo

*Nannotrigona testaceicornis* (Lepeletier, 1836) é uma abelha social nativa sem ferrão conhecida como iraí. Também aparece em fontes populares como mosquitinho, jataí-mosquito, camuengo e mombuquinha; esses nomes podem ser compartilhados regionalmente com outras abelhas pequenas. Manter o nome científico junto ao nome popular evita confusão. A revisão do Incaper registra a espécie em Santa Teresa, no Espírito Santo; trata-se de ocorrência publicada, não de estimativa de população ou confirmação de presença atual em todo o município.

##### Reconhecimento e comportamento

É muito pequena, com cerca de 4 mm, corpo preto, cerdas grisalhas e asas esfumaçadas na ponta. A descrição auxilia uma apresentação geral, mas não é suficiente para identificar com segurança qualquer abelha pequena em uma foto. Fontes técnicas descrevem a iraí como pouco defensiva; ainda assim, é uma colônia de insetos sociais e não se deve abrir ou perturbar o ninho sem experiência.

##### Ninho e vida da colônia

A iraí nidifica em cavidades variadas, como ocos de árvores, mourões, paredes de pedra e estruturas urbanas. Sua entrada costuma ser um tubo curto de cerume, que pode ser fechado à noite. Os favos de cria aparecem com frequência em arranjo helicoidal, embora também possam ser horizontais; há invólucro de cerume e células reais. A colônia pode reunir aproximadamente 2.000 a 3.000 indivíduos, uma estimativa clássica reproduzida em materiais técnicos, não um valor fixo para cada ninho. Os potes de alimento são pequenos.

Essa flexibilidade de locais de nidificação ajuda a explicar sua presença em cidades, mas não significa que qualquer cavidade seja adequada ou que um ninho em parede possa ser removido sem avaliação. Em caso de conflito com uma construção, procurar orientação de profissional ou órgão ambiental local.

##### Alimentação, flores e polinização

A iraí visita flores para obter néctar e pólen. Em experimento de estufa com 25 espécies de flores oferecidas, colônias visitaram 15 delas, indicando tendência generalista no nível da colônia; forrageadoras individuais, porém, mantiveram preferência por algumas espécies durante viagens sucessivas. O resultado mostra plasticidade no contexto do experimento, mas não cria um calendário floral para o Espírito Santo.

Materiais da Embrapa e do IEMA destacam seu papel como polinizadora de diferentes plantas e relatam uso em estufas e pequenas plantações. Isso não equivale a comprovação de eficiência uniforme em qualquer cultura ou local. O mel é produzido em pequena quantidade e não deve ser apresentado como finalidade principal ou rendimento garantido.

##### Meliponicultura e conservação

Materiais técnicos descrevem a espécie como manejável e com colônias disponíveis em criação, mas as fontes consultadas não permitem recomendar uma caixa única nem afirmar que a manutenção seja simples em qualquer condição. A criação deve respeitar a ocorrência regional e a legislação vigente, com colônias obtidas de origem regularizada. Em ambiente urbano, valorizar a convivência e a preservação do ninho; evitar coleta ou transferência improvisada.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registro em Santa Teresa, tamanho e aparência, locais de nidificação e arquitetura da entrada e dos favos. | Revisão bibliográfica; o registro municipal não mede abundância atual. |
| [Laboratório de Abelhas da USP — *Nannotrigona testaceicornis*](https://beesp.ib.usp.br/nannotrigona_testaceicornis.htm) | Nomes populares, estrutura do ninho, estimativa de população e imagens didáticas. | Síntese educativa baseada em referências clássicas; estimativa populacional não é universal. |
| [Embrapa — Informações sobre ninhos de abelhas sem ferrão (2018)](https://www.embrapa.br/documents/1355163/39571288/2018_Pr%C3%A1tica%2B1_Informa%C3%A7%C3%B5es%2BNinhos_final.pdf.pdf) | População estimada, substratos de nidificação, produção reduzida de mel e papel como polinizadora. | Material técnico de curso; não detalha eficiência em culturas específicas. |
| [Bego, Maeta & Tezuka — Preferência floral e constância de visita da iraí em estufa (1989)](https://digitalcommons.usu.edu/bee_lab_ba/36/) | Experimento de visita a 15 de 25 espécies florais oferecidas e constância individual de forrageamento. | Experimento em estufa; não é estudo de campo nem calendário floral do ES. |
| [IEMA — Abelhas do PEPAZ](https://iema.es.gov.br/Media/Unidades%20de%20Conserva%C3%A7%C3%A3o/Abelhas%20do%20PEPAZ%20%282%29_compressed.pdf) | Nome “mosquitinho”, tamanho, nidificação urbana e nota sobre polinização e mel em pouca quantidade. | Material de divulgação de uma unidade de conservação; usar como complemento às fontes técnicas. |

#### Oxytrigona cagafogo — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência no Espírito Santo

*Oxytrigona cagafogo* (Müller, 1874), conhecida no Espírito Santo como caga-fogo, é uma abelha nativa sem ferrão associada à Mata Atlântica. Durante muito tempo foi tratada como sinônimo de *Oxytrigona tataira*. Uma revisão taxonômica publicada em 2024 revalidou *O. cagafogo* como espécie distinta. A revisão estadual do Incaper informa que a espécie que ocorre no Espírito Santo é *O. cagafogo*. Registros antigos identificados apenas como *O. tataira* podem representar espécies diferentes e não devem ser atribuídos automaticamente à caga-fogo.

As fontes consultadas confirmam sua ocorrência no estado, mas não especificam municípios capixabas para *O. cagafogo*. A revisão taxonômica de 2024 a caracteriza como espécie da Mata Atlântica brasileira. Isso não mede a abundância atual no Espírito Santo.

##### Reconhecimento e defesa

A revisão do Incaper descreve tegumento castanho-enegrecido, tíbias posteriores subtriangulares e parte da asa anterior escurecida. O gênero *Oxytrigona* é conhecido por uma defesa incomum entre abelhas sem ferrão: quando perturbadas, operárias podem liberar uma secreção cáustica das glândulas mandibulares, podendo causar ardor ou irritação na pele. Essa característica explica nomes populares como “abelha-de-fogo” e “caga-fogo”. Não se deve tocar, capturar ou abrir o ninho; tampouco presumir que toda colônia reage da mesma forma. A identificação visual exige cautela porque espécies do gênero podem ser difíceis de distinguir.

##### Habitat e ninho

No Espírito Santo, a revisão estadual registra nidificação em ocos de árvores. Um estudo de 2025 identificou um ninho natural em uma bifurcação de *Ficus adhatodifolia*, em mata ciliar no Rio Grande do Sul. Naquela colônia, a entrada de cerume era elipsoidal e tinha abelhas-guarda ao redor. É uma observação de um ninho em outra região, não uma regra de altura ou árvore hospedeira para o ES.

Um estudo de 2026 no Jardim Botânico do Rio de Janeiro registrou *O. cagafogo* entre 13 espécies de abelhas sem ferrão encontradas em uma área verde urbana. As entradas dos ninhos estudados estavam entre 40 cm e 2,4 m de altura. Esses dados mostram que a espécie também pode nidificar em ambiente urbano arborizado, mas não representam todos os ambientes nem o Espírito Santo.

Há um estudo de 2007 sobre arquitetura de ninho publicado com o nome *O. tataira*, anterior à separação taxonômica atual. Ele descreve estrutura e comportamento do material então identificado, mas seus detalhes não podem ser transferidos sem ressalva para *O. cagafogo*: a amostra pode ter incluído mais de uma espécie hoje reconhecida.

##### Alimentação, polinização e mel

As fontes desta etapa não oferecem dados específicos e atuais sobre plantas visitadas, calendário de floração ou eficiência de polinização de *O. cagafogo* no Espírito Santo. A ficha não deve inventar um “pasto preferido”, nem atribuir a ela uma cultura agrícola sem estudo diretamente identificável. Também não encontramos base regional suficiente para estimar a produção ou a qualidade do mel da espécie.

##### Manejo e conservação

Por sua defesa química e pelas incertezas que ainda cercam dados publicados sob o antigo nome *O. tataira*, não é adequado apresentar a caga-fogo como espécie para manejo iniciante. A retirada ou transferência de colônias requer conhecimento especializado, origem regularizada e observância das regras ambientais vigentes. Para a página educativa, o foco deve ser reconhecer a espécie, manter distância de ninhos e preservar árvores e áreas de Mata Atlântica.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Nome popular no estado, atribuição da ocorrência capixaba a *O. cagafogo*, descrição geral e nidificação em ocos de árvore. | Revisão bibliográfica; não fornece municípios nem abundância atual da espécie no ES. |
| [Lepeco — Contribution to the taxonomy of *Oxytrigona* (Zootaxa, 2024)](https://www.mapress.com/zt/article/view/zootaxa.5506.3.4) | Revisão do gênero e revalidação de *O. cagafogo*, com contexto taxonômico para identificações antigas como *O. tataira*. | Algumas fronteiras entre espécies do gênero ainda requerem pesquisa adicional. |
| [Teixeira — Diversidade e nidificação de abelhas sem ferrão no Jardim Botânico do Rio de Janeiro (2026)](https://www.scielo.br/j/rod/a/Mn36zhy96hpp8NGCKfXrWmL/?format=html&ilang=pt_BR&lang=en) | Registro de *O. cagafogo* em área verde urbana e alturas de entradas de ninhos observadas no local. | Estudo no Rio de Janeiro, em um arboreto específico; não define padrões para o ES. |
| [Jung-Dias et al. — Primeiro registro de ninho natural de *Oxytrigona* no Rio Grande do Sul (2025)](https://www.researchgate.net/publication/398802510_Primeiro_registro_de_ninho_natural_do_genero_Oxytrigona_Cockerell_Hymenoptera_Apidae_Meliponini_no_Rio_Grande_do_Sul) | Identificação de *O. cagafogo* e descrição externa de um ninho em árvore de mata ciliar. | Observação de uma colônia no RS; não define arquitetura ou árvore preferencial no ES. |
| [Souza, Alves & Carvalho — Diagnóstico da arquitetura de ninho publicado como *O. tataira* (2007)](https://www.scielo.br/j/bn/a/LjBnqN8sc76SzDS646W8j8s/?lang=pt) | Contexto histórico sobre arquitetura e comportamento do grupo. | Publicado antes da revalidação de *O. cagafogo*; a atribuição específica exige cautela. |
| [Roubik, Smith & Carlson — Formic acid in caustic cephalic secretions of *Oxytrigona* (1987)](https://pubmed.ncbi.nlm.nih.gov/24302133/) | Evidência química sobre secreção defensiva do gênero. | Estudo de secreções de espécies do gênero, não uma avaliação médica ou de risco da população capixaba. |

#### Paratrigona subnuda — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes e ocorrência no Espírito Santo

*Paratrigona subnuda* Moure, 1947 é uma abelha nativa sem ferrão conhecida como mirim-sem-brilho, jataí-da-terra e mirim-da-terra. O nome “jataí-da-terra” é compartilhado com outras abelhas pequenas, então a página deve sempre exibir o nome científico.

A revisão do Incaper registra a espécie em Sooretama. Também informa uma coleta em Linhares identificada originalmente como *Paratrigona glabrata*, nome hoje tratado como sinônimo de *P. subnuda*. A espécie é associada à Mata Atlântica; os registros capixabas documentam ocorrências publicadas, não abundância ou distribuição contínua em todo o estado.

##### Reconhecimento

As operárias medem aproximadamente 4,5–4,7 mm na descrição reunida pelo Incaper. Como referência para o gênero, revisões taxonômicas descrevem abelhas pequenas, em geral escuras, com manchas amarelas bem delimitadas e partes do corpo com aspecto mate. Esses traços gerais não bastam para identificar a espécie em uma foto, especialmente porque outras *Paratrigona* são parecidas. O nome “mirim-sem-brilho” é um nome popular, não um teste de identificação.

##### Ninho e vida da colônia

O ninho é subterrâneo e discreto. Um estudo de distribuição em uma área da Universidade de São Paulo descreveu uma entrada de cerume com cerca de 6 mm de diâmetro e 1,5–2 cm de comprimento, projetada acima do solo; por ser pequena e pouco conspícua, alguns ninhos podem não ter sido encontrados. Referências clássicas descrevem favos em espiral envolvidos por invólucro e estimam colônias em cerca de 1.000–1.500 indivíduos. A estimativa populacional é antiga e não deve ser apresentada como número fixo para cada colônia.

Algumas fontes didáticas afirmam que a espécie ocupa panelas abandonadas de saúvas. Contudo, uma análise publicada em 2014 observa que as evidências apenas sugeriam essa associação e que não havia relatos confirmando-a. Por isso, o dossiê registra como confirmado o hábito subterrâneo e mantém o tipo exato de cavidade em aberto.

##### Alimentação, pasto e polinização

As colônias coletam pólen e néctar de diferentes plantas, e estudos descrevem espectro polínico amplo. Um levantamento em floresta de Mata Atlântica encontrou *P. subnuda* entre as espécies numericamente dominantes de abelhas sem ferrão em flores. Em uma tese da Universidade Federal de Lavras, observações em três cafezais do Sul de Minas registraram 443 abelhas e vespas de 22 espécies; *P. subnuda* representou 23,9% dos visitantes florais e foi considerada uma das espécies que atuaram como polinizadoras do cafeeiro naquelas áreas. Há também registro antigo de visita ao cacaueiro. Esses resultados demonstram participação em interações florais em locais específicos, mas não definem calendário de pasto para o Espírito Santo nem eficiência uniforme em outras lavouras.

##### Meliponicultura e conservação

As fontes consultadas não sustentam recomendação de produtividade de mel nem de manejo para iniciantes. Por fazer ninho no solo e ter entrada difícil de perceber, pode ser afetada por escavações e obras. Não localizar ou abrir cavidades para procurar colônias; priorizar a proteção do solo, da vegetação nativa e de entradas já conhecidas. A revisão nacional do Livro Vermelho do ICMBio classificou a espécie como Menos Preocupante (LC) em avaliação de 2014; essa categoria nacional e histórica não garante que cada população local esteja segura.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registros em Sooretama e Linhares, sinonímia de *P. glabrata*, tamanho, nomes populares e ninho subterrâneo. | Revisão de registros bibliográficos; não estima abundância atual no ES. |
| [Mouga — Spatial distribution of nests of *Paratrigona subnuda* (2014)](https://www.persee.fr/doc/revec_0249-7395_2014_num_69_3_1758) | Dimensões de entradas observadas, dificuldade de localizar os ninhos e ressalva sobre a hipótese de associação com formigueiros. | Estudo em uma área da USP em São Paulo; não descreve população capixaba. |
| [Laboratório de Abelhas da USP — *Paratrigona subnuda*](https://beesp.ib.usp.br/paratrigona_subnuda.htm) | Nomes, ninho subterrâneo, arquitetura espiral dos favos e estimativa clássica de população. | Página educativa que reúne literatura mais antiga; associação com formigueiros não está confirmada por todas as fontes. |
| [Silva — Ocorrência de abelhas em áreas produtoras de café (tese, UFLA, 2019)](https://repositorio.ufla.br/server/api/core/bitstreams/06624123-3fcf-465d-923e-dc40e1862a3b/content) | Em três cafezais do Sul de Minas, *P. subnuda* correspondeu a 23,9% das visitas observadas e foi apontada entre as espécies polinizadoras do cafeeiro no estudo. | Resultados de *Coffea arabica* em localidades de Minas Gerais; não equivalem a avaliação em lavouras capixabas. |
| [Stingless bee classification and biology — revisão taxonômica (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10401200/) | Características gerais do gênero *Paratrigona* e cautela para distinguir espécies próximas. | Caracteres apresentados no nível do gênero não são diagnóstico isolado de *P. subnuda*. |
| [Livro Vermelho da Fauna Brasileira — ICMBio (2018)](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Categoria nacional LC, avaliação datada de 2014. | Categoria nacional histórica; não avalia especificamente as populações capixabas. |

#### Partamona ailyae — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade e ocorrência no Espírito Santo

*Partamona ailyae* Camargo, 1980 não tem, nas fontes consultadas, um nome popular capixaba consolidado. A revisão estadual registra a espécie na Reserva Natural Vale, em Sooretama, com base em amostragem publicada por Nemésio, Santos Júnior e Buys (2016). O mesmo texto observa que a ocorrência não consta no Catálogo Moure. Portanto, apresentar como **registro publicado em Sooretama**, sem sugerir que seja comum, amplamente distribuída ou confirmada em todo o Espírito Santo.

A distribuição descrita na revisão taxonômica vai das matas úmidas do sudoeste amazônico ao Cerrado central e a regiões secas do Piauí e Ceará. Em 2017, um estudo registrou pela primeira vez a espécie na Mata Atlântica, com doze ninhos no sul da Bahia. Esse estudo identificou os exemplares por morfologia e marcadores genéticos e os considerou pertencentes à mesma espécie biológica que amostras de outras áreas.

##### Reconhecimento e identificação

A espécie é descrita como uma abelha grande, de tegumento predominantemente preto. As asas têm tom levemente ferrugíneo, com microtríquias pretas que escurecem as nervuras; as mandíbulas também podem apresentar áreas ferrugíneas. A revisão do gênero situa *Partamona* em geral entre 5 e 6,5 mm, mas essa é uma medida de referência do gênero, não uma medida diagnóstica específica para *P. ailyae*.

É muito semelhante a *Partamona sooretamae*, espécie associada à Mata Atlântica do Espírito Santo; a coloração das asas é um dos caracteres usados para distingui-las. Uma fotografia simples não basta para identificação segura. A pesquisa molecular de 2025 também encontrou *P. ailyae* polifilética nos marcadores analisados e apontou a necessidade de revisão taxonômica do grupo. Para uma ficha pública, evitar identificar colônias apenas por aparência ou tratar essa questão como encerrada.

##### Ninho e ambiente

Os ninhos são associados a termiteiros. A revisão de Pedro e Camargo descreve cavidades em termiteiros sobre tocos de árvores mortas ou apodrecidas, na base de troncos vivos e em montículos acima ou abaixo do solo. A colônia pode construir câmaras acessórias para os potes de alimento. Cerume fortemente avermelhado é uma característica relatada para potes, invólucro e células.

Esses dados vêm de diferentes regiões da ampla distribuição da espécie; não demonstram que todos esses tipos de ninho ocorram em Sooretama. O achado capixaba citado pela revisão estadual é de amostragem em reserva, e não permite inferir preferência local de substrato ou frequência de ninhos.

##### Alimentação, pasto e polinização

As fontes consultadas não oferecem um calendário floral específico para *P. ailyae* no Espírito Santo nem uma lista local de plantas preferidas. Embora abelhas sem ferrão em geral coletem néctar e pólen de várias plantas, isso não substitui dados de dieta da espécie. A ficha deverá deixar essa lacuna explícita e evitar recomendar plantas como “pasto preferencial” sem pesquisa local.

##### Meliponicultura e conservação

Não é adequado apresentá-la como espécie fácil para iniciantes ou recomendar criação doméstica. Um relato do estudo de 2017 informa comportamento defensivo forte e mordidas vigorosas ao abrir ninhos; além disso, a associação com termiteiros torna a transferência e a manutenção em caixas racionais difíceis. O foco educativo deve ser observação sem perturbar o ninho e proteção do ambiente onde ele ocorre. Qualquer manejo ou intervenção requer conhecimento especializado e cumprimento das regras ambientais aplicáveis.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registro de amostragem na Reserva Natural Vale, em Sooretama; distribuição, descrição e nidificação. | Revisão bibliográfica; explicita que o registro não consta no Catálogo Moure e não mede abundância local. |
| [Pedro & Camargo — revisão de *Partamona* (2003)](https://www.scielo.br/j/rbent/a/GgVGRHVyHTnksbPhB5h933J/?format=html&lang=pt) | Diagnóstico morfológico, distribuição e observações sobre termiteiros e ninhos. | Dados de diferentes regiões; não caracterizam especificamente a população de Sooretama. |
| [Andrade et al. — primeiro registro de *P. ailyae* na Mata Atlântica (2017)](https://periodicos.uefs.br/index.php/sociobiology/article/view/1793) | Doze ninhos no sul da Bahia, identificação morfológica e genética e comportamento defensivo na abertura do ninho. | Registro na Bahia, não no Espírito Santo; observação de uma população/localidade. |
| [Miranda et al. — delimitação molecular e biogeografia de *Partamona* (2025)](https://academic.oup.com/zoolinnean/article/203/3/zlaf006/8096304) | Resultado de polifilia de *P. ailyae* na análise multilocus e necessidade de revisão taxonômica. | Resultado filogenético que não substitui identificação de campo nem resolve sozinho os limites da espécie. |
| [Engel et al. — revisão da classificação e biologia das abelhas sem ferrão (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10401200/) | Faixa de tamanho apresentada para o gênero *Partamona*. | Medida geral do gênero, não diagnóstico de *P. ailyae*. |

#### Partamona criptica — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade e ocorrência no Espírito Santo

*Partamona criptica* Pedro & Camargo, 2003 é uma abelha sem ferrão descrita a partir de exemplares do Sudeste brasileiro. As fontes consultadas não consolidam um nome popular para a espécie; a ficha deve usar o nome científico e evitar atribuir a ela nomes populares de outras *Partamona*.

A revisão estadual do Incaper reúne registros no Espírito Santo em Baixo Guandu, Colatina, Domingos Martins, Fundão, Santa Teresa e São Domingos do Norte. O Catálogo Moure também lista esses municípios e registros em Bahia, Minas Gerais, Rio de Janeiro e São Paulo. A distribuição publicada acompanha áreas de Mata Atlântica do Sudeste; os registros não significam presença uniforme em todos os municípios ou habitats.

##### Reconhecimento e identificação

As operárias têm comprimento total aproximado de 6,39 mm na série-tipo descrita por Pedro e Camargo; a asa anterior mede em média 6,35 mm na amostra analisada. Apresentam asas ferrugíneo-escuras e estrias paroculares alargadas abaixo das fóveas tentoriais; as cerdas da base do escapo são relativamente curtas. Esses são caracteres taxonômicos finos, que exigem observação ampliada e comparação especializada.

Pode ser confundida com *Partamona helleri*, que ocorre junto dela em parte da distribuição e também tem asas escuras. A chave taxonômica diferencia as espécies por uma combinação de caracteres da face e das cerdas, entre outros. Não orientar o público a identificar *P. criptica* somente pela cor, por uma foto distante ou pela forma da entrada do ninho.

##### Ninho e vida da colônia

O ninho é registrado em termiteiro ativo instalado no oco de um tronco de árvore. Em ninhos descritos na revisão taxonômica, a entrada tinha formato de pequena concha acústica, cerca de 4 cm de altura por 3 cm de largura, formada sobretudo por resinas endurecidas e escurecidas, com terra mais perceptível na rampa inferior. É uma descrição de exemplares observados, não uma medida invariável para toda colônia.

##### Alimentação, pasto e polinização

Há registro de *P. criptica* como visitante frequente e polinizador de *Pseudopiptadenia contorta* em um estudo de floresta montana do Sudeste. Esse resultado mostra uma interação documentada em uma localidade, mas não constitui uma lista completa de plantas visitadas nem um calendário de pasto para o Espírito Santo. As fontes consultadas não sustentam recomendações de plantas preferenciais específicas para populações capixabas.

##### Meliponicultura e conservação

Não apresentar como espécie recomendada para iniciantes. A revisão de classificação e biologia do gênero *Partamona* descreve o grupo como defensivo, difícil de manejar e com pequenas quantidades de mel armazenado. São características gerais do gênero, não uma medição de cada colônia de *P. criptica*. O ninho em termiteiro ativo no interior de tronco também torna inadequado abrir, retirar ou transferir colônias por curiosidade. Para a página educativa, priorizar observação à distância e preservação de árvores e termiteiros ocupados.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Municípios capixabas, traços de identificação, semelhança com *P. helleri* e ninho em termiteiro ativo dentro de tronco. | Revisão de literatura; não mede abundância, situação populacional ou presença contínua nos municípios citados. |
| [Pedro & Camargo — revisão taxonômica e biogeográfica de *Partamona* (2003)](https://www.scielo.br/j/rbent/a/GgVGRHVyHTnksbPhB5h933J/?format=pdf&lang=pt) | Descrição, medidas, distribuição, distinção em relação a *P. helleri* e arquitetura de entrada do ninho. | Descrições de séries e locais específicos; não substituem identificação de exemplares por especialista. |
| [Catálogo Moure — distribuição de *Partamona criptica*](https://moure.cria.org.br/catalogue/distr-leaflet?id=117411&lang=pt) | Municípios e estados com registros catalogados. | Catálogo reúne registros publicados e não representa um levantamento atual de abundância. |
| [Engel et al. — revisão da classificação e biologia das abelhas sem ferrão (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10401200/) | Contexto geral sobre defesa, dificuldade de manejo e armazenamento reduzido de mel no gênero *Partamona*. | Afirmações em nível de gênero; não são medições específicas de *P. criptica*. |
| [Souza — biologia reprodutiva de árvores leguminosas em floresta montana do Sudeste](https://www.researchgate.net/publication/236121990_Reproductive_biology_of_two_tree_species_of_Leguminosae_in_a_Montane_Rain_Forest_in_southeastern_Brazil) | Registro da abelha como visitante frequente e polinizadora de *Pseudopiptadenia contorta* no local estudado. | Interação localizada; não define pasto regional nem eficiência em outras culturas. |

#### Partamona helleri — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nome popular e ocorrência no Espírito Santo

*Partamona helleri* (Friese, 1900) é conhecida como boca-de-sapo, referência à entrada ampla e afunilada do ninho. O nome popular também aparece grafado “boca de sapo”.

A revisão estadual do Incaper registra a espécie em Barra de São Francisco, Colatina, Conceição da Barra, Fundão, Itarana, Linhares, Santa Leopoldina, Santa Teresa, Sooretama, São Domingos do Norte e Viana, além de localidades/distritos citados como Córrego do Itá, Santo Antônio e São João de Petrópolis. A distribuição acompanha a Mata Atlântica do Nordeste de Santa Catarina até a região de Salvador, na Bahia, alcançando também áreas de cerrado no vale do São Francisco, em Minas Gerais. Os municípios são pontos com registros bibliográficos, não evidência de ocupação uniforme atual.

##### Reconhecimento e identificação

É uma abelha de porte médio a grande, com corpo preto e mandíbulas predominantemente ferrugíneas, descrita com cerca de 6,2 mm de comprimento. A entrada do ninho em funil é um sinal visual marcante, mas não deve ser usada sozinha para identificar uma abelha: outras *Partamona* têm entradas elaboradas e espécies próximas podem ser muito parecidas. Em especial, *P. criptica* também apresenta asas escurecidas e ocorre em simpatria em parte da área; a diferenciação confiável depende de uma combinação de caracteres morfológicos.

##### Ninho e comportamento de entrada

Ao contrário de várias espécies do gênero, *P. helleri* usa uma variedade de substratos e geralmente não depende de termiteiros. Há registros em raízes de epífitas, ocos de árvores, cavidades em paredes, beirais e cumeeiras de casas, ninhos abandonados de aves e até ninhos expostos apoiados em galhos.

A boca externa do ninho é larga e afunila até um orifício interno mais estreito. Esse desenho permite fluxo de muitas forrageadoras na abertura externa e facilita a defesa do orifício interno por poucas guardas. Um estudo observou as operárias retornando em alta velocidade e entrando de cabeça (“pouso por colisão”); o comportamento foi investigado como possível defesa contra predadores de emboscada junto à entrada. As medidas e o comportamento foram estudados em colônias paulistas e não devem ser tratados como constantes para todos os ninhos capixabas.

##### Alimentação e polinização

*P. helleri* visita flores e participa da polinização em diferentes contextos. Estudos e referências reunidos na literatura citam visita a plantas cultivadas e ornamentais, mas essa informação não define uma lista de preferência ou calendário para o Espírito Santo. Em um ensaio de tomate sob cultivo protegido, a espécie não coletou pólen nas condições experimentais; isso mostra que sua contribuição depende da planta e do contexto, e não permite generalizar para todas as flores ou paisagens.

Para a ficha pública, explicar que a espécie contribui para interações de polinização sem prometer eficiência fixa em determinada cultura. Não há nas fontes consultadas um calendário floral específico para as populações capixabas.

##### Meliponicultura e conservação

Embora não tenha ferrão funcional, é conhecida por defesa vigorosa: operárias podem morder e perseguir quem perturba o ninho. Estudos descrevem colônias urbanas, provavelmente favorecidas pela disponibilidade de cavidades em construções; isso demonstra capacidade de ocupar ambientes modificados, mas não elimina a dependência de recursos florais e locais adequados para nidificar.

A espécie não é usualmente manejada em caixas racionais: literatura recente destaca a defesa forte e o baixo valor atribuído ao mel como fatores para a falta de manejo regular. Não recomendar abertura, captura ou transferência para iniciantes. A orientação educativa deve ser observar sem tocar e preservar árvores, epífitas, cavidades e ninhos em construções.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Municípios capixabas, descrição externa, habitat, variedade de substratos e registro de ocorrência. | Revisão bibliográfica; não informa abundância atual nem confirma presença em todos os habitats dos municípios. |
| [Pedro & Camargo — revisão de *Partamona*: bionomia e biogeografia (2003)](https://www.scielo.br/j/rbent/a/zGCPJCpjpFVvWtHRPXvCvRw/?lang=pt) | Distribuição, sítios de nidificação, diversidade de substratos e observações sobre ninho e defesa. | Inclui registros de localidades específicas e ressalva sobre a população de Paraopeba associada a termiteiros. |
| [Shackleton et al. — entrada do ninho e pouso por colisão (2019)](https://link.springer.com/article/10.1007/s00040-019-00709-9) | Formato afunilado, fluxo de forrageadoras, orifício interno e comportamento de retorno. | Experimento em colônias de São Paulo; não representa todas as variações de ninhos no ES. |
| [Dessi et al. — estrutura populacional e dispersão de *P. helleri* (2022)](https://academic.oup.com/biolinnean/article/136/3/423/6590758) | Registros de colônias em ambientes urbanos e contexto de defesa e manejo da espécie. | Maioria das amostras veio de ambientes urbanos; não é inventário de todas as populações capixabas. |
| [The use of different stingless bee species to pollinate cherry tomatoes under protected cultivation (2020)](https://periodicos.uefs.br/index.php/sociobiology/article/view/5227) | Resultado de que *P. helleri* não coletou pólen nas condições específicas do ensaio. | Experimento em cultivo protegido de tomate; não generaliza a outras plantas nem a ambientes abertos. |

#### Partamona sooretamae — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, distribuição e ocorrência capixaba

*Partamona sooretamae* Pedro & Camargo, 2003 não tem um nome popular consolidado nas fontes consultadas. Embora o nome da espécie faça referência a Sooretama, a localidade-tipo é Itarana, no Espírito Santo.

A espécie está associada à Mata Atlântica. A revisão estadual do Incaper registra ocorrências no Espírito Santo em Itarana, Colatina, Conceição da Barra, Domingos Martins, Linhares, Sooretama, Santa Teresa, Viana e São João de Petrópolis. O Catálogo Moure lista também Porto Seguro, na Bahia, então fontes mais recentes não sustentam descrevê-la como estritamente endêmica do Espírito Santo. Esses pontos são localidades publicadas, não um mapa de ocupação contínua nem uma estimativa de abundância.

##### Reconhecimento e limites da identificação

É descrita como uma abelha grande, predominantemente preta, com asas ferrugíneo-escuras e nervuras enegrecidas. O comprimento total aproximado informado para a espécie é 6,14 mm. Os machos eram desconhecidos na revisão taxonômica de 2003. A coloração das asas contribui para distingui-la de *Partamona ailyae*, que tem asas mais claras, mas as duas são muito semelhantes e esse caráter sozinho não é suficiente para identificar fotografias de campo.

Uma análise molecular multilocus publicada em 2025 agrupou as amostras de *P. sooretamae* com uma amostra de *P. helleri* em uma única unidade molecular delimitada pelo método BPP, embora os autores reconheçam as duas como espécies morfologicamente distintas e apontem possíveis explicações, incluindo hibridação ou identificação/preservação inadequada do material. A pesquisa recomenda novos estudos. Para o catálogo, manter o nome atualmente reconhecido, mas registrar que os limites taxonômicos estão em investigação.

##### Ninho e ambiente

O ninho de *P. sooretamae* permanece desconhecido nas fontes taxonômicas consultadas. Não atribuir a ela ninhos em cupinzeiros, ocos ou outro substrato com base no que se conhece de espécies próximas do gênero. A ocorrência em Mata Atlântica é bem documentada, mas ainda não há dados específicos suficientes para descrever arquitetura, entrada, tamanho de colônia ou substrato de nidificação.

##### Alimentação e polinização

As fontes consultadas não apresentam uma lista confiável de plantas visitadas ou estudo de dieta específico para *P. sooretamae*. Assim, não há base para montar um calendário de pasto capixaba ou afirmar preferência por determinada espécie vegetal. A ficha deve explicitar essa lacuna em vez de preencher com generalizações do gênero.

##### Conservação e manejo

O Livro Vermelho da Fauna Brasileira registra a espécie como Quase Ameaçada (NT) na avaliação nacional de 2014. Essa avaliação é datada e de abrangência nacional; não deve ser apresentada como uma avaliação local atualizada. A espécie estar associada à Mata Atlântica justifica destacar a conservação de vegetação nativa, sem atribuir uma causa específica de ameaça que as fontes consultadas não detalham.

Não recomendar criação ou manejo para iniciantes. O ninho continua desconhecido e a identificação pode ser confundida com espécies próximas; abertura e transferência de cavidades poderiam causar dano sem que a colônia fosse identificada corretamente. Priorizar observação sem perturbação e manutenção de habitats florestais.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registros estaduais, descrição, dimensões, localidade-tipo e informação de que o ninho é desconhecido. | Revisão bibliográfica; a lista de municípios não indica abundância ou continuidade da distribuição. |
| [Catálogo Moure — distribuição de *Partamona sooretamae*](https://moure.cria.org.br/catalogue/id/catalogue?id=117417&printmode=1) | Localidade-tipo em Itarana e registros em ES e Porto Seguro, BA. | Catálogo de registros taxonômicos; não é levantamento populacional atual. |
| [Pedro & Camargo — revisão de *Partamona*: bionomia e biogeografia (2003)](https://www.scielo.br/j/rbent/a/GgVGRHVyHTnksbPhB5h933J/?format=html&lang=pt) | Descrição morfológica, distribuição na Mata Atlântica e ressalva de ninho desconhecido. | Revisão da época da descrição; não fornece observações posteriores de ninhos. |
| [Miranda et al. — delimitação molecular e biogeografia de *Partamona* (2025)](https://academic.oup.com/zoolinnean/article/203/3/zlaf006/8096304) | Resultado de agrupamento molecular de *P. sooretamae* e *P. helleri* e necessidade de pesquisa taxonômica adicional. | O estudo não propõe sinonimização; discute hipóteses e aponta que são necessárias novas evidências. |
| [Livro Vermelho da Fauna Brasileira — ICMBio (2018), avaliação de 2014](https://www.gov.br/icmbio/pt-br/centrais-de-conteudo/publicacoes/publicacoes-diversas/livro_vermelho_2018_vol1.pdf) | Categoria nacional NT (Quase Ameaçada). | Avaliação de 2014, publicada em 2018; não equivale a avaliação atual da população no ES. |

#### Plebeia lucii — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nome e ocorrência no Espírito Santo

*Plebeia lucii* Moure, 2004 é uma abelha sem ferrão brasileira descrita originalmente a partir de uma colônia de Viçosa, Minas Gerais. O nome científico homenageia o professor Lúcio A. de Oliveira Campos, da Universidade Federal de Viçosa. “Mirim-luci” é usado em alguns materiais e vídeos educativos, mas não encontrei um nome popular capixaba consolidado na revisão estadual; por isso, manter o nome científico como principal na ficha.

A revisão do Incaper registra a espécie em Linhares, Conceição da Barra e Sooretama. A distribuição brasileira publicada inclui Minas Gerais e Espírito Santo, com fontes posteriores acrescentando registros na Paraíba e no Rio de Janeiro. São registros documentados, não prova de que a espécie esteja presente continuamente em todo o estado.

##### Reconhecimento

É muito pequena: operárias medem cerca de 3 mm. O corpo é preto, com desenhos amarelos bem destacados na cabeça e no tórax; a área supraclipeal é inteiramente amarela e o abdômen é preto, sem faixas basais amarelas. A descrição original observa que uma estria no meio do clípeo pode ser fraca ou quase desaparecer, então a aparência varia e uma foto isolada pode induzir a erro. A identificação de campo deve considerar vários caracteres e, quando necessário, avaliação especializada.

##### Ninho e reprodução

O ninho tem células de cria agrupadas em cachos e uma entrada em tubo muito curto, estreito e pouco saliente, com menos de 1 cm. A entrada costuma ser guardada por uma única operária. No ninho descrito originalmente, as células não tinham invólucro; essa observação não deve ser generalizada para toda colônia sem dados adicionais.

Um estudo de 2017 documentou a construção de células auxiliares em colônias sem rainha. A ausência da rainha desencadeou aumento na construção dessas células, que constituem a principal estratégia observada para produzir rainhas de emergência em *P. lucii*. Trata-se de comportamento observado em colônias monitoradas em condições de pesquisa, não de instrução de manejo para provocar orfandade.

##### Alimentação e polinização

Um estudo sobre a visitação floral de *Lecythis lurida*, no norte do Rio de Janeiro, observou que *P. lucii* não conseguiu acessar o interior das flores e permaneceu ao redor do capuz floral sem aparente coleta de recurso. Esse exemplo mostra que visitar uma flor não significa necessariamente coletar alimento ou polinizá-la. As fontes consultadas não fornecem uma lista ampla de plantas de pasto nem um calendário floral específico para o Espírito Santo.

##### Meliponicultura e conservação

Não localizei dados consistentes para recomendar produtividade de mel, facilidade de manejo ou criação iniciante. Como é uma abelha minúscula e o tubo de entrada é curto e discreto, a ficha deve desencorajar abrir cavidades ou manipular entradas para confirmar a espécie. Orientar observação à distância e preservação de ninhos e vegetação local. As fontes consultadas não sustentam atribuir uma categoria atual de risco específica à espécie.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Municípios capixabas, distribuição, tamanho, coloração e arquitetura básica do ninho. | Revisão bibliográfica; não estima abundância ou condição atual das populações. |
| [Moure — Duas espécies novas de *Plebeia* (2004)](https://www.scielo.br/j/rbent/a/NyPwXjG4FbLmVDvsJ8dwSCx/?format=html&lang=pt) | Descrição original, tamanho, desenhos amarelos, entrada curta, células em cachos, guarda e homenagem a Lúcio Campos. | Descrição baseada em material de Viçosa-MG, não em colônias do Espírito Santo. |
| [Luz et al. — construção de células auxiliares em *Plebeia lucii* (2017)](https://doi.org/10.1007/s13592-017-0513-7) | Comportamento reprodutivo observado em colônias órfãs e produção de rainhas de emergência. | Estudo experimental de colônias monitoradas; não é recomendação de manejo. |
| [Faraco & Gimenes — abelhas visitantes de *Lecythis lurida* no norte do Rio de Janeiro (2008)](https://www.scielo.br/scielo.php?pid=S0085-56262008000200007&script=sci_arttext) | Observação de *P. lucii* ao redor da flor, sem acesso ao recurso floral nas condições estudadas. | Observação de uma planta e localidade; não define a dieta geral da espécie. |

#### Plebeia meridionalis — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas. A identificação deve ser apresentada com ressalva taxonômica.**

##### Identidade e situação taxonômica

*Plebeia meridionalis* (Ducke, 1916) aparece em fontes taxonômicas como espécie válida, mas sua delimitação não é consensual. O Catálogo Moure registra o nome como provavelmente sinônimo júnior de *Plebeia nigriceps*, seguindo Camargo e Moure (1988). A revisão do Incaper (2024) registra a controvérsia e, provisoriamente, mantém *P. meridionalis* como espécie válida. O ITIS também mantém o nome válido em sua base, mostrando que as fontes não adotam uma única solução.

Uma análise taxonômica publicada em 2023 observa que o grupo permanece mal resolvido e que *P. meridionalis*, *P. nigriceps*, *P. emerinoides* e *P. julianii* são nomes envolvidos em interpretações concorrentes. O paradeiro do material-tipo de *P. nigriceps* é desconhecido, o que limita a comparação. O estudo ressalta que esses nomes talvez correspondam a uma mesma espécie, mas que a questão precisa de investigação adicional. Para o guia, manter o nome usado na revisão estadual e explicar que a classificação é provisória, sem anunciar sinonímia como fato consumado.

##### Ocorrência no Espírito Santo e distribuição

A revisão estadual do Incaper registra a espécie em Venda Nova do Imigrante, Domingos Martins e Santa Teresa. A distribuição compilada inclui Espírito Santo, Minas Gerais e Rio de Janeiro; algumas fontes ampliam para Paraná. O Catálogo Moure também aponta registros no Paraguai. As diferenças entre listas refletem, em parte, a incerteza sobre quais populações e nomes pertencem a cada espécie. Tratar os municípios como registros publicados, não como prova de presença contínua ou abundância atual.

##### Reconhecimento

Como os limites entre *P. meridionalis* e espécies próximas ainda são debatidos, as fontes consultadas não permitem montar um conjunto simples de traços visuais que identifique com segurança uma abelha fotografada no Espírito Santo como *P. meridionalis*. “Mirim” aparece como nome popular em materiais do Sul, mas é um nome amplo aplicado a várias abelhas pequenas; não é diagnóstico da espécie. A ficha deve priorizar o nome científico com nota sobre a controvérsia e evitar identificação por cor ou tamanho isolados.

##### Ninho, alimentação e polinização

Não encontrei uma descrição de ninho claramente atribuível a uma população identificada sem ambiguidade como *P. meridionalis*. Também faltam, nas fontes consultadas, dados confiáveis de plantas visitadas, dieta ou calendário de floração para o Espírito Santo. Não transferir para esta espécie informações de ninho, criação ou polinização publicadas para *P. nigriceps* ou outras *Plebeia* enquanto a relação taxonômica não estiver resolvida.

##### Manejo e conservação

As fontes consultadas não sustentam recomendação de produtividade de mel, facilidade de criação ou manejo para iniciantes. A prioridade educativa é não abrir cavidades nem transportar colônias para tentar confirmar a identificação. A revisão de 2024 não fornece uma avaliação específica de risco para as populações capixabas; portanto, evitar atribuir categoria de conservação ou sugerir segurança local sem uma fonte apropriada.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Municípios capixabas e síntese explícita da controvérsia com *P. nigriceps*; mantém o nome provisoriamente válido. | Revisão bibliográfica; reconhece que a questão taxonômica não está fechada. |
| [Catálogo Moure — *Plebeia meridionalis*](https://moure.cria.org.br/catalogue/catalogue/distr-leaflet?id=118208&lang=pt) | Dados do nome e comentário de que pode ser sinônimo júnior de *P. nigriceps*; distribuição registrada. | A sinonímia é indicada como provável, não como conclusão incontroversa. |
| [Jung-Dias et al. — novos registros de abelhas sem ferrão para o Paraná (2023)](https://revistas.ufpr.br/acta/article/download/91867/50275/374277) | Discussão sobre o complexo *P. nigriceps*, *P. meridionalis*, *P. emerinoides* e *P. julianii*, e sobre a falta do tipo de *P. nigriceps*. | A discussão destaca incertezas e não oferece uma revisão final do grupo. |
| [ITIS — registro de *Plebeia meridionalis*](https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=764015) | Exemplo de base taxonômica que mantém o nome como válido. | Base registra uma classificação, mas não resolve por si só a controvérsia científica. |

#### Plebeia phrynostoma — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nome popular e ocorrência no Espírito Santo

*Plebeia phrynostoma* Moure, 2004 é uma abelha sem ferrão descrita a partir de exemplares do Espírito Santo. É conhecida no estado como boca-de-sapo, nome dado por causa da abertura longa e transversal do ninho. O mesmo nome popular é usado para espécies de outros gêneros, inclusive *Partamona helleri*, então a ficha deve sempre apresentar o nome científico junto e explicar que “boca-de-sapo” não identifica uma espécie única.

A revisão estadual do Incaper registra *P. phrynostoma* em Venda Nova do Imigrante, Domingos Martins e Santa Teresa. A espécie é brasileira; registros posteriores ampliam a distribuição reportada para outros estados, mas para o projeto capixaba esses municípios são as ocorrências estaduais citadas na literatura, não uma indicação de presença uniforme em todo o Espírito Santo.

##### Reconhecimento

Operárias pequenas, com cerca de 3,7 mm. O corpo é preto com desenhos amarelos bem desenvolvidos; a face tem clípeo amarelo, escapo da antena amarelo e marcas amarelas nas laterais da cabeça. O tórax também apresenta marcas amarelas, e as asas foram descritas como hialinas e iridescentes. O abdômen é amarelo com faixas marginais pardas. Como há variação de tonalidade associada à maturidade dos exemplares e as descrições originais são técnicas, a ficha pode apresentar esses traços como orientação geral, não como substituto de identificação especializada.

##### Ninho e comportamento defensivo

O ninho tem favos de cria sobrepostos, cobertos por lâminas de cera, e sua abertura característica é uma fenda transversal longa e estreita. A espécie recebeu o nome *phrynostoma* a partir de palavras gregas para “sapo” e “boca”, em referência a essa entrada.

Na descrição original, Moure relatou que a colônia estava em um tronco deitado e que as operárias saíam em grande número quando o tronco era tocado, agarrando-se ao cabelo. Embora não tenham ferrão funcional, são defensivas e podem ser incômodas. Esse relato descreve a colônia observada pelo autor; a ficha deve evitar apresentar uma reação idêntica como garantida para todo ninho.

##### Alimentação e polinização

Não encontrei nas fontes consultadas uma lista de plantas visitadas, estudos de dieta ou calendário floral específico para *P. phrynostoma*. Não atribuir plantas preferenciais ou eficiência de polinização sem dados específicos. A página pode explicar que a espécie participa das interações entre abelhas nativas e flores, deixando claro que ainda faltam informações publicadas para detalhar sua contribuição local.

##### Meliponicultura e conservação

Não há base suficiente nas fontes consultadas para recomendar produção de mel ou criação para iniciantes. A descrição registra defesa intensa quando o ninho é perturbado, e a entrada em fenda pode estar em um tronco que abriga a colônia. Recomendar observar sem tocar, não abrir troncos nem tentar transferir o ninho, e preservar cavidades e árvores que possam servir de abrigo. As fontes consultadas não trazem uma avaliação atual de risco específica para as populações capixabas.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Moure — Duas espécies novas de *Plebeia* (2004)](https://www.scielo.br/j/rbent/a/NyPwXjG4FbLmVDvsJ8dwSCx/?format=html&lang=pt) | Descrição original, tamanho, cores, estrutura do ninho, origem do nome e comportamento defensivo observado. | Descrição baseada em exemplares de Venda Nova do Imigrante e uma colônia estudada; não mede variação de todas as populações. |
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Municípios capixabas, nome popular, resumo da aparência e arquitetura do ninho. | Revisão bibliográfica; não fornece abundância, calendário floral nem avaliação de risco local. |
| [Lei estadual do Espírito Santo nº 11.077/2019](https://incaper.es.gov.br/Media/PDF/lei11077_a%20cria%C3%A7%C3%A3o%20de%20abelhas%20nativas%20%281%29.pdf) | Confirma a inclusão da espécie na relação estadual de abelhas sem ferrão. | Lista administrativa de ocorrência no estado; não é um estudo ecológico ou de manejo da espécie. |

#### Plebeia poecilochroa — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nome popular e ocorrência no Espírito Santo

*Plebeia poecilochroa* Moure & Camargo, 1993 é uma abelha nativa sem ferrão. O material que fundamentou sua descrição veio de Guarapari e Linhares; o catálogo taxonômico também registra Guarapari como localidade-tipo. A revisão estadual cita ocorrência em Guarapari, Linhares, Conceição da Barra e Sooretama. Esses são registros publicados e não significam que a espécie esteja presente em todos os ambientes do estado.

Não encontrei um nome popular exclusivo e bem estabelecido para a espécie. “Mirim” é usado popularmente para diversas abelhas pequenas, inclusive outras *Plebeia*, portanto não deve aparecer sozinho como se identificasse esta espécie com segurança.

##### Reconhecimento

A descrição taxonômica informa comprimento corporal em torno de 4,68 mm. O tegumento é predominantemente preto, com marcas amarelas, e as pernas têm áreas ferrugíneas. São características úteis para contextualizar seu porte diminuto, mas não bastam para identificar uma abelha em fotografia: comparação confiável depende de caracteres técnicos e de especialista.

##### Ninho e comportamento

Em observações feitas em Guarapari, foram encontrados ninhos em cavidades de paredes e em barrancos de terra. A entrada descrita era pequena, com cerca de 2,5 mm de diâmetro, circundada por resina escura, sem formar um tubo saliente; havia espaço para uma sentinela. Os favos de cria foram descritos em camadas horizontais regulares ou em arranjo espiralado. São observações publicadas de ninhos estudados, não uma regra para toda colônia.

Um estudo de biologia reprodutiva descreveu um processo de aprovisionamento e postura bastante integrado e colônias pequenas. Isso ajuda a mostrar que o comportamento social das abelhas sem ferrão varia entre espécies; não permite estimar o tamanho de uma colônia silvestre qualquer nem recomendar divisão ou manejo.

##### Alimentação e polinização

Um levantamento numa plantação de coqueiro em Una, Bahia, registrou *P. poecilochroa* entre as abelhas visitantes mais frequentes. Em parte das observações dessa espécie, os pesquisadores classificaram a quantidade de pólen transportada no corpo como alta. O artigo aponta potencial de contribuição à polinização nas condições estudadas, mas explica que o coqueiro é principalmente anemófilo. Esse resultado não demonstra efeito sobre a produção de frutos e não constitui calendário de plantas visitadas no Espírito Santo.

Não localizei uma lista de plantas visitadas ou um calendário floral específico para populações capixabas. A ficha pode dizer que a espécie visita flores e participa do transporte de pólen, mas deve evitar atribuir preferências florais ou desempenho em culturas sem estudos correspondentes.

##### Meliponicultura e conservação

As fontes consultadas não fornecem base suficiente sobre produção de mel, rendimento por colônia ou técnicas de criação específicas para recomendar a espécie a iniciantes. A ficha deve apresentá-la principalmente pelo valor de sua história natural e orientar que ninhos em paredes, barrancos e outras cavidades sejam observados sem perturbação. Não há, nas fontes reunidas aqui, avaliação atual do risco de extinção ou tendência populacional específica para as populações capixabas.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registros estaduais, descrição baseada em exemplares capixabas e dados de ninho em Guarapari. | Revisão bibliográfica; os locais amostrados não definem toda a distribuição estadual. |
| [Catálogo Moure — *Plebeia poecilochroa*](https://moure.cria.org.br/catalogue/id/catalogue?id=118195&printmode=1) | Autoria, localidade-tipo, distribuição registrada e referências de biologia. | Catálogo taxonômico; registros não indicam abundância atual. |
| [Drumond, Bego & Melo — arquitetura do ninho (1995)](https://biostor.org/reference/80170) | Referência primária sobre locais de nidificação e estrutura. | Artigo de observação de ninhos; não representa necessariamente toda a variação da espécie. |
| [Drumond et al. — processo de postura e colônias pequenas (1997)](https://dl.ndl.go.jp/view/prepareDownload?contentNo=1&itemId=info%3Andljp%2Fpid%2F10656151#page=9) | Referência sobre comportamento de aprovisionamento e postura. | Estudo biológico localizado; não é um protocolo de manejo. |
| [Conceição, Delabie & Costa Neto — transporte de pólen em coqueiro (2004)](https://www.scielo.br/j/ne/a/66FBzL3DpccrHzJwzWjkJjg/?lang=pt) | Registra visitas de *P. poecilochroa* e transporte de pólen em Una, Bahia. | Um cultivo e local de estudo; potencial observado não equivale a prova de aumento de produção nem a dado capixaba. |

#### Plebeia remota — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Plebeia remota* (Holmberg, 1903) é uma abelha nativa sem ferrão. A revisão estadual registra a espécie em Santa Teresa, com base em literatura científica e registros de coleção. A ocorrência capixaba faz parte de uma distribuição mais ampla no Sul e Sudeste do Brasil; a lista de estados não significa que a espécie seja igualmente comum em todos eles.

O Incaper reúne vários nomes populares: mirim-guaçu, mirim-preguiça, mirim-pintada, mirim-merendeiro, abelha-preguiçosa, preguiçosa e tujuvinha. Para a ficha do site, “mirim-guaçu” é uma opção reconhecível no catálogo, sempre acompanhada do nome científico porque nomes populares variam regionalmente.

##### Reconhecimento

As descrições citadas pela revisão estadual indicam aproximadamente 4 a 4,5 mm de comprimento. O corpo é preto e brilhante, com pelos grisalhos na parte superior e mais esbranquiçados na inferior; a base das antenas, o labro e as mandíbulas podem ser castanho-avermelhados, e o ápice das asas é enfumaçado. Por ser muito pequena e apresentar caracteres sutis, uma foto comum não é suficiente para confirmar a espécie.

##### Ninho, ciclo e comportamento

Os ninhos são encontrados principalmente em ocos de árvores, mas também há registros em outras cavidades, como barrancos e muros. A entrada é um orifício muito pequeno, que permite a passagem de uma abelha por vez. Os favos de cria podem se organizar em espiral; o invólucro pode estar presente e ser desenvolvido. Esses detalhes vêm de relatos publicados e podem variar entre colônias e locais.

Estudos em colônias mantidas em São Paulo documentaram diapausa reprodutiva no outono e inverno e mudanças no padrão de coleta de néctar, pólen e resina entre a fase reprodutiva e a diapausa. Nas duas colônias observadas, a coleta de pólen caiu durante a diapausa, e os horários de atividade também mudaram. É uma descoberta interessante sobre o ciclo da espécie, mas não deve ser convertida em calendário rígido para colônias capixabas sem observação local.

##### Alimentação e plantas visitadas

Um estudo de análise de pólen dos alimentos armazenados encontrou uso de diversas plantas. Na área estudada, as colônias obtiveram parte importante dos recursos de poucas fontes florais próximas, muitas delas árvores; *Eucalyptus*, *Archontophoenix* e *Cecropia* contribuíram para a semelhança dos espectros de pólen observados ao longo de nove meses. O próprio estudo mostra que a dieta depende da paisagem e da oferta local. Esses exemplos não são uma lista de preferências universais nem um calendário de pasto do Espírito Santo.

O conjunto de estudos sobre coleta de pólen, néctar e resina evidencia que a espécie depende de recursos diversos ao longo do ano. Preservar árvores, cavidades de nidificação e uma oferta variada de flores é uma orientação de conservação mais adequada do que recomendar uma única planta como solução.

##### Meliponicultura e conservação

Há pesquisas sobre biologia, forrageamento e colônias manejadas em laboratório, mas as fontes reunidas não sustentam uma recomendação de produtividade de mel nem uma comparação de facilidade para iniciantes. Como a entrada natural é diminuta e os estudos registram ciclo sazonal, a ficha deve evitar instruções genéricas de transferência, divisão ou alimentação artificial. Incentivar observação sem abrir ou remover ninhos e proteger cavidades naturais é a orientação segura.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registro em Santa Teresa, nomes populares, descrição e síntese sobre nidificação. | Revisão bibliográfica; não informa abundância atual ou distribuição contínua no estado. |
| [Roubik, Mateus & Biesmeijer — flores visitadas por *Plebeia remota* (1985)](https://www.apidologie.org/articles/apido/pdf/1985/03/Apidologie_0044-8435_1985_16_3_ART0006.pdf) | Análise de pólen e néctar armazenados, fontes florais e distância das fontes utilizadas pelas colônias estudadas. | Dados de uma paisagem e período de estudo; não representam o pasto capixaba. |
| [Nunes-Silva et al. — atividade de forrageamento e estado reprodutivo (2010)](https://onlinelibrary.wiley.com/doi/10.1155/2010/241204) | Diferenças de coleta de néctar, pólen, resina e remoção de resíduos entre fase reprodutiva e diapausa. | Experimento com duas colônias em São Paulo; os ritmos não devem ser tratados como calendário universal. |
| [Silva — organização, ritmicidade do forrageamento e enxameação (tese, USP)](https://teses.usp.br/teses/disponiveis/41/41134/tde-22082007-155253/en.html) | Referência adicional sobre organização social e diapausa reprodutiva da espécie. | Estudo de laboratório e de colônias acompanhadas em condições específicas. |

#### Scaptotrigona bipunctata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Scaptotrigona bipunctata* (Lepeletier, 1836) é uma abelha nativa sem ferrão conhecida principalmente como tubuna. “Tapesuá” também aparece como nome popular. O catálogo Moure aponta o nome tubuna em referências históricas; “canudo” é um nome que pode causar confusão com outras espécies do gênero e não deve ser usado sem esclarecer o nome científico.

Para o Espírito Santo, a revisão do Incaper registra uma coleta feita por Receputi (2015) no Parque Estadual de Itaúnas, em Conceição da Barra, embora observe que a espécie ainda não constava como capixaba no Catálogo Moure. A lei estadual também a inclui na relação administrativa de espécies que ocorrem no estado. O registro de Itaúnas é uma evidência local importante, mas não indica que seja comum ou amplamente distribuída por todo o Espírito Santo.

##### Reconhecimento

Guias de identificação descrevem operárias com cerca de 6 a 7 mm, corpo predominantemente preto ou castanho-escuro e duas faixas claras de pelos na parte final do abdômen, característica que ajuda a diferenciá-la da canudo (*S. postica*), embora a identificação segura exija observar mais caracteres. A entrada de ninho descrita para a tubuna é um tubo curto de cerúmen castanho-avermelhado, aberto como uma corneta. Tamanho e aparência são referências aproximadas, não substituem identificação especializada.

##### Ninho e comportamento

A tubuna nidifica em ocos de árvores e, segundo a revisão estadual, também pode ocupar cavidades artificiais. A entrada descrita tem formato de funil, é feita de cerume escuro e pode ser defendida por guardas. Os favos de cria podem ser horizontais ou helicoidais; há relatos de invólucro e células reais. Referências antigas compiladas pelo Catálogo Moure descrevem ninhos em cavidades de troncos e mencionam defesa, além de visitas a carcaças, excrementos e suor — registros históricos que devem ser apresentados como observações, e não como comportamento constante de toda colônia.

Como outras espécies de *Scaptotrigona*, a tubuna não possui ferrão funcional, mas pode defender o ninho mordiscando e se prendendo a cabelos ou roupas. Um guia de identificação registra também a liberação de um odor semelhante a coco durante o ataque. A ficha deve deixar claro que “sem ferrão” não significa “sem defesa” e recomendar observação sem tocar ou abrir o ninho.

##### Alimentação e polinização

Um estudo de forrageamento no campus da Universidade de São Paulo acompanhou três espécies de *Scaptotrigona* durante um ano e registrou concentração de coleta de pólen e néctar em poucas plantas, com destaque para flores de *Eucalyptus*. Uma referência de análise polínica também lista *Piptadenia gonoacantha*, *Eucalyptus* e *Centella biflora* entre os registros associados à tubuna. São dados de São Paulo e não formam um calendário floral para as colônias de Itaúnas.

Essas visitas e o transporte de pólen indicam participação nas interações de polinização, mas as fontes consultadas não medem contribuição a uma cultura ou resultado de frutificação específico no Espírito Santo. A ficha deve apresentar os exemplos como plantas registradas em estudos, sem chamá-las de preferência universal.

##### Meliponicultura e conservação

Há estudos específicos sobre a composição do mel de tubuna. Uma revisão bibliográfica de 2025 reuniu nove artigos e encontrou variação ampla em umidade, acidez e outros parâmetros, destacando lacunas no conhecimento e a necessidade de ampliar a caracterização. Isso não sustenta uma estimativa única de rendimento nem alegações medicinais. Para a página, basta explicar que a espécie armazena mel e que sua composição varia; evitar promessas de produção ou de benefício à saúde.

O comportamento defensivo e a necessidade de identificar corretamente a espécie, especialmente diante da semelhança com outras *Scaptotrigona*, tornam inadequada uma recomendação simplificada para iniciantes. Priorizar conservação de árvores com cavidades e observação responsável. As fontes reunidas não fornecem avaliação atual do estado populacional da tubuna no Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registro da coleta em Itaúnas, ressalva sobre o Catálogo Moure, nomes populares e síntese de nidificação. | Revisão bibliográfica; um ponto de coleta não informa abundância ou distribuição estadual. |
| [Lei estadual do Espírito Santo nº 11.077/2019](https://incaper.es.gov.br/Media/PDF/lei11077_a%20cria%C3%A7%C3%A3o%20de%20abelhas%20nativas%20%281%29.pdf) | Inclusão da espécie na relação administrativa estadual. | Lista legal não substitui dados de distribuição, abundância ou conservação. |
| [Catálogo Moure — *Scaptotrigona bipunctata*](https://moure.cria.org.br/catalogue?id=118178&printmode=1) | Nome, fontes históricas sobre ninho, locais de nidificação e comportamento. | Reúne literatura antiga e registros taxonômicos; alguns comportamentos citados são observações históricas. |
| [Guia de Identificação de Abelhas Sem Ferrão — IB/UFRJ](https://ibeasa.org/wp-content/uploads/2021/01/Guia-Identificac%CC%A7a%CC%83o-de-Abelhas-Sem-Ferra%CC%83o.pdf) | Porte, coloração, entrada do ninho, odor defensivo e comparação visual com espécies próximas. | Guia de identificação; não apresenta distribuição ou abundância capixaba. |
| [Imperatriz-Fonseca, Ramalho & Kleinert-Giovannini — forrageamento de *Scaptotrigona*](https://eurekamag.com/research/015/869/015869410.php) | Estudo anual de coleta de pólen e néctar por três espécies do gênero, incluindo *S. bipunctata*. | Pesquisa em área urbana de São Paulo; espécies e ambiente locais limitam extrapolações. |
| [Rodrigues et al. — mel de tubuna, revisão bibliográfica (2025)](https://revistas.ufpr.br/alimentos/article/view/94625) | Síntese de estudos sobre composição físico-química e mineral do mel de *S. bipunctata*. | Revisão identificou apenas nove artigos e destaca lacunas; não define rendimento nem propriedades medicinais. |

#### Scaptotrigona postica — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Scaptotrigona postica* (Latreille, 1807) é uma abelha nativa sem ferrão. A revisão estadual informa que Melo (2023), ao estudar o material-tipo, estabeleceu *Scaptotrigona xanthotricha* Moure, 1950 como sinônimo júnior de *S. postica*. Assim, o nome válido hoje para a abelha chamada mandaguari-amarela em fontes capixabas mais antigas é *S. postica*. “Mandaguari-amarela”, “trombeta”, “tujumirim”, “mandagoari” e “abelha-fedente” são nomes populares registrados; como “mandaguari” também é usado para outras espécies, manter o nome científico visível é essencial.

A revisão do Incaper cita registros capixabas publicados sob o nome antigo *S. xanthotricha*: Alfredo Chaves, Iconha, Linhares, Pancas, Santa Teresa e Sooretama. Considerando a sinonímia proposta em 2023, esses registros passam a ser referidos aqui como *S. postica*. O estudo taxonômico reconhece a espécie na Mata Atlântica do leste do Brasil, de Salvador, Bahia, ao litoral do Paraná, com extensão interiorana em Minas Gerais pelas bacias dos rios Doce e Paraíba do Sul. Registros antigos identificados como *S. postica* em outras regiões precisam ser considerados com cautela, pois o nome foi historicamente aplicado a mais de uma forma.

##### Reconhecimento

Guias de identificação descrevem a mandaguari-amarela com cerca de 6 mm, corpo castanho-escuro, abdômen com pelos amarelos em faixas e asas amarronzadas. A revisão do material-tipo confirmou que as diferenças de cor entre os exemplares chamados *S. xanthotricha* e o tipo de *S. postica* não justificam mantê-los como espécies separadas. A aparência pode variar; identificação por fotografia isolada não é suficiente para distinguir com segurança as espécies próximas do gênero.

##### Ninho e comportamento

É generalista na escolha da cavidade: há registros em ocos de árvores e em cavidades artificiais. A entrada descrita em fontes capixabas é um funil ou corneta de cerume claro, com cerca de 3 a 10 cm de comprimento e até aproximadamente 20 abelhas guardas. Relatos também descrevem favos horizontais sobrepostos, invólucro e numerosos potes ovais de alimento. Essas descrições se apoiam em estudos e observações de colônias; a forma e o tamanho da entrada podem variar.

Como outras *Scaptotrigona*, não tem ferrão funcional, mas defende o ninho com mordidas e pode se enroscar em cabelos e roupas. “Sem ferrão” não significa ausência de defesa. A ficha deve orientar a observação à distância, sem abrir ou tocar a colônia.

##### Alimentação e polinização

Uma pesquisa com análise de DNA do pólen e do mel de ninhos no Cerrado encontrou uma dieta floral ampla para *S. postica*. O trabalho identificou, em média, dezenas de espécies vegetais nas amostras de pólen e mel por espécie de abelha e registrou entre as famílias frequentes Myrtaceae, Asteraceae, Euphorbiaceae, Melastomataceae e Malpighiaceae. O estudo também encontrou fontes arbóreas em áreas de floresta, algumas distantes dos ninhos. Esses resultados mostram diversidade de recursos na reserva estudada no Distrito Federal, não uma lista de pasto para o Espírito Santo.

O uso de pólen e néctar de várias plantas é compatível com um papel de polinizadora, mas as fontes consultadas não medem a contribuição específica da população capixaba para uma cultura ou espécie vegetal. Evitar apresentar a abelha como polinizadora comprovada de uma cultura local sem estudo direto.

##### Meliponicultura e conservação

Há referências a ninhos em cavidades artificiais e a estudos com colônias manejadas, mas não encontrei dados locais robustos de produção para estimar rendimento capixaba. A espécie não deve ser apresentada como automaticamente fácil para iniciantes: a defesa pode tornar a inspeção desconfortável, e nomes antigos podem levar à identificação errada. Preservar árvores com ocos e outras cavidades naturais e não retirar colônias da natureza são recomendações apropriadas. As fontes reunidas não avaliam tendência populacional ou risco de extinção no Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Melo — material-tipo de *Melipona postica* e sinonímia de *S. xanthotricha* (2023)](https://doi.org/10.1590/1806-9665-RBENT-2023-0060) | Reavaliação taxonômica, descrição do tipo, sinonímia e distribuição da espécie na Mata Atlântica. | Estudo taxonômico; também ressalta que identificações históricas de *S. postica* podem envolver espécies diferentes. |
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registros estaduais feitos sob o nome *S. xanthotricha*, nomes populares e resumo da nidificação. | Publicado antes ou durante a consolidação da sinonímia; os municípios são listados sob o nome antigo. |
| [Contrasting patterns of foraging behavior in Neotropical stingless bees (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10475120/) | Metabarcoding de pólen e mel, amplitude dos recursos florais e famílias de plantas encontradas para *S. postica*. | Colônias estudadas no Cerrado do Distrito Federal; flora e paisagem diferem das capixabas. |
| [Guia de Abelhas Paulistas — mandaguari-amarela](https://smastr16.blob.core.windows.net/portaleducacaoambiental/sites/201/2023/06/mandaguari-amarela.pdf) | Nome popular, tamanho aproximado, aspecto, comportamento e exemplos de plantas citadas como recursos de polinização. | Material educativo paulista publicado com o nome *S. xanthotricha* antes de a sinonímia ser amplamente refletida nas bases. |

#### Scaptotrigona silviae — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, depois de resolver as pendências de distribuição e identidade taxonômica.**

##### Identidade, nome popular e ocorrência no Espírito Santo

*Scaptotrigona silviae* Engel, 2022 foi descrita como uma espécie do grupo *tubiba* de *Scaptotrigona*. A descrição e a revisão do gênero apontam uma abelha do leste e sudeste do Brasil. Não encontrei nome popular exclusivo e confiável para a espécie; nomes como tubiba, tubi e tapissuá são usados para mais de uma abelha e não devem ser atribuídos a ela sem qualificação.

Sua situação taxonômica ainda pede cautela. Engel observou que *S. marialiceae* Laroca & Almeida, 2015, descrita do Paraná, pode ser um nome mais antigo para a mesma espécie. A revisão do Incaper também considera possível essa sinonímia, mas informa que não teve acesso ao material-tipo; um estudo posterior sobre o grupo manteve *S. silviae* e *S. marialiceae* separadas provisoriamente até novos estudos. Portanto, o guia registra a questão como hipótese em aberto, não como sinonímia resolvida.

Também não encontrei um município capixaba publicado com identificação confirmada de *S. silviae*. A revisão estadual registra que abelhas antes chamadas *S. tubiba* podem corresponder a *S. silviae* ou talvez a *S. marialiceae*, mas sem conseguir fechar essa atribuição. Não devemos converter esses registros incertos em ocorrência confirmada no Espírito Santo nem atribuir automaticamente a espécie os dados antigos de *S. tubiba*.

##### Reconhecimento

O trabalho que descreveu *S. silviae* a incluiu no grupo *tubiba*, caracterizado por cerdas curtas e esparsas na cabeça e no tórax. Uma comparação técnica posterior de exemplares identificados como *S. cf. silviae* observa corpo escuro, sem manchas amarelas na face, pontuação densa e asas enfumaçadas, além de caracteres microscópicos usados para separá-la de *S. tubiba*. Como os exemplares foram identificados com “cf.” (afinidade provável, não confirmação plena) e o grupo ainda está em revisão, esses traços não devem virar uma descrição visual definitiva da espécie no site.

##### Ninho, comportamento e alimentação

Não localizei descrição de ninho ou estudo de comportamento e dieta que possa ser atribuído com segurança a *S. silviae*. Parte da literatura antiga atribuía observações a *S. tubiba*, mas, após a divisão taxonômica recente do grupo, esses dados precisam ser reavaliados antes de serem reaproveitados. A página deve informar essa lacuna em vez de copiar para a espécie padrões conhecidos apenas para o gênero *Scaptotrigona*.

##### Meliponicultura e conservação

As fontes consultadas não sustentam recomendações de criação, estimativas de produção de mel, calendário floral ou avaliação de risco populacional específica para *S. silviae*. A ficha pública deve aguardar confirmação de identificação e distribuição; até lá, o dossiê registra a espécie como tema de pesquisa taxonômica, sem orientar coleta ou manejo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Engel — espécies de cerdas curtas do grupo *tubiba*, incluindo a descrição de *S. silviae* (2022)](https://doi.org/10.31184/M00138908.1581.4087) | Origem da espécie, grupo taxonômico e critérios de identificação. | Artigo taxonômico; não fornece uma história natural completa ou avaliação de abundância. |
| [Engel — classificação infragenérica de *Scaptotrigona* (2022)](https://journals.ku.edu/melittology/article/download/17013/15319/41124) | Aponta que *S. marialiceae* pode ser sinônimo sênior de *S. silviae*. | A própria formulação é uma possibilidade que necessita revisão, não uma sinonímia concluída. |
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registra a incerteza envolvendo *S. tubiba*, *S. silviae* e *S. marialiceae*. | Autores não tiveram acesso ao material-tipo de *S. silviae* para confirmar a hipótese. |
| [Jung-Dias — revisão e tratamento conservador do grupo *tubiba* (2023)](https://repositorio.uergs.edu.br/xmlui/bitstream/handle/123456789/3710/_carlos_h_jung_dias.pdf?isAllowed=y&sequence=-1) | Explica a proposta de sinonímia possível e mantém as espécies separadas provisoriamente. | Trabalho acadêmico; destaca que novos estudos são necessários para resolver o grupo. |
| [Nogueira — Overview of Stingless Bees in Brazil (2023)](https://www.entomobrasilis.org/index.php/ebras/article/download/e1041/1543) | Compilação de distribuição estadual reportada para *S. silviae*. | Compilação nacional, sem confirmação de ocorrência no Espírito Santo nos estados listados. |

#### Scaura atlantica — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nome popular e ocorrência no Espírito Santo

*Scaura atlantica* Melo, 2004 é uma abelha sem ferrão nativa e exclusiva do Brasil. Não encontrei um nome popular exclusivo bem estabelecido; para a ficha, o mais claro é usar o nome científico sem inventar um nome comum.

A espécie tem distribuição restrita à Mata Atlântica do sul da Bahia e norte do Espírito Santo, com registros também na bacia do rio Jequitinhonha, em Minas Gerais. A revisão estadual cita no Espírito Santo Conceição da Barra e São Roque do Canaã. Esses registros pontuais devem ser preservados como tais, sem sugerir ocorrência em todo o estado.

##### Reconhecimento

A descrição original a distingue de *Scaura latitarsis* por ser maior e mais escura, além de caracteres microscópicos da fronte e da perna traseira. Como essas diferenças diagnósticas são técnicas, a ficha pode apresentá-la como uma abelha pequena e escura do gênero *Scaura*, mas não deve prometer identificação segura por uma foto comum ou por uma única característica visível.

##### Ninho e comportamento

Uma característica marcante é nidificar dentro de termiteiros arbóreos ativos do gênero *Nasutitermes*. A entrada do ninho da abelha foi descrita como um tubo reto e aproximadamente cilíndrico, com a abertura levemente inclinada para cima; a cor pode variar do cerume mais claro a tons amarelados. A arquitetura de cria é compacta, com organização descrita como compacto-horizontal. Os detalhes conhecidos vêm de ninhos observados e de revisões do gênero, não de um levantamento amplo de colônias capixabas.

Um artigo de revisão sobre a biologia de *Scaura* descreve, para o gênero, baixa defesa quando o ninho é perturbado e sugere que a proteção e o isolamento do abrigo — como o cupinzeiro — sejam importantes. Há também um relato de uma colônia identificada como *S. atlantica* que não reagiu à abertura e ao manejo, mas esse registro é anedótico e não garante que toda colônia se comporte assim. Não tocar no termiteiro nem tentar abrir ou remover o ninho.

##### Alimentação e polinização

Não localizei um calendário floral ou estudo de dieta específico de *S. atlantica*. Há trabalhos sobre armazenamento de pólen e coleta em espécies do gênero *Scaura*, mas os resultados não permitem afirmar quais plantas são importantes para esta espécie. A ficha deve ficar nesse limite e evitar atribuir a ela plantas visitadas por *Scaura* de outras regiões ou espécies.

##### Meliponicultura e conservação

Não encontrei base para recomendar criação, estimar produção de mel ou avaliar a facilidade da espécie em caixas. Como a nidificação conhecida depende de um abrigo construído por cupins ativos e a distribuição é restrita, a orientação de conservação deve ser não destruir termiteiros arbóreos e preservar a floresta e as cavidades naturais. Uma classificação de ameaça registrada para outro estado não deve ser apresentada como avaliação específica das populações capixabas.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Melo & Costa — descrição de *Scaura atlantica* (2004)](https://doi.org/10.11646/zootaxa.544.1.1) | Descrição taxonômica e caracteres que a distinguem de espécies próximas. | Artigo descreve a espécie e não oferece uma história natural completa. |
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Municípios capixabas, distribuição restrita e nidificação em *Nasutitermes* ativos. | Revisão bibliográfica; registros locais não medem abundância ou tendência populacional. |
| [Nogueira et al. — notas sobre a biologia de *Scaura* (2021)](https://doi.org/10.1080/00218839.2021.1940743) | Comparação entre arquitetura dos ninhos e síntese sobre comportamento defensivo no gênero. | Resultados de gênero não são necessariamente iguais em cada espécie; dados de *S. atlantica* são escassos. |
| [Nogueira — estudo de biologia e nidificação de *Scaura* (dissertação, INPA)](https://w2files.solucaoatrio.net.br/atrio/inpa-ent_upl/THESIS/101/dissertao_david_nogueira_final_20160915123504516.pdf) | Descrição do tubo de entrada e observação de uma colônia de *S. atlantica*. | Relato de uma colônia e informação de comportamento de fonte pessoal; não generalizar para todas as populações. |
| [Melo & Costa — registros de distribuição compilados no estudo de *Scaura*](https://periodicos.uefs.br/index.php/sociobiology/article/download/699/584/3702) | Confirma a distribuição estadual compilada de BA, ES e MG. | Compilação de registros, não levantamento de abundância recente. |

#### Schwarziana quadripunctata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Schwarziana quadripunctata* (Lepeletier, 1836) é uma abelha nativa sem ferrão, conhecida como abelha-do-chão, guiruçu ou iruçu-da-terra, entre outros nomes regionais como abelha-mulata, mulatinha e papa-terra. “Abelha-do-chão” é um nome explicativo, mas também pode ser usado para outras espécies que fazem ninho subterrâneo; a ficha deve sempre trazer o nome científico.

A revisão do Incaper registra a espécie em Santa Teresa e a inclui em uma distribuição brasileira ampla, do Nordeste ao Sul. Estudos genéticos e morfométricos também analisaram exemplares de várias regiões do Brasil e encontraram variação entre populações. O registro capixaba é localizado e não indica que a espécie esteja presente em todos os ambientes do estado.

##### Reconhecimento

Operárias medem aproximadamente 6 a 7,5 mm. O corpo é escuro, e a entrada elevada de terra no solo é um indício útil de ninho; a identificação da abelha, no entanto, exige observar caracteres técnicos. A espécie se parece com outras *Schwarziana*, e estudos apontam variação geográfica dentro de *S. quadripunctata*. Uma fotografia isolada não basta para fechar a identificação.

##### Ninho e comportamento

É uma abelha de ninho subterrâneo. Estudos descrevem uma pequena entrada arredondada e elevada, feita de terra, ligada por um túnel estreito e sinuoso a uma câmara de cria que pode ficar bastante profunda. Em ninhos estudados na região de Cotia, São Paulo, a câmara continha de cinco a oito favos horizontais, com os mais novos no alto, e potes de alimento ao redor. A literatura cita profundidades de aproximadamente 0,3 a 3 metros; esse intervalo vem de registros publicados e não deve ser tomado como medida fixa para todo ninho.

Em um estudo de colônias, estimou-se de 800 a 2.500 operárias, além de machos e, por vezes, algumas rainhas virgens. A organização da postura é complexa: rainha e operárias interagem durante o aprovisionamento das células, e há estudos sobre a participação de operárias na produção de machos. Esses dados descrevem colônias e observações de pesquisa, não uma contagem garantida para qualquer ninho silvestre.

##### Alimentação e polinização

Um estudo de recursos polínicos amostrou operárias em plantios comerciais de café nos estados do Espírito Santo, Rio de Janeiro e Minas Gerais. Foram identificados 78 tipos polínicos de 23 famílias; os pólens de *Coffea arabica* e *C. canephora* somaram 92% das amostras durante as floradas avaliadas. Também houve coleta de outras plantas, incluindo registros de *Cestrum*, Fabaceae, *Solanum* e *Chamaecrista*. O resultado mostra constância na coleta de pólen de café naquele período e a importância de recursos variados no entorno dos plantios.

O estudo caracteriza a espécie como potencial polinizadora do cafeeiro, mas a presença de pólen nas operárias não é, sozinha, uma medição do efeito das abelhas na frutificação ou produtividade. Os dados referem-se às áreas e às épocas amostradas; não são um calendário floral completo para todo o Espírito Santo.

##### Meliponicultura e conservação

O hábito subterrâneo e a profundidade do ninho tornam a localização, observação e transferência delicadas. Não recomendo abrir o solo, escavar uma entrada ou retirar uma colônia; isso pode destruir a câmara e os favos. A ficha deve orientar preservar o solo e a vegetação do entorno e acionar pessoas habilitadas se houver risco de dano ao ninho. As fontes consultadas não trazem uma avaliação de risco ou tendência populacional específica para o Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Registro capixaba em Santa Teresa e compilação dos nomes populares e distribuição. | Revisão de literatura; não estima abundância local. |
| [Oi et al. — variação genética e morfométrica de *Schwarziana* (2022)](https://doi.org/10.1007/s00040-022-00878-0) | Porte, hábito de nidificação subterrânea e diferenças entre populações e espécies próximas. | Estudo comparativo de exemplares de diversos pontos; caracteres técnicos não são guia de identificação por foto. |
| [Tóth et al. — produção de machos e interações na colônia (2003)](https://strassmannandquellerlab.com/wp-content/uploads/2011/07/tothschwarziana.pdf) | Profundidade e arquitetura de ninhos estudados, tamanho de colônia e processo de postura. | Ninhos e observações estudados em Cotia, São Paulo; não devem ser generalizados como medidas fixas para o Espírito Santo. |
| [Silva et al. — fontes de pólen de *S. quadripunctata* em áreas de café (2024)](https://doi.org/10.1080/01916122.2023.2301441) | Estudo com amostras de operárias em cafezais de ES, RJ e MG; composição do pólen coletado. | Amostragem associada à floração do café; não mede diretamente aumento de frutificação ou produção. |
| [Imperatriz-Fonseca — observações comportamentais de *S. quadripunctata* (1973)](https://revistas.usp.br/bzbm/article/download/121366/118285) | Observações históricas sobre atividade de rainhas e machos em uma colônia. | Relato comportamental antigo e localizado; não descreve a frequência desses comportamentos em todas as colônias. |

#### Tetragona clavipes — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Tetragona clavipes* (Fabricius, 1804) é uma abelha nativa sem ferrão conhecida principalmente como borá; vorá também é um nome comum. Outras fontes registram jataí-gigante, vamos-embora, cola-cola e nomes indígenas. Para o catálogo do projeto, “borá” é o nome mais direto e a ficha deve manter o nome científico para evitar confusão com outras espécies chamadas borá.

O Incaper registra a espécie no Espírito Santo e cita Santa Teresa. A revisão também aponta uma divergência histórica: algumas listas incluem o estado, enquanto Pedro (2014) indicava ocorrência apenas em Roraima. Uma revisão do grupo publicada em 2022 restabeleceu *T. elongata* e *T. dissecta* como sinônimos de *T. clavipes*, após Pedro (2014) tê-las separado. Assim, registros mais antigos podem usar nomes diferentes, e a ficha deve seguir a revisão taxonômica de 2022 sem tratar todas as listas anteriores como equivalentes.

##### Reconhecimento

O Incaper cita operárias com cerca de 6,7 mm e tegumento predominantemente escuro, com algumas áreas amarelas na face. A espécie pertence a um grupo com espécies próximas de identificação técnica; guias taxonômicos utilizam detalhes de asas, pernas e pilosidade. A aparência geral serve como apresentação, mas não como identificação definitiva de uma abelha fotografada à distância.

##### Ninho e comportamento

Borás nidificam em cavidades preexistentes, especialmente ocos de árvores, e também podem ocupar cavidades artificiais. A entrada é relativamente larga, construída com própolis endurecida e sem o formato de trombeta típico de algumas outras abelhas sem ferrão. Relatos registram favos de cria geralmente helicoidais, células reais, invólucro de cerume e potes de alimento que podem chegar a cerca de 3 cm. Em um estudo de ninhos em Mato Grosso, as colônias eram populosas e a entrada era larga e pouco projetada; outros estudos mediram ninhos em São Paulo. São descrições de colônias específicas, podendo haver variação na entrada.

A espécie pode ser defensiva: observações descrevem operárias mordendo e voando ao redor dos olhos e das orelhas quando o ninho é perturbado. Há também registros de deposição de própolis sobre pessoas que inspecionam colônias. Mesmo sem ferrão funcional, não deve ser tocada nem ter o ninho aberto sem conhecimento e proteção adequados.

##### Alimentação e polinização

Estudos em diferentes regiões registram borás em plantas como urucum (*Bixa orellana*), abacateiro (*Persea americana*), *Piper hispidinervum*, lichia (*Litchi chinensis*), além de espécies de *Citrus*, girassol, pequi e outras plantas nativas. Uma pesquisa na Amazônia também registrou indivíduos sobre carcaça de peixe seco, comportamento oportunista observado naquele local. Essa variedade indica que os recursos utilizados dependem da paisagem e da disponibilidade local; os exemplos não formam um calendário floral para Santa Teresa ou para todo o Espírito Santo.

A visita a flores e o transporte de pólen apontam potencial de polinização, mas a presença da abelha em uma flor não prova, por si só, aumento de frutificação. Não atribuir eficácia em uma cultura capixaba sem estudo de polinização que meça esse resultado.

##### Meliponicultura e conservação

Há literatura sobre criação e arquitetura dos ninhos, mas os dados encontrados não estabelecem rendimento médio de mel para o Espírito Santo. Uma fonte descreve o mel como ácido e avaliações culturais regionais também registram esse sabor; qualidade e composição variam com os recursos e as condições locais, portanto não prometer sabor ou volume fixos.

As colônias podem ser populosas e defensivas, e o arranjo de potes pode dificultar inspeção e extração. A ficha deve evitar instruções simplificadas de manejo ou recomendar a espécie automaticamente a iniciantes. Proteger árvores com ocos e observar sem perturbar o ninho são orientações adequadas. Não localizei avaliação de risco populacional específica para o Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Nome borá, registro em Santa Teresa, porte, aparência e ressalva sobre as listas de distribuição. | Revisão bibliográfica; registra divergências entre compilações de estados. |
| [Nogueira, Oliveira & Oliveira — revisão do grupo *Tetragona clavipes* (2022)](https://doi.org/10.11646/zootaxa.5119.1.1) | Chave de identificação e decisão taxonômica de sinonimizar *T. elongata* e *T. dissecta* sob *T. clavipes*. | Revisão morfológica do grupo; registros históricos sob nomes anteriores precisam ser interpretados com atenção. |
| [Duarte, Souza & Soares — arquitetura do ninho de *T. clavipes* (2016)](https://doi.org/10.13102/sociobiology.v63i2.1019) | Arquitetura, medidas de favos e potes e plantas visitadas descritas na literatura. | Estudo de colônias de Ribeirão Preto, São Paulo; não representa sozinho todas as populações. |
| [Santos & Antonini — conhecimento tradicional sobre abelhas sem ferrão (2008)](https://doi.org/10.1186/1746-4269-4-19) | Observações de ninho, potes, comportamento defensivo e sabor do mel em Mato Grosso. | Observações locais e etnoecológicas; o comportamento e o sabor não são universais. |
| [Oliveira et al. — Guia ilustrado das abelhas das reservas Amanã e Mamirauá (2013)](https://www.bibliotecaagptea.org.br/zootecnia/apicultura/livros/GUIA%20ILUSTRADO%20DAS%20ABELHAS%20SEM%20FERRAO%20DAS%20RESERVAS%20AMANA%20E%20MAMIRAUA%20AMAZONAS.pdf) | Registros de plantas visitadas, horário de atividade e observação sobre coleta em carcaça na Amazônia. | Dados de Amazonas, não um levantamento floral do Espírito Santo. |
| [Laboratório de Abelhas da USP — *Tetragona clavipes*](https://beesp.ib.usp.br/tetragona_clavipes.htm) | Síntese de nomes, distribuição, entrada, favos, potes e defesa. | Base didática apoiada em referências anteriores à revisão taxonômica de 2022. |

#### Trigona branneri — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigona branneri* Cockerell, 1912 é uma abelha nativa sem ferrão. A revisão estadual reúne diversos nomes populares — guaxupé, abelha-corta-cabelo, arapuá, irapuá, pegon, topoé-negra e nomes indígenas —, mas eles também são usados para outras abelhas. Não encontrei um nome comum exclusivo e consistente; por isso, o nome científico deve ser o principal na futura ficha.

As compilações nacionais citadas pelo Incaper listam estados da Amazônia e do Brasil Central, sem incluir o Espírito Santo; porém, Nemésio, Santos Júnior e Buys (2016) registraram a espécie na Reserva Natural Vale, em Sooretama. Esse registro local é importante, embora não demonstre que seja comum ou amplamente distribuída no estado. A revisão estadual ainda observa que a espécie não constava como capixaba no Catálogo Moure.

##### Reconhecimento

A descrição original informa operárias de cerca de 6,5 mm, com abdômen preto e brilhante, asas claras levemente enfumaçadas e pernas posteriores pretas. A revisão estadual também descreve o tegumento como predominantemente preto e aponta caracteres das asas e microcerdas usados em identificação técnica. As diferenças entre espécies próximas de *Trigona* são sutis; não é adequado confirmar a espécie somente por uma foto comum.

##### Ninho e comportamento

Um levantamento de ninhos no cerrado maranhense encontrou *T. branneri* construindo ninhos aéreos sobre galhos, apoiados em forquilhas. No conjunto de ninhos observado nesse estudo, as entradas da espécie ficaram em média a 11,6 m do solo. Essa altura e o tipo de substrato são registros de uma área de estudo e não devem ser tratados como medidas fixas para Sooretama.

Não localizei uma descrição capixaba da cavidade, dos favos ou da população da colônia. A espécie pode disputar recursos de forma vigorosa em alguns contextos: observações no Parque Nacional das Emas, em Goiás, registraram operárias buscando exsudato em colônias de cigarrinhas e afastando visitantes próximos. Isso descreve uma interação alimentar localizada, não garante a mesma reação em todos os ninhos.

##### Alimentação e polinização

Além de recursos florais, há registros específicos de *T. branneri* consumindo exsudatos açucarados. Um estudo em Goiás documentou operárias coletando honeydew liberado por ninfas e adultos da cigarrinha *Aethalion reticulatum* sobre pata-de-vaca (*Bauhinia forficata*). Outro trabalho registrou visita às gomas exsudadas por *Terminalia argentea*, com visitas em grupo e deslocamento de outros visitantes.

Em flores de castanheira-da-amazônia (*Bertholletia excelsa*), no Amazonas, o estudo classificou a forma de acesso ao pólen por *T. branneri* como “roubo” de recurso. Isso não comprova polinização efetiva da castanheira; portanto, não devemos apresentar a espécie como polinizadora dessa cultura com base nesse estudo. Não encontrei calendário floral nem estudos de polinização de *T. branneri* no Espírito Santo.

##### Meliponicultura e conservação

As fontes consultadas oferecem poucos dados de criação, volume ou composição do mel e não permitem recomendá-la como espécie produtiva ou para iniciantes. A localização de ninhos altos em árvores e a escassez de informações locais reforçam uma orientação simples: não derrubar galhos nem tentar abrir ninhos; preservar árvores e cavidades que possam abrigar colônias. Não encontrei avaliação de risco populacional específica para as populações de Sooretama.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5025/1/Incaper-em-Revista-v10-jan-dez2024.pdf) | Registra amostragem na Reserva Natural Vale, Sooretama, nomes populares, aparência e dados de nidificação compilados. | Revisão; os registros estaduais e as listas nacionais têm diferenças. |
| [Cockerell — descrição original de *Trigona branneri* (1912)](https://scispace.com/pdf/new-bees-from-brazil-1gnx2g7aee.pdf) | Localidade-tipo em Manaus e medidas e caracteres da operária. | Descrição taxonômica original, sem informação moderna de ecologia local. |
| [Serra et al. — abundância e locais de nidificação de meliponíneos no cerrado do Maranhão (2009)](https://www.scielo.br/j/isz/a/Qrw9mByXKMcWXGBf8yRF9kx/?lang=pt) | Ninhos aéreos em forquilhas e altura média da entrada observada para *T. branneri*. | Dados de cerrado maranhense; não correspondem a ninhos estudados em Sooretama. |
| [Baronio et al. — coleta de honeydew de *Aethalion reticulatum* (2012)](https://www.academia.edu/129341196/Trigona_branneri_Hymenoptera_Apidae_as_a_Collector_of_Honeydew_from_Aethalion_reticulatum_Hemiptera_Aethalionidae_on_Bauhinia_forficata_Fabaceae_Caesalpinoideae_in_a_Brazilian_Savanna) | Observa coleta de exsudato de cigarrinhas em pata-de-vaca e interação com outros visitantes. | Observações de quatro dias, em uma planta e um local no Parque Nacional das Emas, Goiás. |
| [Boff, Graciolli, Boaretto & Marques — visitantes de gomas de *Terminalia argentea* (2008)](https://www.scielo.br/scielo.php?pid=S0085-56262008000300025&script=sci_arttext) | Registra visitas em grupo de *T. branneri* às gomas exsudadas por *T. argentea*. | Observação de uma interação em local e período específicos; não fornece calendário floral. |
| [Santos & Absy — interação de abelhas sem ferrão com flores de castanheira (2010)](https://doi.org/10.1590/S1519-566X2010000600002) | Relata acesso oportunista ao pólen de castanheira por *T. branneri*. | O estudo classifica a estratégia como roubo de pólen, não demonstra polinização efetiva pela espécie. |

#### Trigona braueri — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigona braueri* Friese, 1900 é uma abelha nativa sem ferrão, registrada no Brasil e no Espírito Santo. A revisão estadual documenta ocorrências em Santa Teresa e Sooretama. O nome popular usado no catálogo, mel-de-cachorro, aparece junto de “vaca”, “abelha-de-cachorro” e “abelha-cachorro” em fontes taxonômicas; como esses nomes também podem designar outras abelhas, convém manter o nome científico em destaque.

A revisão alerta que alguns registros antigos identificaram a espécie como *Trigona fulviventris*. Assim, a presença em listas históricas pode refletir identificação corrigida posteriormente. Os registros capixabas confirmam ocorrência nesses municípios, mas não permitem afirmar que seja comum em todo o estado.

##### Reconhecimento

O tegumento é predominantemente preto, com o metassoma (abdômen) amarelado. Pode ser confundida com *T. guianae*: ambas compartilham caracteres da mandíbula e do labro, enquanto a coloração do metassoma ajuda a distingui-las — amarelado em *T. braueri* e enegrecido a castanho-avermelhado em *T. guianae*. A confirmação exige observar caracteres morfológicos; uma fotografia casual pode não bastar.

##### Ninho e comportamento

A revisão do Incaper informa que não há dados disponíveis sobre a arquitetura do ninho nem sobre a defesa do ninho para esta espécie. Não devemos preencher essa lacuna com descrições genéricas de outras espécies de *Trigona* ou com relatos etnoecológicos que agrupam *T. braueri* com outra espécie. Até que surjam estudos específicos, a ficha deve dizer claramente que esses aspectos são pouco conhecidos.

##### Alimentação e polinização

Estudos no Sudeste registraram *T. braueri* visitando flores. Em flores do cacto epífito *Rhipsalis neves-armondii*, no Parque Nacional da Serra dos Órgãos, foi uma visitante frequente e tocou anteras e estigma nas visitas observadas; os autores a consideraram potencialmente eficaz na polinização daquela planta. Em *Psychotria nuda*, a maioria das visitas foi ilegítima, embora a abelha ocasionalmente tenha tocado estruturas reprodutivas. Esses resultados mostram que a função pode depender da flor e do comportamento de visita, não sustentando uma afirmação geral sobre polinização de culturas.

Não localizei calendário de plantas visitadas nem levantamento de recursos alimentares específico para populações capixabas.

##### Meliponicultura e conservação

As fontes consultadas não trazem recomendações confiáveis de criação, produtividade ou composição do mel para *T. braueri*. Os nomes populares associados a “mel-de-cachorro” não bastam para afirmar características de sabor ou segurança do produto desta espécie. Por ora, não a recomendar como espécie para iniciantes ou produção de mel. Preservar os ninhos e as árvores com cavidades é uma orientação prudente; não encontrei avaliação local de risco populacional.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Registros em Santa Teresa e Sooretama, nomes populares, distinção de *T. guianae* e lacuna sobre ninho e defesa. | Revisão bibliográfica estadual; registra confusão histórica com *T. fulviventris*. |
| [Functional specialization and phenotypic generalization in the pollination system of *Rhipsalis neves-armondii* (2018)](https://www.scielo.br/j/abb/a/YjbWb7YQKw6q5ktKScyxKJP/?lang=en) | Frequência de visitas e contato de *T. braueri* com anteras e estigma do cacto. | Estudo de uma planta e local; não demonstra serviços de polinização em cultivos nem no Espírito Santo. |
| [Estudo sobre o sistema de polinização de *Psychotria nuda*](https://new.scielo.br/j/abb/a/nDDvfPnzdRn3Zg9Tn63krcJ/?ilang=pt_BR&lang=en) | Registra visitas majoritariamente ilegítimas e contato ocasional com estruturas reprodutivas. | Observação no Parque Nacional da Serra dos Órgãos; comportamento depende da interação com essa flor. |

#### Trigona hyalinata — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigona hyalinata* (Lepeletier, 1836) é uma abelha nativa sem ferrão. A revisão estadual registra a espécie em Santa Teresa, Linhares e Sooretama. Entre os nomes populares estão xupé, guaxupé, irapuã, abelha-brava, arapuá e timba-preta. Como alguns nomes são compartilhados com outras espécies, manteremos *T. hyalinata* como identificação principal.

As listas nacionais consultadas divergem quanto à distribuição nos estados; a revisão do Incaper atualiza os registros com fontes recentes e inclui o Espírito Santo. Os municípios citados comprovam ocorrência capixaba, mas não permitem inferir abundância ou presença em todo o estado.

##### Reconhecimento

A revisão descreve asas transparentes (hialinas) na metade apical e características do escapo — o primeiro segmento longo da antena —: face inferior avermelhada e cerdas relativamente compridas, de comprimento próximo ao diâmetro do próprio escapo. Esses caracteres são úteis para identificação técnica; não confiar apenas na cor geral ou em uma fotografia distante para distingui-la de outras *Trigona*.

##### Ninho e comportamento

Há registros de ninhos externos fixados em árvores, com envoltório de partículas vegetais semelhante a papelão. Esse formato é diferente de simplesmente ocupar um oco de árvore. Estudos de campo fora do Espírito Santo também encontraram ninhos em paredões de pedra, parcialmente expostos; os locais e substratos variam e não devem ser tratados como regra para as populações capixabas.

Estudos relatam defesa vigorosa e competição por recursos florais. Um trabalho sobre abóboras observou forrageamento em grupo e exclusão de outras abelhas das flores ocupadas. Não aproximar-se nem abrir ninhos para inspeção: essa não é uma espécie para observação sem distância adequada.

##### Alimentação e polinização

*T. hyalinata* coleta recursos em flores, mas o efeito sobre a polinização depende da planta. Em abobrinhas (*Cucurbita pepo*) no Distrito Federal, uma dissertação a incluiu entre os polinizadores importantes com base na frequência e no comportamento de visita nas propriedades estudadas. Em *Cucurbita moschata*, por outro lado, um estudo classificou-a como polinizadora ocasional: as visitas frequentemente não tocavam as estruturas reprodutivas, e uma visita isolada da espécie não resultou em frutos no experimento.

Assim, podemos dizer que visita flores e pode contribuir para a polinização em determinadas interações, mas não atribuir eficácia universal nem benefício comprovado a uma cultura capixaba específica. Não encontrei calendário floral local para a espécie.

##### Meliponicultura e conservação

As fontes consultadas não sustentam recomendação de *T. hyalinata* para iniciantes ou para produção de mel. A combinação de ninho externo, defesa forte e relatos de pouca adaptação a caixas torna inadequado apresentá-la como espécie de manejo simples. Não atribuir composição ou segurança alimentar do mel sem estudo específico. Preservar ninhos e árvores que os sustentam e manter distância são orientações apropriadas; não localizei avaliação de risco populacional para o Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Municípios capixabas, nomes populares e caracteres de identificação. | Revisão bibliográfica; informa registros, não abundância local. |
| [Camargo & Pedro — Meliponini neotropicais: o gênero *Partamona* (2003)](https://www.scielo.br/j/rbent/a/zGCPJCpjpFVvWtHRPXvCvRw/?format=html) | Descreve ninhos arborícolas externos de *T. hyalinata* com envoltório de partículas vegetais. | Trabalho sobre bionomia de *Partamona* que também sintetiza tipos de ninhos externos de outros gêneros. |
| [Silva et al. — redes planta-visitante em veredas brasileiras (2024)](https://peldvere.unimontes.br/wp-content/uploads/2025/04/5-Silva-et-al.-2024-Individual-based-plant%E2%80%90visitor-networks-in-Brazilian-palm-swamps-under-different-dryness-levels.pdf) | Registra visitas de *T. hyalinata* a *Byrsonima intermedia* em três veredas. | Registro de visitantes em Minas Gerais; não mede eficácia polinizadora. |
| [Torezani — polinização da aboboreira *Cucurbita pepo* no Distrito Federal (2015)](https://repositorio.unb.br/handle/10482/18193) | Observações de comportamento e frequência de visita que incluem *T. hyalinata*. | Dissertação sobre cultivos e período específicos no DF. |
| [Hagler et al. — polinização de *Cucurbita moschata* (2010)](https://pubmed.ncbi.nlm.nih.gov/20498949/) | Distingue a contribuição ocasional de *T. hyalinata* daquela de visitantes mais eficazes. | Estudo de abóbora e condições experimentais próprias; não generalizar a toda cultura. |
| [Instituto de Biociências da USP — ficha de *Trigona hyalinata*](https://beesp.ib.usp.br/trigona_hyalinata.htm) | Fotografias identificadas de operárias e ninho; nomes populares. | A página informa que há poucos dados ecológicos e lista de distribuição antiga e incompleta. |

#### Trigona recursa — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigona recursa* Smith, 1863 é uma abelha sem ferrão chamada de feiticeira em algumas fontes. O nome é pouco padronizado e pode não ser reconhecido em todas as regiões; manter o nome científico em destaque.

A revisão do Incaper registra uma amostragem em Sooretama, mas observa que a espécie não constava no Catálogo Moure como capixaba. Uma revisão taxonômica de 2023 restringiu a distribuição confirmada da espécie no Brasil e alerta que registros antigos, especialmente amazônicos, podem reunir outras espécies semelhantes ainda não descritas. Assim, o registro de Sooretama deve ser tratado como ocorrência histórica a reavaliar, não como comprovação de distribuição estabelecida no Espírito Santo.

##### Reconhecimento

A identificação é técnica e exige comparação morfológica com outras espécies do grupo *Nostotrigona*. A revisão de 2023 apresenta caracteres diagnósticos e material examinado de localidades brasileiras; os nomes populares e uma foto sem detalhe não bastam para confirmar a identificação. A futura ficha deve usar imagem identificada por especialista ou coleção científica.

##### Ninho e comportamento

Estudos associam *T. recursa* a ninhos subterrâneos, inclusive em cavidades relacionadas a cupinzeiros. A revisão de 2023 cita defesa não agressiva do ninho nas observações disponíveis. Isso não deve ser generalizado a todas as colônias ou usado para incentivar escavação: ninhos subterrâneos são difíceis de localizar e podem ser danificados sem intenção.

##### Alimentação e polinização

Há registros de exploração de recursos florais e também de necrofagia facultativa, isto é, uso ocasional de proteína animal. Um estudo específico observou indivíduos alimentando-se de frutos de *Crotalaria micans*. Essa diversidade de recursos não permite presumir o que uma colônia capixaba consome nem afirmar que seu mel seja próprio para consumo. Não encontrei dados de polinização ou calendário floral para o Espírito Santo.

##### Meliponicultura e conservação

As fontes não permitem recomendar a espécie para criação ou produção de mel. Além da identificação e distribuição ainda demandarem revisão, os ninhos subterrâneos tornam inadequada qualquer tentativa de resgate sem equipe especializada. Proteger o solo e as cavidades naturais e não escavar ninhos são orientações prudentes. Não localizei avaliação de risco populacional para o Espírito Santo.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Registra a amostragem em Sooretama e as ressalvas sobre distribuição. | Compilação estadual; o registro local antecede a revisão taxonômica mais recente. |
| [Ribeiro et al. — revisão de *Trigona (Nostotrigona)* do Brasil (2023)](https://doi.org/10.11646/zootaxa.5306.3.3) | Taxonomia, caracteres, distribuição revista, ninhos subterrâneos e comportamento citados para *T. recursa*. | A revisão adverte que identificações anteriores podem incluir espécies distintas. |
| [Santos et al. — consumo de frutos de *Crotalaria micans* por *T. recursa* (2013)](https://doi.org/10.13102/sociobiology.v60i2.210-213) | Observação de recurso não floral utilizado pela espécie. | Relato de uma interação; não caracteriza toda a dieta. |
| [Nascimento et al. — substratos de nidificação de abelhas sem ferrão em remanescente florestal (2012)](https://doi.org/10.1155/2012/370895) | Relata ninhos associados a cupins para *T. recursa*. | Dados de uma área de estudo fora do Espírito Santo. |

#### Trigona spinipes — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigona spinipes* (Fabricius, 1793), conhecida principalmente como arapuá, arapuã ou irapuá, é uma abelha nativa sem ferrão amplamente registrada no Brasil. A revisão estadual documenta ocorrências em numerosos municípios capixabas, entre eles Linhares, Santa Teresa, Sooretama, Domingos Martins, Guarapari e Serra. É importante distinguir o registro amplo no estado da abundância em qualquer local específico.

##### Reconhecimento

É uma abelha escura, de porte pequeno a médio. Guias de identificação destacam as pernas posteriores alaranjadas ou ferrugíneas e a área sedosa nos basitarsos posteriores, caracteres que ajudam a separá-la de abelhas escuras de outros gêneros, como *Scaptotrigona*. Para uma confirmação segura, avaliar também a forma das tíbias e outros caracteres; não identificar apenas pelo nome popular “arapuá”, compartilhado regionalmente.

##### Ninho e comportamento

Constrói ninhos externos, geralmente presos aos ramos e galhos das árvores, com envoltório de fibras vegetais e outros materiais coletados. A revisão estadual descreve entradas curtas, por vezes divididas em aberturas, com muitas guardas; alturas e arquitetura variam entre locais. É uma espécie conhecida por defender o ninho e disputar recursos. Algumas interações em cultivos podem incluir coleta de resina ou fibras de plantas, mas não significam que toda colônia cause danos às plantas.

##### Alimentação e polinização

Visita numerosas plantas para coletar pólen, néctar e resinas e participa da polinização em diferentes sistemas. A eficácia depende da cultura: estudos com abóboras mostram que pode ser visitante frequente, mas o comportamento e o resultado variam entre espécies de *Cucurbita* e condições de estudo. Em interações específicas, operárias podem danificar flores ou partes vegetais ao obter recursos; portanto, evitar chamá-la de “praga” em geral ou de polinizadora universal.

##### Meliponicultura e conservação

Apesar de ser sem ferrão, a defesa intensa, o ninho externo e os relatos sobre qualidade variável dos produtos tornam inadequado apresentá-la como espécie fácil para iniciantes ou fonte previsível de mel. Um estudo recente da Embrapa avaliou aspectos microbiológicos de mel, pólen, resina e estruturas do ninho; resultados de amostras específicas não autorizam uma conclusão universal sobre segurança ou qualidade de todo produto. Não colher mel de ninhos silvestres. Preservar árvores com colônias e reduzir conflitos com plantas cultivadas por manejo do ambiente, não pela destruição do ninho.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Municípios capixabas, nomes, descrição geral e arquitetura da entrada do ninho. | Revisão de registros e literatura; detalhes podem variar entre colônias. |
| [Guia de reconhecimento de abelhas sem ferrão do Rio Grande do Sul (2023)](https://www.agricultura.rs.gov.br/upload/arquivos/202308/24120730-24100830-e-book-guia-de-reconhecimento-de-abelhas-sem-ferrao-do-rio-grande-do-sul-2023-compactado-4.pdf) | Caracteres visíveis que ajudam a distinguir *T. spinipes* de *Scaptotrigona*. | Guia regional; usar em conjunto com identificação taxonômica adequada. |
| [Torezani — polinização da aboboreira *Cucurbita pepo* no Distrito Federal (2015)](https://repositorio.unb.br/handle/10482/18193) | Frequência e comportamento de visitas em cultivos estudados. | Resultados do DF e de um período específico. |
| [Hagler et al. — polinização entomófila de *Cucurbita moschata* (2010)](https://pubmed.ncbi.nlm.nih.gov/20498949/) | Compara a contribuição observada da espécie com outros visitantes. | Interação estudada em uma cultura e condições particulares. |
| [Embrapa — caracterização de produtos e estruturas de ninho de *T. spinipes* (2023)](https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1188878/trigona-spinipes-caracterizacao-bromatologica-do-polen-e-microbiologica-de-produtos-e-estruturas-do-ninho) | Avaliação de amostras de produtos, pólen e partes do ninho. | Estudo de amostras de colônias mantidas na Embrapa Meio-Norte; não generalizar a todo produto. |

#### Trigonisca intermedia — dossiê de pesquisa

**Estado: pesquisa inicial concluída; dossiê registrado no guia. A ficha pública individual fica para uma etapa posterior, junto da revisão de imagem e do modelo das fichas.**

##### Identidade, nomes populares e ocorrência no Espírito Santo

*Trigonisca intermedia* Moure, 1989 é uma pequena abelha sem ferrão brasileira. A revisão do Incaper confirma registro em Santa Teresa. Não encontrei um nome popular consistente nem evidência de que um único nome seja reconhecido em todo o estado; por isso, o catálogo deve privilegiar o nome científico.

##### Reconhecimento

A descrição citada na revisão estadual caracteriza a espécie com cerca de 3 mm e tegumento pardo-escuro. Por ser muito pequena e parecida com outras abelhas diminutas, não é possível assegurar a espécie em fotografias comuns. A identificação precisa dos caracteres taxonômicos e, quando necessário, consulta a especialista.

##### Ninho e comportamento

As fontes consultadas não descrevem com segurança a arquitetura do ninho, o substrato de nidificação ou a defesa de *T. intermedia* em Santa Teresa. Não transferir para ela os dados de ninhos de outras espécies de *Trigonisca*. Essa lacuna deve permanecer explícita até que haja estudo direto.

##### Alimentação e polinização

Um estudo de interações com flores de Malpighiaceae registrou *T. intermedia* entre os visitantes de várias plantas e em diferentes fases de recuperação de uma área de Cerrado. É evidência de visita floral, não uma medida de eficácia de polinização nem um levantamento do pasto no Espírito Santo. Não localizei estudos de dieta ou polinização específicos para as populações capixabas.

##### Meliponicultura e conservação

Não encontrei dados de criação racional, produção ou composição de mel para esta espécie. Como o porte é muito pequeno e faltam informações sobre ninho e necessidades da colônia, não recomendá-la para iniciantes ou produção. Preservar os ambientes naturais onde foi registrada e evitar coletar indivíduos ou ninhos para identificação amadora.

##### Fontes do dossiê

Consultadas em 09/12/2026.

| Fonte | Uso no dossiê | Limite/observação |
|---|---|---|
| [Teixeira et al. — Abelhas sem ferrão do Espírito Santo, Incaper em Revista (2024)](https://biblioteca.incaper.es.gov.br/digital/bitstream/item/5304/1/art9-107-122.pdf) | Registro em Santa Teresa e descrição de porte e coloração. | Revisão estadual; a espécie tem poucas informações ecológicas publicadas. |
| [Moure — espécies novas de *Trigonisca* (2007)](https://www.scielo.br/j/rbent/a/Jf96ftgcz5mfcQBpGNdw5pj/?format=html) | Referência taxonômica do gênero e caracteres que exigem exame especializado. | Não fornece, por si só, história natural detalhada da população capixaba. |
| [Tese sobre diversidade de visitantes florais de Malpighiaceae após distúrbio no Cerrado (2024)](https://teses.usp.br/teses/disponiveis/59/59131/tde-06022024-101729/es.html) | Registra *T. intermedia* como visitante frequente em plantas amostradas. | Estudo no Cerrado paulista; presença floral não comprova eficácia nem dieta completa. |

#### Controle das 40 espécies identificadas na revisão estadual

Esta tabela continua como referência de pesquisa para as 40 espécies da revisão. Os estados abaixo acompanham os dossiês, não a exibição no catálogo visual. Em 08/12/2026, o catálogo público foi reduzido a 22 espécies com fotos identificadas e créditos/licenças conferidos; as 18 restantes deixam de ter cartões individuais até que encontremos imagens adequadas. A seleção ilustrada é uma introdução visual, não uma classificação das espécies mais comuns nem uma lista completa: existem muitas outras abelhas sem ferrão.

Estados: `Pendente` (sem dossiê), `Pesquisa iniciada`, `Conteúdo revisado`, `Ficha publicada`.

| Espécie | Nome popular no catálogo | Estado |
|---|---|---|
| Tetragonisca angustula | Jataí | Pesquisa iniciada |
| Melipona capixaba | Uruçu-capixaba | Pesquisa iniciada |
| Plebeia droryana | Mirim-mosquito | Pesquisa iniciada |
| Cephalotrigona capitata | Mombução (papa-terra) | Pesquisa iniciada |
| Friesella schrottkyi | Mirim-preguiça | Pesquisa iniciada |
| Frieseomelitta dispar | Nome popular não consolidado | Pesquisa iniciada |
| Frieseomelitta meadewaldoi | Moça-branca | Pesquisa iniciada |
| Lestrimelitta ehrhardti | Abelha-limão | Pesquisa iniciada |
| Lestrimelitta rufipes | Iraxim | Pesquisa iniciada |
| Leurotrigona muelleri | Lambe-olhos | Pesquisa iniciada |
| Melipona bicolor | Guaraipo | Pesquisa iniciada |
| Melipona fuliginosa | Uruçu-boi | Pesquisa iniciada |
| Melipona marginata | Manduri | Pesquisa iniciada |
| Melipona mondury | Uruçu-amarela | Pesquisa iniciada |
| Melipona quadrifasciata | Mandaçaia | Pesquisa iniciada |
| Melipona quinquefasciata | Mandaçaia-do-chão | Pesquisa iniciada |
| Nannotrigona testaceicornis | Iraí | Pesquisa iniciada |
| Oxytrigona cagafogo | Caga-fogo | Pesquisa iniciada |
| Paratrigona subnuda | Mirim-sem-brilho | Pesquisa iniciada |
| Partamona ailyae | Nome popular não consolidado | Pesquisa iniciada |
| Partamona criptica | Nome popular não consolidado | Pesquisa iniciada |
| Partamona helleri | Boca-de-sapo | Pesquisa iniciada |
| Partamona sooretamae | Nome popular não consolidado | Pesquisa iniciada |
| Plebeia lucii | Nome popular não consolidado | Pesquisa iniciada |
| Plebeia meridionalis | Nome popular não consolidado | Pesquisa iniciada |
| Plebeia phrynostoma | Boca-de-sapo | Pesquisa iniciada |
| Plebeia poecilochroa | Nome popular não consolidado | Pesquisa iniciada |
| Plebeia remota | Mirim-guaçu | Pesquisa iniciada |
| Scaptotrigona bipunctata | Tubuna | Pesquisa iniciada |
| Scaptotrigona postica | Mandaguari-amarela | Pesquisa iniciada |
| Scaptotrigona silviae | Nome popular não consolidado | Pesquisa iniciada |
| Scaura atlantica | Nome popular não consolidado | Pesquisa iniciada |
| Schwarziana quadripunctata | Abelha-do-chão | Pesquisa iniciada |
| Tetragona clavipes | Borá | Pesquisa iniciada |
| Trigona branneri | Nome popular não consolidado | Pesquisa iniciada |
| Trigona braueri | Mel-de-cachorro | Pesquisa iniciada |
| Trigona hyalinata | Xupé | Pesquisa iniciada |
| Trigona recursa | Feiticeira (uso regional; confirmar) | Pesquisa iniciada |
| Trigona spinipes | Arapuá | Pesquisa iniciada |
| Trigonisca intermedia | Nome popular não consolidado | Pesquisa iniciada |

- [x] Definir hierarquia clara entre nome popular, nome científico e imagem na ficha piloto da Jataí.
- [x] Pesquisar a Jataí e registrar fontes, limites e incertezas no dossiê acima.
- [x] Iniciar o dossiê de *Frieseomelitta dispar*, registrando a confusão histórica com *F. varia dispar* e as lacunas de pasto e manejo.
- [x] Pesquisar *Frieseomelitta meadewaldoi*, registrando os sinônimos históricos, os dados de nidificação e o estudo de pólen da Bahia com seus limites regionais.
- [x] Pesquisar *Lestrimelitta ehrhardti*, distinguindo dados específicos da espécie dos padrões gerais de cleptobiose do gênero.
- [x] Pesquisar *Lestrimelitta rufipes*, incluindo registros capixabas e relatos específicos de ataque com seus limites de generalização.
- [x] Pesquisar *Leurotrigona muelleri*, incluindo registros no ES, arquitetura do ninho e estudo local de pólen com seus limites.
- [x] Pesquisar *Melipona bicolor*, distinguindo a forma capixaba dos estudos da subespécie sulina e registrando a poliginia facultativa.
- [x] Pesquisar *Melipona fuliginosa*, separando os registros históricos capixabas dos dados de ninhos e comportamento observados na Amazônia.
- [x] Pesquisar *Melipona marginata*, destacando a subespécie carioca no ES e sem extrapolar os estudos da forma sulina.
- [x] Pesquisar *Melipona mondury*, registrando sua distinção de *M. rufiventris*, a distribuição capixaba e dados baianos de ninho e flora com seus limites regionais.
- [x] Organizar na ficha piloto taxonomia, distribuição, alimentação e localidades com contexto da evidência.
- [x] Tornar visíveis as ressalvas, lacunas e o alcance dos estudos na ficha piloto.
- [x] Melhorar a leitura de história natural, meliponicultura responsável e referências na ficha piloto.
- [x] Incluir retorno claro da ficha ao catálogo.
- [x] Concluir os dossiês de pesquisa inicial das 40 espécies da revisão estadual, registrando fontes, contexto local e limites das evidências.
- [ ] Criar e revisar as fichas públicas individuais das espécies, com texto, imagem, crédito e licença conferidos.
- [ ] Conferir cada imagem, texto, crédito e licença antes de publicar cada ficha.

## Etapa 3 — Aprender e cultivar

### Meliponicultura — `/meliponicultura` e `/meliponicultura/:slug`

**Estado: Pendente**

- [ ] Redesenhar a biblioteca de guias e seus filtros por tema.
- [ ] Diferenciar visualmente conteúdo publicado e conteúdo em revisão.
- [ ] Melhorar a leitura das páginas de cada guia.
- [ ] Manter fontes técnicas e alertas sobre regras locais fáceis de encontrar.
- [ ] Revisar links oficiais e datas de atualização antes de publicar orientações.

### Plantas e recursos florais — ficha da Jataí; rotas antigas preservadas via redirecionamento

**Estado: registros integrados à ficha da Jataí; rotas antigas redirecionadas**

- [x] Preservar a fonte dos 47 registros de plantas visitadas por Jataí em Santa Maria de Jetibá.
- [x] Migrar a lista para “Flores no caminho da Jataí”, com busca por nome e filtro pela estação observada.
- [x] Manter explícitos o contexto local e os limites; não atribuir a lista às demais espécies nem afirmar preferência, pasto ideal ou polinização efetiva.
- [x] Retirar a biblioteca independente da navegação principal e da Home e redirecionar suas rotas antigas para a ficha da Jataí.
- [ ] Só retomar uma biblioteca independente quando houver conteúdo pesquisado para várias espécies e uma finalidade editorial clara.

## Etapa 4 — Conteúdo editorial

### Curiosidades — `/curiosidades` e `/curiosidades/:slug`

**Estado: Pendente**

- [ ] Redesenhar o índice e os cartões de conteúdo.
- [ ] Criar uma leitura confortável para textos curtos e suas fontes.
- [ ] Deixar demonstrações e textos em revisão claramente identificados.
- [ ] Revisar chamadas, tempo de leitura, links e navegação de retorno.

### Artigos — `/artigos/:slug`

**Estado: Pendente**

- [ ] Definir um modelo editorial para título, autoria, data, leitura e referências.
- [ ] Melhorar a hierarquia e legibilidade do corpo dos textos.
- [ ] Conferir estados sem conteúdo e artigos não encontrados.

### Diário — `/diario`

**Estado: Pendente**

- [ ] Definir a experiência de linha do tempo e dos relatos.
- [ ] Diferenciar experiência pessoal de orientação técnica.
- [ ] Preparar estados para diário vazio, rascunho e publicação.
- [ ] Publicar relatos somente quando houver registros reais, contexto e autorização para as imagens.

## Etapa 5 — Sobre e páginas de apoio

### Nosso projeto — `/nosso-projeto`

**Estado: Pendente**

- [ ] Atualizar os textos para a identidade Abelhudos Capixabas.
- [ ] Explicar propósito, território, princípios editoriais e limites do projeto.
- [ ] Organizar fontes, créditos e etapas futuras de forma simples.

### Contato — `/contato`

**Estado: Pendente**

- [ ] Definir os canais reais de contato antes de exibi-los.
- [ ] Se houver formulário, decidir tratamento de dados e mensagens de retorno.
- [ ] Remover chamadas de contato em preparação quando o canal estiver ativo.

### Privacidade — `/privacidade`

**Estado: Pendente**

- [ ] Revisar o texto para refletir os serviços efetivamente usados pelo site.
- [ ] Atualizar a política se forem adicionados formulário, métricas, contas ou armazenamento.
- [ ] Conferir data de revisão e links relacionados.

### Aviso para iscas — `/aviso-iscas`

**Estado: Pendente**

- [ ] Atualizar identidade visual e texto do material para impressão.
- [ ] Conferir validação de endereço HTTPS, QR Code, impressão e estados de erro.
- [ ] Manter claro quando o endereço é enviado ao serviço externo que gera o QR.

### Área editorial — `/admin`

**Estado: Pendente**

- [ ] Manter a área desabilitada até existir API e autenticação reais.
- [ ] Explicar a situação com a nova identidade sem sugerir que já há edição protegida.
- [ ] Planejar permissões, rascunhos, revisão e publicação antes de implementar administração.

### Página não encontrada — `*`

**Estado: Pendente**

- [ ] Atualizar texto e aparência para a nova marca.
- [ ] Oferecer retorno claro à Home e aos principais caminhos do site.

## Etapa 6 — Revisão geral

**Estado: Pendente**

- [ ] Revisar cabeçalho, navegação móvel e rodapé em todas as páginas.
- [ ] Conferir se o nome, a paleta, a tipografia e o tom de voz estão consistentes.
- [ ] Percorrer links internos, externos, botões, busca, filtros e estados vazios.
- [ ] Conferir visual em celular, tablet e desktop.
- [ ] Revisar acessibilidade: contraste, foco visível, texto alternativo, títulos e teclado.
- [ ] Revisar títulos, descrições, metadados sociais e ícone do site.
- [ ] Conferir imagens, licenças, créditos e fontes.
- [ ] Compilar o projeto e revisar o resultado publicado antes de divulgar.

## Critério para marcar uma página como concluída

Uma página só passa para `Concluído` quando:

1. O layout e o conteúdo estão alinhados à identidade aprovada.
2. As funções e navegações próprias da página foram preservadas e conferidas.
3. A versão móvel continua legível e utilizável.
4. Textos, imagens, créditos e referências foram revisados.
5. A compilação do projeto segue sem erros.

## Histórico de trabalho

| Data | Parte | Registro |
|---|---|---|
| 2026-12-08 | Identidade | Aprovados Abelhudos Capixabas e a paleta Mata e mel. |
| 2026-12-08 | Página inicial | Nova Home implementada; compilação aprovada. |
| 2026-12-08 | Cabeçalho e rodapé | Identidade aprovada; revisão responsiva final continua prevista na revisão geral. |
| 2026-12-08 | Educação por QR | Página conferida em tela grande e celular; botão para Home e destino do QR conferidos com endereço de exemplo. Compilação aprovada. |
| 2026-12-08 | Catálogo de abelhas | Novo layout e controles implementados; compilação e busca/filtros conferidos em tela grande e celular. |
| 2026-12-08 | Fichas de espécies | Definido o fluxo de pesquisa com fontes, escopo e incertezas; abertas as 40 linhas de acompanhamento; pesquisa da Jataí iniciada. A conferência do QR impresso fica para quando houver domínio HTTPS público. |
| 2026-12-08 | Catálogo e Jataí | Catálogo reorganizado por gênero com grupos recolhíveis e destaque para a Jataí; ficha aprofundada construída a partir de referências científicas, Embrapa e estudos capixabas. AMA registrado como apoio complementar de linguagem/prática. |
| 2026-12-08 | Ficha da Uruçu-capixaba | Pesquisa sobre distribuição, habitat, ninho, recursos florais, polinização e conservação; primeira versão aprofundada inserida no catálogo com categorias estadual e nacional identificadas separadamente. |
| 2026-12-08 | Ficha da Mirim-mosquito | Pesquisa sobre nomes, distribuição capixaba, ninho, defesa, forrageamento e conservação; primeira versão aprofundada inserida no catálogo, com lacunas de avaliação de ameaça explicitadas. |
| 2026-12-08 | Ficha da Mombução | Pesquisa sobre distribuição, morfologia, ninho, recursos florais, mel e conservação; ficha aprofundada inserida com limites regionais e categoria nacional datada. |
| 2026-12-08 | Ficha da Mirim-preguiça | Pesquisa sobre taxonomia, distribuição estadual, ninho, atividade, alimentação, reprodução e impactos ambientais; ficha aprofundada inserida com dados locais e experimentais delimitados. |
| 2026-12-08 | Catálogo visual de abelhas | Lista voltou a exibir todas as espécies em uma grade única, sem grupos recolhíveis por gênero. Filtro de gênero permanece opcional. Fotos ainda não localizadas aparecem como pendentes, com arte neutra; ficha sem imagem própria deixou de reutilizar foto de outra espécie. |
| 2026-12-08 | Fotos do catálogo | Acrescentadas imagens verificadas de Friesella schrottkyi, Melipona bicolor (ninho), M. mondury, M. quadrifasciata, Plebeia remota, Scaptotrigona bipunctata e Trigona spinipes. Créditos, fontes e licenças registrados; URLs diretas do Commons conferidas no navegador. |
| 2026-12-08 | Catálogo visual | Após ampliar a busca, grade reduzida às 22 espécies com foto identificada e licença/crédito registrados. Removidos cartões individuais das 18 espécies sem imagem adequada; busca por fotografia pendente retirada. A página agora explica que a seleção é parcial e que há muitas outras espécies, sem classificá-las como “as mais comuns”. A lista de 40 da revisão permanece no guia como referência de pesquisa. |
| 2026-12-09 | Recursos florais da Jataí | Integrados os 47 registros da propriedade estudada em Santa Maria de Jetibá à ficha da espécie, com busca, filtro sazonal e limites da evidência. A página independente saiu da navegação e as rotas antigas redirecionam para a seção contextualizada. A marca institucional também foi uniformizada e a privacidade revisada. |


| 2026-12-09 | Publicação da identidade e QR | Reaplicados Abelhudos Capixabas, paleta Mata e mel, resumo educativo ligado ao QR e integração dos 47 registros de pasto da Jataí; catálogo mostra apenas fotos existentes e identificadas. Recuperar 18 imagens já conferidas segue pendente. |

