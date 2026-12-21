import { ArrowUpRight, Check, Clock3, ShieldAlert } from 'lucide-react'
import { BeeMark, Seo, routeHref } from '../components/site'

const butantanUrl =
  'https://butantan.gov.br/butantan-educa/abelhas-nativas-sem-ferrao-parque-do-instituto-butantan-abriga-mais-de-uma-centena-de-ninhos-e-quase-dez-especies'
const iemaUrl = 'https://iema.es.gov.br/meliponicultura'

export function BeePrimerPage() {
  return (
    <>
      <Seo
        title="Abelhas sem ferrão"
        description="Um resumo simples sobre as abelhas nativas sem ferrão, suas diferenças e como observar uma isca com cuidado."
      />
      <div className="bee-primer">
        <section className="primer-hero">
          <div className="primer-wrap primer-hero-inner">
            <div>
              <span className="primer-time">
                <Clock3 size={16} aria-hidden="true" /> Leitura de 1 minuto
              </span>
              <span className="primer-kicker">Um recado do Voo de Mel</span>
              <h1>
                Abelhas sem ferrão: <em>você conhece?</em>
              </h1>
              <p>
                Elas são abelhas nativas que ajudam a polinizar flores e fazem parte da biodiversidade brasileira. Algumas
                vivem pertinho da gente — muitas vezes sem serem notadas.
              </p>
              <a className="button button-gold" href={routeHref('/abelhas-sem-ferrao#diferenca')}>
                Entenda a diferença <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="primer-hero-art" aria-hidden="true">
              <BeeMark />
              <span>Nativas · essenciais · fascinantes</span>
            </div>
          </div>
        </section>

        <section className="primer-difference primer-wrap" id="diferenca">
          <span className="primer-eyebrow">Sem ferrão não é sem defesa</span>
          <h2>Qual é a diferença?</h2>
          <p className="primer-lead">
            “Abelha” inclui muitos grupos. Aqui vai uma comparação simples entre as abelhas nativas sem ferrão e a abelha-do-mel,
            que muita gente conhece.
          </p>
          <div className="primer-compare">
            <article className="primer-card primer-card-native">
              <span className="primer-card-icon">
                <BeeMark />
              </span>
              <span className="primer-label">Abelhas nativas sem ferrão</span>
              <h3>Meliponíneos</h3>
              <p>
                Não ferroam como a abelha-do-mel: o ferrão é reduzido e não funciona para ferroar. Algumas espécies podem
                morder ou usar outras formas de defesa se o ninho for perturbado.
              </p>
              <span className="primer-tag">Nativas do Brasil · muitas espécies</span>
            </article>
            <article className="primer-card primer-card-honey">
              <span className="primer-card-icon primer-honey-icon">
                <ShieldAlert size={30} strokeWidth={1.6} />
              </span>
              <span className="primer-label">Abelha-do-mel</span>
              <h3><i>Apis mellifera</i></h3>
              <p>
                As operárias têm ferrão funcional e podem ferroar. Também visita flores e ajuda na polinização; existem muitas
                outras espécies de abelhas além dela.
              </p>
              <span className="primer-tag">Ferrão funcional nas operárias</span>
            </article>
          </div>
          <div className="primer-common">
            <Check size={22} aria-hidden="true" />
            <div>
              <span>O que elas têm em comum?</span>
              <p>
                As duas visitam flores em busca de alimento e podem transportar pólen entre elas. Abelhas de diferentes
                espécies ajudam a sustentar ecossistemas e cultivos.
              </p>
            </div>
          </div>
        </section>

        <section className="primer-isca">
          <div className="primer-wrap primer-isca-inner">
            <div>
              <span className="primer-eyebrow">Encontrou uma isca?</span>
              <h2>
                Olhe de pertinho. <em>Mas sem mexer.</em>
              </h2>
            </div>
            <div>
              <p>
                A isca é um abrigo preparado para atrair abelhas que procuram um lugar para formar ninho. Por segurança das
                abelhas e para não atrapalhar a observação:
              </p>
              <ul>
                <li>não abra, retire ou mude a isca de lugar;</li>
                <li>não tampe a entrada nem aplique produtos;</li>
                <li>observe de uma distância tranquila.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="primer-next primer-wrap">
          <span className="primer-eyebrow">Pronto para continuar?</span>
          <h2>Tem um enxame de coisas para descobrir.</h2>
          <p>Conheça o projeto e explore outras histórias sobre as abelhas nativas.</p>
          <div className="primer-actions">
            <a className="button button-green" href={routeHref('/')}>
              Ir para a página inicial <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-light" href={routeHref('/conheca-as-abelhas')}>
              Explorar as abelhas do ES <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="primer-sources">
            <span>Para saber mais</span>
            <a href={butantanUrl} target="_blank" rel="noreferrer">
              Instituto Butantan · abelhas nativas sem ferrão ↗
            </a>
            <a href={iemaUrl} target="_blank" rel="noreferrer">
              IEMA · meliponicultura no Espírito Santo ↗
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
