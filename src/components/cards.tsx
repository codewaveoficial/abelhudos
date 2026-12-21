import { ArrowUpRight, BookOpen, Eye, Flower2, Leaf, MapPin } from 'lucide-react'
import type { Article, Plant, Species } from '../types'
import { beePath } from '../data/content'
import { BeeMark, StatusPill, routeHref } from './site'

export function SpeciesCard({ item }: { item: Species }) {
  const hasCommonName = !item.commonName.startsWith('Nome popular')
  const title = hasCommonName ? item.commonName : item.scientificName
  const locCount = item.municipalities?.length ?? 0
  const locationLabel =
    locCount === 0
      ? 'Espírito Santo (registro)'
      : locCount === 1
        ? (item.municipalities?.[0] ?? 'Espírito Santo')
        : `${locCount} localidades citadas`

  const artTag =
    item.slug === 'melipona-mondury' || item.slug === 'scaptotrigona-postica'
      ? 'Criação tradicional no ES'
      : item.slug === 'nannotrigona-testaceicornis'
        ? 'Mel muito apreciado'
        : 'Fauna nativa do ES'

  return (
    <a className={`species-card bee-card${item.image ? ' has-photo' : ' bee-art-card'}`} href={routeHref(beePath(item.slug))}>
      <div className={`species-photo photo-${item.slug}${item.image ? '' : ' bee-honeycomb-art'}`}>
        {item.image ? (
          <>
            <img src={item.image} alt={item.imageAlt || `${title} — fotografia identificada`} loading="lazy" />
            <span className="photo-count">Foto identificada</span>
            {item.scientificName === 'Melipona capixaba' && (
              <span className="bee-media-subtag">Espécime de coleção</span>
            )}
          </>
        ) : (
          <>
            <div className="bee-honeycomb-center" aria-hidden="true">
              <span className="bee-honeycomb-badge">
                <BeeMark />
              </span>
              <span className="bee-honeycomb-genus"><i>{item.genus}</i></span>
            </div>
            <span className="bee-art-tag">{artTag}</span>
          </>
        )}
      </div>
      <div className="species-copy">
        <span className="card-kicker">
          <MapPin size={12} aria-hidden="true" /> <span>{locationLabel}</span>
        </span>
        <h3 className={hasCommonName ? undefined : 'scientific-card-title'}>
          {hasCommonName ? item.commonName : <i>{item.scientificName}</i>}
        </h3>
        <p className="latin">{hasCommonName ? <i>{item.scientificName}</i> : 'Nome popular não consolidado na revisão'}</p>
        {(item.threatenedEN || item.inLaw2019 === false) && (
          <div className="bee-card-tags">
            {item.threatenedEN && <span className="bee-tag bee-tag-threat">Em perigo (EN)</span>}
            {item.inLaw2019 === false && <span className="bee-tag bee-tag-new">Na revisão, fora da Lei 2019</span>}
          </div>
        )}
        <p className="bee-card-meta">{item.shortNesting}</p>
        <p className="species-summary">{item.cardSummary || item.shortDescription}</p>
        <div className="species-card-footer">
          {item.imageCredit && <span className="species-photo-credit">Foto: {item.imageCredit}</span>}
          <span className="card-read">
            Ver ficha
            <span className="card-arrow" aria-hidden="true">
              <ArrowUpRight size={17} />
            </span>
          </span>
        </div>
      </div>
    </a>
  )
}

export function PlantCard({ item }: { item: Plant }) {
  return (
    <a className="plant-card" href={routeHref(`/plantas/${item.slug}`)}>
      <div className="plant-photo">
        {item.image ? (
          <img src={item.image} alt={item.imageAlt} loading="lazy" />
        ) : (
          <span className="specimen-mark" aria-hidden="true">
            <Flower2 size={38} strokeWidth={1.4} />
          </span>
        )}
        <span className="photo-count">Visita observada · {item.observedSeason}</span>
      </div>
      <div className="plant-copy">
        <span className="card-kicker">{item.type}</span>
        <h3>{item.commonName}</h3>
        {item.scientificName && <p className="latin">{item.scientificName}</p>}
        <p>{item.beeResources}</p>
        <div className="plant-tags">
          <span>{item.observedSeason}</span>
          <span>Santa Maria de Jetibá · ES</span>
        </div>
      </div>
    </a>
  )
}

function CategoryArt({ category }: { category: string }) {
  if (category.toLowerCase().includes('planta')) return <Flower2 size={54} strokeWidth={1.25} aria-hidden="true" />
  if (category.toLowerCase().includes('observa')) return <Eye size={52} strokeWidth={1.25} aria-hidden="true" />
  if (category.toLowerCase().includes('ecologia')) return <Leaf size={52} strokeWidth={1.25} aria-hidden="true" />
  return <BookOpen size={50} strokeWidth={1.25} aria-hidden="true" />
}

export function ArticleCard({ item, path }: { item: Article; path?: string }) {
  const basePath = path ?? (item.category === 'Plantas para abelhas' ? '/artigos' : '/curiosidades')
  const statusLabel =
    item.status === 'publicado'
      ? 'Conteúdo referenciado'
      : item.status === 'em-revisao'
        ? 'Em revisão editorial'
        : 'Demonstração editorial'

  return (
    <a className="article-card" href={routeHref(`${basePath}/${item.slug}`)}>
      <div className="article-art">
        <span className="article-art-icon">
          <CategoryArt category={item.category} />
        </span>
        <span className="article-art-title">{item.category}</span>
      </div>
      <div className="article-copy">
        <div className="article-meta">
          <span>{item.readTime} de leitura</span>
          {item.status !== 'publicado' && <StatusPill type={item.status === 'em-revisao' ? 'pending' : 'demo'}>{statusLabel}</StatusPill>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <span className="card-read">
          Ler conteúdo
          <span className="card-arrow" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </span>
      </div>
    </a>
  )
}
