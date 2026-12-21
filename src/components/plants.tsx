import { ArrowUpRight, Droplets, FlaskConical, Flower2, MapPin } from 'lucide-react'
import type { PlantResource, RecommendedPlant } from '../types'
import { resourceLabels, spaceLabels } from '../data/plantGuides'
import { routeHref } from './site'

export function ResourcePills({ resources, large = false }: { resources: PlantResource[]; large?: boolean }) {
  const icon = (resource: PlantResource) => {
    if (resource === 'nectar') return <Droplets size={large ? 15 : 13} aria-hidden="true" />
    if (resource === 'oil') return <FlaskConical size={large ? 15 : 13} aria-hidden="true" />
    return <Flower2 size={large ? 15 : 13} aria-hidden="true" />
  }

  return (
    <div className={`resource-pills${large ? ' resource-pills-large' : ''}`} aria-label="Recursos florais ofertados">
      {resources.map(resource => (
        <span className={`resource-pill resource-${resource}`} key={resource}>
          {icon(resource)}
          {resourceLabels[resource]}
        </span>
      ))}
      {resources.includes('oil') && !resources.includes('nectar') && <span className="resource-no-nectar-note">sem ênfase em néctar</span>}
    </div>
  )
}

export function PlantPhotoCredit({ plant, onDark = false }: { plant: RecommendedPlant; onDark?: boolean }) {
  return (
    <p className={`plant-photo-credit${onDark ? ' plant-photo-credit-dark' : ''}`}>
      <span>
        Foto:{' '}
        <a href={plant.imageSourceUrl} target="_blank" rel="noreferrer" title="Ver página original e autoria da imagem no Wikimedia Commons">
          {plant.imageCredit}
        </a>
      </span>
      <span aria-hidden="true"> · </span>
      <a href={plant.imageLicenseUrl} target="_blank" rel="noreferrer" title="Abrir termos da licença Creative Commons">
        {plant.imageLicense}
      </a>
      <span className="plant-photo-credit-size"> · redimensionada</span>
    </p>
  )
}

export function RecommendedPlantCard({ plant }: { plant: RecommendedPlant }) {
  return (
    <article className="plant-guide-card">
      <a className="plant-guide-card-photo" href={routeHref(`/plantas/${plant.slug}`)} tabIndex={-1} aria-hidden="true">
        <img
          src={plant.image}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: plant.imagePosition || '50% 50%' }}
        />
        <span className="plant-guide-card-photo-tag">{plant.categoryLabel}</span>
      </a>
      <div className="plant-guide-card-body">
        <ResourcePills resources={plant.resources} />
        <h3>
          <a href={routeHref(`/plantas/${plant.slug}`)}>{plant.commonName}</a>
        </h3>
        <p className="plant-guide-latin">{plant.scientificName}</p>
        <p className="plant-guide-headline">{plant.resourceHeadline}</p>

        <ul className="plant-guide-facts" aria-label="Resumo da planta">
          <li>
            <MapPin size={14} aria-hidden="true" />
            <span>
              {plant.originLabel}
              {plant.occursInEspiritoSanto ? ' · ocorrência citada no ES' : ''}
            </span>
          </li>
        </ul>

        <div className="plant-guide-spaces">
          {plant.spaces.map(space => (
            <span key={space}>{spaceLabels[space]}</span>
          ))}
        </div>

        {plant.observedJataiSeason && (
          <p className="plant-guide-jatai-note">
            Na lista de Jetibá · estação registrada: <strong>{plant.observedJataiSeason}</strong>
          </p>
        )}

        <div className="plant-guide-card-bottom">
          <PlantPhotoCredit plant={plant} />
          <a className="card-read plant-guide-open-link" href={routeHref(`/plantas/${plant.slug}`)}>
            Ver ficha e fontes
            <span className="card-arrow" aria-hidden="true">
              <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </article>
  )
}
