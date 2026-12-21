export type Source = { name: string; organization: string; url: string; note: string }
export type ContentStatus = 'documentado' | 'pendente' | 'demonstracao' | 'em-validacao' | 'publicado' | 'em-revisao' | 'rascunho'
export type BeeNestingGroup = 'arvores' | 'terra' | 'termiteiros' | 'urbanas-cavidades' | 'aereos-ramos' | 'nao-detalhado'

export type Species = {
  slug: string
  commonName: string
  scientificName: string
  genus: string
  family: string
  region: string
  states: string[]
  status: 'documentado' | 'pendente'
  image: string
  imageAlt: string
  shortDescription: string
  ecology: string
  sources: Source[]
  curious: string
  municipalities?: string[]
  evidenceNote?: string
  imageCredit?: string
  imageSourceUrl?: string
  subfamily?: string
  tribe?: string
  alternativeNames?: string[]
  popularNamesNote?: string
  sizeText?: string
  description?: string
  nestingText?: string
  nestingGroups?: BeeNestingGroup[]
  shortNesting?: string
  localitiesDetail?: string
  possibleMunicipalities?: string[]
  esRegionNote?: string
  municipalitySource?: string
  brazilDistribution?: string
  taxonomicNote?: string
  conservationNote?: string
  esEndemic?: boolean
  threatenedEN?: boolean
  inLaw2019?: boolean
  law2019Note?: string
  imageLicense?: string
  imageLicenseUrl?: string
  imageContext?: string
  photoPendingNote?: string
  cardSummary?: string
}
export type Plant = { slug: string; commonName: string; scientificName: string; family: string; type: string; cultivation: string; light: string; water: string; flowering: string; beeResources: string; native: boolean; region: string; image: string; imageAlt: string; status: 'demonstracao' | 'em-validacao'; source: string; observedSeason?: string; imageCredit?: string; imageSourceUrl?: string }
export type GuideLink = { label: string; path: string }

export type Article = {
  slug: string
  title: string
  category: string
  excerpt: string
  readTime: string
  status: 'publicado' | 'demonstracao' | 'em-revisao'
  body: string
  sources: Source[]
  videoIds?: string[]
  relatedLinks?: GuideLink[]
}
export type JournalEntry = { slug: string; title: string; date: string; category: string; excerpt: string; status: 'rascunho' | 'publicado'; context: string; learning: string }

export type GuideSection = {
  id: string
  title: string
  lead?: string
  paragraphs?: string[]
  bullets?: string[]
  tip?: string
}

export type GuideStep = { title: string; detail: string }
export type GuideFaq = { question: string; answer: string }

export type LearningGuide = {
  slug: string
  title: string
  category: string
  summary: string
  status: 'publicado' | 'em-revisao'
  source: Source
  tagline?: string
  readTime?: string
  audience?: string
  keyPoints?: string[]
  alertTitle?: string
  alertText?: string
  sections?: GuideSection[]
  stepsTitle?: string
  steps?: GuideStep[]
  checklistTitle?: string
  checklist?: string[]
  faq?: GuideFaq[]
  videoIds?: string[]
  sources?: Source[]
  relatedLinks?: GuideLink[]
}

export type VideoTheme = 'biologia' | 'colmeia' | 'local' | 'flores' | 'isca' | 'manejo' | 'mel'

export type PortalVideo = {
  id: string
  title: string
  channel: string
  channelName: string
  channelUrl: string
  series: string
  duration: string
  theme: VideoTheme
  tagline: string
  learn: string[]
  context: string
  watchUrl: string
}

export type PlantResource = 'nectar' | 'pollen' | 'oil'
export type PlantSpace = 'vaso' | 'horta' | 'quintal' | 'saf'
export type ObservedSeason = 'outono' | 'inverno' | 'primavera' | 'verão'

export type RecommendedPlant = {
  slug: string
  commonName: string
  scientificName: string
  family: string
  categoryLabel: string
  resources: PlantResource[]
  resourceHeadline: string
  originLabel: string
  nativeBrazil: boolean
  occursInEspiritoSanto?: boolean
  spaces: PlantSpace[]
  sizeLabel: string
  potsNote: string
  evidenceLevel: 'direta-no-brasil' | 'complementar'
  visitorsText: string
  floweringText: string
  scienceSummary: string
  cultivationTips: string[]
  caveat: string
  observedJataiSeason?: ObservedSeason
  image: string
  imageAlt: string
  imageCaption: string
  imagePosition?: string
  imageCredit: string
  imageLicense: string
  imageLicenseUrl: string
  imageSourceUrl: string
  sources: Source[]
}
