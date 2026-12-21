import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight, Check, Copy, ExternalLink, Info, Mail, MapPin, Phone, QrCode, ShieldCheck } from 'lucide-react'
import { BeeMark, PageIntro, SectionHeading, Seo, routeHref } from '../components/site'

// Canais públicos confirmados em páginas oficiais dos órgãos (não são caixas de e-mail do portal Voo de Mel).
const officialContacts = [
  {
    id: 'iema',
    org: 'Iema — Instituto Estadual de Meio Ambiente e Recursos Hídricos',
    badge: 'Regras, AMF e ocorrência natural no ES',
    summary:
      'Órgão ambiental estadual responsável pela Autorização de Manejo de Fauna (AMF) e pela orientação oficial sobre autorização, iscas e limites de colônias.',
    phones: ['(27) 3300-1360', 'WhatsApp: (27) 99299-8894'],
    emails: ['atendimento@iema.es.gov.br', 'gedoc@iema.es.gov.br'],
    address: 'Rod. BR-262, s/nº, Jardim América, Cariacica/ES — CEP 29140-130',
    links: [
      { label: 'Página oficial: Autorização de Manejo de Fauna — Meliponicultura', url: 'https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura' },
      { label: 'Página geral de Meliponicultura no Iema', url: 'https://iema.es.gov.br/meliponicultura' },
      { label: 'Local e horário oficial de atendimento do Iema', url: 'https://iema.es.gov.br/horario-de-atendimento' },
    ],
  },
  {
    id: 'incaper-linhares',
    org: 'Incaper — Fazenda Experimental de Linhares (Estação das Abelhas)',
    badge: 'Pesquisa e orientação em meliponicultura',
    summary:
      'Na unidade de Linhares funcionam a Unidade Experimental de Produção Animal Agroecológica (UEPA) e a Estação das Abelhas, com experimentos, oficinas e visitas técnicas que precisam ser combinados previamente.',
    phones: ['Telefone da Fazenda Experimental de Linhares: (27) 3940-0212'],
    emails: ['fel@incaper.es.gov.br', 'afabian@incaper.es.gov.br'],
    address: 'BR 101N, km 151 — Linhares/ES, CEP 29915-140 (endereço institucional da Fazenda Experimental)',
    links: [
      { label: 'Unidades experimentais do Incaper (lista oficial de contatos)', url: 'https://incaper.es.gov.br/fazendas' },
      { label: 'Agroecologia e Estação das Abelhas no Incaper', url: 'https://incaper.es.gov.br/agroecologia' },
      { label: 'Agenda de contatos dos escritórios locais do Incaper', url: 'https://incaper.es.gov.br/agenda-de-contatos' },
    ],
  },
]

type ContactSituationId = 'licenca' | 'aprender' | 'identificar' | 'conteudo'

const contactSituations: {
  id: ContactSituationId
  title: string
  short: string
  where: string
  body: string
  template: string
}[] = [
  {
    id: 'licenca',
    title: 'Regras para criar, iscas, multiplicação ou AMF',
    short: 'Leis, iscas, AMF',
    where: 'Procure o Iema (página oficial de Meliponicultura) ou a secretaria do meio ambiente da sua prefeitura para regras municipais de zoneamento.',
    body:
      'As regras estaduais para meliponicultura no Espírito Santo estão na Lei nº 11.077/2019 e são operacionalizadas pelo Iema. O Voo de Mel explica a lei em linguagem clara, mas não pode autorizar práticas, emitir parecer oficial nem validar pedidos.',
    template:
      'Olá! Crio (ou pretendo criar) abelhas nativas sem ferrão em [município/ES], na zona [rural/urbana], com cerca de [número] colônias de [nome popular, se souber]. Gostaria de orientação atualizada sobre necessidade de AMF, anuência para instalação de recipientes-isca e documentos exigidos.',
  },
  {
    id: 'aprender',
    title: 'Aprender meliponicultura com pesquisadores ou visitar',
    short: 'Cursos e Estação das Abelhas',
    where: 'Fazenda Experimental de Linhares do Incaper (Estação das Abelhas) — visite pelo telefone ou e-mail público para saber agenda de visitas e oficinas.',
    body:
      'O Incaper mantém na Fazenda Experimental de Linhares uma Estação das Abelhas com pesquisas em agroecologia e manejo de meliponíneas. Visitações e agendamentos são feitos diretamente com a unidade — confirme sempre horário e disponibilidade antes de ir.',
    template:
      'Olá! Vi no site oficial do Incaper que a Fazenda Experimental de Linhares conta com a Estação das Abelhas (UEPA). Gostaria de saber como funciona o agendamento de visitas técnicas ou oficinas sobre abelhas nativas sem ferrão para [grupo, escola ou produtor individual].',
  },
  {
    id: 'identificar',
    title: 'Identificar uma abelha que apareceu na minha casa',
    short: 'Encontrei uma abelha',
    where: 'Use primeiro nossas fichas com foto do ES e o guia de entradas de ninho; para dúvida científica, procure centros de pesquisa em entomologia (como Incaper).',
    body:
      'Pelo formato da entrada ou pela cor, muitas espécies se parecem — identificação segura de insetos exige características microscópicas ou fotos nítidas feitas por especialistas. E lembre: na natureza do Espírito Santo não é permitido retirar ninhos de ocos, muros ou terra.',
    template:
      'Olá! Observei abelhas [tamanho aproximado, cor, se tem ferrão visível ou parece atrofiado] entrando num [tipo de local: oco de árvore, muro, caixa de isca] em [município/ES]. Tenho fotos claras das operárias e da entrada e gostaria de saber se é possível ajudar a identificar o grupo.',
  },
  {
    id: 'conteudo',
    title: 'Reportar correção ou sugerir fonte para o portal Voo de Mel',
    short: 'Corrigir um texto do site',
    where: 'Abra uma issue (relato público) no repositório de código do projeto no GitHub.',
    body:
      'O código do Voo de Mel é público no GitHub. Para propor ajuste numa ficha, apontar erro tipográfico ou sugerir referência científica nova, envie o link da página exata junto com a referência confiável (DOI, PDF oficial ou página do órgão). Não usamos esse canal para cadastro nem mensagens privadas.',
    template:
      'Título: [sugestão de correção/referência]\nPágina afetada: [link completo do portal, ex.: https://codewaveoficial.github.io/abelhudos/#/abelhas/...]\nTrecho atual: "[cole o trecho]"\nJustificativa / fonte consultada: [link da publicação científica ou órgão oficial]',
  },
]

const githubRepoUrl = 'https://github.com/codewaveoficial/abelhudos'

export function ContactPage() {
  const [activeSituationId, setActiveSituationId] = useState<ContactSituationId>('licenca')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const activeSituation = contactSituations.find(item => item.id === activeSituationId) ?? contactSituations[0]

  async function copyText(text: string, key: string) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('indisponível')
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(current => (current === key ? null : current)), 2200)
    } catch {
      try {
        const area = document.createElement('textarea')
        area.value = text
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
        setCopiedKey(key)
        window.setTimeout(() => setCopiedKey(current => (current === key ? null : current)), 2200)
      } catch {
        setCopiedKey(null)
      }
    }
  }

  return (
    <>
      <Seo
        title="Contato e canais oficiais"
        description="Saiba para quem recorrer sobre leis, iscas, AMF e meliponicultura no Espírito Santo e como reportar sugestões de correção ao portal Voo de Mel."
      />
      <PageIntro
        eyebrow="Onde encontrar a ajuda certa"
        title={
          <>
            Orientação clara <em>para cada situação.</em>
          </>
        }
        lead="O Voo de Mel é um portal educativo digital, sem balcão de atendimento presencial, telefone de plantão ambiental ou serviço de remoção de colmeias. Veja a quem recorrer — com telefones, e-mails e endereços públicos de órgãos estaduais."
      />
      <section className="content-wrap contact-content contact-page-content">
        <section className="contact-router" aria-labelledby="contact-router-title">
          <SectionHeading
            id="contact-router-title"
            eyebrow="Resposta rápida"
            title="Qual é a sua situação agora?"
            text="Escolha um motivo abaixo para ver a orientação prática, o destino correto do contato e um modelo de mensagem que você pode copiar."
          />

          <div className="contact-situation-tabs" role="tablist" aria-label="Motivo do contato">
            {contactSituations.map(item => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeSituation.id === item.id}
                aria-controls={`contact-panel-${item.id}`}
                className={`contact-situation-tab${activeSituation.id === item.id ? ' is-active' : ''}`}
                onClick={() => setActiveSituationId(item.id)}
              >
                <strong>{item.short}</strong>
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          <div
            className="contact-situation-panel"
            id={`contact-panel-${activeSituation.id}`}
            role="tabpanel"
            aria-live="polite"
          >
            <div className="contact-situation-copy">
              <span className="contact-panel-kicker">Sua situação</span>
              <h3>{activeSituation.title}</h3>
              <p>{activeSituation.body}</p>
              <div className="contact-where-box">
                <strong>Para onde ir:</strong>
                <p>{activeSituation.where}</p>
                {activeSituation.id === 'conteudo' && (
                  <a className="button button-green contact-github-cta" href={githubRepoUrl} target="_blank" rel="noreferrer">
                    Abrir repositório no GitHub <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
                {activeSituation.id === 'licenca' && (
                  <div className="contact-inline-links">
                    <a href="https://iema.es.gov.br/autorizacao-de-manejo-de-fauna-meliponicultura" target="_blank" rel="noreferrer">
                      Página oficial de AMF do Iema ↗
                    </a>
                    <a href={routeHref('/meliponicultura')}>Ler nosso resumo da legislação</a>
                  </div>
                )}
              </div>
            </div>
            <div className="contact-template-card">
              <div className="contact-template-head">
                <span>Modelo pronto para copiar e enviar</span>
                <button
                  type="button"
                  className="caderno-tool-btn"
                  onClick={() => copyText(activeSituation.template, 'template')}
                >
                  {copiedKey === 'template' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copiedKey === 'template' ? 'Copiado!' : 'Copiar modelo'}
                </button>
              </div>
              <pre>{activeSituation.template}</pre>
            </div>
          </div>
        </section>

        <section className="official-channels-section" aria-labelledby="official-channels-title">
          <SectionHeading
            id="official-channels-title"
            eyebrow="Contatos públicos das instituições"
            title="Fale direto com os órgãos estaduais (canais oficiais, não do portal)."
            text="Os dados abaixo são públicos e estão publicados nos portais oficiais das respectivas instituições. Os links abrem páginas externas. Confira horários e disponibilidade de agenda diretamente com o órgão."
          />
          <div className="official-channels-grid">
            {officialContacts.map(channel => (
              <article className="official-channel-card" key={channel.id}>
                <span className="official-channel-badge">{channel.badge}</span>
                <h3>{channel.org}</h3>
                <p>{channel.summary}</p>
                <ul className="official-channel-list">
                  {channel.phones.map(phone => (
                    <li key={phone}>
                      <Phone size={16} aria-hidden="true" /> <span>{phone}</span>
                    </li>
                  ))}
                  {channel.emails.map(email => (
                    <li key={email}>
                      <Mail size={16} aria-hidden="true" />
                      <span>
                        <a href={`mailto:${email}`}>{email}</a>{' '}
                        <button
                          type="button"
                          className="copy-mini-btn"
                          onClick={() => copyText(email, email)}
                          aria-label={`Copiar e-mail ${email}`}
                        >
                          {copiedKey === email ? 'Copiado' : 'Copiar'}
                        </button>
                      </span>
                    </li>
                  ))}
                  <li className="official-channel-address">
                    <MapPin size={16} aria-hidden="true" /> <span>{channel.address}</span>
                  </li>
                </ul>
                <div className="official-channel-links">
                  {channel.links.map(link => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                      {link.label} <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="catalog-disclaimer contact-notice-disclaimer">
          <ShieldCheck size={22} aria-hidden="true" />
          <div>
            <strong>Evite golpes e caça ilegal de colônias.</strong>
            <p>
              Nenhum representante do Voo de Mel vende ninhos, colhe taxas para liberar iscas ou faz “resgate” em nome do Estado.
              Em caso de abelhas oferecidas para compra, confira sempre se a espécie ocorre naturalmente no Espírito Santo e exija nota fiscal/origem legal conforme a Lei nº 11.077/2019.
            </p>
          </div>
        </div>

        <div className="contact-bottom-actions">
          <a className="button button-green" href={routeHref('/nosso-projeto')}>
            Conhecer o método do projeto <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="text-link" href={routeHref('/diario')}>
            Ir para o Caderno de observação
          </a>
        </div>
      </section>
    </>
  )
}

export function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacidade"
        description="Entenda de forma transparente quais recursos técnicos o portal Voo de Mel utiliza, onde suas anotações ficam salvas e quando serviços externos são contatados."
      />
      <PageIntro
        eyebrow="Transparência"
        title={
          <>
            Privacidade <em>e dados.</em>
          </>
        }
        lead="O Voo de Mel não pede cadastro, nome, CPF, e-mail ou senha para ler o conteúdo nem para usar o Caderno de observação. Aqui explicamos o que fica no seu aparelho e quando um clique seu aciona um serviço externo."
      />
      <div className="content-wrap article-page">
        <article className="prose reading-prose privacy-prose-full">
          <h2>1. Conteúdo, fontes e fotos são servidos localmente</h2>
          <p>
            As fontes tipográficas do site (Manrope e Newsreader) são empacotadas nos arquivos do próprio portal. Todas as fotografias
            das abelhas e das plantas também ficam na mesma hospedagem do site — sem chamadas a bancos de imagens externos a cada página aberta.
          </p>
          <p>
            Links de referências bibliográficas, créditos de fotos e páginas de órgãos públicos abrem sites externos <strong>somente quando você clica neles</strong>.
            A partir do momento em que a nova página abre na aba externa, vale a política de privacidade daquele endereço.
          </p>

          <h2>2. Caderno de observação: gravado apenas no seu navegador</h2>
          <p>
            Na rota <strong>Caderno de observação</strong> (<code>/diario</code>), as anotações que você escreve são salvas no armazenamento local do próprio
            navegador (<code>localStorage</code>), sob a chave técnica <code>voo-de-mel:caderno:v1</code>.
          </p>
          <ul>
            <li><b>Nenhuma transmissão:</b> suas notas de observação não são enviadas para nenhum servidor do Voo de Mel (o site sequer tem um banco de dados de usuários).</li>
            <li><b>Compartilhamento é uma escolha sua:</b> os botões “Copiar anotações” e “Baixar arquivo .txt” geram o conteúdo na memória do navegador para você enviar ou guardar onde quiser.</li>
            <li><b>Apagar é imediato:</b> você pode apagar uma anotação individual ou limpar tudo na própria página, ou limpar os dados do site nas configurações do navegador.</li>
            <li><b>Modo anônimo e navegadores restritos:</b> se o navegador bloquear o armazenamento local, avisamos na tela e você pode copiar ou baixar suas notas manualmente para não perdê-las.</li>
          </ul>

          <h2>3. Vídeos do YouTube: carregados somente após o seu clique</h2>
          <p>
            Todos os vídeos recomendados nos guias e nas curiosidades pertencem aos canais oficiais da <b>A.B.E.L.H.A.</b> e da <b>Embrapa Meio Ambiente</b>.
            Enquanto você não clica em “Assistir ao vídeo”, o site mostra apenas uma ilustração própria em vetor (SVG): <strong>não existe nenhum iframe do YouTube carregado nem requisição enviada ao YouTube</strong>.
          </p>
          <p>
            Ao clicar para assistir dentro da página, carregamos o modo de incorporação sem cookies de rastreamento antecipado do YouTube
            (<code>https://www.youtube-nocookie.com</code>) com parâmetro <code>rel=0</code>. Esse modo ainda é operado pelo YouTube/Google:
            conforme a política do provedor, dados técnicos de reprodução podem ser processados por ele durante a execução do vídeo.
            Você também pode optar pelo link “Abrir no YouTube”, que abre diretamente o aplicativo ou site do YouTube.
          </p>

          <h2>4. Código QR para avisos de iscas</h2>
          <p>
            Na página “Aviso para iscas” (<code>/aviso-iscas</code>), o gerador da imagem do Código QR utiliza um serviço público externo
            (<code>https://api.qrserver.com</code>). O endereço HTTPS que você informa no formulário só é enviado para esse serviço{' '}
            <strong>depois que você preenche um endereço válido e clica no botão “Gerar aviso para imprimir”</strong>. Recomendamos usar o endereço público do próprio site (não informe dados pessoais no campo de endereço).
          </p>

          <h2>5. Cookies e análise de audiência</h2>
          <p>
            Esta versão do portal não instala cookies próprios de rastreamento publicitário e não integra ferramentas de analytics de terceiros no código do site.
            (Caso esteja visitando por hospedagem gratuita do GitHub Pages, o próprio provedor da hospedagem pode registrar logs técnicos de acesso nos servidores dele, conforme os termos do GitHub.)
          </p>

          <p className="privacy-date">Última revisão editorial: 21 de dezembro de 2026.</p>
          <a className="text-link" href={routeHref('/nosso-projeto')}>
            ← Conhecer o método e o propósito do projeto
          </a>
        </article>
      </div>
    </>
  )
}

export function QrNoticePage() {
  const [url, setUrl] = useState('https://codewaveoficial.github.io/abelhudos')
  const [generated, setGenerated] = useState(false)
  const valid = (() => {
    try {
      const parsedUrl = new URL(url)
      return parsedUrl.protocol === 'https:' && parsedUrl.hostname.includes('.')
    } catch {
      return false
    }
  })()
  const targetUrl = valid ? `${url.trim().replace(/\/+$/, '')}/#/abelhas-sem-ferrao` : ''
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&margin=12&data=${encodeURIComponent(targetUrl)}`

  function generate(event: FormEvent) {
    event.preventDefault()
    if (valid) setGenerated(true)
  }

  return (
    <>
      <Seo
        title="Aviso para iscas"
        description="Gere um aviso para impressão com Código QR direcionando à introdução educativa sobre abelhas nativas sem ferrão."
      />
      <PageIntro
        eyebrow="Material para impressão"
        title={
          <>
            Um aviso para <em>cada isca.</em>
          </>
        }
        lead="Prepare uma placa com Código QR para informar sobre o projeto e orientar quem encontrar uma isca. O código leva direto a uma introdução simples sobre abelhas sem ferrão."
      />
      <section className="content-wrap qr-content">
        <div className="qr-workspace">
          <form className="qr-form" onSubmit={generate}>
            <span className="qr-form-icon" aria-hidden="true">
              <QrCode size={26} />
            </span>
            <h2>Gerar aviso para impressão</h2>
            <label htmlFor="public-url">Endereço público do site (HTTPS)</label>
            <input
              id="public-url"
              type="url"
              placeholder="https://codewaveoficial.github.io/abelhudos"
              value={url}
              onChange={event => {
                setUrl(event.target.value)
                setGenerated(false)
              }}
              aria-describedby="url-help"
              required
            />
            <small id="url-help">
              Já deixamos o endereço oficial do portal pré-preenchido para facilitar! Se quiser usar outro domínio, ele precisa ser público em HTTPS.
              A imagem do QR só é pedida ao gerador externo quando você clica no botão verde.
            </small>
            {url && !valid && <p className="field-hint">Use um endereço válido iniciado por https://</p>}
            <button className="button button-green" type="submit" disabled={!valid}>
              Gerar aviso para imprimir <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>

          {!generated && (
            <div className="qr-preview-placeholder">
              <div className="qr-placeholder-graphic" aria-hidden="true">
                <QrCode size={74} strokeWidth={1.1} />
              </div>
              <h3>Seu aviso aparecerá aqui</h3>
              <p>
                O modelo já inclui a marca Voo de Mel, orientação para não mexer na isca, o Código QR e o endereço
                impresso.
              </p>
            </div>
          )}
        </div>

        {generated && (
          <div className="print-notice" id="aviso-pronto">
            <div className="print-notice-head">
              <BeeMark />
              <span>VOO DE MEL · ESPÍRITO SANTO</span>
            </div>
            <p className="notice-overline">PROJETO DE EDUCAÇÃO AMBIENTAL</p>
            <h2>Esta isca faz parte de uma iniciativa de observação e cuidado com as abelhas nativas.</h2>
            <p className="notice-instruction">
              Por favor, não remova, abra ou mova a isca. Escaneie para conhecer as abelhas sem ferrão.
            </p>
            <img src={qr} alt={`Código QR para ${targetUrl}`} />
            <div className="notice-url">{targetUrl}</div>
            <div className="notice-footer">Conhecer para preservar. · Espírito Santo, Brasil</div>
            <button className="button button-green print-button" type="button" onClick={() => window.print()}>
              Imprimir aviso
            </button>
          </div>
        )}

        <div className="catalog-disclaimer">
          <Info size={20} aria-hidden="true" />
          <p>
            <strong>Um Código QR funcional depende do endereço publicado.</strong> O campo já traz o endereço público deste portal no GitHub Pages, mas se você usar outro endereço
            confira se ele está no ar em HTTPS antes de imprimir. A imagem do código só é gerada externamente a seu pedido.
          </p>
        </div>
      </section>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Página não encontrada" />
      <section className="not-found">
        <span className="not-found-code">Erro 404</span>
        <h1>
          Esta trilha não existe <em>ou mudou de caminho.</em>
        </h1>
        <p>
          A página que você procurou não foi encontrada. Confira os atalhos abaixo para chegar direto ao conteúdo publicado do portal.
        </p>
        <div className="hero-actions not-found-actions">
          <a className="button button-green" href={routeHref('/')}>
            Ir para o início <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-light" href={routeHref('/conheca-as-abelhas')}>
            Abrir catálogo de espécies
          </a>
          <a className="button button-light" href={routeHref('/meliponicultura')}>
            Ir para os guias de meliponicultura
          </a>
        </div>
      </section>
    </>
  )
}
