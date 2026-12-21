// Parser inline determinístico (sem JSX e sem dependências externas) para textos educativos.
// Suporta: **negrito** (inclusive contendo *itálico*), *itálico*, ***negrito-itálico***,
// `termos` (em itálico) e [rótulo](url) (o rótulo também pode conter *itálico*).
export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'strong'; children: InlineNode[] }
  | { type: 'em'; children: InlineNode[] }
  | { type: 'link'; href: string; children: InlineNode[] }

const LINK_AT_START = /^\[([^\]]+)\]\(([^)\s]+)\)/

function findSingleStarEnd(text: string, from: number): number {
  for (let j = from; j < text.length; j++) {
    if (text[j] !== '*') continue
    const prevIsStar = j > from - 1 && text[j - 1] === '*'
    const nextIsStar = text[j + 1] === '*'
    if (!prevIsStar && !nextIsStar) return j
  }
  return -1
}

// Encontra o fechamento ** respeitando trechos *itálico* internos.
function findBoldEnd(text: string, from: number): number {
  let j = from
  while (j < text.length) {
    if (text[j] !== '*') {
      j++
      continue
    }
    if (text[j + 1] === '*') return j
    const closeItalic = findSingleStarEnd(text, j + 1)
    if (closeItalic !== -1) {
      j = closeItalic + 1
      continue
    }
    j++
  }
  return -1
}

export function parseInline(text: string, depth = 0): InlineNode[] {
  if (!text) return []
  if (depth > 8) return [{ type: 'text', value: text }]

  const out: InlineNode[] = []
  let buf = ''

  const flush = () => {
    if (!buf) return
    const last = out[out.length - 1]
    if (last && last.type === 'text') last.value += buf
    else out.push({ type: 'text', value: buf })
    buf = ''
  }

  let i = 0
  while (i < text.length) {
    const ch = text[i]

    if (ch === '[') {
      const m = LINK_AT_START.exec(text.slice(i))
      if (m) {
        const href = m[2]
        if (href.startsWith('/') || href.startsWith('https://')) {
          flush()
          out.push({ type: 'link', href, children: parseInline(m[1], depth + 1) })
          i += m[0].length
          continue
        }
      }
    }

    if (text.startsWith('***', i)) {
      const end = text.indexOf('***', i + 3)
      if (end > i + 3) {
        flush()
        out.push({
          type: 'strong',
          children: [{ type: 'em', children: parseInline(text.slice(i + 3, end), depth + 1) }],
        })
        i = end + 3
        continue
      }
    }

    if (text.startsWith('**', i)) {
      const end = findBoldEnd(text, i + 2)
      if (end > i + 2) {
        flush()
        out.push({ type: 'strong', children: parseInline(text.slice(i + 2, end), depth + 1) })
        i = end + 2
        continue
      }
    }

    if (ch === '*' && text[i + 1] !== '*') {
      const end = findSingleStarEnd(text, i + 1)
      if (end > i + 1) {
        flush()
        out.push({ type: 'em', children: parseInline(text.slice(i + 1, end), depth + 1) })
        i = end + 1
        continue
      }
    }

    if (ch === '`') {
      const end = text.indexOf('`', i + 1)
      if (end > i + 1) {
        flush()
        out.push({ type: 'em', children: parseInline(text.slice(i + 1, end), depth + 1) })
        i = end + 1
        continue
      }
    }

    buf += ch
    i++
  }

  flush()
  return out
}
