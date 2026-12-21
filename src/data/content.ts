import type { Species, Plant, Article, JournalEntry, Source } from '../types'
import { guides } from './guidesContent.ts'
import { curiosities } from './curiositiesContent.ts'

import { plantGuideSources, recommendedPlants, sharedGuideSources } from './plantGuides.ts'
import {
  abelhaLimaoGenusSource,
  abelhasNativasDiversitySource,
  beeSpeciesDetails,
  bocaDeSapoEpagriNewsSource,
  incaperPortalSource,
  incaperReviewReference,
  lambeOlhosStudySource,
  law2019Source,
  moureCatalogSource,
  nogueira2023Source,
  panInsectosSource,
  popularBeeSlugs,
  urucuCapixabaInstitutoSource,
} from './beeSpeciesData.ts'

export { guides, curiosities }

const coreSources: Source[] = [
  { name: 'Abelhas sem ferrão do Espírito Santo', organization: 'Incaper em Revista, v. 15 (fascículo jan.–dez. 2024; publicado on-line em 12 jun. 2025)', url: 'https://doi.org/10.54682/ier.v.15.p106.123', note: 'Revisão estadual do Incaper com as 40 espécies, distribuição citada nos municípios, nomes populares, descrições e nidificação.' },
  { name: 'Meliponicultura no Espírito Santo', organization: 'IEMA', url: 'https://iema.es.gov.br/meliponicultura', note: 'Informações estaduais sobre conservação e manejo.' },
  { name: 'Autorização de manejo de fauna — meliponicultura', organization: 'IEMA', url: 'https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura', note: 'Orientação administrativa estadual; consultar a página vigente antes de qualquer manejo.' },
  { name: 'Resolução CONAMA nº 496/2020', organization: 'CONAMA / MMA', url: 'https://conama.mma.gov.br/index.php?id=724&option=com_sisconama&view=atonormativo', note: 'Uso e manejo sustentáveis de abelhas nativas sem ferrão.' },
  { name: 'Abelhas e sistemas agroflorestais', organization: 'Embrapa', url: 'https://www.atermaisdigital.cnptia.embrapa.br/web/saf/abelhas-e-safs', note: 'Interações de abelhas com plantas e recursos florais.' },
]

// Use Vite's base path in the browser; sitemap generation imports this data in Node.
const photoBase = typeof window === 'undefined' ? '/' : import.meta.env.BASE_URL
const localPhoto = (filename: string) => `${photoBase}images/${filename}?v=2`
const jataiPhoto = localPhoto('jatai.jpg')
const jataiSource: Source = { name: 'Abelhas do PEPAZ', organization: 'IEMA', url: 'https://iema.es.gov.br/Media/iema/Unidades%20de%20Conserva%C3%A7%C3%A3o/Abelhas%20do%20PEPAZ%20%282%29_compressed.pdf', note: 'Material educativo estadual que inclui a espécie Jataí.' }
const plantStudy: Source = { name: 'Plantas cultivadas visitadas por Tetragonisca angustula em Santa Maria de Jetibá', organization: 'Brazilian Journal of Development (2020)', url: 'https://doi.org/10.34117/bjdv6n11-292', note: 'Estudo de uma propriedade de horticultura orgânica; dados locais e observacionais, não um calendário universal.' }
const plantGuideReferenceSources: Source[] = [
  ...plantGuideSources,
  ...recommendedPlants.flatMap(plant => plant.sources),
]
const mergedSources: Source[] = [
  ...coreSources,
  plantStudy,
  { name: 'Pollen sources used by Melipona capixaba', organization: 'Serra et al. (2013), PMC', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3646618/', note: 'Estudo de cargas polínicas em localidades do Espírito Santo; não equivale a uma lista de plantas recomendadas.' },
  ...plantGuideReferenceSources,
  // Referências do catálogo atualizado de abelhas entram no fim (índices antigos preservados e URLs sem duplicação).
  law2019Source,
  incaperReviewReference,
  incaperPortalSource,
  panInsectosSource,
  nogueira2023Source,
  moureCatalogSource,
  lambeOlhosStudySource,
  abelhaLimaoGenusSource,
  abelhasNativasDiversitySource,
  bocaDeSapoEpagriNewsSource,
  urucuCapixabaInstitutoSource,
  // Fontes adicionais citadas nos 5 guias completos e nas curiosidades publicadas.
  ...guides.flatMap(guide => guide.sources ?? [guide.source]),
  ...curiosities.flatMap(article => article.sources),
]
// As referências antigas vêm primeiro para preservar os índices usados nas páginas legadas.
export const sources = mergedSources.filter(
  (item, index, list) => list.findIndex(other => other.url === item.url) === index,
)
type BeePhotoRecord = {
  file?: string
  inRootImages?: boolean
  credit: string
  license: string
  licenseUrl: string
  sourceUrl: string
  alt: string
  context: string
}


// Fotografias identificadas com autoria e licença livre comprovados e arquivo salvo localmente em public/images.
// Nunca usamos fotos de outra espécie, identificações "sp." ou "aff." (afinidade aproximada) ou licenças CC BY-NC.
const photoByTaxon: Record<string, BeePhotoRecord> = {
  'Tetragonisca angustula': {
    file: jataiPhoto,
    inRootImages: true,
    credit: 'Carlos Eduardo Joos · CC BY 2.0',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tetragonisca_angustula_(Jata%C3%AD)_(51826346548).jpg',
    alt: 'Jataí (Tetragonisca angustula) visitando uma flor branca — fotografia com o crédito original © Carlos Eduardo Joos',
    context: 'Jataí viva visitando uma flor branca. A imagem é exibida com ajuste "contain" (inteira, sem cortar o crédito © Carlos Eduardo Joos embutido pelo autor).',
  },
  'Melipona capixaba': {
    file: localPhoto('melipona-capixaba.jpg'),
    inRootImages: true,
    credit: 'Josemar de Carvalho Ramos · CC BY-SA 4.0',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Melipona_capixaba.jpg',
    alt: 'Uruçu-capixaba (Melipona capixaba): exemplar de coleção alfinetado sobre fundo claro quadriculado',
    context: 'Espécime de coleção (exemplar alfinetado preparado para estudo científico), e não foto de abelha voando livre na floresta. Na legenda da fonte original: foto de Josemar de Carvalho Ramos, publicada sob CC BY-SA 4.0.',
  },
  'Plebeia droryana': {
    file: localPhoto('plebeia-droryana.jpg'),
    inRootImages: true,
    credit: 'Bruno Henrique Aranda · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Plebeia_droryana007.jpg',
    alt: 'Operárias de Plebeia droryana nos tubos de cerume de entrada de ninho na madeira',
    context: 'Operárias da espécie na entrada de ninho construída em tubos de cerume sobre madeira — mostra na prática as aberturas de cerume citadas na descrição.',
  },
  'Cephalotrigona capitata': {
    file: localPhoto('cephalotrigona-capitata.jpg'),
    inRootImages: true,
    credit: 'Pietro · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cephalotrigona_capitata.jpg',
    alt: 'Mombucão (Cephalotrigona capitata): abelha escura e robusta pousada sobre tronco com musgo',
    context: 'Abelha adulta fotografada fora de ambiente de coleção, identificada na fonte original como Cephalotrigona capitata. A revisão do Incaper não especifica município capixaba para a espécie, mas lista o ES na distribuição estadual.',
  },
  'Trigona spinipes': {
    file: localPhoto('bees/trigona-spinipes.jpg'),
    inRootImages: true,
    credit: 'José Reynaldo da Fonseca · CC BY-SA 3.0',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Irapu%C3%A3_-_REFON.jpg',
    alt: 'Arapuá (Trigona spinipes) em macro: corpo escuro brilhante, asas escuras e pelos alaranjados nas patas',
    context: 'Close-up macro de Trigona spinipes identificado na fonte ("Irapuã - REFON.jpg"), mostrando bem o corpo escuro e as asas marrom-escuras citadas na descrição. Cópia redimensionada para a web sob a mesma licença CC BY-SA 3.0, sem sinalização de endosso do autor. A localidade onde a foto foi feita não é usada como registro de ocorrência no ES.',
  },
  'Partamona helleri': {
    file: localPhoto('bees/partamona-helleri.jpg'),
    inRootImages: true,
    credit: 'Bruno Henrique Aranda · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://www.gbif.org/occurrence/4522652059',
    alt: 'Partamona helleri em foto de referência: abelha preta de mandíbulas alaranjadas sobre material de cerume amarelado',
    context: 'Foto de referência da espécie identificada no iNaturalist/GBIF como Partamona helleri (registro research-grade): operária coletando recursos em fruto de jaca (Artocarpus heterophyllus). Local da foto: Parque do Estado, São Paulo (SP), em 8 de fevereiro de 2024 — NÃO é um registro local da foto no Espírito Santo! Os dados do ES estão na seção de ocorrência bibliográfica abaixo.',
  },
  'Schwarziana quadripunctata': {
    file: localPhoto('bees/schwarziana-quadripunctata.jpg'),
    inRootImages: true,
    credit: 'Bruno Henrique Aranda · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Schwarziana_quadripunctata_nest.jpg',
    alt: 'Três guiruçus (Schwarziana quadripunctata) na entrada de barro do ninho subterrâneo',
    context: 'Três operárias na entrada circular de barro de um ninho no solo — fotografia recente tirada em novembro de 2025 por Bruno Henrique Aranda e publicada no Wikimedia Commons em 5 de fevereiro de 2026 ("Schwarziana quadripunctata nest.jpg"). Ilustra o hábito de ninho subterrâneo descrito na ficha. A localidade exata do clique não é usada como registro no ES.',
  },
  'Leurotrigona muelleri': {
    file: localPhoto('bees/leurotrigona-muelleri.jpg'),
    inRootImages: true,
    credit: 'Bruno Henrique Aranda · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://www.inaturalist.org/observations/295779111',
    alt: 'Lambe-olhos (Leurotrigona muelleri): pequenas operárias na entrada tubular de cerume escuro brilhante',
    context: 'Tubo de entrada de cerume escuro (como os ~0,5 cm citados na revisão) com operárias minúsculas na abertura — foto de referência de Bruno Henrique Aranda, observação Research Grade publicada em 6 de julho de 2025 no Parque do Estado, São Paulo (SP). É registro da mesma espécie, mas feito FORA do Espírito Santo.',
  },
  'Melipona marginata': {
    file: localPhoto('bees/melipona-marginata.jpg'),
    inRootImages: true,
    credit: 'Gabriel O. Keller · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://www.gbif.org/occurrence/6400398999',
    alt: 'Manduri (Melipona marginata) sobre folha verde: tórax com pelos castanho-dourados e abdômen escuro com faixas claras',
    context: 'Foto de referência da espécie identificada como Melipona marginata no iNaturalist/GBIF (observação Research Grade de Gabriel O. Keller, identificada por Fabian Penagos). Local da foto: São Paulo (SP), em 3 de junho de 2026 — registro da espécie fora do Espírito Santo.',
  },
  'Melipona quadrifasciata': {
    file: localPhoto('bees/melipona-quadrifasciata.jpg'),
    inRootImages: true,
    credit: 'Cristiane Colodel · CC BY 4.0',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    sourceUrl: 'https://www.gbif.org/occurrence/4976343362',
    alt: 'Mandaçaia (Melipona quadrifasciata) visitando flor branca de goiabeira, com listas amarelas no abdômen',
    context: 'Foto de referência de Melipona quadrifasciata visitando flor de goiabeira, tirada em Jaguariaíva (PR) em 23 de outubro de 2024 por Cristiane Colodel (identificada na fonte como adulta da espécie). A imagem foi recortada próxima da abelha para melhor enquadramento e é disponibilizada sob licença CC BY 4.0 (alteração de corte indicada). Registro da foto fora do Espírito Santo.',
  },
}

const extraSourcesByTaxon: Record<string, Source[]> = {
  'Melipona capixaba': [panInsectosSource, urucuCapixabaInstitutoSource, sources[6]],
  'Leurotrigona muelleri': [lambeOlhosStudySource, {
    name: 'Registro GBIF da observação 295779111 (licença CC BY 4.0 e dados de São Paulo/SP)',
    organization: 'GBIF / iNaturalist — verificado',
    url: 'https://www.gbif.org/occurrence/5216521966',
    note: 'Registro oficial que comprova local, data e licença CC BY 4.0 da fotografia utilizada nesta ficha.',
  }],
  'Nannotrigona testaceicornis': [{
    name: 'Foto identificada de N. testaceicornis para visualizar direto no Wikimedia Commons (não hospedada neste portal)',
    organization: 'Wikimedia Commons — Carlos Alexandre Mattos Raposo · CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Nannotrigona_testaceicornis_253281495.jpg',
    note: 'Link externo para você conferir uma fotografia CC livre de boa resolução (2048 px) da espécie, mantida na página original do autor no Commons.',
  }],
  'Partamona helleri': [{
    name: 'Registro de iNaturalist da foto de referência de P. helleri (observação 198737304)',
    organization: 'iNaturalist Research-grade Observations',
    url: 'https://www.inaturalist.org/observations/198737304',
    note: 'Observação original em Parque do Estado, São Paulo (SP), mostrando a identificação na comunidade científica e a licença CC BY 4.0.',
  }],
}

const taxa = [
  'Cephalotrigona capitata','Friesella schrottkyi','Frieseomelitta dispar','Frieseomelitta meadewaldoi','Lestrimelitta ehrhardti','Lestrimelitta rufipes','Leurotrigona muelleri',
  'Melipona bicolor','Melipona capixaba','Melipona fuliginosa','Melipona marginata','Melipona mondury','Melipona quadrifasciata','Melipona quinquefasciata',
  'Nannotrigona testaceicornis','Oxytrigona cagafogo','Paratrigona subnuda','Partamona ailyae','Partamona criptica','Partamona helleri','Partamona sooretamae',
  'Plebeia droryana','Plebeia lucii','Plebeia meridionalis','Plebeia phrynostoma','Plebeia poecilochroa','Plebeia remota',
  'Scaptotrigona bipunctata','Scaptotrigona postica','Scaptotrigona silviae','Scaura atlantica','Schwarziana quadripunctata',
  'Tetragona clavipes','Tetragonisca angustula','Trigona branneri','Trigona braueri','Trigona hyalinata','Trigona recursa','Trigona spinipes','Trigonisca intermedia',
]
const featuredTaxa = ['Tetragonisca angustula', 'Melipona capixaba', 'Plebeia droryana']
const orderedTaxa = [...featuredTaxa, ...taxa.filter(name => !featuredTaxa.includes(name))]

export const species: Species[] = orderedTaxa.map((scientificName) => {
  const d = beeSpeciesDetails[scientificName]
  if (!d) throw new Error(`Dados ausentes para ${scientificName}`)
  const genus = scientificName.split(' ')[0]
  const photo = photoByTaxon[scientificName]
  const extra = extraSourcesByTaxon[scientificName] ?? []
  const photoSources: Source[] = photo
    ? [{
        name: 'Fotografia identificada desta ficha (arquivo original e licença)',
        organization: photo.credit,
        url: photo.sourceUrl,
        note: 'Página original da fotografia. A foto aparece hospedada localmente no site com crédito e licença abertos visíveis.',
      }]
    : []
  const itemSources: Source[] = [
    incaperReviewReference,
    law2019Source,
    ...(scientificName === 'Tetragonisca angustula' ? [jataiSource, sources[5]] : []),
    ...d.extraSources ?? [],
    ...extra,
    ...photoSources,
  ]
  const dedupedSources = itemSources.filter(
    (s, i, list) => list.findIndex(other => other.url === s.url && other.name === s.name) === i,
  )
  return {
    slug: scientificName.toLowerCase().replaceAll(' ', '-'),
    commonName: d.commonName,
    scientificName,
    genus,
    family: 'Apidae',
    subfamily: 'Apinae',
    tribe: 'Meliponini',
    region: 'Sudeste',
    states: ['ES'],
    status: 'documentado',
    image: photo?.file ?? '',
    imageAlt: photo ? photo.alt : '',
    imageCredit: photo?.credit,
    imageSourceUrl: photo?.sourceUrl,
    imageLicense: photo?.license,
    imageLicenseUrl: photo?.licenseUrl,
    imageContext: photo?.context,
    photoPendingNote: d.photoPendingNote,
    alternativeNames: d.alternativeNames,
    popularNamesNote: d.popularNamesNote,
    sizeText: d.sizeText,
    description: d.description,
    nestingText: d.nestingText,
    nestingGroups: d.nestingGroups,
    shortNesting: d.shortNesting,
    municipalities: d.municipalities,
    localitiesDetail: d.localitiesDetail,
    possibleMunicipalities: d.possibleMunicipalities,
    esRegionNote: d.esRegionNote,
    municipalitySource: d.municipalitySource,
    brazilDistribution: d.brazilDistribution,
    evidenceNote: d.evidenceNote,
    taxonomicNote: d.taxonomicNote,
    conservationNote: d.conservationNote,
    esEndemic: d.esEndemic,
    threatenedEN: d.threatenedEN,
    inLaw2019: d.inLaw2019,
    law2019Note: d.law2019Note,
    shortDescription: d.cardSummary,
    cardSummary: d.cardSummary,
    ecology: d.cardSummary,
    curious: d.curious,
    sources: dedupedSources,
  }
})

// Recorte editorial do catálogo público: 12 espécies mais conhecidas com ficha completa;
// as outras 28 continuam no banco (para ciência, filtros e busca) e recebem descrição breve em /conheca-as-abelhas.
const popularSlugSet = new Set(popularBeeSlugs)
export const popularBees: Species[] = popularBeeSlugs
  .map(slug => species.find(item => item.slug === slug))
  .filter((item): item is Species => Boolean(item))

const briefSortKey = (item: Species) =>
  (item.commonName.startsWith('Nome popular') ? item.scientificName : item.commonName)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export const otherBees: Species[] = species
  .filter(item => !popularSlugSet.has(item.slug))
  .sort((a, b) => briefSortKey(a).localeCompare(briefSortKey(b), 'pt-BR'))

export const isPopularBee = (slug: string) => popularSlugSet.has(slug)

// Caminho interno (sem prefixo BASE_URL): fichas completas para as 12; âncora no quadro breve para as outras 28.
export const beePath = (slug: string) =>
  popularSlugSet.has(slug) ? `/abelhas/${slug}` : `/conheca-as-abelhas#${slug}`

const observedPlants: Array<[string, string, string]> = [
  [
    "Manjericão",
    "Ocimum basilicum",
    "outono"
  ],
  [
    "Almeirão",
    "Lactuca canadensis",
    "outono"
  ],
  [
    "Batata-yacon",
    "Smallanthus sonchifolius",
    "outono"
  ],
  [
    "Boldo",
    "Plectranthus grandis",
    "outono"
  ],
  [
    "Cosmos",
    "Cosmos sp.",
    "outono"
  ],
  [
    "Mamão",
    "Carica papaya",
    "outono"
  ],
  [
    "Chuchu",
    "Sechium edule",
    "outono"
  ],
  [
    "Ora-pro-nóbis",
    "Pereskia aculeata",
    "outono"
  ],
  [
    "Nêspera",
    "Eriobotrya japonica",
    "outono"
  ],
  [
    "Acerola",
    "Malpighia emarginata",
    "outono"
  ],
  [
    "Pêssego",
    "Prunus persica",
    "outono"
  ],
  [
    "Melancia",
    "Citrullus lanatus",
    "outono"
  ],
  [
    "Erva-cidreira",
    "Lippia alba",
    "outono"
  ],
  [
    "Brócolis",
    "Brassica oleracea",
    "outono"
  ],
  [
    "Alface",
    "Lactuca sativa",
    "outono"
  ],
  [
    "Bertalha",
    "Basella alba",
    "outono"
  ],
  [
    "Batata-baroa",
    "Arracacia xanthorrhiza",
    "outono"
  ],
  [
    "Limão-tahiti",
    "Citrus × latifolia",
    "inverno"
  ],
  [
    "Capuchinha",
    "Tropaeolum majus",
    "inverno"
  ],
  [
    "Mostarda",
    "Brassica juncea",
    "inverno"
  ],
  [
    "Batata-doce",
    "Ipomoea batatas",
    "inverno"
  ],
  [
    "Jabuticaba",
    "Plinia cauliflora",
    "inverno"
  ],
  [
    "Abacate",
    "Persea americana",
    "inverno"
  ],
  [
    "Sempre-viva",
    "Limonium sinuatum",
    "inverno"
  ],
  [
    "Erva-doce",
    "Foeniculum vulgare",
    "inverno"
  ],
  [
    "Laranja",
    "Citrus sinensis",
    "inverno"
  ],
  [
    "Palmeira-real",
    "Archontophoenix cunninghamiana",
    "inverno"
  ],
  [
    "Mamona",
    "Ricinus communis",
    "inverno"
  ],
  [
    "Manga",
    "Mangifera indica",
    "inverno"
  ],
  [
    "Café",
    "Coffea arabica",
    "primavera"
  ],
  [
    "Lichia",
    "Litchi chinensis",
    "primavera"
  ],
  [
    "Limão-cravo",
    "Citrus × limonia",
    "primavera"
  ],
  [
    "Feijão",
    "Phaseolus vulgaris",
    "primavera"
  ],
  [
    "Ervilha",
    "Pisum sativum",
    "primavera"
  ],
  [
    "Aspargo",
    "Asparagus officinalis",
    "primavera"
  ],
  [
    "Rúcula",
    "Eruca sativa",
    "primavera"
  ],
  [
    "Coentro",
    "Coriandrum sativum",
    "primavera"
  ],
  [
    "Alho",
    "Allium sativum",
    "primavera"
  ],
  [
    "Girassol",
    "Helianthus annuus",
    "primavera"
  ],
  [
    "Chuchu-de-vento",
    "Cyclanthera pedata",
    "primavera"
  ],
  [
    "Menta",
    "Mentha arvensis",
    "primavera"
  ],
  [
    "Jamelão",
    "Syzygium cumini",
    "primavera"
  ],
  [
    "Jiló",
    "Solanum aethiopicum",
    "verão"
  ],
  [
    "Cenoura",
    "Daucus carota",
    "verão"
  ],
  [
    "Tomate",
    "Solanum lycopersicum",
    "verão"
  ],
  [
    "Berinjela",
    "Solanum melongena",
    "verão"
  ],
  [
    "Eucalipto",
    "Eucalyptus sp.",
    "verão"
  ]
]
const plantPhotos: Record<string, { url: string; credit: string; sourceUrl: string }> = {
  'Ocimum basilicum': {
    url: localPhoto('ocimum-basilicum.jpg'),
    credit: 'Sten · CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ocimum-basilicum-flowers.jpg',
  },
  'Pereskia aculeata': {
    url: localPhoto('pereskia-aculeata.jpg'),
    credit: 'Aheremita · CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pereskia-aculeata-flowers-and-bees.jpg',
  },
}

const botanicalFamiliesByScientificName: Record<string, string> = {
  "Ocimum basilicum": "Lamiaceae",
  "Lactuca canadensis": "Asteraceae",
  "Smallanthus sonchifolius": "Asteraceae",
  "Plectranthus grandis": "Lamiaceae",
  "Cosmos sp.": "Asteraceae",
  "Carica papaya": "Caricaceae",
  "Sechium edule": "Cucurbitaceae",
  "Pereskia aculeata": "Cactaceae",
  "Eriobotrya japonica": "Rosaceae",
  "Malpighia emarginata": "Malpighiaceae",
  "Prunus persica": "Rosaceae",
  "Citrullus lanatus": "Cucurbitaceae",
  "Lippia alba": "Verbenaceae",
  "Brassica oleracea": "Brassicaceae",
  "Lactuca sativa": "Asteraceae",
  "Basella alba": "Basellaceae",
  "Arracacia xanthorrhiza": "Apiaceae",
  "Citrus × latifolia": "Rutaceae",
  "Tropaeolum majus": "Tropaeolaceae",
  "Brassica juncea": "Brassicaceae",
  "Ipomoea batatas": "Convolvulaceae",
  "Plinia cauliflora": "Myrtaceae",
  "Persea americana": "Lauraceae",
  "Limonium sinuatum": "Plumbaginaceae",
  "Foeniculum vulgare": "Apiaceae",
  "Citrus sinensis": "Rutaceae",
  "Archontophoenix cunninghamiana": "Arecaceae",
  "Ricinus communis": "Euphorbiaceae",
  "Mangifera indica": "Anacardiaceae",
  "Coffea arabica": "Rubiaceae",
  "Litchi chinensis": "Sapindaceae",
  "Citrus × limonia": "Rutaceae",
  "Phaseolus vulgaris": "Fabaceae",
  "Pisum sativum": "Fabaceae",
  "Asparagus officinalis": "Asparagaceae",
  "Eruca sativa": "Brassicaceae",
  "Coriandrum sativum": "Apiaceae",
  "Allium sativum": "Amaryllidaceae",
  "Helianthus annuus": "Asteraceae",
  "Cyclanthera pedata": "Cucurbitaceae",
  "Mentha arvensis": "Lamiaceae",
  "Syzygium cumini": "Myrtaceae",
  "Solanum aethiopicum": "Solanaceae",
  "Daucus carota": "Apiaceae",
  "Solanum lycopersicum": "Solanaceae",
  "Solanum melongena": "Solanaceae",
  "Eucalyptus sp.": "Myrtaceae"
}
export const plants: Plant[] = observedPlants.map(([commonName, scientificName, season]) => {
  const photo = plantPhotos[scientificName]
  const isOilPlant = scientificName === 'Malpighia emarginata'
  return {
    slug: commonName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    commonName,
    scientificName,
    family: botanicalFamiliesByScientificName[scientificName] ?? 'Consultar fonte botânica',
    type: 'Planta registrada no estudo local',
    cultivation: 'Visitação registrada em horticultura orgânica',
    light: 'Condições locais do cultivo no estudo (quintal/horta orgânica)',
    water: 'Água disponível pelo manejo de horticultura orgânica da propriedade',
    flowering: `Visitas da jataí registradas na estação de ${season} em Santa Maria de Jetibá (ES)`,
    beeResources: isOilPlant
      ? 'A acerola apareceu nas visitas da jataí observadas na propriedade. Lembre que flores de acerola oferecem óleo floral e pólen, e muito pouco néctar.'
      : `Espécie listada entre as flores visitadas pela jataí (${scientificName}) em observações realizadas na estação de ${season}.`,
    native: false,
    region: 'Propriedade de horticultura orgânica em Santa Maria de Jetibá, ES',
    image: photo?.url ?? '',
    imageAlt: photo ? `${commonName} (${scientificName}) — imagem ilustrativa da planta com licença livre; foto registrada fora do estudo de Jetibá` : '',
    imageCredit: photo?.credit,
    imageSourceUrl: photo?.sourceUrl,
    status: 'em-validacao',
    source: `Presença na lista de plantas com visitação de jataí (Tetragonisca angustula) registrada na estação de ${season} durante o estudo de Ferreira et al. (2020) numa propriedade de horticultura orgânica em Santa Maria de Jetibá, região serrana do Espírito Santo.`,
    observedSeason: season,
  }
})

// `guides` e `curiosities` são importados de guias e curiosidades completos (todos publicados, com fontes e vídeos).
// `diary` fica sem entradas fictícias do autor: /diario é hoje o Caderno de observação do próprio visitante (localStorage).
export const diary: JournalEntry[] = []

export const featuredArticle: Article = {
  slug: 'jardins-polinizadores',
  title: 'Um jardim que floresce em diferentes épocas: como oferecer flores para polinizadores',
  category: 'Plantas para abelhas',
  excerpt: 'Por que variedade de espécies e floração em diferentes meses importa mais do que um canteiro único — e o que observar para saber se a flor oferece néctar, pólen ou óleo floral.',
  readTime: '6 min',
  status: 'publicado',
  body: `Um canteiro cheio de flor pode parecer muito bonito para quem passa caminhando, mas para uma colônia de abelhas nativas sem ferrão o que mais importa é **o que a flor oferece** e **em que época do ano ela floresce**. Um quintal com muitas flores de uma única espécie que floresce só em agosto, por exemplo, pode deixar as abelhas sem recursos florais por meses seguidos.

## Néctar não é tudo: por que variedade vence quantidade repetida

As abelhas precisam de fontes de **energia** (o néctar, rico em açúcares) e também de **proteínas, lipídeos, vitaminas e minerais** (que chegam principalmente pelo **pólen** usado na criação das larvas). Algumas flores oferecem só pólen — é o caso clássico de **tomate, pimentão e berinjela**, que além disso precisam de sacudidas por vibração para liberar esse pólen, tarefa feita com destaque por mamangavas e *Melipona*!

Outras flores têm uma recompensa pouco conhecida: **óleo floral**. É o caso da **acerola (*Malpighia emarginata*)** e do **murici**, plantas onde as abelhas coletam principalmente **óleo floral e pólen**, com **muito pouco néctar** registrado pelos pesquisadores. Por isso, plantar apenas acerola não substitui um jardim variado! Já as mirtáceas brasileiras — como **pitanga, goiaba e jabuticabeira** — são bem conhecidas por ofertarem **muito pólen** às abelhas.

## Flores de hortaliças: o tesouro gratuito que a gente esquece

Pesquisas da Embrapa e trabalhos de extensão agrícola reforçam uma dica simples e barata: **deixar parte de algumas hortaliças florescer antes de tirar do quintal**! Canteiros com **coentro, rúcula, salsa, manjericão e mostarda** em flor atraem abelhas pequenas (como mirim e jataí) e abelhas africanizadas de forma intensa. Estudos observacionais em áreas com meliponário apontam o **manjericão** como fonte de néctar e pólen com alta frequência de visitação, e o **coentro** florescido como ponto de visitação diversificada de abelhas pequenas.

## O exemplo local de Jetibá: 47 espécies visitadas pela jataí

No Espírito Santo, o estudo realizado numa propriedade de horticultura orgânica em **Santa Maria de Jetibá** (Ferreira et al., 2020) acompanhou as visitas da jataí (*Tetragonisca angustula*) ao longo do ano e documentou **47 espécies vegetais diferentes** visitadas — em estações distintas como outono, inverno, primavera e verão!

Esse número mostra a importância de conservar plantas diversas na paisagem, mas exige um cuidado: o que floresce num sítio da **Região Serrana capixaba** não floresce obrigatoriamente na mesma data no **litoral do Norte** ou na **serra de Domingos Martins**. Por isso separamos as 47 plantas do estudo local (indicadas como registros de Jetibá) das **15 fichas de recomendação** curadas por recursos florais comprovados. Veja todas elas na nossa página [Plantas para abelhas](/plantas-para-abelhas) e na [ficha especial da jataí com a lista das 47 plantas](/abelhas/tetragonisca-angustula#pastagem).

## Água segura e proteção contra inseticidas (incluindo os “naturais”)

Além de flores, os meliponários precisam de **fontes de água limpa e segura** (com pedras ou galhinhos onde as abelhas apoiem sem se afogar) e de **espaço livre de contaminação química**:

- Evite aplicar inseticidas em qualquer espécie durante a **floração** quando há abelhas visitando as flores — prefira o controle cultural e físico e consulte um engenheiro agrônomo.
- Desconfie de “produto natural e inofensivo”: pesquisas revisadas citadas neste portal mostram que inseticidas à base de **nim (azadiractina)** também podem prejudicar abelhas (afetando atividade de voo, orientação e sobrevivência de colônias expostas).
- Evite misturar flores ornamentais de origem desconhecida com lavouras pulverizadas nos corredores de forrageamento (os voos alimentares de meliponíneas variam em torno de centenas de metros conforme a espécie).

E lembre: você também pode registrar quais flores estão recebendo visitas de abelhas no seu quintal ao longo das semanas usando o nosso [Caderno de observação](/diario), uma ferramenta gratuita que guarda suas anotações só no seu próprio navegador.`,
  sources: [
    plantGuideSources[0],
    sharedGuideSources.myrtaceaeReviewSource,
    sharedGuideSources.oilGlossarySource,
    sharedGuideSources.vibrationSource,
    sharedGuideSources.neemSource,
    sharedGuideSources.foodSource,
    ...sources.slice(0, 2),
  ],
  videoIds: ['ngfzYiqO4Wo'],
}
