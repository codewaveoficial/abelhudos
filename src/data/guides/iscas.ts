import type { LearningGuide } from '../../types'
import { law2019Source, iemaPageSource } from '../beeSpeciesData.ts'
import {
  cartilhaSenar2023Source,
  conama496Source,
  embrapa2017Source,
  embrapaLegislacao2024Source,
  iemaAmfSource,
  incaperContatosSource,
  incaperPortalSourceLocal,
} from '../portalSources.ts'

export const iscasGuide: LearningGuide = {
  slug: 'preparar-iscas',
  title: 'Como preparar e instalar iscas',
  category: 'Iscas',
  summary:
    'O que é um recipiente-isca (ninho-armadilha), como montá-lo, onde colocá-lo e — essencial — o que conferir com o Iema antes de pendurar no Espírito Santo.',
  tagline: 'O abrigo certo oferece cavidade, proteção e segurança para uma fundação natural — nunca substitui a origem legal nem autoriza mexer em ninhos.',
  readTime: '8 min',
  audience: 'Estudantes, educadores e curiosos que querem entender ninhos-armadilha ou quem pretende instalar iscas conforme a legislação capixaba.',
  status: 'publicado',
  source: iemaAmfSource,
  keyPoints: [
    'Isca é um **recipiente vazio deixado no ambiente** para que um enxame em divisão natural escolha se instalar por conta própria — não é captura forçada.',
    'Pendurar uma isca **nunca autoriza abrir oco de árvore, quebrar muro ou retirar ninho já existente**: isso é vedado pela Lei 11.077/2019 (art. 6º, parágrafo único).',
    'A **CONAMA 496/2020 (art. 6º, parágrafo único)** prevê dispensa de autorização de apanha por isca para até 49 colônias sem fins comerciais, **mas o Iema tem orientação e modelo de anuência específicos** e estados podem ter regras mais restritivas.',
    'Leve a ciência à prática: cavidade adequada ao porte da espécie, sombra e proteção contra chuva, **nunca pingar mel ou doce puro** para “atrair mais”.',
    'Quando uma isca é ocupada, ela vira uma **colônia matriz obtida da natureza**, não um bem para revender como enxame colhido.',
  ],
  alertTitle: 'Antes de instalar iscas no Espírito Santo: leia este aviso com atenção',
  alertText:
    'Existe uma diferença importante entre a norma federal e a orientação publicada pelo órgão estadual. A Resolução CONAMA nº 496/2020 (art. 6º, parágrafo único) dispensa a solicitação de autorização ambiental de apanha na natureza por meio de recipientes-iscas para criatórios de até 49 colônias e sem fins comerciais. Porém, o capítulo de legislação da Embrapa (2024) lembra que os estados podem ter legislação mais restritiva; a Lei 11.077/2019 lista isca entre as origens de matrizes com regras próprias; e a página oficial de AMF/Meliponicultura do Iema disponibiliza “Modelo de anuência para instalação de recipientes-isca” e orienta que novas colmeias de novos criadores sejam adquiridas após autorização. Na prática, esse contraste entre o texto federal e o modelo divulgado pelo órgão estadual pede cautela de quem instala abrigo. Por isso, neste portal recomendamos: NÃO pendure iscas na natureza sem antes confirmar com o Iema (ou com técnico habilitado) o procedimento vigente para a sua situação e obter a anuência/modelo quando solicitado. Respeite também Unidades de Conservação e nunca coloque isca em propriedade de terceiros sem autorização formal do dono.',
  sections: [
    {
      id: 'o-que-e-isca',
      title: '1. O que é — e o que não é — um recipiente-isca',
      lead: 'A palavra “isca” confunde muita gente. Ela não tem nada a ver com isco de pesca com comida ou cola.',
      paragraphs: [
        'Segundo a própria definição da Lei Estadual nº 11.077/2019 (art. 2º), **“isca” é o recipiente deixado no ambiente com a finalidade de obter colônia de abelha nativa sem ferrão** (nas normas também aparece o termo *recipiente-isca*; em vídeos técnicos costuma ser chamado de *ninho-armadilha*).',
        'Quando uma colônia saudável se divide naturalmente, parte das abelhas (um enxame) sai do ninho antigo liderada por uma rainha e precisa encontrar um novo abrigo para fundar outra colônia. O recipiente-isca funciona como uma **cavidade oca disponível** que as exploradoras podem visitar, inspecionar e, se for do agrado delas, escolher para morar. Elas entram por vontade própria.',
        'Por outro lado, uma isca **não é** uma armadilha feita para prender insetos voadores — nem um buraco aberto em árvore viva. Sua função é fornecer espaço interno seco, escuro e protegido, num ponto do território onde já existam abelhas procurando moradia.',
      ],
      bullets: [
        'Como nas colônias silvestres: em ocos de árvores, cavidades em rochas, ninhos antigos de cupins ou formigas abandonados, buracos em barrancos (dependendo da espécie).',
        'Na literatura técnica (Embrapa, 2017), abelhas sem ferrão constroem túnel ou passagem de entrada feita de **cerume, resina ou barro**, ligando a abertura externa ao interior — o tamanho dessa abertura reflete o porte da abelha.',
      ],
      tip: 'Isca vazia fica meses sem ninguém entrar e isso é normal! A ocupação depende de época do ano (período favorável de enxameação e floração), população local de colônias reprodutivas e competição natural por abrigos.',
    },
    {
      id: 'regra-legal-detalhada',
      title: '2. O que dizem a Lei ES, a CONAMA 496/2020 e a Embrapa sobre autorização',
      lead: 'Entender as três referências juntas explica por que “liberado pela CONAMA” não é resposta completa no ES.',
      paragraphs: [
        '**1) Lei Federal / CONAMA (Resolução nº 496/2020):** o art. 6º diz que a obtenção de colônias matrizes deve ser autorizada pelo órgão ambiental competente (incluindo a apanha por recipiente-isca), mas seu **parágrafo único dispensa** essa solicitação de autorização de apanha por iscas “para a aquisição e manutenção de criatórios de produtores com até 49 colônias e sem fins comerciais”. O art. 3º, §3º também dispensa de autorização ambiental o uso e manejo sem exploração econômica de até 49 colônias (e o §4º regula permutas sem fins comerciais dentro do mesmo bioma entre criatórios de até 49 colônias).',
        '**2) A regra estadual capixaba (Lei 11.077/2019):** no ES, o art. 6º lista as formas de obtenção de matrizes — incluindo recipiente-isca (inciso I) — e proíbe expressamente a retirada na natureza de ocos de pau, terra, muros ou qualquer outra forma de nidificação, **ressalvadas as hipóteses de resgate** (queda de árvore ou áreas de empreendimentos passíveis de licenciamento, conforme o texto legal). O art. 9º dispensa de AMF quem tem até 49 colônias por propriedade.',
        '**3) Por que ainda assim recomendamos consultar o Iema antes de instalar?** O manual *“Meliponicultura: o produtor pergunta, a Embrapa responde”* (Embrapa, 2024) destaca expressamente que **estados e Distrito Federal podem ter legislações mais restritivas que a federal**, recomendando consultar o órgão ambiental estadual mesmo para quem tem até 49 colônias. Além disso, a **página oficial do Iema** para meliponicultura mantém no processo de AMF documentos específicos — **“Modelo de anuência para instalação de recipientes-isca”** e **“Modelo de termo de entrega de colônias matrizes”** — e orienta novos meliponicultores quanto à aquisição posterior a autorização quando solicitam AMF.',
      ],
      tip: 'Como o portal é educativo e não substitui consulta administrativa individual, tratamos “confirme o procedimento com o Iema antes de instalar ou transferir” como regra prática segura. Guarde por escrito (protocolo ou e-mail) a orientação recebida para o seu município.',
    },
    {
      id: 'materiais-e-modelos',
      title: '3. Tipos de recipiente-isca e o que torna o abrigo atrativo',
      lead: 'A melhor isca é barata, seca, estável e imita o que a espécie procura num tronco oco — sem cheiro forte de produtos químicos.',
      paragraphs: [
        'A literatura e os vídeos oficiais mostram dois grupos principais de recipientes-isca: **caixas de madeira tipo ninho-armadilha** (estrutura mais durável, parecida com uma caixa racional simples) e **recipientes plásticos (como vasilhames ou garrafas PET grandes) preparados especificamente para isso**, protegidos do sol direto. O vídeo oficial “Como fazer um ninho-armadilha para abelhas sem ferrão” (A.B.E.L.H.A., embutido abaixo) mostra **medidas e passo a passo visuais reais**: use-o como referência prática de montagem em vez de medidas inventadas.',
      ],
      bullets: [
        '**Cavidade compatível com o porte da abelha:** espécies minúsculas (jataí, mirins, mosquitinhos — geralmente 3 a 5 mm de comprimento de corpo) precisam de entrada pequena e abrigo proporcional. Colocar um buraco gigante para uma jataí facilita invasão de insetos, luz e ressecamento.',
        '**Entrada única e protegida:** facilite o acesso das próprias abelhas sem deixar aberturas laterais enormes ou frestas que deixem entrar chuva.',
        '**Material limpo e sem químicos agressivos:** nada de madeira pintada com tinta fresca, embalagens com resto de óleo diesel, solvente, adubos líquidos, inseticidas ou produtos de limpeza perfumados. O olfato é fundamental para as abelhas escolherem um local! Qualquer madeira nova usada na montagem deve ficar arejando à sombra e secando bem antes de ir para o campo.',
        '**O papel tradicional de cerume, própolis e batume:** abelhas recolhem resinas vegetais e constroem estruturas de cerume no ninho. Meliponicultores tradicionalmente aproveitam pequenas quantidades de cerume/batume ou própolis da própria região na entrada/interno do ninho-armadilha para dar “cheiro de abelha” natural ao abrigo (prática descrita na cultura de manejo; siga as orientações visuais do vídeo oficial para não exagerar).',
        '**O que NÃO colocar dentro:** **nunca pingue mel ou calda açucarada direto na isca** esperando atrair colônia. Mel ou doce aberto principalmente atrai **formigas, abelhas ladras, moscas, borboletas e pequenos mamíferos/insetos exploradores** — o resultado costuma ser uma caixa infestada de inimigos ou saqueada, não um enxame fundando um lar novo!',
      ],
      tip: 'Vantagens e limites do plástico (PET): é leve e barato, mas transmite muito calor quando exposto ao sol, acumula condensação se mal ventilado/posicionado e envelhece (ressecando e quebrando) sob radiação UV. Se usar, monte sombreado, protegido por teto ou folhagem e substitua quando rachar ou ficar opaco/deformado — nunca deixe lixo plástico abandonado na mata.',
    },
    {
      id: 'onde-instalar-e-anuencia',
      title: '4. Onde instalar: sol da manhã, vegetação e autorização do lugar',
      lead: 'Uma isca na floresta com sol forte da tarde bate nela perde o sentido: pense em como uma abelha silvestre escolhe um oco de árvore.',
      paragraphs: [
        'Em geral, abelhas escolhem abrigos que permaneçam **secos e com temperatura relativamente estável**. Posicione o recipiente onde pegue **luz ou sol suave do início da manhã**, mas tenha **sombra durante o sol mais forte da tarde** (nos quintais capixabas quentes de primavera e verão, sombra leve de copas ou borda de mata faz diferença enorme).',
        'Pesquise também o que existe **no entorno** (as abelhas forrageiam centenas de metros ao redor; a publicação da Embrapa cita raio de forrageamento entre cerca de 120 m e até mais de 1 km/2 km em algumas espécies). Colocar isca no meio de pastagem pelada, longe de árvores e flores, reduz as chances de uma fundação prosperar depois.',
      ],
      bullets: [
        'Perto de **vegetação diversificada e árvores** com flores e resinas, e em pontos que **não alaguem** na chuva.',
        'Longe de **borrifação de agrotóxicos e inseticidas**, lixões, depósitos de fertilizantes químicos ou corrente de vento muito forte.',
        'Afastado de **corredores de formigas** pelo chão ou tronco (se for pendurar em suporte, proteja com barreira de vedação/óleo na base do suporte para que formigas não usem o fio ou a haste como estrada até a isca — refaça a barreira se sujar ou secar).',
        'Preso **com firmeza e segurança** num ponto que você consiga verificar de longe com segurança (sem escalar árvores altas arriscadas, sem subir em muros instáveis).',
        '**Só com anuência do território:** nunca instale em terra de terceiros sem permissão formal do proprietário. Em **Unidades de Conservação**, terras indígenas ou áreas de patrimônio público são necessárias autorizações ou anuências próprias do órgão gestor (conforme destacado pelo capítulo de legislação da Embrapa, 2024) — muitas vezes é vedado instalar iscas comerciais ali.',
      ],
    },
    {
      id: 'quando-coloniza',
      title: '5. Quando uma isca “pega”: os primeiros dias e a caixa racional',
      lead: 'Colônia que acabou de chegar na isca ainda é frágil — observar de longe é mais seguro do que abrir tudo toda semana.',
      paragraphs: [
        'Você saberá que a isca está sendo visitada ou ocupada vendo operárias **entrando e saindo do tubinho de entrada de forma constante** e, em alguns casos, carregando pólen (pontinhos amarelados, esbranquiçados ou alaranjados nas pernas) ou resina. Nesse primeiro momento, **não abra a caixa para ver se tem ovo** nem chacoalhe o recipiente: o enxame acabou de investir energia montando células e guardando alimento.',
        'Conforme o desenvolvimento, os detalhes da arquitetura interna importam. Na natureza, a entrada liga-se à região de cria e potes de alimento pelas camadas de invólucro e batume. Se o ninho-armadilha for **muito pequeno**, com teto ruim ou sem espaço de ninho adequado à espécie, a colônia pode não crescer — ou abandonar (fugir da caixa) se ficar superlotada ou estressada.',
        'Para o meliponicultor que já cria em caixa racional, o destino natural de uma colônia capturada por isca que cresceu é ser **transferida para uma caixa racional apropriada à espécie**, com estrutura para divisão futura de ninho e colheita higiênica. O segundo vídeo deste guia mostra exatamente como fazer essa **transferência de ninho-armadilha para caixa racional** com técnica.',
      ],
      bullets: [
        'Marque no seu **Caderno de observação** do portal (ou numa etiqueta externa protegida) a data de instalação, o município/bairro, o local e a data em que notou entrada/saída de abelhas.',
        'Identifique a colônia por escrito — **a identificação de todas as colônias do meliponário é obrigação legal (art. 14 da Lei 11.077/2019)**, inclusive para criadores isentos de AMF (boas práticas aliadas ao cadastro correto do plantel).',
        'Lembre da natureza jurídica dessa colônia: ela foi **capturada por isca para formar matriz** (Lei art. 2º). O que a lei permite vender entre criadores (art. 7º) são colônias resultantes de **métodos de multiplicação das suas próprias matrizes** — ou seja, criar uma colônia em meliponário não dá carta branca para “colher ninhos silvestres com isca e vendê-los como mercadoria”.',
      ],
      tip: 'Se a colônia instalada na isca não for uma espécie de ocorrência natural na sua região (ex.: isca plantada ou abelha trazida por humanos fora de sua distribuição), **não multiplique, não transporte e não comercialize fora do habitat legal** — procure orientação do Iema e do Incaper.',
    },
  ],
  stepsTitle: 'Passo a passo de preparação, instalação e acompanhamento',
  steps: [
    {
      title: 'Cheque a regra estadual e peça orientação ao Iema',
      detail: 'Antes de comprar materiais para colocar no mato, confirme com o Iema (e consulte o modelo de anuência publicado na página oficial do órgão) se a sua instalação precisa de anuência/autorização. Tenha também permissão formal do dono da terra.',
    },
    {
      title: 'Escolha o modelo e monte o recipiente',
      detail: 'Use um ninho-armadilha de madeira ou recipiente plástico adaptado conforme demonstrado no vídeo oficial abaixo, com tampa bem assentada (que abra sem destruir o conteúdo quando precisar fazer transferência), base protegida contra goteiras e entrada ajustada ao porte da abelha local.',
    },
    {
      title: 'Limpe, areje e proteja o interior contra intempéries',
      detail: 'Elimine poeira, fiapos ou resíduos de embalagem; espere secar completamente e não use cheiros fortes artificiais. Se usar própolis/cerume natural, aplique discretamente seguindo a técnica demonstrada em referência oficial (sem mel líquido).',
    },
    {
      title: 'Instale preso e estável na posição certa',
      detail: 'Fixe em suporte firme, sem balançar ao vento, orientando a entrada para área aberta com boa inspeção visual, em local com sol só da manhã/sombra no sol forte da tarde, e proteja contra subida de formigas.',
    },
    {
      title: 'Anote no Caderno e monitore de longe',
      detail: 'Registre data, ponto instalado (sem divulgar coordenadas sensíveis em público), modelo de isca e condições do local. Faça verificações visuais tranquilas sem mexer na caixa (ex.: a cada 10–15 dias ou junto às visitas de rotina ao quintal).',
    },
    {
      title: 'Aguarde estabilização ou recolha iscas vazias ao final da temporada',
      detail: 'Se colonizar, deixe a colônia se organizar (crias + reservas) antes de planejar transferência para caixa racional com técnica (preferencialmente com acompanhamento prático). Iscas vazias que envelheceram devem ser recolhidas para não virarem lixo plástico ou abrigo desnecessário de pragas.',
    },
  ],
  checklistTitle: 'Checklist antes de colocar isca no campo (ou avançar com a isca capturada)',
  checklist: [
    'Consultei o Iema sobre o procedimento aplicável no Espírito Santo (anuência/modelos oficiais) e guardei a resposta.',
    'Tenho autorização por escrito do proprietário (ou do órgão gestor público responsável) para usar o local — nunca em APP/UC fora de regra.',
    'O recipiente está limpo, seco, sem tinta fresca, óleo ou cheiro químico forte, e sem pingar mel ou calda dentro.',
    'O tamanho da cavidade e da entrada combinam com o porte das abelhas que ocorrem naturalmente no local.',
    'O ponto escolhido tem sombra no sol forte, não encharca em dia de chuva e não fica no meio de jardim que recebe inseticida.',
    'Fixei contra queda de vento e instalei barreira ou manutenção de barreira contra formigas.',
    'Registrei data e local no meu Caderno de observação e tenho ciente que colônia capturada por isca é matriz-silvestre, não produto para revenda direta.',
  ],
  faq: [
    {
      question: 'Colocar isca “na sombra debaixo de casa” vale para pegar abelha no quintal urbano?',
      answer:
        'Pode funcionar para atrair uma colônia caso exista enxame fundador passando pela sua vizinhança, mas tudo continua sujeito às regras ambientais do ES (origem de matriz, ocorrência natural da espécie e alinhamento com o Iema quanto a anuência). Em bairros muito urbanizados com poucas árvores, chances de ocupação costumam ser menores do que perto de mata ou quintais arborizados.',
    },
    {
      question: 'Qual a proporção de garrafa PET ou medidas exatas da madeira?',
      answer:
        'Não adotamos uma medida única para todas as abelhas do Espírito Santo porque as espécies variam muito de tamanho (desde mirins e jataí até espécies grandes de *Melipona*). Para você ver o passo a passo com medidas testadas por especialistas sem risco de a gente inventar número, assista ao vídeo oficial “Como fazer um ninho-armadilha” (08:41) desta página e combine com a escolha de espécies de ocorrência natural local.',
    },
    {
      question: 'Posso colocar “óleo de eucalipto, cravo, mel e álcool” que vi num vídeo da internet?',
      answer:
        'Cuidado com receitas virais sem fonte técnica institucional! Substâncias muito voláteis ou repelentes podem afastar em vez de atrair, e álcool mal dosado/seco pode deixar vapores fortes dentro da cavidade. A forma mais segura e respaldada é preparar o abrigo com cavidade adequada, protegido e com cheiro natural de própolis/cerume da região conforme orientação técnica ou demonstração da A.B.E.L.H.A./Embrapa.',
    },
    {
      question: 'Se vier um enxame de *Apis mellifera* (abelha africanizada, abelha-do-mel) na minha isca, o que faço?',
      answer:
        'A Lei 11.077/2019 trata da criação e comercialização de abelhas **nativas sem ferrão** no Espírito Santo (cujos ninhos têm construção de cerume, potes de alimento e entrada próprios; operárias *Apis* têm ferrão e fazem favos hexagonais verticais de cera). Se entrarem abelhas com ferrão — especialmente africanizadas — na sua caixa, não abra a caixa com as mãos nem provoque o enxame. Feche o acesso ou proteja pessoas à distância e acione um apicultor experiente ou o órgão orientado na sua região para retirada segura.',
    },
    {
      question: 'Posso quebrar um cupinzeiro ou abrir oco de palmeira/árvore onde vi abelhas entrando?',
      answer:
        'Não. Isso é exatamente o que o art. 6º, parágrafo único, da Lei 11.077/2019 proíbe (retirar ninhos na natureza de ocos de pau, terra, muros ou outra forma de nidificação). Além disso, destruir o ninho mata crias, mata a rainha ou obriga a colônia a perecer — e muitas abelhas que nidificam associadas a cupinzeiros podem nem sobreviver fora daquela estrutura.',
    },
  ],
  videoIds: ['aXIgJKJ0fWY', 'Wung7lu9Rkk'],
  sources: [
    iemaAmfSource,
    law2019Source,
    iemaPageSource,
    conama496Source,
    embrapaLegislacao2024Source,
    embrapa2017Source,
    incaperPortalSourceLocal,
    incaperContatosSource,
    cartilhaSenar2023Source,
  ],
  relatedLinks: [
    { label: 'Organizar o local certo das colmeias', path: '/meliponicultura/local-do-meliponario' },
    { label: 'Primeiros passos e origens legais de matrizes', path: '/meliponicultura/primeiros-passos' },
    { label: 'Imprimir aviso com Código QR para iscas', path: '/aviso-iscas' },
    { label: 'Entender diferença entre abelhas sem ferrão e *Apis*', path: '/abelhas-sem-ferrao' },
  ],
}
