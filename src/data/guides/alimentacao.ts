import type { LearningGuide } from '../../types'
import { abelhaLimaoGenusSource, law2019Source } from '../beeSpeciesData.ts'
import { embrapa2017Source, ispnMelSource } from '../portalSources.ts'
import { sharedGuideSources } from '../plantGuides.ts'

export const alimentacaoGuide: LearningGuide = {
  slug: 'alimentacao',
  title: 'Alimentação das abelhas sem ferrão',
  category: 'Manejo',
  summary:
    'Néctar, pólen e resinas na dieta real: o que cada recurso faz, quando a alimentação complementar é necessária e os cuidados para não contaminar o ninho nem atrair ladras.',
  tagline: 'Flores primeiro: nenhum alimentador substitui uma paisagem com diversidade de plantas florescendo em diferentes épocas.',
  readTime: '8 min',
  audience: 'Meliponicultores iniciantes e curiosos que querem saber por que suas colônias perdem peso na seca e como ajudar com segurança.',
  status: 'publicado',
  source: embrapa2017Source,
  alertTitle: 'Doce exposto e alimento errado atraem ladras e destroem potes de cria',
  alertText:
    'Nunca ofereça leite, refrigerante, achocolatados ou mel industrializado de origem duvidosa às abelhas sem ferrão: não são alimento natural delas e fermentam rápido com alto risco de contaminação. Além disso, alimentação externa com muito açúcar e pouco controle atrai formigas, operárias de outras colônias e cleptoparasitas — inclusive as abelhas-limão (*Lestrimelitta*), gênero cleptoparasita documentado para o Espírito Santo que saqueia mel e pólen de ninhos alheios.',
  keyPoints: [
    '**Néctar** fornece energia (açúcares) e origina o mel; **pólen** fornece proteínas, lipídeos e vitaminas para criar larvas; **resina** é matéria-prima para construção e vedação (cerume/própolis), não “combustível” principal.',
    'O alimento é estocado em **potes de cerume** (tanto mel quanto pólen) — e não nos favos hexagonais verticais de cera da abelha-do-mel.',
    'Só complemente alimento quando houver **motivo real** (reserva baixa, entressafra/florada muito fraca) avaliado na revisão — não por rotina.',
    'Não invente proporção de xarope universal: siga **métodos e preparações da meliponicultura** nas fontes oficiais deste guia, com utensílios limpos e proteção contra formigas.',
    'Derramar doce fora da caixa é perigoso: atrai formigas, **abelhas ladras** e cleptoparasitas como as **abelhas-limão (*Lestrimelitta*)**, citadas para o Espírito Santo.',
  ],
  sections: [
    {
      id: 'o-que-comem',
      title: '1. O que as abelhas comem de verdade? Os três grandes recursos',
      lead: 'Quando alguém diz “dar comida para abelha” pensando só em açúcar, esquece metade da dieta — a parte que forma larvas.',
      paragraphs: [
        'Toda colônia social sem ferrão precisa de um fluxo constante de recursos da paisagem. Na base biológica explicada pela A.B.E.L.H.A. e pela literatura técnica, o ponto de partida é a distinção entre funções energéticas, funções de construção e crescimento das larvas:',
      ],
      bullets: [
        '**Néctar (energia e mel):** líquido açucarado produzido por glândulas chamadas nectaríferas nas flores (ou por glândulas extraflorais em certas plantas). As abelhas o coletam, processam com secreções das suas glândulas e armazenam em potes de cerume — é o estoque de energia que vira **mel**.',
        '**Pólen (proteínas e nutrientes de cria):** as abelhas coletam grãos de pólen nas flores e formam pequenas cargas compactas nas pernas, transportadas ao ninho e estocadas em potes próprios. O pólen fornece **proteínas, lipídeos (gorduras), vitaminas e sais minerais** para o desenvolvimento das larvas — tema do vídeo oficial “Alimentação proteica das abelhas sem ferrão” (11:22).',
        '**Resinas vegetais (construção e proteção):** substâncias coletadas de brotos e partes de muitas plantas são misturadas à cera produzida pelas próprias abelhas formando o **cerume** (usado em células de cria, potes e invólucros) e auxiliam na formação de materiais resinosos de vedação e proteção, como batume e própolis. Sem diversidade de plantas com resinas, faltam recursos de obra para o ninho!',
      ],
      tip: 'Por isso “encher a colônia só de calda de açúcar” não produz boa cria: colônia energizada com açúcar mas sem pólen reduz a capacidade de alimentar larvas e fica fraca.',
    },
    {
      id: 'potes-e-provisao-em-massa',
      title: '2. Potes de cerume e provisão em massa: como a colônia guarda e oferece alimento',
      lead: 'A abelha sem ferrão organiza a comida no ninho de um jeito bem diferente da Apis mellifera.',
      paragraphs: [
        'Nas meliponíneas, tanto mel quanto pólen são guardados em **potes construídos com cerume** — recipientes de formato esférico ou ligeiramente oval, fechados pelas próprias abelhas quando maturos, e não em favos verticais hexagonais com tampa de cera como os de *Apis mellifera*. A localização exata dos potes em relação às células de cria varia conforme a espécie e o gênero.',
        'E como a larva recebe alimento? Pelo processo conhecido na ciência como **provisão em massa**, descrito no Manual Tecnológico do ISPN (2012): uma célula nova é construída; operárias depositam ali uma porção de alimento (mistura com açúcares/mel, pólen e secreções); a rainha coloca o ovo dentro dessa célula; e logo depois **a célula é fechada (oprimentada)**. A larva se desenvolve ali, consumindo a provisão que recebeu até se transformar em adulto — um ciclo estimado pelo manual em cerca de **40 a 45 dias do ovo ao adulto, variando conforme a espécie**.',
        'Na *Apis mellifera*, as operárias costumam alimentar as larvas de forma progressiva (abrem a célula e oferecem alimento várias vezes). Nas abelhas sem ferrão, o pacote alimentar vai **lacrado junto com o ovo** — mais uma razão biológica de respeitar os discos e cachos de cria sem destruí-los em revisões desnecessárias.',
      ],
      tip: 'Material de manejo usa termos como “cria verde” para as fases iniciais e “cria madura” (ou nascente) para as fases mais próximas da emergência (pré-pupas/pupas). Reconhecer as fases ajuda a planejar divisões só quando há cria equilibrada.',
    },
    {
      id: 'paisagem-e-flores',
      title: '3. Flores na paisagem vêm antes de qualquer pote alimentador',
      lead: 'Por que colônias bem alimentadas em caixas de plástico “rico” podem morrer num quintal pobre em flores.',
      paragraphs: [
        'Uma pesquisa divulgada pela Embrapa Meio Ambiente resume em uma frase a realidade capixaba e brasileira: **enriquecer a oferta de flores é fundamental para o sucesso da atividade**. A colônia forrageia nas redondezas — num raio de centenas de metros, variando por espécie e disponibilidade — e depende de plantas florescendo não só na estação mais bonita do ano, mas também nos períodos de transição, seca ou frio.',
        'O nosso guia **Plantas para abelhas** reúne **15 fichas** com fontes científicas próprias separando o que cada planta oferece (néctar, pólen ou óleo floral), para quem é indicada e em que espaço cabe (vaso, horta, quintal ou sistemas agroflorestais). E oferecemos também as **47 plantas registradas como visitadas pela jataí** numa propriedade de horticultura orgânica em Santa Maria de Jetibá (Ferreira et al., 2020) — lembrando que é um **estudo local de visitação**, não um calendário nacional.',
      ],
      bullets: [
        '**Fruteiras nativas ricas em pólen:** pitanga, goiaba e jabuticaba são apontadas pela literatura citada pela Embrapa como muito atrativas sobretudo pelo **pólen** (além de produzir frutos úteis à família!).',
        '**Horta que ajuda de verdade:** coentro, salsa, rúcula e manjericão podem florescer em canteiros pequenos ou vasos. Estudo citado pela Embrapa sugere deixar parte de coentro e rúcula florescer, em vez de colher tudo antes de abrir flor.',
        '**A verdade da acerola (e do murici):** acerola e murici são famosas, mas oferecem sobretudo **óleo floral e pólen** — o néctar delas é muito escasso. Por isso têm pouca importância como fonte de néctar/mel, ainda que sejam importantes para abelhas especializadas na coleta de óleo floral (abelhas solitárias que usam óleo na criação das próprias larvas)!',
        '**Consórcios e rotação:** girassol e trigo mourisco, com flores que aparecem em ciclos relativamente conhecidos (pesquisa de CIIC/Embrapa cita girassol florescendo cerca de 40 dias após semeadura no local estudado), podem entrar em planejamentos de área maior — sempre lendo as ressalvas e os dados específicos de cada ficha.',
      ],
      tip: 'Respeite insetos polinizadores de todas as formas: abelhas sem ferrão visitam plantas junto com mamangavas, abelhas solitárias, borboletas e até a abelha africanizada (*Apis mellifera*) — competição por flores também existe quando a paisagem é pobre.',
    },
    {
      id: 'quando-suplementar',
      title: '4. Alimentação suplementar: quando é necessária e por que falta de pólen não se resolve com açúcar',
      lead: 'Oferecer xarope o ano todo deixa a colônia preguiçosa na procura floral — e pode até bagunçar a microbiota interna dela.',
      paragraphs: [
        'A alimentação suplementar (complementação artificial) deve ser usada como **ferramenta de socorro ou apoio pontual**, decidida após verificar a quantidade de reservas nos potes durante a revisão.',
        'Situações típicas em que ela é considerada na prática de manejo: **entressafra prolongada** sem flores e com potes de reservas ficando vazios; período imediatamente posterior a **divisão, transferência de isca ou mudança de colônia** em que grande parte do estoque ficou na colônia mãe ou ficou perdida na montagem; e apoio em colônias pequenas recém-estabelecidas que ainda não conseguem sustentar uma grande demanda de área. Nunca alimente por tabela fixa (“dar uma colher por dia para cada caixa”) sem olhar o que já existe lá dentro!',
        'E atenção a um erro clássico: oferecer **pólen artificial caseiro misturado no “olhômetro”** pode contaminar com pólen de fonte suja/fermentada ou causar desequilíbrio nutricional, enquanto oferecer **muito mel/solução açucarada** atrai insetos ladrões e fermenta rápido com o calor. Se for complementar pólen ou proteína, use produtos/protocolos com orientação especializada — o vídeo *“Alimentação proteica das abelhas sem ferrão”* explica os fundamentos biológicos e o vídeo *“Como alimentar suas colônias de abelhas sem ferrão?”* mostra procedimentos práticos.',
      ],
      bullets: [
        '**Não passe dose de receita da internet aplicada às cegas:** receitas de xarope mudam radicalmente de proporção e higiene nos vídeos caseiros. Assista aos vídeos oficiais da série *Saiba mais* deste guia e à cartilha oficial de instalação/manejo, e converse com técnico do Incaper para a sua espécie e condição climática.',
        '**Nunca ofereça produtos estranhos à biologia delas:** leite, leite condensado, refrigerante, suco industrializado com conservantes/corantes, néctar de marketing com aromatizantes, fermento cru jogado no ninho ou água parada com sabão. Esses produtos podem gerar disbacteriose e mortandade de larvas.',
        '**Mel de origem desconhecida = risco sanitário:** não ofereça mel industrializado misturado de fonte duvidosa nem mel de outra colônia sem higienização/controle, pois pode veicular patógenos, parasitas ou contaminantes ambientais de agrotóxicos.',
      ],
    },
    {
      id: 'como-oferecer-e-alimentacao-externa',
      title: '5. Como oferecer sem causar afogamento, formigas nem brigas de ladras',
      lead: 'O método importa tanto quanto a receita: alimentação aberta desajeitada transforma o quintal em briga geral.',
      paragraphs: [
        'Na prática técnica demonstrada pela A.B.E.L.H.A. e pela Embrapa, os alimentadores usados na meliponicultura são projetados para que as abelhas tenham **acesso ao alimento com segurança** (geralmente dentro da colônia, na câmara própria do módulo alimentador/caixa de alimentação, ou em estruturas específicas quando se usa alimentação externa monitorada). O objetivo é que **pousem sem afundar no líquido** (por isso os suportes e espaços vazios pequenos ou superfícies adequadas do alimentador fazem toda a diferença!) e sem contaminar as larvas.',
      ],
      bullets: [
        '**Higiene antes de tudo:** lave e seque alimentadores e bicos/bandejas antes de cada uso. Resto de xarope fermentado de 15 dias atrás colado no fundo do potinho traz bactérias e mofos para a colônia.',
        '**Derramamento zero:** não deixe calda escorrendo pelas paredes da caixa, infiltrando nas células de cria ou caindo na terra ao redor do cavalete. Limpe imediatamente qualquer gota externa com pano limpo.',
        '**Barreira de formigas em volta do alimento:** se o seu alimentador é abastecido na parte de cima do ninho, mantenha as barreiras externas dos cavaletes funcionando e impeça contato das formigas com a superfície líquida.',
        '**Alimentação externa (em bandejas abertas fora das colônias) é técnica avançada, não brincadeira de quintal:** o vídeo oficial “Alimentação externa de abelhas sem ferrão” (10:30) mostra o tema. Pode ser útil em estudos ou criatórios específicos monitorados, mas num quintal pequeno oferece alimento aberto para TODAS as colônias da vizinhança, cria disputas entre espécies, desperdiça alimento com formigas e vespas/moscas e pode atrair **abelhas-limão (*Lestrimelitta*)** — cuja estratégia natural é saquear provisões de outras colônias (e que têm ocorrência citada no ES em trabalhos compilados pela revisão do Incaper).',
      ],
      tip: 'Regra de bolso: a colônia precisa sair para forragear! Colônias recebendo excesso de xarope ficam “saturadas” e as forrageiras reduzem as visitas às flores do pomar.',
    },
    {
      id: 'agua-e-microclima',
      title: '6. E a água? Qual o papel da água na vida da colônia',
      lead: 'Assim como nós, as abelhas também precisam de água — para o metabolismo e para o equilíbrio do ambiente interno do ninho.',
      paragraphs: [
        'As abelhas utilizam água na diluição de alimentos, no metabolismo e na regulação térmica/umidade do ninho em épocas quentes. Em muitas paisagens urbanas e áreas de pastagem limpa, água limpa e acessível falta mais do que se imagina — elas acabam indo beber em poças sujas, ar-condicionado com água contaminada ou bordas de piscinas.',
        'O perigo maior nessas bordas duras (piscina, tanque, bebedouro liso de metal ou cerâmica) é **se afogarem** ao pousar para beber e tentarem voltar a voar encharcadas. Se colocar um bebedouro de apoio perto das colmeias:',
      ],
      bullets: [
        'Coloque **pedras pequenas, areia grossa ou objetos flutuantes seguros e limpos** ocupando parte da superfície para servirem de ilhas de pouso secas — sempre mantendo parte d’água acessível nos intervalos.',
        'Mantenha o ponto num lugar levemente sombreado, a uma distância moderada das caixas (para não atrair aglomeradas em cima da entrada nem criar umidade nas paredes do ninho) e troque a água regularmente para **não criar criadouro de mosquito da dengue**.',
      ],
    },
  ],
  stepsTitle: 'Rotina de 5 passos para decidir e executar uma complementação segura',
  steps: [
    {
      title: 'Olhe a paisagem antes de olhar a colher',
      detail: 'Veja se há flores abrindo ao redor na semana atual e como as operárias estão trazendo pólen (pernas com cargas de pólen chegando à entrada costumam ser sinal visual de forrageamento proteico).',
    },
    {
      title: 'Avalie os potes na revisão programada',
      detail: 'Na revisão periódica, confira o volume de potes de mel (energia) e pólen estocado. Só considere complementar se estiverem escassos de forma relevante para o estágio da colônia.',
    },
    {
      title: 'Escolha método e alimentador adequados (sem receita inventada)',
      detail: 'Siga a preparação e o formato de oferta descritos nas orientações oficiais de manejo (vídeos deste guia e cartilha técnica) adequados à sua espécie, evitando receitas caseiras improvisadas.',
    },
    {
      title: 'Coloque com higiene, vedação e barreira contra formigas',
      detail: 'Use utensílio limpo e seco, feche bem o alimentador/tampa para minimizar cheiro de doce livre na paisagem e não deixe líquido espirrado fora da caixa.',
    },
    {
      title: 'Monitore consumo e recolha quando pararem de consumir',
      detail: 'Não deixe alimento antigo fermentando por semanas. Quando a floração local melhorar e a colônia voltar a encher os potes naturalmente, suspenda a suplementação.',
    },
  ],
  checklistTitle: 'Checklist de segurança na alimentação das colônias',
  checklist: [
    'Tenho plantas na vizinhança que oferecem néctar e outras que oferecem pólen em diferentes épocas (e não confio só em acerola para néctar!).',
    'Só complemento com alimento quando vi na revisão que as reservas estão baixas ou na condição técnica específica.',
    'Alimentadores, copos e bicos estão lavados e secos, sem crosta velha.',
    'O alimento oferecido não usa leite, refrigerante, água suja nem mel cru de origem desconhecida.',
    'Evito alimentação externa aberta e indiscriminada no quintal (risco de formigas, brigas e abelhas-limão/ladras).',
    'Se tenho bebedouro de água para as abelhas, tem pedras/flutuantes para pouso e troco água para não criar mosquito.',
  ],
  faq: [
    {
      question: 'Açúcar refinado branco é “veneno puro” ou pode usar?',
      answer:
        'Essa discussão vem de comparar mal a nutrição de *Apis mellifera* com a das abelhas nativas. O que importa não é uma vilania absoluta do açúcar comum, mas usar preparação técnica adequada à meliponicultura, higiene correta e somente quando indicado por protocolo de referência (como nos vídeos e publicações oficiais indicados aqui). Nunca improvise com fermentos, aromatizantes, doces prontos com corante nem mel cru contaminado.',
    },
    {
      question: 'Posso pegar pólen que sobrou de outra caixa de jataí para alimentar minha mandaguari?',
      answer:
        'Cuidado com misturar materiais de diferentes colônias ou espécies sem higienização/controle: pólen é altamente perecível, úmido e rico em proteínas, o que favorece mofo e bactérias se armazenado sem técnica adequada. Se houver excess real de pólen armazenado, preserve conforme métodos de conservação de pólen de referência técnica (não deixar pote aberto em geladeira úmida de alimentos humanos por meses!).',
    },
    {
      question: 'Se eu plantar só coentro e salsa na horta já resolvo a comida das abelhas?',
      answer:
        'Ajuda muito e é um ótimo começo para vaso ou canteiro pequeno — o próprio portal recomenda deixar parte florescer! Mas nenhum tempero sozinho cobre o ano inteiro: o ideal é combinar hortaliças que florescem rápido com fruteiras nativas (como pitanga/jabuticaba/goiabeira — ricas em pólen — e outras específicas do nosso guia) e preservar árvores nativas da vizinhança.',
    },
    {
      question: 'Minhas abelhas estão agitadas e brigando na entrada depois que coloquei alimento. Por quê?',
      answer:
        'Sinal clássico de que abelhas forasteiras sentiram cheiro de doce e estão tentando invadir a colônia para roubar o alimento (ladroeira/cleptoparasitismo). Verifique se há vazamento, potes abertos por perto ou cheiro saindo pela tampa mal encaixada, faça limpeza rápida da área externa, feche bem a tampa e não ofereça alimento aberto externo. Se o ataque for muito pesado e sua colônia for fraca, procure apoio imediato de técnico/criador experiente.',
    },
  ],
  videoIds: ['Umb66K4E9vE', 'aJCTQINQnFM', 'CvKulN5UAWQ'],
  sources: [
    embrapa2017Source,
    ispnMelSource,
    sharedGuideSources.foodSource,
    sharedGuideSources.embrapaFloresSource,
    sharedGuideSources.jataiStudySource,
    law2019Source,
    abelhaLimaoGenusSource,
  ],
  relatedLinks: [
    { label: 'Escolher plantas com pólen, néctar e óleo floral', path: '/plantas-para-abelhas' },
    { label: 'Artigo: um jardim que floresce em épocas diferentes', path: '/artigos/jardins-polinizadores' },
    { label: 'Manejo responsável e revisões mensais', path: '/meliponicultura/manejo-responsavel' },
    { label: 'O que comem as abelhas na ficha de espécies', path: '/conheca-as-abelhas' },
  ],
}
