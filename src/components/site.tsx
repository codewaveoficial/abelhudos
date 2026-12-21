import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'

type SeoProps = {
  title: string
  description?: string
  image?: string
}

export function Seo({
  title,
  description = 'Voo de Mel: conhecer para preservar as abelhas nativas sem ferrão do Espírito Santo.',
  image,
}: SeoProps) {
  useEffect(() => {
    document.title = `${title} | Voo de Mel`

    const metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (metaDescription) metaDescription.content = description

    let openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (!openGraphTitle) {
      openGraphTitle = document.createElement('meta')
      openGraphTitle.setAttribute('property', 'og:title')
      document.head.append(openGraphTitle)
    }
    openGraphTitle.content = `${title} | Voo de Mel`

    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (openGraphDescription) openGraphDescription.content = description

    const baseUrlPath = import.meta.env.BASE_URL.replace(/\/$/, '')
    const defaultBase = `${window.location.origin}${baseUrlPath}`.replace(/\/$/, '')
    const siteBase = (import.meta.env.VITE_SITE_URL || defaultBase).replace(/\/$/, '')
    const route = window.location.hash.slice(1).split(/[?#]/)[0] || '/'
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = route === '/' ? `${siteBase}/` : `${siteBase}/#${route}`

    if (image) {
      let openGraphImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
      if (!openGraphImage) {
        openGraphImage = document.createElement('meta')
        openGraphImage.setAttribute('property', 'og:image')
        document.head.append(openGraphImage)
      }
      openGraphImage.content = image.startsWith('http') ? image : `${window.location.origin}${image.startsWith('/') ? '' : '/'}${image}`
    }
  }, [title, description, image])

  return null
}

export function BeeMark() {
  return (
    <svg className="bee-mark" viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 4 55.5 17.5v29L32 60 8.5 46.5v-29L32 4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M25 25c-7-10-14-1-6 6m20-6c7-10 14-1 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32 21c8 0 12 6 10.8 15.5S37 49 32 49s-9.5-2.5-10.8-12.5S24 21 32 21Z"
        fill="#E7AD3B"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M22.7 29h18.6M21.4 36h21.2M24.5 42.5h15"
        stroke="#173D32"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M28 20l-2-3.5m10 3.5 2-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export const routeHref = (path: string) =>
  `${import.meta.env.BASE_URL}#${path.startsWith('/') ? path : `/${path}`}`

const nav = [
  ['Início', '/'],
  ['Espécies', '/conheca-as-abelhas'],
  ['Plantas', '/plantas-para-abelhas'],
  ['Meliponicultura', '/meliponicultura'],
  ['Curiosidades', '/curiosidades'],
  ['Caderno', '/diario'],
  ['O projeto', '/nosso-projeto'],
]

function isActiveRoute(currentPath: string, href: string) {
  if (href === '/') return currentPath === '/'
  if (href === '/conheca-as-abelhas' && currentPath.startsWith('/abelhas/')) return true
  if (href === '/plantas-para-abelhas' && currentPath.startsWith('/plantas/')) return true
  return currentPath === href || currentPath.startsWith(`${href}/`)
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`brand${footer ? ' footer-brand' : ''}`}
      href={routeHref('/')}
      aria-label="Voo de Mel — página inicial"
    >
      <span className="brand-symbol">
        <BeeMark />
      </span>
      <span className="brand-word">
        <strong>Voo de Mel</strong>
        <span>Espírito Santo</span>
      </span>
    </a>
  )
}

export function Header() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Navegação principal">
            {nav.map(([label, href]) => (
              <a
                key={href}
                className={isActiveRoute(location.pathname, href) ? 'active' : ''}
                href={routeHref(href)}
                aria-current={isActiveRoute(location.pathname, href) ? 'page' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href={routeHref('/abelhas-sem-ferrao')}>
            <span>Abelhas sem ferrão</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu-layer">
          <div
            className="menu-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-drawer" id="menu-mobile" role="dialog" aria-modal="true" aria-label="Menu de navegação">
            <div className="drawer-head">
              <span className="drawer-brand"><BeeMark /> Menu principal</span>
              <button
                ref={closeButtonRef}
                className="drawer-close"
                type="button"
                aria-label="Fechar menu"
                onClick={() => {
                  setMenuOpen(false)
                  menuButtonRef.current?.focus()
                }}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <nav className="drawer-nav" aria-label="Navegação móvel">
              {nav.map(([label, href]) => (
                <a
                  key={href}
                  className={isActiveRoute(location.pathname, href) ? 'active' : ''}
                  href={routeHref(href)}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ))}
            </nav>
            <div className="drawer-more">
              <span className="drawer-label">Outros caminhos</span>
              <a href={routeHref('/abelhas-sem-ferrao')} onClick={() => setMenuOpen(false)}>Guia rápido: abelhas sem ferrão</a>
              <a href={routeHref('/aviso-iscas')} onClick={() => setMenuOpen(false)}>Gerar aviso para isca com Código QR</a>
              <a href={routeHref('/contato')} onClick={() => setMenuOpen(false)}>Contato</a>
            </div>
            <a className="button button-gold drawer-cta" href={routeHref('/conheca-as-abelhas')} onClick={() => setMenuOpen(false)}>
              Explorar o catálogo
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Brand footer />
          <p className="footer-tagline">Conhecer para preservar.</p>
          <p>
            Portal independente sobre abelhas nativas sem ferrão, biodiversidade e meliponicultura responsável,
            com atenção aos territórios e às fontes.
          </p>
          <div className="footer-place">
            <span aria-hidden="true" /> Espírito Santo · Brasil
          </div>
        </div>
        <div className="footer-links">
          <b>Explore</b>
          <a href={routeHref('/conheca-as-abelhas')}>Conheça as abelhas</a>
          <a href={routeHref('/plantas-para-abelhas')}>Plantas para abelhas</a>
          <a href={routeHref('/abelhas/tetragonisca-angustula#pastagem')}>Estudo sobre a Jataí</a>
          <a href={routeHref('/meliponicultura')}>Meliponicultura</a>
          <a href={routeHref('/abelhas-sem-ferrao')}>Abelhas sem ferrão</a>
          <a href={routeHref('/curiosidades')}>Curiosidades</a>
        </div>
        <div className="footer-links">
          <b>O projeto</b>
          <a href={routeHref('/nosso-projeto')}>Nosso projeto</a>
          <a href={routeHref('/diario')}>Caderno de observação</a>
          <a href={routeHref('/contato')}>Contato</a>
          <a href={routeHref('/aviso-iscas')}>Aviso para iscas</a>
        </div>
        <div className="footer-links">
          <b>Transparência</b>
          <a href={routeHref('/nosso-projeto#fontes')}>Referências consultadas</a>
          <a href={routeHref('/privacidade')}>Privacidade</a>
          <a href={routeHref('/conheca-as-abelhas#lei-vs-revisao')}>39 na Lei, 40 na ciência</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Voo de Mel</span>
        <span>Fotografias com crédito e licença indicados nas fichas.</span>
        <span>Um mundo de abelhas nativas</span>
      </div>
    </footer>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  const location = useLocation()

  useEffect(() => {
    const alignToHash = () => {
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (target) target.scrollIntoView({ block: 'start' })
    }
    const frame = window.requestAnimationFrame(() => {
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (target) {
        alignToHash()
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
    })
    const timer = location.hash ? window.setTimeout(alignToHash, 120) : 0
    return () => {
      window.cancelAnimationFrame(frame)
      if (timer) window.clearTimeout(timer)
    }
  }, [location.pathname, location.search, location.hash])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={event => {
          event.preventDefault()
          const main = document.getElementById('main')
          main?.setAttribute('tabindex', '-1')
          main?.focus()
          main?.scrollIntoView()
        }}
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </div>
  )
}

type PageIntroProps = {
  eyebrow: string
  title: ReactNode
  lead: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  imageFit?: 'cover' | 'contain'
}

export function PageIntro({ eyebrow, title, lead, image, imageAlt, imageCaption, imageFit = 'cover' }: PageIntroProps) {
  return (
    <section className={`page-intro${image ? ' page-intro-photo page-intro-split' : ''}`}>
      <div className="page-intro-glow" aria-hidden="true" />
      <div className="page-intro-inner">
        <div className="page-intro-copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        {image && (
          <figure className="page-intro-media">
            <img
              className={imageFit === 'contain' ? 'contain-photo' : undefined}
              src={image}
              alt={imageAlt || 'Fotografia identificada relacionada ao conteúdo'}
            />
            <figcaption>{imageCaption || 'Fotografia identificada'}</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  id,
}: {
  eyebrow?: string
  title: ReactNode
  text?: string
  id?: string
}) {
  return (
    <div className="section-heading">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function StatusPill({
  children,
  type = 'pending',
}: {
  children: ReactNode
  type?: 'verified' | 'pending' | 'demo'
}) {
  return <span className={`status-pill ${type}`}>{children}</span>
}

export function SourceList({ items }: { items: { name: string; organization: string; url: string; note?: string }[] }) {
  const uniqueItems = [...new Map(items.map(item => [`${item.url}|${item.name}`, item])).values()]
  if (!uniqueItems.length) return <p className="muted">Referências em levantamento.</p>

  return (
    <ul className="source-list">
      {uniqueItems.map(item => (
        <li key={`${item.url}-${item.name}`}>
          <a href={item.url} target="_blank" rel="noreferrer">
            <span className="source-link-copy">
              <strong>{item.name}</strong>
              <small className="source-organization">{item.organization}</small>
            </span>
            <span className="source-external-label">
              Abrir fonte
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>
          {item.note && <p className="source-note">{item.note}</p>}
        </li>
      ))}
    </ul>
  )
}
