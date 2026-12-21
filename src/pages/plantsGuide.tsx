import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  FlaskConical,
  Flower2,
  Info,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react'
import {
  RecommendedPlantCard,
  PlantPhotoCredit,
  ResourcePills,
} from '../components/plants'
import {
  Seo,
  SourceList,
  routeHref,
} from '../components/site'
import { contentService } from '../services/contentService'
import {
  evidenceLabels,
  plantGuideLinks,
  plantGuideSources,
  recommendedPlants,
  resourceLabels,
  sharedGuideSources,
  spaceLabels,
} from '../data/plantGuides'
import type { PlantResource, PlantSpace, RecommendedPlant } from '../types'
import { NotFoundPage } from './system'
import { PlantDetailPage } from './plants'

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const allPlantGuideSourcesForPage = [
  ...plantGuideSources,
  ...recommendedPlants.flatMap(plant => plant.sources),
]

function scrollToElement(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function PlantsPage() {
  const [query, setQuery] = useState('')
  const [resource, setResource] = useState<'all' | PlantResource>('all')
  const [space, setSpace] = useState<'all' | PlantSpace>('all')
  const [onlyNative, setOnlyNative] = useState(false)
  const [onlyJatai, setOnlyJatai] = useState(false)

  const counts = useMemo(() => {
    return {
      all: recommendedPlants.length,
      nectar: recommendedPlants.filter(plant => plant.resources.includes('nectar')).length,
      pollen: recommendedPlants.filter(plant => plant.resources.includes('pollen')).length,
      oil: recommendedPlants.filter(plant => plant.resources.includes('oil')).length,
      native: recommendedPlants.filter(plant => plant.nativeBrazil).length,
      jatai: recommendedPlants.filter(plant => Boolean(plant.observedJataiSeason)).length,
    }
  }, [])

  const matching = useMemo(() => {
    const needle = normalizeText(query.trim())
    return recommendedPlants.filter(plant => {
      if (resource !== 'all' && !plant.resources.includes(resource)) return false
      if (space !== 'all' && !plant.spaces.includes(space)) return false
      if (onlyNative && !plant.nativeBrazil) return false
      if (onlyJatai && !plant.observedJataiSeason) return false
      if (!needle) return true

      const haystack = normalizeText(
        [
          plant.commonName,
          plant.scientificName,
          plant.family,
          plant.categoryLabel,
          ...plant.resources.map(item => resourceLabels[item]),
          ...plant.spaces.map(item => spaceLabels[item]),
          plant.originLabel,
        ].join(' '),
      )
      return haystack.includes(needle)
    })
  }, [query, resource, space, onlyNative, onlyJatai])

  const hasFilters =
    Boolean(query.trim()) || resource !== 'all' || space !== 'all' || onlyNative || onlyJatai

  const resetFilters = () => {
    setQuery('')
    setResource('all')
    setSpace('all')
    setOnlyNative(false)
    setOnlyJatai(false)
  }

  const applyPreset = (preset: { space?: 'all' | PlantSpace; native?: boolean; jatai?: boolean }) => {
    setQuery('')
    setResource('all')
    setSpace(preset.space ?? 'all')
    setOnlyNative(Boolean(preset.native))
    setOnlyJatai(Boolean(preset.jatai))
    scrollToElement('guia-catalogo')
  }

  const overlapPlants = useMemo(
    () => recommendedPlants.filter(plant => Boolean(plant.observedJataiSeason)),
    [],
  )

  const seasonsOrder: Array<RecommendedPlant['observedJataiSeason']> = ['outono', 'inverno', 'primavera', 'verão']
  const overlapBySeason = seasonsOrder
    .map(season => ({
      season: season as string,
      items: overlapPlants.filter(plant => plant.observedJataiSeason === season),
    }))
    .filter(group => group.items.length > 0)

  const pitanga = recommendedPlants.find(plant => plant.slug === 'pitanga')!

  return (
    <>
      <Seo
        title="Plantas para abelhas: recursos florais com fontes"
        description="Guia completo com 15 plantas indicadas para fornecer néctar, pólen ou óleo floral às abelhas — como acerola, pitanga, coentro, salsa e manjericão — com fichas e fontes científicas."
        image={pitanga.image}
      />

      <section className="page-intro page-intro-photo page-intro-split plants-hero">
        <div className="page-intro-glow" aria-hidden="true" />
        <div className="page-intro-inner">
          <div className="page-intro-copy">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Pasto floral com pesquisa · guia do portal
            </div>
            <h1>
              Plantas para abelhas:
              <br />
              <em>recursos na flor.</em>
            </h1>
            <p>
              Não basta enfeitar o jardim: importa saber o que cada flor coloca na mesa. Aqui reunimos {recommendedPlants.length}{' '}
              fichas indicadas para oferecer néctar, pólen ou óleo floral — de acerola e pitanga a coentro, salsa e rúcula — com
              estudos consultados, limites claros e orientações para vasos, hortas, quintais e Sistemas Agroflorestais (SAFs).
            </p>
            <div className="plants-hero-cta">
              <button type="button" className="button button-gold" onClick={() => scrollToElement('guia-catalogo')}>
                Explorar as {recommendedPlants.length} plantas
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <a
                className="button button-outline button-outline-light"
                href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}
              >
                Ver as 47 vistas com a jataí
              </a>
            </div>
          </div>
          <figure className="page-intro-media">
            <img src={pitanga.image} alt={pitanga.imageAlt} />
            <figcaption>
              <span>{pitanga.imageCaption}</span>
              <PlantPhotoCredit plant={pitanga} onDark />
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="plants-kpi-wrap">
        <div className="plants-kpi-strip" aria-label="Resumo do guia">
          <div className="plants-kpi">
            <strong>{recommendedPlants.length}</strong>
            <span>Fichas completas com foto</span>
            <small>Cada ficha informa o que a fonte diz sobre a flor</small>
          </div>
          <div className="plants-kpi">
            <strong>{counts.native}</strong>
            <span>Nativas do Brasil</span>
            <small>Pitanga, murici e aroeira-vermelha com ocorrência citada no ES</small>
          </div>
          <div className="plants-kpi">
            <strong>{counts.jatai}</strong>
            <span>Também na lista da jataí</span>
            <small>Aparecem nas 47 registradas em Santa Maria de Jetibá</small>
          </div>
          <div className="plants-kpi">
            <strong>3</strong>
            <span>Tipos de recompensa</span>
            <small>Néctar, pólen e óleo floral explicados sem confusão</small>
          </div>
        </div>
      </div>

      <section className="plants-section plants-section-white" id="recursos-florais" aria-labelledby="recursos-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Primeiro passo · entenda o cardápio
            </div>
            <h2 id="recursos-titulo">
              Néctar, pólen ou óleo floral? <em>São refeições diferentes.</em>
            </h2>
            <p>
              Muita lista na internet junta tudo sob o rótulo de “planta melífera”. A ciência é mais precisa: uma flor pode ser
              ótima para alimentar larvas e não servir para fazer mel — e outra pode ser riquíssima em óleo floral para um grupo
              muito específico de abelhas.{' '}
              <a href={sharedGuideSources.foodSource.url} target="_blank" rel="noreferrer">
                Fonte: A.B.E.L.H.A. sobre alimentação das abelhas ↗
              </a>
            </p>
          </div>

          <div className="resource-explainer-grid">
            <article className="resource-explainer-card">
              <div className="resource-explainer-icon">
                <Droplets size={24} aria-hidden="true" />
              </div>
              <h3>Néctar</h3>
              <p>
                Líquido doce secretado pelas flores, principal fonte de <strong>energia (carboidratos)</strong> para adultos e
                larvas — e o ingrediente floral que as abelhas transformam em <strong>mel</strong>. Plantas com néctar atraem
                tanto meliponas quanto <em>Apis mellifera</em>, por isso às vezes competem por elas.
              </p>
              <div className="resource-examples">
                <strong>Com néctar documentado neste guia:</strong>{' '}
                <a href={routeHref('/plantas/laranja')}>Laranjeira</a>
                <a href={routeHref('/plantas/coentro')}>Coentro</a>
                <a href={routeHref('/plantas/manjericao')}>Manjericão</a>
                <a href={routeHref('/plantas/aroeira-vermelha')}>Aroeira-vermelha</a>
              </div>
            </article>

            <article className="resource-explainer-card resource-card-pollen">
              <div className="resource-explainer-icon">
                <Flower2 size={24} aria-hidden="true" />
              </div>
              <h3>Pólen</h3>
              <p>
                É a grande fonte de <strong>proteína, lipídeos e vitaminas</strong> para a criação das abelhas. As mirtáceas
                brasileiras (família de pitanga, goiaba e jabuticaba) e solanáceas como o tomate são famosas por abastecer o
                pólen — mas não dão néctar aproveitável em volume para mel.
              </p>
              <div className="resource-examples">
                <strong>Destaques de pólen neste guia:</strong>{' '}
                <a href={routeHref('/plantas/pitanga')}>Pitanga</a>
                <a href={routeHref('/plantas/goiaba')}>Goiaba</a>
                <a href={routeHref('/plantas/jabuticaba')}>Jabuticaba</a>
                <a href={routeHref('/plantas/tomate')}>Tomate (só pólen)</a>
              </div>
            </article>

            <article className="resource-explainer-card resource-card-oil">
              <div className="resource-explainer-icon">
                <FlaskConical size={24} aria-hidden="true" />
              </div>
              <h3>Óleo floral</h3>
              <p>
                Produzido por glândulas chamadas <strong>elaióforos</strong>. É usado por <strong>abelhas solitárias</strong> da
                tribo Centridini — principalmente <em>Centris</em> e <em>Epicharis</em> — misturado com pólen na comida das
                larvas. Não é ingrediente para mel: é outro tipo de “pão” biológico!
              </p>
              <div className="resource-examples">
                <strong>Quem oferece óleo floral aqui:</strong>{' '}
                <a href={routeHref('/plantas/acerola')}>Acerola</a>
                <a href={routeHref('/plantas/murici')}>Murici</a>
                <span>
                  {' '}
                  ({' '}
                  <a href={sharedGuideSources.oilGlossarySource.url} target="_blank" rel="noreferrer">
                    Glossário A.B.E.L.H.A. ↗
                  </a>{' '}
                  )
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="plants-section plants-section-soft" id="por-onde-comecar" aria-labelledby="comecar-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Atalhos práticos
            </div>
            <h2 id="comecar-titulo">
              Por qual tamanho de espaço <em>você começa?</em>
            </h2>
            <p>
              Clique nos nomes para abrir a ficha direta ou use o botão do cartão para filtrar o catálogo inteiro sem precisar
              pensar em termos técnicos.
            </p>
          </div>

          <div className="plants-combos-grid">
            <article className="plants-combo-card">
              <span className="plants-combo-step">Varanda, varandão ou canto da cozinha</span>
              <h3>Vaso com sol já pode alimentar</h3>
              <p>
                Cinco fichas funcionam bem em vaso: quatro temperos/verduras baratas de colher em casa e o tomate (que dá pólen
                por vibração!). Lembre que a salsa demora mais a florir por ser bienal.
              </p>
              <div className="plants-combo-links">
                {recommendedPlants
                  .filter(plant => plant.spaces.includes('vaso'))
                  .map(plant => (
                    <a key={plant.slug} href={routeHref(`/plantas/${plant.slug}`)}>
                      {plant.commonName.split(' (')[0]}
                    </a>
                  ))}
              </div>
              <button type="button" className="plants-combo-filter" onClick={() => applyPreset({ space: 'vaso' })}>
                Mostrar as {recommendedPlants.filter(p => p.spaces.includes('vaso')).length} boas em vaso
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>

            <article className="plants-combo-card">
              <span className="plants-combo-step">Quintal que dá fruta para a mesa</span>
              <h3>Misture pólen, óleo e um pouco de néctar</h3>
              <p>
                Pitanga e goiaba dão pólen; acerola dá óleo floral e pólen (com néctar raro!). Por isso combine fruteiras com uma
                fonte boa de néctar por perto — uma laranjeira no quintal ou canteiro de manjericão/coentro florescendo.
              </p>
              <div className="plants-combo-links">
                {['pitanga', 'acerola', 'goiaba', 'jabuticaba', 'laranja', 'mamao'].map(slug => {
                  const found = recommendedPlants.find(plant => plant.slug === slug)
                  return found ? (
                    <a key={slug} href={routeHref(`/plantas/${slug}`)}>
                      {found.commonName.split(' (')[0]}
                    </a>
                  ) : null
                })}
              </div>
              <button type="button" className="plants-combo-filter" onClick={() => applyPreset({ space: 'quintal' })}>
                Filtrar opções para quintal e pomar
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>

            <article className="plants-combo-card">
              <span className="plants-combo-step">Prioridade à paisagem nativa</span>
              <h3>Nativas do Brasil, três registradas no ES</h3>
              <p>
                Ocorrência natural no estado segundo publicações citadas: pitanga, murici e aroeira-vermelha. Goiaba e jabuticaba
                completam nossa lista de cinco espécies classificadas como nativas do Brasil nas fontes.
              </p>
              <div className="plants-combo-links">
                {recommendedPlants
                  .filter(plant => plant.nativeBrazil)
                  .map(plant => (
                    <a key={plant.slug} href={routeHref(`/plantas/${plant.slug}`)}>
                      {plant.commonName.split(' (')[0]}
                    </a>
                  ))}
              </div>
              <button type="button" className="plants-combo-filter" onClick={() => applyPreset({ native: true })}>
                Filtrar só as {counts.native} nativas do Brasil
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      <section className="plants-section plants-section-white" id="guia-catalogo" aria-labelledby="catalogo-plantas-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Catálogo de recomendações · {recommendedPlants.length} fichas
            </div>
            <h2 id="catalogo-plantas-titulo">
              Escolha pelo que a flor oferece <em>e pelo seu espaço.</em>
            </h2>
            <p>
              Filtre pelos recursos florais documentados nas fontes de cada ficha. Todos os filtros são cumulativos e podem ser
              limpos juntos com um clique.
            </p>
          </div>

          <div className="plants-filter-panel">
            <div className="plants-search-row">
              <label className="search-box">
                <span className="filter-label">Buscar por nome ou família</span>
                <span className="search-input-wrap">
                  <Search size={18} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    placeholder="Ex.: acerola, pitanga, salsa, coentro, Myrtaceae..."
                    aria-label="Buscar plantas recomendadas por nome popular, científico ou família"
                  />
                </span>
              </label>
              <label className="filter-field">
                <span className="filter-label">Onde você quer plantar?</span>
                <select value={space} onChange={event => setSpace(event.target.value as 'all' | PlantSpace)}>
                  <option value="all">Todos os espaços ({recommendedPlants.length})</option>
                  {(Object.keys(spaceLabels) as PlantSpace[]).map(key => (
                    <option key={key} value={key}>
                      {spaceLabels[key]} ({recommendedPlants.filter(plant => plant.spaces.includes(key)).length})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="plants-filter-group">
              <span className="plants-filter-group-title">Recurso floral que você quer priorizar</span>
              <div className="plants-chip-row" role="group" aria-label="Filtrar por recurso floral">
                {(
                  [
                    ['all', 'Todos os recursos', counts.all],
                    ['nectar', resourceLabels.nectar, counts.nectar],
                    ['pollen', resourceLabels.pollen, counts.pollen],
                    ['oil', resourceLabels.oil, counts.oil],
                  ] as const
                ).map(([value, label, count]) => (
                  <button
                    key={value}
                    type="button"
                    className="plants-chip"
                    aria-pressed={resource === value}
                    onClick={() => setResource(value)}
                  >
                    {label}
                    <span className="plants-chip-count">{count}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="plants-filter-group">
              <span className="plants-filter-group-title">Atalhos de foco (podem ser combinados)</span>
              <div className="plants-chip-row">
                <button
                  type="button"
                  className="plants-chip"
                  aria-pressed={onlyNative}
                  onClick={() => setOnlyNative(current => !current)}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  Nativas do Brasil
                  <span className="plants-chip-count">{counts.native}</span>
                </button>
                <button
                  type="button"
                  className="plants-chip"
                  aria-pressed={onlyJatai}
                  onClick={() => setOnlyJatai(current => !current)}
                >
                  Visitadas pela jataí no estudo em Jetibá
                  <span className="plants-chip-count">{counts.jatai}</span>
                </button>
              </div>
            </div>

            <p className="plants-filter-legend">
              <strong>Como ler os recursos nos cards:</strong> os chips mostram os recursos respaldados pelas fontes listadas na
              ficha de cada planta. Nas plantas que oferecem óleo floral, como acerola e murici, o público principal é outro
              grupo de abelhas: as coletoras de óleo, que são importantes polinizadoras e não usam esse óleo para produzir mel.
              E se algum termo parecer novo: <strong>SAF</strong> é a sigla de <strong>Sistema Agroflorestal</strong> (cultivo que
              mistura árvores, frutíferas, culturas agrícolas e muitas vezes animais numa mesma área). Óleo floral é um recurso
              produzido pelas flores — não é óleo de cozinha nem óleo essencial.
            </p>
          </div>

          <div className="plants-results-bar">
            <p aria-live="polite">
              Mostrando <strong>{matching.length}</strong> de {recommendedPlants.length} plantas recomendadas
            </p>
            {hasFilters && (
              <button type="button" className="clear-filters" onClick={resetFilters}>
                <RotateCcw size={14} aria-hidden="true" /> Limpar filtros
              </button>
            )}
          </div>

          {matching.length > 0 ? (
            <div className="plants-cards-grid">
              {matching.map(plant => (
                <RecommendedPlantCard key={plant.slug} plant={plant} />
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <Search size={26} aria-hidden="true" />
              <div>
                <h3>Nenhuma planta encontrou essa combinação exata.</h3>
                <p>Tente remover um filtro ou buscar por outro nome popular (por exemplo, “pitanga” ou “murici”).</p>
                <button type="button" className="button button-green" onClick={resetFilters}>
                  Limpar todos os filtros
                </button>
              </div>
            </div>
          )}

          <p className="plants-evidence-note">
            <strong>Transparência sobre as evidências:</strong> {counts.all - 1} das {counts.all} fichas citam pesquisas, tabelas
            ou fichas técnicas brasileiras sobre a relação entre aquela planta e abelhas ({evidenceLabels['direta-no-brasil']}).
            A <strong>salsa</strong> recebe o selo de <strong>evidência complementar</strong>: tem respaldo botânico e hortícola
            para suas flores atraírem abelhas, mas menos estudos específicos com abelhas sem ferrão no Brasil — e leva mais tempo
            para florescer. Dicas de vaso, drenagem e manejo geral são orientações hortícolas de apoio; números de flores, densidade
            e visitas são sempre os relatados nas publicações citadas.
          </p>
        </div>
      </section>

      <section className="plants-section plants-section-dark" aria-labelledby="vibracao-titulo">
        <div className="content-wrap vibration-grid">
          <div className="vibration-copy">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Especial de polinização · hortaliças
            </div>
            <div className="plants-section-head" style={{ marginBottom: 18 }}>
              <h2 id="vibracao-titulo">
                Por que tomate, pimentão e berinjela precisam de <em>vibração?</em>
              </h2>
            </div>
            <p>
              Aqui não existe néctar de graça para a colmeia — nem o famoso mel de tomate na flor! Essas flores, da família
              Solanaceae, ofertam <strong>apenas pólen</strong>. Para complicar um pouco, ele fica guardado dentro de anteras
              que não se abrem fácil: precisam de um “tremor” para liberar os grãos pelos pequenos poros das anteras.
            </p>
            <p>
              Abelhas como a <strong>mandaçaia (<em>Melipona quadrifasciata</em>)</strong>, outras espécies do gênero{' '}
              <em>Melipona</em> e as mamangavas sabem fazer esse movimento de vibração agarradas à flor. Segundo publicação da
              Embrapa, a <strong>abelha africanizada (<em>Apis mellifera</em>) não consegue fazer polinização por vibração</strong>{' '}
              — um dos motivos por que abelhas nativas são tão valiosas numa horta!
            </p>
            <p>
              Já os maracujás contam com outra especialista: publicações da Embrapa destacam o papel principal das{' '}
              <strong>mamangavas (<em>Xylocopa</em>)</strong>, abelhas solitárias de grande porte.
            </p>
            <div className="vibration-actions">
              <a className="button button-gold" href={routeHref('/plantas/tomate')}>
                Abrir ficha do tomate
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                className="button button-outline button-outline-light"
                href={sharedGuideSources.vibrationSource.url}
                target="_blank"
                rel="noreferrer"
              >
                Ler material da Embrapa ↗
              </a>
            </div>
          </div>
          <ul className="vibration-points">
            <li>
              <strong>Solanáceas = flores-pólen</strong>
              Em estudo da Embrapa com abelhas (CIIC 2024), o tomate cereja apareceu na tabela com recurso marcado apenas como
              “P” (pólen), sem néctar.
            </li>
            <li>
              <strong>Quem vibra de verdade</strong>
              Mandaçaia (<em>Melipona quadrifasciata</em>), outras <em>Melipona</em> e mamangavas têm comportamento de vibração
              descrito nos materiais da Embrapa.
            </li>
            <li>
              <strong>Jataí visita, mas visita não é tudo</strong>
              Tomate também consta entre as 47 plantas visitadas pela jataí no verão em Santa Maria de Jetibá (Ferreira et al.,
              2020) — observação de visitação, diferente de medir polinização efetiva!
            </li>
          </ul>
        </div>
      </section>

      <section className="plants-section plants-section-soft" aria-labelledby="ponte-jatai-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Duas formas diferentes de conhecer · sem misturar as bases
            </div>
            <h2 id="ponte-jatai-titulo">
              Este guia conversa com o estudo da jataí — <em>e explica a diferença.</em>
            </h2>
            <p>
              No nosso portal há informações de dois tipos muito diferentes. Separá-las é o que evita que um visitante confunda
              “vi uma jataí na planta” com “é garantido que essa planta alimenta toda a colônia”.
            </p>
          </div>

          <div className="jatai-bridge-grid">
            <article className="jatai-bridge-card">
              <h3>As 47 plantas do estudo em Santa Maria de Jetibá</h3>
              <p>
                São as espécies de plantas cultivadas onde foi registrada visitação de <strong>jataí (<em>Tetragonisca angustula</em>)</strong>{' '}
                numa <strong>única propriedade de horticultura orgânica em Santa Maria de Jetibá (ES)</strong>, no estudo de
                Ferreira et al. (2020).
              </p>
              <p>
                É um dado de campo capixaba valioso e muito bonito de explorar por estação — mas <strong>não é ranking de preferência</strong>,
                não mede produção de mel de cada uma e não garante que a jataí do seu quintal fará a mesma escolha no mesmo mês.
              </p>
              <a href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}>
                Abrir as 47 plantas na ficha da Jataí ↗
              </a>
            </article>

            <article className="jatai-bridge-card">
              <h3>As {recommendedPlants.length} fichas deste guia de recursos</h3>
              <p>
                Foram pesquisadas indicando <strong>o que a flor oferece</strong> (pólen, néctar ou óleo floral), quem foi
                documentado visitando e cuidados gerais de cultivo, com base em publicações de Embrapa, UFRPE, UFU, UFSC, UFRGS,
                SciELO, A.B.E.L.H.A./RCPol e RCPol citadas em cada uma.
              </p>
              <p>
                <strong>{counts.jatai} destas {counts.all} plantas estão também na lista das 47</strong> — então repetimos a
                estação observada em Jetibá como informação local extra. As outras{' '}
                {counts.all - counts.jatai} (pitanga, goiaba, salsa, murici e aroeira-vermelha) <strong>não constam daquela
                lista das 47</strong>, mas têm evidência própria em outras fontes — só na salsa pedimos o nível de atenção extra
                marcado como complementar.
              </p>
              <a href={routeHref('/artigos/jardins-polinizadores')}>Ler o artigo sobre jardim com flores em várias épocas</a>
            </article>
          </div>

          <div className="season-overlap-grid" aria-label="As plantas recomendadas presentes na lista das 47, por estação">
            {overlapBySeason.map(group => (
              <div className="season-overlap-col" key={group.season}>
                <h4>{group.season} ({group.items.length})</h4>
                <ul>
                  {group.items.map(plant => (
                    <li key={plant.slug}>
                      <a href={routeHref(`/plantas/${plant.slug}`)}>{plant.commonName.split(' (')[0]}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="plants-section plants-section-white" aria-labelledby="outras-embrapa-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Indicações complementares · mencionadas nas pesquisas da Embrapa
            </div>
            <h2 id="outras-embrapa-titulo">
              E o que mais aparece nas pesquisas da Embrapa? <em>Sem ficha fotográfica aqui, mas com fonte.</em>
            </h2>
            <p>
              Por regra editorial deste guia, só damos card fotográfico a planta com fotografia da espécie cuja autoria e licença
              livre conseguimos conferir linha por linha. Estas três frentes têm apoio real na pesquisa e merecem ser conhecidas.
            </p>
          </div>

          <div className="extra-recommendations-grid">
            <article className="extra-rec-card">
              <h3>Uvaia (uvaieira)</h3>
              <p className="extra-latin">Eugenia pyriformis · Myrtaceae</p>
              <p>
                Junto de pitanga e jabuticaba, a uvaia é citada pela Embrapa como fruteira nativa particularmente atrativa para
                abelhas sem ferrão, útil para enriquecer a oferta de flores além de dar frutos para consumo.
              </p>
              <p>
                Não a colocamos como card fotográfico porque não conseguimos verificar em tempo hábil licença e autoria de uma
                foto clara de flores dela. Outra ressalva prática: a ficha técnica da Embrapa registra nomes vulgares e distribuição
                mais ligada ao Sul e Sudeste (citando Paraná, Santa Catarina, Rio Grande do Sul e São Paulo) — consulte adaptação
                ao seu município antes de comprar mudas para o litoral quente capixaba.{' '}
                <a href="https://www.alice.cnptia.embrapa.br/alice/handle/doc/1140269" target="_blank" rel="noreferrer">
                  Ler capítulo técnico “Uvaieira” da Embrapa ↗
                </a>
              </p>
            </article>

            <article className="extra-rec-card">
              <h3>Trigo mourisco (sarraceno)</h3>
              <p className="extra-latin">Fagopyrum esculentum · Polygonaceae (adubo verde)</p>
              <p>
                É planta de <strong>adubação verde</strong> (cobre o solo e melhora a terra), não um cereal de vaso! A Embrapa
                relata que ela se mostrou atrativa para <strong>mandaguaris (<em>Scaptotrigona postica</em>)</strong> — abelhas
                sem ferrão criadas na área de pesquisa — e nos Anais do CIIC 2024 aparece com P/N (pólen e néctar).
              </p>
              <p>
                No estudo de adubação verde da Embrapa em Mogi Mirim/SP (Branco et al., 2023), o trigo mourisco iniciou a florada
                cerca de 25 dias após a semeadura; em cultivos mais antigos sofreu ataque de formigas cortadeiras — mais um lembrete
                de que floração real na lavoura depende também de quem mora nela!{' '}
                <a href="https://www.alice.cnptia.embrapa.br/alice/handle/doc/1160502" target="_blank" rel="noreferrer">
                  Ver estudo da Embrapa sobre adubação verde ↗
                </a>
              </p>
            </article>

            <article className="extra-rec-card">
              <h3>Plantas espontâneas visitadas</h3>
              <p className="extra-latin">Flores que nascem sozinhas em bordas e hortas</p>
              <p>
                A notícia oficial da Embrapa recomenda, em sistemas agroecológicos estudados, <strong>evitar a remoção automática</strong>{' '}
                de plantas espontâneas que florescem no campo e são visitadas pelas abelhas sem ferrão — citando como exemplos{' '}
                <strong>bamburral, carrapichinho, picão branco e rubim</strong> — porque fornecem alimento ou complementam a dieta
                das colônias.
              </p>
              <p>
                Os estudos do CIIC ajudam a traduzir nomes populares que mudam de região para região: por exemplo, rubim aparece
                como <em>Leonurus sibiricus</em> (Lamiaceae, com P/N na Tabela 1 do CIIC 2024) e bamburral como{' '}
                <em>Mesosphaerum suaveolens</em> (com N — néctar — na tabela do CIIC 2022 e destaque no resumo do estudo). Aplicar
                essa prática em SAFs e hortas diversificadas não é permissão para deixar plantas tomarem áreas nobres do quintal ou
                lavouras comerciais sem manejo — faça isso com critério e observação!{' '}
                <a href={plantGuideLinks.embrapaFlores} target="_blank" rel="noreferrer">
                  Ver recomendação original da Embrapa ↗
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="plants-section plants-section-soft" id="cuidados-com-polinizadores" aria-labelledby="cuidados-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Manejo responsável · mais do que só semear
            </div>
            <h2 id="cuidados-titulo">
              Cinco cuidados para que as flores <em>alimentem de verdade.</em>
            </h2>
            <p>
              Plantar sem pensar no entorno pode criar um prato cheio de risco para quem vem buscar pólen e néctar. Estas cinco
              regras práticas resumem o que as fontes técnicas destacam com mais força.
            </p>
          </div>

          <ol className="plants-caution-list">
            <li>
              <h3>Deixe parte da horta chegar à flor</h3>
              <p>
                Coentro e rúcula só fornecem recursos florais quando florescem!{' '}
                <a href={plantGuideLinks.embrapaFlores} target="_blank" rel="noreferrer">
                  A Embrapa recomenda (Embrapa, 2024) ↗
                </a>{' '}
                deixar parte dos pés sem colheita precoce. Vale o mesmo para manjericão (poda só em parte das moitas) e com mais
                tempo para a salsa, que é bienal.
              </p>
            </li>
            <li>
              <h3>Misture muitas espécies florindo em épocas diferentes</h3>
              <p>
                Segundo a mesma pesquisa divulgada pela Embrapa, a abelha africanizada (exótica) costuma chegar mais cedo, em
                maior número e com colônias muito mais populosas, podendo reduzir néctar e pólen antes das abelhas sem ferrão. E
                diferente de colônias de melíferas que podem migrar na escassez, muitas abelhas sem ferrão não abandonam o ninho:
                por isso enriquecer a quantidade e a diversidade de flores ao longo do ano é vital.
              </p>
            </li>
            <li>
              <h3>Nunca pulverize sobre flores abertas — e cuidado com “natural”</h3>
              <p>
                A Embrapa associa o sucesso da integração entre meliponicultura e agroecologia à ausência de pulverização com
                agrotóxicos. Em pomares (como laranja), a A.B.E.L.H.A. orienta evitar defensivos no período de floração e priorizar
                manejo integrado de pragas. E não confie cegamente em soluções caseiras: derivados do nim (neem) têm ação inseticida
                — num ensaio de laboratório com abelhas, extratos aquosos de folhas e sementes e óleo comercial causaram mortalidade
                por ingestão (ver{' '}
                <a href={sharedGuideSources.neemSource.url} target="_blank" rel="noreferrer">
                  estudo de 2018 ↗
                </a>
                ). Se houver praga grave, procure assistência técnica agronômica.
              </p>
            </li>
            <li>
              <h3>Não arranque tudo ao redor: mata e bordas também são lar</h3>
              <p>
                No estudo da UFU sobre acerola em área de cerrado, os pesquisadores relacionaram a grande presença de abelhas
                coletoras de óleo a remanescentes de Cerrado no entorno do cultivo, que oferecem alimento e locais de nidificação.
                A Embrapa também recomenda não remover plantas espontâneas e arbustos de bordas de mata (como o mandioqueiro-pequeno)
                que são visitados pelas abelhas sem ferrão.
              </p>
            </li>
            <li>
              <h3>Separe visitação, polinização e produção de mel</h3>
              <p>
                Uma abelha pousar na flor é um ótimo sinal de atividade na horta — mas não significa automaticamente que ela vai
                polinizar com eficiência, nem que aquela flor produz néctar suficiente para mel. Pitanga, goiaba, jabuticaba, tomate
                e acerola provam que há muito alimento bom para as abelhas que não tem nada a ver com “mel dessa flor”. Cada ficha
                do nosso guia tem um quadro próprio de limites e ressalvas para você saber o que esperar com realismo.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="plants-section plants-section-white" id="fontes-plantas" aria-labelledby="fontes-plantas-titulo">
        <div className="content-wrap">
          <div className="plants-section-head">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Fontes consultadas · confira você mesmo
            </div>
            <h2 id="fontes-plantas-titulo">Pesquisa com link e contexto.</h2>
            <p>
              Abaixo estão reunidas as fontes usadas nas fichas e nas seções deste guia — além das referências específicas de cada
              planta, que aparecem também dentro da própria página da espécie. Quando a literatura usa mais de um nome científico
              para a mesma planta (como <em>Plinia cauliflora</em>, também citada como <em>Myrciaria cauliflora</em>), indicamos o
              sinônimo ou a forma do nome usada no estudo citado.
            </p>
          </div>

          <SourceList items={allPlantGuideSourcesForPage} />

          <p className="reference-disclaimer" style={{ marginTop: 22, color: '#536258', fontSize: '13.5px', lineHeight: 1.65 }}>
            Citar Embrapa, universidades, revistas científicas, A.B.E.L.H.A., RCPol ou outras publicações significa apenas que
            aquele material foi consultado como referência bibliográfica. Não representa parceria, convênio, aval institucional nem
            endosso do portal Voo de Mel.
          </p>

          <div className="plants-links-bottom">
            <a href={routeHref('/nosso-projeto#fontes')}>Ver referências em Nosso projeto</a>
            <a href={routeHref('/abelhas/tetragonisca-angustula')}>Voltar à ficha da Jataí</a>
          </div>
        </div>
      </section>
    </>
  )
}

export function RecommendedPlantDetail({ plant }: { plant: RecommendedPlant }) {
  const related = recommendedPlants
    .filter(candidate => candidate.slug !== plant.slug)
    .map(candidate => {
      let score = 0
      if (candidate.family === plant.family) score += 3
      score += candidate.resources.filter(resource => plant.resources.includes(resource)).length
      if (candidate.nativeBrazil === plant.nativeBrazil) score += 0.5
      return { candidate, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(entry => entry.candidate)

  return (
    <>
      <Seo
        title={`${plant.commonName.split(' (')[0]} para abelhas — recursos florais e cultivo`}
        description={`${plant.commonName} (${plant.scientificName}): o que oferece às abelhas (${plant.resources
          .map(item => resourceLabels[item].toLowerCase())
          .join(', ')}), quem visita, como cultivar e fontes de pesquisa.`}
        image={plant.image}
      />

      <section className="page-intro page-intro-photo page-intro-split plants-hero">
        <div className="page-intro-glow" aria-hidden="true" />
        <div className="page-intro-inner">
          <div className="page-intro-copy">
            <div className="eyebrow">
              <span aria-hidden="true" />
              Plantas para abelhas · {plant.family}
            </div>
            <h1>
              {plant.commonName}
              <br />
              <em>{plant.scientificName}</em>
            </h1>
            <p>{plant.resourceHeadline}</p>
            <div className="plant-detail-badges">
              <span className="plant-detail-badge">{plant.categoryLabel}</span>
              <span className="plant-detail-badge">{plant.originLabel}</span>
              <span className="plant-detail-badge">
                {plant.evidenceLevel === 'direta-no-brasil' ? evidenceLabels['direta-no-brasil'] : evidenceLabels.complementar}
              </span>
            </div>
            <div className="plants-hero-cta">
              <a className="button button-gold" href={routeHref('/plantas-para-abelhas')}>
                <ArrowLeft size={16} aria-hidden="true" />
                Voltar ao guia de plantas
              </a>
            </div>
          </div>
          <figure className="plant-detail-photo">
            <div className="plant-detail-photo-inner">
              <img src={plant.image} alt={plant.imageAlt} />
            </div>
            <figcaption>
              <p>{plant.imageCaption}</p>
              <PlantPhotoCredit plant={plant} onDark />
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="content-wrap detail-layout">
        <aside className="detail-sidebar">
          <ResourcePills resources={plant.resources} large />
          <dl className="species-data">
            <dt>Nome científico</dt>
            <dd>
              <i>{plant.scientificName}</i>
            </dd>
            <dt>Família botânica</dt>
            <dd>{plant.family}</dd>
            <dt>Origem</dt>
            <dd>
              {plant.originLabel}
              {plant.occursInEspiritoSanto ? (
                <>
                  <br />
                  <strong>Ocorrência natural citada no Espírito Santo</strong>
                </>
              ) : null}
            </dd>
            <dt>Porte / hábito</dt>
            <dd>{plant.sizeLabel}</dd>
            <dt>Espaços mais indicados aqui</dt>
            <dd>{plant.spaces.map(item => spaceLabels[item]).join(' · ')}</dd>
            <dt>Em vaso?</dt>
            <dd>{plant.potsNote}</dd>
          </dl>
        </aside>

        <article className="prose detail-prose">
          <div className="prose-kicker">O que a pesquisa e as fichas técnicas mostram</div>
          <h2>O que essa planta oferece aos polinizadores</h2>
          <div className="plant-detail-resource-box">
            <h3 style={{ fontFamily: 'var(--sans)' }}>Recursos respaldados nas fontes desta ficha:</h3>
            <ResourcePills resources={plant.resources} large />
            <p style={{ margin: '12px 0 0', fontSize: '14.5px' }}>
              {plant.resourceHeadline}
              {plant.resources.includes('oil') &&
                ' O óleo floral alimenta especialmente abelhas-de-óleo solitárias (como Centris e Epicharis), e não serve para fazer mel.'}
            </p>
          </div>
          <p>{plant.scienceSummary}</p>

          {plant.resources.includes('oil') && (
            <p>
              Para ler com mais calma sobre esse recurso raro em hortaliças, o{' '}
              <a href={sharedGuideSources.oilGlossarySource.url} target="_blank" rel="noreferrer">
                glossário “Óleo floral” da A.B.E.L.H.A. ↗
              </a>{' '}
              explica os elaióforos e o uso biológico desse óleo pelas abelhas solitárias.
            </p>
          )}

          <h3>Quem visita e quando olhar para as flores</h3>
          <p>
            <strong>Visitantes documentados ou público-alvo:</strong> {plant.visitorsText}
          </p>
          <p>
            <strong>Sobre a floração:</strong> {plant.floweringText}
          </p>

          {plant.observedJataiSeason ? (
            <div className="plant-local-jatai-box" id="jatai-local">
              <h3>Esta planta também está entre as 47 vistas com a jataí em Jetibá</h3>
              <p>
                No estudo em uma propriedade de horticultura orgânica em <strong>Santa Maria de Jetibá (ES)</strong> (Ferreira
                et al., 2020), a jataí (<em>Tetragonisca angustula</em>) foi registrada visitando esta espécie — a estação
                observada ali foi o <strong>{plant.observedJataiSeason}</strong>.
              </p>
              <p style={{ marginBottom: 14 }}>
                Como lembramos sempre: esse registro é local. Ele mostra que naquela horta a abelha visitou a planta naquela
                estação, mas não define regra fixa de floração para todo o Espírito Santo nem garante que o objetivo da visita foi
                coletar mel (a jataí visita flores por recursos como pólen e néctar, dependendo da flor).
              </p>
              <a href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}>
                Ver as 47 plantas e filtrar por estação na ficha da Jataí →
              </a>
            </div>
          ) : (
            <p className="plant-local-muted">
              <strong>Sobre o estudo da jataí em Santa Maria de Jetibá (ES):</strong> esta espécie não consta da lista das 47
              plantas citadas naquele estudo local de Ferreira et al. (2020). Por isso, sua presença neste guia se apoia nas fontes
              próprias listadas ao fim desta ficha — e não numa suposição de que a jataí dela vai visitar com a mesma frequência.
            </p>
          )}

          <h3>Orientações práticas de cultivo e manejo</h3>
          <ul className="prose-check-list">
            {plant.cultivationTips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>

          <div className="catalog-disclaimer">
            <Info size={20} aria-hidden="true" />
            <p>
              <strong>Limites para não criar expectativa errada:</strong> {plant.caveat}
            </p>
          </div>

          <h3>Fontes específicas desta ficha</h3>
          <p>
            Lista de referências usadas para explicar os recursos florais, visitantes e origem de{' '}
            <em>{plant.scientificName}</em>:
          </p>
          <SourceList items={plant.sources} />

          <a className="text-link" href={routeHref('/plantas-para-abelhas')}>
            ← Voltar à lista completa de plantas recomendadas
          </a>
        </article>
      </section>

      <section className="related-plants-section" aria-labelledby="relacionadas-titulo">
        <div className="content-wrap">
          <h2 className="related-plants-heading" id="relacionadas-titulo">
            Outras plantas que combinam com este cardápio
          </h2>
          <div className="plants-cards-grid">
            {related.map(item => (
              <RecommendedPlantCard key={item.slug} plant={item} />
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <a className="text-link" href={routeHref('/plantas-para-abelhas')}>
              Ver todas as {recommendedPlants.length} fichas com filtros →
            </a>
          </p>
        </div>
      </section>
    </>
  )
}

export function PlantGuideDetailRoute({ slug }: { slug: string }) {
  const recommended = recommendedPlants.find(plant => plant.slug === slug)
  if (recommended) return <RecommendedPlantDetail plant={recommended} />

  const observed = contentService.listPlants().find(plant => plant.slug === slug)
  if (observed) return <PlantDetailPage slug={observed.slug} />

  return <NotFoundPage />
}
