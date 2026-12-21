import type { BeeNestingGroup, Source } from '../types'

export type BeeSpeciesDetails = {
  commonName: string
  alternativeNames: string[]
  popularNamesNote?: string
  sizeText?: string
  description: string
  nestingText: string
  nestingGroups: BeeNestingGroup[]
  shortNesting: string
  municipalities: string[]
  localitiesDetail?: string
  possibleMunicipalities?: string[]
  esRegionNote?: string
  municipalitySource: string
  brazilDistribution: string
  curious: string
  taxonomicNote?: string
  conservationNote?: string
  esEndemic?: boolean
  threatenedEN?: boolean
  inLaw2019: boolean
  law2019Note: string
  evidenceNote?: string
  photoPendingNote?: string
  cardSummary: string
  searchExtra?: string
  extraSources?: Source[]
}

export const nestingGroupLabels: Record<BeeNestingGroup, string> = {
  arvores: 'Ocos de árvores e madeira',
  terra: 'No solo e barrancos (subterrâneos)',
  termiteiros: 'Em cupinzeiros (termiteiros)',
  'urbanas-cavidades': 'Cavidades variadas, paredes e construções',
  'aereos-ramos': 'Ninhos aéreos presos a ramos',
  'nao-detalhado': 'Substrato de ninho não detalhado na revisão',
}

// Referências verificadas para complementar a revisão do Incaper em fichas específicas.
export const incaperReviewReference: Source = {
  name: 'Abelhas sem ferrão do Espírito Santo (artigo completo)',
  organization: 'Teixeira, Oliveira & Tosta · Incaper em Revista, v. 15 (fascículo jan.–dez. 2024; publicado on-line em 12 jun. 2025), pp. 107–122',
  url: 'https://doi.org/10.54682/ier.v.15.p106.123',
  note: 'Fonte principal das 40 espécies, distribuição citada nos municípios, nomes populares, descrições e nidificação. A base do artigo considera o Catálogo Moure (Camargo, Pedro & Melo, 2023) e trabalhos técnicos e científicos indicados na bibliografia do artigo.',
}

export const law2019Source: Source = {
  name: 'Lei Estadual nº 11.077/2019 — texto publicado no Diário Oficial (com Anexo Único)',
  organization: 'Diário Oficial do Estado do Espírito Santo, edição nº 25.119, 28 nov. 2019 (PDF hospedado no Incaper)',
  url: 'https://incaper.es.gov.br/Media/PDF/lei11077_a%20cria%C3%A7%C3%A3o%20de%20abelhas%20nativas%20(1).pdf',
  note: 'Normatiza o uso e manejo de abelhas nativas sem ferrão no ES. O Anexo Único lista 39 espécies com os nomes taxonômicos usados em 2019.',
}

export const iemaPageSource: Source = {
  name: 'Meliponicultura — página informativa do órgão estadual de meio ambiente',
  organization: 'IEMA — Instituto Estadual de Meio Ambiente',
  url: 'https://iema.es.gov.br/meliponicultura',
  note: 'Informa que a lista legal do Anexo Único da Lei nº 11.077/2019 reúne 39 espécies e orienta sobre Autorização de Manejo de Fauna para criação comercial.',
}

export const incaperPortalSource: Source = {
  name: 'Apicultura e Meliponicultura — página institucional do Incaper',
  organization: 'Incaper — Instituto Capixaba de Pesquisa, Assistência Técnica e Extensão Rural',
  url: 'https://incaper.es.gov.br/apicultura',
  note: 'Página institucional do Incaper que informa 40 espécies em 18 gêneros para o Espírito Santo (cerca de 15% das 262 espécies do Brasil).',
}

export const panInsectosSource: Source = {
  name: 'PAN Insetos Polinizadores — sumário executivo oficial',
  organization: 'ICMBio / Ministério do Meio Ambiente',
  url: 'https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/pan/pan-insetos-polinizadores/1-ciclo/20241218-pan-insetos-polinizadores-sumario.pdf',
  note: 'Sumário oficial do Plano de Ação Nacional para Insetos Polinizadores: situa Melipona capixaba na categoria EN (Em perigo) da Lista Nacional (Portaria nº 444/2014 e atualização pela Portaria nº 148/2022), no bioma Mata Atlântica.',
}

export const nogueira2023Source: Source = {
  name: 'Overview of Stingless Bees in Brazil (Hymenoptera: Apidae: Meliponini)',
  organization: 'David S. Nogueira · EntomoBrasilis, v. 16, e1041 (2023)',
  url: 'https://doi.org/10.12741/ebrasilis.v16.e1041',
  note: 'Revisão nacional citada pela revisão do Incaper (lista 28 gêneros e 259 espécies válidas em 2023; a revisão capixaba cita a soma atualizada de 262 espécies válidas para o Brasil).',
}

export const moureCatalogSource: Source = {
  name: 'Catálogo Moure — abelhas (Meliponini) online',
  organization: 'J. M. F. Camargo, S. R. M. Pedro & G. A. R. Melo (2023), Catálogo de Abelhas da Região Neotropical',
  url: 'https://moure.cria.org.br/catalogue',
  note: 'Referência taxonômica consultada pelos autores da revisão para checar nomes válidos, sinônimos e distribuições estaduais.',
}

export const abelhaLimaoGenusSource: Source = {
  name: 'Determinantes bionômicos e eco-químicos do cleptoparasitismo de Lestrimelitta limao (tese)',
  organization: 'Universidade de São Paulo (USP), repositório de teses e dissertações',
  url: 'https://teses.usp.br/teses/disponiveis/59/59131/tde-07052013-114658/pt-br.php',
  note: 'Estudo científico sobre o comportamento cleptobiótico do gênero Lestrimelitta (abelhas que obtêm alimento saqueando recursos de ninhos de outras abelhas sociais). Citação de contexto de gênero — não é registro da espécie capixaba.',
}

export const lambeOlhosStudySource: Source = {
  name: 'Leurotrigona muelleri, a pequena pérola entre as abelhas sem ferrão',
  organization: 'S. Mateus, C. Menezes & A. Vollet-Neto (2013) — texto citado na revisão do Incaper',
  url: 'https://www.researchgate.net/publication/275043493_12_Leurotrigona_muelleri_a_pequena_perola_entre_as_abelhas_sem_ferrao_MATEUS_Sidnei_MENEZES_Cristiano_VOLLET-NETO_Ayrton_httpwwwsaberulavehandle12345678935292',
  note: 'Referência técnica e de manejo sobre história natural, ninho e características de Leurotrigona muelleri (cerca de 2 mm, células claras em cachos sem invólucro, uso de resina).',
}

export const abelhasNativasDiversitySource: Source = {
  name: 'Toxicidade e alterações morfológicas por azadiractina em Nannotrigona testaceicornis (artigo científico de 2026)',
  organization: 'Neotropical Entomology — Springer Nature',
  url: 'https://link.springer.com/article/10.1007/s13744-026-01421-7',
  note: 'Artigo recente que destaca o iraí como importante polinizador agrícola (exemplos citados: melão, girassol e morango) e avalia efeitos tóxicos de inseticida à base de azadiractina em operárias.',
}

export const bocaDeSapoEpagriNewsSource: Source = {
  name: 'Abelhas chamadas “boca-de-sapo”: diferença entre espécies (reportagem com Guia da Epagri)',
  organization: 'G1 Santa Catarina / referências do guia de identificação da Epagri (2021)',
  url: 'https://g1.globo.com/sc/santa-catarina/campo-e-negocios/noticia/2021/09/13/infografico-conheca-a-abelha-sem-ferrao-que-constroi-entrada-de-ninho-no-formato-de-boca-de-sapo.ghtml',
  note: 'Mostra que nomes como “boca-de-sapo” variam regionalmente: na Santa Catarina é aplicado a Partamona helleri e P. criptica (no guia citado), exigindo lupa para distinguir morfologicamente.',
}

export const plebeiaDroryanaTypeSource: Source = {
  name: 'Tratamento taxonômico de Plebeia droryana (Friese, 1900) — série original e diagnóstico',
  organization: 'Plazi TreatmentBank · publicado com base em artigo na Zootaxa (DOI 10.11646/zootaxa.4244.2.7)',
  url: 'https://doi.org/10.11646/zootaxa.4244.2.7',
  note: 'Cita a publicação original Trigona droryana Friese, 1900 com exemplares coletados no Espírito Santo (2 operárias e 2 machos) e na Bahia, por Drory. Registra que exemplares de série tipo não foram localizados pelos autores deste tratamento.',
}

export const partamonaSooretamaeTypeSource: Source = {
  name: 'Plebeia poecilochroa Moure & Camargo, 1993 — dados de localidade-tipo no Catálogo Moure',
  organization: 'Moure’s Bee Catalogue (Camargo, Pedro & Melo, atualização 2023)',
  url: 'https://moure.cria.org.br/catalogue?id=118195',
  note: 'Registra localidade-tipo do holótipo de operária em Guarapari, Espírito Santo, Brasil, em 24.III.1989, coletado por L. O. Campos.',
}

export const urucuCapixabaInstitutoSource: Source = {
  name: 'Uruçu Capixaba (origem indígena do nome uruçu e histórico de conservação)',
  organization: 'AME-ES — Associação dos Meliponicultores do Espírito Santo',
  url: 'https://ame-es.org/index.php/urucu-capixaba/',
  note: 'Página sobre a uruçu-capixaba: explica a origem tupi de “uruçu” (abelha grande) e resume registros históricos de listas de conservação.',
}

export const commonNameNotConsolidated = 'Nome popular não consolidado'

export const beeSpeciesDetails: Record<string, BeeSpeciesDetails> = {
  'Cephalotrigona capitata': {
    commonName: 'Mombucão',
    alternativeNames: ['Papa-terra', 'Mombução', 'Eirusú-grande'],
    popularNamesNote:
      'A revisão reúne uma lista longa de denominações populares: mombucão, papa-terra, abelha-papaterra, currunchos, guare-negro, mombuca, eiruzú, negrito, eirusú, eirusú-grande, mumbuca, bombuca e jiu-butu. Na Lei nº 11.077/2019 (item 1) a grafia principal usada é “Mombução”.',
    sizeText: 'Cerca de 8,6 mm',
    description:
      'Abelha de porte médio, medindo em torno de 8,6 mm. A coloração predominante é castanho-enegrecida, com a cabeça enegrecida e um tom um pouco mais claro, castanho-escuro, nas mandíbulas. São um dos táxons que também aparecem com várias grafias locais no comércio informal e na memória comunitária.',
    nestingText:
      'Nidifica em ocos de árvores. A entrada não é um tubo projetado para fora: fica como uma pequena saliência discreta que funciona como plataforma de pouso e decolagem. Dentro do oco, as células de cria formam favos horizontais protegidos por invólucro de cerume.',
    nestingGroups: ['arvores'],
    shortNesting: 'Ocos de árvores',
    municipalities: [],
    esRegionNote:
      'O Espírito Santo aparece nas listas de distribuição estadual da revisão (inclusive em todas as compilações citadas), mas a ficha de Cephalotrigona capitata não detalha municípios capixabas.',
    municipalitySource: 'Listas de Silveira, Melo & Almeida (2002), Pedro (2014), Camargo, Pedro & Melo (2023) e Nogueira (2023)',
    brazilDistribution:
      'As compilações mais antigas citadas na ficha reuniam Espírito Santo, Minas Gerais, Paraná, Santa Catarina e São Paulo; referências recentes citadas pela revisão ampliam essa lista para incluir Amapá, Bahia, Ceará, Mato Grosso e Pará (juntando-as a ES, MG, PR, SC e SP).',
    curious:
      'Seus muitos nomes populares mostram como a mesma abelha atravessa culturas diferentes: “papa-terra” e “abelha-papaterra” despertam lembranças dos ninhos no chão de outras espécies, enquanto “mombucão” e “mombuca” circulam em comunidades tradicionais há décadas. Nome popular sozinho raramente substitui a identificação científica.',
    inLaw2019: true,
    law2019Note: 'Presente no item 1 da Lei nº 11.077/2019 (como Cephalotrigona capitata, com “Mombução” e “papa-terra” entre os nomes listados).',
    photoPendingNote:
      'Esta espécie conta com fotografia local verificada no topo da ficha.',
    cardSummary:
      'Abelha de ~8,6 mm e corpo castanho-escuro que nidifica em ocos de árvores, com entrada discreta sem tubo externo e favos horizontais com invólucro.',
    searchExtra: 'mombucao mombucao mombucao mombuca mumbuca bombuca papa terra papaterra mombução currunchos guare negro eiruzu eirusu negrito jiu butu',
  },

  'Friesella schrottkyi': {
    commonName: 'Mirim-preguiça',
    alternativeNames: ['Mosquito-remela'],
    popularNamesNote:
      'A revisão e a Lei nº 11.077/2019 registram “mirim-preguiça” e “mosquito-remela”. Atenção: o apelido “mirim-preguiça” (ou “preguiçosa”) também é aplicado regionalmente a Plebeia remota, outra espécie pequena que ocorre no Espírito Santo.',
    sizeText: 'Cerca de 3 mm',
    description:
      'Pequena e mansa, mede cerca de 3 mm. O gênero Friesella tem valor especial para o país: o Incaper destaca Friesella como um dos apenas dois gêneros de Meliponini exclusivos do Brasil (o outro é Trichotrigona).',
    nestingText:
      'Nidifica em diversos tipos de cavidades, frequentemente com ninhos formados perto uns dos outros e comum em áreas urbanas. O tubo de entrada é curto e estreito, feito de cerume branco, com abertura por onde passam três a quatro abelhas de uma vez — e é fechado à noite. As células de cria não formam discos compactos completos nem ficam somente em cachos: formam uma estrutura intermediária, sem invólucro.',
    nestingGroups: ['urbanas-cavidades'],
    shortNesting: 'Cavidades urbanas e variadas',
    municipalities: [],
    esRegionNote:
      'A revisão inclui o Espírito Santo nas listas estaduais de ocorrência (citado com MG e SP nas referências de Silveira et al. 2002, e com ES, MG, PR e SP nas listas posteriores de Pedro 2014 e Camargo, Pedro & Melo 2023), mas não cita municípios específicos nesta ficha.',
    municipalitySource: 'Silveira, Melo & Almeida (2002); Pedro (2014); Camargo, Pedro & Melo (2023); Nogueira (2023)',
    brazilDistribution:
      'Espécie exclusiva do Brasil. Os estados citados nas compilações para ela são Espírito Santo, Minas Gerais, São Paulo e Paraná (PR aparece nas listas mais recentes de Pedro 2014 e Camargo, Pedro & Melo 2023).',
    curious:
      'Além de ser pequenina (~3 mm) e mansa, é uma das poucas espécies do catálogo cuja entrada tubular é descrita como fechada à noite — e ainda construída em cerume branco. Por causa desse fechamento, ninhos urbanos passam boa parte da noite discretamente vedados.',
    taxonomicNote:
      'Não confundir com o gênero mais amplo Trigona do passado: hoje é tratada no gênero Friesella. O nome popular “mirim-preguiça” colide no uso coloquial com o de Plebeia remota; na dúvida, prefira o nome científico.',
    inLaw2019: true,
    law2019Note: 'Presente no item 2 da Lei nº 11.077/2019 (como Friesella schrottkyi, com “Mirim preguiça, mosquito-remela”).',
    photoPendingNote:
      'Existem registros em acervos científicos, mas as imagens localizadas neste levantamento eram de resolução limitada ou sem licença Creative Commons livre em alta resolução. Mantemos o espaço de fotografia sinalizado como pendente para não exibir imagem de qualidade inadequada ou origem incerta.',
    cardSummary:
      'Minúscula (~3 mm), mansa e exclusiva do Brasil: faz em cidades pequenos tubos de cerume branco que ela fecha à noite. Nidifica em várias cavidades próximas umas das outras.',
    searchExtra: 'mirim preguica mirim-preguica preguica mosquito remela mosquito-remela mirim',
  },

  'Frieseomelitta dispar': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    sizeText: 'Cerca de 5 mm',
    description:
      'Mede por volta de 5 mm, com tegumento predominantemente enegrecido e pernas amarelo-âmbar em grande parte do comprimento. Tem manchas amarelo-vivas na face e nas genas (região entre os olhos e a base das mandíbulas). São características adicionais citadas o abdômen subtriangular e a tíbia posterior raquetiforme (em forma de raquete).',
    nestingText:
      'A revisão informa que há registros de nidificação em espécies arbóreas (Martins et al., 2004), mas não apresenta descrição detalhada do formato da entrada, do material do tubo nem da disposição das células de cria nesta ficha. Por isso não descrevemos aqui o interior do ninho.',
    nestingGroups: ['arvores'],
    shortNesting: 'Nidifica em árvores',
    municipalities: ['Baixo Guandu', 'Conceição da Barra', 'Itaguaçu', 'Colatina', 'Linhares', 'São Roque do Canaã'],
    localitiesDetail: 'A lista de localidades citada inclui também Itapina, distrito de Colatina.',
    municipalitySource: 'Dados atribuídos por Oliveira (manuscrito in prep.) e citados na revisão do Incaper',
    brazilDistribution:
      'Exclusiva do Brasil. Compilações citadas mencionam Bahia, Espírito Santo e Minas Gerais, acrescentando Paraíba em Pedro (2014) e Camargo, Pedro & Melo (2023). A própria revisão relata que Oliveira (in prep.) considera provável que a espécie seja restrita à Mata Atlântica, da Bahia ao Rio de Janeiro e Minas Gerais, tratando o registro da Paraíba como provável erro de identificação.',
    curious:
      'Uma das pistas de identificação mais curiosas está nas patas e na antena: além da tíbia posterior larga em forma de raquete, as cerdas do escapo antenal são muito curtas — as mais longas não ultrapassam metade do diâmetro do próprio escapo.',
    taxonomicNote:
      'Boti et al. (2005) citaram Frieseomelitta varia em Santa Teresa (ES). A revisão do Incaper aponta que esse registro antigo possivelmente corresponde a F. dispar, pela forte semelhança entre as espécies. É por isso que F. varia (item 5 da Lei de 2019) não integra as 40 espécies atuais da revisão, que inclui F. dispar (que estava no item 3 da mesma lei).',
    inLaw2019: true,
    law2019Note: 'Presente no item 3 da Lei nº 11.077/2019 (sem nome popular preenchido; impressa com a grafia “Friesoemelitta”).',
    evidenceNote:
      'As localidades listadas nesta ficha vêm de compilação bibliográfica citada pela revisão como “Oliveira (in prep.)”. São registros de estudos específicos, não prova de distribuição contínua ou de presença garantida em todos os locais hoje.',
    photoPendingNote:
      'Não vinculamos fotografias de Frieseomelitta varia ou de Frieseomelitta sp. para representar esta espécie: a revisão explica justamente que F. dispar e F. varia se parecem tanto que registros antigos no ES podem ter confundido as duas.',
    cardSummary:
      'Sem nome popular fixado na revisão: cerca de 5 mm, corpo escuro, pernas âmbar e tíbia traseira em forma de raquete. Já se confundiu com F. varia em Santa Teresa.',
    searchExtra: 'friesomelitta dispar moça branca moça-branca moca-branca frieseomelitta varia',
    extraSources: [nogueira2023Source],
  },

  'Frieseomelitta meadewaldoi': {
    commonName: 'Moça-branca',
    alternativeNames: ['Caveca', 'Perna-longa'],
    sizeText: 'Cerca de 6,45 mm',
    description:
      'Mede cerca de 6,45 mm e destaca-se pelo contraste de cores: o corpo é predominantemente amarelo-pálido a amarelo-âmbar com manchas que vão de marrom-escuro ao preto, e a parte superior da face forma um retângulo enegrecido bem visível, que contrasta com a face inferior amarela. O abdômen é alongado e a tíbia posterior tem formato descrito como taciforme (parecido com um taco).',
    nestingText:
      'Nidifica tanto em madeiras secas quanto em madeiras verdes. A entrada é pequena — cerca de 3 mm de diâmetro — feita de cera escura, por onde passam duas ou três abelhas por vez. Quando a colônia é populosa, de 4 a 20 abelhas ficam do lado de fora, guardando a entrada.',
    nestingGroups: ['arvores'],
    shortNesting: 'Madeira seca ou verde',
    municipalities: ['Fundão', 'Guarapari', 'Serra', 'Santa Teresa', 'Colatina', 'São Roque do Canaã'],
    localitiesDetail: 'Em Serra, as localidades citadas pela fonte são Jacaraípe e Nova Almeida.',
    municipalitySource: 'Oliveira, Urban & Engel (2011), estudo taxonômico citado na revisão',
    brazilDistribution:
      'Exclusiva do Brasil. Camargo, Pedro & Melo (2023) citam Bahia, Espírito Santo, Minas Gerais e Paraíba, e Nogueira (2023) inclui também Sergipe.',
    curious:
      'Ao contrário de abelhas que só guardam a passagem dentro do túnel, nesta espécie existe uma “guarda externa”: quando a população é grande, de 4 a 20 abelhas permanecem do lado de fora do pequeno orifício de 3 mm, como sentinelas ao redor da entrada.',
    taxonomicNote:
      'Frieseomelitta francoi (Moure, 1946) e Frieseomelitta freiremaiai (Moure, 1963) são sinônimos de F. meadewaldoi. A identidade da espécie foi reavaliada no estudo de Oliveira, Urban & Engel (2011), que também reuniu os registros citados no Espírito Santo.',
    inLaw2019: true,
    law2019Note: 'Presente no item 4 da Lei nº 11.077/2019 (como Frieseomelitta meadewaldoi, com “Moça-branca, caveca, perna-longa”).',
    cardSummary:
      'Corpo amarelo-âmbar com um retângulo preto na cabeça. Nidifica em madeira seca ou verde e monta equipes externas de 4 a 20 guardas perto da entrada.',
    searchExtra: 'moca branca moca-branca moça-branca moça branca caveca perna longa perna-longa francoi freiremaiai moça',
  },

  'Lestrimelitta ehrhardti': {
    commonName: 'Abelha-limão',
    alternativeNames: [],
    sizeText: 'Cerca de 6,17 mm',
    description:
      'Mede cerca de 6,17 mm. A revisão destaca uma marca que não se repete nas outras espécies conhecidas do gênero: cerdas eretas longas espalhadas por toda a cabeça e ao longo do escapo antenal. Também chama a atenção pelas manchas amarelo-marfim bem visíveis nas laterais inferiores da face (áreas paroculares) e pelo metassoma de cor castanho-ferrugínea.',
    nestingText:
      'Na ficha estadual da revisão, a informação sobre o ninho é a descrição dos favos de cria: horizontais, com invólucro grosso (Sakagami & Laroca, 1963), sem especificar nela o local onde a colônia se instala. Como contexto de grupo, pesquisa da USP descreve espécies do gênero Lestrimelitta com comportamento cleptobiótico: obtêm alimento saqueando recursos de ninhos de outras abelhas sociais.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Favos horizontais; substrato não citado',
    municipalities: ['Colatina', 'Conceição da Barra'],
    municipalitySource: 'Camargo, Pedro & Melo (2023), citados na revisão',
    brazilDistribution:
      'Exclusiva do Brasil. Citada no Espírito Santo, Minas Gerais, Paraná e São Paulo em Silveira et al. (2002), e também em Alagoas, Rio de Janeiro e Santa Catarina nas listas de Pedro (2014), Camargo, Pedro & Melo (2023) e Nogueira (2023).',
    curious:
      'As “abelhas-limão” não seguem a rotina clássica de abelhas que lotam as pernas de pólen em flores: como o gênero Lestrimelitta é cleptobiótico, elas saqueiam mel, pólen e material de outros ninhos. Isso ajuda a entender por que uma colônia limão só se sustenta em áreas onde existem outras colônias hospedeiras por perto.',
    inLaw2019: true,
    law2019Note: 'Presente no item 6 da Lei nº 11.077/2019 (impressa com a grafia “Lestrimelitta ehrhardtii”, sem nome popular preenchido na linha).',
    cardSummary:
      'Abelha-limão de ~6,17 mm: metassoma castanho-ferrugíneo, manchas amarelo-marfim na face e cerdas longas na cabeça e antenas. Registrada em Colatina e Conceição da Barra.',
    searchExtra: 'abelha limao abelha-limao limão abelha-limão limao cleptobiotica',
    extraSources: [abelhaLimaoGenusSource],
  },

  'Lestrimelitta rufipes': {
    commonName: 'Iraxim',
    alternativeNames: ['Limão'],
    popularNamesNote: 'A revisão cita os nomes populares “limão” e “iraxim”. “Limão” também aparece no nome de outra espécie capixaba, Lestrimelitta ehrhardti (“abelha-limão”), e de outras espécies de Lestrimelitta fora do ES.',
    sizeText: 'Média de cerca de 7,5 mm',
    description:
      'Abelha de tamanho médio, com média em torno de 7,5 mm. Como é característico do gênero Lestrimelitta segundo referência citada (Oliveira et al., 2013), apresenta corpo extremamente polido e brilhoso, com coloração predominantemente castanho-escura.',
    nestingText:
      'A ficha da revisão do Incaper para Lestrimelitta rufipes apresenta distribuição nacional, localidades no ES, nomes populares e morfologia externa, mas não traz informação de nidificação ou de arquitetura do ninho para esta espécie. Como contexto de gênero (com referência específica citada ao lado), espécies de Lestrimelitta têm hábito cleptobiótico — isto é, obtêm provisões saqueando colônias de outras abelhas sociais — mas não atribuímos aqui um substrato ou tamanho de entrada específico que não conste na fonte.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Ninho não descrito na ficha',
    municipalities: ['Santa Teresa', 'Linhares'],
    municipalitySource: 'Marchi & Melo (2006) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'A revisão a descreve como amplamente distribuída no Brasil: listas de Pedro (2014) e Nogueira (2023) citam diversos estados das cinco grandes regiões (como AM, BA, CE, ES, GO, MA, MT, MG, PA, PR, PI, RS, RO, RR, SC, SP e TO), e Camargo, Pedro & Melo (2023) acrescentam MS e RJ.',
    curious:
      'Há um contraste curioso nesta ficha: nacionalmente é uma das espécies de abelha sem ferrão de distribuição mais ampla citada no texto da revisão, mas os únicos municípios capixabas citados nela são apenas Santa Teresa e Linhares. Os próprios autores da revisão lembram que o Espírito Santo tem poucos estudos de campo em comparação com os estados vizinhos — muitas ausências no papel podem refletir falta de amostragem, e não ausência real da abelha.',
    inLaw2019: true,
    law2019Note: 'Presente no item 7 da Lei nº 11.077/2019 (com “Limão, iraxim”).',
    photoPendingNote:
      'Não usamos fotos de Lestrimelitta limao nem de espécimes apenas identificados como Lestrimelitta sp. para ilustrar L. rufipes. As abelhas-limão têm corpos brilhantes parecidos entre si e exigem caracteres microscópicos confirmados.',
    cardSummary:
      'Abelha-limão brilhante de cor castanho-escura (~7,5 mm), distribuída por quase todo o país. No ES tem registros citados em Santa Teresa e Linhares.',
    searchExtra: 'iraxim limão limao iratim iraxim limao rufipes',
    extraSources: [abelhaLimaoGenusSource],
  },

  'Leurotrigona muelleri': {
    commonName: 'Lambe-olhos',
    alternativeNames: ['Mirim', 'Lambeolhos'],
    popularNamesNote:
      'A revisão cita “mirim” e “lambe-olhos” (e a Lei de 2019 escreve “Mirim, lambe olhos”). Na Lei de 2019 o nome “lambe-olhos” também foi associado a Schwarzula timida — ver a seção que compara a lei de 2019 com a revisão atual.',
    description:
      'Nas referências técnicas citadas pela revisão para o ninho (Mateus, Menezes & Vollet-Neto, 2013), as operárias são muito pequenas, com cerca de 2 mm, e corpo escuro e brilhante. A própria ficha da revisão do Incaper não informa tamanho médio em milímetros nem cor detalhada do tegumento — ela se detém na entrada de ninho e nos locais onde a colônia habita.',
    nestingText:
      'Nidifica em troncos de árvores, mas também ocupa com frequência cavidades em mourões e postes de cerca, alicerces de pedra, tijolos e canos de água de ferro. A entrada é um pequeno tubo de cerume escuro com cerca de 0,5 cm de diâmetro, que permite a passagem de mais de uma abelha por vez. As células de cria ficam dispostas em cachos e não têm invólucro.',
    nestingGroups: ['arvores', 'urbanas-cavidades'],
    shortNesting: 'Troncos, mourões e tijolos',
    municipalities: [],
    esRegionNote:
      'O Espírito Santo está incluído nas listas estaduais da revisão (por exemplo, entre os estados citados por Silveira et al., 2002, e Pedro, 2014), mas a ficha de L. muelleri na revisão não apresenta lista de municípios capixabas.',
    municipalitySource: 'Silveira, Melo & Almeida (2002); Pedro (2014); Nogueira (2023)',
    brazilDistribution:
      'Distribuição nacional ampla nas listas citadas pela revisão, envolvendo estados do Norte, Nordeste, Centro-Oeste, Sudeste e Sul (como BA, ES, MG, PR, SC, SP, GO, MA, MT, MS, PB, RO, AL, CE, RJ e TO, conforme a compilação).',
    curious:
      'É chamada de “pequena pérola” num capítulo técnico por causa de suas células de cria: redondas, claras e translúcidas, feitas quase só de cera e reunidas em cachos ligados por pontinhos de cera. E o nome popular vem do costume de pousar perto dos olhos de pessoas e animais para buscar o sal presente no suor e nas lágrimas — comportamento mansa, que costuma não picar (afinal, não têm ferrão funcional), mas incomoda pelo toque repetido.',
    inLaw2019: true,
    law2019Note: 'Presente no item 8 da Lei nº 11.077/2019 (como Leurotrigona muelleri, com “Mirim, lambe olhos”).',
    cardSummary:
      'Uma das menores do ES (cerca de 2 mm). Morando desde troncos até tijolos e canos, faz tubos de cerume escuro de 5 mm e agrupa células claras como pérolas.',
    searchExtra: 'lambe olhos lambe-olhos lambeolhos lambi olhos mirim lambe-olho',
  },

  'Melipona bicolor': {
    commonName: 'Guaraipo',
    alternativeNames: ['Guarubú', 'Pé-de-pau', 'Urusû-pé-de-páo'],
    sizeText: 'Cerca de 8,1 mm',
    description:
      'Abelha de tamanho médio (cerca de 8,1 mm), com pilosidade abundante. A cor geral do corpo é castanho-escura, com o tórax mais avermelhado (castanho-ferrugíneo), e o clípeo — placa na parte central inferior da face — é castanho-enegrecido com uma linha mediana amarela. A espécie é politípica, com duas subespécies reconhecidas: M. bicolor bicolor e M. bicolor schencki.',
    nestingText:
      'Nidifica geralmente na base das árvores, em ocos próximos ao solo, mas pode eventualmente ser encontrada em ocos no alto das árvores. O ninho fica dentro dessas cavidades vegetais.',
    nestingGroups: ['arvores'],
    shortNesting: 'Base e ocos de árvores',
    municipalities: ['Domingos Martins', 'Santa Teresa'],
    municipalitySource: 'Gonçalves & Brandão (2008) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Presente em Bahia, Espírito Santo, Minas Gerais, Paraná, Rio Grande do Sul, Rio de Janeiro, Santa Catarina e São Paulo, conforme as compilações citadas (Silveira et al., 2002; Pedro, 2014; Camargo, Pedro & Melo, 2023; Nogueira, 2023).',
    curious:
      'Quem visita as montanhas capixabas com mais chance de encontrá-la é quem procura florestas úmidas e frescas. Ela se adapta bem a ambientes úmidos e de altitude, como Mata Atlântica bem conservada, margens de rios e córregos e matas de galeria. E no Espírito Santo não ocorre a subespécie melânica de áreas frias do Sul: o registro capixaba corresponde a M. bicolor bicolor.',
    taxonomicNote:
      'No catálogo estadual da Lei de 2019 (item 9) a espécie aparece escrita com o nome do subgênero entre parênteses: Melipona (Eomelipona) bicolor. A revisão utiliza o nome binomial Melipona bicolor, sem subgênero no cabeçalho.',
    inLaw2019: true,
    law2019Note: 'Presente no item 9 da Lei nº 11.077/2019 (citada como Melipona (Eomelipona) bicolor, com “Guaraipo” etc.).',
    photoPendingNote:
      'Fotos comuns da internet para guaraipo misturam ocorrências do Sul e de outras subespécies (inclusive melânicas) ou mostram apenas o ninho em barro. Priorizamos não ilustrar com foto de outra subespécie sem aviso.',
    cardSummary:
      'Guaraipo de ~8,1 mm com tórax ferrugíneo e linha amarela no centro da face, ligada a florestas úmidas e serranas. No ES ocorre M. bicolor bicolor em Domingos Martins e Santa Teresa.',
    searchExtra: 'guaraipo guarapo guarubú guarubu pé de pau pe de pau urusú pé de páo urusû-pé-de-páo urucu pe de pau',
  },

  'Melipona capixaba': {
    commonName: 'Uruçu-capixaba',
    alternativeNames: ['Uruçu-preta', 'Uruçu-negra', 'Uruçu-das-terras-frias', 'Uruçu-preto'],
    popularNamesNote:
      'A revisão e a Lei nº 11.077/2019 citam “uruçu-preta, uruçu-negra, uruçu-das-terras-frias e uruçu-capixaba”. Documentos oficiais do Ministério do Meio Ambiente e do ICMBio também usam a forma “uruçu-preto”. O radical “uruçu” vem do tupi e significa, em síntese, grande abelha (referência da AME-ES citada ao lado).',
    sizeText: 'Cerca de 11 mm (operárias)',
    description:
      'Abelha robusta e de porte relativamente grande entre as Melipona do estado: operárias medem cerca de 11 mm e possuem pilosidade intensa, com predominância de pelos fulvo-pálidos (tom amarelado-acastanhado claro) e negros.',
    nestingText:
      'Nidifica em ocos de árvores. Por viver em formações florestais montanas e depender desses ninhos naturais em troncos, a conservação de árvores maduras e de fragmentos contínuos de Mata Atlântica Montana é essencial para as populações naturais.',
    nestingGroups: ['arvores'],
    shortNesting: 'Ocos de árvores em florestas montanas',
    municipalities: [
      'Santa Maria de Jetibá',
      'Domingos Martins',
      'Marechal Floriano',
      'Alfredo Chaves',
      'Vargem Alta',
      'Castelo',
      'Venda Nova do Imigrante',
      'Conceição do Castelo',
      'Brejetuba',
      'Afonso Cláudio',
    ],
    localitiesDetail: 'Os registros citados estão em municípios serranos; a própria revisão cita elevações entre 800 m e 1.200 m.',
    possibleMunicipalities: ['Divino de São Lourenço', 'Santa Teresa'],
    municipalitySource: 'Moure & Camargo (1994), Tavares, Carvalho & Soares (2010), Resende (2012) e Resende et al. (2014), citados na revisão',
    brazilDistribution:
      'Endêmica do Espírito Santo: em todas as referências citadas pela revisão, o único estado brasileiro indicado para a ocorrência natural desta espécie é o ES. Vive na Floresta Ombrófila Densa Montana ou na Floresta Ombrófila Aberta Montana, entre cerca de 800 m e 1.200 m de altitude, numa faixa estimada em torno de 3.450 km².',
    curious:
      'Ela foi descoberta e descrita para a ciência a partir da região de Domingos Martins, nas montanhas capixabas, e é considerada espécie-irmã da uruçu do Nordeste (Melipona scutellaris). Seu nome popular reúne tradição indígena e identidade territorial: “capixaba” aparece junto de nomes como “uruçu-das-terras-frias”, que resume bem o ambiente fresco e úmido onde ela se adaptou.',
    taxonomicNote:
      'A ficha da revisão escreve a autoria científica como Melipona capixaba Moure & Camargo, 1995 no título e cita estudos de Moure & Camargo (1994) no texto histórico. Aqui mantemos o nome binomial estável Melipona capixaba.',
    conservationNote:
      'É endêmica das montanhas capixabas e está na Lista Nacional de Espécies da Fauna Brasileira Ameaçadas de Extinção, na categoria EN (Em perigo). Essa classificação aparece tanto na revisão do Incaper (citando Fraga et al., 2019) quanto no sumário oficial do PAN Insetos Polinizadores do ICMBio e nas notas técnicas do MMA sobre a lista atualizada pela Portaria nº 148/2022. A prioridade para a uruçu-capixaba é a proteção das florestas montanas, de árvores com cavidades para ninho e das colônias que ainda persistem na natureza.',
    esEndemic: true,
    threatenedEN: true,
    inLaw2019: true,
    law2019Note: 'Presente no item 13 da Lei nº 11.077/2019 (como Melipona (Michmelia) capixaba). A lei exige projeto de conservação específico para criação comercial de espécies em lista oficial de ameaçadas (art. 16).',
    cardSummary:
      'Símbolo do ES e endêmica das nossas montanhas (800 a 1.200 m): robusta (~11 mm), peluda de tons negro e fulvo-claro, ameaçada na categoria EN (Em perigo).',
    searchExtra: 'urucu capixaba uruçu-capixaba urucu-preta urucu-negra uruçu preto preta negra uruçu das terras frias terras frias mombucão',
  },

  'Melipona fuliginosa': {
    commonName: 'Uruçu-boi',
    alternativeNames: ['Uruçu-preto', 'Mel-de-anta', 'Mandury-preto', 'Tapieira'],
    popularNamesNote:
      'A revisão lista ainda “tapii-ei”, “tapiieira”, “tapieira”, “uruçu”, “turuçu” e o nome indígena “nara-buná-bisuki”. Note que “uruçu-preto” e “tapieira” variam muito de uma região para outra, razão pela qual o nome popular precisa ser usado com cautela.',
    sizeText: 'De 12 mm a 14 mm — a maior das Melipona',
    description:
      'É descrita na revisão como um porte gigante dentro do próprio gênero Melipona: mede de 12 mm a 14 mm, sendo a maior dentre as Melipona. Tem corpo de cor negra e asas com tonalidade amarelo-ferrugínea.',
    nestingText:
      'Constrói ninhos em ocos de árvores, com preferência por viver em matas altas e sombreadas. A entrada fica, em geral, bem próxima do solo — e não tem a forma clássica esperada em muitas Melipona: é formada por um tubo em forma de trombeta.',
    nestingGroups: ['arvores'],
    shortNesting: 'Ocos de árvores perto do chão',
    municipalities: ['Sooretama', 'Domingos Martins'],
    localitiesDetail: 'A revisão informa que exemplares de coleção examinados por Camargo & Pedro (2008) foram coletados em 1953 no Parque de Sooretama (atual município de Sooretama).',
    municipalitySource: 'Cortopassi-Laurino (2004), Camargo & Pedro (2008), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'As listas antigas citadas por Silveira et al. (2002) indicavam apenas Acre e Amazonas para ela. Pedro (2014) e Nogueira (2023) citam também Bahia, Espírito Santo, Mato Grosso, Pará, Piauí e São Paulo, e Camargo, Pedro & Melo (2023) ampliam ainda para Amapá, Goiás, Maranhão, Rondônia e Roraima.',
    curious:
      'Poucos registros do catálogo têm uma pista temporal tão marcante quanto esta: os exemplares de Sooretama examinados por Camargo & Pedro (2008) datavam de 1953 — mais de sete décadas atrás. O próprio estudo citado pela revisão comenta que sua presença na Mata Atlântica sugere um passado com distribuição muito mais extensa, hoje fragmentado e possivelmente perdido em áreas onde a floresta original foi muito devastada.',
    evidenceNote:
      'Trate a ocorrência capixaba com ressalva especial: a revisão menciona registros em Sooretama e Domingos Martins, mas os exemplares destacados de Sooretama são de coletas de 1953. Registro bibliográfico antigo não garante que a espécie continue vivendo naqueles locais hoje — confirmações de campo com coletores especialistas são necessárias.',
    inLaw2019: true,
    law2019Note: 'Presente no item 14 da Lei nº 11.077/2019 (citada como Melipona (Michmelia) fuliginosa, com “uruçu-boi” etc.).',
    photoPendingNote:
      'Não encontramos no Wikimedia Commons fotografia de boa resolução e licença livre comprovada para ilustrar Melipona fuliginosa com segurança — imagens de “uruçu-preto” na internet misturam esta espécie com Melipona capixaba, M. rufiventris e M. scutellaris. Exibimos apenas este painel sinalizado.',
    cardSummary:
      'A maior Melipona do catálogo (12 a 14 mm), negra com asas amarelo-ferrugíneas e entrada em forma de trombeta perto do chão. No ES há registros antigos — os de Sooretama datam de 1953.',
    searchExtra: 'urucu boi uruçu-boi urucu-boi urucu-boi mela-de-anta mel de anta mandury preto tapieira tapiieira tapieira turuçu turucu',
  },

  'Melipona marginata': {
    commonName: 'Manduri',
    alternativeNames: ['Monduri', 'Manduri-menor', 'Taipeira', 'Mandurium'],
    popularNamesNote:
      'A revisão reúne ainda “urussú-mirim”, “minduri”, “guarupú do mecudo” e “gurupu-do-miúdo”. São muitas variantes de grafia e som para a mesma abelha em diferentes localidades.',
    description:
      'A ficha da revisão não informa comprimento corporal em milímetros. O destaque dado é a organização em duas subespécies — Melipona marginata marginata e Melipona marginata carioca — e a inserção da forma presente no sudeste na encosta atlântica montanhosa, entre o Rio de Janeiro e o Espírito Santo.',
    nestingText:
      'Nidifica preferencialmente nas árvores e, excepcionalmente, nas paredes de casas de taipa do interior — mas sempre em lugares secos e expostos ao sol. O orifício de entrada tem cerca de 4,5 mm de diâmetro, o que permite a passagem de apenas uma abelha por vez.',
    nestingGroups: ['arvores'],
    shortNesting: 'Árvores, em local seco e ensolarado',
    municipalities: ['Domingos Martins', 'Linhares', 'Santa Teresa', 'Sooretama'],
    localitiesDetail: 'Registros incluem cidades serranas (Domingos Martins e Santa Teresa) e áreas do norte/noroeste capixaba (Linhares e Sooretama).',
    municipalitySource: 'Moure (1971), Gonçalves & Brandão (2008), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. O texto da revisão destaca que a distribuição da subespécie ligada ao sudeste é do Rio de Janeiro ao Espírito Santo, delimitada pela encosta atlântica das Serras da Mantiqueira e de Caparaó (Moure, 1971), e cita estados como BA, MG, RJ e SP em diferentes listas (as compilações citadas apresentam divergências pontuais de UFs, detalhadas no próprio artigo).',
    curious:
      'Um detalhe taxonômico ligado diretamente ao Espírito Santo: quando Moure (1971) descreveu a subespécie Melipona marginata carioca, utilizou alguns parátipos coletados em Linhares, no ES. Parátipos são exemplares complementares da série estudada para formalizar a descrição — uma lembrança de que coleções de insetos guardam material capixaba que ajuda a definir nomes científicos.',
    inLaw2019: true,
    law2019Note: 'Presente no item 10 da Lei nº 11.077/2019 (citada como Melipona (Eomelipona) marginata, com “manduri, monduri” entre os nomes listados).',
    cardSummary:
      'Manduri ligado às encostas da Mantiqueira e de Caparaó (RJ ao ES), com ocorrência de M. marginata carioca. Prefere ninho em árvore, local seco e ensolarado, com entrada de 4,5 mm.',
    searchExtra: 'manduri monduri mandurim minduri mandurium taipeira taipeira taipeira guarupu do miudo monduri marginata carioca manduri-menor',
  },

  'Melipona mondury': {
    commonName: 'Uruçu-amarela',
    alternativeNames: ['Mondury', 'Monduri', 'Tujuba', 'Tuiuva'],
    popularNamesNote:
      'A revisão cita “mondury, tuiuva, tujuva, tujuba, monduri, mondiri e uruçu-amarela”. A página institucional do Incaper também usa “uruçu-amarela” e “monduri” para abelhas criadas no ES; a base GBIF/ChecklistBank consultada registra também o apelido “bugia”.',
    description:
      'A ficha da revisão não informa tamanho corporal em milímetros. Sua caracterização mais importante na revisão estadual é geográfica e taxonômica: é a uruçu-amarela da Mata Atlântica, uma espécie exclusiva do Brasil e muito distribuída nos municípios citados para o Espírito Santo, distinta da forma do cerrado.',
    nestingText:
      'Nidifica em ocos de árvores. Lá dentro, os favos de cria são construídos na horizontal e protegidos por invólucro de cerume.',
    nestingGroups: ['arvores'],
    shortNesting: 'Ocos de árvores',
    municipalities: [
      'Anchieta',
      'Barra de São Francisco',
      'Cariacica',
      'Colatina',
      'Conceição da Barra',
      'Domingos Martins',
      'Guarapari',
      'Itarana',
      'Linhares',
      'Santa Leopoldina',
      'Santa Teresa',
      'São Domingos do Norte',
      'São Mateus',
      'São Roque do Canaã',
      'Sooretama',
      'Viana',
    ],
    localitiesDetail: 'A lista original inclui ainda a referência a Córrego do Ita (em Barra de São Francisco) e a São João Petrópolis (ligada a Santa Teresa no texto).',
    municipalitySource: 'Melo (2003), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Os registros citados nas listas reunidas pela revisão abrangem Bahia, Espírito Santo, Minas Gerais, Paraná, Rio de Janeiro, Santa Catarina e São Paulo; Pedro (2014) e Nogueira (2023) fazem menção com ressalvas ao RS, e Nogueira (2023) também cita CE.',
    curious:
      'Durante muitas décadas, quase toda “uruçu-amarela” da região Sudeste era chamada na literatura de Melipona rufiventris. Melo (2003) estudou detalhes morfológicos dos exemplares e concluiu que o grupo precisava ser separado: os insetos do cerrado continuariam como M. rufiventris, enquanto os da faixa entre Santa Catarina e a Bahia pertencem a Melipona mondury — conclusão apoiada no exame de espécimes coletados em Santa Teresa (ES).',
    taxonomicNote:
      'Esta separação explica por que textos antigos — e até catálogos taxonômicos anteriores a 2003 — citam Melipona rufiventris para o Espírito Santo. Também mostra por que se deve ter cuidado com fotos na internet etiquetadas como “M. rufiventris” e distribuídas por outras regiões sem informação de local: usamos aqui a identificação taxonômica da revisão do Incaper.',
    inLaw2019: true,
    law2019Note: 'Presente no item 15 da Lei nº 11.077/2019 (como Melipona (Michmelia) mondury, já associada a “uruçu amarela” na lei).',
    cardSummary:
      'É a uruçu-amarela da Mata Atlântica (não M. rufiventris do cerrado!). Criada no ES e com 16 municípios citados na revisão; nidifica em ocos com favos horizontais.',
    searchExtra: 'urucu amarela uruçu-amarela uruçu amarela mondury monduri mondiry mondiri tujuba tujuba tuiuva tujuva bugia rufiventris',
  },

  'Melipona quadrifasciata': {
    commonName: 'Mandaçaia',
    alternativeNames: [],
    sizeText: 'Média de cerca de 8,2 mm',
    description:
      'Tem corpo geralmente preto, brilhante, com tamanho médio de cerca de 8,2 mm, cabeça e tórax pretos, asas de cor ferrugínea e abdômen marcado por listas (faixas) amarelas. No Espírito Santo ocorre a subespécie M. quadrifasciata anthidioides, em que as listas amarelas do segundo ao quinto segmento abdominal (tergos) são interrompidas — diferente de M. quadrifasciata quadrifasciata, que as tem contínuas.',
    nestingText:
      'Constroem ninhos principalmente em ocos de árvores, mas já foram registradas ocupando ninhos abandonados de formigas no solo, casinhas/ninhos de joão-de-barro e caixas usadas na apicultura. O orifício de entrada tem cerca de 8 mm de diâmetro. Lá dentro, as células de cria formam discos horizontais ou em espiral (helicoidais), envolvidos por invólucro.',
    nestingGroups: ['arvores', 'urbanas-cavidades'],
    shortNesting: 'Ocos de árvores e cavidades',
    municipalities: ['Domingos Martins', 'Santa Teresa'],
    municipalitySource: 'Aidar & Kerr (2001), Boti et al. (2005), Batalha Filho et al. (2009) e Waldschmidt et al. (2002)',
    brazilDistribution:
      'Distribuição ampla em estados do Sudeste, Sul, Centro-Oeste e parte do Nordeste (listas citadas incluem BA, ES, GO, MG, MS, PE, PR, RJ, RS, SC e SP, com inclusões posteriores de AL, PB, SE e AL).',
    curious:
      'A ocorrência da mandaçaia no Espírito Santo está registrada na literatura desde 1932 (trabalho de Schwarz). Estudos citados pela revisão sugerem que sua presença no estado está ligada às elevações maiores ao longo das cadeias de montanhas de Minas Gerais, Espírito Santo e Bahia — e que ela tende a faltar nas planícies quentes do norte capixaba e do sul da Bahia. Ao mesmo tempo, suas casas podem ser bem inesperadas: já apareceu em ninho de joão-de-barro e até em caixa de Apis mellifera!',
    inLaw2019: true,
    law2019Note: 'Presente no item 12 da Lei nº 11.077/2019 (citada como Melipona (Melipona) quadrifasciata, com “Mandaçai” na grafia impressa).',
    cardSummary:
      'Negra e brilhante (~8,2 mm) com listas amarelas no abdômen: no ES ocorre a subespécie anthidioides (listas interrompidas). Criada no Estado; registros em Domingos Martins e Santa Teresa.',
    searchExtra: 'mandacaia mandaçaia mandacaya manaçaia manacaia anthidioides amanacaia',
  },

  'Melipona quinquefasciata': {
    commonName: 'Uruçu-do-chão',
    alternativeNames: ['Mandaçaia-do-chão', 'Urusû-do-chão'],
    popularNamesNote:
      'A revisão cita várias grafias regionais: uruçu-do-chão, mandaçaia-do-chão, mandasaia-do-chão, mandassaia-do-chão, urusû e urusû-do-chão, além do nome “mandury” e denominações indígenas como “tumbihkihrasd-ivihgwih” e “erereú-amarilla-de-tierra”.',
    description:
      'A revisão não apresenta medida corporal nem descrição de coloração para esta espécie na seção da ficha. As informações reunidas concentram-se nos nomes populares ligados ao hábitat do solo e na profundidade em que constrói o ninho.',
    nestingText:
      'Nidifica em cavidades no chão, a profundidades que podem variar de 40 cm a 4,80 metros! Isso depende da dimensão do cupinzeiro ou formigueiro abandonado que ela ocupa — ou de falhas naturais na rocha/argila. Seus ninhos podem reunir de 3 a 9 discos de cria dispostos na horizontal.',
    nestingGroups: ['terra'],
    shortNesting: 'Cavidades subterrâneas no chão',
    municipalities: [],
    esRegionNote:
      'A revisão informa apenas que a espécie foi registrada no “Sul do Espírito Santo”, citando trabalhos de 1911 (Mariano Filho) e 1932 (Schwarz), sem nomear municípios.',
    municipalitySource: 'Mariano Filho (1911) e Schwarz (1932), citados pela revisão',
    brazilDistribution:
      'Presente no Espírito Santo e em vários estados do Sudeste, Centro-Oeste e Sul (listas citadas incluem ES, GO, MG, MS, MT, PR, RO, RS e SP, com inclusões de Ceará, Distrito Federal, Rio de Janeiro, Santa Catarina e Tocantins nas compilações posteriores).',
    curious:
      'Chamá-la de “do-chão” é literal e esconde uma arquitetura impressionante: ela consegue descer até quase 5 metros abaixo da superfície para instalar o ninho, aproveitando galerias de velhos cupinzeiros e formigueiros ou rachaduras naturais do solo. Justamente por isso é vulnerável quando abrem-se roças profundas ou se destroem barrancos e a mata ao redor.',
    conservationNote:
      'É uma espécie ligada diretamente à conservação do solo e da cobertura vegetal. O artigo cita trabalhos do Nordeste (“A uruçu-do-chão no Nordeste: extrativismo de mel e esforços para a preservação da espécie”) voltados justamente à preocupação com a sobrevivência dessas colônias subterrâneas.',
    inLaw2019: true,
    law2019Note: 'Presente no item 11 da Lei nº 11.077/2019 (citada como Melipona (Melikerria) quinquefasciata, com “uruçu do chão, mandaçaia do chão” etc.).',
    photoPendingNote:
      'A maioria das fotos rotuladas como uruçu-do-chão mostra o buraco no solo, barro retirado ou potes de mel abertos, ou vem de sites sem licença livre clara. Não usamos imagem de buraco genérico no lugar de uma foto identificada da espécie.',
    cardSummary:
      'Uruçu-do-chão (mandaçaia-do-chão): usa cavidades a 40 cm até 4,80 m de profundidade no solo — em antigos formigueiros ou cupinzeiros abandonados. Registrada no Sul do ES em fontes antigas.',
    searchExtra: 'urucu do chão uruçu-do-chão urucu-do-chao mandaçaia do chão mandacaia do chao mandaçai do chão urusú do chão mandury-do-chao',
  },

  'Nannotrigona testaceicornis': {
    commonName: 'Iraí',
    alternativeNames: [],
    sizeText: 'Cerca de 4 mm',
    description:
      'Abelha mansa, com aproximadamente 4 mm de comprimento. Sua cor é predominantemente preta, com cerdas (pelos) grisalhas que dão aspecto acinzentado em algumas áreas do corpo, e asas esfumaçadas no terço apical, ou seja, na ponta.',
    nestingText:
      'Nidifica nos mais variados tipos de substratos e adapta-se bem em construções humanas, ocorrendo em edificações urbanas. A entrada é um tubo feito de cerume que as operárias fecham à noite. Os favos de cria são helicoidais (em espiral), mas também podem ser horizontais, com invólucro envolvendo a criação e presença de células reais.',
    nestingGroups: ['urbanas-cavidades'],
    shortNesting: 'Vários substratos, inclusive casas',
    municipalities: ['Santa Teresa'],
    municipalitySource: 'Boti et al. (2005), trabalho citado na revisão',
    brazilDistribution:
      'Nas listas citadas pela revisão aparece em Bahia, Espírito Santo, Goiás, Minas Gerais, Rio de Janeiro e São Paulo (Silveira et al., 2002), com acréscimo de Mato Grosso do Sul, Paraná, Rio Grande do Sul e Santa Catarina em Pedro (2014) e Nogueira (2023), e Tocantins incluído por Camargo, Pedro & Melo (2023).',
    curious:
      'O nome popular mais consolidado é “iraí”, mas na revisão não há lista de apelidos longa — o destaque vem da facilidade com que ela habita espaços humanos (inclusive edificações urbanas) e fecha o tubo de entrada durante a noite. Em artigo científico de 2026 publicado na revista Neotropical Entomology, o iraí é citado como importante polinizador de lavouras como melão, girassol e morango — pesquisas recentes estudam justamente os riscos de inseticidas à base de azadiractina para essas abelhas.',
    inLaw2019: true,
    law2019Note: 'Presente no item 16 da Lei nº 11.077/2019 (com nome popular “Iraí”).',
    photoPendingNote:
      'Existe fotografia licenciada livremente e em boa resolução (2.048 px, licença CC BY-SA 4.0, de Carlos Alexandre Mattos Raposo) disponível na página original do Wikimedia Commons. Você pode visualizá-la diretamente lá pelo link na coluna lateral desta ficha. Neste portal, preferimos manter apenas cópias locais que tenhamos verificado integralmente em alta definição — por isso deixamos este espaço reservado sinalizado, sem embutir miniaturas ampliadas ou imagens de origem não confirmada.',
    cardSummary:
      'Iraí: pequena (~4 mm), preta de pelos grisalhos e ponta das asas esfumaçada, mansa e urbanista. Tubo de entrada de cerume fechado à noite; registro citado em Santa Teresa.',
    searchExtra: 'irai iraí iraí abelha irai tujumirim',
    extraSources: [abelhasNativasDiversitySource],
  },

  'Oxytrigona cagafogo': {
    commonName: 'Caga-fogo',
    alternativeNames: [],
    popularNamesNote:
      'A revisão confirma que é conhecida no Espírito Santo como “caga-fogo”. Na Lei nº 11.077/2019 (item 18, linha antiga de Oxytrigona tataira) aparecem também os nomes “tataira, cagafogo, barra-fogo, botafogo” e variantes indígenas como “eitátá”, “ei-tata”, “eirá-tata” e “atura”.',
    description:
      'A revisão não informa tamanho em milímetros para esta espécie. Descreve abelhas com tegumento de cor castanho-enegrecida, tíbias (parte principal da perna traseira) subtriangulares e asa anterior parcialmente escurecida.',
    nestingText:
      'Nidifica em ocos de árvores, conforme informação sumária de nidificação presente na revisão, sem detalhamento adicional de formato de entrada ou arranjo das células.',
    nestingGroups: ['arvores'],
    shortNesting: 'Ocos de árvores',
    municipalities: [],
    esRegionNote:
      'A revisão declara que esta espécie ocorre no Espírito Santo, mas não apresenta lista de municípios capixabas na ficha dela.',
    municipalitySource: 'Dado de ocorrência estadual citado na revisão do Incaper',
    brazilDistribution:
      'Na ficha da revisão, a distribuição da espécie aparece em relação à separação taxonômica de Oxytrigona tataira: apenas a ocorrência no Espírito Santo é destacada como confirmada para O. cagafogo naquele trecho (listas antigas misturavam os dois nomes).',
    curious:
      'Por que o apelido “caga-fogo” ficou, mas o nome científico mudou? Durante muito tempo, quem coletava essa abelha no Espírito Santo a chamava de Oxytrigona tataira, tratando cagafogo como apenas um sinônimo. Um estudo de taxonomia integrativa (que combina anatomia e outras evidências, citado no artigo como Ramos et al., “no prelo” na época da revisão) demonstrou que são espécies distintas e que a forma que realmente ocorre no ES é Oxytrigona cagafogo.',
    taxonomicNote:
      'Além da separação de O. tataira, existe o caso de Oxytrigona flaveola (Friese, 1900): Pedro (2014), Camargo, Pedro & Melo (2023) e Nogueira (2023) citavam ocorrência de O. flaveola no ES por causa de localidades-tipo informadas por Friese (1900). Mas a revisão aponta, com base em Ramos, Oliveira & Schnadelbach (in prep.), que certamente se trata de erro de interpretação da localidade-tipo — por isso O. flaveola (item 17 da Lei de 2019) não está entre as 40 espécies da revisão.',
    evidenceNote:
      'Por ser fruto de separação taxonômica recente, registros mais antigos (ou bancos de dados que ainda não atualizaram sinônimos) podem listar ocorrências do ES sob o nome Oxytrigona tataira. Presença municipal atual precisa de confirmação baseada na nova identificação.',
    inLaw2019: true,
    law2019Note: 'Corresponde ao item 18 da Lei de 2019, publicado como Oxytrigona tataira (na Lei havia também o item 17, O. flaveola, que não foi mantido na revisão).',
    photoPendingNote:
      'Regra rígida deste catálogo para esta espécie: não usamos fotos que estão na internet com o rótulo Oxytrigona tataira ou Oxytrigona sp. Muitas fotos etiquetadas com o nome antigo mostram a própria cagafogo capixaba ou a tataíra verdadeira sem distinção possível — colocar qualquer uma seria arriscar ensinar o inseto errado.',
    cardSummary:
      'Caga-fogo do Espírito Santo: muda de identidade! Os registros antes chamados O. tataira no ES passaram para O. cagafogo, após estudo de taxonomia integrativa citado pela revisão.',
    searchExtra: 'caga fogo caga-fogo cagafogo tataira tataíra tataíra oxytrigona tataira flaveola barra-fogo botafogo eitátá',
  },

  'Paratrigona subnuda': {
    commonName: 'Mirim-sem-brilho',
    alternativeNames: ['Jatahy-da-terra', 'Mirins-da-terra'],
    popularNamesNote:
      'A revisão escreve os nomes populares “jatahy-da-terra, mirim-sem-brilho, mirins-da-terra”. A busca deste portal reconhece também a grafia modernizada “jataí-da-terra”.',
    sizeText: 'De 4,5 mm a 4,7 mm',
    description:
      'É uma abelha pequena, com comprimento entre 4,5 mm e 4,7 mm. O próprio apelido “mirim-sem-brilho” reflete a leitura popular das pequenas abelhas do grupo que se diferenciam de outras mirins mais brilhantes, embora a revisão não detalhe cores corporais nesta ficha.',
    nestingText:
      'O ninho é subterrâneo (informação creditada a Camargo & Moure, 1994 na revisão). A ficha da revisão informa o ninho subterrâneo e não entra em detalhes sobre profundidade, abertura externa ou invólucro.',
    nestingGroups: ['terra'],
    shortNesting: 'Ninho subterrâneo',
    municipalities: ['Sooretama', 'Linhares'],
    localitiesDetail: 'Em Linhares, a espécie foi amostrada usando armadilha de Malaise (técnica de coleta de insetos usada em inventários); o exemplar inicialmente foi identificado como Paratrigona glabrata.',
    municipalitySource: 'Nemésio, Santos Júnior & Buys (2016) para Sooretama e Gonçalves & Brandão (2008) para a amostra de Linhares',
    brazilDistribution:
      'Exclusiva do Brasil. Listas de Silveira et al. (2002) citavam Minas Gerais, Paraná, Rio de Janeiro, Rio Grande do Sul, Santa Catarina e São Paulo (sem ES). Pedro (2014) e Nogueira (2023) ampliam para Bahia e Pará; e Camargo, Pedro & Melo (2023) acrescentam formalmente o Espírito Santo na lista.',
    curious:
      'Por muito tempo o Espírito Santo não aparecia nas listas resumidas de P. subnuda! Quem abriu caminho foi o trabalho de Gonçalves & Brandão (2008), que coletou exemplares com armadilha de Malaise em Linhares — só que esses exemplares receberam na época o nome Paratrigona glabrata. Mais de uma década depois, Camargo, Pedro e Melo (2023) trataram P. glabrata como sinônimo júnior de P. subnuda, unindo os dois registros.',
    taxonomicNote:
      'Paratrigona glabrata Moure, 1989 é tratado por Camargo, Pedro e Melo (2023) como sinônimo júnior de Paratrigona subnuda Moure, 1947. Se você procurar por “glabrata” neste catálogo, vai encontrar esta ficha.',
    inLaw2019: true,
    law2019Note: 'Presente no item 19 da Lei nº 11.077/2019 (como Paratrigona subnuda, com “Jatahy-da-terra, mirim-sem-brilho, mirins-da-terra”).',
    photoPendingNote:
      'Não há no Wikimedia Commons categoria de imagens específica e inequivocamente curada para esta espécie — fotos avulsas com esse nome podem não ter passado por revisão de identificação.',
    cardSummary:
      'Pequena (4,5 a 4,7 mm), subterrânea e antes conhecida em Linhares sob o nome Paratrigona glabrata (hoje sinônimo). Registrada em Sooretama e Linhares.',
    searchExtra: 'paratrigona glabrata glabrata mirim sem brilho mirim-sem-brilho jataí-da-terra jatahy-da-terra jatai da terra mirins da terra',
  },

  'Partamona ailyae': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    sizeText: 'Porte grande (mm não informado)',
    description:
      'Descrita na revisão como abelha grande, de integumento (superfície externa do corpo) preto, com a membrana das asas levemente ferrugínea e microtríquias pretas deixando as veias das asas com aspecto escuro. Tem grande parecido com Partamona sooretamae, diferindo dela principalmente pela coloração das asas.',
    nestingText:
      'Nidifica em termiteiros (cupinzeiros): seja em estruturas construídas sobre tocos de árvores secas ou podres, na base de troncos de árvores vivas, ou em termiteiros elevados (epígeos) e subterrâneos. Em alguns casos constrói câmaras acessórias exclusivamente para abrigar potes de mel! Uma peculiaridade marcante é o cerume fortemente avermelhado, com o qual constrói potes, invólucro e células de cria.',
    nestingGroups: ['termiteiros'],
    shortNesting: 'Termiteiros variados (cerume avermelhado)',
    municipalities: ['Sooretama'],
    localitiesDetail: 'Amostrada na Reserva Natural Vale, no município de Sooretama.',
    municipalitySource: 'Amostragem de Nemésio, Santos Júnior & Buys (2016), citada na revisão',
    brazilDistribution:
      'Segundo referência citada na revisão (Camargo & Pedro, 2003), sua amplitude no Brasil vai desde as matas úmidas do sudoeste da Amazônia até os campos cerrados do centro do país e as regiões mais secas do Piauí. Listas estaduais tradicionais incluíam Acre, Amazonas, Ceará, Goiás, Maranhão, Minas Gerais, Mato Grosso do Sul, Mato Grosso, Pará, Piauí, Rondônia, Tocantins e São Paulo — não incluindo o ES.',
    curious:
      'Onde essa Partamona mora? Muitas vezes dentro da própria casa dos cupins! Seu cerume avermelhado forte chama a atenção e difere bastante da cera mais escura de várias abelhas vizinhas. E ela reserva salas extras (câmaras acessórias) só para os potes de mel — arquitetura social engenhosa dentro de um termiteiro.',
    inLaw2019: false,
    law2019Note: 'Não constava no Anexo Único da Lei nº 11.077/2019 (que só trazia três Partamona: P. criptica, P. helleri e P. sooretamae). Foi incluída no conjunto de 40 da revisão científica do Incaper.',
    evidenceNote:
      'A revisão do Incaper faz uma ressalva clara: Partamona ailyae não consta no Catálogo Moure (Camargo, Pedro & Melo, 2023) como ocorrência para o Espírito Santo. Ela entra nas 40 espécies porque Nemésio, Santos Júnior & Buys (2016) a amostraram na Reserva Natural Vale (Sooretama). É um registro localizado e específico, não comprovação de distribuição ampla pelo estado.',
    photoPendingNote:
      'Esta espécie é muito parecida com Partamona sooretamae — distinguindo-se sobretudo pela tonalidade das asas, detalhe que raramente fica nítido em fotos de celular. Por isso jamais colocaríamos aqui foto genérica de “cupira” ou de Partamona sp. em um ninho de barro.',
    cardSummary:
      'A única Partamona ailyae entre as 40: mora em cupinzeiros com cerume bem avermelhado e câmaras extras para o mel. Registrada na Reserva Natural Vale (Sooretama), mas ainda fora do Catálogo Moure para o ES.',
    searchExtra: 'partamona ailyae partamona cupira boca de sapo partamona sp',
  },

  'Partamona criptica': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    description:
      'A revisão não informa tamanho em milímetros para esta espécie. O texto explica o quanto ela se parece com Partamona helleri, sobretudo pelas asas escurecidas — e as duas ocorrem em simpatria (ou seja, convivem na mesma região!). Para distinguir uma da outra são usados caracteres bem pequenos: cerdas da base do escapo antenal mais curtas (cerca de 1 a 1,3 vez o diâmetro do escapo) e uma estria/listra lateral na face (parocular) mais larga abaixo das fóveas, com bordas pouco nítidas na maioria dos exemplares.',
    nestingText:
      'Nidifica em termiteiro ativo que esteja dentro do oco de um tronco de árvore. É diferente de nidificar livremente em paredes ou galhos: ela procura essa associação com o cupinzeiro ativo abrigado na árvore.',
    nestingGroups: ['termiteiros'],
    shortNesting: 'Cupinzeiro ativo em oco de tronco',
    municipalities: ['Baixo Guandu', 'Colatina', 'Domingos Martins', 'Fundão', 'Santa Teresa', 'São Domingos do Norte'],
    municipalitySource: 'Pedro & Camargo (2003), Gonçalves & Brandão (2008) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Segundo Pedro & Camargo (2003) e as referências citadas na revisão, ocorre na Mata Atlântica de São Paulo, Rio de Janeiro, Espírito Santo e Minas Gerais, com Bahia acrescentada por Camargo, Pedro & Melo (2023).',
    curious:
      'Se duas espécies quase irmãs voam juntas no mesmo pedaço de floresta, como os cientistas conseguem separá-las? Com lupa e medida microscópica: olhando o tamanho de pequenas cerdas na base da antena e uma faixa fina ao lado dos olhos. Uma reportagem do G1 que consulta o Guia da Epagri reforça esse ponto: mesmo para conhecedores, apenas com auxílio de lupa é possível diferenciar essas “bocas-de-sapo”.',
    popularNamesNote:
      'Nem a revisão do Incaper nem o Anexo da Lei de 2019 preenchem nome popular para esta espécie. Em notícia com base no Guia da Epagri (referência linkada), P. criptica é mencionada junto com P. helleri como “boca-de-sapo” no contexto da Santa Catarina — por isso evitamos tratar “boca-de-sapo” como um nome popular exclusivo dela no ES.',
    inLaw2019: true,
    law2019Note: 'Presente no item 20 da Lei nº 11.077/2019 (como Partamona criptica, linha sem nome popular preenchido).',
    photoPendingNote:
      'Como ocorre em simpatria com Partamona helleri e só se distingue dela por detalhes antenais minúsculos (cerdas do escapo de cerca de uma vez o diâmetro do escapo), fotografias de campo soltas sem coleta de exame não garantem a identificação.',
    cardSummary:
      'Sem nome popular fixado na revisão: parece com P. helleri e coexiste com ela. Nidifica em cupinzeiro ativo dentro de oco de árvore. Citada em 6 municípios, de Baixo Guandu a Domingos Martins.',
    searchExtra: 'partamona criptica partamona críptica boca de sapo boca-de-sapo',
    extraSources: [bocaDeSapoEpagriNewsSource],
  },

  'Partamona helleri': {
    commonName: commonNameNotConsolidated,
    alternativeNames: ['Boca-de-sapo'],
    popularNamesNote:
      'A ficha da revisão do Incaper e o Anexo da Lei nº 11.077/2019 (item 21) não preenchem nome popular para ela. Entretanto, “boca-de-sapo” é registrado como nome vernacular português para Partamona helleri no banco GBIF/ChecklistBank e aparece associado a ela e a P. criptica no guia da Epagri citado pelo G1. Nomes como “cupira” ou “cupira-preta” circulam amplamente associados a outras espécies do gênero (como Partamona cupira, que não consta da lista do ES na revisão); por isso corrigimos aqui o antigo rótulo isolado “Cupira” do catálogo anterior, que não tinha essa precisão.',
    sizeText: 'Cerca de 6,2 mm (valor aproximado da descrição)',
    description:
      'Descrita na revisão como abelha de porte médio a grande — o texto cita um valor próximo de 6,2 mm (impresso como intervalo “6,3 mm a 6,23 mm” no artigo). Tem corpo predominantemente preto (integumento negro) e mandíbulas predominantemente ferrugíneas (amarelado-avermelhadas), com ponta de tom ferrugíneo mais escuro e côndilos (articulações) pretos.',
    nestingText:
      'Constrói ninhos numa variedade grande de cavidades: usa raízes de plantas epífitas, ninhos abandonados de aves, buracos diversos e pode ter ninhos aéreos. Diferentemente de várias outras espécies do mesmo gênero, em geral não são ninhos associados a térmitas/cupins.',
    nestingGroups: ['urbanas-cavidades'],
    shortNesting: 'Várias cavidades, até aéreas',
    municipalities: [
      'Barra de São Francisco',
      'Colatina',
      'Conceição da Barra',
      'Fundão',
      'Itarana',
      'Linhares',
      'Santa Leopoldina',
      'Santa Teresa',
      'Sooretama',
      'São Domingos do Norte',
      'Viana',
    ],
    localitiesDetail: 'O artigo também cita outras localidades entre parênteses: Córrego do Itá, Santo Antônio e São João de Petrópolis.',
    municipalitySource: 'Pedro & Camargo (2003), Gonçalves & Brandão (2008), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Acompanha a Mata Atlântica desde o Nordeste de Santa Catarina até a região de Salvador (BA), chegando a oeste até o Vale do São Francisco em Minas Gerais; cita-se também PB, PE e SE nas listas citadas na revisão.',
    curious:
      'Ela quebra uma regra popular sobre as “Partamona do cupim”: enquanto parentes próximas (como P. criptica e P. ailyae) se instalam dentro de termiteiros, P. helleri geralmente não precisa de cupim e aceita quase qualquer canto abrigado — até raízes suspensas de epífitas e velhos ninhos de aves abandonados.',
    inLaw2019: true,
    law2019Note: 'Presente no item 21 da Lei nº 11.077/2019 (linha sem nome popular preenchido).',
    cardSummary:
      'Tem 11 municípios citados no ES e ninhos versáteis — em raízes de epífitas, ninhos de aves ou cavidades, geralmente sem depender de cupim. É uma das “bocas-de-sapo” de nome popular.',
    searchExtra: 'partamona helleri cupira cupira-preta boca de sapo boca-de-sapo abelha boca de sapo toad mouth',
    extraSources: [bocaDeSapoEpagriNewsSource, law2019Source],
  },

  'Partamona sooretamae': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    sizeText: 'Cerca de 6,14 mm (operárias)',
    description:
      'Abelha de corpo predominantemente preto e tamanho total em torno de 6,14 mm, com asas ferrugíneo-escuras e veias alares enegrecidas. Segundo dados citados na revisão, os machos desta espécie são desconhecidos. O epíteto científico homenageia Sooretama, mas com significado indígena: a palavra “sooretama” significa em tupi “floresta atlântica”.',
    nestingText:
      'Ninho ainda desconhecido pela ciência! A revisão informa expressamente: “o ninho da espécie é desconhecido (Pedro; Camargo, 2003)”. Ou seja, sua existência foi documentada por coletas de operárias, mas a fonte não conhece o lugar nem a arquitetura do ninho. Por respeito à ciência, esta ficha não inventa tipo de entrada nem tamanho de células.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Ninho desconhecido',
    municipalities: ['Itarana', 'Colatina', 'Conceição da Barra', 'Domingos Martins', 'Linhares', 'Sooretama', 'Santa Teresa', 'Viana'],
    localitiesDetail: 'A revisão inclui também a localidade de São João de Petrópolis entre os registros citados para o ES.',
    municipalitySource: 'Pedro & Camargo (2003), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Endêmica da Mata Atlântica — exclusiva do Brasil e restrita à floresta atlântica, com ocorrência citada na Bahia e no Espírito Santo (Camargo, Pedro & Melo, 2023; Nogueira, 2023). É importante diferenciar “endêmica da Mata Atlântica” de “endêmica apenas do Espírito Santo”.',
    curious:
      'Poucas fichas deixam o visitante tão perto da fronteira do desconhecido: para esta abelha, três informações básicas continuam por descobrir — o ninho (desconhecido), os machos (desconhecidos na revisão) e sua amplitude completa. E a etimologia é um poema botânico: seu nome deriva de uma palavra tupi para a própria “floresta atlântica”.',
    taxonomicNote:
      'A revisão informa a localidade-tipo associada à descrição como Itarana–ES (“espécie tipo de Itarana–ES” no texto). Por isso, apesar de o nome fazer lembrar o município de Sooretama, o registro ligado à descrição formal é de Itarana. Pedra de nomenclatura curiosa: P. sooretamae é exclusiva da Bahia e do Espírito Santo.',
    inLaw2019: true,
    law2019Note: 'Presente no item 22 da Lei nº 11.077/2019 (como Partamona sooretamae, linha sem nome popular preenchido).',
    photoPendingNote:
      'Se até o ninho e os machos desta espécie permanecem desconhecidos na fonte científica citada, a identificação em fotografia exige cuidado extremo. Não substituímos uma espécie com endemismo atlântico e história de Itarana por foto de Partamona helleri ou P. ailyae.',
    cardSummary:
      'Quase desconhecida na biologia íntima: ninho e machos desconhecidos! Exclusiva da Mata Atlântica (BA e ES), com localidade-tipo em Itarana (ES). Seu nome significa “floresta atlântica” em tupi.',
    searchExtra: 'partamona sooretamae sooretamae sooretama sooretamae',
  },

  'Plebeia droryana': {
    commonName: 'Mosquitinho',
    alternativeNames: ['Mirim-mosquito', 'Jatahy-mosquito', 'Inhati', 'Miri-guazú'],
    popularNamesNote:
      'Na revisão do Incaper aparecem “inhati, jatahy-mosquito, miri-guazú e mosquitinho”. O Incaper também usa “mosquitinho” em materiais estaduais e neste portal já apareceu como “mirim-mosquito” (mantemos ambos nos termos de busca!). Nota de cautela: a Lei de 2019 também escreveu “mosquitinho” na linha de Plebeia lucii.',
    sizeText: 'Cerca de 3,5 mm',
    description:
      'Abelha pequena e mansa, com cerca de 3,5 mm. Seu tegumento é predominantemente escuro (enegrecido), mas as pernas têm partes amarelo-âmbar. Nas laterais da cabeça há uma linha fina amarela junto aos olhos (áreas paroculares), e também há manchas amarelas nos lados do tórax, na ponta do escutelo e nas axilas das asas; o abdômen geralmente apresenta faixas mais claras na base de alguns segmentos. As tíbias são subtriangulares.',
    nestingText:
      'Nidifica nos mais variados tipos de substratos e é comum em áreas urbanas. A entrada é um pequeno orifício feito de cerume — e pode ser até dupla: uma abertura maior abaixo e outra menor acima! Os favos de cria são horizontais ou helicoidais e ficam envolvidos por invólucro.',
    nestingGroups: ['urbanas-cavidades'],
    shortNesting: 'Diversos substratos; urbana',
    municipalities: ['Conceição da Barra'],
    localitiesDetail: 'Registro citado especificamente no Parque Estadual de Itaúnas, em áreas de restinga estudadas por Receputi (2015).',
    municipalitySource: 'Receputi (2015), estudo em restingas do Parque Estadual de Itaúnas citado na revisão',
    brazilDistribution:
      'Listas de Silveira et al. (2002) citavam Bahia, Espírito Santo, Minas Gerais, Paraná, Rio Grande do Sul e São Paulo. Camargo, Pedro & Melo (2023) acrescentam Mato Grosso do Sul, Pernambuco, Rio de Janeiro e Santa Catarina; Pedro (2014) e Nogueira (2023) mencionam também o Pará.',
    curious:
      'Em 1900, quando Friese descreveu originalmente esta espécie como Trigona droryana, a série de exemplares tinha 2 operárias e 2 machos coletados no Espírito Santo (além de vários da Bahia), coletados por Drory — pessoa que dá origem ao nome “droryana”, segundo os dados da publicação original reunidos no Catálogo Moure/Plazi. Um pedacinho da entomologia capixaba no nome de 1900!',
    taxonomicNote:
      'A revisão informa que a espécie foi identificada pela primeira vez a partir do Espírito Santo e da Bahia (conforme compilação Camargo, Pedro & Melo, 2023). Tratamentos taxonômicos mais recentes citam que os exemplares originais não foram localizados e seguem o conceito do nome conforme interpretado por J. S. Moure (referência Plazi/Zootaxa linkada).',
    inLaw2019: true,
    law2019Note: 'Presente no item 23 da Lei nº 11.077/2019 (com “Inhati, jatahy-mosquito, miri-guazú, mosquitinho”).',
    cardSummary:
      'Mirim-mosquito / mosquitinho: ~3,5 mm, mansa, pintinhas amarelas na face e pernas em parte âmbar. Entrada de cerume que pode ser dupla (uma maior abaixo e outra menor acima).',
    searchExtra: 'mosquitinho mirim mosquito mirim-mosquito mirim mosquito jatahy mosquito inhati miri guazú miri-guazu jataí mosquito',
  },

  'Plebeia lucii': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    popularNamesNote:
      'A revisão do Incaper não apresenta nome popular consolidado para Plebeia lucii. Curiosamente, a Lei nº 11.077/2019 pôs “mosquitinho” na linha dela (item 24), mas “mosquitinho” também é nome popular documentado na própria revisão para Plebeia droryana. Por isso, na busca por “mosquitinho” este catálogo mostra as duas fichas com esta explicação.',
    sizeText: 'Cerca de 3 mm',
    description:
      'Mede por volta de 3 mm e tem corpo preto, com desenhos amarelos bem nítidos no rosto: a listra amarela ao lado dos olhos é fina, mas a área logo acima do clípeo (parte central da face) é amarela por inteiro. Uma pista útil citada por Moure (2004) é o abdome totalmente preto, sem as faixas basais amarelas que outras Plebeia apresentam.',
    nestingText:
      'A revisão descreve a entrada e o interior do ninho, mas não indica o substrato principal (árvore, muro ou outro) em que ele fica. A entrada é curta e pouco saliente, com bem menos de 1 cm, e costuma ficar guardada por uma operária. As células de cria são organizadas em cachos (aglomerados).',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Entrada curta; células em cachos',
    municipalities: ['Linhares', 'Conceição da Barra', 'Sooretama'],
    municipalitySource: 'Receputi (2015), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Pedro (2014) e Nogueira (2023) citavam Minas Gerais e Espírito Santo, e Camargo, Pedro & Melo (2023) ampliam a distribuição para Paraíba e Rio de Janeiro.',
    curious:
      'O nome “lucii” não é aleatório: segundo a observação explícita da revisão, ele é uma homenagem do entomologista Jesus Santiago Moure ao professor Lucio A. de Oliveira Campos (Moure, 2004). Nomes científicos de insetos guardam frequentemente histórias assim, de gratidão acadêmica e convivência em coleções e projetos.',
    inLaw2019: true,
    law2019Note: 'Presente no item 24 da Lei nº 11.077/2019 (com nome popular “Mosquitinho”, compartilhado na prática com P. droryana).',
    photoPendingNote:
      'Plebeia lucii tem pinturas amarelas sutis na cabeça e abdome todo preto que não podem ser confundidas só por foto de longe com outras mirins de ~3 mm. Por ora, sem foto CC identificada de maneira inequívoca.',
    cardSummary:
      'Cerca de 3 mm, preta com pinturas amarelas bem definidas no rosto e abdome preto sem faixas claras. Células de cria em cachos; homenageia o Prof. Lucio A. de Oliveira Campos.',
    searchExtra: 'plebeia lucii lucii mosquitinho mosquito lucio',
  },

  'Plebeia meridionalis': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    description:
      'A ficha da revisão para Plebeia meridionalis não traz descrição física detalhada (não informa tamanho em mm nem padrão de cores). A informação científica central reunida pelo Incaper é a sua presença em listas estaduais brasileiras e a incerteza sobre sua validade como espécie separada.',
    nestingText:
      'A revisão não apresenta informações sobre local de nidificação nem sobre o ninho desta espécie. Por princípio científico do portal, não importamos aqui hábitos conhecidos de outras Plebeia (como P. droryana ou P. remota) para preencher um espaço que a fonte deixou vazio.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Sem dados na revisão',
    municipalities: [],
    esRegionNote:
      'O Espírito Santo é citado nas listas estaduais de distribuição da espécie, mas o texto da revisão não detalha municípios para P. meridionalis.',
    municipalitySource: 'Silveira, Melo & Almeida (2002) e demais listas taxonômicas citadas na ficha da revisão',
    brazilDistribution:
      'Silveira, Melo & Almeida (2002) listavam Espírito Santo, Minas Gerais e Rio de Janeiro; Pedro (2014), Camargo, Pedro & Melo (2023) e Nogueira (2023) acrescentam também o Paraná.',
    curious:
      'Se você ler um artigo novo e encontrar Plebeia nigriceps onde esta ficha fala Plebeia meridionalis, não está ficando louco: dois grupos de autores (Camargo e Moure em 1988, e mais tarde Camargo, Pedro e Melo em 2023) sugeriram que o segundo nome abranja a primeira espécie! Na prática, bancos de dados e meliponicultores podem continuar usando os dois nomes por algum tempo — por isso este catálogo deixa você chegar aqui procurando por qualquer um deles.',
    taxonomicNote:
      'Camargo e Moure (1988) e Camargo, Pedro e Melo (2023) sugerem que Plebeia meridionalis (Ducke, 1916) seja sinônimo júnior de Plebeia nigriceps (Friese) — ou seja, um nome publicado mais recentemente que seria englobado pelo nome científico mais antigo e válido. Apesar disso, os autores da revisão do Incaper escrevem explicitamente que “por hora” a tratam ali como espécie válida — e é por essa decisão editorial transparente que ela permanece entre as 40 espécies daqui.',
    evidenceNote:
      'Além da falta de municípios especificados na fonte, há a incerteza taxonômica apontada acima. Uma mesma observação pode ser registrada como P. meridionalis ou como P. nigriceps conforme o especialista que identifica.',
    inLaw2019: true,
    law2019Note: 'Presente no item 25 da Lei nº 11.077/2019 (como Plebeia meridionalis, linha sem nome popular preenchido).',
    photoPendingNote:
      'Com identidade taxonômica discutida entre P. meridionalis e P. nigriceps e pequenas abelhas Plebeia visualmente muito parecidas, não seria responsável anexar aqui uma foto avulsa de internet.',
    cardSummary:
      'Espécie em debate científico: alguns taxonomistas sugerem que seja sinônimo de P. nigriceps, mas o Incaper a mantém provisoriamente válida. Sem município especificado.',
    searchExtra: 'plebeia meridionalis meridionalis plebeia nigriceps nigriceps',
  },

  'Plebeia phrynostoma': {
    commonName: 'Boca-de-sapo',
    alternativeNames: [],
    popularNamesNote:
      'É o nome popular explícito dado por Moure (2004) e citado na revisão para Plebeia phrynostoma. Lembre-se, porém, que no uso coloquial de outras regiões o apelido “boca-de-sapo” também é usado para espécies de Partamona (como P. helleri e P. criptica) e até para Partamona, não para o mesmo inseto!',
    sizeText: 'Cerca de 3,7 mm',
    description:
      'Mede cerca de 3,7 mm e tem corpo preto decorado com desenhos amarelos bem desenvolvidos. Na face chama a atenção o clípeo amarelo — aquela placa frontal acima da abertura da boca, que fica destacada de cor no meio da cabeça escura.',
    nestingText:
      'A ficha da revisão descreve com riqueza a entrada do ninho, embora não especifique em que tipo de parede, árvore ou muro ela fica. A entrada tem o formato de uma longa fenda transversal, que forma uma abertura estreita e alongada na horizontal. As abelhas são caracterizadas como defensivas, e dentro do ninho há discos de cria superpostos, com invólucro.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Entrada em fenda transversal estreita',
    municipalities: ['Venda Nova do Imigrante', 'Domingos Martins', 'Santa Teresa'],
    municipalitySource: 'Moure (2004), Gonçalves & Brandão (2008) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Pedro (2014) e Nogueira (2023) citavam Espírito Santo e Minas Gerais, e Camargo, Pedro & Melo (2023) ampliam bastante para Alagoas, Bahia, Paraíba, Pernambuco, Rio de Janeiro, Sergipe e São Paulo.',
    curious:
      'A origem de “boca-de-sapo” aqui não é uma boca arredondada aberta: é uma longa fenda horizontal e apertada, como uma boca bem fechada e esticada na parede do ninho — daí vir o nome da espécie! E ela tem ligação direta com a serra do ES: foi descrita como espécie nova por Moure (2004) a partir de exemplares coletados em Venda Nova do Imigrante e Domingos Martins.',
    taxonomicNote:
      'Não confundir Plebeia phrynostoma (descrita por Moure em 2004, do gênero Plebeia, com fenda estreita e ~3,7 mm) com abelhas do gênero Partamona que recebem o mesmo apelido em estados vizinhos (ver referência Epagri/G1 citada para comparação).',
    inLaw2019: true,
    law2019Note: 'Presente no item 26 da Lei nº 11.077/2019 (com nome popular “Boca de sapo”).',
    photoPendingNote:
      'Apesar de ser uma das espécies descritas de exemplares do Espírito Santo, Plebeia phrynostoma não tem imagem principal registrada no item Wikidata correspondente e não localizamos foto no Wikimedia Commons com licença livre comprovada. Em vez de usar foto de Partamona ou Plebeia remota, exibimos um painel editorial sinalizado.',
    cardSummary:
      'Boca-de-sapo da serra (~3,7 mm): corpo preto com desenhos amarelos bem marcados e entrada do ninho em forma de fenda longa e estreita. Descrita com exemplares de Venda Nova do Imigrante e Domingos Martins.',
    searchExtra: 'boca de sapo boca-de-sapo boca sapo plebeia phrynostoma frog mouthed',
    extraSources: [bocaDeSapoEpagriNewsSource],
  },

  'Plebeia poecilochroa': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    sizeText: 'Cerca de 4,68 mm',
    description:
      'Mede aproximadamente 4,68 mm. Tem tegumento preto, decorado com vários desenhos amarelos pelo corpo, e as pernas com coloração um pouco puxada para o ferrugíneo (marrom-avermelhado). O texto da revisão registra ainda um traço comportamental citado por Drumond, Bego & Melo (1995): são abelhas descritas como “tímidas”.',
    nestingText:
      'Ninhos foram observados em cavidades de paredes e barrancos de terra, especificamente em Guarapari (ES). A entrada é pequena — cerca de 2,5 mm de diâmetro — rodeada por resina escura, sem sair projetada para fora, e comporta o espaço de apenas uma abelha guarda. As células de cria ficam organizadas em favos horizontais bem regulares ou em formato de espiral.',
    nestingGroups: ['urbanas-cavidades'],
    shortNesting: 'Paredes e barrancos de terra',
    municipalities: ['Guarapari', 'Linhares', 'Conceição da Barra', 'Sooretama'],
    municipalitySource: 'Moure & Camargo (1993), Drumond, Bego & Melo (1995), Gonçalves & Brandão (2008), Receputi (2015), Nemésio et al. (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Exclusiva do Brasil. Há registros variados conforme a lista citada: Silveira et al. (2002) indicam Bahia, Espírito Santo e Minas Gerais; Pedro (2014) e Nogueira (2023) restringem a MG e ES; e Camargo, Pedro & Melo (2023) acrescentam Pernambuco.',
    curious:
      'Se você passar por um barranco em Guarapari e vir uma abelhinha entrando num buraco minúsculo de 2,5 mm cercado por uma bordinha escura de resina, pode estar diante de uma colônia inteira guardada por apenas uma operária na portaria! Os autores que estudaram o ninho dessas abelhas de Guarapari as chamaram de “tímidas”, e descreveram essa entrada discreta que não salta aos olhos.',
    taxonomicNote:
      'Plebeia poecilochroa foi descrita cientificamente por Moure & Camargo (1993) a partir de exemplares coletados em Guarapari e Linhares (ES). O Catálogo Moure consultado registra localidade-tipo do holótipo em Guarapari (ES), coletado em março de 1989 por L. O. Campos.',
    inLaw2019: true,
    law2019Note: 'Presente no item 27 da Lei nº 11.077/2019 (linha sem nome popular preenchido).',
    photoPendingNote:
      'Como não possui nome popular consolidado e seu porte (~4,7 mm) se mistura ao de várias mirins de tórax amarelo-pontilhado, preferimos não arriscar fotografia sem vínculo com exemplar conferido.',
    cardSummary:
      'Espécie descrita a partir de exemplares de Guarapari e Linhares (~4,68 mm). Nidifica em paredes e barrancos; suas operárias foram chamadas de “tímidas” pelos pesquisadores.',
    searchExtra: 'plebeia poecilochroa poecilochroa mirim preta guarapari',
    extraSources: [partamonaSooretamaeTypeSource],
  },

  'Plebeia remota': {
    commonName: 'Mirim-guaçu',
    alternativeNames: ['Abelha-preguiçosa', 'Mirim-pintada', 'Mirim-rendeiro', 'Tujuvinha'],
    popularNamesNote:
      'A revisão lista “abelha-preguiçosa, preguiçosa, mirim-pintada, mirim-preguiça, mirim-rendeiro, tujuvinha e mirim-guaçu”. Preste atenção: “mirim-preguiça” (ou “preguiçosa”) também é o nome popular de Friesella schrottkyi, outra espécie registrada no Espírito Santo — mais uma prova de que nomes populares podem se cruzar!',
    sizeText: 'Cerca de 4 mm a 4,5 mm',
    description:
      'Mede entre 4 mm e 4,5 mm, com corpo preto muito brilhante e liso (sem esculturas marcadas na maior parte dele). Apresenta pelos grisalhos na parte superior do corpo e mais esbranquiçados na parte de baixo, sendo a base do abdômen sem pelos (glabra). Base das antenas, lábio e mandíbulas têm tom marrom-avermelhado (bruno-avermelhado), e as asas ficam enevoadas na ponta.',
    nestingText:
      'Nidifica principalmente em ocos de árvores, mas também pode ocupar outras cavidades, como barrancos e muros. O ninho tem uma entrada pequena — um orifício que só deixa passar uma abelha de cada vez na entrada ou na saída. Lá dentro há células de cria helicoidais e invólucro bastante desenvolvido quando está presente.',
    nestingGroups: ['arvores', 'urbanas-cavidades'],
    shortNesting: 'Ocos, barrancos e muros',
    municipalities: ['Santa Teresa'],
    municipalitySource: 'Gonçalves & Brandão (2008) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Listas antigas de Silveira et al. (2002) incluíam MG, PR e SP (sem ES). Pedro (2014) e Nogueira (2023) acrescentam o Espírito Santo (junto de MG, PR, RS, SC e SP), e Camargo, Pedro & Melo (2023) citam também o Rio de Janeiro.',
    curious:
      'A entrada dela funciona como um portal de mão única sequencial: tão pequeno que só permite uma abelha por vez entrar ou sair. Isso facilita a vigilância da colônia! E o apelido popular de “preguiçosa” se mistura no dia a dia com o de Friesella schrottkyi — mais uma ocasião em que vale olhar a ficha do nome científico antes de criar ou comprar uma caixa rotulada só com apelido popular.',
    inLaw2019: true,
    law2019Note: 'Presente no item 28 da Lei nº 11.077/2019 (com “abelha-preguiçosa” e “mirim-guaçú” etc.).',
    cardSummary:
      'Mirim-guaçu de 4 a 4,5 mm, corpo preto bem brilhante com pelos cinzentos e pontas de asa enevoadas. Entrada minúscula para passar uma por vez, em ocos, barrancos e muros.',
    searchExtra: 'mirim guacu mirim-guaçu mirim-guacu mirim guaçu abelha preguicosa preguiçosa preguicosa mirim preguica mirim pintada mirim-rendeiro mirim rendeiro tujuvinha',
  },

  'Scaptotrigona bipunctata': {
    commonName: 'Tubuna',
    alternativeNames: ['Canudo', 'Tapesuá'],
    description:
      'A ficha da revisão não informa comprimento corporal em milímetros nem descrição detalhada da cor do corpo — as características morfológicas de porte e cor que costumam se associar ao gênero Scaptotrigona não são detalhadas nesta ficha específica. Os dados marcantes da publicação estão na arquitetura do ninho e no comportamento defensivo de suas guardas.',
    nestingText:
      'Nidificam em ocos de árvores e também em cavidades artificiais. A entrada do ninho é em formato de funil (trombeta), construída em cerume escuro, com abelhas guardas atentas e defensivas. Os favos de cria são horizontais ou helicoidais, com invólucro e células reais. Algo bem característico: os potes onde guardam alimento podem atingir de 2,5 cm a 3,0 cm de altura!',
    nestingGroups: ['arvores', 'urbanas-cavidades'],
    shortNesting: 'Ocos e cavidades artificiais (funil de cerume)',
    municipalities: ['Conceição da Barra'],
    localitiesDetail: 'Coletada especificamente no Parque Estadual de Itaúnas, que fica no município de Conceição da Barra.',
    municipalitySource: 'Coleta por Receputi (2015) no Parque Estadual de Itaúnas, citada na revisão',
    brazilDistribution:
      'Listas de Silveira et al. (2002) indicavam MG, RS e SP. Pedro (2014) e Nogueira (2023) citavam AC, CE, MA, MG, PA, PR, RJ, RS e SC, e Camargo, Pedro & Melo (2023) incluem BA — sem listar ES nessas compilações específicas, embora a revisão cite o registro de coleta capixaba de Receputi (2015).',
    curious:
      'Se você é de Santa Maria de Jetibá ou do Norte do Estado, o apelido “tubuna” (junto de “canudo” e “tapesuá”) combina com a imagem do funil de cerume escuro que costumam formar na entrada! E os potes de alimento — onde guardam mel e pólen — são bem altos, chegando a medir 3 cm. No geral, pertence ao grupo de abelhas que defendem vigorosamente seu ninho contra intrusos.',
    inLaw2019: false,
    law2019Note: 'Não constava no Anexo Único da Lei nº 11.077/2019 (a lei tinha apenas S. tubiba e S. xanthotricha como Scaptotrigona). É uma das 4 espécies acrescentadas pela revisão científica do Incaper.',
    evidenceNote:
      'O registro capixaba vem de coleta de Receputi (2015) no Parque Estadual de Itaúnas (Conceição da Barra). A própria revisão avisa que, até sua publicação, Scaptotrigona bipunctata não constava no Catálogo Moure como espécie de ocorrência para o Espírito Santo — mesmo sendo comum em outras partes da Mata Atlântica. Ou seja: é registro conhecido, mas exige cuidado para não generalizar sua distribuição estadual.',
    photoPendingNote:
      'O Wikimedia Commons tem desenhos/ícones vetoriais com o nome Scaptotrigona bipunctata e ilustrações de gênero, mas não identificamos fotografia CC livre de resolução adequada cuja identificação morfológica seja inequívoca para esta espécie específica.',
    cardSummary:
      'Tubuna ou canudo: nidifica em árvores e cavidades artificiais, entrada em funil escuro com guardas atentas e potes altos de 3 cm. Acrescentada na revisão por coleta em Itaúnas.',
    searchExtra: 'tubuna canudo canudo amarelo tapesuá tapessuá tubuna scaptotrigona bipunctata',
  },

  'Scaptotrigona postica': {
    commonName: 'Mandaguari-amarela',
    alternativeNames: ['Trompeta', 'Mandagoari', 'Tujumirim', 'Abelha-fedente'],
    popularNamesNote:
      'A revisão e o Catálogo Moure citam ainda “mandagoari” (grafia), “abelha-canudo” e “jandaíra-pequena ou jandaíra-boca-de-cera” (Costa, 2010). Na Lei de 2019 ela já aparecia com nome popular “mandaguari amarela, trompeta, tujumirim...” — só que com o nome científico antigo (ver nota taxonômica).',
    description:
      'A ficha da revisão não traz parágrafo de medida corporal em milímetros nem descrição completa de cores do corpo — concentra-se no local de nidificação e no formato da entrada do ninho. É uma espécie citada em meliponicultura no Espírito Santo: a página institucional do Incaper a lista entre as espécies criadas no Estado (“mandaguari-amarela”).',
    nestingText:
      'É generalista na hora de escolher o ninho: ocupa buracos em troncos de árvores mortas e cavidades artificiais (caixas, buracos em construções etc.). A entrada tem formato de funil que varia de 3 cm a 10 cm de comprimento, feita de cerume geralmente amarelado ou branco. Na proteção, chega a ter até 20 abelhas-guardas!',
    nestingGroups: ['arvores', 'urbanas-cavidades'],
    shortNesting: 'Troncos e cavidades artificiais (funil)',
    municipalities: ['Alfredo Chaves', 'Iconha', 'Linhares', 'Pancas', 'Santa Teresa', 'Sooretama'],
    municipalitySource: 'Duarte, Gaiotto & Costa (2014) para Alfredo Chaves, Iconha, Linhares, Pancas e Santa Teresa; Nemésio, Santos Júnior & Buys (2016) para Sooretama',
    brazilDistribution:
      'Após a sinonímia citada (ver nota taxonômica), compilações indicam distribuição em Bahia, Espírito Santo, Minas Gerais, Paraná, Rio de Janeiro, Santa Catarina, São Paulo (com Tocantins acrescentado por Camargo, Pedro & Melo, 2023).',
    curious:
      'A entrada dela é uma grande arquitetura de defesa: um funil de cerume que pode medir 10 cm de comprimento, com até 20 guardas posicionadas! Além disso, quando você lê livros de meliponicultura publicados entre os anos 1980 e 2022, vai encontrar essa mesma abelha chamada de Scaptotrigona xanthotricha — era o nome válido usado na época da Lei de 2019.',
    taxonomicNote:
      'Atualização importante em relação à Lei de 2019: a Lei listava Scaptotrigona xanthotricha Moure, 1950 (item 30). Melo (2023) sinonimizou esse nome com a espécie de Latreille, de modo que o nome válido passou a ser Scaptotrigona postica. Por isso a ficha do Incaper usa S. postica e cita também registros antigos referenciados como xanthotricha. Este portal aceita a busca por “xanthotricha” e traz você para cá!',
    inLaw2019: true,
    law2019Note: 'Presente no item 30 da Lei nº 11.077/2019 como Scaptotrigona xanthotricha (hoje tratado como sinônimo de S. postica segundo Melo, 2023).',
    photoPendingNote:
      'As fotos mais comuns com o rótulo “Scaptotrigona postica” nos resultados gerais aparecem no Commons muitas vezes como “Scaptotrigona aff. postica” (ou seja, afinidade aproximada com postica, sem confirmação exata!). Usar “aff.” para ilustrar S. postica confirmada não respeita o rigor que buscamos. Foto pendente por esse critério.',
    cardSummary:
      'Mandaguari-amarela (antiga S. xanthotricha, hoje sinônimo!). Nidifica em troncos e caixas, com funil de cerume claro de até 10 cm e até 20 guardas. 6 municípios citados no ES.',
    searchExtra: 'mandaguari amarela mandaguari-amarela mandaguarí mandaguari-amarela xanthotricha scaptotrigona xanthotricha trompeta mandagoari tujumirim abelha-fedente abelha canudo jandaíra pequena jandaíra boca de cera',
  },

  'Scaptotrigona silviae': {
    commonName: 'Tubiba',
    alternativeNames: ['Tapissuá', 'Tubi-bravo', 'Tubi'],
    popularNamesNote:
      'A revisão também cita as grafias “tubíba”, “tuibá” e o apelido “bocca-raza” (escrito assim na fonte). O nome popular “tubiba” também é usado no Sudeste para populações anteriormente associadas a S. tubiba.',
    description:
      'Descrita como abelha de porte médio, com tórax e abdômen pretos. O corpo tem pontuação grossa e marcada, deixando a superfície com aspecto mais crespo/rugoso em vez de liso. Diferenças úteis apontadas pela revisão: não tem as manchas arredondadas amareladas na face perto das antenas vistas em algumas irmãs de Scaptotrigona, e também não apresenta pelugem amarelada ou esbranquiçada nos tergos. Além disso, em comparação com outras Scaptotrigona, são menos defensivas.',
    nestingText:
      'Ninhos desta espécie foram encontrados em árvores vivas, segundo referência citada na revisão (Batista, Ramalho & Soares, 2003). A ficha estadual não detalha nela formato da entrada ou invólucro.',
    nestingGroups: ['arvores'],
    shortNesting: 'Em árvores vivas',
    municipalities: [],
    esRegionNote:
      'A revisão a inclui no contexto da Mata Atlântica e no grupo de espécies que ocorrem no Espírito Santo (na lista das 40), mas não detalha municípios capixabas na linha específica desta ficha.',
    municipalitySource: 'Lista de Meliponini do ES reunida na revisão do Incaper',
    brazilDistribution:
      'Ocorre na Mata Atlântica e é apontada na revisão como exclusiva do Brasil (“exclusiva do Brasil” na referência citada para o contexto), mas o texto não lista estados brasileiros um a um nesta ficha.',
    curious:
      'É uma tubiba bem “descarada” com as tradições taxonômicas antigas: por parecer com as tubibas da literatura, por anos foi chamada S. tubiba. Só foi descrita com esse nome próprio (Scaptotrigona silviae) por Michael S. Engel em 2022! E a história não parou por aí: os autores do Incaper dizem que, sem conseguir examinar o material-tipo, concordam que possivelmente o nome válido dela acabará sendo outro ainda mais antigo — Scaptotrigona marialiceae Laroca & Almeida, 2015.',
    taxonomicNote:
      'Em resumo simples: o banco antigo do portal dizia apenas “incerteza com S. tubiba”, mas a revisão explica com mais precisão. A população da Mata Atlântica que antes era chamada S. tubiba foi tratada como S. silviae Engel, 2022a; porém, conforme Engel (2022b), talvez seu nome correto definitivo seja o sinônimo sênior S. marialiceae Laroca & Almeida, 2015. Na Lei de 2019 ela aparecia como Scaptotrigona tubiba (item 29).',
    evidenceNote:
      'A incerteza aqui é principalmente de nome científico (silviae vs. marialiceae) e não necessariamente de existência da abelha. Ainda assim, como a revisão não detalha municípios para ela, evitamos espalhar localidades de leitores.',
    inLaw2019: true,
    law2019Note: 'Corresponde ao item 29 da Lei nº 11.077/2019, publicado como Scaptotrigona tubiba (com nomes “Tubiba, tubíba...”).',
    photoPendingNote:
      'Fotos rotuladas como “Scaptotrigona tubiba” abundam na internet, mas misturam espécies distintas e o próprio táxon aqui discutido pode receber o nome S. marialiceae. Por rigor taxonômico, mantemos fotografia identificada pendente.',
    cardSummary:
      'Tubiba de porte médio, preta e menos defensiva que outras Scaptotrigona, sem pintas amarelas redondas na face. Até 2022 era chamada S. tubiba — e pode ser S. marialiceae.',
    searchExtra: 'tubiba tubíba tubi tubíba tapissuá tapissua tubi-bravo tubi bravo bocca-raza tuiba tuibá marialiceae scaptotrigona tubiba marialiceae',
  },

  'Scaura atlantica': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    description:
      'A ficha da revisão não informa comprimento corporal em mm nem descrição de cor para Scaura atlantica. O que ela destaca é a área de distribuição relativamente pequena e específica no litoral sul baiano e norte do Espírito Santo — por isso o próprio nome científico alude ao Atlântico!',
    nestingText:
      'Nidifica no interior de cupinzeiros ativos do gênero Nasutitermes — vive convivendo com a colônia de cupins dentro da estrutura do ninho delas. A arquitetura dos favos de cria descrita na fonte (Melo & Costa, 2004) apresenta células/favos verticais, organizados na forma que os autores descrevem como compacto-horizontal.',
    nestingGroups: ['termiteiros'],
    shortNesting: 'Cupinzeiros ativos Nasutitermes',
    municipalities: ['Conceição da Barra', 'São Roque do Canaã'],
    municipalitySource: 'Camargo, Pedro & Melo (2023), citados na revisão',
    brazilDistribution:
      'Exclusiva do Brasil, com distribuição descrita na revisão como restrita à Floresta Atlântica do sul da Bahia e do norte do Espírito Santo, abrangendo também a região da Bacia do Rio Jequitinhonha, em Minas Gerais (estados BA, ES e MG nas listas).',
    curious:
      'Não é qualquer cupinzeiro que serve para ela: ela escolhe termiteiros vivos do gênero Nasutitermes (aqueles cupins famosos por construírem grandes montes em florestas da Mata Atlântica). É uma forma de vida compartilhada que fascina os biólogos — e que pede florestas com bastante termiteiro preservado!',
    inLaw2019: true,
    law2019Note: 'Presente no item 31 da Lei nº 11.077/2019 (como Scaura atlantica, linha sem nome popular preenchido).',
    photoPendingNote:
      'Muitas fotos de Scaura no Commons pertencem a Scaura latitarsis — espécie diferente, não registrada nesta revisão para o ES. Jamais misturamos S. latitarsis com S. atlantica.',
    cardSummary:
      'Sem nome popular próprio na revisão e de distribuição restrita ao litoral do Norte do ES e Sul da BA. Mora dentro de cupinzeiros vivos Nasutitermes; citada em Conceição da Barra e São Roque do Canaã.',
    searchExtra: 'scaura atlantica scaura',
  },

  'Schwarziana quadripunctata': {
    commonName: 'Guiruçu',
    alternativeNames: ['Abelha-do-chão', 'Abelha-mulata', 'Mulatinha', 'Papaterra'],
    popularNamesNote:
      'A revisão traz uma lista riquíssima de denominações: guiruçu, iruçu-da-terra, abelha-mulata, mulatinha, abelha-do-chão, papaterra, irussú-mineiro, irussú-do-chão, “eira-ihvihgwih”, “doncellita”, “señorita”, “mombuca-mirim” e “mombuquinha”. “Papaterra” também aparece em nomes populares de Cephalotrigona capitata.',
    description:
      'A ficha da revisão não informa comprimento corporal em milímetros nem descreve cores e proporções externas da abelha. O conjunto de dados trazidos pela fonte fala da presença dela no chão e nos barrancos, da variedade de apelidos regionais e do túnel de entrada.',
    nestingText:
      'Faz ninhos subterrâneos que podem ser encontrados com relativa facilidade em barrancos às margens de estradas, tanto em áreas de mata quanto dentro da cidade, a várias profundidades (Imperatriz-Fonseca et al., 2009). A abertura conecta-se ao ninho por um canal de cerca de 2 cm de diâmetro e 30 cm de comprimento (Esquivel et al., 2007).',
    nestingGroups: ['terra'],
    shortNesting: 'Subterrâneo em barrancos e estradas',
    municipalities: ['Santa Teresa'],
    municipalitySource: 'Boti et al. (2005), citado na revisão',
    brazilDistribution:
      'Distribuição ampla no Brasil nas listas citadas: Bahia, Espírito Santo, Goiás, Minas Gerais, Paraná, Rio de Janeiro, Rio Grande do Sul e São Paulo (estados citados de forma idêntica nas principais referências).',
    curious:
      'Sua foto aqui mostra exatamente o que o texto descreve: abelhas pretinhas saindo de um tubo de terra redondinho erguido no solo entre graminhas! Quem passeia em estradas rurais e vê pequenos “chaminés” de barro na beira do barranco costuma estar diante de abelhas-do-chão como o guiruçu — dando até para perceber por que há pessoas que a chamam de “papaterra”, apelido compartilhado com outras espécies de ninho terrestre.',
    inLaw2019: true,
    law2019Note: 'Presente no item 32 da Lei nº 11.077/2019 (como Schwarziana quadripunctata, com “Guiruçu” e vários sinônimos populares).',
    cardSummary:
      'Guiruçu ou abelha-do-chão: ninho subterrâneo com túnel de ~2 cm de diâmetro e 30 cm de comprimento, comum em barrancos de estradas e na cidade. Registrada em Santa Teresa.',
    searchExtra: 'guiruçu guirucu iruçu irucu da terra abelha do chão abelha-do-chão abelha mulata abelha-mulata mulatinha papaterra mambuca mombuquinha mombuca mirim irussú mineiro',
  },

  'Tetragona clavipes': {
    commonName: 'Borá',
    alternativeNames: ['Vorá', 'Jataí-gigante', 'Vamos-embora'],
    popularNamesNote:
      'A revisão cita “borá, vorá, jataí-gigante, vamos-embora e i-kàikà” (também “jataí gigante” e “i-kaikà” na Lei). O apelido “jataí-gigante” não significa que seja jataí verdadeira — ver o cartão de curiosidade abaixo!',
    sizeText: 'Média de cerca de 6,7 mm',
    description:
      'Tem tamanho médio em torno de 6,7 mm, corpo predominantemente enegrecido, mas com manchas ou partes amarelas na face (região da cabeça). Essa face com desenhos claros ajuda a separá-la das trabalhadoras escuras de outras abelhas aéreas.',
    nestingText:
      'A ficha da revisão detalha a entrada e o interior do ninho, mas não especifica em que substrato externo ela nidifica para o material sintetizado. A entrada do ninho é uma saliência ampla que não é projetada para o exterior e que permite a passagem de várias abelhas lado a lado. Ela é formada de batume (mistura cerume e resinas) construído com própolis praticamente pura, de tonalidade variando do amarelo-escuro ao castanho. Lá dentro, há discos de cria compactos em espiral (helicoidais), com células reais nas bordas.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Entrada saliente de batume; favos em espiral',
    municipalities: ['Santa Teresa'],
    municipalitySource: 'Boti et al. (2005), citado na revisão',
    brazilDistribution:
      'Nas compilações de Camargo, Pedro & Melo (2023) citadas pela revisão tem ampla presença no país, envolvendo diversos estados das cinco regiões (lista da ficha inclui AC, AP, AM, BA, ES, GO, MA, MT, MS, MG, PR, PA, PI, RS, RJ, SC, SP e TO).',
    curious:
      'Por que alguns chamam o borá de “jataí-gigante”? Porque lembra uma jataí só que maior — mas é de outro gênero! A jataí verdadeira é Tetragonisca angustula (4 a 5 mm na revisão, com tubo de cera branca que fecha à noite), enquanto o borá é Tetragona clavipes (~6,7 mm, com entrada em saliência larga feita de batume de própolis quase puro). Duas espécies diferentes com apelidos amigáveis parecidos.',
    taxonomicNote:
      'Duas atualizações que afastam esta ficha da lista legal antiga: primeiro, a Lei de 2019 (item 34) escrevia “Tetragona aff. clavipes” — o “aff.” (abreviatura de affinis) indica identificação só aproximada (“assemelhada a clavipes”). A revisão trabalha com Tetragona clavipes propriamente dita. Segundo, Pedro (2014) citava ocorrência apenas para Roraima, enquanto Silveira et al. (2002), Camargo, Pedro & Melo (2023) e Nogueira (2023) registram o ES — divergência que a revisão mostra com transparência.',
    evidenceNote:
      'Registro citado em Santa Teresa (Boti et al., 2005) e aceito nas listas citadas de Silveira et al. (2002), Camargo, Pedro & Melo (2023) e Nogueira (2023), embora Pedro (2014) apresentasse distribuição diferente. Identificação de campo deve respeitar a morfologia específica de Tetragona.',
    inLaw2019: true,
    law2019Note: 'Corresponde ao item 34 da Lei nº 11.077/2019, publicado como “Tetragona aff. Clavipes” (com “aff.” de identificação aproximada; agora tratado como Tetragona clavipes).',
    photoPendingNote:
      'Na internet, “borá” frequentemente se mistura com Ptilotrigona lurida (também chamada borá, sem registro de nome científico coincidente neste estado na lista de 40) e fotos marcadas “aff. clavipes”. Por precisão taxonômica, mantemos o painel editorial.',
    cardSummary:
      'Borá ou jataí-gigante (~6,7 mm): corpo enegrecido com manchas amarelas na face e entrada ampla de batume quase só de própolis. Citada em Santa Teresa.',
    searchExtra: 'borá bora vorá vorá jataí gigante jataí-gigante jatai gigante vamos embora i kaikà tetragona aff clavipes tetragona elongata',
    extraSources: [nogueira2023Source],
  },

  'Tetragonisca angustula': {
    commonName: 'Jataí',
    alternativeNames: ['Maria-seca', 'Abelha-ouro', 'Jatahy-amarello'],
    popularNamesNote:
      'A lista de Camargo, Pedro & Melo (2023) citada na revisão tem mais de duas dezenas de nomes populares para ela: maria-seca, virginitas, virgencitas, angelitas, abelhas-ouro, mariita, mariola, jataí-verdadeira, españolita, ingleses, mosquitinha-verdadeira, jimerito, ramichi-amarilla, moça-branca (também em T. angustula!), jatahy-amarello, trez-portas, jatihy, jataí-pequeno e outras formas indígenas e regionais como my-krwàt.',
    sizeText: 'De 4 mm a 5 mm',
    description:
      'Corpo pequeno e delgado, medindo de 4 mm a 5 mm de comprimento. Segundo referência citada (Michener, 2007), tem parte lateral inferior do tórax (mesepisterno) de cor enegrecida e corbícula — a pequena “cestinha” externa na perna traseira onde carrega o pólen — pequena, que não ocupa toda a largura da tíbia.',
    nestingText:
      'Tem extraordinária plasticidade no hábito de construir ninhos e se adapta muito bem às áreas urbanas. O tubo de entrada é feito de cera branca com vários furinhos e é fechado à noite pelas abelhas. Os favos de cria ficam dispostos na horizontal e protegidos por invólucro.',
    nestingGroups: ['urbanas-cavidades', 'arvores'],
    shortNesting: 'Adapta-se bem às áreas urbanas',
    municipalities: ['Santa Teresa', 'Domingos Martins'],
    localitiesDetail: 'Além da revisão do Incaper, a espécie é apresentada em material educativo do IEMA sobre abelhas de unidade de conservação estadual (Abelhas do PEPAZ) e no estudo local com plantas em Santa Maria de Jetibá (#pastagem).',
    municipalitySource: 'Boti et al. (2005) para Santa Teresa e Oliveira et al. (2004) para Domingos Martins',
    brazilDistribution:
      'Ampla distribuição continental: a revisão resume sua distribuição dizendo que vai “do Rio Grande do Sul até o México”! No Brasil está presente na grande maioria dos estados, listada com 20 unidades federativas na compilação de Camargo, Pedro & Melo (2023).',
    curious:
      'Você já viu como um nome popular pode viajar até cruzar outro inseto? Na lista enorme de apelidos que a revisão reúne para a jataí verdadeira (Tetragonisca angustula) aparece até “moça-branca” — que também é o nome principal de Frieseomelitta meadewaldoi! E “jataí-gigante” é outro bicho (Tetragona clavipes). Por isso a jataí autêntica de meliponicultura tradicional é conhecida pelo nome científico Tetragonisca angustula.',
    inLaw2019: true,
    law2019Note: 'Presente no item 35 da Lei nº 11.077/2019 (como Tetragonisca angustula, com lista extensa de nomes populares).',
    cardSummary:
      'A querida jataí (~4 a 5 mm): se adapta perfeitamente às cidades, constrói tubo branco de cera com furinhos que fecha à noite e é polinizadora por excelência. No ES tem registros em Santa Teresa e Domingos Martins, além do estudo local em Jetibá.',
    searchExtra: 'jatai jataí jatahy jatay jaty jataí verdadeira maria-seca maria seca virginitas virgencitas angelitas mariita mariola mariolita abelha ouro abelhas ouro mosquitinha verdadeira',
  },

  'Trigona branneri': {
    commonName: 'Guaxupé',
    alternativeNames: ['Abelha-corta-cabelo', 'Arapuá', 'Irapuá'],
    popularNamesNote:
      'A revisão registra vários apelidos — guaxupé, abelha-corta-cabelo, arapuá, irapuá, pegon e denominações indígenas como “mehñy-tyk”, “nawa-bakû” e “topoé-negra”. “Guaxupé”, “arapuá” e “irapuá” também aparecem como nomes populares de outras espécies do gênero Trigona no Espírito Santo (como T. hyalinata).',
    description:
      'Abelha de corpo predominantemente preto e membrana das asas hialina (transparente!). A revisão explica, com base em Ribeiro (2021), que ela pertence ao grupo de espécies próximas de Trigona spinipes (o arapuá) e se diferencia delas por uma combinação de detalhes nas asas: asas transparentes, veias C, R e M+Cu castanhas, demais veias e mancha terminal (pterostigma) de castanho-claro, e pequenas pelagens nas asas (microtríquias) mais escuras na base e mais claras na ponta. Comparada à descrição de T. spinipes nesta mesma revisão, um contraste de campo útil são as asas escuras da spinipes.',
    nestingText:
      'Constrói ninhos aéreos posicionados sobre ramos de árvores e firmemente apoiados nas forquilhas onde os galhos se ramificam (Serra et al., 2009). São ninhos construídos em estruturas arborizadas abertas, acima do solo.',
    nestingGroups: ['aereos-ramos'],
    shortNesting: 'Ninho aéreo em ramos (forquilhas)',
    municipalities: ['Sooretama'],
    localitiesDetail: 'Amostrada na Reserva Natural Vale, em Sooretama.',
    municipalitySource: 'Nemésio, Santos Júnior & Buys (2016)',
    brazilDistribution:
      'Nas listas de Pedro (2014), Camargo, Pedro & Melo (2023) e Nogueira (2023) a distribuição principal indicada concentra-se no Norte e Centro-Oeste (AM, GO, MA, MT, PA, RO e TO citados), sem ES nessas listas.',
    curious:
      'Pelo tamanho e pelo nome “arapuá” (que ela recebe na lista de nomes populares junto de “guaxupé”), muita gente confunde essa abelha com o arapuá comum (*Trigona spinipes*). O detalhe que salta aos olhos de quem sabe olhar são as asas: o guaxupé/*T. branneri* tem asas claras e transparentes, enquanto *T. spinipes* tem asas marrom-escuras. E os ninhos dela ficam bem visíveis quando pendurados/apoiados nas forquilhas dos galhos.',
    inLaw2019: false,
    law2019Note: 'Não constava no Anexo Único da Lei nº 11.077/2019 (a lei trazia apenas Trigona braueri, T. hyalinata e T. spinipes como Trigona). Acrescentada nas 40 pela revisão científica.',
    evidenceNote:
      'Trate a presença no ES como registro específico: a própria revisão do Incaper alerta que T. branneri não consta no Catálogo Moure como de ocorrência para o Espírito Santo. Sua inclusão aqui se baseia na amostragem de Nemésio, Santos Júnior & Buys (2016) na Reserva Natural Vale, em Sooretama.',
    photoPendingNote:
      'Como recebe os mesmos apelidos de arapuá e guaxupé usados para T. spinipes e T. hyalinata, fotos de banco de imagem etiquetadas com nomes populares são terreno minado. Sem foto CC confirmada morfologicamente.',
    cardSummary:
      'Guaxupé: parecida com o arapuá, mas com asas transparentes (não escuras como T. spinipes)! Faz ninho aéreo preso nas forquilhas de galhos. Registro localizado em Sooretama (Reserva Natural Vale).',
    searchExtra: 'guaxupé guaxupe abelha corta cabelo corta-cabelo pegon arapuá arapua irapuá irapua trigona branneri',
  },

  'Trigona braueri': {
    commonName: 'Mel-de-cachorro',
    alternativeNames: ['Vaca', 'Abelha-de-cachorro', 'Abelha-cachorro'],
    popularNamesNote:
      'A revisão lista “mel-de-cachorro, vaca, abelha-de-cachorro e abelha-cachorro” (ou seja, apelidos bem tradicionais e curiosos!). Esses nomes populares também colidem com apelidos usados para Trigona spinipes em algumas localidades.',
    description:
      'Tem o tegumento predominantemente preto, mas o metassoma — a parte traseira mais larga do corpo, o chamado “abdômen” pelos meliponicultores — é amarelado. Ela se parece com Trigona guianae porque compartilha quatro dentes nas mandíbulas e lábio duplamente tuberculado, mas diferencia-se sobretudo justamente por esse abdômen claro/amarelado (em T. guianae ele é escuro até castanho-avermelhado).',
    nestingText:
      'Ninho ainda pouco documentado na fonte: a revisão declara, citando Ribeiro (2021), que não há informações disponíveis sobre a arquitetura do ninho nem sobre o comportamento de defesa do ninho dessa espécie. Em outras palavras, sabemos reconhecer a operária pela descrição anatômica, mas a biologia da casa dela segue em aberto!',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Arquitetura do ninho sem dados',
    municipalities: ['Santa Teresa', 'Sooretama'],
    municipalitySource: 'Boti et al. (2005) para Santa Teresa e Nemésio, Santos Júnior & Buys (2016) para Sooretama',
    brazilDistribution:
      'Exclusiva do Brasil. Pedro (2014) citava Bahia, Espírito Santo, Paraná, Rio de Janeiro e São Paulo; Camargo, Pedro & Melo (2023) incluem também Santa Catarina, e Nogueira (2023) cita Ceará.',
    curious:
      'Quem colecionou e descreveu os exemplares originais (*exemplares tipos*) trouxe registros da Bahia e de Santa Leopoldina — que fica aqui mesmo no Espírito Santo! E seu apelido popular é dos mais peculiares do reino animal: “mel-de-cachorro”. Por trás desse apelido está uma abelha de abdomen amarelo que o apicultor ou naturalista nem sempre separa à primeira vista de parentes mais escuros.',
    taxonomicNote:
      'Em alguns registros antigos, inclusive o trabalho de Boti et al. (2005) citado para Santa Teresa, ela foi identificada como Trigona fulviventris Guérin, 1837. A revisão do Incaper usa hoje Trigona braueri Friese, 1900 — nome que você pode buscar tanto por braueri quanto por fulviventris nos filtros deste portal.',
    inLaw2019: true,
    law2019Note: 'Presente no item 36 da Lei nº 11.077/2019 (como Trigona braueri, com os mesmos nomes “Mel-de-cachorro, vaca...”).',
    photoPendingNote:
      'Como não há ninho descrito nem foto CC confirmada disponível no acervo aberto consultado — e o nome “fulviventris” circula misturado em fotos antigas de Trigona — preferimos o painel transparente sem imagem.',
    cardSummary:
      'Mel-de-cachorro: corpo preto com abdômen amarelado (~distingue de T. guianae). Descrita com exemplares da Bahia e de Santa Leopoldina (ES); arquitetura do ninho ainda sem informação na literatura citada.',
    searchExtra: 'mel de cachorro mel-de-cachorro mel de cachorro vaca abelha de cachorro abelha-de-cachorro abelha cachorro trigona fulviventris fulviventris trigona braueri',
  },

  'Trigona hyalinata': {
    commonName: 'Xupé',
    alternativeNames: ['Irapuã', 'Arapuá', 'Guaxupé', 'Timba-preta'],
    popularNamesNote:
      'Apelidos emprestados de famílias inteiras: a revisão cita “xupé, irapuã, abelha-brava, guaxupé, arapuá e timba-preta”. Quase todos esses nomes populares também são usados para T. spinipes ou T. branneri — por isso buscamos segurança no nome científico e nos caracteres das asas e antenas.',
    description:
      'A revisão não informa tamanho em milímetros, mas destaca caracteres bem nítidos para distinguir a espécie: apresenta asas hialinas (transparentes) na metade apical (ponta da asa), o escapo da antena com face inferior (ventral) avermelhada e cerdas relativamente compridas nesse escapo antenal — medindo cerca de um diâmetro do próprio escapo. Isso se contrapõe às asas marrom-escuras citadas para T. spinipes na mesma revisão.',
    nestingText:
      'A ficha da revisão para Trigona hyalinata termina após a descrição física: não apresenta dados de nidificação ou arquitetura de ninho para ela naquela seção. Evitamos aqui aplicar automaticamente hábitos de ninhos de Trigona spinipes como se fossem dela.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Nidificação não descrita na ficha',
    municipalities: ['Santa Teresa', 'Linhares', 'Sooretama'],
    municipalitySource: 'Boti et al. (2005), Gonçalves & Brandão (2008), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Nas listas de Silveira et al. (2002) apareciam BA, GO, MG e SP; Pedro (2014) e Nogueira (2023) citam também DF, MA, MT, MS, PA, PI e TO. Camargo, Pedro & Melo (2023) acrescentam Espírito Santo e Paraná à distribuição — mostrando como listas antigas ainda careciam do registro estadual que os estudos de Boti et al. (2005) e seguintes já traziam em Santa Teresa.',
    curious:
      'As próprias cores da vida selvagem contam histórias de identificação: se os chamados “arapuás” de onde você mora são todos iguais para o olhar apressado, as asas contam outra história. T. hyalinata tem boa parte da asa transparente (apenas a ponta escurecida) enquanto T. spinipes tem asas marrom-escuras. Mas lembre-se: identificar bem exige observar também a antena e consultar especialistas, não mudar o nome da abelha só por uma foto borrada.',
    inLaw2019: true,
    law2019Note: 'Presente no item 37 da Lei nº 11.077/2019 (como Trigona hyalinata, com “Xupé, irapuã...”).',
    photoPendingNote:
      'No levantamento realizado para este catálogo, as fotos principais exibidas na página GBIF para Trigona hyalinata estavam licenciadas como CC BY-NC 4.0 (uso permitido apenas sem fins comerciais) — incluindo uma foto linda de 2025 registrada em São Mateus (ES). Optamos por NÃO usar fotos com restrição de uso não comercial, deixando a ficha honesta com este painel até encontrarmos foto CC BY / CC BY-SA ou domínio público confirmada.',
    cardSummary:
      'Xupé ou irapuã: asas transparentes na ponta (diferente do arapuá T. spinipes de asas escuras), antena com face avermelhada e cerdas compridas. Citada em Santa Teresa, Linhares e Sooretama.',
    searchExtra: 'xupé xupe irapuã irapua irapua arapuá guaxupé abelha brava timba-preta timba preta xupé irapuá',
  },

  'Trigona recursa': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    description:
      'A ficha da revisão não traz descrição física de cor nem tamanho em milímetros para esta espécie. Seu destaque é taxonômico e biogeográfico: estudos recentes citados por ela questionam a distribuição exagerada que vinha sendo atribuída a essa abelha na literatura.',
    nestingText:
      'A revisão não apresenta dados de nidificação nem sobre o ninho desta espécie na ficha dela. Por respeito ao conteúdo da fonte, esta seção informa a ausência de dados em vez de inventar tipo de colmeia natural.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Sem dados de ninho na revisão',
    municipalities: ['Sooretama'],
    localitiesDetail: 'Amostrada na Reserva Natural Vale, em Sooretama — única localidade citada no ES para esta ficha.',
    municipalitySource: 'Nemésio, Santos Júnior & Buys (2016)',
    brazilDistribution:
      'Compilações antigas reuniam registros de muitos estados (AM, MG, MT, PA, RO, SP, AC, CE, GO, MA, PI, TO etc.). No entanto, a revisão chama atenção para Ribeiro (2021), segundo quem a verdadeira T. recursa aparentemente não se distribui tão amplamente na Amazônia como se relatou, sendo indicada nesse estudo especialmente para Ceará, Maranhão, Piauí e Tocantins.',
    curious:
      'Esta ficha resume perfeitamente o que significa “atualizar ciência”: listas mais velhas davam T. recursa como espalhada por Amazônia e Sudeste; o especialista em taxonomia Ribeiro (2021) revisou esses conceitos e concluiu que muitos desses registros provavelmente não eram a T. recursa verdadeira. Com isso, uma ocorrência antiga no papel muda de tamanho quando passa pelo microscópio dos especialistas.',
    inLaw2019: false,
    law2019Note: 'Não estava no Anexo Único da Lei nº 11.077/2019. Entrou entre as 40 espécies da revisão por causa de amostragem de campo na Reserva Natural Vale (Sooretama).',
    evidenceNote:
      'Há uma dupla cautela nesta ficha, conforme a própria revisão: primeiro, a revisão informa que T. recursa não consta no Catálogo Moure como de ocorrência para o Espírito Santo — seu registro capixaba vem da coleta de Nemésio, Santos Júnior & Buys (2016) na Reserva Natural Vale. Segundo, estudos taxonômicos recentes citados pela revisão mostram incerteza sobre a distribuição real da espécie no Brasil. Trate-a como registro localizado e sujeito a confirmação, não como espécie comum ou amplamente espalhada pelo ES.',
    photoPendingNote:
      'Quando até a distribuição geográfica “verdadeira” de Trigona recursa está sendo reavaliada por Ribeiro (2021) e a revisão não lhe dá descrição física nem nome popular, uma foto tirada na internet só adicionaria confusão.',
    cardSummary:
      'Registro de distribuição discutido: sem nome popular na revisão, entrou nas 40 por coleta pontual em Sooretama (Reserva Natural Vale). Ainda fora do Catálogo Moure para o ES.',
    searchExtra: 'trigona recursa recursa irapua arapua',
  },

  'Trigona spinipes': {
    commonName: 'Arapuá',
    alternativeNames: ['Irapuá', 'Abelha-de-cachorro', 'Urapuca'],
    popularNamesNote:
      'A revisão traz muitas grafias regionais para este nome popular universal: arapuá, irapuà, eirapuã, caraboza, karavosá, eira-apuá, urapuca, abelha-de-cachorro, xupé-pequeno e denominações indígenas (como mbá-pý, irapoan e mehñykamrek).',
    description:
      'A revisão não informa comprimento corporal em mm para ela, mas descreve o caráter morfológico mais fácil de ver: possui uma depressão longitudinal bem no centro do clípeo (um sulco no meio da placa inferior da face) e asas de coloração marrom-escura, o que permite distingui-la facilmente de Trigona hyalinata (asas transparentes na metade apical) e de T. branneri. Sua ampla presença pelo Brasil tem motivos claros: defensividade extrema, ninhos aéreos bem colocados e colônias populosas.',
    nestingText:
      'Ninhos aéreos e arbóreos — construídos presos aos galhos das árvores geralmente entre 4 m e 9 m de altura (em locais muitas vezes de difícil acesso). O tubo de entrada é curto e pode ter sua abertura dividida por um septo vertical interno, dando origem a duas ou mais aberturas; apresenta sempre muitas abelhas guardas. Pode nidificar em diferentes tipos de localidade com versatilidade.',
    nestingGroups: ['aereos-ramos'],
    shortNesting: 'Aéreo em árvores (4 m a 9 m)',
    municipalities: [
      'Afonso Cláudio',
      'Baixo Guandu',
      'Campina Verde',
      'Conceição da Barra',
      'Domingos Martins',
      'Fundão',
      'Guarapari',
      'Itarana',
      'Linhares',
      'Santa Maria',
      'Santa Teresa',
      'São João Petrópolis',
      'São Mateus',
      'Serra',
      'Nova Almeida',
      'Sooretama',
      'Viana',
    ],
    localitiesDetail: 'Reproduzimos na lista acima todos os termos citados na linha “Espírito Santo” da revisão (inclusive Nova Almeida e São João Petrópolis, que são distritos/localidades capixabas citados separadamente na lista original do artigo). Inclui o município da Serra — região onde vive quem consulta este portal!',
    municipalitySource: 'Almeida & Laroca (1988), Boti et al. (2005), Gonçalves & Brandão (2008), Receputi (2015), Nemésio, Santos Júnior & Buys (2016) e Camargo, Pedro & Melo (2023)',
    brazilDistribution:
      'Ampla distribuição por quase todo o território brasileiro: além do Sudeste, listas citadas pela revisão incluem estados de todas as regiões (AL, BA, CE, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, SC, SE e TO — e BA, CE, GO, MG, MS, PB, PE, RJ, RS, SC e SP na lista de Silveira et al., 2002).',
    curious:
      'A fórmula do sucesso de uma abelha sem ferrão no ambiente humano está escrita nela. O próprio Incaper aponta por que o arapuá consegue viver quase em todo lugar: defensividade extrema (morde e incomoda intrusos no ninho, embora não tenha ferrão funcional), colônias muito populosas com muitas guardas, ninhos aéreos colados alto nos galhos onde poucos animais chegam, hábito alimentar generalista (visita muita variedade de flores atrás de pólen e néctar) e pouco interesse do ser humano em saquear ou explorar seus produtos (seu mel costuma ser mais ácido e de produção específica, diferente da preferência comercial pela uruçu).',
    inLaw2019: true,
    law2019Note: 'Presente no item 38 da Lei nº 11.077/2019 (como Trigona spinipes, com “arapuá” e diversas variantes).',
    cardSummary:
      'Arapuá (irapuá): asas marrom-escuras e sulco na face, muito generalista e famosa por defender o ninho aéreo com vigor — entrada curta que pode ter divisória! Citada até na Serra e em dezenas de localidades capixabas.',
    searchExtra: 'arapuá arapua irapuá irapua eirapuã eirapua caraboza carabozá karavosá karavosa eira-apuá urapuca abelha de cachorro xupé pequeno trigona spinipes',
  },

  'Trigonisca intermedia': {
    commonName: commonNameNotConsolidated,
    alternativeNames: [],
    sizeText: 'Aproximadamente 3 mm',
    description:
      'Uma das pequeninas do Espírito Santo: mede aproximadamente 3 mm e tem a superfície externa do corpo (tegumento) de cor pardo-escura (marrom bem escuro). Informação de descrição creditada a Moure (1989).',
    nestingText:
      'A revisão não apresenta informações sobre nidificação nem sobre arquitetura de ninho para Trigonisca intermedia — a ficha tem apenas a descrição resumida de tamanho/cor e a distribuição estadual. Não inventamos dados sobre ninhos aéreos, cavidades ou entradas.',
    nestingGroups: ['nao-detalhado'],
    shortNesting: 'Sem dados de ninho na revisão',
    municipalities: ['Santa Teresa'],
    municipalitySource: 'Boti et al. (2005), citado na revisão',
    brazilDistribution:
      'Exclusiva do Brasil. Silveira, Melo & Almeida (2002) citavam Espírito Santo, Minas Gerais e São Paulo; Pedro (2014) e Camargo, Pedro & Melo (2023) citam Bahia, Espírito Santo, Mato Grosso, Minas Gerais e São Paulo.',
    curious:
      'O gênero Trigonisca é rico em espécies pequeninas — a tabela da revisão do Incaper registra 16 espécies de Trigonisca no Brasil — mas, para o Espírito Santo, a revisão só encontra uma espécie documentada na literatura: justamente Trigonisca intermedia (~3 mm e marrom-escura). Trata-se de um forte indício da falta de amostragem detalhada no Estado, já que insetos de 3 mm passam fáceis de colher e são difíceis de identificar sem preparação em lâmina.',
    inLaw2019: true,
    law2019Note: 'Presente no item 39 da Lei nº 11.077/2019 (linha sem nome popular preenchido).',
    photoPendingNote:
      'Não localizamos no Wikimedia Commons fotografia licenciada livremente e confirmada como Trigonisca intermedia — fotos de gênero Trigonisca ou de outras espécies dele não representam esta espécie com exatidão.',
    cardSummary:
      'Pequenina de ~3 mm e cor marrom bem escura (pardo-escura), exclusiva do Brasil. Única espécie do gênero Trigonisca na revisão estadual (sendo 16 citadas no Brasil); citada em Santa Teresa.',
    searchExtra: 'trigonisca intermedia trigonisca mirim',
  },
}


export type LawOnlySpeciesInfo = {
  lawItem: number
  scientificName: string
  commonNameInLaw: string
  reason: string
  relatedSlug?: string
}

export const lawOnlySpeciesInfo: LawOnlySpeciesInfo[] = [
  {
    lawItem: 5,
    scientificName: 'Frieseomelitta varia',
    commonNameInLaw: 'Moça-branca, mané-de-abreu e outras variantes (na Lei, impressa como “Friesoemelitta varia”)',
    reason:
      'Estava no item 5 da Lei, mas não consta entre as 40 espécies da revisão do Incaper. Na ficha de Frieseomelitta dispar, a revisão explica que Boti et al. (2005) citaram F. varia em Santa Teresa, mas que esse registro antigo provavelmente se trata de F. dispar, pela forte semelhança entre as duas. Bônus de confusão popular: a Lei usou o mesmo nome “moça-branca” no item 5 (F. varia) e no item 4 (F. meadewaldoi).',
    relatedSlug: 'frieseomelitta-dispar',
  },
  {
    lawItem: 17,
    scientificName: 'Oxytrigona flaveola',
    commonNameInLaw: 'Linha da Lei sem nome popular preenchido',
    reason:
      'Estava no item 17 da Lei e também aparece citada como de ocorrência no ES por Pedro (2014), pelo Catálogo Moure (Camargo, Pedro & Melo, 2023) e por Nogueira (2023) por causa da informação de série-tipo de Friese (1900). Contudo, a revisão explica (com base em Ramos, Oliveira & Schnadelbach, in prep.) que certamente houve erro de interpretação da localidade-tipo. Por isso os autores não a colocam entre as 40.',
    relatedSlug: 'oxytrigona-cagafogo',
  },
  {
    lawItem: 33,
    scientificName: 'Schwarzula timida',
    commonNameInLaw: 'Lambe-olhos, lambi-olhos, frecheira, mosquito-do-ouvido',
    reason:
      'Estava no item 33 da Lei, com nomes populares muito parecidos com os da lambe-olhos comum (*Leurotrigona muelleri*, item 8 da própria Lei). A revisão científica do Incaper não inclui Schwarzula timida e menciona explicitamente o gênero Schwarzula entre os dez gêneros de Meliponini ainda não registrados no Espírito Santo.',
    relatedSlug: 'leurotrigona-muelleri',
  },
]

export type LawNameChangeInfo = {
  oldLawName: string
  currentName: string
  slug: string
  note: string
}

export const lawNameChanges: LawNameChangeInfo[] = [
  {
    oldLawName: 'Oxytrigona tataira (item 18)',
    currentName: 'Oxytrigona cagafogo',
    slug: 'oxytrigona-cagafogo',
    note: 'Estudo de taxonomia integrativa citado pela revisão (Ramos et al.) mostrou que os registros do ES identificados como O. tataira pertencem a O. cagafogo.',
  },
  {
    oldLawName: 'Scaptotrigona tubiba (item 29)',
    currentName: 'Scaptotrigona silviae',
    slug: 'scaptotrigona-silviae',
    note: 'A tubiba da Mata Atlântica vinha sendo chamada S. tubiba; a revisão usa S. silviae (Engel, 2022) e aponta que pode ser sinônimo de S. marialiceae (2015).',
  },
  {
    oldLawName: 'Scaptotrigona xanthotricha (item 30)',
    currentName: 'Scaptotrigona postica',
    slug: 'scaptotrigona-postica',
    note: 'Melo (2023) sinonimizou S. xanthotricha na espécie conhecida por S. postica (nome válido citado pela revisão). Mandaguari-amarela é a mesma linhagem.',
  },
  {
    oldLawName: 'Tetragona aff. clavipes (item 34)',
    currentName: 'Tetragona clavipes',
    slug: 'tetragona-clavipes',
    note: 'A Lei usava “aff.”, marcando identificação aproximada e incerta. A revisão trata o registro de Santa Teresa como Tetragona clavipes (borá), explicando divergências entre catálogos.',
  },
]

export type GenusRichnessItem = {
  genus: string
  esCount: number
  brazilCount: number
}

// Dados conforme Figura 1 e tabela do artigo do Incaper (espécies por gênero; Tetragona BR n=15 conforme tabela da Figura 1).
export const esGeneraRichness: GenusRichnessItem[] = [
  { genus: 'Melipona', esCount: 7, brazilCount: 40 },
  { genus: 'Plebeia', esCount: 6, brazilCount: 17 },
  { genus: 'Trigona', esCount: 5, brazilCount: 24 },
  { genus: 'Partamona', esCount: 4, brazilCount: 23 },
  { genus: 'Scaptotrigona', esCount: 3, brazilCount: 16 },
  { genus: 'Frieseomelitta', esCount: 2, brazilCount: 13 },
  { genus: 'Lestrimelitta', esCount: 2, brazilCount: 14 },
  { genus: 'Cephalotrigona', esCount: 1, brazilCount: 2 },
  { genus: 'Friesella', esCount: 1, brazilCount: 1 },
  { genus: 'Leurotrigona', esCount: 1, brazilCount: 3 },
  { genus: 'Nannotrigona', esCount: 1, brazilCount: 7 },
  { genus: 'Oxytrigona', esCount: 1, brazilCount: 5 },
  { genus: 'Paratrigona', esCount: 1, brazilCount: 18 },
  { genus: 'Scaura', esCount: 1, brazilCount: 6 },
  { genus: 'Schwarziana', esCount: 1, brazilCount: 4 },
  { genus: 'Tetragona', esCount: 1, brazilCount: 15 },
  { genus: 'Tetragonisca', esCount: 1, brazilCount: 3 },
  { genus: 'Trigonisca', esCount: 1, brazilCount: 16 },
]

export type AbsentGenusItem = {
  genus: string
  brazilCount: number
  note?: string
}

export const absentGeneraEs: AbsentGenusItem[] = [
  { genus: 'Aparatrigona', brazilCount: 1 },
  { genus: 'Celetrigona', brazilCount: 4 },
  { genus: 'Dolichotrigona', brazilCount: 7, note: 'Gênero de riqueza média no Brasil (7 espécies citadas), mas sem registro listado para o ES.' },
  { genus: 'Duckeola', brazilCount: 2 },
  { genus: 'Geotrigona', brazilCount: 10, note: 'O mais rico dos gêneros sem registro no ES segundo a Figura 1 do Incaper (10 espécies no Brasil).' },
  { genus: 'Mourella', brazilCount: 1 },
  { genus: 'Nanoplebeia', brazilCount: 2 },
  { genus: 'Nogueirapis', brazilCount: 4 },
  { genus: 'Schwarzula', brazilCount: 2, note: 'Importante para a Lei nº 11.077/2019: a lei citava S. timida, mas a revisão considera o gênero Schwarzula ausente das listas para o ES.' },
  { genus: 'Trichotrigona', brazilCount: 2 },
]

// Seleção editorial das espécies mais conhecidas e tradicionais para o público e a meliponicultura capixaba.
// As demais espécies da revisão continuam presentes em /conheca-as-abelhas, em um quadro de descrições breves.
export const popularBeeSlugs: string[] = [
  'tetragonisca-angustula',     // Jataí
  'trigona-spinipes',           // Arapuá
  'melipona-quadrifasciata',    // Mandaçaia
  'melipona-mondury',           // Uruçu-amarela
  'melipona-capixaba',          // Uruçu-capixaba
  'plebeia-droryana',           // Mosquitinho
  'cephalotrigona-capitata',    // Mombucão
  'scaptotrigona-postica',      // Mandaguari-amarela
  'melipona-marginata',         // Manduri
  'schwarziana-quadripunctata', // Guiruçu
  'leurotrigona-muelleri',      // Lambe-olhos
  'nannotrigona-testaceicornis',// Iraí
]

// Resumo de 1 a 2 frases das outras 28 espécies citadas na revisão do Incaper para o ES.
// Tamanho, cores, municípios e ressalvas reproduzem apenas informações verificadas da revisão citada.
export const beeBriefBySlug: Record<string, string> = {
  'friesella-schrottkyi':
    "Pequenina (cerca de 3 mm) e mansa, pertence a um dos apenas dois gêneros de abelhas sem ferrão exclusivos do Brasil. No ES sua ocorrência consta nas listas da revisão, mas sem municípios específicos apontados.",
  'frieseomelitta-dispar':
    "Ainda sem nome popular consolidado, mede cerca de 5 mm e tem corpo escuro, pernas amarelo-âmbar e manchas amarelas no rosto. Nidifica em árvores e é citada em municípios como Linhares, Colatina e Conceição da Barra.",
  'frieseomelitta-meadewaldoi':
    "Conhecida como moça-branca (também caveca), tem cerca de 6,45 mm e corpo amarelo-âmbar com manchas escuras e topo da face preta marcado. Faz ninhos na madeira; no ES é citada em 6 municípios, entre eles Serra, Guarapari e Santa Teresa.",
  'lestrimelitta-ehrhardti':
    "Uma das abelhas-limão: cerca de 6,2 mm, corpo castanho-ferrugíneo e cerdas longas na cabeça. Pertence a um gênero que obtém alimento saqueando mel e pólen de outras colônias. Citada em Colatina e Conceição da Barra.",
  'lestrimelitta-rufipes':
    "Também é do grupo das abelhas-limão, com média de cerca de 7,5 mm e corpo castanho-escuro brilhante. Também saqueia provisões de outras colônias; no ES, os municípios citados na revisão são apenas Santa Teresa e Linhares.",
  'melipona-bicolor':
    "Também chamada pé-de-pau, tem cerca de 8,1 mm, corpo castanho-escuro com tórax mais avermelhado e linha amarela na face; nidifica em ocos de árvores. O Incaper cita seu potencial de criação; no ES está citada em Domingos Martins e Santa Teresa.",
  'melipona-fuliginosa':
    "É a maior das Melipona: mede de 12 a 14 mm, tem corpo negro e asas amarelo-ferrugíneas, e seus ninhos ficam em ocos de árvores perto do chão. No ES, a revisão a cita para Sooretama e Domingos Martins.",
  'melipona-quinquefasciata':
    "Seu nome já diz onde constrói o ninho: no solo, em cavidades subterrâneas (também chamada mandaçaia-do-chão). Para o ES, a revisão cita apenas o “Sul do Espírito Santo” em trabalhos de 1911 e 1932, sem município ou tamanho definido.",
  'oxytrigona-cagafogo':
    "Tem corpo castanho-enegrecido e asas parcialmente escurecidas, e nidifica em ocos de árvores. É a espécie reconhecida hoje para o ES, antes confundida em listas antigas com Oxytrigona tataira (nome da Lei de 2019); municípios não são listados.",
  'paratrigona-subnuda':
    "Pequenina, com 4,5 mm a 4,7 mm, faz ninhos subterrâneos — por isso um de seus apelidos é jatahy-da-terra. Na revisão, sua ocorrência no Espírito Santo está citada para os municípios de Sooretama e Linhares.",
  'partamona-ailyae':
    "Ainda sem nome popular fixado, é uma Partamona grande, de corpo negro e asas levemente ferrugíneas, que faz ninho em termiteiros. Entrou na lista científica recente por registros da Reserva Natural Vale, em Sooretama — não estava na Lei de 2019.",
  'partamona-criptica':
    "O nome diz bastante: é “críptica” porque se parece tanto com Partamona helleri que separá-las exige ver detalhes diminutos das antenas e da face. Vive em cupinzeiros e é citada em 6 municípios do ES, como Domingos Martins e Santa Teresa.",
  'partamona-helleri':
    "De porte médio (cerca de 6,2 mm), corpo preto e mandíbulas amarelo-avermelhadas, é citada em 11 localidades do ES, embora a revisão não fixe um nome popular único. Não depende de cupinzeiros: aproveita cavidades variadas, até raízes ou velhos ninhos de aves.",
  'partamona-sooretamae':
    "Citada em municípios como Sooretama, Linhares e Santa Teresa, mede cerca de 6,14 mm e tem corpo preto com asas escuras. Seu nome lembra a “floresta atlântica” (sentido tupi de Sooretama), mas ninho e machos ainda são desconhecidos.",
  'plebeia-lucii':
    "Pequena como outras mirins: cerca de 3 mm, corpo preto e desenhos amarelos marcantes no rosto, sem faixas amarelas na base do abdômen. Citada para Linhares, Conceição da Barra e Sooretama; homenageia o professor Lucio A. de Oliveira Campos.",
  'plebeia-meridionalis':
    "Um caso em aberto da ciência: pesquisadores discutem se é uma espécie à parte ou se pertence a Plebeia nigriceps. A revisão inclui o ES entre os estados citados, mas não informa tamanho, cores, ninho nem municípios.",
  'plebeia-phrynostoma':
    "Pequenina (cerca de 3,7 mm), de corpo preto e desenhos amarelos bem desenvolvidos, inclusive na placa central do rosto. Faz entradas estreitas em fendas e é citada em Venda Nova do Imigrante, Domingos Martins e Santa Teresa.",
  'plebeia-poecilochroa':
    "Sem nome popular consolidado, mede cerca de 4,7 mm e tem corpo preto com manchas amarelas e pernas avermelhadas; a literatura a descreve como “tímida”. Nidifica em barrancos de terra; citada em Guarapari, Linhares, Sooretama e Conceição da Barra.",
  'plebeia-remota':
    "Chamada também de abelha-preguiçosa, tem de 4 a 4,5 mm e corpo preto liso e brilhante com pelos claros. Pode ocupar ocos, barrancos e muros, mas no ES a revisão cita apenas o município de Santa Teresa.",
  'scaptotrigona-bipunctata':
    "Conhecida como tubuna, faz entradas de cerume em forma de funil em ocos e cavidades. O nome é famoso no país, mas o registro citado no ES vem de uma coleta pontual de 2015 no Parque Estadual de Itaúnas, em Conceição da Barra.",
  'scaptotrigona-silviae':
    "É a tubiba da Lei de 2019, que lá aparecia como Scaptotrigona tubiba. De tórax e abdômen negros, nidifica em árvores vivas e é descrita como menos defensiva que outras do gênero; a revisão não detalha municípios capixabas.",
  'scaura-atlantica':
    "Sem nome popular consolidado, tem distribuição natural concentrada na Mata Atlântica do sul da Bahia e do norte do Espírito Santo. Nidifica em cupinzeiros ativos (Nasutitermes), citada para Conceição da Barra e São Roque do Canaã.",
  'tetragona-clavipes':
    "Chamada borá ou jataí-gigante, tem cerca de 6,7 mm, corpo escuro e manchas amarelas no rosto, com favos em espiral. Na Lei aparecia como Tetragona aff. clavipes; no ES, o município citado na revisão é Santa Teresa.",
  'trigona-branneri':
    "Chamada guaxupé ou abelha-corta-cabelo, lembra o arapuá, mas tem asas transparentes (as da arapuá são escuras). Constrói ninhos aéreos em galhos; no ES tem registro recente na Reserva Natural Vale, em Sooretama, fora da Lei de 2019.",
  'trigona-braueri':
    "Tem apelidos curiosos: mel-de-cachorro, abelha-de-cachorro ou vaca. Seu corpo é preto com a parte traseira amarelada, e no ES é citada para Santa Teresa e Sooretama; a revisão não informa o tamanho em mm nem o ninho.",
  'trigona-hyalinata':
    "Chamada xupé ou timba-preta, lembra a arapuá, mas tem a ponta das asas transparentes (a arapuá tem asas escuras). É citada para Santa Teresa, Linhares e Sooretama; a revisão não detalha seu modo de nidificação.",
  'trigona-recursa':
    "Sem nome popular consolidado, foi listada em muitos estados por compilações antigas, mas estudos citados mostram distribuição mais restrita que se pensava. No ES tem registro em Sooretama (Reserva Natural Vale), sem detalhes de tamanho ou ninho.",
  'trigonisca-intermedia':
    "Uma das menores abelhas capixabas: cerca de 3 mm e corpo marrom bem escuro. Não tem nome popular consolidado na revisão, que só cita Santa Teresa como localidade no ES e não descreve o seu ninho.",
}
