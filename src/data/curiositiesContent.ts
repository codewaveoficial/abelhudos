import type { Article } from '../types'
import {
  abelhaLimaoGenusSource,
  incaperReviewReference,
  law2019Source,
} from './beeSpeciesData.ts'
import { sharedGuideSources } from './plantGuides.ts'
import {
  embrapa2017Source,
  embrapaPolinizacaoCartilhaSource,
  fichas60AbelhaSource,
  incaperSementesCrioulasSource,
  ispnMelSource,
} from './portalSources.ts'

// Três curiosidades completas, todas publicadas e referenciadas.
// Slugs estáveis: polinizacao, todas-produzem-mel, entrada-do-ninho (preservam as URLs do sitemap).
export const curiosities: Article[] = [
  {
    slug: 'polinizacao',
    title: 'Como funciona a polinização? Mais do que uma abelha pousando numa flor',
    category: 'Ecologia',
    excerpt:
      'Pólen, néctar, resina e óleo floral: por que abelhas visitam flores, como ajudam plantas a produzir frutos e sementes e por que nem toda abelha faz colmeia.',
    readTime: '4 min',
    status: 'publicado',
    body: `Quando vemos uma abelha parada numa flor, ela parece estar apenas “chupando um docinho”. Na verdade, a visita faz parte de uma parceria evolutiva muito antiga entre **plantas com flores e seus visitantes**.

## O que é polinização, passo a passo?

A **polinização** é a transferência de grãos de pólen (que contêm as células reprodutivas masculinas da planta) da parte das anteras para o estigma — parte feminina compatível — de outra flor (ou da mesma flor em plantas autocompatíveis). Só depois disso vem a fecundação e, dependendo da espécie vegetal, a formação de frutos e sementes.

Repare num detalhe fundamental: **polinizar não é a mesma coisa que produzir mel**. Mel é o alimento que as abelhas preparam com néctar processado e guardam em potes para elas próprias. A polinização é uma consequência (muitas vezes acidental do ponto de vista da abelha!) do jeito como ela se movimenta atrás de comida e material de obra entre as flores.

## Por que as abelhas visitam as flores? O que elas estão buscando

Diferente do que dizem os desenhos mais simplistas, as flores nem sempre oferecem um “banquete de mel” pronto para colher. Elas oferecem **recompensas florais** diferentes — e o visitante quer aquele recurso para a própria vida ou para sua família:

- **Néctar:** rico em açúcares que dão energia rápida para o voo. Nas abelhas sociais, o néctar coletado é processado e estocado nos potes de cerume (origem do mel).
- **Pólen:** fonte essencial de proteínas, lipídeos, vitaminas e sais minerais usada para alimentar as larvas. Só o néctar não sustenta criação de novas abelhas!
- **Óleo floral:** produzido por flores de grupos específicos (como acerola e murici, que têm néctar muito escasso). É usado por abelhas solitárias especializadas, misturado ao pólen na alimentação da larva ou na preparação do interior da célula — veja o glossário oficial da A.B.E.L.H.A. citado nas fontes.
- **Resinas vegetais e materiais de ninho:** várias abelhas coletam substâncias resiníferas das plantas para fazer cerume, vedar frestas e proteger o ninho contra fungos e invasores (conforme publicações educativas da Embrapa sobre abelhas e biodiversidade).

Quando a abelha entra numa flor, parte do pólen gruda em seus **pelos corporais** (o corpo peludo e eletrostaticamente favorável da abelha atrai e retém grãos microscópicos). Ao visitar outra flor da mesma espécie, parte desses grãos pode ficar depositada no estigma. Nas muitas visitas de uma colônia inteira, o número de polinizações potenciais cresce bastante!

## Nem toda abelha faz colmeia — e isso muda a polinização

No Brasil convivemos com grupos muito diferentes que recebem a mesma palavra “abelha” no dia a dia:

1. **Abelhas nativas sem ferrão (Meliponini):** sociais, vivem em colônias permanentes com rainha, operárias e zangões (de algumas centenas a milhares de indivíduos — literatura técnica cita amplitudes de cerca de 100 a 100.000 dependendo da espécie!). Têm ferrão atrofiado e fazem ninhos em ocos, cupinzeiros abandonados, terra, cavidades urbanas etc., guardando provisões em potes de cerume. No Espírito Santo, a revisão do Incaper registra **40 espécies em 18 gêneros**; no Brasil inteiro, as compilações citadas falam em cerca de **260 espécies**.
2. **Mamangavas (*Bombus*):** sociais, maiores e muito peludas, têm ferrão funcional e fazem colônias bem menores, com reservas próprias de alimento. São ótimas polinizadoras de flores que exigem sacudidas fortes de pólen.
3. **Abelhas solitárias:** são a **maioria** da diversidade de abelhas do mundo! Uma única fêmea prepara células de cria (no solo, em caules ocos, em buracos de madeira), deixa lá o pólen e algum líquido nutritivo para alimentar apenas as larvas daquela ninhada e não guarda estoque de mel em colmeia coletiva. O vídeo oficial *“Saiba mais - Hotéis para abelhas solitárias”* (A.B.E.L.H.A.), incluído abaixo, mostra como ajudar essas polinizadoras diferentes sem precisar criar ninhos de meliponicultura.
4. **Abelha-do-mel (*Apis mellifera*):** introduzida no Brasil (exótica, de origem africana/europeia na cepa africanizada predominante no país), tem ferrão funcional e forte presença na polinização de muitas culturas agrícolas — mas estudos da Embrapa alertam que sua visitação concentrada pode reduzir recursos para abelhas nativas quando a floração é pouca.

## Polinização por vibração: o caso especial das solanáceas

Você já viu tomateiro, pimentão, berinjela ou batata? Suas flores têm anteras que funcionam como um pequeno tubo (poricidas) de onde o pólen só sai com facilidade quando **sacudido por vibração**!

Pesquisas citadas pela Embrapa mostram que **mamangavas e abelhas sem ferrão do gênero *Melipona* (como a mandaçaia)** realizam bem a **polinização por vibração** (*buzz pollination*): a abelha segura o conjunto de anteras com as mandíbulas e vibra os músculos torácicos com força para fazer chover pólen sobre o corpo dela. Eis um dado curioso e útil: **a abelha africana (*Apis mellifera*) não realiza esse tipo de polinização por vibração**! Por isso o tipo de abelha presente no pomar realmente faz diferença na frutificação de culturas específicas.

## Proteger polinização também é proteger o quintal

Para que polinizadores façam seu trabalho sem morrer no caminho, dois cuidados são indispensáveis: manter **plantas com flores diversas ao longo do ano** (quem decide o que plantar pode usar nosso guia de [15 Plantas para abelhas](/plantas-para-abelhas) e ver a diferença entre néctar, pólen e óleo floral) e **nunca aplicar inseticidas em floração** quando houver visitantes ativos — nem óleos inseticidas de “origem natural” como derivados de nim (azadiractina) borrifados diretamente nas flores, cujos testes laboratoriais citados em nosso guia mostraram efeitos tóxicos para abelhas.

Saiba mais sobre o catálogo capixaba lendo [as 12 espécies mais conhecidas do Espírito Santo](/conheca-as-abelhas) e a ficha completa da [jataí (*Tetragonisca angustula*)](/abelhas/tetragonisca-angustula).`,
    sources: [
      sharedGuideSources.foodSource,
      sharedGuideSources.embrapaFloresSource,
      sharedGuideSources.oilGlossarySource,
      sharedGuideSources.vibrationSource,
      sharedGuideSources.myrtaceaeReviewSource,
      sharedGuideSources.neemSource,
      embrapaPolinizacaoCartilhaSource,
      embrapa2017Source,
      incaperReviewReference,
      incaperSementesCrioulasSource,
    ],
    videoIds: ['ngfzYiqO4Wo'],
    relatedLinks: [
      { label: 'Ver as 15 fichas de Plantas para abelhas', path: '/plantas-para-abelhas' },
      { label: 'Artigo: um jardim que floresce em diferentes épocas', path: '/artigos/jardins-polinizadores' },
      { label: 'Conhecer as 40 espécies do ES (12 fichas completas)', path: '/conheca-as-abelhas' },
    ],
  },
  {
    slug: 'todas-produzem-mel',
    title: 'Todas as abelhas produzem mel? E por que o mel das nativas é tão diferente?',
    category: 'Você sabia?',
    excerpt:
      'Nem toda “abelha” vive em colmeia nem estoca mel para colher. Entenda a diferença entre solitárias, sem ferrão e africanizadas — e por que o mel delas fermenta mais.',
    readTime: '5 min',
    status: 'publicado',
    body: `A resposta curta é: **não!** Dizer que “toda abelha produz mel igual o que a gente compra no mercado” mistura bichos com formas de vida completamente diferentes. Mas existe uma surpresa do lado contrário também: **todas as abelhas sociais nativas sem ferrão (os meliponíneos) fazem e guardam mel nos seus ninhos**, sim — só que com quantidade, composição e destino muito diferentes da produção da abelha africana!

## Primeiro, quem produz o quê?

A palavra “abelha” reúne milhares de espécies no mundo inteiro. Separando por estilo de vida, fica fácil entender quem guarda reserva alimentar grande:

- **Abelhas solitárias (a grande maioria das espécies de abelhas!):** não têm colmeia coletiva organizada por rainha e milhares de operárias trabalhando o ano inteiro. Cada fêmea prepara suas próprias células (no chão, em buracos de madeira, em caules ocos) e deixa provisão **só suficiente para a própria larva** se desenvolver. Não existe um “supermercado coletivo de mel” ali para um ser humano colher! O vídeo *Hotéis para abelhas solitárias* explica bem essas espécies que não são criadas para mel.
- **Abelhas nativas sem ferrão (tribo Meliponini):** são **sociais e formam estoques alimentares coletivos** — guardam tanto **mel (energia)** quanto **pólen (proteína)** em potes de cerume! Porém, “fazer mel para o próprio ninho não passar fome” é diferente de “produzir excedente para colheita em grande quantidade”. Uma colônia de jataí, por exemplo, é minúscula e produz quantidades pequenas em comparação com espécies de porte maior ou colônias muito grandes. E o próprio tamanho do ninho e a riqueza de flores do lugar definem o quanto sobra (conforme literatura técnica da Embrapa).
- **Abelha-do-mel (*Apis mellifera*, chamada também de abelha africana no Brasil):** é o inseto responsável pela **grande produção comercial de mel puro do tipo líquido denso e relativamente pouco ácido** que a maioria das pessoas conhece. Ela possui ferrão funcional nas operárias, constrói favos hexagonais verticais de cera pura e desidrata fortemente o néctar antes de tampar os alvéolos — e foi trazida de fora do Brasil.

E existe um grupo ainda mais surpreendente no Espírito Santo: as **abelhas-limão (*Lestrimelitta*)**! Embora sejam abelhas sem ferrão da família Apidae, são **cleptoparasitas**: em vez de montar uma rotina tradicional de coleta floral honesta para encher seus próprios potes, **invasam ou saqueiam os estoques de mel e pólen de outras colônias**. A revisão do Incaper cita no ES *Lestrimelitta ehrhardti* e *Lestrimelitta rufipes*. Ou seja: nem dentro das sem ferrão o modo de conseguir mel é igual!

## Onde fica o mel das abelhas sem ferrão (não é nos hexágonos!)

Se você abrir mentalmente o desenho clássico de uma colmeia (*tábua de favos verticais de cera com células hexagonais*) e procurar esse formato dentro de uma caixa de jataí ou mandaçaia, vai se confundir. Nas meliponíneas:

- Os **favos/células de cria** ficam em **discos horizontais (ou em cachos de células, dependendo do grupo)**, muitas vezes envolvidos por um **invólucro** que ajuda a regular temperatura.
- O **mel e o pólen ficam em potes redondos feitos de cerume** — uma mistura de cera secretada pelas abelhas com resinas vegetais. Essa diferença de recipiente (pote de cerume aromático em vez de célula hexagonal de cera pura) é um dos motivos físicos para algumas características de textura e aroma.

## Por que o mel delas é mais ácido, mais líquido e fermenta mais fácil?

Não é “mel adulterado” nem “sempre azedo porque é ruim”! Ele é quimicamente diferente por vários motivos que se somam:

1. **Umidade natural muito mais alta.** O Manual Tecnológico do ISPN (2012) aponta que o mel das abelhas sem ferrão costuma ter umidade natural típica na faixa de **25% a 35%** — enquanto a regra conhecida do mel de *Apis mellifera* gira em torno de limites muito menores (normas brasileiras de identidade de mel de *Apis* trabalham com no máximo ~20% de umidade!). Mais água disponível significa meio mais propício ao trabalho de leveduras naturais.
2. **Fermentação natural e acidificação.** O mel guardado nos potes já passa por processos de transformação microbiana próprios, desenvolvendo compostos orgânicos ácidos e aromas que lhe dão o sabor cítrico, floral ou levemente fermentado característico. Por isso *pode fermentar com facilidade* se você colher de pote aberto/imaturo, usar frasco úmido ou conservar em lugar quente!
3. **Potes de cerume influenciam o sabor.** Como os potes são feitos de cerume (cera + resinas da planta), partículas e compostos aromáticos podem interagir com a composição final — diferente do favo de cera pura de *Apis mellifera*.
4. **Espécie da abelha e floração mudam tudo.** A publicação da Embrapa destaca que produção, cor, sabor e odor variam entre **espécies diferentes da abelha** (e pelo tipo de flora explorada). O próprio vídeo oficial da A.B.E.L.H.A. — *“Por que o mel das abelhas sem ferrão é tão diferente?”* (12:03) — é dedicado exatamente a mostrar essa diversidade! Existem tons de mel quase transparentes, outros amarelados escuros, vermelho-cobre ou escuros intensos, e aromas florais muito diferentes uns dos outros.

## Três cuidados honestos antes de consumir ou vender

- **Não colher em excesso:** a reserva no pote pertence primeiro à colônia para atravessar dias de chuva e meses de pouca flor. Colher o excedente de colônia forte é bem diferente de esvaziar a caixa toda.
- **Nem todo mel de “abelha sem ferrão” tem mesmo uso alimentício imediato:** literatura técnica da Embrapa alerta para cautela em relação ao mel de **espécies que usam excrementos ou detritos específicos na construção/organização do ninho** (indicando não recomendação para consumo in natura naquele contexto) — conheça a espécie e consulte literatura técnica antes de colher e consumir!
- **Comércio exige regra sanitária e zero promessa mágica:** no Espírito Santo, comercializar produtos de abelhas sem ferrão é **isento de AMF** (Lei 11.077/2019, art. 15), mas **observadas as normas sanitárias** federal, estadual e municipal (e art. 13 da CONAMA 496/2020 reforça que atender normas ambientais não isenta ninguém de normas sanitárias!). Evite promessas de cura de doenças em rótulos — cada mel tem origem botânica e caráter próprio, sem ser remédio garantido.

Quer ver como retiram o mel com cuidado higiênico dos potes de cerume? Assista ao vídeo oficial *“Colheita de mel de abelhas sem ferrão”* abaixo ou leia nosso guia de [manejo responsável](/meliponicultura/manejo-responsavel).`,
    sources: [
      ispnMelSource,
      embrapa2017Source,
      abelhaLimaoGenusSource,
      law2019Source,
      incaperReviewReference,
      {
        name: 'Por que o mel das abelhas sem ferrão é tão diferente? (vídeo oficial)',
        organization: 'A.B.E.L.H.A. — Associação Brasileira de Estudos das Abelhas (12:03)',
        url: 'https://www.youtube.com/watch?v=Xs0J_6LFFsw',
        note: 'Explica em vídeo por que cor, sabor, aroma e composição variam entre espécies de meliponíneas e em relação ao mel de Apis mellifera.',
      },
      {
        name: 'Hotéis para abelhas solitárias (vídeo oficial)',
        organization: 'A.B.E.L.H.A. — Associação Brasileira de Estudos das Abelhas (13:19)',
        url: 'https://www.youtube.com/watch?v=ngfzYiqO4Wo',
        note: 'Mostra como abelhas solitárias se reproduzem sem formar colmeias com estoque coletivo de mel para colheita — contraponto direto para quem acha que toda abelha faz mel para humanos.',
      },
    ],
    videoIds: ['Xs0J_6LFFsw', 'mnjW5CqEj20'],
    relatedLinks: [
      { label: 'Guia completo de manejo e colheita higiênica', path: '/meliponicultura/manejo-responsavel' },
      { label: 'Conhecer a jataí (que produz mel pequeno, mas famoso!)', path: '/abelhas/tetragonisca-angustula' },
      { label: 'Como funciona a polinização?', path: '/curiosidades/polinizacao' },
    ],
  },
  {
    slug: 'entrada-do-ninho',
    title: 'O que a entrada do ninho pode revelar? Por que observar sem tocar',
    category: 'Observação',
    excerpt:
      'Funil de 10 cm com guardas, tubo de cera branca que fecha à noite, entrada dupla e até chaminé de barro no chão: a arquitetura da entrada conta histórias.',
    readTime: '4 min',
    status: 'publicado',
    body: `Quem nunca olhou para um tronco, uma caixa de madeira ou um poste e viu um “cachimbinho” de barro ou cera e perguntou: *“que bicho mora ali dentro?”* A **abertura por onde as abelhas entram no ninho** é uma das primeiras coisas que saltam aos olhos quando observamos as nativas sem ferrão. Ela revela muito sobre o comportamento da colônia — mas **não deve ser tratada como leitura isolada para bater o martelo do nome científico**.

## Como as entradas são construídas?

Nas abelhas nativas sem ferrão, os materiais principais para construir a passagem entre o mundo exterior e o interior do ninho são o **cerume** (mistura de cera com resina) e/ou **barro e fibras** (em estruturas mais robustas de **batume**), dependendo da espécie e do local de nidificação. A literatura técnica da Embrapa explica que a entrada liga o exterior ao ninho por um túnel ou passagem estreita — um caminho relativamente longo e com poucas portas laterais, diferente de uma casinha com várias janelas abertas!

Por que uma abertura pequena ou comprida ajuda? Porque limitar o tamanho e o número de pontos de entrada facilita a **defesa coletiva** contra formigas e invasores: as abelhas-guardas conseguem fiscalizar um tubinho específico em vez de vigiar uma parede inteira cheia de frestas. Mas a arquitetura varia muito — e alguns desenhos parecem contradizer a regra até você entender a estratégia da espécie!

## Cinco exemplos reais documentados na revisão do Incaper para o ES

Os exemplos abaixo vêm direto dos dados das fichas do nosso catálogo, extraídos da revisão científica *“Abelhas sem ferrão do Espírito Santo”* (Teixeira, Oliveira & Tosta, Incaper em Revista):

- **Jataí (*Tetragonisca angustula*) — tubo branco que fecha à noite:** a entrada é um **tubo de cera branca com vários furinhos**. Olhe para a foto da nossa ficha da jataí ou para um ninho num muro à noite: elas fecham a entrada à noite, protegendo o interior! São abelhas muito plásticas e adaptadas ao ambiente urbano, com favos horizontais protegidos por invólucro. [Abrir a ficha da jataí](/abelhas/tetragonisca-angustula).
- **Mosquitinho (*Plebeia droryana*) — uma pequena obra de cerume, às vezes até dupla:** nidifica em vários tipos de substratos e é comum em áreas urbanas. Sua entrada é um pequeno orifício de cerume — **e pode chegar a ser dupla**, com uma abertura maior abaixo e outra menor acima! Na nossa foto da ficha é possível ver operárias bem pequenas nos tubos de cerume construídos na madeira. [Abrir a ficha do mosquitinho](/abelhas/plebeia-droryana).
- **Mandaguari-amarela (*Scaptotrigona postica*) — o grande funil com exército de guardas:** aqui a entrada parece um **funil de cerume que pode medir de 3 cm a 10 cm de comprimento**, normalmente de cor amarelada ou branca. E a estratégia de proteção combina arquitetura com gente: uma colônia ativa pode posicionar **até 20 abelhas-guardas** no funil e arredores! [Abrir a ficha da mandaguari-amarela](/abelhas/scaptotrigona-postica).
- **Arapuá (*Trigona spinipes*) — entrada curta dividida e muita gente de guarda:** a arapuá constrói **ninhos aéreos**, presos aos galhos das árvores geralmente entre **4 m e 9 m de altura** (bem longe da mão de curiosos!). Seu tubo de entrada é curto e pode ter uma divisória vertical interna (*septo*) que divide a passagem em duas ou mais aberturas — acompanhado sempre de **muitas guardas** e de um comportamento de defesa bem mais intenso que o da jataí. [Abrir a ficha do arapuá](/abelhas/trigona-spinipes).
- **Guiruçu (*Schwarziana quadripunctata*) — chaminé de terra saindo do chão:** não é só em tronco de árvore! O guiruçu faz **ninhos subterrâneos**, relativamente comuns em barrancos à beira de estradas rurais e também em áreas urbanas. Do lado de fora você vê uma espécie de **chaminé ou tubo de barro erguido no solo**, que se liga ao ninho lá embaixo por um canal descrito na literatura com cerca de **2 cm de diâmetro e 30 cm de comprimento**. [Abrir a ficha do guiruçu](/abelhas/schwarziana-quadripunctata).

## O que dá para inferir olhando de longe (e o que NÃO dá)

Olhar a entrada ajuda a responder algumas perguntas bem legais para quem estuda ecologia urbana:

- **Onde está a circulação principal?** Dá para saber em qual direção as operárias entram e saem sem precisar andar ao redor da árvore toda.
- **Está ativo agora ou abandonado?** Um tubo intacto e bem conservado com operações regulares de ida e volta de abelhas (mesmo pequenas e discretas) indica atividade; entradas totalmente tapadas por barro ou mofadas, sem movimentação alguma ao longo de dias com bom tempo, sugerem ninho desativado.
- **Tem que porte de tráfego?** Muitas abelhas pequenininhas passando em fila fina não são uma colônia de abelha grande daquelas que ocupam troncos com buracos enormes — o tamanho da passagem costuma respeitar o porte do inseto que precisa atravessar com cargas de pólen e néctar.

Porém, **nunca identifique a espécie apenas pelo formato da portinha**! Por quê?

1. **Espécies diferentes têm entradas parecidas:** tubos de cerume curtos existem em vários gêneros; funis e tubos simples aparecem em mais de uma espécie, e nomes populares como “boca-de-sapo” mudam de lugar para lugar (um problema real explicado na nossa ficha de *Partamona helleri* e em registros de guias de identificação!).
2. **Condições locais mudam o desenho:** o mesmo tipo de espécie constrói formatos levemente diferentes conforme o buraco onde foi criar seu ninho (fresta estreita de parede, isca de madeira, oco fundo de árvore).
3. **Precisa de olhar técnico no inseto (não só na casa dele):** taxonomistas identificam espécies usando chaves dicotômicas (características de tamanho, corpo, apêndices, escultura da cabeça, etc.) ou comparação com coleções e especialistas. Material oficial gratuito como as **60 fichas catalográficas A.B.E.L.H.A. e ICMBio** (link na lista de fontes!) mostra fotos tanto da entrada quanto de exemplares em coleção e vivos para ajudar na comparação!

## Regras de ouro para observar sem prejudicar ninguém

- Observe de **distância tranquila** (1 a 3 metros já é suficiente com boa luz; use zoom do celular em vez de grudar o rosto na entrada!).
- **Não toque, não cutuque o tubo de entrada com palitos nem sopre lá dentro** (soprar na entrada de arapuá ou outra espécie defensiva desperta a guarda inteira e nunca termina bem!).
- **Nunca abra o tronco, ninho ou muro para ver a rainha ou o mel.** Além de destruir o invólucro térmico e as colônias jovens, retirar ninho na natureza é proibido pela Lei 11.077/2019 do ES.
- Quer anotar horários, flores visitadas e quantidade aproximada de abelhas que vem visitar uma planta? Use o nosso [Caderno de observação](/diario), uma ferramenta gratuita que salva suas notas só no seu navegador.

Para entender o que existe dentro desses ninhos (potinhos de cerume, invólucro, células organizadas), assista ao módulo oficial **“Biologia geral das abelhas sem ferrão”** da Embrapa Meio Ambiente incluído abaixo.`,
    sources: [
      incaperReviewReference,
      law2019Source,
      embrapa2017Source,
      fichas60AbelhaSource,
      {
        name: 'Conheça a abelha sem ferrão que constrói entrada de ninho em formato de “boca-de-sapo” (cuidados com nomes populares)',
        organization: 'G1 SC / referência Epagri (reportagem citada no catálogo do ES)',
        url: 'https://g1.globo.com/sc/santa-catarina/campo-e-negocios/noticia/2021/09/13/infografico-conheca-a-abelha-sem-ferrao-que-constroi-entrada-de-ninho-no-formato-de-boca-de-sapo.ghtml',
        note: 'Mostra por que nomes populares como “boca-de-sapo” não identificam uma única espécie de forma segura e por que guias de identificação precisam recorrer a características morfológicas.',
      },
      {
        name: 'Curso de Meliponicultura - Parte 2 - Biologia geral das abelhas sem ferrão (vídeo oficial)',
        organization: 'Embrapa Meio Ambiente (@EmbrapaMeioAmbiente)',
        url: 'https://www.youtube.com/watch?v=tXT4THzgE8Q',
        note: 'Aula completa sobre ninho, cria e organização biológica das abelhas sem ferrão.',
      },
      incaperSementesCrioulasSource,
    ],
    videoIds: ['tXT4THzgE8Q'],
    relatedLinks: [
      { label: 'Ver foto da entrada de tubos na ficha do mosquitinho', path: '/abelhas/plebeia-droryana' },
      { label: 'Usar o Caderno de observação para anotar visitas', path: '/diario' },
      { label: 'Primeiros passos na meliponicultura (sem mexer em ninho da mata)', path: '/meliponicultura/primeiros-passos' },
    ],
  },
]
