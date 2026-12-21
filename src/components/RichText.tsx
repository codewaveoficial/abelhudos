import type { ReactNode } from 'react'
import { routeHref } from './site'
import { parseInline } from './inlineParser.ts'
import type { InlineNode } from './inlineParser.ts'

function renderInlineNodes(nodes: InlineNode[], prefix: string): ReactNode[] {
  return nodes.map((node, idx) => {
    const key = `${prefix}-${idx}`
    switch (node.type) {
      case 'strong':
        return <strong key={key}>{renderInlineNodes(node.children, key)}</strong>
      case 'em':
        return <em key={key}>{renderInlineNodes(node.children, key)}</em>
      case 'link': {
        if (node.href.startsWith('/')) {
          return (
            <a key={key} href={routeHref(node.href)}>
              {renderInlineNodes(node.children, key)}
            </a>
          )
        }
        return (
          <a key={key} href={node.href} target="_blank" rel="noreferrer">
            {renderInlineNodes(node.children, key)}
          </a>
        )
      }
      default:
        return node.value
    }
  })
}

// Converte marcação simples (**negrito**, *itálico*, ***ambos***, `termo` e [rótulo](/rota))
// em elementos React reais, inclusive com itálico aninhado em negrito e dentro de links.
// Nunca usa dangerouslySetInnerHTML.
export function richInline(text: string): ReactNode[] {
  return renderInlineNodes(parseInline(text), 'ri')
}

export function RichText({ text }: { text: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map(block => block.trim())
    .filter(Boolean)

  return (
    <>
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return <h3 key={index}>{richInline(block.slice(4).trim())}</h3>
        }
        if (block.startsWith('## ')) {
          return <h2 key={index}>{richInline(block.slice(3).trim())}</h2>
        }
        const lines = block
          .split('\n')
          .map(line => line.trim())
          .filter(Boolean)
        if (lines.length > 0 && lines.every(line => line.startsWith('- '))) {
          return (
            <ul key={index}>
              {lines.map((line, subIndex) => (
                <li key={subIndex}>{richInline(line.slice(2))}</li>
              ))}
            </ul>
          )
        }
        if (lines.length > 0 && lines.every(line => /^\d+\.\s/.test(line))) {
          const start = Number(lines[0].match(/^\d+/)?.[0] ?? 1)
          return (
            <ol key={index} start={start}>
              {lines.map((line, subIndex) => (
                <li key={subIndex}>{richInline(line.replace(/^\d+\.\s/, ''))}</li>
              ))}
            </ol>
          )
        }
        return <p key={index}>{richInline(block)}</p>
      })}
    </>
  )
}
