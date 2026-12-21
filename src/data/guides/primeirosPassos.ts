import type { LearningGuide } from '../../types'
import { law2019Source, panInsectosSource, iemaPageSource } from '../beeSpeciesData.ts'
import {
  atlasAbelhaSource,
  cartilhaSenar2023Source,
  conama496Source,
  embrapa2017Source,
  embrapaLegislacao2024Source,
  fichas60AbelhaSource,
  iemaAmfSource,
  incaperAgroecologiaSource,
  incaperContatosSource,
  incaperPortalSourceLocal,
  incaperSementesCrioulasSource,
  incaperVisitaLinharesSource,
  portaria665Source,
  senarCursosSource,
} from '../portalSources.ts'

export const primeirosPassosGuide: LearningGuide = {
  slug: 'primeiros-passos',
  title: 'Primeiros passos na meliponicultura',
  category: 'Começar',
  summary:
    'O que entender antes de ter sua primeira colônia: diferença da apicultura comum, origem legal das abelhas, ocorrência natural, regras do Espírito Santo e escolha de espécies.',
  tagline: 'O guia inicial para quem quer começar com segurança, sem cair em promessa de “mel fácil” nem em compra irregular.',
  readTime: '9 min',
  audience: 'Quem nunca criou abelhas, professores e escolas que querem abrir um projeto ou moradores que sonham com um meliponário no quintal.',
  status: 'publicado',
  source: iemaAmfSource,
  keyPoints: [
    'Meliponicultura é a criação racional de abelhas nativas sem ferrão (tribo Meliponini); não é a mesma coisa que apicultura com *Apis mellifera*.',
    'No Espírito Santo, ter até **49 colônias por propriedade** dispensa a AMF (Autorização de Manejo de Fauna), mas **não dispensa** origem legal nem a regra da ocorrência natural.',
    'Não se retira ninho da natureza de ocos, terra, muros ou qualquer outra forma de nidificação, salvo as hipóteses legais de resgate.',
    'A compra mais segura para o iniciante é uma colônia de multiplicação, criada em caixa adequada, com origem comprovada e procedimento alinhado ao Iema.',
    'Espécie ameaçada como a **uruçu-capixaba (*Melipona capixaba*, EN)** exige regras ainda mais rigorosas — não é abelha para compra ou retirada informal.',
  ],
  alertTitle: 'Ocorrência natural primeiro: por que “essa abelha é linda, quero levar para minha cidade” dá problema?',
  alertText:
    'No Espírito Santo, a Lei Estadual nº 11.077/2019 (art. 3º) restringe a criação de abelhas sem ferrão à região geográfica de ocorrência natural das espécies. Colônia trazida de fora sofre mais com clima, floração e parasitas locais, espalha manejo inadequado e pode alterar a dinâmica de polinizadores nativos. Antes de comprar, confira a ocorrência da espécie no ES e na sua região e consulte a lista legal.',
  sections: [
    {
      id: 'o-que-e-meliponicultura',
      title: '1. Meliponicultura não é apicultura “sem agulhão”',
      lead: 'As abelhas sem ferrão são um grupo enorme e diversificado, com biologia muito própria.',
      paragraphs: [
        'A meliponicultura é a criação de abelhas da tribo **Meliponini** — as nossas abelhas nativas “sem ferrão”, ou “abelhas indígenas” em muitas culturas brasileiras. Chamamos assim porque têm o **ferrão atrofiado e não funcional para picar**, embora possam se defender mordendo com as mandíbulas, grudando no cabelo ou usando substâncias irritantes em certas espécies.',
        'Na natureza brasileira existem centenas de espécies de Meliponini (uma revisão citada no catálogo fala em cerca de 260; o Incaper informa **40 espécies em 18 gêneros no Espírito Santo**, cerca de 15% da diversidade nacional). O tamanho da colônia varia imensamente: literatura técnica da Embrapa aponta populações que vão de cerca de **100 a até 100 mil operárias**, dependendo da espécie e da idade do ninho.',
        'Apicultura tradicional lida com *Apis mellifera* (abelha africanizada, exótica no Brasil, que tem ferrão funcional). Os favos comerciais de *Apis* são verticais com alvéolos hexagonais de cera; nas meliponíneas, a cria nasce em **discos horizontais ou cachos de células de cerume**, e o mel e o pólen são guardados em **potes redondos de cerume**. Por isso, ferramentas, medicamentos, regras de umidade de mel e técnicas de manejo de *Apis mellifera* não se aplicam automaticamente às abelhas sem ferrão.',
      ],
      bullets: [
        'Cerume: mistura de cera produzida pelas operárias com resinas colhidas em plantas — matéria-prima do ninho.',
        'Batume: material mais rígido e escuro (cerume misturado a barro, fibras ou sementes) usado para vedar frestas e proteger partes do ninho.',
        'Invólucro: camadas de cerume que envolvem a área de cria de muitas espécies, ajudando no isolamento térmico e na defesa.',
      ],
      tip: 'Sem ferrão não significa “sem cuidado”: algumas espécies (como o arapuá, *Trigona spinipes*) são bem mais reativas e irritadas quando mexem na colmeia do que jataí ou mandaçaia.',
    },
    {
      id: 'expectativas-reais',
      title: '2. Expectativa realista: o que uma colônia dá (e o que exige de você)',
      lead: 'Meliponicultura é ótima para polinização, educação e convivência — mas não é renda garantida rápida.',
      paragraphs: [
        'A meliponicultura oferece retornos importantes que não cabem só na balança: **polinização de fruteiras, hortaliças e plantas nativas**, conservação de biodiversidade local, projetos educativos em escolas e comunidades e, claro, a possibilidade de colher mel, pólen ou cerume em menor escala. Porém, a Embrapa destaca que a produção de mel varia muito conforme a espécie, o tamanho do ninho, a disponibilidade de floração e o manejo.',
        'Regra prática de bom senso: **abelha de ninho pequeno produz menos mel que abelha de colônia populosa**. Uma colônia de jataí (*Tetragonisca angustula*), minúscula e mansa, é excelente para observação educativa em quintal e varanda, mas sua colheita de mel é pequena — quem promete dezenas de litros por caixa de jataí não está sendo honesto com você.',
        'Cuidar também exige **disponibilidade o ano inteiro**: acompanhar o entorno floral, manter barreiras contra formigas, revisar estruturas depois de ventos fortes ou chuvas, verificar potes de reserva, controlar entrada de luz/chuva na caixa e evitar pânico ou “remédios caseiros” quando algo parece estranho.',
      ],
      bullets: [
        'Colônia não é pet silencioso nem planta de vaso: é um organismo social vivo que sente fome, calor excessivo, umidade alta e agrotóxicos.',
        'Nem toda colônia sobrevive sem atenção em ano de seca forte ou entressafra: por isso conhecer a flora do seu município importa mais que decorar receitas.',
      ],
    },
    {
      id: 'quatro-origens-legais',
      title: '3. De onde podem vir as suas colônias? As 4 origens previstas na lei',
      lead: 'A Lei 11.077/2019 (art. 6º) e a Resolução CONAMA nº 496/2020 (art. 6º) reconhecem quatro caminhos para formar matrizes — com regras para cada um.',
      paragraphs: [
        'Formar um meliponário não pode significar sair retirando ninhos silvestres. Para o **plantel inicial**, a legislação trabalha com quatro origens formais de colônias matrizes:',
      ],
      bullets: [
        '**Compra em meliponário devidamente autorizado:** o criador adquire colônias de **multiplicação** de criadores regulares (e guarde nota fiscal, recibo ou termo de origem, espécie, data e dados do vendedor). Para o iniciante que quer começar previsível, é o caminho mais direto — desde que você **confirme antes com o Iema** o procedimento exigido no seu caso.',
        '**Recipiente-isca (ninho-armadilha):** um recipiente colocado no ambiente que um enxame em fundação natural escolhe por conta própria para se instalar. Não é uma compra nem um ninho já estabelecido arrancado de uma árvore. Sua instalação e o manejo posterior exigem **checagem prévia com o Iema**, conforme explicado no guia de iscas (existem diferenças entre a dispensa federal da CONAMA 496 e o procedimento estadual publicado pelo Iema).',
        '**Depósito pelo órgão ambiental:** quando uma colônia encontrada em situação especial é entregue oficialmente pelo órgão competente para destinação em um meliponário. Você não decide sozinho levar uma colônia de obra para casa.',
        '**Resgate:** coleta realizada **mediante autorização do órgão ambiental competente** (Lei 11.077/2019, art. 2º) em **áreas de supressão vegetal ou em situação de risco** — por exemplo, uma árvore que vai cair ou já caiu, conforme a regra legal. Não é “resgate” retirar uma colônia saudável do tronco da praça só porque você quer criar!',
      ],
      tip: 'A comercialização de colônias entre criadores só pode ser feita com o que resultar de métodos de multiplicação das próprias matrizes, respeitadas as normas federais (art. 7º da Lei 11.077/2019 e art. 5º da CONAMA 496/2020). Desconfie de quem vende “ninho de mato arrancado hoje”.',
    },
    {
      id: 'ocorrencia-natural-e-onde-consultar',
      title: '4. Ocorrência natural: como saber quais espécies são do seu pedaço do ES?',
      lead: 'Saber que uma espécie “existe no Espírito Santo” não basta: a Lei fala em região geográfica de ocorrência natural.',
      paragraphs: [
        'A revisão científica do Incaper (Teixeira, Oliveira & Tosta) registra **40 espécies em 18 gêneros** para o estado e cita municípios onde cada uma foi registrada na literatura. Já a **Lei Estadual nº 11.077/2019** traz seu próprio Anexo Único com **39 espécies** (com os nomes científicos válidos em 2019 — explicamos as diferenças de nomes e contagens no quadro “39 × 40” do nosso catálogo).',
        'No âmbito federal, a Portaria ICMBio nº 665/2021 instituiu o **Catálogo Nacional de Abelhas-Nativas-Sem-Ferrão**, que reúne **95 espécies com iniciativas de manejo** no Brasil e indica seus estados de ocorrência natural. Importante: esse Catálogo **não** é a lista completa das espécies que existem no Brasil — ele foi montado só com espécies consideradas manejáveis em cativeiro (manejo avançado ou rústico), conforme explica a própria A.B.E.L.H.A.',
        'Para comparar espécies no mapa por UF, a A.B.E.L.H.A. também oferece gratuitamente o **Atlas da Meliponicultura no Brasil**, que mostra 93 espécies e permite escolher se a distribuição considerada vem do Catálogo ICMBio (Portaria 665) ou do Catálogo Moure, alertando que as duas bases **não coincidem totalmente** para algumas espécies.',
      ],
      bullets: [
        'Passo 1: veja no nosso catálogo do ES se a espécie tem ocorrência registrada no estado e **quais municípios** a revisão do Incaper cita.',
        'Passo 2: confira se ela está no **Anexo Único da Lei 11.077/2019** (lembrando as atualizações de nome científico explicadas na nossa seção 39 × 40).',
        'Passo 3: consulte o **Atlas A.B.E.L.H.A. / Catálogo ICMBio (Portaria 665/2021)** como referência federal adicional — e o **escritório local do Incaper** ou o **Iema** para confirmar a situação da sua região e do Anexo legal.',
      ],
      tip: 'Registro bibliográfico em municípios vizinhos não é garantia de que um enxame daquela espécie vive hoje na sua rua — é uma pista forte de histórico de ocorrência, que deve ser confirmada em campo ou com técnico.',
    },
    {
      id: 'especies-no-es-e-ameacadas',
      title: '5. Espécies tradicionais de criação no ES — e o alerta da uruçu-capixaba',
      lead: 'Comece por espécies nativas com tradição de manejo estudado, não pelas mais raras.',
      paragraphs: [
        'A página institucional do Incaper sobre apicultura e meliponicultura menciona, entre as espécies criadas no estado, a **jataí (*Tetragonisca angustula*)**, a **uruçu-amarela (*Melipona mondury*)**, a **mandaçaia (*Melipona quadrifasciata*)** e a **mandaguari-amarela (*Scaptotrigona postica*)**, além de referências à **uruçu-capixaba** em contexto de conservação. Em notícia oficial de abril de 2025, a própria **Estação das Abelhas do Incaper, em Linhares**, relata atividades com grupos e produtores trabalhando com **jataí, mandaguari (amarela e preta) e uruçu-amarela**.',
        'Essas referências são ótimas **sugestões de estudo inicial**: são espécies que o instituto de pesquisa e extensão capixaba acompanha de perto. Mesmo assim, lembre-se de que “tradicionais de manejo” não dispensa checar a ocorrência natural na sua região e a adaptação de cada espécie ao ambiente (uma espécie de mata úmida não rende o mesmo num muro quente de pedra seca).',
      ],
      bullets: [
        '**Jataí:** muito pequena (~4–5 mm na literatura técnica), mansa e excelente para aprender observação, embora produza pouco mel.',
        '**Uruçu-amarela e mandaçaia:** espécies maiores do gênero *Melipona*, tradicionais na cultura e na criação — colônias exigem caixas e manejo compatíveis com o porte.',
        '**Mandaguari (amarela e preta):** bastante usada em projetos de extensão capixaba; exige atenção a barreiras de entrada e higiene.',
        '**Uruçu-capixaba (*Melipona capixaba*) — ATENÇÃO:** endêmica das montanhas do Espírito Santo (aproximadamente **800 a 1.200 m de altitude**, especialmente associada a Domingos Martins e região serrana) e listada como **Em perigo (EN)** de extinção. O art. 16 da Lei 11.077/2019 exige, para criação comercial de espécie ameaçada, **projeto de conservação supervisionado por pesquisador de instituição científica** e a doação/reintrodução anual de **no mínimo 10% das colônias resultantes de multiplicação** na área de ocorrência natural, tudo apresentado no pedido de AMF.',
      ],
      tip: 'A Portaria MMA nº 148/2022 inclui *Melipona capixaba* como Em perigo (EN) na Lista Nacional de Fauna Ameaçada. Admirar essa abelha ajudando a preservar a mata de montanha vale muito mais que tê-la numa caixa sem respaldo científico.',
    },
    {
      id: 'regras-do-espirito-santo',
      title: '6. O que o Espírito Santo exige hoje? Até 49 colônias, identificação e município',
      lead: 'Dispensa de AMF é só uma parte da lei — ela não “libera geral” as outras obrigações.',
      paragraphs: [
        'Pelo **art. 9º e seu parágrafo único da Lei 11.077/2019** (e confirmado no site oficial do Iema), o criador com **até 49 colônias por propriedade** está **dispensado da solicitação da AMF** (Autorização de Manejo de Fauna), independentemente do número de espécies. Acima disso — a partir de **50 colônias** — passa a exigir AMF junto ao Iema: na tabela do site do órgão, **Classe I (meliponário comercial de pequeno porte)** reúne de **50 a 500** colmeias e **Classe II (grande porte)** de **501 ou mais** (na lei, pequeno porte aparece de 50 a 500 e grande porte acima de 500).',
        'Quando o processo de AMF é necessário (ou requerido voluntariamente por um “novo meliponicultor”, conforme orientação do site), a página do Iema lista etapas como inscrição no **CTF/APP do Ibama**, cadastro no **Acesso Cidadão do ES**, **CNDA** (Certidão Negativa de Débitos Ambientais), Declaração de Plantel Pré-existente quando não há comprovante válido de origem, pagamento de DUA/taxa e formulário de requerimento junto à **Declaração de Dispensa de Licenciamento Ambiental** (a meliponicultura é dispensada de licenciamento pela IN Iema nº 001-N/2023, mas **dispensa de licenciamento ≠ dispensa automática de AMF**).',
      ],
      bullets: [
        '**Origem legal e documentos:** guarde recibo/nota/termo de compra e origem de cada colônia; toda colônia do meliponário deve ter **identificação individual** (art. 14 da Lei ES).',
        '**Onde pode instalar:** é permitido criar em zona urbana ou rural, **respeitando o plano diretor e o zoneamento municipal** (art. 4º). Em processos estaduais, normas do Iema (IN nº 001-N/2023) também referenciam manifestação/declaração municipal sobre o zoneamento — vale perguntar à secretaria de meio ambiente da sua prefeitura.',
        '**Atenção à frase do site do Iema para “novos meliponicultores”:** a página diz que quem é novo na atividade pode solicitar AMF mesmo com até 49 colmeias, e só pode adquirir novas colmeias **posteriormente à obtenção dessa autorização**. Como essa redação administrativa é mais rígida em detalhes que a simples dispensa da lei, confirme com o Iema antes de comprar sua primeira colônia (e-mail e telefone oficiais estão logo abaixo).',
        '**Produtos e sanitário:** colher e comercializar mel/subprodutos é isento de AMF (art. 15), **mas não isento de normas sanitárias** federais, estaduais e municipais (nem de exigências da IN 001-N sobre higiene e disposição adequada de resíduos).',
        '**Fim de ciclo ou transporte:** o encerramento de um meliponário exige comunicação prévia ao órgão ambiental com prazo de 90 dias e destinação autorizada das colônias (art. 18). Transporte entre estados e para outras regiões exige checar autorizações dos órgãos ambientais envolvidos, conforme o capítulo de legislação da Embrapa (2024).',
      ],
      tip: 'Anote na agenda: se o seu meliponário ultrapassar 49 colônias ou começar a vender colônias, procure imediatamente a página vigente do Iema — nunca confie só em relatos de grupo de WhatsApp.',
    },
  ],
  stepsTitle: 'Seu plano em 6 passos para começar sem pressa',
  steps: [
    {
      title: 'Defina o seu objetivo com honestidade',
      detail: 'Quer polinizar a horta, fazer educação ambiental na escola, observar biodiversidade ou produzir mel? O objetivo define o tamanho do meliponário e as espécies a estudar.',
    },
    {
      title: 'Estude a ocorrência natural e o seu município',
      detail: 'Consulte as espécies do ES na revisão do Incaper, a Lei 11.077/2019 e os mapas do ICMBio/Atlas A.B.E.L.H.A. Confira também o zoneamento do plano diretor do seu município.',
    },
    {
      title: 'Observe a flora e o microclima do lugar',
      detail: 'Antes de trazer uma colônia, veja quantas plantas oferecem pólen e néctar em diferentes épocas, onde bate sol da manhã e se há risco de pulverização de inseticidas.',
    },
    {
      title: 'Converse com o Incaper local e tire dúvidas no Iema',
      detail: 'Agende uma visita ou orientação na Estação das Abelhas (Linhares) ou com o escritório local do Incaper e confirme com o Iema os documentos necessários para o seu caso específico.',
    },
    {
      title: 'Adquira poucas colônias, legais e com origem',
      detail: 'Comece com uma ou duas colônias já bem estabelecidas em caixa racional adequada, obtidas em meliponário com origem comprovada (e com autorização do Iema quando exigida pelo fluxo estadual).',
    },
    {
      title: 'Mantenha identificação e caderno próprio de manejo',
      detail: 'Identifique cada caixa (número, espécie, origem/data de entrada), faça revisões planejadas e não multiplique nem divida mais do que você consegue acompanhar bem.',
    },
  ],
  checklistTitle: 'Checklist: estou pronto para trazer minha primeira colônia?',
  checklist: [
    'Escolhi uma espécie com ocorrência natural confirmada para a minha região e prevista na Lei 11.077/2019 (Anexo Único).',
    'Evitei espécies ameaçadas (como a uruçu-capixaba) ou qualquer negociação sem projeto ambiental específico.',
    'Tenho local definido para as caixas (cavaletes elevados, proteção de chuva e sol forte, flores por perto e segurança contra formigas).',
    'Verifiquei com a prefeitura / plano diretor se o meu lote ou bairro permite a atividade.',
    'Consultei a página atualizada do Iema e alinhei o procedimento de compra/instalação das colônias matrizes.',
    'Só vou fechar compra com fornecedor regular (meliponário autorizado quando exigido) e origem documentada.',
    'Já separei caixa/estrutura extra e equipamentos básicos, e sei que não vou dividir colônia fraca.',
    'Assisti aos vídeos do Curso Embrapa/A.B.E.L.H.A. e sei que produção de mel varia muito.',
  ],
  faq: [
    {
      question: 'Até 49 colônias pode fazer tudo sem falar com ninguém?',
      answer:
        'Não. A dispensa é da AMF (autorização de manejo de fauna). Continuam valendo ocorrência natural da espécie, proibição de retirar ninho da natureza (art. 6º), identificação das colônias (art. 14), respeito ao plano diretor municipal (art. 4º), normas sanitárias para produtos (art. 15) e o alinhamento com o Iema sobre anuência para recipientes-isca e compra inicial quando aplicável.',
    },
    {
      question: 'Encontrei uma colmeia de abelhas sem ferrão na fresta do meu muro. Posso tirá-la e colocar numa caixa?',
      answer:
        'Não retirar ninhos estabelecidos de ocos de pau, terra, muros ou outra forma de nidificação na natureza é a regra expressa do art. 6º, parágrafo único, da Lei 11.077/2019 (as exceções são casos específicos de resgate — como queda de árvore ou supressão em áreas licenciadas — e precisam de autorização do órgão ambiental). Se o ninho está na sua parede e oferece perigo real, ligue primeiro para o órgão ambiental ou Bombeiros/órgão orientado para avaliar destino legal (como resgate autorizado ou depósito oficial).',
    },
    {
      question: 'Posso comprar uma colônia de uruçu-capixaba para ajudar a espécie a não acabar?',
      answer:
        'Somente dentro do marco legal: *Melipona capixaba* é Em perigo (EN). Pelo art. 16 da Lei 11.077/2019, a criação comercial de espécies ameaçadas exige AMF com projeto de conservação supervisionado por pesquisador e reintrodução/doação anual mínima de 10% das colônias resultantes de multiplicação na área de ocorrência natural. Para a maioria dos moradores, a melhor forma de ajudar a uruçu-capixaba é apoiar a conservação da Mata Atlântica serrana, divulgar informação correta e aprender a espécie sem tirá-la de seu habitat.',
    },
    {
      question: 'Posso trazer uma colônia de outro estado para o Espírito Santo?',
      answer:
        'Na prática, não é uma escolha livre. A Lei ES (art. 3º, §3º) impede transporte, multiplicação e comercialização de colônias (e produtos) fora da ocorrência natural da espécie, e o capítulo de legislação da Embrapa (2024) explica que transporte entre estados exige atenção às autorizações dos órgãos ambientais de origem e destino. Começar com espécie nativa da região evita risco legal e ambiental.',
    },
    {
      question: 'Abelha sem ferrão ferroa se encostar em criança ou visitante?',
      answer:
        'Elas não têm ferrão funcional para ferroar, mas não são bonecas! Quando perturbadas, operárias podem morder com as mandíbulas, entrar no cabelo e incomodar nariz, boca e olhos — comportamento particularmente irritante em arapuá (*Trigona spinipes*). Escolha espécies mansas como jataí para ambientes com circulação de pessoas e posicione a entrada longe de janelas, varandas de uso intenso ou passagem direta.',
    },
    {
      question: 'Onde encontro cursos presenciais ou práticos capixabas?',
      answer:
        'No ES, o Incaper desenvolve ações de extensão e visitas técnicas na Estação das Abelhas, na Fazenda Experimental de Linhares (UEPA). O agendamento pode ser feito pelos escritórios locais do Incaper (agenda oficial em incaper.es.gov.br/agenda-de-contatos) ou pelos contatos indicados nas publicações oficiais de apicultura e meliponicultura do Incaper. Online, há a cartilha gratuita A.B.E.L.H.A./Senar/Embrapa Meio Ambiente (2023) e os cursos da plataforma Senar Play.',
    },
  ],
  videoIds: ['_YkMgucy6Dg', 'gWfMj0pHLcY'],
  sources: [
    iemaAmfSource,
    law2019Source,
    iemaPageSource,
    conama496Source,
    portaria665Source,
    atlasAbelhaSource,
    fichas60AbelhaSource,
    embrapaLegislacao2024Source,
    embrapa2017Source,
    incaperPortalSourceLocal,
    incaperVisitaLinharesSource,
    incaperAgroecologiaSource,
    incaperContatosSource,
    incaperSementesCrioulasSource,
    panInsectosSource,
    cartilhaSenar2023Source,
    senarCursosSource,
  ],
  relatedLinks: [
    { label: 'Ver as 40 espécies citadas para o ES', path: '/conheca-as-abelhas' },
    { label: 'Por que a Lei fala em 39 e a ciência em 40?', path: '/conheca-as-abelhas#lei-vs-revisao' },
    { label: 'Agendar/achar o Incaper mais perto de você', path: '/contato' },
  ],
}
