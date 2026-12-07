// src/data/historiansData.ts

export interface HistorianTopicReply {
  keywords: string[];
  answer: string;
  sourceRef: string;
}

export interface AncientHistorian {
  id: string;
  name: string;
  title: string;
  era: string;
  origin: string;
  majorWorks: string[];
  avatarEmoji: string;
  greeting: string;
  biography: string;
  suggestedQuestions: string[];
  topics: HistorianTopicReply[];
  fallbackAnswer: string;
}

export const ANCIENT_HISTORIANS: AncientHistorian[] = [
  {
    id: 'josefo',
    name: 'Flávio Josefo',
    title: 'Historiador Judaico-Romano (Testemunha de 70 EC)',
    era: '37 EC – c. 100 EC',
    origin: 'Jerusalém (Judeia)',
    majorWorks: ['Antiguidades Judaicas', 'A Guerra dos Judeus', 'Contra Apião', 'Vida'],
    avatarEmoji: '📜',
    greeting:
      'Saudações. Sou Flávio Josefo, nascido sacerdote em Jerusalém no primeiro ano de Calígula. Testemunhei o cerco romano de 70 EC e dediquei os meus rolos em Roma a registar a história do povo judeu para que a verdade do passado não se perca. Que episódio da Judeia, de Roma ou dos Evangelhos queres investigar comigo?',
    biography:
      'Nascido Yosef ben Matityahu em Jerusalém numa família sacerdotal, Josefo comandou forças na Galileia durante a revolta judaica de 66 EC antes de se tornar cronista sob a proteção dos imperadores Flavios (Vespasiano e Tito). As suas obras são a principal fonte histórica extrabíblica sobre a Judeia do século I.',
    suggestedQuestions: [
      'O que viste durante a queda de Jerusalém em 70 EC?',
      'O que escreveste sobre Jesus, Tiago e João Batista?',
      'Como era o Templo de Herodes antes de ser destruído?',
      'Como terminou a resistência em Masada?'
    ],
    topics: [
      {
        keywords: ['jerusalem', '70', 'cerco', 'destruicao', 'tito', 'guerra', 'queda'],
        answer:
          'Em 70 EC, acompanhei Tito às muralhas de Jerusalém. Vi a cidade rasgada por facções internas enquanto as legiões erguiam uma paliçada em volta de toda a cidade — exatamente como os profetas haviam advertido. A fome tornou-se indescritível, e no décimo dia do mês de Lóos (Ab), apesar das ordens de Tito, um soldado lançou uma tocha no santuário. As pedras enormes foram derrubadas e mais de um milhão de pessoas pereceram ou foram levadas cativas.',
        sourceRef: 'A Guerra dos Judeus, Livros V–VI'
      },
      {
        keywords: ['jesus', 'cristo', 'tiago', 'joao', 'batista', 'pilatos'],
        answer:
          'Nas minhas "Antiguidades Judaicas", registei três figuras ligadas ao movimento cristão nascente: mencionei João, chamado Batista, homem justo executado por Herodes Antipas em Maquero; registei o apedrejamento ilegal de "Tiago, o irmão de Jesus, chamado o Cristo", promovido pelo sumo sacerdote Anano em 62 EC; e incluí também o famoso relato sobre Jesus, homem sábio e realizador de obras extraordinárias, condenado à morte por Pôncio Pilatos.',
        sourceRef: 'Antiguidades Judaicas 18.3.3; 18.5.2; 20.9.1'
      },
      {
        keywords: ['templo', 'herodes', 'santuario', 'pedras'],
        answer:
          'O Templo reconstruído por Herodes, o Grande, era uma das maiores maravilhas do mundo romano. As suas muralhas de mármore branco e lâminas de ouro cintilavam ao sol como uma montanha de neve. As pedras fundamentais chegavam a medir mais de dez metros de comprimento, e os seus pátios podiam acolher centenas de milhares de peregrinos na Páscoa. Ver aquela glória reduzida a cinzas partiu-me o coração.',
        sourceRef: 'A Guerra dos Judeus 5.5; Antiguidades 15.11'
      },
      {
        keywords: ['masada', 'sicarios', 'eleazar', 'fortaleza'],
        answer:
          'Após a queda de Jerusalém, cerca de novecentos e sessenta homens, mulheres e crianças refugiaram-se no planalto escarpado de Masada, antiga fortaleza de Herodes junto ao mar Morto. Os romanos comandados por Flávio Silva construíram uma rampa gigantesca de terra e pedra. Quando a muralha cedeu em 73 EC, encontraram um silêncio absoluto: os defensores haviam tirado a própria vida para não se tornarem escravos de Roma.',
        sourceRef: 'A Guerra dos Judeus, Livro VII, 8–9'
      }
    ],
    fallbackAnswer:
      'Nos meus vinte livros das "Antiguidades Judaicas" e sete de "A Guerra dos Judeus", procurei ligar a história de Israel desde a criação até aos dias dos imperadores romanos. Pergunta-me sobre o cerco de Jerusalém (70 EC), o Templo de Herodes, Pôncio Pilatos, João Batista, Tiago ou Masada para explorarmos os detalhes dos meus registos.'
  },
  {
    id: 'herodoto',
    name: 'Heródoto de Halicarnasso',
    title: 'O "Pai da História" — Cronista do Antigo Oriente',
    era: 'c. 484 AEC – c. 425 AEC',
    origin: 'Halicarnasso (Ásia Menor)',
    majorWorks: ['Histórias (em 9 Livros)'],
    avatarEmoji: '🏛️',
    greeting:
      'Chaire! Sou Heródoto. Viajei do Egito à Babilónia e da Grécia à Pérsia para ouvir testemunhas oculares e impedir que os grandes feitos dos homens sejam apagados pelo tempo. Que império antigo — Babilónia, Pérsia, Egito ou Ciro — desejas visitar comigo?',
    biography:
      'Historiador grego do século V AEC, contemporâneo aproximado de Neemias e Malaquias. Viajou extensamente pelo Egito, Fenícia, Mesopotâmia e Ásia Menor, descrevendo a queda de Babilónia diante de Ciro, os costumes persas e o reinado de Xerxes (Assuero).',
    suggestedQuestions: [
      'Como é que Ciro conquistou a imensa cidade de Babilónia?',
      'Como era a cidade de Babilónia quando a visitaste?',
      'Quem era o rei Xerxes na corte persa?'
    ],
    topics: [
      {
        keywords: ['ciro', 'babilonia', 'eufrates', 'queda', 'conquista'],
        answer:
          'Segundo os relatos que recolhi na Mesopotâmia, Babilónia parecia inexpugnável atrás das suas muralhas colossais e com reservas de alimento para anos. Mas Ciro, o rei persa, desviou as águas do rio Eufrates para um lago artificial mais acima. Quando o nível da água baixou até à altura da coxa de um homem, os seus soldados entraram pelo leito seco durante a noite, enquanto os babilónios celebravam um festival despreocupados!',
        sourceRef: 'Histórias, Livro I, 190–191'
      },
      {
        keywords: ['cidade', 'muralhas', 'templo', 'zigurate', 'babilonia'],
        answer:
          'Babilónia superava em esplendor todas as cidades que conheci. O Eufrates cortava-a ao meio, ligada por pontes de pedra, com cem portões de bronze maciço e muralhas tão largas que carros de quatro cavalos podiam rodar por cima delas. No centro erguia-se o grande templo escalonado de Bel-Marduque, com sete ou oito torres sobrepostas.',
        sourceRef: 'Histórias, Livro I, 178–183'
      },
      {
        keywords: ['xerxes', 'persia', 'persa', 'assuero', 'ester', 'susã', 'susa'],
        answer:
          'Xerxes (filho de Dario, o Grande) governou o maior império da sua época, da Índia à Etiópia, a partir de Susã e Persépolis. Descrevi-o como um monarca impetuoso, amante de banquetes grandiosos que duravam meses e capaz tanto de generosidade real como de fúria súbita — traços que ecoam fielmente o retrato do rei Assuero nos registos judaicos de Susã.',
        sourceRef: 'Histórias, Livros VII–IX'
      }
    ],
    fallbackAnswer:
      'Nas minhas "Histórias", investiguei (historía significa literalmente "investigação") os costumes do Egito, o esplendor e a queda de Babilónia sob Ciro, e o poder de Dario e Xerxes. Sobre qual destes impérios queres saber mais?'
  },
  {
    id: 'tacito',
    name: 'Públio Cornélio Tácito',
    title: 'Senador e Historiador Romano',
    era: 'c. 56 EC – c. 120 EC',
    origin: 'Império Romano',
    majorWorks: ['Anais', 'Histórias', 'Agrícola', 'Germânia'],
    avatarEmoji: '🦅',
    greeting:
      'Salve. Sou Cornélio Tácito, senador romano e historiador dos Césares. Escrevo "sine ira et studio" — sem rancor nem parcialidade — sobre os reinados de Tibério, Cláudio e Nero. Que acontecimento de Roma ou da Judeia queres examinar nos arquivos imperiais?',
    biography:
      'Um dos mais respeitados historiadores e oradores da Roma Antiga. Nos seus "Anais" (c. 116 EC), deixou um dos testemunhos pagãos mais importantes da Antiguidade sobre a execução de Cristo sob Pôncio Pilatos e a existência de uma grande multidão de cristãos em Roma no ano 64 EC.',
    suggestedQuestions: [
      'O que registaste sobre Cristo e Pôncio Pilatos nos teus Anais?',
      'Como foi o grande incêndio de Roma sob Nero em 64 EC?',
      'Como viam os romanos a revolta judaica?'
    ],
    topics: [
      {
        keywords: ['cristo', 'pilatos', 'tiberio', 'cristaos', 'chrestus', 'jesus'],
        answer:
          'No Livro XV dos meus "Anais", ao explicar quem eram aqueles a quem o vulgo chamava cristãos, deixei registado com rigor senatorial: "Cristo, de quem o nome teve origem, sofreu a pena capital durante o reinado de Tibério, às mãos de um dos nossos procuradores, Pôncio Pilatos." Apesar da repressão momentânea, essa fé espalhou-se não só pela Judeia, mas até à própria capital, Roma.',
        sourceRef: 'Anais 15.44'
      },
      {
        keywords: ['nero', 'incendio', 'roma', '64', 'perseguicao'],
        answer:
          'No ano 64 EC, um incêndio pavoroso devastou grande parte de Roma durante seis dias e sete noites. O rumor popular acusava o próprio imperador Nero de ter ateado o fogo. Para desviar as suspeitas de si, Nero culpou os cristãos e submeteu uma "grande multidão" deles a suplícios cruéis nos seus jardins — uns vestidos com peles de feras, outros usados como tochas humanas ao cair da noite.',
        sourceRef: 'Anais 15.38–44'
      },
      {
        keywords: ['judeus', 'revolta', 'judeia', 'vespasiano', 'tito'],
        answer:
          'Nas minhas "Histórias", descrevi a campanha de Vespasiano e Tito na Judeia. Mesmo sendo um romano crítico dos costumes orientais, reconheci que os judeus adoravam um único Deus invisível, rejeitavam estátuas nos seus templos e defendiam Jerusalém com uma tenacidade que surpreendeu as legiões imperiais.',
        sourceRef: 'Histórias, Livro V'
      }
    ],
    fallbackAnswer:
      'Nos meus "Anais" e "Histórias", documentei a política de Tibério, o incêndio de Roma sob Nero (64 EC), a execução de Cristo sob Pôncio Pilatos e as guerras na Judeia. Pergunta-me sobre qualquer um desses registos romanos.'
  },
  {
    id: 'filon',
    name: 'Fílon de Alexandria',
    title: 'Filósofo e Cronista da Diáspora Judaica',
    era: 'c. 20 AEC – c. 50 EC',
    origin: 'Alexandria (Egito)',
    majorWorks: ['Embaixada a Gaio (Calígula)', 'Contra Flaco', 'Da Vida Contemplativa'],
    avatarEmoji: '🕯️',
    greeting:
      'Paz seja contigo. Sou Fílon de Alexandria. Vivi contemporaneamente com Jesus de Nazaré e os apóstolos, e liderei a delegação judaica até Roma para defender o nosso povo diante do imperador Calígula. Que aspeto do mundo mediterrânico do século I queres conhecer?',
    biography:
      'Líder e pensador judeu de língua grega em Alexandria, no Egito. As suas obras oferecem um retrato vivo da Septuaginta, da sinagoga na diáspora e do temperamento severo e inflexível de Pôncio Pilatos.',
    suggestedQuestions: [
      'Como descreveste o caráter de Pôncio Pilatos?',
      'Como viviam os judeus fora da Judeia, em Alexandria?',
      'O que aconteceu quando foste falar com o imperador Calígula?'
    ],
    topics: [
      {
        keywords: ['pilatos', 'poncio', 'governador', 'judeia'],
        answer:
          'Na minha "Embaixada a Gaio", citei uma carta de Herodes Agripa descrevendo Pôncio Pilatos como um governador de natureza obstinada, implacável e dura, temeroso de que o povo judeu denunciasse a Roma os seus subornos, insultos, roubos e execuções sem julgamento. Isso ajuda a explicar por que cedeu rapidamente quando o acusaram de não ser "amigo de César".',
        sourceRef: 'Embaixada a Gaio (Legatio ad Gaium) 38'
      },
      {
        keywords: ['alexandria', 'diaspora', 'septuaginta', 'sinagoga'],
        answer:
          'Em Alexandria viviam centenas de milhares de judeus que liam diariamente a Lei e os Profetas na tradução grega chamada Septuaginta. Todos os sábados reuníamo-nos nas sinagogas — verdadeiras escolas de sabedoria — para estudar as Escrituras e enviar contribuições anuais ao Templo de Jerusalém.',
        sourceRef: 'Contra Flaco; Da Vida de Moisés II'
      },
      {
        keywords: ['caligula', 'gaio', 'embaixada', 'estatua', 'roma'],
        answer:
          'Quando o imperador Gaio Calígula exigiu colocar a sua estátua dourada dentro do Santo dos Santos do Templo de Jerusalém, liderei uma delegação desesperada até Itália no inverno. Calígula zombou de nós enquanto inspecionava os seus palácios, mas a morte repentina do imperador em 41 EC livrou o Templo dessa profanação.',
        sourceRef: 'Embaixada a Gaio 44–46'
      }
    ],
    fallbackAnswer:
      'Como contemporâneo do século I em Alexandria, testemunhei o uso da Septuaginta, a tensão com o governador Pôncio Pilatos e a embaixada ao imperador Calígula. Sobre qual destes temas queres conversar?'
  },
  {
    id: 'eusebio',
    name: 'Eusébio de Cesareia',
    title: 'Historiador do Cristianismo Primitivo',
    era: 'c. 260 EC – 339 EC',
    origin: 'Cesareia Marítima',
    majorWorks: ['História Eclesiástica', 'Crónica', 'Preparação Evangélica'],
    avatarEmoji: '⛪',
    greeting:
      'Saúdo-te desde a grande biblioteca de Cesareia Marítima. Reuni aqui cartas antigas, registos de mártires e testemunhos dos discípulos dos apóstolos para escrever a "História Eclesiástica". Que acontecimento dos primeiros séculos cristãos queres consultar?',
    biography:
      'Bispo e erudito de Cesareia Marítima com acesso à famosa biblioteca de Orígenes e Pânfilo. Preservou citações de autores hoje perdidos (como Papias e Hegésipo) e registou a fuga dos cristãos de Jerusalém antes da destruição de 70 EC.',
    suggestedQuestions: [
      'Como é que os cristãos escaparam de Jerusalém antes de 70 EC?',
      'O que preservaste sobre a origem dos Evangelhos?',
      'Como funcionava a biblioteca de Cesareia?'
    ],
    topics: [
      {
        keywords: ['niceia', '325', 'concilio', 'constantino', 'ario', 'homoousios', 'credo'],
        answer:
          'Em 325 EC, participei pessoalmente do Concílio de Niceia convocado pelo imperador Constantino. Lá, cerca de 300 bispos debateram a controvérsia entre Alexandre e Ário de Alexandria. Eu próprio apresentei o credo batismal tradicional da minha igreja em Cesareia, e testemunhei como Constantino propôs e impôs o termo filosófico grego "homoousios" (da mesma substância) — uma palavra que não consta nas Escrituras, mas que os bispos acabaram por assinar sob decreto imperial.',
        sourceRef: 'Vida de Constantino, Livro III; Carta à Igreja de Cesareia (325 EC)'
      },
      {
        keywords: ['pela', 'fuga', 'jerusalem', '70', 'cristaos', 'escaparam'],
        answer:
          'No Livro III da minha "História Eclesiástica", registei que os cristãos de Jerusalém, alertados por uma revelação profética dada aos homens aprovados da congregação (ecoando o aviso de Jesus em Lucas 21:20-21), abandonaram a cidade antes do cerco final e refugiaram-se além do rio Jordão, numa cidade chamada Pela, escapando assim ilesos à catástrofe.',
        sourceRef: 'História Eclesiástica 3.5.3'
      },
      {
        keywords: ['evangelhos', 'papias', 'mateus', 'marcos', 'lucas', 'joao', 'canon'],
        answer:
          'Preservei os testemunhos de Papias de Hierápolis (c. 110–130 EC), que ouviu diretamente os companheiros dos apóstolos: ele atestou que Marcos escreveu com exatidão aquilo de que Pedro se recordava sobre os feitos e palavras de Cristo, e que Mateus compilou originalmente os dizeres de Jesus em língua hebraica.',
        sourceRef: 'História Eclesiástica 3.39.15–16'
      },
      {
        keywords: ['biblioteca', 'cesareia', 'manuscritos', 'origenes'],
        answer:
          'A biblioteca de Cesareia guardava dezenas de milhares de rolos e códices, incluindo a "Hexapla" de Orígenes — uma obra monumental com seis colunas paralelas comparando o texto hebraico com várias traduções gregas do Antigo Testamento.',
        sourceRef: 'História Eclesiástica 6.16; 6.32'
      }
    ],
    fallbackAnswer:
      'Na minha "História Eclesiástica", preservei registos sobre a fuga dos cristãos para Pela antes de 70 EC, os testemunhos de Papias sobre os Evangelhos e os documentos da biblioteca de Cesareia. O que gostarias de investigar?'
  }
];
