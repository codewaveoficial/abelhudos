import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  ExternalLink,
  Info,
  MapPin,
  Mountain,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { contentService } from '../services/contentService'
import { beePath, otherBees, popularBees, isPopularBee, sources } from '../data/content'
import {
  absentGeneraEs,
  beeBriefBySlug,
  esGeneraRichness,
  iemaPageSource,
  incaperPortalSource,
  incaperReviewReference,
  law2019Source,
  lawNameChanges,
  lawOnlySpeciesInfo,
  nestingGroupLabels,
  panInsectosSource,
} from '../data/beeSpeciesData'
import { richInline } from '../components/RichText'
import type { Species } from '../types'
import { ArticleCard, SpeciesCard } from '../components/cards'
import { RecommendedPlantCard } from '../components/plants'
import { recommendedPlants } from '../data/plantGuides'
import {
  BeeMark,
  Eyebrow,
  PageIntro,
  SectionHeading,
  Seo,
  SourceList,
  routeHref,
} from '../components/site'
import { VideoCard } from '../components/VideoCard'
import { videosByIds } from '../data/portalVideos'
import { NotFoundPage } from './system'

const homeCuriosities = contentService.listArticles().filter(item => item.category !== 'Plantas para abelhas' && item.status === 'publicado').slice(0, 3)
const homeVideoCards = videosByIds(['aXIgJKJ0fWY', '44PHu98ip_8', 'Umb66K4E9vE'])
const guides = contentService.listGuides()
const species = contentService.listSpecies()
const catalogSpecies = species
const withPhotoCount = species.filter(item => Boolean(item.image)).length
const withLocalityCount = species.filter(item => (item.municipalities?.length ?? 0) > 0).length
const maxGeneraCount = Math.max(...esGeneraRichness.map(item => item.esCount))
const homeFeaturedBeeSlugs = ['tetragonisca-angustula', 'trigona-spinipes', 'schwarziana-quadripunctata', 'melipona-quadrifasciata']
const plants = contentService.listPlants()
const recommendedPlantSlugs = new Set(recommendedPlants.map(item => item.slug))
const homeOverlapCount = plants.filter(item => recommendedPlantSlugs.has(item.slug)).length
const homeFeaturedPlants = ['pitanga', 'acerola', 'coentro', 'salsa', 'manjericao', 'jabuticaba']
  .map(slug => recommendedPlants.find(item => item.slug === slug))
  .filter((item): item is (typeof recommendedPlants)[number] => Boolean(item))
const jataiSpecies = species.find(item => item.scientificName === 'Tetragonisca angustula') ?? species[0]
const capixabaSpecies = species.find(item => item.scientificName === 'Melipona capixaba')
const heroImage = jataiSpecies.image
const heroSwitchSpecies = catalogSpecies.slice(0, 4)
const referenceHighlights = Array.from(new Map(sources.map(source => [source.organization, source])).values()).slice(0, 4)

const shortSpeciesLabels: Record<string, string> = {
  'tetragonisca-angustula': 'Jataí',
  'melipona-capixaba': 'Uruçu-capixaba',
  'plebeia-droryana': 'Mosquitinho',
  'cephalotrigona-capitata': 'Mombucão',
}

const heroImagePositions: Record<string, string> = {
  'tetragonisca-angustula': '52% 56%',
  'melipona-capixaba': '50% 52%',
  'plebeia-droryana': '50% 34%',
  'cephalotrigona-capitata': '50% 52%',
}

const normalizeSearch = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')


export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(heroSwitchSpecies[0]?.slug ?? '')
  const activeSpecies = heroSwitchSpecies.find(item => item.slug === selectedSlug) ?? heroSwitchSpecies[0]
  const activePosition = heroSwitchSpecies.findIndex(item => item.slug === activeSpecies?.slug)

  return (
    <>
      <Seo
        title="Um mundo de abelhas nativas"
        description="Conheça as abelhas nativas sem ferrão do Espírito Santo, a meliponicultura responsável e a biodiversidade com contexto e fontes confiáveis."
        image={heroImage}
      />

      <section className="home-hero">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="content-wrap home-hero-grid">
          <div className="home-hero-copy">
            <div className="hero-status-pill">
              <span aria-hidden="true" /> Um mundo de abelhas nativas
            </div>
            <h1>
              Pequenas abelhas.
              <br />
              <em>Um mundo inteiro</em>
              <br />a preservar.
            </h1>
            <p className="hero-lead">
              Descubra as abelhas nativas sem ferrão do Espírito Santo, aprenda sobre meliponicultura responsável e
              entenda por que a biodiversidade local importa — com clareza e fontes confiáveis.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href={routeHref('/conheca-as-abelhas')}>
                Explorar o catálogo
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="button button-outline button-outline-light" href={routeHref('/abelhas-sem-ferrao')}>
                <Clock3 size={17} aria-hidden="true" />
                Entenda em 1 minuto
              </a>
            </div>
            <a className="hero-project-link" href={routeHref('/nosso-projeto')}>
              Conheça o propósito do Voo de Mel
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {activeSpecies && (
            <div className="hero-specimen-wrap">
              <div className="hero-specimen">
                <div className="specimen-topbar">
                  <span className="specimen-label">
                    <i aria-hidden="true" /> Espécie em foco
                  </span>
                  <span className="specimen-counter">
                    {String(activePosition + 1).padStart(2, '0')} / {String(heroSwitchSpecies.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="specimen-image-frame">
                  <img
                    key={activeSpecies.slug}
                    className={activeSpecies.slug === 'tetragonisca-angustula' ? 'specimen-contain' : undefined}
                    src={activeSpecies.image}
                    alt={activeSpecies.imageAlt || `${activeSpecies.commonName} — fotografia identificada`}
                    style={{ objectPosition: heroImagePositions[activeSpecies.slug] || '50% 50%' }}
                    fetchPriority={activePosition === 0 ? 'high' : 'auto'}
                  />
                  <span className="specimen-place-badge">
                    <MapPin size={13} aria-hidden="true" /> Registro no Espírito Santo
                  </span>
                </div>
                <div className="specimen-body">
                  <div className="specimen-title-row">
                    <div>
                      <h2>{activeSpecies.commonName}</h2>
                      <p className="latin">{activeSpecies.scientificName}</p>
                    </div>
                    <a
                      className="icon-link"
                      href={routeHref(`/abelhas/${activeSpecies.slug}`)}
                      aria-label={`Abrir ficha de ${activeSpecies.commonName}`}
                    >
                      <ArrowUpRight size={21} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="specimen-meta">
                    <span>Gênero {activeSpecies.genus}</span>
                    <span aria-hidden="true">•</span>
                    <span>Registro bibliográfico</span>
                  </div>
                  <div className="specimen-bottom">
                    <span className="specimen-credit">
                      {activeSpecies.imageSourceUrl ? (
                        <a href={activeSpecies.imageSourceUrl} target="_blank" rel="noreferrer">
                          Foto: {activeSpecies.imageCredit}
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      ) : (
                        'Fotografia identificada'
                      )}
                    </span>
                    <a className="specimen-link" href={routeHref(`/abelhas/${activeSpecies.slug}`)}>
                      Ver ficha
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="species-switcher" role="group" aria-label="Escolher espécie em destaque">
                {heroSwitchSpecies.map(item => (
                  <button
                    key={item.slug}
                    type="button"
                    className={`species-switch${activeSpecies.slug === item.slug ? ' is-active' : ''}`}
                    aria-pressed={activeSpecies.slug === item.slug}
                    onClick={() => setSelectedSlug(item.slug)}
                  >
                    <img src={item.image} alt="" loading="eager" />
                    <span>{shortSpeciesLabels[item.slug] || item.commonName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="home-proof-wrap content-wrap" aria-label="Dados do portal">
        <div className="home-proof-bar">
          <a className="proof-item proof-link" href={routeHref('/conheca-as-abelhas')}>
            <strong>{species.length}</strong>
            <div>
              <b>Espécies sem ferrão na revisão</b>
              <span>18 gêneros · revisão científica do Incaper <ArrowUpRight size={12} aria-hidden="true" /></span>
            </div>
          </a>
          <a className="proof-item proof-link" href={routeHref('/conheca-as-abelhas')}>
            <strong>{withPhotoCount}</strong>
            <div>
              <b>Com foto identificada no portal</b>
              <span>Licença livre · autoria e fonte visíveis <ArrowUpRight size={12} aria-hidden="true" /></span>
            </div>
          </a>
          <a className="proof-item proof-link" href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}>
            <strong>{plants.length}</strong>
            <div>
              <b>Plantas observadas com a Jataí</b>
              <span>Estudo local · explorar registros <ArrowUpRight size={12} aria-hidden="true" /></span>
            </div>
          </a>
        </div>
      </div>

      <section className="home-species section-surface" aria-labelledby="especies-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="especies-home-titulo"
              eyebrow="Meliponini do Espírito Santo · catálogo atualizado"
              title={
                <>
                  Conheça as
                  <br />
                  <em>do Espírito Santo.</em>
                </>
              }
              text={`A ciência registra ${species.length} espécies em 18 gêneros para o Espírito Santo (cerca de 15% das citadas no Brasil). Aqui no Voo de Mel, damos ficha completa às ${popularBees.length} mais conhecidas e tradicionais — e apresentamos as outras ${otherBees.length} em descrições breves.`}
            />
            <a className="button button-green" href={routeHref('/conheca-as-abelhas')}>
              Conhecer as abelhas do ES
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="species-grid home-species-grid">
            {homeFeaturedBeeSlugs.map(slug => {
              const item = species.find(current => current.slug === slug)
              return item ? <SpeciesCard key={item.slug} item={item} /> : null
            })}
          </div>

          <div className="home-genus-shortcuts" aria-label="Atalhos para gêneros com mais espécies no Espírito Santo">
            <span>Gêneros mais ricos no ES:</span>
            {[
              ['Melipona', 7],
              ['Plebeia', 6],
              ['Trigona', 5],
              ['Partamona', 4],
            ].map(([genusName, count]) => (
              <a key={String(genusName)} className="home-genus-chip" href={routeHref(`/conheca-as-abelhas?genus=${genusName}`)}>
                <i>{genusName}</i> ({count})
              </a>
            ))}
            <a className="home-genus-chip home-genus-chip-all" href={routeHref('/conheca-as-abelhas')}>
              Ver os 18 gêneros →
            </a>
          </div>

          <div className="scope-note">
            <Info size={20} aria-hidden="true" />
            <p>
              <strong>Foco nas que você mais encontra e ouve falar.</strong> O catálogo destaca {popularBees.length} abelhas mais conhecidas com ficha
              completa e reúne as outras {otherBees.length} da revisão num quadro só com descrições breves. Quando não há foto local verificada,
              usamos um cartão gráfico em padrão de favos — nunca foto de espécie parecida. Registro na literatura não significa presença em
              todos os municípios nem comprovação de presença atual.
            </p>
          </div>
        </div>
      </section>

      <section className="plants-section plants-section-soft home-plants-section" aria-labelledby="plantas-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="plantas-home-titulo"
              eyebrow="Plantas para abelhas · recursos florais"
              title={
                <>
                  Da horta ao quintal,
                  <br />
                  <em>flores que alimentam.</em>
                </>
              }
              text="Acerola, pitanga, salsa, coentro e outras plantas pesquisadas para fornecer néctar, pólen ou óleo floral — com fichas que mostram o que cada flor oferece de verdade, quem visita e suas fontes."
            />
            <a className="button button-green" href={routeHref('/plantas-para-abelhas')}>
              Abrir guia completo
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="plants-cards-grid">
            {homeFeaturedPlants.map(item => (
              <RecommendedPlantCard key={item.slug} plant={item} />
            ))}
          </div>

          <div className="scope-note">
            <Info size={20} aria-hidden="true" />
            <p>
              <strong>Curiosidade importante sobre a acerola:</strong> ela oferece sobretudo <strong>óleo floral e pólen</strong>,
              com néctar muito escasso — não é planta de mel! Pitanga, goiaba e jabuticaba são ricas sobretudo em pólen. E nosso
              guia separa essas {recommendedPlants.length} recomendações com fontes próprias das {plants.length} plantas apenas
              observadas com a jataí em Santa Maria de Jetibá — mas {homeOverlapCount} dessas recomendações também constam naquela lista local.
            </p>
          </div>
        </div>
      </section>

      <section className="learning-bento-section" aria-labelledby="aprender-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="aprender-home-titulo"
              eyebrow="Aprender e praticar o cuidado"
              title={
                <>
                  Do primeiro passo
                  <br />
                  <em>ao manejo responsável.</em>
                </>
              }
              text="Cinco guias completos para diferentes momentos: quem quer começar com segurança, quem instala iscas, quem escolhe o local do meliponário e quem já cuida de colônias."
            />
          </div>

          <div className="learning-bento">
            <div className="bento-guides">
              <div className="bento-guides-head">
                <div>
                  <span className="bento-icon" aria-hidden="true">
                    <BookOpen size={21} />
                  </span>
                  <Eyebrow>Meliponicultura responsável</Eyebrow>
                  <h3>Aprender antes de manejar.</h3>
                </div>
                <p>
                  Cinco leituras completas — com etapas práticas, checklist para marcar, perguntas frequentes, vídeos oficiais e
                  legislação do Espírito Santo explicada em linguagem direta.
                </p>
              </div>

              <div className="home-guide-list">
                {guides.map((guide, index) => (
                  <a className="home-guide-row" href={routeHref(`/meliponicultura/${guide.slug}`)} key={guide.slug}>
                    <span className="home-guide-order" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className="home-guide-copy">
                      <small>{guide.category}</small>
                      <strong>{guide.title}</strong>
                    </span>
                    <span className="home-guide-minutes">
                      <Clock3 size={13} aria-hidden="true" /> {guide.readTime ?? '5 min'}
                    </span>
                    <ArrowUpRight className="row-arrow" size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="bento-guides-footer">
                <a className="text-link" href={routeHref('/meliponicultura')}>
                  Ver todos os {guides.length} guias <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="official-source-link"
                  href="https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura"
                  target="_blank"
                  rel="noreferrer"
                >
                  Regras de manejo no IEMA <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bento-side-stack">
              <div className="bento-primer">
                <div className="bento-card-mark" aria-hidden="true">
                  <BeeMark />
                </div>
                <span className="bento-kicker">Introdução essencial · 1 minuto</span>
                <h3>Sem ferrão,<br />cheias de surpresas.</h3>
                <p>
                  Entenda o que torna essas abelhas diferentes, como se defendem e por que não se deve mexer em uma isca.
                </p>
                <a className="text-link text-link-light" href={routeHref('/abelhas-sem-ferrao')}>
                  Ler a introdução <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="bento-qr">
                <span className="bento-icon bento-icon-gold" aria-hidden="true">
                  <QrCode size={22} />
                </span>
                <div>
                  <span className="bento-kicker">Material para impressão</span>
                  <h3>Um aviso de cuidado para cada isca.</h3>
                  <p>
                    Gere uma placa com Código QR que leva direto ao resumo educativo sobre abelhas nativas sem ferrão.
                  </p>
                  <a className="text-link" href={routeHref('/aviso-iscas')}>
                    Gerar aviso com Código QR <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-video-section" aria-labelledby="video-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="video-home-titulo"
              eyebrow="Aprenda em vídeo com Embrapa e A.B.E.L.H.A."
              title={
                <>
                  Veja na prática com quem <em>pesquisa.</em>
                </>
              }
              text="Três vídeos práticos do canal oficial da A.B.E.L.H.A. (Associação Brasileira de Estudos das Abelhas), selecionados para acompanhar os primeiros passos na isca, no lugar de instalação e na alimentação."
            />
            <a className="button button-outline" href={routeHref('/meliponicultura')}>
              Ver guias com vídeos
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="home-video-grid">
            {homeVideoCards.map(video => (
              <VideoCard key={video.id} video={video} compact />
            ))}
          </div>

          <p className="video-section-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              Nosso player respeita sua navegação: enquanto você não clicar em <b>Assistir ao vídeo</b>, nenhum conteúdo é carregado do YouTube.
              Atenção: as técnicas mostradas em vídeos gravados em outras regiões precisam ser adaptadas às espécies que ocorrem naturalmente no Espírito Santo — leia sempre a nota de contexto de cada vídeo e o nosso guia.
            </span>
          </p>
        </div>
      </section>

      {capixabaSpecies && (
        <section className="species-spotlight" aria-labelledby="urucu-destaque-titulo">
          <div className="spotlight-pattern" aria-hidden="true" />
          <div className="content-wrap spotlight-grid">
            <figure className="spotlight-media">
              <div className="spotlight-photo-mat">
                <img
                  src={capixabaSpecies.image}
                  alt={capixabaSpecies.imageAlt || 'Uruçu-capixaba — fotografia identificada'}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <span>Espécime de coleção · foto identificada</span>
                {capixabaSpecies.imageSourceUrl && (
                  <a href={capixabaSpecies.imageSourceUrl} target="_blank" rel="noreferrer">
                    Foto: {capixabaSpecies.imageCredit} <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>

            <div className="spotlight-copy">
              <Eyebrow>Das montanhas do Espírito Santo</Eyebrow>
              <h2 id="urucu-destaque-titulo">
                Uma abelha endêmica <em>das montanhas capixabas.</em>
              </h2>
              <p className="spotlight-lead">
                Descoberta para a ciência nas montanhas de Domingos Martins, a uruçu-capixaba (<em>Melipona capixaba</em>) só existe
                naturalmente no Espírito Santo. Vive entre 800 m e 1.200 m de altitude em florestas montanas, nidificando em ocos de árvores,
                e está classificada como <strong>Em perigo (EN)</strong> na Lista Nacional de Fauna Ameaçada.
              </p>
              <div className="spotlight-facts">
                <div>
                  <Mountain size={20} aria-hidden="true" />
                  <span>
                    <b>Habitat citado</b>Montana (800–1.200 m)
                  </span>
                </div>
                <div>
                  <MapPin size={20} aria-hidden="true" />
                  <span>
                    <b>Território</b>Só no Espírito Santo
                  </span>
                </div>
              </div>
              <div className="spotlight-actions">
                <a className="button button-gold" href={routeHref(`/abelhas/${capixabaSpecies.slug}`)}>
                  Conhecer a uruçu-capixaba
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                {capixabaSpecies.sources[0] && (
                  <a className="spotlight-source" href={capixabaSpecies.sources[0].url} target="_blank" rel="noreferrer">
                    Fonte: {capixabaSpecies.sources[0].organization} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="editorial-home section-surface" aria-labelledby="leituras-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="leituras-home-titulo"
              eyebrow="Curiosidades referenciadas"
              title={
                <>
                  Boas perguntas abrem
                  <br />
                  <em>caminhos.</em>
                </>
              }
              text="Três leituras completas que respondem às perguntas mais frequentes sobre polinização, produção de mel e arquitetura dos ninhos — com fontes científicas e vídeos oficiais."
            />
            <a className="text-link" href={routeHref('/curiosidades')}>
              Ver curiosidades <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="home-editorial-grid">
            {homeCuriosities.map(item => (
              <ArticleCard key={item.slug} item={item} path="/curiosidades" />
            ))}
          </div>

          <div className="home-caderno-banner" role="complementary" aria-labelledby="home-caderno-titulo">
            <span className="caderno-banner-icon" aria-hidden="true">
              <BookOpen size={32} strokeWidth={1.5} />
            </span>
            <div className="caderno-banner-copy">
              <span className="card-kicker">Ferramenta gratuita · sem cadastro</span>
              <h3 id="home-caderno-titulo">Caderno de observação: as flores do seu quintal contam uma história.</h3>
              <p>
                Anote quais plantas recebem visitas de abelhas, o que estão coletando (pólen, néctar, resina ou água) e quando. As notas ficam salvas só no seu navegador — você pode copiar ou baixar tudo num arquivo de texto.
              </p>
            </div>
            <a className="button button-green" href={routeHref('/diario')}>
              Abrir o Caderno <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="trust-section" aria-labelledby="confianca-home-titulo">
        <div className="content-wrap">
          <div className="section-head-row trust-heading-row">
            <SectionHeading
              id="confianca-home-titulo"
              eyebrow="Por que confiar no que você lê aqui"
              title={
                <>
                  Credibilidade com método,
                  <br />
                  <em>não com promessas.</em>
                </>
              }
              text="O portal separa o que vem da ciência publicada, o que é exigência da lei e o que é observação localizada — sempre com referência indicada para você conferir."
            />
            <a className="text-link" href={routeHref('/nosso-projeto')}>
              Conhecer o projeto <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="trust-pillars">
            <article className="trust-pillar">
              <span className="trust-icon" aria-hidden="true">
                <BookOpen size={22} />
              </span>
              <h3>Conhecimento com fontes</h3>
              <p>Fichas, guias e artigos apontam a bibliografia e os órgãos públicos consultados para sustentar o conteúdo.</p>
            </article>
            <article className="trust-pillar">
              <span className="trust-icon" aria-hidden="true">
                <MapPin size={22} />
              </span>
              <h3>Atenção ao território</h3>
              <p>Começamos pelo Espírito Santo sem transformar observações de uma cidade ou propriedade em regra universal.</p>
            </article>
            <article className="trust-pillar">
              <span className="trust-icon" aria-hidden="true">
                <ShieldCheck size={22} />
              </span>
              <h3>Limites bem sinalizados</h3>
              <p>Estudo de Jetibá não é apresentado como calendário nacional, entrada de ninho não é prova de espécie e regras legais citam sempre o texto oficial.</p>
            </article>
          </div>

          <div className="reference-showcase">
            <div className="reference-showcase-head">
              <div>
                <strong>Referências que sustentam as fichas e os guias</strong>
                <span>Consulte diretamente as publicações e orientações oficiais citadas no portal.</span>
              </div>
              <a href={routeHref('/nosso-projeto#fontes')} className="text-link">
                Ver lista completa <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="reference-cards">
              {referenceHighlights.map((source, index) => (
                <a className="reference-card" href={source.url} target="_blank" rel="noreferrer" key={source.organization}>
                  <span className="reference-index">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{source.organization}</strong>
                  <p>{source.name}</p>
                  <span className="reference-open">
                    Consultar fonte <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
            <p className="reference-disclaimer">
              Órgãos e publicações citados como referência bibliográfica; suas menções não representam parceria ou endosso institucional.
            </p>
          </div>
        </div>
      </section>

      <section className="home-final-cta content-wrap" aria-labelledby="cta-final-titulo">
        <div className="cta-panel">
          <div className="cta-panel-art" aria-hidden="true">
            <BeeMark />
          </div>
          <div className="cta-panel-copy">
            <Eyebrow>Conhecer para preservar</Eyebrow>
            <h2 id="cta-final-titulo">Uma pequena descoberta muda o jeito de olhar.</h2>
            <p>
              Explore o catálogo de espécies com registros no Espírito Santo ou envie a introdução rápida para quem quer
              conhecer melhor as abelhas nativas sem ferrão.
            </p>
          </div>
          <div className="cta-panel-actions">
            <a className="button button-gold" href={routeHref('/conheca-as-abelhas')}>
              Explorar as abelhas <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="text-link text-link-light" href={routeHref('/abelhas-sem-ferrao')}>
              Ler resumo de 1 minuto <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

type ScopeFilter = 'all' | 'fichas' | 'photo' | 'localities' | 'not-in-law'

const scopeOptions: Array<{ value: ScopeFilter; label: string }> = [
  { value: 'all', label: 'Todas (12 em destaque + 28 resumos)' },
  { value: 'fichas', label: 'Só as mais conhecidas (12 fichas completas)' },
  { value: 'photo', label: 'Com fotografia identificada' },
  { value: 'localities', label: 'Com municípios/localidades citados no ES' },
  { value: 'not-in-law', label: 'Acrescentadas em relação à Lei de 2019' },
]

const nestingOptions: Array<[keyof typeof nestingGroupLabels, string]> = [
  ['arvores', 'Ocos de árvores e madeira'],
  ['terra', 'No solo e barrancos (subterrâneos)'],
  ['termiteiros', 'Em cupinzeiros (termiteiros)'],
  ['urbanas-cavidades', 'Cavidades variadas, paredes e construções'],
  ['aereos-ramos', 'Ninhos aéreos presos a ramos'],
  ['nao-detalhado', 'Substrato do ninho não detalhado'],
]

function BeeBriefItem({ item, highlighted }: { item: Species; highlighted?: boolean }) {
  const hasCommonName = !item.commonName.startsWith('Nome popular')
  return (
    <article
      id={item.slug}
      className={`bee-brief-item${item.image ? ' has-brief-photo' : ''}${highlighted ? ' is-highlighted' : ''}`}
    >
      {item.image && (
        <figure className="bee-brief-photo">
          <img src={item.image} alt={item.imageAlt || `${item.scientificName} — fotografia identificada`} loading="lazy" />
          {item.imageSourceUrl ? (
            <a className="bee-brief-photo-credit" href={item.imageSourceUrl} target="_blank" rel="noreferrer">
              Foto: {item.imageCredit} ↗
            </a>
          ) : (
            <span className="bee-brief-photo-credit">Foto: {item.imageCredit}</span>
          )}
        </figure>
      )}
      <div className="bee-brief-body">
        <h3>{hasCommonName ? item.commonName : <i>{item.scientificName}</i>}</h3>
        <p className="bee-brief-latin">{hasCommonName ? <i>{item.scientificName}</i> : 'Nome popular não consolidado na revisão'}</p>
        <p className="bee-brief-text">{beeBriefBySlug[item.slug] ?? item.cardSummary}</p>
        <div className="bee-brief-meta">
          <span>{item.shortNesting}</span>
          {item.inLaw2019 === false && <small>Acrescentada na revisão (fora da Lei 2019)</small>}
        </div>
      </div>
    </article>
  )
}

export function SpeciesPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('busca') ?? '')
  const [genus, setGenus] = useState(() => new URLSearchParams(location.search).get('genus') ?? '')
  const [nestingFilter, setNestingFilter] = useState('')
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all')
  const skipEmptyUrlSyncRef = useRef(false)

  useEffect(() => {
    // Quando a própria limpeza local de filtros limpa a query string, já zeramos
    // os estados abaixo. Ignorar essa mudança evita apagar texto que a pessoa
    // começou a digitar logo depois de clicar em "Limpar filtros".
    if (!location.search && skipEmptyUrlSyncRef.current) {
      skipEmptyUrlSyncRef.current = false
      return
    }
    skipEmptyUrlSyncRef.current = false
    const params = new URLSearchParams(location.search)
    setQuery(params.get('busca') ?? '')
    setGenus(params.get('genus') ?? '')
  }, [location.search])

  const genusCounts = useMemo(() => {
    const counts = new Map<string, number>()
    catalogSpecies.forEach(item => counts.set(item.genus, (counts.get(item.genus) ?? 0) + 1))
    return counts
  }, [])

  const genera = useMemo(() => [...genusCounts.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR')), [genusCounts])

  const nestingCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const [key] of nestingOptions) {
      counts[key] = catalogSpecies.filter(item => item.nestingGroups?.includes(key)).length
    }
    return counts
  }, [])

  const hasFilters = Boolean(query.trim() || genus || nestingFilter || scopeFilter !== 'all')

  const results = useMemo(() => {
    const normalizedQuery = normalizeSearch(query.trim())
    return [...catalogSpecies]
      .sort((a, b) => a.scientificName.localeCompare(b.scientificName, 'pt-BR'))
      .filter(item => {
        const searchable = normalizeSearch(
          [
            item.commonName,
            item.scientificName,
            item.genus,
            ...(item.alternativeNames ?? []),
            item.popularNamesNote ?? '',
            item.taxonomicNote ?? '',
            item.law2019Note ?? '',
            ...(item.municipalities ?? []),
            item.localitiesDetail ?? '',
          ].join(' '),
        )
        const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery)
        const matchesGenus = !genus || item.genus === genus
        const matchesNesting = !nestingFilter || Boolean(item.nestingGroups?.includes(nestingFilter as keyof typeof nestingGroupLabels))
        const matchesScope =
          scopeFilter === 'all' ||
          (scopeFilter === 'fichas' && isPopularBee(item.slug)) ||
          (scopeFilter === 'photo' && Boolean(item.image)) ||
          (scopeFilter === 'localities' && (item.municipalities?.length ?? 0) > 0) ||
          (scopeFilter === 'not-in-law' && item.inLaw2019 === false)
        return matchesQuery && matchesGenus && matchesNesting && matchesScope
      })
  }, [query, genus, nestingFilter, scopeFilter])

  const lawOnlyMatches = useMemo(() => {
    const normalizedQuery = normalizeSearch(query.trim())
    if (normalizedQuery.length < 4) return []
    return lawOnlySpeciesInfo.filter(info => normalizeSearch(info.scientificName).includes(normalizedQuery))
  }, [query])

  function clearFilters() {
    setQuery('')
    setGenus('')
    setNestingFilter('')
    setScopeFilter('all')
    if (location.search) {
      skipEmptyUrlSyncRef.current = true
      navigate('/conheca-as-abelhas', { replace: true })
    }
  }

  function filterByGenus(genusName: string) {
    setGenus(genusName)
    setScopeFilter('all')
    setQuery('')
    document.getElementById('catalogo-especies')?.scrollIntoView({ block: 'start' })
  }

  const isFiltering = Boolean(query.trim() || genus || nestingFilter || scopeFilter !== 'all')
  const popularResults = results.filter(item => isPopularBee(item.slug))
  const briefResults = results.filter(item => !isPopularBee(item.slug))

  const richQuickGenera = [
    ['Melipona', genusCounts.get('Melipona') ?? 0],
    ['Plebeia', genusCounts.get('Plebeia') ?? 0],
    ['Trigona', genusCounts.get('Trigona') ?? 0],
    ['Partamona', genusCounts.get('Partamona') ?? 0],
  ]

  return (
    <>
      <Seo
        title="Catálogo de abelhas sem ferrão do Espírito Santo"
        description={`As ${popularBees.length} abelhas sem ferrão mais conhecidas e tradicionais do Espírito Santo com ficha completa e fotos verificadas, mais uma descrição breve de outras ${otherBees.length} espécies registradas pela revisão científica do Incaper.`}
      />
      <PageIntro
        eyebrow={`Fauna capixaba · ${species.length} espécies em 18 gêneros`}
        title={
          <>
            Conheça as
            <br />
            <em>abelhas.</em>
          </>
        }
        lead={`Vamos direto ao que você mais quer conhecer: as ${popularBees.length} espécies de abelha sem ferrão mais conhecidas e tradicionais do Espírito Santo, com card e ficha completos. As outras ${otherBees.length} citadas pela ciência para o estado aparecem logo abaixo, só em descrições breves.`}
        image={heroImage}
        imageAlt="Jataí (Tetragonisca angustula) visitando uma flor branca — fotografia inteira com crédito do autor"
        imageCaption="Jataí (Tetragonisca angustula) · Foto: Carlos Eduardo Joos · CC BY 2.0 (imagem preservada sem corte)"
        imageFit="contain"
      />

      <div className="bee-stats-strip content-wrap" aria-label="Números da diversidade de abelhas sem ferrão no Espírito Santo">
        <div className="bee-stat-card">
          <strong>{species.length}</strong>
          <div>
            <b>espécies na revisão do Incaper</b>
            <span>Cerca de 15% das 262 espécies válidas citadas para o Brasil</span>
          </div>
        </div>
        <div className="bee-stat-card">
          <strong>18</strong>
          <div>
            <b>gêneros presentes no ES</b>
            <span>64% dos 28 gêneros de Meliponini registrados no país</span>
          </div>
        </div>
        <div className="bee-stat-card">
          <strong>{withLocalityCount}</strong>
          <div>
            <b>com municípios/localidades citados</b>
            <span>Dados da seção “Espírito Santo” da revisão — os outros 7 são explicados nos resumos</span>
          </div>
        </div>
        <div className="bee-stat-card">
          <strong>{popularBees.length}</strong>
          <div>
            <b>mais conhecidas com ficha própria</b>
            <span>Outras {otherBees.length} espécies citadas na revisão têm descrição breve</span>
          </div>
        </div>
      </div>

      <section className="catalog content-wrap" id="catalogo-especies" aria-label="Busca e filtros das espécies registradas no Espírito Santo">
        <div className="catalog-disclaimer">
          <Info size={20} aria-hidden="true" />
          <p>
            <strong>Por que algumas fontes dizem 39 e outras 40?</strong> O Iema e a Lei Estadual nº 11.077/2019 citam 39 espécies no
            Anexo Único da lei, com nomes usados em 2019. Já a revisão científica do Incaper (v. 15, fascículo de 2024, publicado on-line em
            12/06/2025) reúne <strong>40 espécies</strong> com a taxonomia atualizada.{' '}
            <a className="inline-text-link" href={routeHref('/conheca-as-abelhas#lei-vs-revisao')}>
              Ver o quadro explicando item por item ↓
            </a>
          </p>
        </div>

        <div className="catalog-panel">
          <div className="catalog-tools bee-catalog-tools">
            <label className="search-box">
              <span className="filter-label">Buscar espécie ou localidade</span>
              <span className="search-input-wrap">
                <Search size={19} aria-hidden="true" />
                <input
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder="Nome popular, científico, município... (ex.: jataí, Serra)"
                  aria-label="Buscar espécie por nome popular, científico ou município"
                />
              </span>
            </label>
            <label className="filter-field">
              <span className="filter-label">Gênero (18 na revisão)</span>
              <select value={genus} onChange={event => setGenus(event.target.value)}>
                <option value="">Todos os 18 gêneros ({catalogSpecies.length})</option>
                {genera.map(genusName => (
                  <option key={genusName} value={genusName}>
                    {genusName} ({genusCounts.get(genusName) ?? 0})
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span className="filter-label">Onde nidifica (na fonte)</span>
              <select value={nestingFilter} onChange={event => setNestingFilter(event.target.value)}>
                <option value="">Todos os hábitos citados</option>
                {nestingOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label} ({nestingCounts[value] ?? 0})
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span className="filter-label">Mostrar</span>
              <select value={scopeFilter} onChange={event => setScopeFilter(event.target.value as ScopeFilter)}>
                {scopeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="bee-quick-genera" role="group" aria-label="Atalhos dos gêneros mais ricos no Espírito Santo">
            <span className="bee-quick-label">Atalhos:</span>
            <button
              type="button"
              className={`bee-quick-chip${genus === '' ? ' is-active' : ''}`}
              aria-pressed={genus === ''}
              onClick={() => setGenus('')}
            >
              Todos
            </button>
            {richQuickGenera.map(([genusName, count]) => (
              <button
                key={String(genusName)}
                type="button"
                className={`bee-quick-chip${genus === genusName ? ' is-active' : ''}`}
                aria-pressed={genus === genusName}
                onClick={() => setGenus(genus === genusName ? '' : String(genusName))}
              >
                <i>{genusName}</i> ({count})
              </button>
            ))}
            <button
              type="button"
              className={`bee-quick-chip bee-quick-chip-photo${scopeFilter === 'photo' ? ' is-active' : ''}`}
              aria-pressed={scopeFilter === 'photo'}
              onClick={() => setScopeFilter(scopeFilter === 'photo' ? 'all' : 'photo')}
            >
              Só com foto ({withPhotoCount})
            </button>
          </div>

          <div className="catalog-results-bar">
            <p className="result-count" aria-live="polite">
              {isFiltering ? (
                <>
                  Mostrando <strong>{results.length}</strong> de {catalogSpecies.length} espécies da revisão ({popularResults.length} com ficha completa · {briefResults.length} em descrição breve)
                </>
              ) : (
                <>
                  Visão geral: <strong>{popularBees.length}</strong> mais conhecidas com ficha completa e <strong>{otherBees.length}</strong> outras espécies da revisão em descrições breves
                </>
              )}
            </p>
            {hasFilters && (
              <button className="clear-filters" type="button" onClick={clearFilters}>
                <RotateCcw size={14} aria-hidden="true" /> Limpar filtros
              </button>
            )}
          </div>
        </div>

        {lawOnlyMatches.length > 0 && (
          <div className="catalog-disclaimer bee-law-hint" role="note">
            <BookOpen size={20} aria-hidden="true" />
            <div>
              <p>
                {lawOnlyMatches.map(info => (
                  <span key={info.scientificName}>
                    <strong><i>{info.scientificName}</i></strong> (item {info.lawItem} da Lei de 2019) não está entre as 40 da revisão
                    científica atual.{' '}
                  </span>
                ))}
                <a className="inline-text-link" href={routeHref('/conheca-as-abelhas#lei-vs-revisao')}>
                  Abrir a explicação detalhada abaixo →
                </a>
              </p>
            </div>
          </div>
        )}

        {!isFiltering && (
          <>
            <div className="bee-group-heading" id="mais-conhecidas">
              <Eyebrow>As estrelas do quintal, da serra e do meliponário</Eyebrow>
              <h2 className="bee-group-title">As {popularBees.length} mais conhecidas no Espírito Santo</h2>
              <p>
                São as abelhas que mais aparecem na conversa de meliponicultores, em hortas, quintais e trabalhos de pesquisa capixaba —
                incluindo as quatro espécies que o próprio Incaper cita como as mais criadas no estado (jataí, uruçu-amarela, mandaçaia e
                mandaguari-amarela) e nossa endêmica uruçu-capixaba. Cada uma tem ficha detalhada com descrição, nidificação, localidades e fontes.
              </p>
            </div>
            <div className="species-grid bee-catalog-grid bee-popular-grid">
              {popularBees.map(item => (
                <SpeciesCard key={item.slug} item={item} />
              ))}
            </div>

            <div className="bee-group-heading bee-others-heading" id="outras-especies">
              <Eyebrow>Outras espécies da revisão · apresentação rápida</Eyebrow>
              <h2 className="bee-group-title">As outras {otherBees.length} em descrição breve</h2>
              <p>
                Essas outras {otherBees.length} espécies também fazem parte da lista científica do Incaper para o Espírito Santo, mas são
                menos conhecidas do público: várias ainda não têm nome popular fixado, têm só poucos registros publicados por aqui ou só um
                especialista separa uma da outra. Para deixar sua leitura leve e honesta, resumimos cada uma abaixo sem criar fichas longas.
              </p>
            </div>
            <div className="bee-brief-grid">
              {otherBees.map(item => (
                <BeeBriefItem key={item.slug} item={item} highlighted={location.hash === `#${item.slug}`} />
              ))}
            </div>
          </>
        )}

        {isFiltering && results.length > 0 && (
          <>
            {popularResults.length > 0 && (
              <>
                {briefResults.length > 0 && <p className="bee-filter-group-label">Com ficha completa ({popularResults.length})</p>}
                <div className="species-grid bee-catalog-grid">
                  {popularResults.map(item => (
                    <SpeciesCard key={item.slug} item={item} />
                  ))}
                </div>
              </>
            )}
            {briefResults.length > 0 && (
              <>
                <p className="bee-filter-group-label">Menos conhecidas — descrição breve ({briefResults.length})</p>
                <div className="bee-brief-grid">
                  {briefResults.map(item => (
                    <BeeBriefItem key={item.slug} item={item} highlighted={location.hash === `#${item.slug}`} />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {isFiltering && results.length === 0 && (
          <div className="empty-state" role="status">
            <Search size={26} aria-hidden="true" />
            <div>
              <h3>Nenhuma espécie dos 40 registros da revisão corresponde a essa combinação.</h3>
              <p>
                Tente outro nome popular, nome científico ou localidade. Se você procurou por <em>Frieseomelitta varia</em>,{' '}
                <em>Oxytrigona flaveola</em> ou <em>Schwarzula timida</em>, eles constavam na lista da Lei de 2019 e estão explicados na
                seção sobre as diferenças entre 39 e 40.
              </p>
              <div className="bee-empty-actions">
                <button className="button button-green" type="button" onClick={clearFilters}>
                  Limpar filtros e voltar ao catálogo
                </button>
                <a className="text-link" href={routeHref('/conheca-as-abelhas#lei-vs-revisao')}>
                  Ir para 39 × 40 →
                </a>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="bee-genera-section section-surface" id="generos-ricos" aria-labelledby="generos-ricos-titulo">
        <div className="content-wrap">
          <div className="section-head-row">
            <SectionHeading
              id="generos-ricos-titulo"
              eyebrow="Riqueza por gênero · Figura 1 do Incaper"
              title={<>18 gêneros em terras <em>capixabas.</em></>}
              text="Clique em um gênero para filtrar acima (aparecem juntas as espécies com ficha completa e os resumos breves daquele gênero). Os números à esquerda mostram quantas espécies são citadas para o Espírito Santo; à direita, quantas são citadas para o Brasil na tabela da revisão."
            />
            <a className="text-link" href={routeHref('/conheca-as-abelhas#catalogo-especies')}>
              Voltar à grade ↑
            </a>
          </div>
          <p className="bee-section-intro">
            Os quatro gêneros que mais concentram espécies registradas no Espírito Santo são <i>Melipona</i> (7 espécies), <i>Plebeia</i> (6),{' '}
            <i>Trigona</i> (5) e <i>Partamona</i> (4) — juntos, 22 das 40 espécies (55%). Ao mesmo tempo, oito gêneros têm só 1 representante
            citado no estado na revisão.
          </p>
          <div className="genus-bars" role="list">
            {esGeneraRichness.map(entry => {
              const barWidth = Math.max(10, Math.round((entry.esCount / maxGeneraCount) * 100))
              return (
                <button
                  key={entry.genus}
                  type="button"
                  className="genus-bar-row"
                  role="listitem"
                  onClick={() => filterByGenus(entry.genus)}
                  aria-label={`Filtrar catálogo pelo gênero ${entry.genus}, com ${entry.esCount} espécies no Espírito Santo`}
                >
                  <span className="genus-bar-name"><i>{entry.genus}</i></span>
                  <span className="genus-bar-track" aria-hidden="true">
                    <span className="genus-bar-fill" style={{ width: `${barWidth}%` }} />
                  </span>
                  <span className="genus-bar-numbers">
                    <strong>{entry.esCount}</strong> no ES <small>· {entry.brazilCount} citadas no Brasil</small>
                  </span>
                </button>
              )
            })}
          </div>
          <p className="bee-small-note">
            Fonte: Figura 1 e tabela da revisão do Incaper (para o número de espécies de cada gênero no Brasil, base citada em Nogueira, 2023).
            O total geral de 262 espécies válidas no Brasil mencionado pelos autores do Incaper soma o levantamento de Nogueira (2023) — que listava
            28 gêneros e 259 espécies válidas — a espécies descritas posteriormente, como explica o próprio texto de revisão. Clique em qualquer barra
            acima para abrir a lista filtrada do gênero no catálogo.
          </p>

          <div className="absent-genera-box" id="generos-nao-registrados">
            <h3>10 gêneros de abelhas sem ferrão do Brasil que a revisão ainda não lista como registrados no Espírito Santo</h3>
            <p>
              São 10 dos 28 gêneros que ocorrem no país que <strong>não aparecem registrados para o estado</strong> na revisão do Incaper.
              Entre eles estão gêneros conhecidos da Amazônia ou do cerrado, como <i>Geotrigona</i> (10 espécies citadas no Brasil) e{' '}
              <i>Dolichotrigona</i> (7 espécies), e gêneros muito pequenos com até 5 espécies no país.
            </p>
            <div className="absent-genus-chips">
              {absentGeneraEs.map(entry => (
                <span className="absent-genus-chip" key={entry.genus}>
                  <i>{entry.genus}</i> <small>({entry.brazilCount} {entry.brazilCount === 1 ? 'esp.' : 'esp.'})</small>
                </span>
              ))}
            </div>
            <p className="absent-genus-note">
              A própria revisão lembra que, devido à carência de estudos de campo e de inventários sistematizados no Espírito Santo,{' '}
              <strong>possivelmente existem espécies cuja ocorrência natural ainda não foi incorporada pela ciência</strong>. Portanto,
              “não registrado na literatura” não significa prova absoluta de que nunca poderia ser encontrado aqui — significa que a literatura
              citada não o lista para o estado. O caso de <i>Schwarzula</i> é particularmente útil para explicar por que um item da Lei de 2019
              mudou de lista, como vemos a seguir.
            </p>
          </div>
        </div>
      </section>

      <section className="law-review-section" id="lei-vs-revisao" aria-labelledby="lei-vs-revisao-titulo">
        <div className="content-wrap">
          <div className="law-review-intro">
            <div>
              <Eyebrow>Atualização científica · Fontes oficiais</Eyebrow>
              <h2 id="lei-vs-revisao-titulo">Por que a lei fala em 39 <em>e a ciência fala em 40?</em></h2>
            </div>
            <p>
              A explicação curta é que <strong>39 é o número do Anexo Único da Lei Estadual nº 11.077/2019</strong> (publicada no Diário Oficial
              em 28/11/2019), enquanto <strong>40 é o número da revisão científica publicada pelo Incaper</strong>. A página do Iema ainda cita as
              39 da lista legal (e menciona cerca de 240 espécies no Brasil, base antiga), mas a página oficial do Incaper já informa 40 espécies
              em 18 gêneros.
            </p>
          </div>

          <div className="law-math-strip" aria-label="Conta da diferença entre 39 e 40">
            <div className="law-math-number"><strong>39</strong><span>itens na Lei de 2019</span></div>
            <div className="law-math-sign" aria-hidden="true">−</div>
            <div className="law-math-number law-math-minus"><strong>3</strong><span>saíram na revisão</span></div>
            <div className="law-math-sign" aria-hidden="true">+</div>
            <div className="law-math-number law-math-plus"><strong>4</strong><span>entraram na revisão</span></div>
            <div className="law-math-sign" aria-hidden="true">=</div>
            <div className="law-math-number law-math-total"><strong>40</strong><span>na ciência hoje</span></div>
          </div>

          <p className="bee-section-intro">
            Além das contas que somam e subtraem, <strong>4 linhas trocaram de nome ou de identidade científica</strong> (continuam representadas
            nas 40, mas com nome atualizado). E as <strong>4 que entraram na revisão</strong> foram justamente as únicas espécies das 40 que a
            própria revisão avisa <strong>não constarem no Catálogo Moure</strong> como ocorrência para o Espírito Santo — todas têm coletas
            localizadas publicadas em 2015 ou 2016.
          </p>

          <div className="law-three-cols">
            <div className="law-group-card">
              <h3>3 que saíram da lista legal</h3>
              <p className="law-group-subtitle">Estavam na Lei de 2019, mas não são uma das 40 na revisão do Incaper.</p>
              <ul className="law-list-clean">
                {lawOnlySpeciesInfo.map(info => (
                  <li key={info.scientificName}>
                    <strong><i>{info.scientificName}</i></strong>
                    <span className="law-item-tag">Item {info.lawItem} da Lei · nomes na lei: {info.commonNameInLaw}</span>
                    <p>{info.reason}</p>
                    {info.relatedSlug && (
                      <a className="inline-text-link" href={routeHref(beePath(info.relatedSlug))}>
                        {isPopularBee(info.relatedSlug) ? 'Abrir ficha da espécie relacionada →' : 'Ver descrição breve da espécie relacionada →'}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="law-group-card">
              <h3>4 com nome científico atualizado</h3>
              <p className="law-group-subtitle">Mesma linha de espécie representada na lista, com identidade científica revista.</p>
              <ul className="law-list-clean">
                {lawNameChanges.map(entry => (
                  <li key={entry.currentName}>
                    <span className="law-old-name">Na Lei: <i>{entry.oldLawName}</i></span>
                    <strong className="law-new-name">Na revisão: <i>{entry.currentName}</i></strong>
                    <p>{entry.note}</p>
                    <a className="inline-text-link" href={routeHref(beePath(entry.slug))}>
                      {isPopularBee(entry.slug) ? 'Abrir ficha de' : 'Ver descrição breve de'} <i>{entry.currentName}</i> →
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="law-group-card">
              <h3>4 acrescentadas na revisão</h3>
              <p className="law-group-subtitle">Estão nas 40 do Incaper, mas não estavam no Anexo da Lei de 2019.</p>
              <ul className="law-list-clean">
                {species.filter(item => item.inLaw2019 === false).map(item => (
                  <li key={item.slug}>
                    <strong><i>{item.scientificName}</i></strong>
                    <span className="law-item-tag">
                      {item.municipalities?.length ? `${item.municipalities.join(', ')}` : 'Localidade citada na fonte'}
                      {item.localitiesDetail?.includes('Reserva Natural Vale')
                        ? ' · Reserva Natural Vale'
                        : item.localitiesDetail?.includes('Parque Estadual de Itaúnas')
                          ? ' · Parque Estadual de Itaúnas'
                          : ''}
                    </span>
                    <p>{item.cardSummary}</p>
                    <a className="inline-text-link" href={routeHref(beePath(item.slug))}>
                      Ver descrição breve de <i>{item.scientificName}</i> →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="legislation-care-box" id="legislacao-manejo">
            <div className="legislation-care-head">
              <ShieldCheck size={26} aria-hidden="true" />
              <div>
                <h3>Conhecimento biológico × regra legal para criar: atenção redobrada</h3>
                <p>
                  Este catálogo apresenta dados científicos para estudo e conservação — não é autorização nem recomendação de manejo. A Lei
                  Estadual nº 11.077/2019 continua vigente para o manejo no ES, e o seu artigo 3º determina que a criação de abelhas nativas sem
                  ferrão seja <strong>restrita à região geográfica de ocorrência natural das espécies listadas no Anexo Único da lei</strong>.
                  Ou seja: para criar em caixa e fazer manejo comercial, consulte a lista legal e as orientações vigentes do Iema — não apenas
                  esta lista científica.
                </p>
              </div>
            </div>
            <div className="legislation-facts-grid">
              <div>
                <b>Menos de 50 colônias (art. 9º)</b>
                <p>
                  Criadores com menos de 50 colônias por propriedade ficam dispensados de pedir Autorização de Uso e Manejo de Fauna (AMF) na
                  legislação estadual. Os meliponários comerciais de pequeno porte têm de 50 a 500 colônias e os de grande porte, acima de 500 —
                  comerciais exigem AMF (art. 10).
                </p>
              </div>
              <div>
                <b>Proteção dos ninhos na natureza (art. 6º)</b>
                <p>
                  A obtenção de matrizes deve vir de colocação de iscas (recipientes-isca), compra de meliponário devidamente autorizado,
                  depósito pelo órgão ambiental ou resgate. A lei <strong>veda retirar ninhos na natureza</strong> de ocos de pau, terra, muros
                  ou outras formas de nidificação, salvo resgates permitidos (como queda de árvore) ou em áreas licenciadas de supressão.
                </p>
              </div>
              <div>
                <b>Espécies ameaçadas (art. 16)</b>
                <p>
                  Para espécies em lista oficial de ameaçadas de extinção, a criação comercial depende de projeto de conservação supervisionado
                  por pesquisador, com pelo menos <strong>10% das colônias resultantes de multiplicação</strong> destinadas anualmente à
                  reintrodução na área de ocorrência natural.
                </p>
              </div>
              <div>
                <b>Regra federal e lembretes úteis</b>
                <p>
                  No nível nacional vale a <strong>Resolução CONAMA nº 496/2020</strong> (que revogou a antiga 346/2004 citada na revisão). Na
                  Estação das Abelhas em Linhares, o Incaper desenvolve ações de assistência técnica em meliponicultura e apicultura no ES.
                </p>
              </div>
            </div>
            <SourceList items={[law2019Source, iemaPageSource, incaperPortalSource, sources[3], panInsectosSource]} />
          </div>
        </div>
      </section>

      <section className="bee-photo-policy content-wrap" aria-labelledby="politica-fotos-titulo">
        <div className="bee-photo-policy-inner">
          <SectionHeading
            id="politica-fotos-titulo"
            eyebrow="Rigor visual e direitos de imagem"
            title={<>Fotos verificadas <em>e resumos na medida do conhecido.</em></>}
            text="Juntamos as fotos verificadas sobretudo nas abelhas mais conhecidas e deixamos as espécies menos difundidas em resumo escrito. E em qualquer imagem vale a mesma regra: verificamos espécie por espécie, porque buscas abertas trazem armadilhas como borboletas do gênero Plebejus nos resultados de Plebeia (nossas abelhas mirins!)."
          />
          <div className="photo-policy-columns">
            <div>
              <h3>O que exigimos para uma foto entrar</h3>
              <ul>
                <li><strong>Espécie exata identificada na fonte</strong> — nunca foto marcada apenas como o gênero (<i>Partamona sp.</i>), com afinidade aproximada (<i>Scaptotrigona aff. postica</i> — o “aff.” significa que não é identificação confirmada!) ou com nome científico antigo incerto.</li>
                <li><strong>Licença livre comprovada</strong> — somente CC BY, CC BY-SA ou domínio público. Recusamos fotos CC BY-NC (que proíbem exploração comercial) e fotos de sites comerciais sem licença clara. Aliás, uma bela foto de <i>Trigona hyalinata</i> feita em São Mateus (ES) em 2025 que vimos na base GBIF era CC BY-NC — deixamos de fora com respeito à licença do autor.</li>
                <li><strong>Cópia local em boa resolução e crédito visível</strong> — todas as fotos ficam hospedadas no próprio projeto (funcionam no GitHub Pages sem depender de servidor externo) e exibem autor e licença junto à imagem.</li>
                <li><strong>Transparência sobre o que a foto mostra</strong> — informamos quando é espécime de coleção alfinetado (como a foto da uruçu-capixaba) e quando a foto foi tirada em outro estado (São Paulo ou Paraná, nos casos indicados) como registro da mesma espécie — sem fingir que a foto veio do Espírito Santo.</li>
              </ul>
            </div>
            <div>
              <h3>Por que não pegamos “qualquer foto de caga-fogo ou tubiba”?</h3>
              <p>
                Muitas espécies com nomes famosos tiveram <strong>mudança recente de nome científico</strong>. Se pesquisarmos “Oxytrigona” no Google
                e baixarmos uma foto linda de <i>Oxytrigona tataira</i>, ela pode muito bem ser uma população que hoje pertence a outra espécie — a
                revisão avisa que a forma do Espírito Santo é <i>O. cagafogo</i>. O mesmo vale para <i>Scaptotrigona tubiba</i> (hoje discutida com
                <i> S. silviae</i> e <i>S. marialiceae</i>) e para <i>Melipona rufiventris</i> (populações da Mata Atlântica separadas por Melo em 2003 como
                <i> M. mondury</i>).
              </p>
              <p>
                Entre as 12 espécies com ficha completa, três não ganham foto local por ora: <strong>uruçu-amarela</strong> (<i>Melipona mondury</i>) e{' '}
                <strong>mandaguari-amarela</strong> (<i>S. postica</i>) aparecem com um cartão gráfico em padrão de favos, e a <strong>iraí</strong>{' '}
                (<i>Nannotrigona testaceicornis</i>) tem na ficha um link externo para uma foto identificada CC BY-SA 4.0 no Wikimedia Commons. A{' '}
                <i>Partamona helleri</i>, mais conhecida dos especialistas, aparece só no quadro de descrições breves — lá mostramos a pequena foto
                de referência que já tínhamos verificado.
              </p>
              <div className="catalog-disclaimer">
                <Info size={18} aria-hidden="true" />
                <p>
                  As fontes acadêmicas e órgãos públicos citados são <strong>referências bibliográficas consultadas</strong> — não significam
                  parceria, patrocínio nem endosso institucional ao projeto Voo de Mel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reference-panel content-wrap catalog-reference" aria-label="Referências gerais do catálogo">
        <SectionHeading
          eyebrow="Fonte principal do catálogo"
          title="Síntese baseada na revisão do Incaper — com fontes que você pode abrir."
          text="Toda informação de distribuição estadual, municípios citados, nomes populares da revisão, descrição morfológica e nidificação — tanto nas 12 fichas completas quanto nas 28 descrições breves — tem origem na revisão científica de Teixeira, Oliveira e Tosta publicada pelo Incaper. Outras fontes são incluídas apenas quando indicadas expressamente nas fichas."
        />
        <SourceList
          items={[
            incaperReviewReference,
            law2019Source,
            incaperPortalSource,
            iemaPageSource,
            sources[1],
          ]}
        />
      </section>
    </>
  )
}

export function SpeciesDetailPage({ slug }: { slug: string }) {
  const item = species.find(current => current.slug === slug)
  const [plantQuery, setPlantQuery] = useState('')
  const [plantSeason, setPlantSeason] = useState('Todas')

  if (!item) return <NotFoundPage />
  if (!isPopularBee(item.slug)) return <Navigate to={beePath(item.slug)} replace />

  const hasCommonName = !item.commonName.startsWith('Nome popular')
  const isJatai = item.scientificName === 'Tetragonisca angustula'
  const locCount = item.municipalities?.length ?? 0
  const matchingPlants = isJatai
    ? plants.filter(plant => {
        const matchesName = normalizeSearch(`${plant.commonName} ${plant.scientificName}`).includes(
          normalizeSearch(plantQuery.trim()),
        )
        return matchesName && (plantSeason === 'Todas' || plant.observedSeason === plantSeason)
      })
    : []

  const hasPlantFilters = Boolean(plantQuery || plantSeason !== 'Todas')
  const relatedInGenus = species.filter(current => current.genus === item.genus && current.slug !== item.slug)
  const containFitSlugs = [
    'tetragonisca-angustula',
    'melipona-capixaba',
    'plebeia-droryana',
    'melipona-marginata',
    'leurotrigona-muelleri',
  ]
  const useContainHero = isJatai || containFitSlugs.includes(item.slug)

  return (
    <>
      <Seo
        title={hasCommonName ? `${item.commonName} (${item.scientificName})` : item.scientificName}
        description={item.shortDescription}
        image={item.image || undefined}
      />
      <PageIntro
        eyebrow={`Meliponini · Família Apidae · Gênero ${item.genus}`}
        title={
          hasCommonName ? (
            <>
              {item.commonName}
              <br />
              <em className="latin-title">{item.scientificName}</em>
            </>
          ) : (
            <em className="latin-title bee-title-italic">{item.scientificName}</em>
          )
        }
        lead={
          hasCommonName
            ? (item.cardSummary ?? item.shortDescription)
            : `Nome popular não consolidado na revisão do Incaper. ${item.cardSummary ?? item.shortDescription}`
        }
        image={item.image || undefined}
        imageAlt={item.image ? item.imageAlt : undefined}
        imageCaption={item.image ? `${item.imageCredit}${item.scientificName === 'Melipona capixaba' ? ' · espécime de coleção' : ''}` : undefined}
        imageFit={useContainHero ? 'contain' : undefined}
      />

      <div className="content-wrap detail-layout bee-detail-layout">
        <aside className="detail-sidebar" aria-label="Resumo técnico e créditos da espécie">
          {item.threatenedEN ? (
            <span className="status-pill bee-status-danger">Ameaçada · EN (Em perigo)</span>
          ) : (
            <span className="status-pill verified">Registro bibliográfico no ES</span>
          )}
          {item.esEndemic && <span className="bee-inline-badge">Endêmica do Espírito Santo</span>}

          {!item.image && (
            <div className="bee-detail-pending-panel bee-detail-art-note">
              <div className="bee-detail-monogram bee-detail-mark-wrap" aria-hidden="true">
                <BeeMark />
              </div>
              <strong>Por que não há foto nesta ficha?</strong>
              <p>
                Só publicamos uma foto hospedada aqui quando conferimos pessoalmente que ela é desta espécie exata e tem licença livre. Enquanto isso, os dados científicos abaixo explicam tudo o que a revisão informa.
              </p>
              {item.scientificName === 'Nannotrigona testaceicornis' && (
                <p className="bee-detail-ext-photo-link">
                  <a className="inline-text-link" href="https://commons.wikimedia.org/wiki/File:Nannotrigona_testaceicornis_253281495.jpg" target="_blank" rel="noreferrer">
                    Ver foto identificada no Wikimedia Commons (link externo) ↗
                  </a>
                  {' · '}
                  <a className="inline-text-link" href="https://www.gbif.org/occurrence/4022193088" target="_blank" rel="noreferrer">
                    Registro GBIF ↗
                  </a>
                </p>
              )}
            </div>
          )}

          <dl className="species-data">
            <dt>Nome científico</dt>
            <dd><i>{item.scientificName}</i></dd>
            <dt>Classificação</dt>
            <dd>Família Apidae · Subfamília Apinae · Tribo Meliponini</dd>
            <dt>Gênero</dt>
            <dd><i>{item.genus}</i></dd>
            {item.sizeText && (
              <>
                <dt>Porte citado</dt>
                <dd>{item.sizeText}</dd>
              </>
            )}
            <dt>Hábito de ninho</dt>
            <dd>{item.shortNesting}</dd>
            <dt>Ocorrência no ES</dt>
            <dd>
              {locCount === 1
                ? `Localidade/município citado: ${item.municipalities?.[0]}`
                : locCount > 1
                  ? `${locCount} localidades/municípios citados na revisão`
                  : 'Estado citado, sem município especificado na ficha'}
            </dd>
            <dt>Na Lei de 2019 (Anexo)?</dt>
            <dd>{item.inLaw2019 ? 'Sim (direto ou sob nome antigo/equivalente)' : 'Não — acrescentada na revisão científica'}</dd>
            <dt>Fotografia</dt>
            <dd>
              {item.image && item.imageSourceUrl ? (
                <div className="bee-photo-links">
                  <a href={item.imageSourceUrl} target="_blank" rel="noreferrer">
                    Arquivo original da foto <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  {item.imageLicenseUrl && (
                    <a href={item.imageLicenseUrl} target="_blank" rel="noreferrer">
                      Licença {item.imageLicense} <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : (
                'Não publicada (não usamos fotos de outras espécies)'
              )}
            </dd>
          </dl>

          {item.image && item.imageContext && (
            <p className="bee-sidebar-photo-context">{item.imageContext}</p>
          )}
        </aside>

        <article className="prose detail-prose">
          <span className="prose-kicker">Ficha científica · revisão do Incaper e fontes citadas</span>

          <h2>Identificação e descrição</h2>
          {item.sizeText && <p className="bee-featured-size">Porte / tamanho citado: <strong>{item.sizeText}</strong></p>}
          <p>{item.description}</p>

          <h2>Ecologia, ambiente e nidificação</h2>
          <p>{item.nestingText}</p>
          {item.nestingGroups && item.nestingGroups.length > 0 && (
            <div className="bee-habit-tags" aria-label="Classificação de hábito de nidificação">
              {item.nestingGroups.map(group => (
                <span key={group}>{nestingGroupLabels[group]}</span>
              ))}
            </div>
          )}

          <h2>Onde foi registrada no Espírito Santo</h2>
          {locCount > 0 ? (
            <>
              <div className="bee-municipality-chips" aria-label="Municípios e localidades citados na fonte">
                {item.municipalities?.map(city => <span key={city}>{city}</span>)}
              </div>
              {item.localitiesDetail && <p className="bee-locality-detail">{item.localitiesDetail}</p>}
            </>
          ) : (
            item.esRegionNote && <p>{item.esRegionNote}</p>
          )}
          {item.possibleMunicipalities && item.possibleMunicipalities.length > 0 && (
            <p>
              <strong>Possível ocorrência mencionada pela revisão (ainda não confirmada na lista principal):</strong>{' '}
              {item.possibleMunicipalities.join(' e ')}.
            </p>
          )}
          <p className="bee-citation-small">
            <strong>Referências das localidades citadas pela revisão:</strong> {item.municipalitySource}.
          </p>
          <h3>Distribuição no Brasil</h3>
          <p>{item.brazilDistribution}</p>
          {item.evidenceNote && (
            <div className="catalog-disclaimer">
              <Info size={20} aria-hidden="true" />
              <p>{item.evidenceNote}</p>
            </div>
          )}

          <h3>Você sabia?</h3>
          <p className="bee-curious-box">{richInline(item.curious)}</p>

          {item.alternativeNames && item.alternativeNames.length > 0 && (
            <>
              <h3>Outros nomes populares</h3>
              <div className="bee-common-tags">
                {item.alternativeNames.map(name => (
                  <span key={name}>{name}</span>
                ))}
              </div>
            </>
          )}
          {item.popularNamesNote && <p>{item.popularNamesNote}</p>}

          {item.taxonomicNote && (
            <>
              <h3>Nota taxonômica (por que nomes antigos aparecem por aí)</h3>
              <p>{item.taxonomicNote}</p>
            </>
          )}

          {item.conservationNote && (
            <div className="bee-conservation-box">
              <ShieldCheck size={24} aria-hidden="true" />
              <div>
                <h3>Conservação</h3>
                <p>{item.conservationNote}</p>
              </div>
            </div>
          )}

          <h3>Situação na lista legal da Lei Estadual nº 11.077/2019</h3>
          <p>{item.law2019Note}</p>
          <p className="bee-small-note">
            Esta indicação de presença no Anexo da Lei serve para entender a legislação vigente sobre manejo, não como recomendação de retirada
            da natureza. Leia o{' '}
            <a href={routeHref('/conheca-as-abelhas#lei-vs-revisao')} className="inline-text-link">
              quadro completo sobre 39 × 40 e as regras de manejo
            </a>.
          </p>

          {relatedInGenus.length > 0 && (
            <div className="bee-related-box">
              <h3>Outras espécies do gênero <i>{item.genus}</i> citadas para o Espírito Santo</h3>
              <div className="bee-related-links">
                {relatedInGenus.map(rel => (
                  <a key={rel.slug} href={routeHref(beePath(rel.slug))} title={isPopularBee(rel.slug) ? 'Abrir ficha completa' : 'Ir para a descrição breve no catálogo'}>
                    <i>{rel.scientificName}</i>
                    {!rel.commonName.startsWith('Nome popular') && <small>{rel.commonName}</small>}
                  </a>
                ))}
              </div>
            </div>
          )}

          <h3>Referências</h3>
          <SourceList items={item.sources} />
          <a className="text-link" href={routeHref('/conheca-as-abelhas')}>
            ← Voltar às espécies de abelhas do Espírito Santo
          </a>
        </article>
      </div>

      {isJatai && (
        <section className="pasture-section" id="pastagem" aria-labelledby="pastagem-titulo">
          <div className="content-wrap">
            <div className="pasture-heading">
              <Eyebrow>Observação local · Santa Maria de Jetibá</Eyebrow>
              <h2 id="pastagem-titulo">
                O pasto da Jataí, <em>registrado de perto.</em>
              </h2>
              <p>
                Um estudo em uma propriedade de horticultura orgânica registrou visitas de Jataí a {plants.length} plantas
                cultivadas ao longo das estações. Explore os registros como observações daquele local e período.
              </p>
            </div>
            <div className="catalog-disclaimer">
              <Info size={20} aria-hidden="true" />
              <p>
                <strong>Visita observada não significa preferência nem recomendação de plantio.</strong> A lista não é um
                calendário universal, não confirma polinização eficiente de cada cultivo e não representa todas as plantas
                usadas pela espécie. Inclui plantas cultivadas e exóticas.
              </p>
            </div>
            <div className="pasture-tools catalog-panel">
              <div className="catalog-tools pasture-catalog-tools">
                <label className="search-box">
                  <span className="filter-label">Buscar planta</span>
                  <span className="search-input-wrap">
                    <Search size={18} aria-hidden="true" />
                    <input
                      value={plantQuery}
                      onChange={event => setPlantQuery(event.target.value)}
                      placeholder="Buscar planta por nome popular ou científico"
                      aria-label="Buscar plantas observadas"
                    />
                  </span>
                </label>
                <label className="filter-field">
                  <span className="filter-label">Estação observada</span>
                  <select value={plantSeason} onChange={event => setPlantSeason(event.target.value)}>
                    <option value="Todas">Todas</option>
                    <option value="outono">Outono</option>
                    <option value="inverno">Inverno</option>
                    <option value="primavera">Primavera</option>
                    <option value="verão">Verão</option>
                  </select>
                </label>
              </div>
              <div className="catalog-results-bar">
                <p className="result-count" aria-live="polite">
                  <strong>{matchingPlants.length}</strong> de {plants.length} plantas observadas
                </p>
                {hasPlantFilters && (
                  <button
                    type="button"
                    className="clear-filters"
                    onClick={() => {
                      setPlantQuery('')
                      setPlantSeason('Todas')
                    }}
                  >
                    <RotateCcw size={14} aria-hidden="true" /> Limpar filtros
                  </button>
                )}
              </div>
            </div>
            <div className="pasture-list">
              {matchingPlants.map(plant => (
                <a className="pasture-item" key={plant.slug} href={routeHref(`/plantas/${plant.slug}`)}>
                  <span>{plant.observedSeason}</span>
                  <h3>{plant.commonName}</h3>
                  <i>{plant.scientificName}</i>
                  <small className="pasture-item-cta">
                    {recommendedPlantSlugs.has(plant.slug)
                      ? 'Ver ficha completa de recursos e cultivo →'
                      : 'Ver ficha da observação no estudo →'}
                  </small>
                </a>
              ))}
            </div>
            {matchingPlants.length === 0 && (
              <div className="empty-state" role="status">
                <Search size={24} aria-hidden="true" />
                <div>
                  <p>Nenhuma planta corresponde à busca.</p>
                </div>
              </div>
            )}
            <p className="pasture-source">
              Fonte:{' '}
              <a href="https://doi.org/10.34117/bjdv6n11-292" target="_blank" rel="noreferrer">
                Ferreira et al. (2020), estudo local em Santa Maria de Jetibá ↗
              </a>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
