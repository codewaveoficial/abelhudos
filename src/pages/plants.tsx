import { Info } from 'lucide-react'
import { PageIntro, Seo, StatusPill, routeHref } from '../components/site'
import { contentService } from '../services/contentService'
import { NotFoundPage } from './system'

const plants = contentService.listPlants()

export function PlantDetailPage({ slug }: { slug: string }) {
  const item = plants.find(plant => plant.slug === slug)
  if (!item) return <NotFoundPage />

  return (
    <>
      <Seo
        title={item.commonName}
        description={`${item.commonName} (${item.scientificName}): visita de jataí observada em Santa Maria de Jetibá, ES, no estudo citado.`}
        image={item.image || undefined}
      />
      <PageIntro
        eyebrow={`Planta · visita observada no ${item.observedSeason?.toLowerCase()}`}
        title={
          <>
            {item.commonName}
            <br />
            <em>{item.scientificName}</em>
          </>
        }
        lead={item.beeResources}
        image={item.image || undefined}
        imageAlt={item.imageAlt}
      />
      <section className="content-wrap detail-layout">
        <aside className="detail-sidebar">
          <StatusPill type="demo">Observação de um estudo local</StatusPill>
          <dl className="species-data">
            <dt>Estação registrada</dt>
            <dd>{item.observedSeason}</dd>
            <dt>Família</dt>
            <dd>{item.family}</dd>
            <dt>Tipo</dt>
            <dd>{item.type}</dd>
            <dt>Área do estudo</dt>
            <dd>{item.region}</dd>
            <dt>Foto</dt>
            <dd>
              {item.imageSourceUrl ? (
                <a href={item.imageSourceUrl} target="_blank" rel="noreferrer">
                  {item.imageCredit} · ver arquivo e licença ↗
                </a>
              ) : (
                'Sem foto de licença livre anexada nesta ficha (exibimos apenas os dados do estudo)'
              )}
            </dd>
          </dl>
        </aside>
        <article className="prose detail-prose">
          <h2>O que foi observado</h2>
          <p>{item.source}</p>
          <p>
            Na tabela de visitação de jataí da propriedade pesquisada, <b>{item.commonName}</b> aparece associada à estação de <b>{item.observedSeason}</b>.
            O trabalho registrou abelhas visitando flores da espécie — ele não mediu teor de açúcar do néctar, quantidade de pólen produzida nem produtividade de mel.
          </p>
          <h3>Relação com a jataí</h3>
          <p>{item.beeResources}</p>
          <h3>Limites desta ficha</h3>
          <p>
            Este registro não informa preferência, produtividade de néctar ou pólen, época de floração geral, origem nativa
            ou recomendação de plantio. Esses aspectos variam e precisam de fontes próprias.
          </p>
          <div className="catalog-disclaimer">
            <Info size={20} aria-hidden="true" />
            <p>Observação registrada em uma única propriedade de horticultura orgânica no município citado.</p>
          </div>
          <h3>Referência</h3>
          <p>
            <a href="https://doi.org/10.34117/bjdv6n11-292" target="_blank" rel="noreferrer">
              Ferreira et al. (2020) · estudo em Santa Maria de Jetibá ↗
            </a>
          </p>
          <a className="text-link" href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}>
            ← Voltar aos registros da Jataí
          </a>
          <p style={{ marginTop: 18 }}>
            <a className="text-link" href={routeHref('/plantas-para-abelhas')}>
              Ir para o guia Plantas para abelhas: 15 fichas de recomendação por recursos florais →
            </a>
          </p>
        </article>
      </section>
    </>
  )
}
