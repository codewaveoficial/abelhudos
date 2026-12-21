import type { LearningGuide } from '../../types'
import { law2019Source, iemaPageSource } from '../beeSpeciesData.ts'
import {
  cartilhaSenar2023Source,
  embrapa2017Source,
  embrapaLegislacao2024Source,
  iemaAmfSource,
  incaperContatosSource,
} from '../portalSources.ts'
import { sharedGuideSources } from '../plantGuides.ts'

export const localGuide: LearningGuide = {
  slug: 'local-do-meliponario',
  title: 'Escolha do local do meliponário',
  category: 'Estrutura',
  summary:
    'Onde colocar as colmeias em quintais, sítios e escolas capixabas: sombra e sol, proteção da chuva, cavaletes e distância entre caixas, flores, água, agrotóxicos e vizinhança.',
  tagline: 'Um meliponário bem localizado sofre menos estresse térmico, tem menos inimigos e precisa menos de intervenção humana.',
  readTime: '8 min',
  audience: 'Quem tem quintal, sítio, pomar, escola ou espaço comunitário e quer decidir com critério onde instalar as caixas.',
  status: 'publicado',
  source: iemaAmfSource,
  alertTitle: 'Quintal urbano também precisa seguir o plano diretor do município',
  alertText:
    'A Lei Estadual nº 11.077/2019 (art. 4º) remete a localização das unidades de criação ao plano diretor dos municípios. Por isso, instalar em quintal, varanda de casa ou escola urbana não dispensa checar a legislação local: consulte a Secretaria Municipal de Meio Ambiente sobre zoneamento permitido antes de instalar o meliponário definitivo — e jamais posicione caixas coladas em fachadas, vias de grande movimento ou quintais que recebam pulverização agrícola regular.',
  keyPoints: [
    'Meliponário feliz tem **sol suave da manhã, sombra no calor da tarde, teto que não deixa entrar chuva e boa ventilação sem corrente forte de vento direto na entrada**.',
    'Colônias ficam **elevadas em cavaletes (~0,5 m do chão segundo a referência técnica da Embrapa)** e protegidas contra formigas e umidade.',
    'O abastecimento natural depende da **paisagem num raio de centenas de metros**: flores (pólen e néctar), árvores que produzem resina e pontos seguros de água.',
    'Inimigo invisível mais importante do quintal: **inseticida e pulverização durante floração**. Mesmo produtos “naturais” (como nim/azadiractina) podem ser tóxicos a abelhas.',
    'Zona urbana é permitida respeitando o **plano diretor municipal** (art. 4º da Lei 11.077/2019) — confira a prefeitura antes de instalar.',
  ],
  sections: [
    {
      id: 'clima-do-espirito-santo',
      title: '1. O microclima capixaba: não é igual do litoral para a serra',
      lead: 'O Espírito Santo tem litoral quente e úmido, chapadões/baixadas e uma Região Serrana bem mais fria no inverno.',
      paragraphs: [
        'Quando publicações nacionais dizem “local sombreado” ou “protegido do frio”, é preciso traduzir para onde você mora. No **litoral e nas baixadas do Espírito Santo** (como Vitória, Vila Velha, Serra, Guarapari, Linhares ou Conceição da Barra), o verão costuma ser muito quente, com chuvas fortes e sol intenso que esquenta caixas pequenas e vasilhames. Já na **Região Serrana** (como Domingos Martins, Venda Nova do Imigrante, Santa Teresa, Afonso Cláudio ou Marechal Floriano), o inverno tem manhãs frias, neblina e maior umidade — condição completamente diferente!',
        'Isso também explica por que a **uruçu-capixaba (*Melipona capixaba*)** vive naturalmente entre **800 m e 1.200 m de altitude**, em mata de montanha úmida: adaptá-la a um quintal de calor intenso e baixa altitude não é favor — é estresse ambiental.',
        'Pense como uma abelha que mora num tronco oco: madeira grossa e casca fazem isolamento térmico natural. Uma caixa rasa de plástico fino ou madeira finíssima sob o sol das 13h funciona como um “forno”, provocando perda de operárias, fuga da colônia ou até mortalidade de cria.',
      ],
      bullets: [
        'Evite paredes muito quentes de alvenaria sem isolamento e lajes expostas em tempo integral ao sol do verão.',
        'Observe o lugar **num dia normal entre 11h e 15h** antes de instalar: se a mão mal aguenta a temperatura da lateral da caixa, ela está quente demais para aquela colônia.',
      ],
      tip: 'Regra visual simples para os quintais do ES: sol ou luz suave nas primeiras horas do dia (que ajuda a “aquecer” a colônia e os primeiros voos), sombra generosa do meio-dia em diante.',
    },
    {
      id: 'sol-chuva-e-estrutura',
      title: '2. Sol, chuva, vento e o teto que salva a colônia',
      lead: 'Água entrando na caixa racional é caminho rápido para mofo de favos — problema citado nominalmente nos manuais de revisão.',
      paragraphs: [
        'A publicação *Criação de abelhas-sem-ferrão* (Embrapa Meio-Norte, 2017) inclui na lista de inspeção mensal os **“favos mofados”** e a higiene interna. Por que isso acontece? Porque cavidades úmidas demais e com infiltração favorecem fungos no cerume, feridas e deterioração das células de cria.',
        'Por isso, o beiral/suporte de proteção acima das colmeias (um telhadinho ou abrigo maior para o meliponário inteiro) faz mais do que enfeitar: protege as frestas da tampa contra água de chuva, impede escorrimento por goteiras direto na entrada e reduz o aquecimento solar no teto.',
      ],
      bullets: [
        '**Cobertura e piso secos:** nunca instale caixas direto no chão de terra batida ou grama molhada — mantenha-as em cavaletes sobre base firme e sem poças embaixo.',
        '**Vento:** escolha local ventilado para não ficar abafado, mas protegido de rajadas diretas na abertura (vento forte desorienta abelhas recém-saídas para o voo e pode desequilibrar caixas mal fixadas).',
        '**Entrada bem voltada:** oriente a boca de entrada de forma que as abelhas saiam para um espaço livre, com pouso/passo livre nos primeiros metros — sem ficar de cara contra paredes espelhadas brilhantes ou lâmpadas acesas à noite perto do ninho.',
        '**Segurança contra pessoas e animais:** instale onde crianças pequenas e cães não fiquem batendo ou virando as caixas e longe de portões que travem com barulho violento todos os dias.',
      ],
    },
    {
      id: 'cavaletes-e-espacamento',
      title: '3. Cavaletes, altura e espaçamento entre as colônias',
      lead: 'Espaço organizado evita confusão na volta para casa, brigas entre espécies e invasão de formigas.',
      paragraphs: [
        'Uma prática básica e muito citada nos manuais é alojar cada colônia em **cavalete individual** (um suporte próprio para cada caixa, com tampa independente para revisão individual). A publicação da Embrapa (2017) recomenda elevar as caixas a **cerca de 0,5 metro do chão**, altura suficiente para reduzir umidade do solo, acesso de animais pequenos e dificuldade de manejo, mantendo ergonomia confortável para o meliponicultor trabalhar olhando na altura da caixa.',
        'Quanto à distância lateral entre caixas, o mesmo material técnico sugere espaçamento que vai de **0,5 metro para abelhas pequenas** (o texto cita porte em torno de 0,5 cm de comprimento) até **cerca de 3 metros para abelhas grandes ou mais defensivas**.',
      ],
      bullets: [
        'Por que espaçar mais colônias grandes e reativas? Evita que uma caixa invada ou interfira na vizinha durante divisões e reduz choques de tráfego intenso na entrada.',
        'Pinte ou fixe pequenas referências **visuais diferentes** perto de cada caixa (padrões simples de cor/claras numa placa externa, sem cheiro químico) — ajuda as operárias a reconhecerem qual é a própria colmeia, especialmente quando várias caixas ficam na mesma direção.',
        '**Barreira contra formigas nos pés do cavalete:** verifique toda vez que olhar o meliponário se a barreira está íntegra (ex.: reservatórios de barreira mantidos limpos sem folhas secas criando “pontes” para as formigas cruzarem). Uma folha seca apoiada entre o chão e o cavalete anula uma barreira perfeita!',
        'Não encoste caixas umas nas outras (isso cria pontes para formigas e facilita que colônias mais agressivas se unam através de túneis de cerume).',
      ],
    },
    {
      id: 'flores-agua-e-agrotoxicos',
      title: '4. Flores, água e o perigo dos agrotóxicos (inclusive “naturais”)',
      lead: 'A caixa é só o quarto. O “supermercado e a farmácia” da colônia estão espalhados pela paisagem ao redor.',
      paragraphs: [
        'As abelhas saem voando em busca de **néctar** (fonte de energia e origem do mel) e **pólen** (proteínas, lipídeos, vitaminas e sais minerais para criar as larvas), além de **resinas vegetais** para fabricar cerume e fazer batume/própolis. A publicação técnica da Embrapa aponta que o alcance do forrageamento varia enormemente conforme a espécie — numa faixa aproximada de **120 m a 2.500 m** — e ressalta que, quando falta comida nas redondezas, muitas abelhas sem ferrão sofrem fome dentro da própria caixa (problema que comunicados de pesquisa da Embrapa Meio Ambiente relacionam ao contraste com *Apis mellifera*, que tem maior tendência de migrar quando o ambiente não oferece recursos, tema discutido também no nosso artigo de jardins).',
        'Para planejar o quintal: veja o nosso guia **Plantas para abelhas** (com 15 fichas curadas separando néctar, pólen e óleo floral) e os **47 registros de visitas da jataí** em Santa Maria de Jetibá (estudo de Ferreira et al., 2020 — contextualizado como estudo local). Lembre que acerola e murici dão sobretudo **óleo floral e pólen**, e não néctar abundante!',
        'Água também importa: escolha local que tenha ou receba água limpa nas proximidades sem que a caixa fique sujeita a alagamento. Se não houver pontos naturais, mantenha um pequeno bebedouro próximo com apoio seguro (pedras ou flutuantes) para que as abelhas pousem e bebam **sem se afogar**, trocando a água com frequência para evitar mosquito da dengue.',
      ],
      bullets: [
        '**Agrotóxicos na floração:** nunca pulverize inseticidas ou fungicidas sistêmicos em flores enquanto houver abelhas voando ou em período de florada — leia sempre bula e rótulo do produto (que é obrigação legal).',
        '**“Natural” não significa inofensivo para abelha:** estudos citados no nosso guia de plantas mostraram efeitos letais de derivados do **nim (azadiractina)** sobre abelhas em testes — e artigo recente em *Neotropical Entomology* também avaliou toxicidade da azadiractina em operárias de **iraí (*Nannotrigona testaceicornis*)**! Óleos essenciais concentrados borrifados nas flores também podem afastar ou intoxicar polinizadores.',
        '**Contaminação por origem de produtos:** a publicação técnica da Embrapa (2017) apresenta a referência distante de **1.500 metros** de engenhos açucareiros/fábricas de doces e refrigerantes, estradas movimentadas com tráfego intenso e grandes criações animais — é uma **referência técnica bibliográfica de qualidade e sanidade de uma publicação de 2017**, não um prazo legal de multa. A intenção prática dessa referência é reduzir contato com calda industrial contaminada, atropelamento em vias de tráfego intenso e focos sanitários descontrolados.',
      ],
    },
    {
      id: 'mover-colmeia-e-convivencia',
      title: '5. Precisou mudar a colmeia de lugar? E como conviver com as pessoas',
      lead: 'Abelha não usa GPS de telefone: ela memoriza marcos visuais, sol e ângulo do ninho.',
      paragraphs: [
        'Quando você instala uma colônia num ponto e depois resolve simplesmente “arrastar” a caixa dois metros para o lado, o que acontece? As operárias que já conhecem o bairro retornam exatamente à coordenada visual antiga — e ficam zumbindo sem parar na parede, sem entrar na caixa nova. Chamamos isso de **retorno ao local antigo de orientação**.',
        'Por isso, **defina bem o local antes de colocar as colônias**. Se precisar mudar de posição definitivamente (obras, mudança de casa, expansão), procure orientação técnica prática (Incaper ou criador experiente): existem técnicas graduais ou transferências com período de confinamento/acléritas conforme a espécie e a distância do deslocamento, que devem ser feitas por quem conhece a biologia de voo daquela abelha para não perder uma grande parte das campeiras.',
        'E quanto às pessoas? Mesmo sem ferrão, uma chuva de abelhas entrando em nariz, ouvido, boca ou presa do cabelo de um visitante cria um susto real. Por isso, evite posicionar a entrada virada para portas de casa, varandas de uso concentrado, janelas abertas de quartos, balanços ou mesas de refeição ao ar livre. **Boca de entrada voltada para área de jardim tranquila** e altura do cavalete bem posicionada reduzem bastante o contato.',
      ],
      tip: 'Se o seu bairro tem muitos vizinhos com cães soltos, gatos caçadores de insetos ou galinhas (que comem abelhas que estão pousando perto do chão), instale cavaletes altos o suficiente e proteção lateral sem fechar a entrada.',
    },
  ],
  stepsTitle: 'Como avaliar um ponto do quintal em 6 etapas (antes de instalar)',
  steps: [
    {
      title: 'Faça o “mapa do sol” no local',
      detail: 'Observe o ponto de manhã (8h), meio-dia (12h) e tarde (15h) nos dias de melhor tempo. Marque mentalmente (ou num papel) onde bate sol no verão e como a sombra muda na estação mais chuvosa.',
    },
    {
      title: 'Teste escoamento e umidade da terra',
      detail: 'Olhe o que acontece com água de chuva naquele ponto. Evite depressões, bueiros, saídas de calhas pingando em cima ou barro que vira lama.',
    },
    {
      title: 'Meça a disponibilidade de flores e árvores num raio de 200 a 500 m',
      detail: 'Dê uma caminhada olhando árvores, praças, hortas e matas ao redor: há flores em pelo menos três momentos diferentes do ano? Tem árvores que abrigam enxames vizinhos? Use esse levantamento simples para enriquecer a horta com o nosso guia de plantas.',
    },
    {
      title: 'Mapeie riscos vizinhos',
      detail: 'Identifique lavouras que pulverizam defensivos, obras frequentes com químicos, lixo ou poços de água poluída, casas com inseticida aplicado em jardins floridos e proximidade de passagem pesada.',
    },
    {
      title: 'Prepare cavaletes individuais com barreira contra formigas',
      detail: 'Tenha cavaletes firmes na altura planejada (referência de ~0,5 m da Embrapa) e distanciamento entre caixas compatível com o porte das espécies (0,5 m a 3 m conforme porte e defensividade).',
    },
    {
      title: 'Faça a checagem municipal e das regras legais',
      detail: 'Confirme o zoneamento municipal (plano diretor, art. 4º da Lei 11.077/2019) e informe-se no escritório local do Incaper ou no Iema sobre a organização do seu meliponário.',
    },
  ],
  checklistTitle: 'Checklist do ponto ideal para instalar colmeias',
  checklist: [
    'Sol da manhã chega ao local e há sombra real durante o sol mais forte da tarde no verão.',
    'Chuva não entra diretamente na caixa e não fica formando poça no chão abaixo do cavalete.',
    'Cada caixa fica isolada no seu próprio cavalete firme (~0,5 m do chão como referência), sem ponte de ramo/folha por onde formigas atravessem.',
    'Distância entre caixas respeita o porte e a defensividade das espécies (0,5 a 3 m como referência técnica).',
    'Entrada não aponta direto para janelas de quarto, portas, mesas ou espaços cheios de crianças/brincadeiras.',
    'O lugar não é pulverizado com inseticidas (nem óleo de nim concentrado borrifado em flor) por mim nem pela equipe de jardinagem.',
    'Verifiquei as regras do plano diretor municipal e escolhi espécies que ocorrem naturalmente na região.',
  ],
  faq: [
    {
      question: 'Posso deixar colmeia dentro de casa, na varanda de apartamento ou em varanda fechada?',
      answer:
        'Na varanda aberta e bem arejada, pequenas espécies mansas como a jataí são criadas por muitas pessoas — desde que a entrada dos insetos para a sala seja bem vedada (telas/tela mosquiteira!) e haja luz natural e voos possíveis para a colônia ir buscar alimento na rua. Em apartamento fechado ou com janelas que fiquem fechadas o tempo todo, as abelhas não conseguem forragear nem ventilar o ninho e perecem.',
    },
    {
      question: 'Arvorezinhas de bonsai, samambaia, orquídea e flor de plástico alimentam colônia sem ferrão?',
      answer:
        'Não — plantas ornamentais exóticas de flores grandes ou espécies que oferecem muito néctar/pólen pouco alimento a muitas nativas, e flor de plástico é só decoração! Use flores com recursos florais comprovados no nosso guia de plantas e considere a paisagem de toda a vizinhança.',
    },
    {
      question: 'Posso plantar eucalipto para alimentar minhas abelhas nativas sem ferrão?',
      answer:
        'Atenção: eucalipto (*Eucalyptus sp.*) é **exótico** (originário da Austrália), embora apareça na lista das 47 plantas visitadas pela jataí no estudo local de Santa Maria de Jetibá. Visitar uma árvore não significa que essa planta seja a melhor oferta floral para todas as abelhas nem substitui **mata nativa diversificada** e fruteiras nativas da Mata Atlântica. Além disso, monocultura ou florada concentrada de uma única espécie produz escassez quando acaba a florada.',
    },
    {
      question: 'Coloquei a caixa na direção do vento e hoje tem abelha perdida. O que faço?',
      answer:
        'Se houve rajadas muito fortes ou chuva intensa e você notar abelhas amontoadas no chão fora da caixa, proteja o abrigo contra entrada de água e vento direto (sem tampar a entrada delas!) e evite mexer na caixa. Se houver anormalidade continuada, peça avaliação de técnico do Incaper ou criador experiente.',
    },
    {
      question: 'Um tronco de árvore velho no quintal está cheio de buracos e tenho medo que caia uma colmeia ali. Devo tirar a árvore toda?',
      answer:
        'Antes de cortar uma árvore nativa com ninho de abelhas, avalie a segurança com um profissional de poda/agronomia e consulte o Incaper ou o órgão ambiental: se a árvore não oferece risco a pessoas ou prédios, preservar troncos antigos mantém **habitat natural** de reprodução das abelhas sem precisar de isca!',
    },
  ],
  videoIds: ['44PHu98ip_8'],
  sources: [
    embrapa2017Source,
    law2019Source,
    iemaAmfSource,
    iemaPageSource,
    embrapaLegislacao2024Source,
    sharedGuideSources.embrapaFloresSource,
    sharedGuideSources.neemSource,
    incaperContatosSource,
    cartilhaSenar2023Source,
  ],
  relatedLinks: [
    { label: '15 fichas de Plantas para abelhas (néctar, pólen e óleo)', path: '/plantas-para-abelhas' },
    { label: '47 plantas observadas com jataí em Jetibá', path: '/abelhas/tetragonisca-angustula#pastagem' },
    { label: 'Alimentação: quando flores não bastam', path: '/meliponicultura/alimentacao' },
    { label: 'Preparar iscas (ninhos-armadilha)', path: '/meliponicultura/preparar-iscas' },
  ],
}
