import { useId, useState } from 'react'
import { ArrowUpRight, Check, Clock3, Play, ShieldCheck } from 'lucide-react'
import type { PortalVideo } from '../types'
import { richInline } from './RichText'

function shortSeriesLabel(series: string): string {
  if (series.startsWith('Curso de Meliponicultura Embrapa/A.B.E.L.H.A. · Parte ')) {
    const match = series.match(/Parte (\d+) de (\d+)/)
    return match ? `Curso Embrapa/A.B.E.L.H.A. · Parte ${match[1]} de ${match[2]}` : 'Curso oficial Embrapa/A.B.E.L.H.A.'
  }
  if (series.startsWith('Série Saiba mais · biodiversidade')) return 'Série Saiba mais · Biodiversidade'
  if (series.startsWith('Série Saiba mais')) return 'Série Saiba mais · A.B.E.L.H.A.'
  if (series.startsWith('Apresentação oficial')) return 'Apresentação oficial do curso'
  return series
}

// 15 ilustrações vetoriais autorais (uma por ID de vídeo), para que nenhum par de cards
// lado a lado repita a mesma cena e nenhum download externo seja feito em repouso.
function VideoArt({ videoId, gradId }: { videoId: string; gradId: string }) {
  switch (videoId) {
    case 'Wung7lu9Rkk': // Transferir colônia do ninho-armadilha para caixa racional
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#234f40" />
              <stop offset="100%" stopColor="#122e24" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          <path d="M0 256 Q240 232 480 250 L480 300 L0 300 Z" fill="#2b5f4b" />
          {/* isca antiga à esquerda */}
          <rect x="46" y="128" width="98" height="96" rx="8" fill="#b67c2f" stroke="#f2cf7c" strokeWidth="3" />
          <polygon points="34,130 95,96 158,130" fill="#915d1f" stroke="#f2cf7c" strokeWidth="3" />
          <circle cx="95" cy="170" r="12" fill="#2d1f10" />
          <path d="M62 224 L58 260 M128 224 L132 260" stroke="#d69f4b" strokeWidth="8" />
          {/* seta grande de transferência */}
          <path d="M158 176 L232 176 M212 156 L234 176 L212 196" stroke="#f3c45b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* caixa racional à direita com módulos visíveis */}
          <rect x="266" y="106" width="152" height="120" rx="10" fill="#e0aa50" stroke="#fae4b5" strokeWidth="4" />
          <rect x="258" y="88" width="168" height="22" rx="6" fill="#173d32" stroke="#f3c45b" strokeWidth="3" />
          <line x1="266" y1="148" x2="418" y2="148" stroke="#8e5719" strokeWidth="4" />
          <line x1="266" y1="190" x2="418" y2="190" stroke="#8e5719" strokeWidth="4" />
          <ellipse cx="304" cy="126" rx="26" ry="10" fill="#f8d477" stroke="#7a4c14" strokeWidth="2" />
          <ellipse cx="368" cy="126" rx="26" ry="10" fill="#f8d477" stroke="#7a4c14" strokeWidth="2" />
          <circle cx="318" cy="169" r="13" fill="#e59a22" stroke="#7a4c14" strokeWidth="3" />
          <circle cx="362" cy="169" r="15" fill="#edb63e" stroke="#7a4c14" strokeWidth="3" />
          <ellipse cx="342" cy="211" rx="38" ry="8" fill="#f6d26c" />
          <path d="M280 226 L276 264 M404 226 L408 264" stroke="#d69f4b" strokeWidth="9" />
          <g fill="#f3c45b" stroke="#102f26" strokeWidth="2">
            <circle cx="196" cy="120" r="7" /><circle cx="230" cy="108" r="6" /><circle cx="214" cy="242" r="6" />
          </g>
        </svg>
      )

    case 'Umb66K4E9vE': // Como alimentar suas colônias
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2b5e48" />
              <stop offset="100%" stopColor="#173c2e" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* caixa com módulo alimentador aberto */}
          <rect x="90" y="94" width="230" height="154" rx="12" fill="#d69b3c" stroke="#f7d990" strokeWidth="4" />
          <polygon points="74,96 250,48 336,96" fill="#173d32" stroke="#f3c45b" strokeWidth="4" />
          <rect x="112" y="122" width="186" height="96" rx="10" fill="#2a1d10" stroke="#f3d287" strokeWidth="4" />
          {/* alimentador seguro dentro da caixa */}
          <rect x="130" y="152" width="150" height="50" rx="10" fill="#efe2be" stroke="#8e5b1b" strokeWidth="4" />
          <ellipse cx="205" cy="176" rx="62" ry="14" fill="#e8a824" />
          <g fill="#cfa06a" stroke="#704915" strokeWidth="2">
            <circle cx="152" cy="176" r="7" /><circle cx="182" cy="179" r="7" /><circle cx="230" cy="178" r="7" /><circle cx="258" cy="175" r="7" />
          </g>
          {/* gotas de alimento e folhas */}
          <path d="M372 96 C372 96 350 124 350 138 C350 152 360 160 372 160 C384 160 394 152 394 138 C394 124 372 96 372 96 Z" fill="#f2b232" stroke="#fde497" strokeWidth="3" />
          <circle cx="372" cy="46" r="6" fill="#f8d166" />
          <circle cx="352" cy="66" r="4" fill="#f8d166" />
          {/* potes laterais */}
          <g fill="#e5a32c" stroke="#f9e2a8" strokeWidth="4">
            <circle cx="76" cy="206" r="20" /><circle cx="344" cy="214" r="22" />
          </g>
        </svg>
      )

    case 'aJCTQINQnFM': // Alimentação proteica
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#345838" />
              <stop offset="100%" stopColor="#163a2b" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* flores ricas em pólen */}
          <g transform="translate(138 196)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
              <ellipse key={a} cx="0" cy="-38" rx="20" ry="34" transform={`rotate(${a})`} fill="#fff4d4" />
            ))}
            <circle r="24" fill="#f6be2c" stroke="#8b5c12" strokeWidth="3" />
          </g>
          <g transform="translate(350 210)">
            {[0, 60, 120, 180, 240, 300].map(a => (
              <ellipse key={a} cx="0" cy="-32" rx="18" ry="28" transform={`rotate(${a})`} fill="#f8da68" />
            ))}
            <circle r="20" fill="#c97819" />
          </g>
          {/* abelha carregando pólen nas pernas */}
          <g transform="translate(242 88) rotate(-12)">
            <ellipse cx="-26" cy="-34" rx="32" ry="17" transform="rotate(-28)" fill="#eef7f1" opacity="0.9" />
            <ellipse cx="24" cy="-34" rx="32" ry="17" transform="rotate(28)" fill="#eef7f1" opacity="0.9" />
            <ellipse cx="0" cy="0" rx="42" ry="24" fill="#f5c142" stroke="#173d32" strokeWidth="4" />
            <path d="M-20 -22 L-20 22 M0 -24 L0 24" stroke="#173d32" strokeWidth="10" />
            <circle cx="42" cy="-2" r="16" fill="#173d32" />
            {/* sacolas de pólen nas patas traseiras */}
            <circle cx="-24" cy="30" r="13" fill="#ffdf59" stroke="#173d32" strokeWidth="3" />
            <circle cx="2" cy="32" r="12" fill="#ffdf59" stroke="#173d32" strokeWidth="3" />
          </g>
          <g fill="#ffdf59">
            <circle cx="194" cy="126" r="6" /><circle cx="174" cy="146" r="5" /><circle cx="294" cy="126" r="6" /><circle cx="310" cy="148" r="4" />
          </g>
        </svg>
      )

    case 'CvKulN5UAWQ': // Alimentação externa
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b4b3c" />
              <stop offset="100%" stopColor="#0e2c23" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* barreira de água contra formigas */}
          <ellipse cx="240" cy="222" rx="176" ry="34" fill="#4b8ea3" stroke="#a6dbe8" strokeWidth="4" />
          <ellipse cx="240" cy="216" rx="134" ry="23" fill="#2d5b6b" />
          {/* prato alimentador raso com pedras de apoio */}
          <ellipse cx="240" cy="198" rx="104" ry="30" fill="#f1e3c2" stroke="#9a6522" strokeWidth="4" />
          <ellipse cx="240" cy="194" rx="80" ry="19" fill="#e5a52c" />
          <g fill="#d8cbb3" stroke="#6d5736" strokeWidth="2">
            <circle cx="194" cy="192" r="11" /><circle cx="224" cy="202" r="10" /><circle cx="272" cy="194" r="12" /><circle cx="292" cy="200" r="8" />
          </g>
          {/* abelhinhas pousando sem se afogar */}
          <g fill="#f5c241" stroke="#173d32" strokeWidth="3">
            <circle cx="152" cy="168" r="10" /><circle cx="338" cy="172" r="10" /><circle cx="244" cy="156" r="9" />
          </g>
          {/* escudo de alerta/higiene */}
          <g transform="translate(382 66)">
            <path d="M0 -34 L32 -20 L32 10 Q32 30 0 44 Q-32 30 -32 10 L-32 -20 Z" fill="#fbf1d9" stroke="#e7ad3b" strokeWidth="4" />
            <path d="M-12 4 L-3 14 L14 -10" stroke="#173d32" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g fill="none" stroke="#f3c45b" strokeWidth="3" strokeDasharray="4 6">
            <path d="M90 90 C130 112, 150 128, 160 158" />
          </g>
        </svg>
      )

    case 'dZ_8bZJpEIc': // Curso Parte 4 - Técnicas de manejo
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e5a48" />
              <stop offset="100%" stopColor="#133328" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* caixa aberta em módulos */}
          <rect x="66" y="126" width="180" height="124" rx="10" fill="#c88935" stroke="#f5d593" strokeWidth="4" />
          <rect x="56" y="116" width="200" height="20" rx="6" fill="#ebba5d" stroke="#173d32" strokeWidth="3" />
          {/* tampa aberta inclinada */}
          <polygon points="48,106 236,76 262,98 60,124" fill="#a86d25" stroke="#f5d593" strokeWidth="3" />
          <g fill="#e59a24" stroke="#fae3ae" strokeWidth="3">
            <circle cx="110" cy="178" r="22" /><circle cx="164" cy="180" r="26" />
          </g>
          <ellipse cx="198" cy="222" rx="32" ry="10" fill="#f5cf64" stroke="#7a4c14" strokeWidth="3" />
          {/* cartão de checklist ao lado */}
          <rect x="288" y="52" width="138" height="178" rx="14" fill="#faf8f2" stroke="#173d32" strokeWidth="4" />
          <rect x="330" y="40" width="54" height="20" rx="5" fill="#e7ad3b" stroke="#173d32" strokeWidth="3" />
          {[
            { y: 98, ok: true },
            { y: 132, ok: true },
            { y: 166, ok: true },
            { y: 200, ok: false },
          ].map(item => (
            <g key={item.y}>
              <rect x="306" y={item.y - 11} width="20" height="20" rx="5" fill={item.ok ? '#2e7d57' : '#ffffff'} stroke="#173d32" strokeWidth="3" />
              {item.ok && <path d={`M310 ${item.y} L314 ${item.y + 5} L322 ${item.y - 5}`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />}
              <line x1="338" y1={item.y} x2="404" y2={item.y} stroke="#8ba393" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      )

    case 'H7K9X2v5pUs': // Divisão de mandaguari
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2a5750" />
              <stop offset="100%" stopColor="#102e2a" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* caixa mãe e caixa nova */}
          <g transform="translate(52 122)">
            <rect width="130" height="104" rx="10" fill="#b88138" stroke="#f4d79b" strokeWidth="4" />
            <rect x="-8" y="-16" width="146" height="22" rx="6" fill="#f0c568" stroke="#173d32" strokeWidth="3" />
            <ellipse cx="42" cy="38" rx="28" ry="12" fill="#f6d26c" stroke="#784913" strokeWidth="3" />
            <ellipse cx="88" cy="44" rx="24" ry="11" fill="#efc251" stroke="#784913" strokeWidth="3" />
            <circle cx="64" cy="76" r="14" fill="#e29a24" stroke="#784913" strokeWidth="3" />
          </g>
          <g transform="translate(298 122)">
            <rect width="130" height="104" rx="10" fill="#b88138" stroke="#f4d79b" strokeWidth="4" />
            <rect x="-8" y="-16" width="146" height="22" rx="6" fill="#f0c568" stroke="#173d32" strokeWidth="3" />
            <ellipse cx="66" cy="44" rx="32" ry="13" fill="#f6d26c" stroke="#784913" strokeWidth="3" />
            <circle cx="56" cy="76" r="13" fill="#e29a24" stroke="#784913" strokeWidth="3" />
          </g>
          {/* arco de passagem de operárias */}
          <path d="M190 128 C220 74, 262 74, 290 128" fill="none" stroke="#f3c45b" strokeWidth="5" strokeDasharray="7 9" />
          <g fill="#f4c64d" stroke="#102f26" strokeWidth="2.5">
            <circle cx="224" cy="96" r="8" /><circle cx="258" cy="96" r="8" /><circle cx="240" cy="64" r="7" />
          </g>
          <path d="M176 256 Q240 246 304 256" stroke="#7db292" strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      )

    case 'mnjW5CqEj20': // Colheita de mel
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4a431e" />
              <stop offset="100%" stopColor="#1a3327" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* peneira puxando potes */}
          <path d="M112 104 L254 104 L236 136 L130 136 Z" fill="#e8d6ad" stroke="#7a5220" strokeWidth="4" />
          <circle cx="154" cy="104" r="18" fill="#d79b35" stroke="#fff0c8" strokeWidth="4" />
          <circle cx="200" cy="104" r="20" fill="#e4a62f" stroke="#fff0c8" strokeWidth="4" />
          <path d="M134 114 L132 128 M170 116 L168 130 M216 112 L214 126" stroke="#f4b12a" strokeWidth="5" strokeLinecap="round" />
          {/* fio de mel escorrendo */}
          <rect x="172" y="136" width="10" height="64" rx="5" fill="#f5b32b" />
          {/* balde/tambor higiênico */}
          <path d="M136 198 L216 198 L208 266 L144 266 Z" fill="#f7f2e5" stroke="#6e4a1a" strokeWidth="4" />
          <ellipse cx="176" cy="198" rx="40" ry="11" fill="#e7ad3b" stroke="#6e4a1a" strokeWidth="3" />
          {/* frasco de vidro */}
          <rect x="290" y="148" width="88" height="116" rx="14" fill="#f4b32e" stroke="#fae6b8" strokeWidth="5" />
          <rect x="304" y="128" width="60" height="22" rx="6" fill="#173d32" stroke="#f3c45b" strokeWidth="3" />
          <rect x="302" y="182" width="64" height="48" rx="6" fill="#faf8f2" />
          <path d="M330 192 C330 192 320 204 320 210 C320 216 325 220 330 220 C335 220 340 216 340 210 C340 204 330 192 330 192 Z" fill="#e7ad3b" />
          <g fill="#f5c952" opacity="0.8">
            <circle cx="80" cy="70" r="5" /><circle cx="398" cy="80" r="5" /><circle cx="418" cy="106" r="3.5" />
          </g>
        </svg>
      )

    case 'Xs0J_6LFFsw': // Por que o mel é tão diferente (variedade de cores)
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#193d31" />
              <stop offset="100%" stopColor="#0f2a22" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* três potes com mel de cores diferentes */}
          {[
            { x: 62, fill: '#f6d469', rim: '#e9f2df', label: 'claro' },
            { x: 192, fill: '#d47a1f', rim: '#f4d58d', label: 'âmbar' },
            { x: 322, fill: '#7a2f18', rim: '#c99b62', label: 'escuro' },
          ].map(p => (
            <g key={p.x}>
              <circle cx={p.x + 48} cy="166" r="58" fill="#c9a36c" stroke={p.rim} strokeWidth="6" />
              <circle cx={p.x + 48} cy="166" r="42" fill={p.fill} />
              <path d={`M${p.x + 26} 142 Q${p.x + 44} 126 ${p.x + 66} 138`} stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.35" />
              <rect x={p.x + 10} y="238" width="76" height="10" rx="5" fill="#e7ad3b" opacity="0.6" />
            </g>
          ))}
          {/* flores pequenas variadas ao fundo indicando diversidade floral */}
          <g fill="#f3c45b" opacity="0.8">
            <circle cx="108" cy="56" r="10" /><circle cx="240" cy="44" r="9" /><circle cx="376" cy="60" r="11" />
          </g>
          <g fill="#f7efe0" opacity="0.7">
            <circle cx="72" cy="86" r="6" /><circle cx="412" cy="92" r="6" />
          </g>
        </svg>
      )

    case 'gWfMj0pHLcY': // Curso Parte 3 - Por que criar
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#245744" />
              <stop offset="100%" stopColor="#143628" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* três círculos de motivos: conservação, polinização, conhecimento */}
          {[
            { cx: 112, icon: 'leaf' },
            { cx: 240, icon: 'flower' },
            { cx: 368, icon: 'drop' },
          ].map(item => (
            <g key={item.cx} transform={`translate(${item.cx} 150)`}>
              <circle r="54" fill="#fbf6e9" stroke="#e7ad3b" strokeWidth="6" />
              {item.icon === 'leaf' && (
                <g>
                  <path d="M-6 22 C-28 6 -22 -24 18 -24 C26 -24 28 -20 26 -14 C20 14 4 22 -6 22 Z" fill="#2d7a55" />
                  <path d="M-16 24 C-8 8 6 -6 18 -16" stroke="#173d32" strokeWidth="4" fill="none" strokeLinecap="round" />
                </g>
              )}
              {item.icon === 'flower' && (
                <g>
                  {[0, 72, 144, 216, 288].map(a => (
                    <ellipse key={a} cx="0" cy="-20" rx="12" ry="18" transform={`rotate(${a})`} fill="#f0b632" />
                  ))}
                  <circle r="12" fill="#173d32" />
                </g>
              )}
              {item.icon === 'drop' && (
                <g>
                  <rect x="-26" y="-10" width="52" height="34" rx="6" fill="#d69939" stroke="#173d32" strokeWidth="3" />
                  <rect x="-30" y="-18" width="60" height="10" rx="4" fill="#173d32" />
                  <circle cx="0" cy="7" r="9" fill="#f6d26c" />
                </g>
              )}
            </g>
          ))}
          {/* pequenos hexágonos decorativos */}
          <g fill="none" stroke="#f3c45b" strokeWidth="2" opacity="0.2">
            <polygon points="240,34 260,46 260,70 240,82 220,70 220,46" />
          </g>
        </svg>
      )

    case 'ngfzYiqO4Wo': // Hotéis para abelhas solitárias (blocos com tubos/bambus)
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#356448" />
              <stop offset="100%" stopColor="#163c2b" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          <circle cx="74" cy="66" r="54" fill="#3f7b58" opacity="0.7" />
          {/* telhado do hotel */}
          <polygon points="134,108 240,36 350,108" fill="#8c4f2a" stroke="#f1c77c" strokeWidth="4" />
          {/* corpo de madeira com blocos de bambu */}
          <rect x="154" y="104" width="176" height="150" rx="8" fill="#c58a3b" stroke="#f7da99" strokeWidth="5" />
          {[
            [182, 132, 16], [220, 128, 20], [262, 130, 16], [296, 134, 14],
            [178, 168, 14], [208, 166, 18], [248, 170, 22], [288, 172, 18],
            [184, 210, 18], [224, 208, 15], [262, 212, 18], [300, 208, 15],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="#e7c17a" stroke="#7b4f1b" strokeWidth="3" />
              <circle cx={x} cy={y} r={Math.round(r * 0.52)} fill="#23170b" />
            </g>
          ))}
          {/* base do hotel */}
          <path d="M182 254 L176 284 M302 254 L308 284" stroke="#d5a24c" strokeWidth="10" strokeLinecap="round" />
          {/* flor e abelhinha */}
          <g transform="translate(414 214)">
            {[0, 60, 120, 180, 240, 300].map(a => (
              <ellipse key={a} cx="0" cy="-18" rx="9" ry="15" transform={`rotate(${a})`} fill="#f8f1df" />
            ))}
            <circle r="9" fill="#e7ad3b" />
          </g>
          <g transform="translate(356 78) rotate(-18)">
            <ellipse cx="-10" cy="-14" rx="16" ry="9" fill="#eef7f1" opacity="0.9" />
            <ellipse cx="10" cy="4" rx="18" ry="10" fill="#d99429" stroke="#173d32" strokeWidth="2.5" />
            <path d="M6 -5 L6 12" stroke="#173d32" strokeWidth="5" />
          </g>
        </svg>
      )

    case 'Mv78ZATrcTQ': // Apresentação oficial do Curso
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b4435" />
              <stop offset="100%" stopColor="#0e2a20" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* favos geométricos grandes */}
          <g fill="none" stroke="#e7ad3b" strokeWidth="2.5" opacity="0.2">
            <polygon points="90,30 150,64 150,132 90,166 30,132 30,64" />
            <polygon points="390,170 450,204 450,272 390,306 330,272 330,204" />
          </g>
          {/* medalhão oficial com livro aberto */}
          <circle cx="240" cy="150" r="98" fill="#173d32" stroke="#e7ad3b" strokeWidth="8" />
          <circle cx="240" cy="150" r="80" fill="none" stroke="#f3c45b" strokeWidth="2" strokeDasharray="4 6" />
          {/* livro aberto */}
          <path d="M240 118 C214 100 182 102 172 110 L172 188 C188 180 214 180 240 198 C266 180 292 180 308 188 L308 110 C298 102 266 100 240 118 Z" fill="#faf6ea" stroke="#e7ad3b" strokeWidth="4" strokeLinejoin="round" />
          <line x1="240" y1="118" x2="240" y2="198" stroke="#b8862e" strokeWidth="4" />
          <path d="M186 128 L224 134 M186 144 L224 150 M256 134 L294 128 M256 150 L294 144" stroke="#8fa798" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )

    case 'tXT4THzgE8Q': // Curso Parte 2 - Biologia geral (ninho em corte)
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c5b45" />
              <stop offset="100%" stopColor="#14372b" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          {/* tronco oco aberto */}
          <path d="M148 24 Q240 6 332 24 L352 268 Q240 292 128 268 Z" fill="#6a4928" stroke="#e5bb68" strokeWidth="4" />
          <path d="M172 40 Q240 26 308 40 L320 254 Q240 270 160 254 Z" fill="#2c1c10" />
          {/* tubo de entrada */}
          <rect x="58" y="118" width="114" height="34" rx="14" fill="#f0d79a" stroke="#7a4c14" strokeWidth="4" />
          <ellipse cx="62" cy="135" rx="8" ry="16" fill="#2c1c10" />
          {/* discos horizontais de cria */}
          <ellipse cx="240" cy="96" rx="58" ry="14" fill="#f5cf64" stroke="#7a4c14" strokeWidth="3" />
          <ellipse cx="240" cy="136" rx="68" ry="16" fill="#e6af3b" stroke="#7a4c14" strokeWidth="3" />
          <ellipse cx="240" cy="176" rx="54" ry="13" fill="#f5cf64" stroke="#7a4c14" strokeWidth="3" />
          {/* potes de mel e pólen embaixo */}
          <g stroke="#f9e2a8" strokeWidth="3">
            <circle cx="198" cy="224" r="20" fill="#e8a829" />
            <circle cx="242" cy="228" r="23" fill="#efb73a" />
            <circle cx="286" cy="222" r="18" fill="#d4891c" />
          </g>
          {/* abelhas */}
          <g fill="#e7ad3b" stroke="#1d1208" strokeWidth="2">
            <circle cx="216" cy="88" r="6" /><circle cx="262" cy="128" r="6" /><circle cx="232" cy="170" r="6" />
          </g>
        </svg>
      )

    case 'mel': // mel genérico (não usado nos 15 IDs específicos)
    default:
      if (videoId === '44PHu98ip_8') {
        // Local do meliponário
        return (
          <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f4d284" />
                <stop offset="50%" stopColor="#95be9b" />
                <stop offset="100%" stopColor="#245846" />
              </linearGradient>
            </defs>
            <rect width="480" height="300" fill={`url(#${gradId})`} />
            <circle cx="92" cy="76" r="34" fill="#f7b93c" />
            <path d="M0 196 L96 126 L188 188 L286 112 L396 192 L480 146 L480 300 L0 300 Z" fill="#2d644d" opacity="0.72" />
            <path d="M0 226 Q160 194 310 218 T480 210 L480 300 L0 300 Z" fill="#173d32" />
            {/* abrigo com 2 colmeias */}
            <polygon points="206,130 316,92 430,130" fill="#102f26" stroke="#f3c45b" strokeWidth="3" />
            <path d="M222 130 L222 242 M412 130 L412 242" stroke="#e7ad3b" strokeWidth="6" />
            <rect x="242" y="160" width="62" height="50" rx="6" fill="#e8b45a" stroke="#fff2d2" strokeWidth="2.5" />
            <rect x="324" y="160" width="62" height="50" rx="6" fill="#d79c42" stroke="#fff2d2" strokeWidth="2.5" />
            <path d="M250 210 L246 240 M296 210 L300 240 M332 210 L328 240 M378 210 L382 240" stroke="#f3d089" strokeWidth="5" />
            <g fill="#f5ca5a">
              <circle cx="76" cy="252" r="7" /><circle cx="112" cy="264" r="6" /><circle cx="160" cy="256" r="7" /><circle cx="454" cy="258" r="6" />
            </g>
          </svg>
        )
      }
      // Isca (padrão para aXIgJKJ0fWY)
      if (videoId === 'aXIgJKJ0fWY') {
        return (
          <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1d4b3d" />
                <stop offset="100%" stopColor="#102f26" />
              </linearGradient>
            </defs>
            <rect width="480" height="300" fill={`url(#${gradId})`} />
            <circle cx="386" cy="76" r="50" fill="#f2c96b" opacity="0.16" />
            <path d="M0 248 C110 220, 260 228, 480 210 L480 300 L0 300 Z" fill="#2c6350" opacity="0.75" />
            <circle cx="86" cy="64" r="58" fill="#2b6c53" opacity="0.85" />
            <circle cx="148" cy="38" r="44" fill="#3c8667" opacity="0.85" />
            <circle cx="44" cy="122" r="38" fill="#24604a" opacity="0.9" />
            <path d="M182 222 L172 278 M290 222 L300 278" stroke="#84521d" strokeWidth="14" strokeLinecap="round" />
            <polygon points="154,126 240,82 330,126" fill="#b7792b" stroke="#f4cf75" strokeWidth="3" />
            <rect x="170" y="124" width="140" height="98" rx="8" fill="#d99a3f" stroke="#f7d98e" strokeWidth="3" />
            <rect x="172" y="136" width="136" height="10" fill="#875019" opacity="0.45" />
            <rect x="172" y="188" width="136" height="10" fill="#875019" opacity="0.35" />
            <rect x="228" y="156" width="54" height="28" rx="12" fill="#e8c97b" stroke="#704515" strokeWidth="4" />
            <ellipse cx="282" cy="170" rx="9" ry="14" fill="#173d32" />
            <g stroke="#f3c45b" strokeWidth="2" fill="none" opacity="0.18">
              <polygon points="386,168 404,178 404,198 386,208 368,198 368,178" />
              <polygon points="420,188 438,198 438,218 420,228 402,218 402,198" />
            </g>
            <g stroke="#102f26" strokeWidth="2" fill="#f3c45b">
              <circle cx="322" cy="166" r="6" />
              <circle cx="344" cy="148" r="5" />
              <circle cx="204" cy="102" r="5" />
            </g>
            <g fill="none" stroke="#f4d27c" strokeWidth="2" strokeDasharray="4 5" opacity="0.7">
              <path d="M366 108 C350 128, 338 128, 344 146" />
              <path d="M228 68 C214 78, 212 88, 206 98" />
            </g>
          </svg>
        )
      }
      // Fallback: abelha sobre favo (ex.: _YkMgucy6Dg)
      if (videoId === '_YkMgucy6Dg') {
        return (
          <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#265f49" />
                <stop offset="100%" stopColor="#12382b" />
              </linearGradient>
            </defs>
            <rect width="480" height="300" fill={`url(#${gradId})`} />
            <g fill="none" stroke="#e7ad3b" strokeWidth="3" opacity="0.35">
              <polygon points="240,38 336,93 336,203 240,258 144,203 144,93" />
              <polygon points="140,96 194,128 194,190 140,220 86,190 86,128" />
              <polygon points="340,96 394,128 394,190 340,220 286,190 286,128" />
            </g>
            <g transform="translate(240 150)">
              <ellipse cx="-34" cy="-36" rx="38" ry="22" transform="rotate(-32)" fill="#f4f8f5" opacity="0.92" />
              <ellipse cx="30" cy="-38" rx="38" ry="22" transform="rotate(32)" fill="#f4f8f5" opacity="0.92" />
              <ellipse cx="0" cy="12" rx="36" ry="48" fill="#f0b83e" stroke="#102f26" strokeWidth="5" />
              <path d="M-33 -4 L33 -4 M-35 20 L35 20 M-24 42 L24 42" stroke="#102f26" strokeWidth="11" />
              <circle cx="0" cy="-36" r="24" fill="#173d32" />
              <path d="M-10 -54 L-22 -76 M10 -54 L22 -76" stroke="#173d32" strokeWidth="5" strokeLinecap="round" />
            </g>
          </svg>
        )
      }
      // Fallback geral minimalista
      return (
        <svg viewBox="0 0 480 300" className="video-svg-art" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#255d48" />
              <stop offset="100%" stopColor="#14392c" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill={`url(#${gradId})`} />
          <circle cx="240" cy="150" r="70" fill="#e7ad3b" />
          <circle cx="240" cy="150" r="48" fill="#173d32" />
          <polygon points="240,118 274,170 206,170" fill="#f6c956" />
        </svg>
      )
  }
}

export function VideoCard({
  video,
  compact = false,
}: {
  video: PortalVideo
  compact?: boolean
}) {
  const [playing, setPlaying] = useState(false)
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const gradId = `vidgrad-${video.id}-${rawId}`
  const embedSrc = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`

  return (
    <article className={`portal-video-card${compact ? ' is-compact' : ''}`} data-video-id={video.id}>
      {!playing ? (
        <button
          type="button"
          className="video-cover-button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir ao vídeo: ${video.title} (${video.channel})`}
        >
          <span className="video-art-surface">
            <VideoArt videoId={video.id} gradId={gradId} />
            <span className="video-cover-top">
              <span className="video-channel-pill">{video.channel}</span>
            </span>
            <span className="video-play-circle" aria-hidden="true">
              <Play size={28} fill="currentColor" />
            </span>
            <span className="video-duration-pill">
              <Clock3 size={13} aria-hidden="true" /> {video.duration}
            </span>
          </span>
        </button>
      ) : (
        <div className="video-embed-block">
          <div className="video-iframe-frame">
            <iframe
              src={embedSrc}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="video-embed-bar">
            <span>Player oficial do YouTube ({video.channel})</span>
            <button type="button" className="video-collapse-btn" onClick={() => setPlaying(false)}>
              Recolher vídeo
            </button>
          </div>
        </div>
      )}

      <div className="video-card-content">
        <span className="video-series-label">{shortSeriesLabel(video.series)}</span>
        <h3>{richInline(video.title)}</h3>
        <p className="video-tagline">{richInline(video.tagline)}</p>

        <div className="video-learn-block">
          <strong>O que você vai aprender:</strong>
          <ul>
            {(compact ? video.learn.slice(0, 2) : video.learn).map(point => (
              <li key={point}>
                <Check size={15} aria-hidden="true" />
                <span>{richInline(point)}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="video-context-note">
          <ShieldCheck size={16} aria-hidden="true" />
          <span>
            <b>Contexto importante:</b> {richInline(video.context)}
          </span>
        </p>

        <div className="video-actions-row">
          {!playing && (
            <button type="button" className="button video-watch-button" onClick={() => setPlaying(true)}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              Assistir ao vídeo
            </button>
          )}
          <a className="video-external-link" href={video.watchUrl} target="_blank" rel="noreferrer">
            {playing ? 'Assistir também no YouTube' : 'Abrir no YouTube'} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {!playing ? (
          <p className="video-privacy-hint">
            O player só é carregado após o seu clique. Em repouso, nenhuma conexão com o YouTube é feita.
          </p>
        ) : (
          <p className="video-privacy-hint video-playing-hint">
            Player carregado a seu pedido. Use o botão “Recolher vídeo” acima para voltar à ilustração.
          </p>
        )}
      </div>
    </article>
  )
}
