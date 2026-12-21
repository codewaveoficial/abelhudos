import type { LearningGuide } from '../../types'
import { law2019Source, iemaPageSource, abelhaLimaoGenusSource } from '../beeSpeciesData.ts'
import {
  conama496Source,
  embrapa2017Source,
  embrapaLegislacao2024Source,
  ispnMelSource,
  iemaAmfSource,
} from '../portalSources.ts'

export const manejoGuide: LearningGuide = {
  slug: 'manejo-responsavel',
  title: 'Manejo responsável o ano todo',
  category: 'Manejo',
  summary:
    'Revisão mensal sem violência, higiene e inimigos naturais, divisão só de colônias fortes, limites legais da multiplicação e colheita de mel higiênica e consciente.',
  tagline: 'Manejar é prevenir problemas no ritmo da colônia e da natureza — não dominar a caixa como se fosse uma máquina.',
  readTime: '9 min',
  audience: 'Quem já tem (ou está prestes a ter) colônias em caixa racional e quer adotar rotinas seguras de revisão, manejo, multiplicação e colheita.',
  status: 'publicado',
  source: embrapa2017Source,
  keyPoints: [
    'Revisão de referência: em geral **a cada 30 dias (ou em intervalo menor se necessário)**, conforme clima, espécie e condição do ninho — sempre **rápida, limpa e em dia seco**, nunca por curiosidade o tempo todo.',
    'O que conferir na caixa: **cria e presença da rainha/atividade normal, reservas de alimento, excesso de batume ou favos mofados, lixo e inimigos naturais**.',
    'Multiplicação/divisão é feita **apenas com colônias fortes**, respeitando a arquitetura da espécie — nunca para arrancar rendimento de ninho magro.',
    'Mel de abelha sem ferrão tem **mais água natural (tipicamente 25% a 35% de umidade)** e fermenta fácil: colha só excedente, higienicamente, sem misturar cria.',
    'Comercializar colônias só se pode com resultado de **multiplicação das próprias matrizes** — e colônias fora da ocorrência natural têm restrições legais no ES.',
  ],
  alertTitle: 'Mel não substitui a vida da colônia — e mel úmido fermente fácil',
  alertText:
    'Colher tudo porque “a caixa estava linda” é o caminho mais comum de perder colônias na estação seguinte. A reserva de alimento pertence à colônia primeiro. E a regra de “mel bom tem menos de 20% de umidade” é norma para mel de Apis mellifera — o mel de abelhas sem ferrão tem tipicamente entre 25% e 35% de umidade natural (Manual ISPN, 2012), sendo fluido e levemente fermentado de sabor próprio; o problema não é a fermentação natural delicada, mas a fermentação explosiva causada por colheita de pote aberto/imaturo, ferramentas molhadas ou armazenamento mal higienizado.',
  sections: [
    {
      id: 'ritmo-da-revisao',
      title: '1. Revisão de rotina: frequência, horário e maneiras certas',
      lead: 'Abrir a caixa custa energia para as abelhas: elas precisam consertar cerume, recuperar temperatura e reorganizar os potes.',
      paragraphs: [
        'Em publicações técnicas de manejo como a da Embrapa Meio-Norte (2017), a orientação para revisão geral é de realizar em geral **a cada 30 dias — ou em intervalo menor se houver necessidade**, como suspeita de invasão de formigas, colônia recém-instalada ou comportamento incomum à entrada.',
        'Trate esse número como **referência de planejamento**, não como ordem militar universal para todas as 40 espécies do Espírito Santo! Colônias muito pequenas (como mirins/lambe-olhos de apenas ~2 mm) têm microambiente muito sensível à abertura frequente; já outras espécies maiores toleram revisões clássicas melhor, exigindo também maior cuidado com a defesa.',
        'Escolha para a abertura um dia **seco, com boa luminosidade, sem chuva, sem vento frio e sem sol muito forte esquentando o ninho descoberto**. Faça tudo com calma e objetivo: abrir tampa/módulos, observar de forma limpa e rápida, fazer o pequeno ajuste necessário e fechar deixando a caixa bem vedada.',
      ],
      bullets: [
        'Use **mãos limpas** (ou luvas limpas e finas próprias para esse manejo — nunca luvas cheirando a óleo, cebola, perfume forte ou inseticida) e **ferramentas higienizadas e secas** exclusivas do meliponário.',
        'Não abra por diversão quando recebe visitas ou crianças para “mostrar como é bonitinho por dentro”. Para educação visual sem perturbar, prefira caixas com **visor/janela de observação protegida por tela** nos modelos específicos — que só é usado para olhar por breves instantes sem luz solar direta sobre as abelhas.',
        'Evite mexer em colônia no período mais quente da tarde do verão capixaba ou em manhãs muito frias e encharcadas da Região Serrana no inverno.',
      ],
    },
    {
      id: 'o-que-observar',
      title: '2. O checklist visual do que observar dentro e fora da caixa',
      lead: 'Siga uma ordem lógica — do exterior (entradas, barreiras) para o interior (cria, comida, higiene) — para não perder sinais importantes.',
      paragraphs: [
        'A lista de pontos de revisão sugerida pela publicação técnica da Embrapa é direta e muito útil no dia a dia do quintal: presença de cria e rainha, reserva de alimento, excesso de batume, favos mofados, inimigos naturais e lixo/detritos.',
      ],
      bullets: [
        '**Atividade externa e entrada:** as operárias entram e saem de forma ordenada? Há “sobrevoo” de muitas abelhas zumbindo de forma confusa perto da porta (sinal de possível disputa/ladra) ou entulho excessivo sendo arrastado para fora? O tubo/canto de entrada está livre (sem teia ou barro bloqueando)?',
        '**Cria e atividade reprodutiva:** há células de cria ativas (discos ou cachos íntegros, brilho natural, larvas/pupas nas fases esperadas)? Há necessidade de **manusear a rainha diretamente**? Em geral, não precisa! Evite retirar a rainha da câmara de cria ou procurá-la exaustivamente mexendo em todos os favos — a presença de ovos e larvas novas nas células e a postura regular mostram atividade da rainha com muito menos trauma para a colônia.',
        '**Reserva de alimento:** veja se há potes de mel e de pólen com boas reservas. Potes vazios demais na revisão são alarme vermelho para revisar alimento (guia Alimentação) antes que a colônia comece a comer a própria cria ou desabitando o ninho.',
        '**Favos mofados, humidade e lixo:** há áreas de cerume com manchas brancas/verdes/cinzentas de mofo, cheiro azedo de fermentação ruim ou água acumulada? É sinal de infiltração, excesso de umidade e ventilação ruim — corrija o teto, pingadeiras e vedação.',
        '**Excesso de batume e entupimento:** o batume é importante para proteger o ninho contra invasores; controle excesso de barro/cascalho acumulado se estiver sufocando áreas importantes ou estrutura de caixa que precisa ser manipulada, mas **não saia raspando tudo** só porque “não parece bonito” — as abelhas fecham caminhos que não precisam por segurança!',
      ],
    },
    {
      id: 'inimigos-e-pragas',
      title: '3. Formigas, abelhas ladras, umidade e fuga: prevenção vale mais que remédio',
      lead: 'Na meliponicultura natural, quem procura ninho desprotegido raramente é bicho papão místico: são problemas previsíveis do quintal.',
      paragraphs: [
        'No catálogo de abelhas do ES, a revisão do Incaper já alerta sobre uma característica fascinante e importante: o gênero ***Lestrimelitta*** (as chamadas **abelhas-limão**) obtém alimento **saqueando mel e pólen de outras colônias** (cleptoparasitismo). No Espírito Santo, a revisão cita *Lestrimelitta ehrhardti* e *Lestrimelitta rufipes*. Além dessas abelhas especializadas em roubo, operárias comuns de outras colônias vizinhas também podem agir como **ladras** quando sentem cheiro de mel escorrendo fora de uma caixa fraca!',
      ],
      bullets: [
        '**Formigas:** principal visita indesejada do dia a dia. Chegam por trilhas até o pé do cavalete, cruzam vazamentos de mel ou salgadinhos alimentados nas proximidades, ou sobem por galhos secos apoiados. Resolva arrumando a barreira no cavalete e limpando derramamentos — não borrifando veneno formicida dentro da caixa das abelhas!',
        '**Abelhas ladras (incluindo ladras da mesma ou de outras espécies e abelhas-limão):** desencadeadas por **mel exposto, alimentação externa mal feita, frascos abertos na varanda ou tampas deixadas abertas por muito tempo** durante revisão em momento de fome na paisagem. Prevenção: alimento dentro da colmeia com higiene, sem bagunçar gotas pelo chão/teto e fechando frascos rapidamente.',
        '**Umidade, fungos (mofo) e detritos:** caixa muito velha com fundo entupido de lixo, teto mal encaixado que entra pinga-gota ou isca com interior mofado abafam a saúde da colônia. Manutenção preventiva das caixas (restaurar assentamento de tampas, não pintar interior de ninho com produtos que liberam vapor) e limpeza segura das partes externas de acesso.',
        '**Insetos oportunistas associados a cera e pólen:** traças e pequenos insetos que se aproveitam de caixa muito suja, pedaços de favo antigo abandonado ou rachaduras por onde penetram. Mantenha peças de caixa bem encaixadas e guarde favos descartados ou materiais de cera fora do alcance, limpando-os e acondicionando-os de forma adequada — nunca deixe sobras de favo velho jogadas na terra atrás da colmeia.',
        '**Abandono / fuga da caixa:** é diferente de uma colônia saudável enxameando para se reproduzir. Uma colônia forte se divide naturalmente para fundar nova colônia (enxameação), mas uma colônia que **foge** deixa a caixa porque ali ficou insuportável: fome crônica, calor excessivo, inundação de água, invasão pesada de formigas, ou manejo grosseiro constante. Antes de pensar em medicamento, descubra e corrija a causa ambiental!',
      ],
      tip: 'Se você usa telas para proteger contra pequenos invasores (como telas finas nas paredes de anteparo de caixas de alguns modelos), verifique que elas não impedem a passagem normal das abelhas nem concentram pólen/repelente no caminho de entrada.',
    },
    {
      id: 'divisao-e-limites-legais',
      title: '4. Divisão (multiplicação): como aumentar o plantel sem sacrificar colônias-mãe',
      lead: 'Colônia pequena que não cresce não precisa ser dividida para “animar”. Dividir cria dois ninhos fracos em vez de um próspero.',
      paragraphs: [
        'Multiplicar (dividir uma colônia existente em duas unidades — a matriz original e a nova colônia) é um processo natural nos ninhos de meliponíneas quando a população cresce. Em manejo racional, porém, a Embrapa (2017) enfatiza que as divisões devem partir **somente de colônias fortes**, com boa população de operárias, cria nas diferentes fases e reserva adequada de alimento.',
        'Em termos gerais, a técnica consiste em transferir uma parcela equilibrada de **discos de cria adequados**, cerume, parte da população e reservas de alimento para uma **caixa nova já preparada no modelo adequado àquela espécie** — mantendo na colônia-mãe uma base forte e saudável capaz de se recuperar logo. Nunca remova a rainha “por brincadeira” tentando forçar produção e nunca divida colônia cheia de parasitas ou fraca só para ter mais caixas.',
        'A publicação da Embrapa também descreve técnicas em que se trabalha com a posição dos ninhos (aproveitando operárias forrageiras que retornam ao local antigo para povoar a unidade nova). Como esses métodos variam bastante por espécie e local, **faça suas duas primeiras divisões com acompanhamento presencial de alguém experiente** — veja também a demonstração real com mandaguari no vídeo deste guia!',
      ],
      bullets: [
        '**Limite do ES:** criador com até 49 colônias por propriedade continua isento de AMF (Lei 11.077/2019, art. 9º) — mas divisões que ultrapassarem 49 colônias exigem autorização prévia do Iema.',
        '**Espécie certa no lugar certo:** art. 3º, §3º, da Lei 11.077/2019 impede transporte, multiplicação e comercialização de colônias e produtos fora da ocorrência natural da espécie — então nem tudo que você divide pode ser multiplicado em qualquer lugar do Brasil.',
        '**Comércio e permuta:** no ES (art. 7º da Lei 11.077) e na CONAMA 496/2020 (art. 5º), o meliponário regular pode comercializar colônias **apenas quando resultado de multiplicação das suas próprias matrizes**. A CONAMA (art. 3º, §4º) prevê permuta para melhoramento genético ou diversificação, para manutenção sem finalidade comercial, entre produtores de até 49 colônias dentro do mesmo bioma — mas, como estados podem exigir regras mais restritivas, **confirme com o Iema antes de trocar ou vender colônias**.',
      ],
    },
    {
      id: 'colheita-e-conservacao',
      title: '5. Colheita consciente e higiene: colher sem sujar nem destruir o ninho',
      lead: 'Colher mel de meliponínea é retirar o excedente dos potes de cerume — nunca espremer favos de cria até sair tudo junto.',
      paragraphs: [
        'A produção de mel varia muito por espécie e pelo porte do ninho — o vídeo oficial **“Por que o mel das abelhas sem ferrão é tão diferente?”** (12:03) e o artigo curiosidade deste portal explicam o motivo: o mel é guardado em potes de cerume (que passam algum aroma e propriedades próprias) e tem composição química e física diferente do mel de *Apis mellifera*, com acidez, cor, transparência e umidade que variam conforme as flores visitadas e a espécie da abelha.',
        'A orientação técnica da Embrapa (divulgada nos vídeos e orientações de manejo) **não recomenda “furar os potes e deixar o mel escorrer pela caixa”**: esse método tradicional rústico contamina o produto com lixo do ninho, batume e partes de cria, molha tudo e ainda atrai formigas e ladras que destroem o restante do mel restante! Prefira métodos higiênicos que extraem o mel **dos potes individualmente** (por seringa lavada e seca de tamanho adequado ou dispositivo/bomba próprio mostrado nas orientações técnicas oficiais) colhendo principalmente de **potes maduros e fechados**, evitando misturar mel de pólen e lixo.',
      ],
      bullets: [
        'Colha **somente excedente real** de colônia forte com abundância de reservas — nunca esvazie a caixa em época de pouca flor.',
        'Escolha **dia seco e arejado**: umidade ambiente alta e vapor de chuva se condensam em pequenas gotas de água e aceleram a fermentação.',
        'Todos os frascos, funis e utensílios precisam estar **lavados e completamente secos** (uma única gota de água em jarra de mel mais úmido potencializa fermentação local!).',
        'Evite misturar mel de diferentes espécies ou épocas se quiser preservar a identidade de aroma da floração — mas isso é escolha de qualidade; o principal é nunca deixar uma embalagem aberta durante horas perto de abelhas ladras ou insetos.',
        '**Cuidado com espécies fora da caixa tradicional:** a literatura técnica da Embrapa alerta que o mel de espécies que usam **excrementos e detritos na construção/organização do ninho** não é indicado para consumo in natura — outro motivo para conhecer bem a biologia da espécie antes de colher para comer ou vender.',
        'Venda de produtos e regras sanitárias: na Lei ES (art. 15), a comercialização de produtos e subprodutos é isenta de AMF, **mas deve observar todas as normas sanitárias** federal, estadual e municipal. Não rotule prometendo cura de doenças ou tratamento médico — apresente o produto pela sua origem botânica/espécie e cultura regional, sem promessas milagrosas.',
      ],
      tip: 'O mel de abelha sem ferrão precisa ser conservado em local fresco e seco, fora do sol direto, com tampa bem fechada — e lembrou? Guardado assim, ele pode apresentar cristalização parcial ou comportamento levemente fermentado próprio, diferentes de mel de Apis.',
    },
  ],
  stepsTitle: 'Roteiro prático para uma revisão tranquila e produtiva',
  steps: [
    {
      title: 'Planeje o dia e junte tudo antes de abrir',
      detail: 'Verifique previsão do tempo (sem chuva nem vento frio), reúna utensílios exclusivos limpos e secos, esqueiro/apoio para tampas, etiquetas de identificação, lápis para anotar e nada de lanches ou bebidas abertas perto das caixas.',
    },
    {
      title: 'Olhe de fora primeiro (barreiras, tráfego e teto)',
      detail: 'Antes de tocar a colônia, observe o tubo de entrada, se as formigas estão passando pelo cavalete, se há lixo embaixo ou telhas/molhos danificados.',
    },
    {
      title: 'Abra módulos com cuidado e avance devagar',
      detail: 'Abra pela parte necessária sem rasgar grandes porções de cerume saudável nem expor o ninho inteiro ao sol e vento por muitos minutos.',
    },
    {
      title: 'Confira os pontos-chave e corrija só o que é preciso',
      detail: 'Cheque cria, reservas, favos mofados, lixo e inimigos; limpe detritos excessivos com utensílio limpo e seco, retire potes de mel só se houver sobra real e corrija infiltrações.',
    },
    {
      title: 'Feche firmemente e registre no seu Caderno',
      detail: 'Encaixe tudo direito, reponha barreira contra formigas se necessário, confirme identificação da caixa (obrigatória pela Lei ES) e anote data, reserva estimada (boa/média/baixa), cria vista e problemas encontrados.',
    },
  ],
  checklistTitle: 'Checklist do meliponicultor responsável (rotina mensal)',
  checklist: [
    'Minhas caixas têm identificação individual clara (número e espécie/origem).',
    'Barreiras contra formigas nos cavaletes estão íntegras e sem folhas/suportes servindo de ponte.',
    'Verifico reservas de mel e pólen sem abrir o ninho sem motivo todos os dias.',
    'Não borrifei inseticida perto das entradas, nem na horta/jardim quando tem abelha coletando.',
    'Só planejo divisão de colônias populosas e fortes, com caixa nova já montada.',
    'Meu total de colônias por propriedade permanece dentro da dispensa legal (até 49 no ES) ou está regularizado via AMF junto ao Iema.',
    'Se colho mel, colho só excedente, em dia seco, em potes maduros, com frascos esterilizados/secos e sem misturar cria/lixo.',
  ],
  faq: [
    {
      question: 'Preciso usar fumigador como quem cria abelha africanizada?',
      answer:
        'Meliponicultura sem ferrão usa outra lógica de manejo: não se trabalha com fumaça quente pesada do jeito da apicultura de *Apis mellifera*! Na literatura técnica e nos vídeos oficiais, o manejo se apoia em caixas específicas por espécie, técnicas de abertura lateral da estrutura, movimentos calmos e espaçamento adequado (0,5 a 3 m entre caixas conforme porte). Siga os procedimentos demonstrados pelo Curso Embrapa/A.B.E.L.H.A.',
    },
    {
      question: 'Posso usar químico caseiro ou “receita de fumo antibacteriano” quando vejo mofo?',
      answer:
        'Não aplique produtos caseiros imprevisíveis (como soluções concentradas de álcool, vinagre direto na cria, cal ou óleos essenciais misturados “no olho”) dentro do ninho sem protocolo técnico oficial. O tratamento básico de causa para mofo em ninhos de meliponíneas é corrigir a **origem da umidade** (teto, vedação, excesso de chuva entrando, caixa pequena apodrecendo) e manter higiene de partes acessíveis, removendo apenas lixo/favo já completamente comprometido de maneira delicada — e consultar técnico se a infecção avançar.',
    },
    {
      question: 'Meu vizinho quer me trocar uma colônia de mandaçaia por uma de jataí. É permitido entre amigos?',
      answer:
        'Não faça permuta informal sem checar a legislação. A troca precisa respeitar ocorrência natural das espécies na sua região (Lei ES art. 3º), procedência legal comprovada das matrizes, comercialização/permuta apenas de colônias resultantes de multiplicação (Lei art. 7º / CONAMA art. 5º) e regras estaduais sobre ato autorizativo. A CONAMA 496 (art. 3º, §4º) permite permuta sem fins comerciais entre criatórios de até 49 colônias no mesmo bioma para diversificação ou melhoramento genético, mas confirme com o Iema como proceder na prática em território estadual.',
    },
    {
      question: 'Colhi mel muito ralo, parecendo xarope quase aguado. Estragou?',
      answer:
        'Nem todo mel ralo está estragado! Mel de jataí, mandaçaia ou uruçu naturalmente é muito mais fluido que o mel de abelha africana e tem cheiro forte e acidez característica. O problema é quando a fermentação é **excessiva por contaminação** (muita espuma persistente, cheiro alcoólico forte desagradável, gosto agressivo de azedo-fermentado ou frasco inchando por gás). Mel assim não deve ser comercializado e não é recomendado para consumo — para descarte ou uso alternativo, siga normas sanitárias locais.',
    },
    {
      question: 'Bebês, gestantes ou pessoas com alergia podem consumir mel de abelha sem ferrão?',
      answer:
        'Mel e produtos apícolas não devem receber promessas de propriedades medicinais. Siga as orientações de autoridades sanitárias competentes (em geral, recomendações tradicionais de saúde pública contraindicam mel de qualquer origem para crianças menores de 1 ano devido ao risco de botulismo infantil) e consulte médico ou nutricionista em casos específicos.',
    },
  ],
  videoIds: ['dZ_8bZJpEIc', 'H7K9X2v5pUs', 'mnjW5CqEj20'],
  sources: [
    embrapa2017Source,
    ispnMelSource,
    law2019Source,
    iemaAmfSource,
    iemaPageSource,
    conama496Source,
    embrapaLegislacao2024Source,
    abelhaLimaoGenusSource,
  ],
  relatedLinks: [
    { label: 'Escolher o melhor local para as colmeias', path: '/meliponicultura/local-do-meliponario' },
    { label: 'Alimentação e reservas de pólen e néctar', path: '/meliponicultura/alimentacao' },
    { label: 'Por que o mel das sem ferrão é tão diferente?', path: '/curiosidades/todas-produzem-mel' },
    { label: 'Legislação resumida na página oficial do Iema', path: '/contato' },
  ],
}
