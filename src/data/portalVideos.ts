import type { PortalVideo } from '../types'

// Todos os IDs abaixo foram conferidos um a um pela API oficial oEmbed do YouTube (título e autor batem)
// e pertencem a dois canais institucionais oficiais:
// - Embrapa Meio Ambiente (@EmbrapaMeioAmbiente): Curso de Meliponicultura Embrapa / A.B.E.L.H.A., com o pesquisador Cristiano Menezes.
// - Associação Brasileira de Estudos das Abelhas — A.B.E.L.H.A. (@ABELHAORG): série complementar “Saiba mais” e fichas do curso Embrapa/A.B.E.L.H.A.
// As durações informadas nos vídeos “Saiba mais” são as exatas publicadas na vitrine oficial abelha.org.br.
// Nos módulos completos do curso, indicamos “Módulo completo” em vez de inventar uma duração não conferida.

export const portalVideos: PortalVideo[] = [
  {
    id: 'aXIgJKJ0fWY',
    title: 'Saiba mais - Como fazer um ninho-armadilha para abelhas sem ferrão',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '08:41',
    theme: 'isca',
    tagline: 'Veja na prática como preparar e montar um recipiente-isca, do tamanho da cavidade às proteções do abrigo.',
    learn: [
      'Como organizar a cavidade interna e o ponto de entrada do ninho-armadilha',
      'Cuidados de montagem para manter o interior protegido de chuva e excesso de sol',
      'Por que o abrigo deve ficar estável e bem posicionado antes de ser instalado',
    ],
    context:
      'Mostra a técnica de construção do ninho-armadilha. No Espírito Santo, confirme com o Iema o procedimento de anuência/autorização para instalar iscas e o local de instalação antes de pendurá-las na natureza — e lembre que retirar ninho de oco, muro ou terra é vedado.',
    watchUrl: 'https://www.youtube.com/watch?v=aXIgJKJ0fWY',
  },
  {
    id: 'Wung7lu9Rkk',
    title: 'Saiba mais - Como transferir a colônia do ninho-armadilha para uma caixa racional',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '07:22',
    theme: 'isca',
    tagline: 'O passo seguinte depois que uma isca é ocupada: como a colônia passa do recipiente provisório para a caixa definitiva.',
    learn: [
      'A diferença entre ninho-armadilha (para capturar/abrigar temporariamente) e caixa racional (para manejo)',
      'Como proceder para preservar favos de cria e a organização interna do ninho na transferência',
      'Por que transferência exige mão limpa, calma e equipamento preparado previamente',
    ],
    context:
      'Vídeo prático da A.B.E.L.H.A. Adapte a espécie à realidade local do ES: acomodar em caixa adequada àquela espécie não autoriza introduzir espécie fora da ocorrência natural nem retirar ninhos naturais.',
    watchUrl: 'https://www.youtube.com/watch?v=Wung7lu9Rkk',
  },
  {
    id: '44PHu98ip_8',
    title: 'Saiba mais: Parte 1 - Onde instalar suas colmeias de abelhas sem ferrão?',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '05:42',
    theme: 'local',
    tagline: 'Um tour rápido e direto ao ponto pelos critérios para escolher onde colocar as colônias.',
    learn: [
      'Critérios ambientais para avaliar um lugar antes de instalar as colônias',
      'Importância de pensar no entorno das colmeias (flores, sombra, proteção e movimentação)',
      'Por que escolher bem o local reduz perdas, fuga e necessidade de alimentação complementar',
    ],
    context:
      'Orientação geral da série da A.B.E.L.H.A. Para o Espírito Santo, some a isso as regras da Lei 11.077/2019 sobre zona urbana/plano diretor municipal e ocorrência natural das espécies.',
    watchUrl: 'https://www.youtube.com/watch?v=44PHu98ip_8',
  },
  {
    id: 'Umb66K4E9vE',
    title: 'Saiba mais - Como alimentar suas colônias de abelhas sem ferrão?',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '09:37',
    theme: 'flores',
    tagline: 'Quando complementar a alimentação faz sentido e como evitar os erros que acabam com uma colônia.',
    learn: [
      'Situações em que a alimentação suplementar pode ser necessária',
      'Cuidados para oferecer alimento sem atrair formigas, ladras ou contaminar o ninho',
      'A importância de avaliar o nível de reservas em vez de alimentar por calendário fixo',
    ],
    context:
      'Acompanhe como demonstração técnica de manejo. Em vez de copiar medidas soltas da internet, observe a densidade, a limpeza e o formato dos alimentadores mostrados e adapte à sua espécie com orientação.',
    watchUrl: 'https://www.youtube.com/watch?v=Umb66K4E9vE',
  },
  {
    id: 'aJCTQINQnFM',
    title: 'Saiba mais - Alimentação proteica das abelhas sem ferrão',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '11:22',
    theme: 'flores',
    tagline: 'Por que o pólen — e não só o açúcar do mel — sustenta a criação das larvas.',
    learn: [
      'O papel do pólen como fonte de proteínas, lipídeos, vitaminas e sais minerais',
      'A diferença entre garantir energia (néctar/mel) e garantir proteína para crias (pólen)',
      'Consequências da falta de floração diversificada para a criação de abelhas',
    ],
    context:
      'Ideal para entender por que “encher de xarope” não substitui um quintal e uma paisagem com flores diversas ao longo do ano.',
    watchUrl: 'https://www.youtube.com/watch?v=aJCTQINQnFM',
  },
  {
    id: 'CvKulN5UAWQ',
    title: 'Saiba mais - Alimentação externa de abelhas sem ferrão',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '10:30',
    theme: 'flores',
    tagline: 'O que é alimentação externa (feita fora da colmeia) e por que exige critério técnico.',
    learn: [
      'Em que condições pesquisadores testam alimentação externa e como os bebedouros são estruturados',
      'Como o comportamento de coleta muda quando o alimento fica disponível fora da colônia',
      'Por que pontos abertos de doce são disputados por muitos insetos e podem gerar ladrões',
    ],
    context:
      'Conteúdo de nível mais avançado, com aparato coletivo/monitorado. Para quem tem poucas colônias em quintal, alimentação externa descontrolada pode atrair formigas, moscas e abelhas ladras: não aplique sem entender os riscos.',
    watchUrl: 'https://www.youtube.com/watch?v=CvKulN5UAWQ',
  },
  {
    id: 'dZ_8bZJpEIc',
    title: 'Curso de Meliponicultura - Parte 4 - Técnicas de manejo de abelhas sem ferrão',
    channel: 'Embrapa Meio Ambiente',
    channelName: 'Embrapa Meio Ambiente',
    channelUrl: 'https://www.youtube.com/@EmbrapaMeioAmbiente',
    series: 'Curso de Meliponicultura Embrapa/A.B.E.L.H.A. · Parte 4 de 4 · com Cristiano Menezes',
    duration: 'Módulo completo',
    theme: 'manejo',
    tagline: 'A aula principal sobre técnicas de manejo do curso oficial Embrapa/A.B.E.L.H.A.',
    learn: [
      'Princípios de manejo em caixa racional e cuidado diário com o meliponário',
      'Conceitos por trás da divisão de colônias e da multiplicação responsável do plantel',
      'Relação entre força da colônia, armazenamento de alimento e colheita consciente',
    ],
    context:
      'Ministrado pelo pesquisador Cristiano Menezes (Embrapa Meio Ambiente, Jaguariúna/SP). É um módulo completo de aula (mais longo que os vídeos curtos). Para aquisição, ocorrência natural e limites de colônias, vale a Lei 11.077/2019 do ES.',
    watchUrl: 'https://www.youtube.com/watch?v=dZ_8bZJpEIc',
  },
  {
    id: 'H7K9X2v5pUs',
    title: 'Saiba mais - Divisão de uma colônia de mandaguari',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '08:42',
    theme: 'manejo',
    tagline: 'Veja como se organiza a divisão prática de uma colônia de mandaguari.',
    learn: [
      'Como é feita a separação de partes de um ninho entre colônia mãe e caixa nova',
      'Por que a divisão parte de colônias bem desenvolvidas e não de ninhos fracos',
      'O manejo de cerume, favos de cria e acomodação da nova colônia',
    ],
    context:
      'A demonstração é em mandaguari: cada espécie tem porte, arquitetura de ninho e comportamento diferentes. Para o iniciante, faça a primeira divisão com orientação prática — sem dividir colônia fraca.',
    watchUrl: 'https://www.youtube.com/watch?v=H7K9X2v5pUs',
  },
  {
    id: 'mnjW5CqEj20',
    title: 'Saiba mais - Colheita de mel de abelhas sem ferrão',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '08:38',
    theme: 'mel',
    tagline: 'Como retirar o mel dos potes de cerume preservando a higiene e o ninho.',
    learn: [
      'Onde fica o mel na colmeia: nos potes de cerume, e não nos alvéolos hexagonais de cria',
      'Métodos higiênicos de retirada do mel sem misturar cria ou sujar o interior da colmeia',
      'Por que colher em excesso compromete a sobrevivência das abelhas na entressafra',
    ],
    context:
      'O mel das abelhas sem ferrão tem mais umidade e fermenta mais fácil que o de *Apis mellifera*. Higiene na extração, colheita moderada e observação sanitária são essenciais.',
    watchUrl: 'https://www.youtube.com/watch?v=mnjW5CqEj20',
  },
  {
    id: 'Xs0J_6LFFsw',
    title: 'Saiba mais - Por que o mel das abelhas sem ferrão é tão diferente?',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · complementar ao Curso Embrapa/A.B.E.L.H.A.',
    duration: '12:03',
    theme: 'mel',
    tagline: 'Entenda por que cor, acidez, aroma e consistência mudam tanto entre espécies e florações.',
    learn: [
      'Por que o mel de meliponíneas costuma ser mais ácido, aromático e fluido que o mel comum',
      'A influência da espécie da abelha, das flores visitadas e dos potes de cerume',
      'Diferenças básicas em relação ao mel produzido pela abelha africanizada (*Apis mellifera*)',
    ],
    context:
      'Ótimo complemento para entender a diversidade de aromas sem acreditar em promessas de “milagre” de cada floral ou espécie.',
    watchUrl: 'https://www.youtube.com/watch?v=Xs0J_6LFFsw',
  },
  {
    id: '_YkMgucy6Dg',
    title: 'Curso de meliponicultura - Parte 1 - Quem são as abelhas sem ferrão?',
    channel: 'Embrapa Meio Ambiente',
    channelName: 'Embrapa Meio Ambiente',
    channelUrl: 'https://www.youtube.com/@EmbrapaMeioAmbiente',
    series: 'Curso de Meliponicultura Embrapa/A.B.E.L.H.A. · Parte 1 de 4 · com Cristiano Menezes',
    duration: 'Módulo completo',
    theme: 'biologia',
    tagline: 'A porta de entrada em vídeo do curso oficial: quem são essas abelhas, onde vivem e como reconhecê-las.',
    learn: [
      'Diferença entre abelhas sem ferrão nativas (Meliponini), mamangavas, solitárias e *Apis mellifera*',
      'Diversidade de grupos e principais características das abelhas sem ferrão',
      'Por que conhecer a biologia vem antes de qualquer técnica de criação',
    ],
    context:
      'Aula-base do curso da Embrapa Meio Ambiente. Como é módulo completo, reserve um tempo de aula; para ocorrência local e o número legal de espécies no ES, consulte também o nosso catálogo e a Lei 11.077/2019.',
    watchUrl: 'https://www.youtube.com/watch?v=_YkMgucy6Dg',
  },
  {
    id: 'tXT4THzgE8Q',
    title: 'Curso de Meliponicultura - Parte 2 - Biologia geral das abelhas sem ferrão',
    channel: 'Embrapa Meio Ambiente',
    channelName: 'Embrapa Meio Ambiente',
    channelUrl: 'https://www.youtube.com/@EmbrapaMeioAmbiente',
    series: 'Curso de Meliponicultura Embrapa/A.B.E.L.H.A. · Parte 2 de 4 · com Cristiano Menezes',
    duration: 'Módulo completo',
    theme: 'colmeia',
    tagline: 'Como funciona por dentro uma colônia social sem ferrão: caste, cria, cerume e ninho.',
    learn: [
      'Divisão de trabalho entre rainha, operárias e zangões',
      'Por que a arquitetura do ninho (discos ou cachos de células, potes de alimento, invólucro) importa no manejo',
      'Ciclo de desenvolvimento e organização das células de cria',
    ],
    context:
      'Base biológica essencial para entender por que abelha sem ferrão não é “igual à *Apis* só que menor”. Módulo completo em vídeo.',
    watchUrl: 'https://www.youtube.com/watch?v=tXT4THzgE8Q',
  },
  {
    id: 'gWfMj0pHLcY',
    title: 'Curso de Meliponicultura - Parte 3 - Por que criar abelhas sem ferrão?',
    channel: 'Embrapa Meio Ambiente',
    channelName: 'Embrapa Meio Ambiente',
    channelUrl: 'https://www.youtube.com/@EmbrapaMeioAmbiente',
    series: 'Curso de Meliponicultura Embrapa/A.B.E.L.H.A. · Parte 3 de 4 · com Cristiano Menezes',
    duration: 'Módulo completo',
    theme: 'biologia',
    tagline: 'Motivos ambientais, educativos e produtivos que justificam (ou limitam) a criação responsável.',
    learn: [
      'Papel ecológico das abelhas sem ferrão como polinizadoras e indicadores ambientais',
      'Possibilidades reais de uso sustentável da meliponicultura em diferentes contextos',
      'Por que conservação da espécie nativa e respeito ao território fazem parte da criação',
    ],
    context:
      'Útil para refletir se você quer criar por educação ambiental, conservação, polinização ou produção — e alinhar expectativas realistas.',
    watchUrl: 'https://www.youtube.com/watch?v=gWfMj0pHLcY',
  },
  {
    id: 'ngfzYiqO4Wo',
    title: 'Saiba mais - Hotéis para abelhas solitárias',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Série Saiba mais · biodiversidade e conservação',
    duration: '13:19',
    theme: 'flores',
    tagline: 'Nem toda polinizadora faz colmeia: conheça outras abelhas que polinizam e como recebê-las.',
    learn: [
      'O que são abelhas solitárias e por que a maioria não forma grandes colmeias com mel',
      'Como funcionam abrigos de nidificação para abelhas solitárias (“hotéis”)',
      'Por que conservar polinizadores envolve diversidade, e não só meliponicultura',
    ],
    context:
      'Abelha solitária não é abelha sem ferrão social nem abelha de *Apis mellifera*: cuidados e regras de manejo de meliponário não se aplicam a elas. Sem agrotóxicos nas flores, o refúgio também existe no quintal vivo.',
    watchUrl: 'https://www.youtube.com/watch?v=ngfzYiqO4Wo',
  },
  {
    id: 'Mv78ZATrcTQ',
    title: 'Curso de Meliponicultura Embrapa / A.B.E.L.H.A.',
    channel: 'A.B.E.L.H.A.',
    channelName: 'Associação Brasileira de Estudos das Abelhas',
    channelUrl: 'https://www.youtube.com/@ABELHAORG',
    series: 'Apresentação oficial do Curso On-line de Meliponicultura Embrapa/A.B.E.L.H.A.',
    duration: 'Vídeo curto de apresentação',
    theme: 'biologia',
    tagline: 'Conheça em poucos segundos a proposta do curso gratuito Embrapa/A.B.E.L.H.A.',
    learn: [
      'Quem assina o Curso On-line de Meliponicultura (Embrapa e A.B.E.L.H.A.)',
      'A ideia geral da formação que dá origem às aulas dos módulos 1 a 4',
    ],
    context:
      'Vídeo institucional curto de apresentação do curso. Para tirar dúvidas de manejo, assista aos módulos completos indicados nos guias desta página.',
    watchUrl: 'https://www.youtube.com/watch?v=Mv78ZATrcTQ',
  },
]

const videoIndex: Record<string, PortalVideo> = Object.fromEntries(
  portalVideos.map(video => [video.id, video]),
)

export function videosByIds(ids: string[] | undefined): PortalVideo[] {
  if (!ids?.length) return []
  return ids.map(id => videoIndex[id]).filter((video): video is PortalVideo => Boolean(video))
}

export const homePracticeVideoIds = ['aXIgJKJ0fWY', '44PHu98ip_8', 'Umb66K4E9vE']
