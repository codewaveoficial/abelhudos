import { contentService } from '../services/contentService'
import { PageIntro, Seo, SourceList, routeHref } from '../components/site'
import { RichText } from '../components/RichText'
import { VideoCard } from '../components/VideoCard'
import { videosByIds } from '../data/portalVideos'
import { NotFoundPage } from './system'

const items = contentService.listArticles()

export function CuriosityArticlePage({ slug }: { slug: string }) {
  const item = items.find(article => article.slug === slug)
  if (!item) return <NotFoundPage />

  const relatedVideos = videosByIds(item.videoIds)

  return (
    <>
      <Seo title={item.title} description={item.excerpt} />
      <PageIntro
        eyebrow={`${item.category} · ${item.readTime} de leitura`}
        title={<>{item.title}</>}
        lead={item.excerpt}
      />
      <section className="content-wrap article-page">
        <article className="prose reading-prose rich-curiosity-body">
          <RichText text={item.body} />
          {item.slug === 'jardins-polinizadores' && (
            <div className="article-cta-box">
              <a className="button button-green" href={routeHref('/plantas-para-abelhas')}>
                Abrir o guia completo de Plantas para abelhas →
              </a>
            </div>
          )}
        </article>

        {relatedVideos.length > 0 && (
          <section className="curiosity-article-videos" aria-labelledby="artigo-videos-titulo">
            <h2 id="artigo-videos-titulo">Vídeo oficial sobre polinizadores que não fazem mel coletivo</h2>
            <div className="curiosity-videos-grid">
              {relatedVideos.map(video => (
                <VideoCard key={video.id} video={video} compact />
              ))}
            </div>
          </section>
        )}

        <div className="reference-panel curiosity-sources-panel">
          <h2>Referências</h2>
          <SourceList items={item.sources} />
          <p className="reference-disclaimer">
            Referências citadas para consulta bibliográfica, sem representar vínculo institucional com o portal.
          </p>
        </div>

        <p style={{ marginTop: 28 }}>
          <a className="text-link" href={routeHref('/curiosidades')}>
            ← Voltar ao conteúdo
          </a>
        </p>
      </section>
    </>
  )
}
