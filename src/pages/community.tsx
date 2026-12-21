import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  Download,
  ExternalLink,
  Info,
  ListChecks,
  MapPin,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react'
import type { LearningGuide } from '../types'
import { contentService } from '../services/contentService'
import { ArticleCard } from '../components/cards'
import { BeeMark, PageIntro, SectionHeading, Seo, SourceList, StatusPill, routeHref } from '../components/site'
import { VideoCard } from '../components/VideoCard'
import { RichText, richInline } from '../components/RichText'
import { videosByIds } from '../data/portalVideos'
import {
  atlasAbelhaSource,
  cartilhaSenar2023Source,
  conama496Source,
  fichas60AbelhaSource,
  iemaAmfSource,
  portaria665Source,
} from '../data/portalSources'
import { law2019Source, panInsectosSource } from '../data/beeSpeciesData'
import { NotFoundPage } from './system'

const contentArticles = contentService.listArticles()
const curiosities = contentArticles.filter(item => item.category !== 'Plantas para abelhas')
const featuredArticle = contentArticles.find(item => item.slug === 'jardins-polinizadores') ?? contentArticles[0]
const guides = contentService.listGuides()
const sources = contentService.listSources()

// ============================================================================
// Meliponicultura — 5 guias completos (hub + leitura detalhada)
// ============================================================================

export function MeliponiculturePage({ slug }: { slug?: string }) {
  const guide = slug ? guides.find(current => current.slug === slug) : undefined
  if (slug && !guide) return <NotFoundPage />
  if (guide) return <GuideDetailView key={guide.slug} guide={guide} />
  return <MeliponicultureHub />
}

function GuideDetailView({ guide }: { guide: LearningGuide }) {
  const [checked, setChecked] = useState<number[]>([])
  const relatedVideos = videosByIds(guide.videoIds)
  const checklistCount = guide.checklist?.length ?? 0
  const currentIndex = guides.findIndex(item => item.slug === guide.slug)
  const nextGuide = guides[currentIndex + 1] ?? guides[0]
  const guideList = checklistCount > 0 ? guide.checklist ?? [] : []

  const toggleCheck = (index: number) => {
    setChecked(current =>
      current.includes(index) ? current.filter(item => item !== index) : [...current, index],
    )
  }

  const tocItems = [
    ...((guide.sections ?? []).map(section => ({ id: section.id, label: section.title }))),
    ...(guide.steps?.length ? [{ id: 'passos', label: guide.stepsTitle ?? 'Passo a passo' }] : []),
    ...(guide.checklist?.length ? [{ id: 'checklist', label: guide.checklistTitle ?? 'Checklist prático' }] : []),
    ...(guide.faq?.length ? [{ id: 'perguntas', label: 'Perguntas frequentes' }] : []),
    ...(relatedVideos.length ? [{ id: 'videos', label: 'Vídeos oficiais' }] : []),
    { id: 'fontes-guia', label: 'Fontes consultadas' },
  ]

  return (
    <>
      <Seo title={guide.title} description={guide.summary} />
      <PageIntro
        eyebrow={`Meliponicultura · ${guide.category}${guide.readTime ? ` · leitura de ${guide.readTime}` : ''}`}
        title={<>{guide.title}</>}
        lead={guide.summary}
      />
      <div className="content-wrap guide-detail-wrap">
        <nav className="guide-breadcrumb" aria-label="Navegação estrutural">
          <a href={routeHref('/')}>Início</a>
          <span aria-hidden="true">/</span>
          <a href={routeHref('/meliponicultura')}>Meliponicultura</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{guide.category}</span>
        </nav>

        <div className="guide-detail-layout">
          <aside className="guide-sidebar">
            <nav className="guide-toc" aria-label="Sumário deste guia">
              <span className="guide-toc-title">
                <ListChecks size={18} aria-hidden="true" /> Neste guia
              </span>
              <ul>
                {tocItems.map(item => (
                  <li key={item.id}>
                    <a href={routeHref(`/meliponicultura/${guide.slug}#${item.id}`)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="guide-side-es">
              <span className="guide-side-es-head">
                <MapPin size={17} aria-hidden="true" /> Regras do Espírito Santo
              </span>
              <p>
                Até <strong>49 colônias por propriedade</strong> são dispensadas de AMF, mas continuam valendo origem legal,
                ocorrência natural e identificação das colmeias. Para iscas, confira a orientação vigente do Iema.
              </p>
              <a href={iemaAmfSource.url} target="_blank" rel="noreferrer">
                Página oficial do Iema <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <article className="guide-main">
            <div className="guide-essentials">
              <span className="guide-essentials-kicker">
                <ListChecks size={17} aria-hidden="true" /> O essencial em 1 minuto
              </span>
              {guide.tagline && <p className="guide-tagline-lead">{richInline(guide.tagline)}</p>}
              {guide.keyPoints && (
                <ul className="guide-keypoints">
                  {guide.keyPoints.map(point => (
                    <li key={point}>
                      <Check size={16} aria-hidden="true" />
                      <span>{richInline(point)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {guide.audience && (
              <p className="guide-audience-line">
                <Users size={18} aria-hidden="true" />
                <span>
                  <b>Para quem é este guia:</b> {guide.audience}
                </span>
              </p>
            )}

            {guide.alertTitle && guide.alertText && (
              <aside className="guide-alert-box" role="note" aria-label={guide.alertTitle}>
                <div className="guide-alert-icon" aria-hidden="true">
                  <ShieldAlert size={26} />
                </div>
                <div>
                  <h2>{richInline(guide.alertTitle)}</h2>
                  <p>{richInline(guide.alertText)}</p>
                </div>
              </aside>
            )}

            {(guide.sections ?? []).map(section => (
              <section className="guide-section prose" id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                {section.lead && <p className="guide-section-lead">{richInline(section.lead)}</p>}
                {section.paragraphs?.map((paragraph, index) => (
                  <p key={index}>{richInline(paragraph)}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map(bullet => (
                      <li key={bullet}>{richInline(bullet)}</li>
                    ))}
                  </ul>
                )}
                {section.tip && (
                  <div className="guide-tip">
                    <Info size={20} aria-hidden="true" />
                    <p>
                      <b>Para guardar:</b> {richInline(section.tip)}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {guide.steps?.length ? (
              <section className="guide-section" id="passos">
                <span className="guide-section-kicker">Organize a rotina</span>
                <h2>{guide.stepsTitle ?? 'Passo a passo'}</h2>
                <ol className="guide-steps-list">
                  {guide.steps.map((step, index) => (
                    <li key={step.title} className="guide-step-item">
                      <span className="guide-step-number" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3>{richInline(step.title)}</h3>
                        <p>{richInline(step.detail)}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {guideList.length > 0 && (
              <section className="guide-section guide-checklist-section" id="checklist">
                <span className="guide-section-kicker">Use na prática</span>
                <h2>{guide.checklistTitle ?? 'Checklist prático'}</h2>
                <p className="checklist-intro">
                  Marque os pontos que você já conferiu. Estas marcações servem para o momento presente — suas anotações pessoais podem ir no{' '}
                  <a href={routeHref('/diario')}>Caderno de observação</a>.
                </p>
                <div className="checklist-progress-bar" role="status" aria-live="polite">
                  <strong>
                    {checked.length} de {checklistCount} pontos conferidos
                  </strong>
                  <div
                    className="progress-track"
                    role="progressbar"
                    aria-valuenow={checked.length}
                    aria-valuemin={0}
                    aria-valuemax={checklistCount}
                    aria-label="Progresso do checklist"
                  >
                    <span style={{ width: `${checklistCount ? (checked.length / checklistCount) * 100 : 0}%` }} />
                  </div>
                  {checked.length > 0 && (
                    <button type="button" className="checklist-reset-btn" onClick={() => setChecked([])}>
                      Limpar marcações
                    </button>
                  )}
                </div>
                <div className="guide-checklist">
                  {guideList.map((item, index) => (
                    <label className={`checklist-item${checked.includes(index) ? ' is-checked' : ''}`} key={item}>
                      <input
                        type="checkbox"
                        checked={checked.includes(index)}
                        onChange={() => toggleCheck(index)}
                      />
                      <span>{richInline(item)}</span>
                    </label>
                  ))}
                </div>
              </section>
            )}

            {guide.faq?.length ? (
              <section className="guide-section" id="perguntas">
                <span className="guide-section-kicker">Dúvidas comuns</span>
                <h2>Perguntas frequentes</h2>
                <div className="guide-faq-list">
                  {guide.faq.map(item => (
                    <details className="guide-faq-item" key={item.question}>
                      <summary>
                        <span>{richInline(item.question)}</span>
                        <ChevronDown size={20} aria-hidden="true" />
                      </summary>
                      <div className="guide-faq-answer">
                        <p>{richInline(item.answer)}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {relatedVideos.length > 0 && (
              <section className="guide-section" id="videos">
                <span className="guide-section-kicker">Aprenda vendo</span>
                <h2>Vídeos de canais oficiais</h2>
                <p className="guide-video-intro">
                  Estes vídeos vêm dos canais oficiais da <strong>A.B.E.L.H.A.</strong> e da <strong>Embrapa Meio Ambiente</strong>. Clique em
                  “Assistir” para carregar o player do YouTube — ou clique em “Abrir no YouTube” se preferir assistir direto no aplicativo.
                </p>
                <div className={`guide-videos-grid${relatedVideos.length >= 3 ? ' is-three' : relatedVideos.length === 1 ? ' is-one' : ''}`}>
                  {relatedVideos.map(video => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              </section>
            )}

            <section className="guide-section reference-panel guide-reference-panel" id="fontes-guia">
              <SectionHeading
                eyebrow="Como pesquisamos este guia"
                title="Fontes e legislação consultadas."
                text="Textos escritos a partir de publicações técnicas, legislação vigente e páginas oficiais de órgãos públicos e da A.B.E.L.H.A. Leia com atenção às notas sobre contexto regional e data de publicação de cada fonte."
              />
              <SourceList items={guide.sources ?? [guide.source]} />
              <p className="reference-disclaimer">
                Órgãos e associações citados funcionam aqui como referências bibliográficas e institucionais; suas menções não representam parceria ou endosso institucional.
              </p>
            </section>

            {guide.relatedLinks?.length ? (
              <div className="guide-related-links">
                <span className="guide-section-kicker">Continue explorando</span>
                <div className="guide-related-chips">
                  {guide.relatedLinks.map(link => (
                    <a className="guide-related-chip" key={link.label} href={routeHref(link.path)}>
                      {richInline(link.label)} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="guide-bottom-nav">
              <a className="text-link" href={routeHref('/meliponicultura')}>
                <ArrowLeft size={16} aria-hidden="true" /> Todos os guias
              </a>
              <a className="button button-green" href={routeHref(`/meliponicultura/${nextGuide.slug}`)}>
                Próximo: {nextGuide.category}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}

const learningTrailSteps = [
  { number: '1', short: 'Decidir e planejar', slug: 'primeiros-passos' },
  { number: '2', short: 'Entender iscas', slug: 'preparar-iscas' },
  { number: '3', short: 'Escolher o local', slug: 'local-do-meliponario' },
  { number: '4', short: 'Alimentação certa', slug: 'alimentacao' },
  { number: '5', short: 'Manejo anual', slug: 'manejo-responsavel' },
]

export function LearningTrail() {
  return (
    <ol className="learning-trail-list" aria-label="Trilha Comece por aqui em meliponicultura">
      {learningTrailSteps.map((step, index) => {
        const item = guides.find(guide => guide.slug === step.slug)
        if (!item) return null
        return (
          <li key={step.slug}>
            <a href={routeHref(`/meliponicultura/${item.slug}`)} className="learning-trail-card">
              <span className="trail-step-badge">{step.number}</span>
              <span className="trail-step-copy">
                <small>{step.short}</small>
                <strong>{item.category === 'Começar' ? 'Primeiros passos' : item.title}</strong>
              </span>
              <ArrowUpRight className="trail-arrow" size={18} aria-hidden="true" />
            </a>
            {index < learningTrailSteps.length - 1 && <span className="trail-connector" aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}

function MeliponicultureHub() {
  const [filter, setFilter] = useState('Todos')
  const categories = useMemo(() => ['Todos', ...new Set(guides.map(guide => guide.category))], [])
  const visibleGuides = guides.filter(item => filter === 'Todos' || item.category === filter)
  const hubVideos = videosByIds(['Mv78ZATrcTQ', '_YkMgucy6Dg', 'tXT4THzgE8Q'])

  return (
    <>
      <Seo
        title="Meliponicultura responsável"
        description="Cinco guias completos de meliponicultura para o Espírito Santo, legislação explicada e vídeos oficiais da Embrapa e da A.B.E.L.H.A. sobre iscas, local, alimentação e manejo."
      />
      <PageIntro
        eyebrow="Meliponicultura responsável · Espírito Santo"
        title={
          <>
            Criar sem ferrão <em>é criar com cuidado.</em>
          </>
        }
        lead="Cinco guias completos para aprender sem pressa: origem legal, ocorrência natural, iscas, escolha do lugar, alimentação e manejo o ano inteiro — com legislação do Espírito Santo explicada e vídeos oficiais de especialistas."
      />
      <section className="content-wrap meliponicultura-hub">
        <div className="legal-callout">
          <span className="legal-icon" aria-hidden="true">
            <ShieldCheck size={26} />
          </span>
          <div>
            <strong>Regra de ouro para o Espírito Santo: isenção de autorização não é “liberado geral”.</strong>
            <p>
              Até <strong>49 colônias por propriedade</strong>, você está dispensado de pedir AMF (Lei nº 11.077/2019, art. 9º). Mesmo assim
              continuam obrigatórias: criar só espécies da <strong>ocorrência natural local</strong>, não retirar ninhos de ocos ou muros, identificar
              as colônias e respeitar o plano diretor do seu município. Para iscas, confira o modelo de anuência no Iema.
            </p>
            <div className="legal-callout-links">
              <a href="https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura" target="_blank" rel="noreferrer">
                Consultar página oficial do Iema <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={routeHref('/meliponicultura#regras-es')}>Ver resumo da legislação nesta página</a>
            </div>
          </div>
        </div>

        <div className="hub-start-trail">
          <SectionHeading
            eyebrow="Trilha guiada"
            title="Comece por aqui: do estudo ao manejo"
            text="Se você nunca criou uma abelha nativa, percorra os 5 guias na ordem abaixo. Cada um funciona também como consulta isolada."
          />
          <LearningTrail />
        </div>

        <div className="filter-pills" role="group" aria-label="Filtrar guias por tema">
          {categories.map(category => (
            <button
              className={filter === category ? 'selected' : ''}
              type="button"
              aria-pressed={filter === category}
              key={category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="result-count" aria-live="polite">
          <strong>{visibleGuides.length}</strong> {visibleGuides.length === 1 ? 'guia publicado' : 'guias publicados'}
        </p>

        <div className="guide-grid guide-grid-full">
          {visibleGuides.map(item => (
            <a className="guide-card published-guide-card" href={routeHref(`/meliponicultura/${item.slug}`)} key={item.slug}>
              <div className="guide-card-top">
                <span className="guide-number">{String(guides.indexOf(item) + 1).padStart(2, '0')}</span>
                <span className="guide-readtime">
                  <Clock3 size={13} aria-hidden="true" /> {item.readTime ?? '5 min'}
                </span>
              </div>
              <span className="guide-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="card-read">
                Ler guia completo
                <span className="card-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </span>
            </a>
          ))}
        </div>

        <section className="hub-law-section" id="regras-es" aria-labelledby="regras-es-titulo">
          <div className="hub-law-header">
            <EyebrowLegislacao />
            <h2 id="regras-es-titulo">
              Legislação no Espírito Santo <em>em linguagem clara.</em>
            </h2>
            <p>
              Resumo educativo baseado na Lei Estadual nº 11.077/2019, na Resolução CONAMA nº 496/2020 e na página oficial do Iema.
              Antes de qualquer decisão prática, confira sempre o texto oficial atualizado.
            </p>
          </div>
          <div className="hub-law-cards">
            <article>
              <h3>1. Só espécies da ocorrência natural</h3>
              <p>
                A Lei 11.077/2019 (art. 3º) restringe a criação à região geográfica de ocorrência natural das espécies e reforça limites para transporte e comercialização fora dessa ocorrência (§3º).
              </p>
            </article>
            <article>
              <h3>2. Até 49 colônias sem AMF — e acima disso</h3>
              <p>
                Por propriedade, menos de 50 colônias (até 49) ficam dispensadas de AMF (art. 9º). A partir de 50 exige AMF no Iema (Classe I de 50 a 500 colmeias e Classe II a partir de 501 na tabela oficial do órgão).
              </p>
            </article>
            <article>
              <h3>3. Nada de tirar ninho de muro ou árvore</h3>
              <p>
                O art. 6º veda retirar ninhos na natureza de ocos de pau, terra, muros ou outras formas de nidificação, exceto situações legais específicas de resgate com autorização. Isca é abrigo oferecido livremente — consulte o Iema para anuência.
              </p>
            </article>
            <article>
              <h3>4. Uruçu-capixaba e espécies ameaçadas</h3>
              <p>
                <i>Melipona capixaba</i> é <strong>Em perigo (EN)</strong>. Criação comercial de espécie ameaçada depende de projeto de conservação supervisionado por pesquisador, reintrodução mínima anual de 10% das colônias de multiplicação e AMF (art. 16).
              </p>
            </article>
          </div>
          <div className="hub-law-sources">
            <SourceList items={[law2019Source, iemaAmfSource, conama496Source, portaria665Source, panInsectosSource]} />
          </div>
        </section>

        <section className="hub-course-videos" aria-labelledby="hub-videos-titulo">
          <SectionHeading
            id="hub-videos-titulo"
            eyebrow="Curso oficial gratuito em vídeo"
            title="Comece assistindo às bases com a Embrapa"
            text="Módulos do Curso de Meliponicultura Embrapa/A.B.E.L.H.A., apresentados pelo pesquisador Cristiano Menezes, e apresentação curta da A.B.E.L.H.A. Os demais vídeos práticos estão nos guias correspondentes."
          />
          <div className="hub-videos-grid is-three">
            {hubVideos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        <section className="hub-free-materials" aria-labelledby="materiais-gratuitos-titulo">
          <SectionHeading
            id="materiais-gratuitos-titulo"
            eyebrow="Para ler, baixar e guardar"
            title="Materiais gratuitos e canais oficiais"
            text="Ferramentas e publicações abertas que usamos para manter este portal ancorado em fonte confiável."
          />
          <div className="hub-resources-grid">
            {[
              { source: cartilhaSenar2023Source, tag: 'Cartilha PDF · Instalação' },
              { source: atlasAbelhaSource, tag: 'Mapa interativo · Ocorrência por UF' },
              { source: fichas60AbelhaSource, tag: '60 fichas catalográficas · Com foto de ninho' },
            ].map(item => (
              <a key={item.source.url} className="hub-resource-card" href={item.source.url} target="_blank" rel="noreferrer">
                <span className="hub-resource-tag">{item.tag}</span>
                <strong>{item.source.name}</strong>
                <small>{item.source.organization}</small>
                <span className="card-read">
                  Acessar material <ExternalLink size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </section>
    </>
  )
}

function EyebrowLegislacao() {
  return (
    <div className="eyebrow">
      <span aria-hidden="true" />
      Legislação e conservação
    </div>
  )
}

// ============================================================================
// Curiosidades — 3 leituras completas publicadas + artigo de jardins + vídeos
// ============================================================================

export function CuriositiesPage({ slug }: { slug?: string }) {
  const item = slug ? curiosities.find(current => current.slug === slug) : undefined

  if (slug && !item) return <NotFoundPage />

  if (item) {
    const curiosVideoList = videosByIds(item.videoIds)
    const showDroryanaPhoto = item.slug === 'entrada-do-ninho'
    const droryana = showDroryanaPhoto ? contentService.getSpecies('plebeia-droryana') : undefined
    const otherCuriosities = curiosities.filter(current => current.slug !== item.slug)

    return (
      <>
        <Seo title={item.title} description={item.excerpt} />
        <PageIntro
          eyebrow={`${item.category} · ${item.readTime} de leitura`}
          title={<>{item.title}</>}
          lead={item.excerpt}
          image={droryana?.image}
          imageAlt={droryana?.imageAlt}
          imageCaption={
            droryana
              ? 'Tubos de cerume da entrada de Plebeia droryana com operárias — foto © Bruno Henrique Aranda, licença CC BY 4.0'
              : undefined
          }
        />
        <section className="content-wrap article-page curiosity-article-page">
          <div className="curiosity-article-topbar">
            <StatusPill type="verified">Conteúdo referenciado</StatusPill>
            {droryana && (
              <a
                className="photo-credit-inline-link"
                href="https://commons.wikimedia.org/wiki/File:Plebeia_droryana007.jpg"
                target="_blank"
                rel="noreferrer"
              >
                Ver foto original e licença CC BY 4.0 <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>

          <article className="prose reading-prose rich-curiosity-body">
            <RichText text={item.body} />
          </article>

          {curiosVideoList.length > 0 && (
            <section className="curiosity-article-videos" aria-labelledby="curios-videos-titulo">
              <h2 id="curios-videos-titulo">Para assistir sobre este assunto</h2>
              <div className={`curiosity-videos-grid${curiosVideoList.length >= 3 ? ' is-three' : ''}`}>
                {curiosVideoList.map(video => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </section>
          )}

          {item.relatedLinks?.length ? (
            <div className="guide-related-box curiosity-related-box">
              <strong>Leia ou explore também:</strong>
              <div className="guide-related-chips">
                {item.relatedLinks.map(link => (
                  <a className="guide-related-chip" key={link.label} href={routeHref(link.path)}>
                    {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          <div className="reference-panel curiosity-sources-panel">
            <h2>Referências desta curiosidade</h2>
            <SourceList items={item.sources} />
            <p className="reference-disclaimer">
              As fontes acima sustentam os dados biológicos e legais citados no texto. Suas menções não representam parceria ou endosso institucional.
            </p>
          </div>

          <div className="other-curiosities-block">
            <h3>Continue lendo com curiosidade</h3>
            <div className="other-curiosities-links">
              {otherCuriosities.map(other => (
                <a key={other.slug} href={routeHref(`/curiosidades/${other.slug}`)}>
                  <span>{other.category}</span>
                  <strong>{other.title}</strong>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <a className="text-link" href={routeHref('/curiosidades')}>
            ← Voltar às curiosidades
          </a>
        </section>
      </>
    )
  }

  const hubCuriosVideos = videosByIds(['Xs0J_6LFFsw', 'ngfzYiqO4Wo'])

  return (
    <>
      <Seo title="Curiosidades" description="Respostas completas e referenciadas sobre polinização, produção de mel nas abelhas sem ferrão, arquitetura de ninhos e vida dos polinizadores." />
      <PageIntro
        eyebrow="Perguntas que abrem caminhos"
        title={
          <>
            Curiosidades
            <br />
            <em>do mundo das abelhas.</em>
          </>
        }
        lead="Leituras acessíveis e completas, com referências indicadas — para entender o que é mito, o que é ciência e por que a natureza capixaba surpreende."
      />
      <section className="content-wrap curiosity-index-section" aria-label="Lista de curiosidades">
        <div className="curiosity-grid curiosity-index">
          {curiosities.map(article => (
            <ArticleCard key={article.slug} item={article} path="/curiosidades" />
          ))}
        </div>

        {featuredArticle && (
          <div className="curiosity-more-block">
            <div className="curiosity-more-copy">
              <BookOpen size={26} aria-hidden="true" />
              <h2>Leia também</h2>
              <p>
                Um artigo completo sobre variedade de plantas, épocas de floração e por que as referências precisam fazer
                sentido para a sua região.
              </p>
            </div>
            <ArticleCard item={featuredArticle} />
          </div>
        )}

        <div className="curiosity-hub-videos">
          <SectionHeading
            eyebrow="Curiosidade em vídeo"
            title="Prefere assistir?"
            text="Duas produções oficiais da A.B.E.L.H.A. que conversam diretamente com as perguntas acima — carregadas só quando você clicar."
          />
          <div className="curiosity-videos-grid">
            {hubCuriosVideos.map(video => (
              <VideoCard key={video.id} video={video} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// ============================================================================
// Caderno de observação (/diario) — ferramenta real do visitante, localStorage local
// ============================================================================

const CADERNO_STORAGE_KEY = 'voo-de-mel:caderno:v1'

type CadernoEntry = {
  id: string
  date: string
  time: string
  place: string
  plant: string
  group: string
  resource: string
  size: string
  amount: string
  notes: string
}

const groupOptions = [
  'Abelha sem ferrão (pequena/média, nativa)',
  'Parece abelha-do-mel com ferrão (Apis mellifera — sem certeza)',
  'Mamangava (grande e muito peluda — observar de longe)',
  'Não tenho certeza do grupo',
]

const resourceOptions = [
  'Néctar (no fundo/corola da flor)',
  'Pólen (coletando no centro ou com cargas nas pernas)',
  'Resina ou material de construção',
  'Água',
  'Só passando / não deu para ver',
]

const sizeOptions = [
  'Muito pequena (porte de jataí ou mosquitinho, ~3–5 mm)',
  'Pequena/média (porte intermediário)',
  'Maior e robusta (porte de uruçu ou manduri, ~9–13 mm)',
  'Difícil estimar de longe',
]

const amountOptions = [
  '1 abelha visitando',
  'De 2 a 5 abelhas',
  'De 6 a 20 abelhas',
  'Mais de 20 abelhas no mesmo pé',
  'Não contei',
]

function todayIso(): string {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

function formatDateBr(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match) return isoDate
  return `${match[3]}/${match[2]}/${match[1]}`
}

function isCadernoEntry(item: unknown): item is CadernoEntry {
  if (!item || typeof item !== 'object') return false
  const entry = item as Partial<CadernoEntry>
  return (
    typeof entry.id === 'string' &&
    typeof entry.date === 'string' &&
    typeof entry.plant === 'string' &&
    typeof entry.resource === 'string'
  )
}

export function DiaryPage() {
  const [date, setDate] = useState(todayIso)
  const [time, setTime] = useState('')
  const [place, setPlace] = useState('')
  const [plant, setPlant] = useState('')
  const [group, setGroup] = useState(groupOptions[0])
  const [resource, setResource] = useState(resourceOptions[0])
  const [size, setSize] = useState(sizeOptions[0])
  const [amount, setAmount] = useState(amountOptions[0])
  const [notes, setNotes] = useState('')
  const [entries, setEntries] = useState<CadernoEntry[]>([])
  const [storageBlocked, setStorageBlocked] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [feedback, setFeedback] = useState<string>('')
  const [manualCopyText, setManualCopyText] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CADERNO_STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setEntries(parsed.filter(isCadernoEntry))
        }
      }
    } catch {
      setStorageBlocked(true)
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      window.localStorage.setItem(CADERNO_STORAGE_KEY, JSON.stringify(entries))
    } catch {
      setStorageBlocked(true)
    }
  }, [entries, loaded])

  function persistNext(next: CadernoEntry[]) {
    setEntries(next)
    setFeedback('')
    setManualCopyText(null)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedPlant = plant.trim()
    if (!date || !trimmedPlant) return

    const created: CadernoEntry = {
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `obs-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date,
      time,
      place: place.trim(),
      plant: trimmedPlant,
      group,
      resource,
      size,
      amount,
      notes: notes.trim(),
    }

    persistNext([created, ...entries])
    setPlant('')
    setNotes('')
    setFeedback('Anotação guardada! Ela ficou salva neste navegador.')
  }

  function buildPlainText(): string {
    const lines = [
      'CADERNO DE OBSERVAÇÃO — Voo de Mel (exportado do navegador do visitante)',
      'Lembrete: porte e cor são pistas, não confirmam espécie. Registros informais de aprendizado.',
      '',
    ]
    entries.forEach((entry, index) => {
      lines.push(`${index + 1}. ${formatDateBr(entry.date)}${entry.time ? ` às ${entry.time}` : ''} — Planta/flor: ${entry.plant}`)
      if (entry.place) lines.push(`   Onde: ${entry.place}`)
      lines.push(`   Grupo aparente: ${entry.group}`)
      lines.push(`   Recurso / comportamento: ${entry.resource}`)
      lines.push(`   Porte estimado: ${entry.size}`)
      lines.push(`   Quantidade: ${entry.amount}`)
      if (entry.notes) lines.push(`   Observações: ${entry.notes}`)
      lines.push('')
    })
    return lines.join('\n')
  }

  async function handleCopy() {
    const text = buildPlainText()
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard indisponível')
      await navigator.clipboard.writeText(text)
      setManualCopyText(null)
      setFeedback('Anotações copiadas! Você pode colar num e-mail, WhatsApp ou caderno.')
    } catch {
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(area)
        if (ok) {
          setFeedback('Anotações copiadas!')
          setManualCopyText(null)
          return
        }
        throw new Error('cópia negada')
      } catch {
        setManualCopyText(text)
        setFeedback('Para copiar, selecione o texto abaixo e use Ctrl+C (ou toque e segure no celular).')
      }
    }
  }

  function handleDownload() {
    const blob = new Blob([buildPlainText()], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `caderno-de-observacao-${todayIso()}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.setTimeout(() => URL.revokeObjectURL(url), 1500)
    setFeedback('Arquivo .txt baixado — guarde onde preferir!')
  }

  return (
    <>
      <Seo
        title="Caderno de observação"
        description="Ferramenta gratuita do visitante para anotar visitas de abelhas a flores do quintal ou varanda, salvando tudo localmente no próprio navegador."
      />
      <PageIntro
        eyebrow="Ferramenta prática · feita para você usar"
        title={
          <>
            Caderno de <em>observação.</em>
          </>
        }
        lead="Uma ferramenta real para registrar as abelhas que visitam as flores do seu quintal, varanda, sítio ou escola. Suas notas ficam salvas somente neste navegador — nada é enviado para servidor — e você pode copiar ou baixar em arquivo .txt."
      />
      <section className="content-wrap diary-content caderno-page-wrap">
        <div className="caderno-honesty-banner">
          <span className="diary-seal" aria-hidden="true">
            <BeeMark />
          </span>
          <div>
            <h2>Aqui, quem observa e registra é você.</h2>
            <p>
              Este espaço é uma <strong>ferramenta de observação para o visitante</strong>: registre o que você realmente viu hoje e volte na próxima semana para comparar.
              São notas pessoais de aprendizado, guardadas no seu próprio aparelho — sem inventar relatos de terceiros e sem fingir que substituem a identificação feita por especialistas.
            </p>
          </div>
        </div>

        {storageBlocked && (
          <div className="caderno-storage-warning" role="alert">
            <ShieldAlert size={20} aria-hidden="true" />
            <p>
              Seu navegador bloqueou o salvamento automático (acontece em algumas abas anônimas ou visualizações embutidas).
              Suas notas continuam visíveis nesta sessão, mas podem sumir ao fechar a página — use <b>Copiar</b> ou <b>Baixar .txt</b> para guardá-las!
            </p>
          </div>
        )}

        <div className="caderno-layout">
          <form className="caderno-form-card" onSubmit={handleSubmit} aria-labelledby="caderno-form-title">
            <div className="caderno-form-head">
              <h2 id="caderno-form-title">Nova anotação de visita</h2>
              <p>Leva menos de 1 minuto para registrar o que está acontecendo num pé de planta.</p>
            </div>

            <div className="caderno-fields-grid">
              <label className="caderno-field">
                <span>Data da observação *</span>
                <input type="date" value={date} onChange={event => setDate(event.target.value)} required />
              </label>
              <label className="caderno-field">
                <span>Horário (opcional)</span>
                <input type="time" value={time} onChange={event => setTime(event.target.value)} />
              </label>
              <label className="caderno-field caderno-field-span-2">
                <span>Onde você estava? (bairro, município, quintal…)</span>
                <input
                  type="text"
                  value={place}
                  maxLength={120}
                  onChange={event => setPlace(event.target.value)}
                  placeholder="Ex.: quintal em Santa Maria de Jetibá, varanda em Vitória, escola em Domingos Martins…"
                />
              </label>
              <label className="caderno-field caderno-field-span-2">
                <span>Planta ou flor visitada *</span>
                <input
                  type="text"
                  value={plant}
                  maxLength={120}
                  onChange={event => setPlant(event.target.value)}
                  placeholder="Ex.: pitangueira, manjericão em flor, coentro, goiabeira, jabuticabeira…"
                  required
                />
              </label>
              <label className="caderno-field caderno-field-span-2">
                <span>Que grupo parece ter visitado? (apenas aparente)</span>
                <select value={group} onChange={event => setGroup(event.target.value)}>
                  {groupOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="caderno-field caderno-field-span-2">
                <span>O que a abelha parecia estar buscando?</span>
                <select value={resource} onChange={event => setResource(event.target.value)}>
                  {resourceOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="caderno-field">
                <span>Porte aparente</span>
                <select value={size} onChange={event => setSize(event.target.value)}>
                  {sizeOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="caderno-field">
                <span>Quantidade aproximada</span>
                <select value={amount} onChange={event => setAmount(event.target.value)}>
                  {amountOptions.map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="caderno-field caderno-field-span-2">
                <span>Observações livres (como ela se moveu, cor, clima…)</span>
                <textarea
                  rows={3}
                  value={notes}
                  maxLength={600}
                  onChange={event => setNotes(event.target.value)}
                  placeholder="Ex.: abelhinhas amareladas indo de uma flor pequena a outra; dia ensolarado, vento fraco; tinha formigas no canteiro…"
                />
              </label>
            </div>

            <div className="caderno-form-footer">
              <button className="button button-green" type="submit">
                <Plus size={17} aria-hidden="true" /> Guardar anotação
              </button>
              <small>Fica só no armazenamento deste navegador. Nenhum cadastro nem login é pedido.</small>
            </div>
          </form>

          <aside className="caderno-tips-card" aria-label="Dicas para observar abelhas">
            <span className="caderno-tips-kicker">Guia de bolso</span>
            <h3>Como observar melhor em 5 minutos</h3>
            <ul>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  <b>Fique quieto perto da flor.</b> Escolha um canteiro em flor, sente-se e aguarde uns 3 a 5 minutos sem balançar ramos nem tocar nas flores.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  <b>Olhe as pernas traseiras!</b> Pequenos pacotinhos coloridos (amarelo, alaranjado, creme ou esverdeado) indicam coleta de <b>pólen</b>.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  <b>Porte e cor são só pistas.</b> Muitas abelhas pequenas são pretas ou amarelas parecidas. Não registre o nome científico como certeza se não tiver identificação confirmada.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  <b>Respeite a distância.</b> Não toque em ninhos (inclusive troncos ocos ou muros) e não persiga mamangavas ou abelhas africanizadas que podem ter ferrão funcional.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  <b>Use para ver a estação.</b> Anote o mesmo pé de planta em semanas diferentes: você vai perceber quais flores recebem mais visitantes no seu próprio quintal!
                </span>
              </li>
            </ul>
            <a className="text-link" href={routeHref('/plantas-para-abelhas')}>
              Ver plantas com pólen, néctar ou óleo floral <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </aside>
        </div>

        <section className="caderno-saved-section" aria-labelledby="caderno-saved-title">
          <div className="caderno-saved-head">
            <div>
              <h2 id="caderno-saved-title">Suas anotações neste aparelho</h2>
              <p aria-live="polite" className="caderno-count-line">
                {entries.length === 0
                  ? '0 registros guardados ainda'
                  : entries.length === 1
                    ? '1 registro guardado'
                    : `${entries.length} registros guardados`}
              </p>
            </div>
            <div className="caderno-actions-bar">
              <button type="button" className="caderno-tool-btn" onClick={handleCopy} disabled={entries.length === 0}>
                <Copy size={16} aria-hidden="true" /> Copiar anotações
              </button>
              <button type="button" className="caderno-tool-btn" onClick={handleDownload} disabled={entries.length === 0}>
                <Download size={16} aria-hidden="true" /> Baixar arquivo .txt
              </button>
              {entries.length > 0 && !confirmClear && (
                <button type="button" className="caderno-tool-btn danger" onClick={() => setConfirmClear(true)}>
                  <Trash2 size={16} aria-hidden="true" /> Limpar tudo
                </button>
              )}
            </div>
          </div>

          {confirmClear && (
            <div className="caderno-confirm-bar" role="alertdialog" aria-label="Confirmar limpeza do caderno">
              <span>Tem certeza? Isso apaga todos os {entries.length} registros salvos neste navegador (não apaga cópias que você já baixou).</span>
              <div className="caderno-confirm-actions">
                <button
                  type="button"
                  className="button button-danger"
                  onClick={() => {
                    persistNext([])
                    setConfirmClear(false)
                  }}
                >
                  Sim, apagar tudo
                </button>
                <button type="button" className="caderno-cancel-btn" onClick={() => setConfirmClear(false)}>
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {feedback && (
            <p className="caderno-feedback" role="status" aria-live="polite">
              {feedback}
            </p>
          )}

          {manualCopyText !== null && (
            <textarea
              className="caderno-manual-copy"
              readOnly
              rows={8}
              value={manualCopyText}
              aria-label="Texto das suas anotações para copiar manualmente"
              onFocus={event => event.currentTarget.select()}
            />
          )}

          {entries.length === 0 ? (
            <div className="caderno-empty-state">
              <BookOpen size={36} strokeWidth={1.4} aria-hidden="true" />
              <h3>Sua primeira observação começa lá em cima.</h3>
              <p>
                Que tal olhar hoje uma planta que está florindo perto de você? Preencha o formulário acima e clique em{' '}
                <strong>“Guardar anotação”</strong> para testar. Ao recarregar esta página, ela continua aqui!
              </p>
            </div>
          ) : (
            <ul className="caderno-entries-list">
              {entries.map(entry => (
                <li className="caderno-entry-card" key={entry.id}>
                  <div className="caderno-entry-top">
                    <span className="caderno-entry-date">
                      {formatDateBr(entry.date)}
                      {entry.time ? ` · ${entry.time}` : ''}
                    </span>
                    <button
                      type="button"
                      className="caderno-delete-one"
                      aria-label={`Apagar registro de ${entry.plant} em ${formatDateBr(entry.date)}`}
                      onClick={() => persistNext(entries.filter(item => item.id !== entry.id))}
                    >
                      <Trash2 size={16} aria-hidden="true" /> Apagar
                    </button>
                  </div>
                  <h3>{entry.plant}</h3>
                  {entry.place && (
                    <p className="caderno-entry-place">
                      <MapPin size={13} aria-hidden="true" /> {entry.place}
                    </p>
                  )}
                  <div className="caderno-entry-tags">
                    <span>{entry.resource}</span>
                    <span>{entry.size.split(' (')[0]}</span>
                    <span>{entry.amount}</span>
                  </div>
                  <p className="caderno-entry-group">{entry.group}</p>
                  {entry.notes && <p className="caderno-entry-notes">“{entry.notes}”</p>}
                </li>
              ))}
            </ul>
          )}

          <div className="catalog-disclaimer diary-disclaimer">
            <Info size={20} aria-hidden="true" />
            <p>
              <strong>Privacidade do seu caderno:</strong> usamos o armazenamento local do seu próprio navegador (localStorage).
              Se apagar os dados do site nas configurações do navegador, as notas são apagadas junto — por isso facilitamos o download em .txt.
            </p>
          </div>
        </section>
      </section>
    </>
  )
}

// ============================================================================
// Nosso Projeto — método, independência, entregas atuais e bibliografia completa
// ============================================================================

const projectValues = [
  {
    icon: BookOpen,
    title: 'Conhecimento',
    text: 'Informações com fontes acessíveis, autoria indicada e limites claros de cada dado.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsabilidade',
    text: 'Respeito às regras ambientais do Espírito Santo e à ocorrência natural das espécies.',
  },
  {
    icon: MapPin,
    title: 'Território',
    text: 'Começamos pelo Espírito Santo, sem transformar um registro local em regra para todo o país.',
  },
  {
    icon: Users,
    title: 'Comunidade',
    text: 'Educação, observação e ferramentas práticas para ampliar o cuidado com as nativas.',
  },
]

const projectDeliveries = [
  {
    number: '01',
    title: 'Catálogo científico do ES',
    detail:
      '40 espécies em 18 gêneros citadas na revisão do Incaper: 12 fichas completas das mais conhecidas, 28 resumos breves, 10 fotos com licença livre e a explicação de por que a Lei lista 39.',
    path: '/conheca-as-abelhas',
    action: 'Abrir o catálogo',
  },
  {
    number: '02',
    title: 'Flores, néctar, pólen e óleo floral',
    detail:
      '15 fichas curadas de plantas com recursos florais pesquisados, diferenciação clara da acerola (pouco néctar!) e os 47 registros de visitas da jataí em Santa Maria de Jetibá.',
    path: '/plantas-para-abelhas',
    action: 'Ver Plantas para abelhas',
  },
  {
    number: '03',
    title: 'Meliponicultura sem atalhos ilegais',
    detail:
      'Cinco guias completos com legislação capixaba atualizada, orientações para iscas (incluindo o alinhamento com o Iema), local, alimentação e manejo, além de vídeos oficiais de canais institucionais.',
    path: '/meliponicultura',
    action: 'Estudar os 5 guias',
  },
  {
    number: '04',
    title: 'Observação real no quintal',
    detail:
      'Um Caderno de observação funcional que guarda suas notas no próprio navegador (com exportação em .txt) e uma placa imprimível com Código QR para orientar quem encontra uma isca.',
    path: '/diario',
    action: 'Usar o Caderno',
  },
]

export function ProjectPage() {
  return (
    <>
      <Seo
        title="Nosso Projeto"
        description="Conheça o método editorial, as fontes, os limites transparentes e o propósito independente do portal Voo de Mel."
      />
      <PageIntro
        eyebrow="O projeto e o método"
        title={
          <>
            Conhecer
            <br />
            <em>para preservar.</em>
          </>
        }
        lead="O Voo de Mel é um portal educativo independente de divulgação científica sobre abelhas nativas sem ferrão e biodiversidade, começando pelo território do Espírito Santo."
      />
      <section className="content-wrap project-content">
        <div className="project-statement">
          <span className="statement-mark" aria-hidden="true">
            <BeeMark />
          </span>
          <h2>Pequenas em tamanho. Parte de um mundo imenso.</h2>
          <p>
            Nascemos para tornar claro o que a ciência sabe sobre as abelhas nativas sem ferrão capixabas — e para ensinar a conviver,
            observar e cuidar dessas espécies sem caçar ninhos na mata, sem trazer espécies para fora de sua ocorrência natural e sem
            acreditar em promessas de riqueza fácil com mel.
          </p>
          <p className="project-independence-note">
            <strong>Independência institucional:</strong> o Voo de Mel não é página oficial do Incaper, do Iema, do ICMBio, da Embrapa,
            do Senar ou da A.B.E.L.H.A. Todas essas instituições aparecem aqui como <strong>fontes bibliográficas e canais públicos oficiais de orientação</strong>.
          </p>
        </div>

        <div className="project-values">
          {projectValues.map(value => {
            const Icon = value.icon
            return (
              <article key={value.title}>
                <span className="project-value-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            )
          })}
        </div>

        <div className="project-method-box">
          <SectionHeading
            eyebrow="Nosso método editorial"
            title="Como tomamos decisões sobre o que publicar."
            text="Quatro escolhas que mantêm o portal honesto e útil para o público leigo."
          />
          <div className="method-cards-grid">
            <article>
              <h3>Foto só quando é a espécie certa</h3>
              <p>
                Não publicamos fotos “parecidas” para preencher espaço. Usamos 10 fotografias com espécie e licença livre conferidas
                (9 entre as 12 fichas completas e 1 entre os 28 resumos), sempre com autoria e licença à vista. Nas demais fichas sem foto livre
                identificada, usamos cartão ilustrado em padrão de favos — e explicamos o porquê.
              </p>
            </article>
            <article>
              <h3>Diferença entre estudo, lei e opinião</h3>
              <p>
                Visitas da jataí a 47 plantas foram registradas numa única propriedade de Santa Maria de Jetibá: por isso as chamamos de{' '}
                <b>estudo local de visitação</b>, nunca “plano universal de plantio”. Para recomendações de cultivo, mantemos separadas as 15 fichas curadas de plantas.
              </p>
            </article>
            <article>
              <h3>Legislação checada nas fontes oficiais</h3>
              <p>
                Seguimos a Lei 11.077/2019, a Resolução CONAMA 496/2020 e a página vigente do Iema. Onde a redação estadual e federal
                exige interpretação — como iscas de até 49 colônias — explicamos a tensão abertamente e indicamos consultar o órgão antes de agir.
              </p>
            </article>
            <article>
              <h3>Vídeos de canal oficial e com privacidade</h3>
              <p>
                Todo vídeo indicado aqui pertence aos canais oficiais da A.B.E.L.H.A. ou da Embrapa Meio Ambiente e teve identificação conferida.
                Em repouso vemos nossa própria ilustração: o player do YouTube só é conectado quando você clica para assistir.
              </p>
            </article>
          </div>
          <div className="method-law-link-row">
            <a className="inline-text-link" href={routeHref('/conheca-as-abelhas#lei-vs-revisao')}>
              Entender de uma vez a diferença entre 39 (Lei) e 40 (ciência) no ES →
            </a>
          </div>
        </div>

        <section className="reference-panel project-reference-panel" id="fontes">
          <SectionHeading
            eyebrow="Compromisso com as fontes"
            title="Credibilidade, à vista."
            text="Fichas, guias e artigos distinguem registro científico, regra legal e observação localizada. Abaixo está a bibliografia reunida em todo o portal."
          />
          <SourceList items={sources} />
          <p className="reference-disclaimer">
            Consulte sempre a versão vigente das normas e orientações administrativas antes de qualquer atividade com fauna.
          </p>
        </section>

        <div className="project-steps">
          <SectionHeading
            eyebrow="Entregas do portal"
            title="O que já está publicado aqui."
            text="Não trabalhamos com vitrine de projetos futuros: estas são as partes do site prontas para você usar e compartilhar hoje."
          />
          <div className="project-steps-grid project-deliveries-grid">
            {projectDeliveries.map(item => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <a className="text-link" href={routeHref(item.path)}>
                  {item.action} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="project-bottom-note">
          <ExternalLink size={20} aria-hidden="true" />
          <p>
            Quer entender como cuidamos de dados do Caderno, cookies, QR Code e vídeos do YouTube?{' '}
            <a href={routeHref('/privacidade')}>Leia a política de privacidade.</a>
          </p>
        </div>
      </section>
    </>
  )
}
