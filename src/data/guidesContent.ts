import type { LearningGuide } from '../types'
import { primeirosPassosGuide } from './guides/primeirosPassos.ts'
import { iscasGuide } from './guides/iscas.ts'
import { localGuide } from './guides/local.ts'
import { alimentacaoGuide } from './guides/alimentacao.ts'
import { manejoGuide } from './guides/manejo.ts'

// Os cinco guias principais do portal, todos publicados e com conteúdo completo, fontes e vídeos verificados.
// Slugs mantidos estáveis para URLs, sitemap (84 URLs) e links externos que já possam ter sido salvos.
export const guides: LearningGuide[] = [
  primeirosPassosGuide,
  iscasGuide,
  localGuide,
  alimentacaoGuide,
  manejoGuide,
]
