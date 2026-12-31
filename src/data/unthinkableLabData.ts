// src/data/unthinkableLabData.ts
// Dados canónicos e históricos para os 3 módulos do Laboratório Vivo:
// 1) Tribunal Bíblico Interativo
// 2) Edição Histórica do Ano (Sincronia Bíblica)
// 3) Simulador "E Se...?" (Decisões & Consequências)

export interface TrialWitness {
  personaId: string;
  name: string;
  role: 'Acusado' | 'Acusação' | 'Juiz' | 'Testemunha';
  avatar: string;
  openingStatement: string;
  crossExamQA: Array<{
    question: string;
    answer: string;
    scriptureRef: string;
  }>;
}

export interface BiblicalTrial {
  id: string;
  title: string;
  eraLabel: string;
  location: string;
  summary: string;
  applicableLaws: string[];
  witnesses: TrialWitness[];
  verdictQuestion: string;
  verdictOptions: Array<{
    id: string;
    label: string;
    isBiblicallySound: boolean;
    feedback: string;
  }>;
  actualOutcome: string;
  scriptureRefs: string[];
}

export interface YearChronicle {
  id: string;
  yearLabel: string;
  editionNumber: string;
  headline: string;
  subheadline: string;
  politicalPowers: Array<{ region: string; ruler: string }>;
  livingProphetsAndWitnesses: string[];
  booksBeingWritten: string[];
  dispatches: Array<{
    tag: string;
    title: string;
    summary: string;
    scriptureRef: string;
  }>;
  interviewPersonaIds: string[];
}

export interface WhatIfScenario {
  id: string;
  title: string;
  historicalContext: string;
  protagonistPersonaId: string;
  protagonistName: string;
  protagonistAvatar: string;
  crossroadsQuestion: string;
  alternativeChoiceLabel: string;
  alternativeChain: string[];
  actualChoiceLabel: string;
  actualBiblicalRecord: string;
  spiritualLesson: string;
  scriptureRefs: string[];
}

export const BIBLICAL_TRIALS: BiblicalTrial[] = [
  {
    id: 'trial_jesus_pilatos',
    title: 'Jesus diante de Pôncio Pilatos & Caifás',
    eraLabel: 'Nisã de 33 d.C.',
    location: 'Palácio do Governador (Pretório), Jerusalém',
    summary: 'O Sinédrio entrega Jesus ao governador romano acusando-o de sedição contra César, após uma sessão noturna onde o acusaram de blasfémia.',
    applicableLaws: [
      'Lei Mosaica (Deuteronômio 19:15): Exige duas ou três testemunhas concordantes para condenar alguém.',
      'Lei Romana (Lex Julia Maiestatis): Pune quem se proclama rei em rebelião contra Tibério César.'
    ],
    witnesses: [
      {
        personaId: 'caifas',
        name: 'Sumo Sacerdote Caifás',
        role: 'Acusação',
        avatar: '🏛️',
        openingStatement: 'Nós achámos este homem a subverter a nossa nação, a proibir pagar impostos a César e a dizer que ele próprio é Cristo, um rei.',
        crossExamQA: [
          {
            question: 'As testemunhas no Sinédrio concordavam entre si?',
            answer: 'Muitas deram testemunho falso e os seus depoimentos não concordavam. Por isso o pus sob juramento diante do Deus vivo para saber se era o Cristo, e ele mesmo afirmou ser o Filho do Homem.',
            scriptureRef: 'Marcos 14:56-64'
          },
          {
            question: 'Por que mudaram a acusação de blasfémia para rebelião política diante de Pilatos?',
            answer: 'Porque Roma não nos permite executar ninguém por questões da nossa lei religiosa. Diante de Pilatos, só a acusação contra César garante a pena capital antes da Páscoa.',
            scriptureRef: 'João 18:31; Lucas 23:2'
          }
        ]
      },
      {
        personaId: 'jesus_cristo',
        name: 'Jesus Cristo',
        role: 'Acusado',
        avatar: '🕊️',
        openingStatement: 'O meu Reino não faz parte deste mundo. Se o meu Reino fizesse parte deste mundo, os meus assistentes teriam lutado para que eu não fosse entregue.',
        crossExamQA: [
          {
            question: 'Proibiste mesmo pagar impostos a César?',
            answer: 'Nunca. Quando me mostraram um denário com a efígie de César, disse claramente diante de todos: "Pagai a César o que é de César, e a Deus o que é de Deus."',
            scriptureRef: 'Mateus 22:17-21'
          },
          {
            question: 'Qual é então a tua missão como Rei?',
            answer: 'Para isto nasci e para isto vim ao mundo: para dar testemunho da verdade. Todo aquele que está do lado da verdade escuta a minha voz.',
            scriptureRef: 'João 18:37'
          }
        ]
      },
      {
        personaId: 'poncio_pilatos',
        name: 'Pôncio Pilatos',
        role: 'Juiz',
        avatar: '⚖️',
        openingStatement: 'Interroguei este homem na vossa presença e não achei nele nenhuma culpa quanto às coisas de que o acusais.',
        crossExamQA: [
          {
            question: 'Se não achaste culpa nenhuma nele, por que hesitas em soltá-lo?',
            answer: 'Sei perfeitamente que os principais sacerdotes o entregaram por inveja. Mas a multidão grita que, se eu o soltar, não sou amigo de César — e a minha posição em Roma já é frágil.',
            scriptureRef: 'Marcos 15:10; João 19:12'
          }
        ]
      }
    ],
    verdictQuestion: 'Como observador das provas e das leis aplicáveis, qual é o veredicto justo?',
    verdictOptions: [
      {
        id: 'inocente',
        label: 'Inocente de sedição — libertar imediatamente por falta de provas',
        isBiblicallySound: true,
        feedback: 'Exato! O próprio Pilatos declarou três vezes que não achava culpa em Jesus, e a Lei Mosaica invalidava testemunhos contraditórios.'
      },
      {
        id: 'culpado_politico',
        label: 'Culpado de rebelião armada contra Roma',
        isBiblicallySound: false,
        feedback: 'Incorreto: Jesus sempre pagou impostos, recusou ser feito rei pelos homens (João 6:15) e proibiu Pedro de usar a espada.'
      }
    ],
    actualOutcome: 'Pilatos lavou as mãos para apaziguar a multidão pressionada pelos sacerdotes e entregou Jesus para ser pregado num madeiro (estaca), cumprindo Isaías 53:7-12.',
    scriptureRefs: ['João 18:28–19:16', 'Lucas 23:1-25', 'Marcos 14:55-64']
  },
  {
    id: 'trial_nabote_acabe',
    title: 'A Vinha de Nabote (Nabote vs. Acabe e Jezabel)',
    eraLabel: 'c. 920 a.C.',
    location: 'Jezreel, Reino do Norte (Israel)',
    summary: 'O Rei Acabe quer comprar ou trocar a vinha ancestral de Nabote junto ao palácio. Nabote recusa com base na Lei de Deus, e Jezabel forja um julgamento falso.',
    applicableLaws: [
      'Lei da Herança (Levítico 25:23; Números 36:7): A terra pertence a Jeová e a herança tribal não pode ser vendida definitivamente.',
      'Lei sobre Testemunho Falso (Deuteronômio 19:16-19): A testemunha falsa deve sofrer a mesma pena que tentou impor ao inocente.'
    ],
    witnesses: [
      {
        personaId: 'nabote',
        name: 'Nabote de Jezreel',
        role: 'Acusado',
        avatar: '🍇',
        openingStatement: 'Longe de mim, do ponto de vista de Jeová, dar-te a herança dos meus antepassados!',
        crossExamQA: [
          {
            question: 'Por que recusaste uma oferta vantajosa do próprio rei?',
            answer: 'Não foi teimosia nem desrespeito ao rei. A Lei de Moisés proíbe transferir a herança familiar para fora da tribo. Eu devia obediência a Jeová acima da conveniência do palácio.',
            scriptureRef: '1 Reis 21:3; Levítico 25:23'
          }
        ]
      },
      {
        personaId: 'acabe',
        name: 'Rei Acabe',
        role: 'Acusação',
        avatar: '👑',
        openingStatement: 'Eu ofereci a Nabote uma vinha melhor ou o seu valor em prata, e ele recusou na minha cara.',
        crossExamQA: [
          {
            question: 'Sabias o que Jezabel escreveu nas cartas seladas com o teu anel?',
            answer: 'Eu fiquei amuado no leito sem comer, e deixei Jezabel tratar do assunto com os anciãos de Jezreel — colocando dois homens imprestáveis para acusar Nabote de amaldiçoar Deus e o rei.',
            scriptureRef: '1 Reis 21:4-13'
          }
        ]
      },
      {
        personaId: 'elias',
        name: 'Profeta Elias',
        role: 'Testemunha',
        avatar: '🔥',
        openingStatement: 'Assim diz Jeová: "Mataste e também tomaste posse?" No lugar onde os cães lamberam o sangue de Nabote, lamberão também o teu sangue!',
        crossExamQA: [
          {
            question: 'Por que a sentença recai sobre Acabe se foi Jezabel quem escreveu as cartas?',
            answer: 'Porque Acabe era o rei responsável pela justiça em Israel, consentiu com o selo real e foi imediatamente tomar posse da vinha roubada.',
            scriptureRef: '1 Reis 21:16-24'
          }
        ]
      }
    ],
    verdictQuestion: 'À luz da Lei de Israel, quem violou a justiça e deve ser responsabilizado?',
    verdictOptions: [
      {
        id: 'acabe_jezabel',
        label: 'Acabe e Jezabel são culpados de assassinato judicial e usurpação de herança',
        isBiblicallySound: true,
        feedback: 'Correto! Nabote agiu em estrita fidelidade à Lei Mosaica; Acabe e Jezabel armaram falso testemunho e derramaram sangue inocente.'
      },
      {
        id: 'nabote_desacato',
        label: 'Nabote foi culpado por recusar vender terras ao rei',
        isBiblicallySound: false,
        feedback: 'Incorreto: Em Israel, nenhum rei estava acima da Lei de Jeová sobre a herança ancestral das famílias.'
      }
    ],
    actualOutcome: 'Nabote e os seus filhos foram apedrejados injustamente, mas Elias confrontou Acabe na própria vinha. A dinastia de Acabe e Jezabel foi executada pelo Rei Jeú exatamente em Jezreel.',
    scriptureRefs: ['1 Reis 21:1-29', '2 Reis 9:25-37']
  },
  {
    id: 'trial_salomao_maes',
    title: 'O Julgamento das Duas Mães diante de Salomão',
    eraLabel: 'c. 1030 a.C.',
    location: 'Sala do Trono, Jerusalém',
    summary: 'Duas mulheres moram na mesma casa sem outras testemunhas. Um bebé morre durante a noite e ambas reivindicam o bebé vivo diante do jovem Rei Salomão.',
    applicableLaws: [
      'Ausência de testemunhas oculares (Deuteronômio 17:8-10): Casos difíceis devem ser levados ao juiz supremo para discernimento.'
    ],
    witnesses: [
      {
        personaId: 'salomao',
        name: 'Rei Salomão',
        role: 'Juiz',
        avatar: '👑',
        openingStatement: 'Esta diz: "Este é o meu filho, o que está vivo", e aquela diz: "Não, o meu filho é o vivo!" Trazei-me uma espada.',
        crossExamQA: [
          {
            question: 'Por que ordenaste que partissem o menino vivo em dois se a Lei proíbe matar inocentes?',
            answer: 'Eu jamais mataria a criança! Como não havia testemunhas na casa, a única forma de revelar a verdade oculta era provocar uma reação instantânea do coração materno diante de uma ameaça real.',
            scriptureRef: '1 Reis 3:24-27'
          }
        ]
      }
    ],
    verdictQuestion: 'Qual é o critério decisivo para identificar a mãe verdadeira sem testemunhas?',
    verdictOptions: [
      {
        id: 'sacrificio_amor',
        label: 'A verdadeira mãe prefere abrir mão da guarda para salvar a vida do filho',
        isBiblicallySound: true,
        feedback: 'Exato! O amor genuíno coloca o bem-estar e a vida do filho acima da disputa pessoal, enquanto a impostora aceitou a divisão.'
      },
      {
        id: 'sorteio',
        label: 'Decidir por sorteio simples já que não havia testemunhas',
        isBiblicallySound: false,
        feedback: 'Incorreto: Salomão pediu sabedoria a Jeová exatamente para discernir entre o bem e o mal sem deixar o destino da criança ao acaso.'
      }
    ],
    actualOutcome: 'Ao ouvir a ordem da espada, a mãe verdadeira suplicou que entregassem o bebé vivo à outra mulher. Salomão reconheceu-a imediatamente e todo Israel temeu o rei ao ver nele a sabedoria de Deus.',
    scriptureRefs: ['1 Reis 3:16-28']
  },
  {
    id: 'trial_paulo_agripa',
    title: 'Apóstolo Paulo diante de Festo e do Rei Herodes Agripa II',
    eraLabel: 'c. 58 d.C.',
    location: 'Sala de Audiências em Cesareia Marítima',
    summary: 'Após dois anos preso, Paulo apela para César e defende a sua fé diante do governador romano Festo e do Rei Agripa II, conhecedor dos costumes judaicos.',
    applicableLaws: [
      'Cidadania Romana (Atos 25:11): Todo cidadão romano tem direito de apelar diretamente ao tribunal de César em Roma.',
      'Lei Mosaica e Profetas: Paulo demonstra que a ressurreição não contradiz Moisés, mas cumpre as promessas feitas às doze tribos.'
    ],
    witnesses: [
      {
        personaId: 'paulo',
        name: 'Apóstolo Paulo',
        role: 'Acusado',
        avatar: '⚔️',
        openingStatement: 'Não cometi nenhum pecado contra a Lei dos judeus, nem contra o Templo, nem contra César.',
        crossExamQA: [
          {
            question: 'Por que apelaste para César em vez de voltar a ser julgado em Jerusalém?',
            answer: 'Porque os judeus planeavam uma emboscada no caminho para me matar. Como cidadão romano diante do tribunal de César, ninguém tem o direito de me entregar por favor político.',
            scriptureRef: 'Atos 25:3-11'
          },
          {
            question: 'O que declaraste diretamente ao Rei Agripa?',
            answer: 'Não disse nada além do que os Profetas e Moisés disseram que havia de acontecer: que o Cristo sofreria e seria o primeiro a ressuscitar dentre os mortos, anunciando luz ao povo e às nações.',
            scriptureRef: 'Atos 26:22-23'
          }
        ]
      },
      {
        personaId: 'lucas',
        name: 'Lucas, o Médico e Cronista',
        role: 'Testemunha',
        avatar: '🩺',
        openingStatement: 'Acompanhei este processo em Cesareia e registei fielmente o veredicto privado de Festo e Agripa.',
        crossExamQA: [
          {
            question: 'O que concluiu o Rei Agripa após ouvir a defesa de Paulo?',
            answer: 'Agripa disse a Festo: "Este homem não faz nada que mereça a morte ou prisão. Podia ser posto em liberdade se não tivesse apelado para César!"',
            scriptureRef: 'Atos 26:31-32'
          }
        ]
      }
    ],
    verdictQuestion: 'Qual é o veredicto jurídico correto neste processo?',
    verdictOptions: [
      {
        id: 'inocente_romano',
        label: 'Inocente de crime civil ou religioso — enviar a César por causa do apelo',
        isBiblicallySound: true,
        feedback: 'Exato! Tanto Festo quanto Agripa reconheceram que Paulo era inocente e só seguiu para Roma por causa do seu apelo legal a César.'
      },
      {
        id: 'culpado_profanacao',
        label: 'Culpado de profanar o Templo',
        isBiblicallySound: false,
        feedback: 'Incorreto: Paulo foi ao Templo purificado para cumprir um voto; nenhuma testemunha apresentou prova de profanação.'
      }
    ],
    actualOutcome: 'Embora reconhecido inocente, o apelo de Paulo garantiu a sua viagem oficial até Roma sob escolta, onde deu testemunho na própria capital do Império.',
    scriptureRefs: ['Atos 25:1–26:32']
  },
  {
    id: 'trial_daniel_leoes',
    title: 'Daniel diante dos Sátrapas e do Rei Dario',
    eraLabel: 'c. 538 a.C.',
    location: 'Palácio de Babilónia (Sob Domínio Medo-Persa)',
    summary: 'Invejosos da integridade de Daniel, os sátrapas convencem o Rei Dario a assinar uma lei irrevogável proibindo qualquer petição a deuses ou homens por trinta dias, exceto ao rei.',
    applicableLaws: [
      'Lei dos Medos e Persas (Daniel 6:8, 12): Um decreto real selado não pode ser revogado nem pelo próprio rei.',
      'Primeiro Mandamento (Êxodo 20:3; Daniel 6:10): A devoção exclusiva pertence somente a Jeová.'
    ],
    witnesses: [
      {
        personaId: 'daniel',
        name: 'Profeta Daniel',
        role: 'Acusado',
        avatar: '🦁',
        openingStatement: 'Mesmo sabendo que o decreto fora assinado, continuei a ajoelhar-me três vezes ao dia com as janelas abertas na direção de Jerusalém, orando e dando graças ao meu Deus, como sempre fizera.',
        crossExamQA: [
          {
            question: 'Por que não oraste apenas em segredo durante trinta dias para evitar a cova dos leões?',
            answer: 'Mudar o meu hábito público de oração por medo humano teria parecido negar a minha lealdade a Jeová diante dos oficiais. Obedecer a Deus vale mais do que preservar a vida física.',
            scriptureRef: 'Daniel 6:10'
          },
          {
            question: 'O que aconteceu dentro da cova durante a noite?',
            answer: 'O meu Deus enviou o Seu anjo e fechou a boca dos leões, e eles não me fizeram mal nenhum, porque fui achado inocente diante Dele e também diante do rei.',
            scriptureRef: 'Daniel 6:22'
          }
        ]
      },
      {
        personaId: 'dario_medo',
        name: 'Rei Dario, o Medo',
        role: 'Juiz',
        avatar: '👑',
        openingStatement: 'Fui enganado pela bajulação dos príncipes. Passei a noite inteira sem dormir e em jejum, esperando que o Deus a quem Daniel serve continuamente o livrasse.',
        crossExamQA: [
          {
            question: 'O que fizeste ao amanhecer quando encontraste Daniel vivo?',
            answer: 'Mandei tirá-lo imediatamente da cova, ordenei que os acusadores maliciosos fossem lançados nela e promulguei um decreto em todo o reino para que se respeitasse o Deus vivo de Daniel.',
            scriptureRef: 'Daniel 6:23-27'
          }
        ]
      }
    ],
    verdictQuestion: 'Como julgas a atitude de Daniel diante de uma lei humana que colide com a lei de Deus?',
    verdictOptions: [
      {
        id: 'daniel_inocente',
        label: 'Daniel é inocente — a lei divina tem primazia sobre decretos humanos injustos',
        isBiblicallySound: true,
        feedback: 'Exato! Daniel manteve integridade pacífica sem conspirar contra o rei, e Jeová vindicou-o milagrosamente.'
      },
      {
        id: 'daniel_desobediente',
        label: 'Daniel deveria ter suspendido as orações por 30 dias',
        isBiblicallySound: false,
        feedback: 'Incorreto: Quando uma lei humana proíbe a adoração ao Criador, o servo fiel não negocia a sua consciência.'
      }
    ],
    actualOutcome: 'Nenhum ferimento foi encontrado em Daniel porque confiou no seu Deus; os sátrapas conspiradores caíram na própria armadilha.',
    scriptureRefs: ['Daniel 6:1-28']
  },
  {
    id: 'trial_elias_carmelo',
    title: 'O Desafio no Monte Carmelo: Jeová vs. Baal',
    eraLabel: 'c. 920 a.C.',
    location: 'Cume do Monte Carmelo, Reino de Israel',
    summary: 'Após três anos e meio de seca, o profeta Elias convoca o Rei Acabe, 450 profetas de Baal e todo o povo para decidir publicamente quem é o Deus verdadeiro.',
    applicableLaws: [
      'Pacto da Lei (Deuteronômio 13:1-5; 18:20): Falsa profecia e incitação à idolatria são crimes capitais em Israel.'
    ],
    witnesses: [
      {
        personaId: 'elias',
        name: 'Profeta Elias',
        role: 'Acusação',
        avatar: '🔥',
        openingStatement: 'Até quando claudicareis entre duas opiniões diferentes? Se Jeová é o verdadeiro Deus, segui-O; mas se é Baal, segui-o!',
        crossExamQA: [
          {
            question: 'Por que mandaste encharcar o teu altar com doze talhas de água antes de orar?',
            answer: 'Para eliminar qualquer dúvida ou truque humano. Quando o fogo de Jeová desceu, consumiu o holocausto, a lenha, as pedras, o pó e lambeu até a água na vala!',
            scriptureRef: '1 Reis 18:33-38'
          }
        ]
      },
      {
        personaId: 'acabe',
        name: 'Rei Acabe',
        role: 'Testemunha',
        avatar: '⚠️',
        openingStatement: 'Os 450 profetas de Baal clamaram da manhã até à tarde e cortaram-se com facas, mas não houve voz nem resposta alguma.',
        crossExamQA: [
          {
            question: 'Qual foi a reação do povo ao ver o fogo cair do céu?',
            answer: 'Todo o povo caiu com o rosto por terra e exclamou: "Jeová é o verdadeiro Deus! Jeová é o verdadeiro Deus!" — e logo depois veio uma grande chuva.',
            scriptureRef: '1 Reis 18:39-45'
          }
        ]
      }
    ],
    verdictQuestion: 'Que prova encerrou o julgamento no Monte Carmelo?',
    verdictOptions: [
      {
        id: 'jeova_unico_deus',
        label: 'Jeová respondeu com fogo e chuva, provando que Baal é um ídolo sem vida',
        isBiblicallySound: true,
        feedback: 'Exato! A prova pública diante de toda a nação desmascarou o culto a Baal e confirmou Jeová como o único Deus verdadeiro.'
      },
      {
        id: 'ambos_iguais',
        label: 'Israel podia misturar o culto a Jeová com o de Baal',
        isBiblicallySound: false,
        feedback: 'Incorreto: Elias condenou exatamente essa dupla opinião; Jeová exige devoção exclusiva.'
      }
    ],
    actualOutcome: 'Os falsos profetas de Baal foram executados no ribeiro Quisom conforme a Lei Mosaica, e Jeová encerrou a seca enviando chuva abundante.',
    scriptureRefs: ['1 Reis 18:17-46']
  },
  {
    id: 'trial_ester_hama',
    title: 'O Banquete do Juízo: Rainha Ester vs. Hamã',
    eraLabel: 'c. 474 a.C.',
    location: 'Palácio Real de Susã, Pérsia',
    summary: 'No segundo banquete preparado por Ester, a rainha revela ao Rei Assuero que o primeiro-ministro Hamã tramou o extermínio dela e de todo o seu povo.',
    applicableLaws: [
      'Lei Imperial Persa (Ester 4:11; 8:8): Ninguém entra perante o rei sem ser chamado, e um decreto selado não pode ser anulado — apenas contrabalançado por novo decreto.'
    ],
    witnesses: [
      {
        personaId: 'ester',
        name: 'Rainha Ester',
        role: 'Acusação',
        avatar: '👑',
        openingStatement: 'Se achei favor aos teus olhos, ó rei, seja-me dada a minha própria vida e a do meu povo! Porque fomos vendidos para sermos destruídos, mortos e aniquilados.',
        crossExamQA: [
          {
            question: 'Por que esperaste até ao segundo banquete para acusar Hamã?',
            answer: 'Precisava de sabedoria e do tempo de Deus. Na noite entre os dois banquetes, o rei perdeu o sono e descobriu nos registos que Mardoqueu lhe salvara a vida!',
            scriptureRef: 'Ester 5:4–6:11'
          }
        ]
      },
      {
        personaId: 'assuero_persia',
        name: 'Rei Assuero (Xerxes I)',
        role: 'Juiz',
        avatar: '💍',
        openingStatement: 'Quem é esse, e onde está aquele que se atreveu a fazer tal coisa? Ao saber que era o perverso Hamã, levantei-me furioso para o jardim.',
        crossExamQA: [
          {
            question: 'Como resolveste o decreto anterior que não podia ser revogado?',
            answer: 'Entreguei o meu anel de selar a Mardoqueu e autorizei um segundo decreto permitindo aos judeus reunir-se e defender as suas vidas em todas as 127 províncias.',
            scriptureRef: 'Ester 8:2-11'
          }
        ]
      }
    ],
    verdictQuestion: 'Qual foi o ponto de viragem decisivo neste processo?',
    verdictOptions: [
      {
        id: 'coragem_sabedoria',
        label: 'A coragem de Ester aliada à providência divina na noite de insónia do rei',
        isBiblicallySound: true,
        feedback: 'Exato! Ester arriscou a vida após três dias de jejum, e Deus orquestrou os acontecimentos para livrar o Seu povo.'
      },
      {
        id: 'forca_mardoqueu',
        label: 'Uma revolta armada secreta de Mardoqueu contra Susã',
        isBiblicallySound: false,
        feedback: 'Incorreto: Mardoqueu era leal ao rei (chegou a denunciar uma conspiração contra ele) e agiu dentro da legalidade e da fé.'
      }
    ],
    actualOutcome: 'Hamã foi executado na mesma forca que preparara para Mardoqueu, e os judeus celebraram o grande livramento.',
    scriptureRefs: ['Ester 4:1–9:32']
  }
];

export const YEAR_CHRONICLES: YearChronicle[] = [
  {
    id: 'year_1000ac',
    yearLabel: 'c. 1000 a.C.',
    editionNumber: 'Edição Real de Jerusalém',
    headline: 'Salomão Consolida o Templo e Recebe Embaixadores de Sabá e Tiro',
    subheadline: 'Paz de fronteira a fronteira do Eufrates até à fronteira do Egito',
    politicalPowers: [
      { region: 'Israel Unido', ruler: 'Rei Salomão (Filho de Davi)' },
      { region: 'Fenícia (Tiro)', ruler: 'Rei Hirão (Aliado na madeira de cedro)' },
      { region: 'Arábia / Sabá', ruler: 'Rainha de Sabá (Visita diplomática)' }
    ],
    livingProphetsAndWitnesses: ['Profeta Natã (idoso)', 'Aías de Siló', 'Ido, o Vidente', 'Salomão'],
    booksBeingWritten: ['Provérbios', 'Cântico dos Cânticos', 'Eclesiastes (mais tarde no reinado)'],
    dispatches: [
      {
        tag: 'TEMPLO',
        title: 'Cedros do Líbano chegam a Jope para a Casa de Jeová',
        summary: 'Sob tratado entre Salomão e Hirão de Tiro, milhares de trabalhadores erguem o santuário em Jerusalém sem ruído de martelo nem machado no recinto.',
        scriptureRef: '1 Reis 5–6'
      },
      {
        tag: 'DIPLOMACIA',
        title: 'Rainha de Sabá testa o Rei com enigmas difíceis',
        summary: 'Impressionada pela justiça e ordem no palácio, a soberana declara que nem metade da sabedoria de Salomão lhe havia sido contada.',
        scriptureRef: '1 Reis 10:1-9'
      }
    ],
    interviewPersonaIds: ['salomao', 'hirao_tiro', 'rainha_saba', 'nata_profeta']
  },
  {
    id: 'year_740ac',
    yearLabel: '740 a.C.',
    editionNumber: 'Edição Crítica do Norte & Judá',
    headline: 'Cai Samaria Após Três Anos de Cerco Assírio; Ezequias Reforma Judá',
    subheadline: 'O Reino das Dez Tribos vai para o exílio por rejeitar os profetas durante dois séculos',
    politicalPowers: [
      { region: 'Reino do Norte (Israel)', ruler: 'Rei Oseias (Último rei)' },
      { region: 'Reino do Sul (Judá)', ruler: 'Rei Ezequias (Filho de Acaz)' },
      { region: 'Império Assírio', ruler: 'Salmaneser V / Sargão II' }
    ],
    livingProphetsAndWitnesses: ['Isaías', 'Oseias (profeta)', 'Miqueias'],
    booksBeingWritten: ['Isaías', 'Oseias', 'Miqueias'],
    dispatches: [
      {
        tag: 'QUEDA DE SAMARIA',
        title: 'Fim do Reino das Dez Tribos após aliança fracassada com o Egito',
        summary: 'Depois de 3 anos de cerco, as forças assírias deportam o povo de Samaria para a Assíria e a Média, cumprindo os avisos de Amós e Oseias.',
        scriptureRef: '2 Reis 17:1-18'
      },
      {
        tag: 'REFORMA EM JUDÁ',
        title: 'Ezequias reabre o Templo e celebra a maior Páscoa desde Salomão',
        summary: 'Enquanto o Norte cai na idolatria, Judá destrói a serpente de cobre e até os postes sagrados, voltando a adorar somente a Jeová.',
        scriptureRef: '2 Reis 18:1-6; 2 Crônicas 30'
      }
    ],
    interviewPersonaIds: ['oseias_rei', 'ezequias', 'isaias', 'miqueias', 'oseias']
  },
  {
    id: 'year_607ac',
    yearLabel: '607 a.C.',
    editionNumber: 'Edição da Desolação de Sião',
    headline: 'Muros de Jerusalém São Rompidos; Templo Incendiado no 5.º Mês',
    subheadline: 'Iniciam-se os 70 anos de desolação completa de Judá conforme a profecia de Jeremias',
    politicalPowers: [
      { region: 'Judá', ruler: 'Rei Zedequias (Último rei antes do exílio) -> Governador Gedalias' },
      { region: 'Império Babilónico', ruler: 'Rei Nabucodonosor II' },
      { region: 'Egito', ruler: 'Faraó Hofra' }
    ],
    livingProphetsAndWitnesses: ['Jeremias', 'Baruque', 'Ezequiel (no Quebar)', 'Daniel (em Babilónia)', 'Obadias'],
    booksBeingWritten: ['Jeremias', 'Lamentações', 'Ezequiel'],
    dispatches: [
      {
        tag: 'JERUSALÉM',
        title: 'Zedequias foge de noite e é capturado nas planícies de Jericó',
        summary: 'Por temer os príncipes mais do que a palavra de Jeová, o último rei de Judá recusa render-se e perde a vista em Ribla.',
        scriptureRef: '2 Reis 25:1-7; Jeremias 38:14-23'
      },
      {
        tag: 'MIZPÁ',
        title: 'Jeremias é poupado e permanece com Gedalias entre os pobres da terra',
        summary: 'Nabucodonosor ordena bom tratamento a Jeremias; em Mizpá, Gedalias exorta os sobreviventes a cultivar as vinhas em paz.',
        scriptureRef: 'Jeremias 39:11–40:12'
      }
    ],
    interviewPersonaIds: ['jeremias', 'baruque', 'zedequias', 'gedalias', 'ezequiel', 'nabucodonosor']
  },
  {
    id: 'year_539ac',
    yearLabel: '539 a.C.',
    editionNumber: 'Edição da Noite de Babilónia',
    headline: 'Babilónia Cai em Uma Única Noite Enquanto Belsazar Festeja',
    subheadline: 'MENE, TEQUEL, PARSIM: Os exércitos de Ciro desviam o Eufrates e entram pelos portões',
    politicalPowers: [
      { region: 'Babilónia (Sitiada)', ruler: 'Nabonido & Co-Regente Belsazar' },
      { region: 'Império Medo-Persa', ruler: 'Ciro, o Grande & Dario, o Medo' }
    ],
    livingProphetsAndWitnesses: ['Daniel (idoso, c. 80 anos)', 'Zorobabel', 'Mardoqueu'],
    booksBeingWritten: ['Daniel (capítulos finais)'],
    dispatches: [
      {
        tag: 'ESCRITA NA PAREDE',
        title: 'Dedos escrevem no reboco diante de mil nobres no banquete real',
        summary: 'Após profanar os vasos de ouro do Templo de Jerusalém, Belsazar vê Daniel interpretar a sentença divina — e morre na mesma noite.',
        scriptureRef: 'Daniel 5:1-31'
      },
      {
        tag: 'PROFECIA CUMPRIDA',
        title: 'Ciro entra na cidade exatamente como Isaías predissera 200 anos antes',
        summary: 'Nomeado por Jeová antes de nascer, o conquistador persa prepara o terreno para o decreto de libertação dos judeus após 70 anos.',
        scriptureRef: 'Isaías 44:28–45:1; Esdras 1:1-4'
      }
    ],
    interviewPersonaIds: ['daniel', 'belsazar', 'dario_medo', 'ciro_rei']
  },
  {
    id: 'year_33dc',
    yearLabel: '33 d.C.',
    editionNumber: 'Edição do Cumprimento Messiânico',
    headline: 'Jesus de Nazaré Entra em Jerusalém, Morre no Madeiro e Ressuscita ao 3.º Dia',
    subheadline: 'Cinquenta dias depois, o espírito é derramado no Pentecostes e 3.000 tornam-se discípulos',
    politicalPowers: [
      { region: 'Império Romano', ruler: 'Imperador Tibério César' },
      { region: 'Judeia (Prefeitura)', ruler: 'Pôncio Pilatos' },
      { region: 'Galileia & Pereia', ruler: 'Herodes Antipas' }
    ],
    livingProphetsAndWitnesses: ['Jesus Cristo', 'Os 12 Apóstolos (com Matias)', 'Maria', 'Nicodemos', 'Lázaro'],
    booksBeingWritten: ['Testemunho ocular que baseará Mateus, Marcos, Lucas e João'],
    dispatches: [
      {
        tag: 'PÁSCOA DE NISÃ',
        title: 'Cortina do santuário rasga-se de alto a baixo ao meio da tarde',
        summary: 'Após dar a sua vida humana perfeita no madeiro conforme a Lei, Jesus é ressuscitado pelo Pai ao terceiro dia diante de testemunhas.',
        scriptureRef: 'Mateus 27:50-54; 28:1-10'
      },
      {
        tag: 'PENTECOSTES',
        title: 'Pedro discursa com coragem e cita o profeta Joel diante de multidões',
        summary: 'Peregrinos de todo o Mediterrâneo ouvem as coisas magníficas de Deus na sua própria língua e levam as boas novas às suas terras.',
        scriptureRef: 'Atos 2:1-41'
      }
    ],
    interviewPersonaIds: ['jesus_cristo', 'pedro', 'poncio_pilatos', 'caifas', 'nicodemos', 'maria_madalena']
  },
  {
    id: 'year_56dc',
    yearLabel: '56 d.C.',
    editionNumber: 'Edição da Expansão Apostólica',
    headline: 'Paulo Escreve aos Romanos em Corinto; Febe Parte pelo Mar com a Carta',
    subheadline: 'Congregações florescem da Síria à Acaia enquanto a ajuda aos irmãos da Judeia é organizada',
    politicalPowers: [
      { region: 'Império Romano', ruler: 'Imperador Nero' },
      { region: 'Judeia', ruler: 'Procurador Félix' }
    ],
    livingProphetsAndWitnesses: ['Paulo', 'Lucas', 'Timóteo', 'Ágabo', 'Febe de Cencreia', 'Priscila e Áquila'],
    booksBeingWritten: ['Romanos', '2 Coríntios'],
    dispatches: [
      {
        tag: 'CORINTO & CENCREIA',
        title: 'Febe, ministra de Cencreia, leva o pergaminho aos cristãos de Roma',
        summary: 'Recomendada por Paulo como protetora de muitos, Febe atravessa o mar levando uma das cartas mais profundas das Escrituras Gregas.',
        scriptureRef: 'Romanos 16:1-2'
      },
      {
        tag: 'CESAREIA',
        title: 'Ágabo e as quatro filhas profetisas de Filipe recebem Paulo no caminho',
        summary: 'Com o próprio cinto de Paulo, o profeta Ágabo anuncia as cadeias que o aguardam em Jerusalém.',
        scriptureRef: 'Atos 21:8-14'
      }
    ],
    interviewPersonaIds: ['paulo', 'febe', 'lucas', 'timoteo', 'agabo', 'filhas_filipe']
  },
  {
    id: 'year_1513ac',
    yearLabel: '1513 a.C.',
    editionNumber: 'Edição da Libertação do Egito',
    headline: 'Dez Pragas Atingem os Deuses do Egito; Israel Atravessa o Mar Vermelho',
    subheadline: 'Nação recém-liberta recebe a Lei no Monte Sinai e inaugura a Páscoa',
    politicalPowers: [
      { region: 'Egito', ruler: 'Faraó do Êxodo' },
      { region: 'Israel no Deserto', ruler: 'Moisés (Mediador do Pacto)' }
    ],
    livingProphetsAndWitnesses: ['Moisés', 'Sumo Sacerdote Arão', 'Profetisa Miriã', 'Josué', 'Calebe'],
    booksBeingWritten: ['Gênesis', 'Êxodo (início)', 'Jó (concluído por Moisés em Midiã)'],
    dispatches: [
      {
        tag: 'PÁSCOA & ÊXODO',
        title: 'Sangue nos umbrais protege os primogénitos em Gósen',
        summary: 'Após a décima praga, o Faraó deixa partir centenas de milhares de israelitas; dias depois, o seu exército perece no Mar Vermelho.',
        scriptureRef: 'Êxodo 12–14'
      },
      {
        tag: 'SINAI',
        title: 'Dez Mandamentos gravados em tábuas de pedra',
        summary: 'Jeová estabelece o pacto da Lei com Israel junto ao monte Horebe e ordena a construção do tabernáculo.',
        scriptureRef: 'Êxodo 19–20'
      }
    ],
    interviewPersonaIds: ['moises', 'arao', 'miria', 'farao_exodo', 'josue']
  },
  {
    id: 'year_455ac',
    yearLabel: '455 a.C.',
    editionNumber: 'Edição da Reconstrução de Jerusalém',
    headline: 'Muralhas de Jerusalém Reerguidas em 52 Dias Sob Liderança de Neemias',
    subheadline: 'Decreto de Artaxerxes no 20.º ano marca o início da contagem profética das 70 semanas',
    politicalPowers: [
      { region: 'Império Persa', ruler: 'Rei Artaxerxes I' },
      { region: 'Província de Judá', ruler: 'Governador Neemias' }
    ],
    livingProphetsAndWitnesses: ['Neemias', 'Esdras', 'Malaquias (contemporâneo do período)'],
    booksBeingWritten: ['Neemias', 'Crónicas', 'Malaquias'],
    dispatches: [
      {
        tag: 'MURALHAS',
        title: 'Construtores trabalham com uma mão na obra e a outra na arma',
        summary: 'Apesar das ameaças de Sambalate e Tobias, os portões e muros de Jerusalém ficam prontos em apenas cinquenta e dois dias.',
        scriptureRef: 'Neemias 2–6'
      },
      {
        tag: 'LEITURA DA LEI',
        title: 'Esdras lê o Livro da Lei desde a alvorada até ao meio-dia',
        summary: 'O povo chora de arrependimento e depois celebra com grande alegria a Festa das Barracas.',
        scriptureRef: 'Neemias 8:1-18'
      }
    ],
    interviewPersonaIds: ['neemias', 'esdras', 'artaxerxes', 'malaquias']
  },
  {
    id: 'year_70dc',
    yearLabel: '70 d.C.',
    editionNumber: 'Edição do Juízo Sobre Jerusalém',
    headline: 'Legiões de Tito Cercam e Destroem Jerusalém; Cristãos Fogem Para Pela',
    subheadline: 'Cumpre-se ponto por ponto o aviso dado por Jesus em Mateus 24 e Lucas 21',
    politicalPowers: [
      { region: 'Império Romano', ruler: 'Imperador Vespasiano & General Tito' }
    ],
    livingProphetsAndWitnesses: ['Apóstolo João (em Éfeso)', 'Flávio Josefo (testemunha ocular do cerco)'],
    booksBeingWritten: ['Preparação final do período apostólico antes do Evangelho de João e Apocalipse'],
    dispatches: [
      {
        tag: 'MATEUS 24 CUMPRIDO',
        title: 'Cristãos recordam o aviso de fugir para os montes após a retirada de Céstio Galo',
        summary: 'Nenhuma congregação cristã pereceu na cidade sitiada porque obedeceu à instrução profética de Jesus dada quase 40 anos antes.',
        scriptureRef: 'Lucas 21:20-24; Mateus 24:15-16'
      },
      {
        tag: 'TEMPLO',
        title: 'Não fica pedra sobre pedra no segundo Templo',
        summary: 'O historiador Flávio Josefo documenta a fome extrema e o incêndio do santuário durante o cerco romano.',
        scriptureRef: 'Marcos 13:1-2'
      }
    ],
    interviewPersonaIds: ['joao_apostolo', 'lucas']
  }
];

export const WHAT_IF_SCENARIOS: WhatIfScenario[] = [
  {
    id: 'whatif_roboao',
    title: 'A Encruzilhada de Siquém (997 a.C.)',
    historicalContext: 'Após a morte de Salomão, as tribos reuniram-se em Siquém pedindo alívio dos pesados encargos para confirmar Roboão como rei.',
    protagonistPersonaId: 'roboao',
    protagonistName: 'Rei Roboão',
    protagonistAvatar: '👑',
    crossroadsQuestion: 'E se Roboão tivesse ouvido os anciãos experientes em vez dos seus jovens amigos?',
    alternativeChoiceLabel: 'E se Roboão tivesse respondido com brandura e servido o povo?',
    alternativeChain: [
      'As dez tribos do Norte teriam permanecido leais à casa de Davi em Siquém, evitando a divisão imediata.',
      'Não teria havido a guerra fria nem a criação dos bezerros de ouro políticos de Jeroboão em Betel e Dã.',
      'Ainda assim, a profecia de Aías já indicava que a idolatria anterior de Salomão cobraria um preço político — mas Roboão teria evitado ser lembrado pela arrogância.'
    ],
    actualChoiceLabel: 'Decisão Real de Roboão ("O meu dedo mindinho será mais grosso que os lombos do meu pai")',
    actualBiblicalRecord: 'Dez tribos rebelaram-se na mesma hora ("Para as tuas tendas, ó Israel!"), coroando Jeroboão I. Roboão ficou apenas com Judá e Benjamim.',
    spiritualLesson: 'A liderança verdadeira segundo Deus conquista respeito pelo serviço humilde, nunca pela ameaça ou dureza.',
    scriptureRefs: ['1 Reis 12:1-19', '2 Crônicas 10:1-19']
  },
  {
    id: 'whatif_jonas',
    title: 'O Porto de Jope (c. 844 a.C.)',
    historicalContext: 'Jeová ordenou a Jonas que fosse à grande e violenta capital assíria de Nínive para proclamar juízo contra a sua maldade.',
    protagonistPersonaId: 'jonas',
    protagonistName: 'Profeta Jonas',
    protagonistAvatar: '🐋',
    crossroadsQuestion: 'E se Jonas tivesse ido diretamente para Nínive sem fugir num navio para Társis?',
    alternativeChoiceLabel: 'E se Jonas tivesse obedecido logo no primeiro dia?',
    alternativeChain: [
      'Ele não teria enfrentado a tempestade, nem colocado em risco a vida dos marinheiros fenícios, nem passado três dias dentro do grande peixe.',
      'Por outro lado, o próprio sinal profético de três dias e três noites — que Jesus citaria séculos depois — não teria acontecido dessa forma.',
      'Além disso, os marinheiros pagãos não teriam testemunhado a tempestade acalmar e feito votos a Jeová.'
    ],
    actualChoiceLabel: 'Decisão Real de Jonas (Fugir para Társis -> Peixe -> Pregação em Nínive)',
    actualBiblicalRecord: 'Jonas fugiu, foi lançado ao mar, preservado por um grande peixe, orou arrependido e pregou em Nínive. Todo o povo — do rei aos habitantes — arrependeu-se e Jeová poupou a cidade.',
    spiritualLesson: 'Mesmo quando um servo falha inicialmente por medo ou preconceito, a misericórdia de Jeová alcança até nações distantes quando há arrependimento sincero.',
    scriptureRefs: ['Jonas 1:1–4:11']
  },
  {
    id: 'whatif_acaz',
    title: 'O Aqueduto de Jerusalém (c. 759 a.C.)',
    historicalContext: 'Síria e Israel cercavam Jerusalém. Isaías encontrou o Rei Acaz e ofereceu um sinal da parte de Jeová para provar que os dois reis inimigos cairiam.',
    protagonistPersonaId: 'acaz',
    protagonistName: 'Rei Acaz',
    protagonistAvatar: '⚠️',
    crossroadsQuestion: 'E se Acaz tivesse confiado em Jeová e aceitado o sinal oferecido por Isaías?',
    alternativeChoiceLabel: 'E se Acaz tivesse dito: "Confio em Jeová e não pagarei tributo à Assíria"?',
    alternativeChain: [
      'Judá não teria entregado a prata e o ouro do Templo a Tiglate-Pileser III.',
      'Não teria aberto as portas à vassalagem assíria que mais tarde quase destruiu Jerusalém nos dias de Ezequias.',
      'Acaz não teria copiado o altar pagão de Damasco nem fechado as portas do Templo de Jeová.'
    ],
    actualChoiceLabel: 'Decisão Real de Acaz (Recusar o sinal com falsa piedade e chamar a Assíria)',
    actualBiblicalRecord: 'Acaz chamou a Assíria de "meu pai", pagou com tesouros do Templo e fechou a casa de Deus. A Assíria não o fortaleceu, mas oprimiu Judá.',
    spiritualLesson: 'Alianças humanas baseadas no medo substituem a proteção de Deus por uma escravidão ainda maior.',
    scriptureRefs: ['Isaías 7:1-17', '2 Reis 16:5-18', '2 Crônicas 28:16-23']
  },
  {
    id: 'whatif_zedequias',
    title: 'A Audiência Secreta em Jerusalém (c. 608 a.C.)',
    historicalContext: 'Babilónia sitiava Jerusalém. Zedequias chamou Jeremias em segredo e ouviu claramente: "Se saíres aos príncipes de Babilónia, a tua alma viverá e esta cidade não será queimada."',
    protagonistPersonaId: 'zedequias',
    protagonistName: 'Rei Zedequias',
    protagonistAvatar: '🏚️',
    crossroadsQuestion: 'E se Zedequias tivesse vencido o medo dos nobres e saído para se render conforme Jeová ordenou?',
    alternativeChoiceLabel: 'E se Zedequias tivesse obedecido à voz de Jeová transmitida por Jeremias?',
    alternativeChain: [
      'Jerusalém e possivelmente a vida da sua família real teriam sido poupadas do incêndio e da matança em Ribla.',
      'O próprio Zedequias teria vivido em paz em vez de ver os seus filhos mortos e perder a visão.',
      'Ainda haveria sujeição a Babilónia pelo período decretado, mas sem o trauma sangrento da resistência obstinada.'
    ],
    actualChoiceLabel: 'Decisão Real de Zedequias ("Tenho medo dos judeus" -> Fuga Noturna)',
    actualBiblicalRecord: 'Por temer o escárnio dos homens mais do que a Deus, Zedequias resistiu até o muro ser rompido em 607 a.C., fugiu de noite, foi capturado e cegado em Ribla.',
    spiritualLesson: 'O temor aos homens é um laço fatal; a obediência a uma instrução divina clara vale mais que a aprovação de uma corte inteira.',
    scriptureRefs: ['Jeremias 38:14-23', '2 Reis 25:1-7']
  },
  {
    id: 'whatif_ester',
    title: 'O Palácio de Susã (c. 474 a.C.)',
    historicalContext: 'Hamã obteve um decreto selado com o anel do Rei Assuero para exterminar todos os judeus do Império Persa. Entrar diante do rei sem ser chamada significava pena de morte.',
    protagonistPersonaId: 'ester',
    protagonistName: 'Rainha Ester',
    protagonistAvatar: '👑',
    crossroadsQuestion: 'E se Ester tivesse permanecido em silêncio no harém real para proteger a própria pele?',
    alternativeChoiceLabel: 'E se Ester tivesse recusado o apelo de Mardoqueu por medo da lei persa?',
    alternativeChain: [
      'Como Mardoqueu advertiu: "O alívio e o livramento para os judeus surgiriam de outro lugar" — pois a promessa de Jeová de preservar a linhagem do Messias não falharia.',
      'Contudo, Ester e a casa do seu pai pereceriam e perderiam o privilégio de serem usados por Deus naquela hora decisiva.'
    ],
    actualChoiceLabel: 'Decisão Real de Ester ("Se eu perecer, pereci" + Jejum de 3 dias)',
    actualBiblicalRecord: 'Ester jejuou, apresentou-se com sabedoria ao rei, expôs a trama de Hamã em dois banquetes e salvou todo o seu povo em 127 províncias.',
    spiritualLesson: 'Quem sabe se não foi precisamente para um momento como este que chegaste à tua posição? Deus cumpre o Seu propósito — cabe a nós escolher fazer parte dele com coragem.',
    scriptureRefs: ['Ester 4:1-17', 'Ester 7:1-10']
  },
  {
    id: 'whatif_davi_engedi',
    title: 'A Caverna de En-Gedi (c. 1080 a.C.)',
    historicalContext: 'Saul entrou sozinho numa caverna em En-Gedi onde Davi e os seus homens estavam escondidos. Os companheiros de Davi disseram que era a oportunidade perfeita para matar o rei.',
    protagonistPersonaId: 'davi',
    protagonistName: 'Rei Davi',
    protagonistAvatar: '👑',
    crossroadsQuestion: 'E se Davi tivesse cedido aos seus homens e matado Saul na caverna?',
    alternativeChoiceLabel: 'E se Davi tivesse tomado o trono pela força ali mesmo?',
    alternativeChain: [
      'Davi teria derramado o sangue do ungido de Jeová pelas próprias mãos, manchando a sua consciência e o início do seu reinado.',
      'As tribos leais a Saul e Benjamim provavelmente teriam desencadeado uma guerra civil sangrenta muito mais longa contra Davi.',
      'Ele não teria demonstrado a submissão exemplar ao tempo de Jeová que inspirou os seus salmos.'
    ],
    actualChoiceLabel: 'Decisão Real de Davi (Cortar apenas a ponta do manto e esperar por Deus)',
    actualBiblicalRecord: 'Davi impediu os seus homens com palavras firmes e só sentiu remorso por ter cortado a borda do manto de Saul. Até Saul chorou e reconheceu a justiça de Davi.',
    spiritualLesson: 'Nunca forces uma bênção prometida por Deus usando métodos que violam os princípios Dele — espera pelo tempo de Jeová.',
    scriptureRefs: ['1 Samuel 24:1-22']
  },
  {
    id: 'whatif_asa_siria',
    title: 'A Velhice do Rei Asa (c. 941 a.C.)',
    historicalContext: 'Baasa de Israel fortificava Ramá contra Judá. Em vez de orar como fizera contra um milhão de etíopes, o idoso Rei Asa esvaziou os tesouros do Templo para pagar ao rei da Síria.',
    protagonistPersonaId: 'asa_rei',
    protagonistName: 'Rei Asa',
    protagonistAvatar: '🛡️',
    crossroadsQuestion: 'E se o Rei Asa tivesse orado a Jeová diante de Baasa tal como orou diante de Zerá?',
    alternativeChoiceLabel: 'E se Asa tivesse confiado em Deus em vez de subornar Ben-Hadade da Síria?',
    alternativeChain: [
      'Como o vidente Hanani explicou, Jeová teria entregue nas mãos de Asa tanto o exército de Israel como o da Síria.',
      'Os tesouros do Templo não teriam sido entregues a um rei pagão.',
      'Judá teria desfrutado de paz contínua em vez de enfrentar guerras nos últimos anos de Asa.'
    ],
    actualChoiceLabel: 'Decisão Real de Asa (Aliança com a Síria e prisão do vidente Hanani)',
    actualBiblicalRecord: 'Asa comprou a ajuda da Síria, mas foi repreendido por Hanani ("Agiste tolamente... os olhos de Jeová percorrem toda a terra") e passou a ter guerras constantes.',
    spiritualLesson: 'Vitórias passadas não garantem o futuro se deixarmos de depender de Jeová nas provações da maturidade.',
    scriptureRefs: ['2 Crônicas 16:1-12']
  },
  {
    id: 'whatif_pedro_cornelio',
    title: 'O Terraço de Jope e Cesareia (36 d.C.)',
    historicalContext: 'Pedro teve a visão do lençol com animais impuros e recebeu mensageiros do centurião romano Cornélio. Pela tradição judaica, entrar na casa de um gentio era impensável.',
    protagonistPersonaId: 'pedro',
    protagonistName: 'Apóstolo Pedro',
    protagonistAvatar: '⛵',
    crossroadsQuestion: 'E se Pedro tivesse recusado acompanhar os mensageiros até à casa de Cornélio?',
    alternativeChoiceLabel: 'E se Pedro tivesse mantido a barreira tradicional contra os gentios?',
    alternativeChain: [
      'Ele teria desobedecido à direção direta do espírito santo que lhe ordenou ir sem hesitar.',
      'A abertura oficial da congregação cristã aos gentios incircuncisos teria encontrado ainda mais resistência em Jerusalém.',
      'Pedro não teria testemunhado pessoalmente o derramamento do espírito sobre Cornélio e a sua família.'
    ],
    actualChoiceLabel: 'Decisão Real de Pedro (Obedecer à visão e declarar que "Deus não é parcial")',
    actualBiblicalRecord: 'Pedro viajou a Cesareia, pregou sobre Jesus a Cornélio e viu o espírito santo cair sobre eles, batizando os primeiros gentios incircuncisos.',
    spiritualLesson: 'O preconceito cultural nunca pode fechar a porta a quem teme a Deus e pratica a justiça — Deus não é parcial.',
    scriptureRefs: ['Atos 10:1-48', 'Atos 11:1-18']
  }
];

export interface JourneyStop {
  stepNumber: number;
  location: string;
  terrain: string;
  eventTitle: string;
  narrative: string;
  scriptureRef: string;
  bookId: string;
  chapter: number;
  personaId: string;
  personaName: string;
  reflectionPrompt: string;
}

export interface BiblicalJourney {
  id: string;
  title: string;
  eraLabel: string;
  icon: string;
  overview: string;
  stops: JourneyStop[];
}

export const BIBLICAL_JOURNEYS: BiblicalJourney[] = [
  {
    id: 'journey_exodo',
    title: 'A Rota do Êxodo: Do Egito ao Sinai e Canaã',
    eraLabel: '1513 – 1473 a.C.',
    icon: '🔥',
    overview: 'Caminhe pelas etapas decisivas da libertação de Israel sob a liderança de Moisés, desde a saída apressada de Gósen até às planícies de Moabe.',
    stops: [
      {
        stepNumber: 1,
        location: 'Ramessés -> Sucote -> Mar Vermelho',
        terrain: 'Planície do Delta e Margem do Mar',
        eventTitle: 'A Travessia Pelas Águas Abertas',
        narrative: 'Encurralados entre os carros do Faraó e o mar, os israelitas viram Jeová abrir um caminho seco por meio da vara estendida de Moisés.',
        scriptureRef: 'Êxodo 14:13-31',
        bookId: 'exo',
        chapter: 14,
        personaId: 'moises',
        personaName: 'Moisés',
        reflectionPrompt: 'O que aprendes ao ver Israel ficar parado e contemplar o livramento de Jeová antes mesmo de dar o primeiro passo?'
      },
      {
        stepNumber: 2,
        location: 'Mara e Oásis de Elim',
        terrain: 'Deserto Árido de Sur',
        eventTitle: 'Águas Amargas Tornadas Doces',
        narrative: 'Após três dias sem água no deserto, o povo murmurou em Mara, mas Jeová mostrou a Moisés uma árvore que tornou a água potável e depois guiou-os às 12 fontes de Elim.',
        scriptureRef: 'Êxodo 15:22-27',
        bookId: 'exo',
        chapter: 15,
        personaId: 'miria',
        personaName: 'Profetisa Miriã',
        reflectionPrompt: 'Como manter o louvor quando a alegria da vitória dá lugar à sede no deserto?'
      },
      {
        stepNumber: 3,
        location: 'Monte Sinai (Horebe)',
        terrain: 'Maciço Granítico do Sinai',
        eventTitle: 'O Pacto da Lei e o Tabernáculo',
        narrative: 'Sob trovões, relâmpagos e o som crescente da buzina, a nação recebeu os Dez Mandamentos e as instruções para construir o tabernáculo.',
        scriptureRef: 'Êxodo 19:16–20:21',
        bookId: 'exo',
        chapter: 20,
        personaId: 'arao',
        personaName: 'Sumo Sacerdote Arão',
        reflectionPrompt: 'Por que era vital recordar que só Jeová merece devoção exclusiva?'
      },
      {
        stepNumber: 4,
        location: 'Cades-Barneia',
        terrain: 'Oásis na Fronteira Sul de Canaã',
        eventTitle: 'O Relatório dos Doze Espias',
        narrative: 'Dez espias espalharam medo por causa dos gigantes de Anaquim, mas Josué e Calebe afirmaram que Jeová podia entregar a terra.',
        scriptureRef: 'Números 13:25–14:10',
        bookId: 'num',
        chapter: 14,
        personaId: 'calebe',
        personaName: 'Calebe',
        reflectionPrompt: 'Em que momentos da vida escolhes ver o tamanho do desafio em vez da força de Deus?'
      },
      {
        stepNumber: 5,
        location: 'Planícies de Moabe (Frente a Jericó)',
        terrain: 'Vale Oriental do Jordão',
        eventTitle: 'O Discurso Final de Moisés e a Sucessão de Josué',
        narrative: 'Após 40 anos, Moisés recordou toda a Lei ao povo antes de subir ao monte Nebo e passar o bastão a Josué.',
        scriptureRef: 'Deuteronômio 31:1-8; 34:1-8',
        bookId: 'deu',
        chapter: 34,
        personaId: 'josue',
        personaName: 'Josué',
        reflectionPrompt: 'Que coragem exige assumir uma missão quando um grande mentor parte?'
      }
    ]
  },
  {
    id: 'journey_paulo',
    title: 'As Viagens Missionárias de Paulo: De Antioquia a Roma',
    eraLabel: 'c. 47 – 61 d.C.',
    icon: '⛵',
    overview: 'Acompanhe as estradas romanas e travessias marítimas onde o Evangelho se espalhou pela Ásia Menor, Macedónia, Grécia e chegou à capital do Império.',
    stops: [
      {
        stepNumber: 1,
        location: 'Antioquia da Síria -> Chipre',
        terrain: 'Porto de Selêucia e Ilha Mediterrânica',
        eventTitle: 'O Envio da Primeira Missão',
        narrative: 'Orientados pelo espírito santo, Barnabé e Saulo (Paulo) partem de Antioquia e testemunham diante do procônsul Sérgio Paulo em Chipre.',
        scriptureRef: 'Atos 13:1-12',
        bookId: 'act',
        chapter: 13,
        personaId: 'barnabe',
        personaName: 'Apóstolo Barnabé',
        reflectionPrompt: 'Por que a unidade entre companheiros de serviço é essencial ao iniciar novos territórios?'
      },
      {
        stepNumber: 2,
        location: 'Filipos (Macedónia)',
        terrain: 'Colónia Romana junto ao Rio Gangites',
        eventTitle: 'Lídia, a Prisão e os Cânticos à Meia-Noite',
        narrative: 'Depois de abrir o coração de Lídia junto ao rio, Paulo e Silas são açoitados e presos — e cantam louvores à meia-noite até o carcereiro se converter.',
        scriptureRef: 'Atos 16:13-34',
        bookId: 'act',
        chapter: 16,
        personaId: 'lidia_tiatira',
        personaName: 'Lídia de Tiatira',
        reflectionPrompt: 'Como a alegria espiritual pode transformar uma prisão numa porta de testemunho?'
      },
      {
        stepNumber: 3,
        location: 'Atenas (Areópago)',
        terrain: 'Colina de Marte, Centro Filosófico Grego',
        eventTitle: 'O Discurso Sobre o "Deus Desconhecido"',
        narrative: 'Cercado por filósofos epicureus e estoicos, Paulo usa um altar local como ponto de partida para anunciar o Criador que não habita em templos feitos por mãos.',
        scriptureRef: 'Atos 17:16-34',
        bookId: 'act',
        chapter: 17,
        personaId: 'paulo',
        personaName: 'Apóstolo Paulo',
        reflectionPrompt: 'Como adaptar a explicação das Escrituras a ouvintes de culturas diferentes sem diluir a verdade?'
      },
      {
        stepNumber: 4,
        location: 'Corinto & Cencreia',
        terrain: 'Istmo Comercial entre Dois Mares',
        eventTitle: 'Fazer Tendas com Priscila e Áquila & Escrever aos Romanos',
        narrative: 'Paulo permanece 18 meses em Corinto trabalhando como fabricante de tendas e mais tarde confia a Carta aos Romanos a Febe de Cencreia.',
        scriptureRef: 'Atos 18:1-11; Romanos 16:1-2',
        bookId: 'act',
        chapter: 18,
        personaId: 'febe',
        personaName: 'Febe de Cencreia',
        reflectionPrompt: 'Que papel têm os cristãos hospitaleiros e discretos na expansão das boas novas?'
      },
      {
        stepNumber: 5,
        location: 'Cesareia -> Naufrágio em Malta -> Roma',
        terrain: 'Travessia Tempestuosa do Mediterrâneo',
        eventTitle: 'Pregação na Capital do Império',
        narrative: 'Após sobreviver a um naufrágio em Malta ao lado de Lucas, Paulo chega a Roma e prega o Reino de Deus sem impedimento mesmo em prisão domiciliar.',
        scriptureRef: 'Atos 27:1–28:31',
        bookId: 'act',
        chapter: 28,
        personaId: 'lucas',
        personaName: 'Lucas',
        reflectionPrompt: 'Mesmo em cadeias, o que torna a palavra de Deus impossível de ser acorrentada?'
      }
    ]
  },
  {
    id: 'journey_davi',
    title: 'A Fuga de Davi no Deserto: De Belém a Hebrom',
    eraLabel: 'c. 1085 – 1077 a.C.',
    icon: '👑',
    overview: 'Percorra os refúgios de rocha e desertos onde Davi foi forjado antes de assumir o trono, aprendendo paciência, respeito pelos ungidos e composição de salmos.',
    stops: [
      {
        stepNumber: 1,
        location: 'Vale de Elá -> Gibeá',
        terrain: 'Vale de Batalha em Judá',
        eventTitle: 'Da Funda Contra Golias à Inveja de Saul',
        narrative: 'A vitória pela fé em nome de Jeová trouxe a amizade leal de Jónatas, mas despertou o ciúme mortal do Rei Saul.',
        scriptureRef: '1 Samuel 17:45–18:11',
        bookId: '1sa',
        chapter: 17,
        personaId: 'jonatas',
        personaName: 'Príncipe Jónatas',
        reflectionPrompt: 'Como permanecer leal a um amigo quando isso custa o próprio futuro humano?'
      },
      {
        stepNumber: 2,
        location: 'Caverna de Adulão',
        terrain: 'Encostas Calcárias da Sefelá',
        eventTitle: 'Refúgio dos Aflitos e Endividados',
        narrative: 'Sozinho e perseguido, Davi acolhe quatrocentos homens angustiados e escreve salmos de confiança absoluta em Deus.',
        scriptureRef: '1 Samuel 22:1-5; Salmos 57',
        bookId: '1sa',
        chapter: 22,
        personaId: 'gade_profeta',
        personaName: 'Profeta Gade',
        reflectionPrompt: 'Por que Deus muitas vezes treina líderes no esconderijo antes de lhes confiar responsabilidade?'
      },
      {
        stepNumber: 3,
        location: 'Deserto de En-Gedi',
        terrain: 'Desfiladeiros Rochosos Junto ao Mar Morto',
        eventTitle: 'Poupar a Vida de Saul na Caverna',
        narrative: 'Com Saul vulnerável dentro da mesma caverna, os homens de Davi incitam-no a matá-lo, mas Davi apenas corta a ponta do manto e recusa estender a mão.',
        scriptureRef: '1 Samuel 24:1-22',
        bookId: '1sa',
        chapter: 24,
        personaId: 'davi',
        personaName: 'Rei Davi',
        reflectionPrompt: 'Por que esperar pelo tempo de Jeová em vez de forçar uma solução pelas próprias mãos?'
      },
      {
        stepNumber: 4,
        location: 'Deserto de Parã / Carmelo',
        terrain: 'Colinas Pastoris do Sul de Judá',
        eventTitle: 'A Sabedoria de Abigail Detém a Vingança',
        narrative: 'Irritado com a ingratidão de Nabal, Davi marcha para vingar-se, mas Abigail sai ao seu encontro com prudência e impede-o de derramar sangue inocente.',
        scriptureRef: '1 Samuel 25:14-35',
        bookId: '1sa',
        chapter: 25,
        personaId: 'abigail',
        personaName: 'Abigail do Carmelo',
        reflectionPrompt: 'Quanto valor tem uma palavra calma e sábia na hora em que a ira parece justificada?'
      },
      {
        stepNumber: 5,
        location: 'Hebrom',
        terrain: 'Cidade Alta nas Montanhas de Judá',
        eventTitle: 'Unção Como Rei Sobre Judá',
        narrative: 'Após a morte de Saul e Jónatas em Gilboa, Davi consulta a Jeová, sobe a Hebrom e é ungido rei sem jamais ter usurpado o trono.',
        scriptureRef: '2 Samuel 2:1-7',
        bookId: '2sa',
        chapter: 2,
        personaId: 'mefibosete',
        personaName: 'Mefibosete',
        reflectionPrompt: 'Como a bondade leal de Davi para com a casa de Jónatas coroou o seu reinado?'
      }
    ]
  },
  {
    id: 'journey_jesus',
    title: 'A Semana Final de Jesus: De Betânia à Ressurreição',
    eraLabel: 'Nisã de 33 d.C.',
    icon: '🕊️',
    overview: 'Siga os últimos passos terrenos de Jesus Cristo — do jantar em Betânia e da entrada triunfal até ao madeiro, ao túmulo vazio e à comissão final.',
    stops: [
      {
        stepNumber: 1,
        location: 'Betânia (Casa de Lázaro, Marta e Maria)',
        terrain: 'Aldeia na Encosta Oriental do Monte das Oliveiras',
        eventTitle: 'O Jantar e o Óleo Perfumado',
        narrative: 'Seis dias antes da Páscoa, Lázaro — recém-ressuscitado — está à mesa com Jesus enquanto Maria unge os seus pés com nardo puro.',
        scriptureRef: 'João 12:1-11',
        bookId: 'joh',
        chapter: 12,
        personaId: 'lazaro_betania',
        personaName: 'Lázaro de Betânia',
        reflectionPrompt: 'Que gratidão transforma um simples jantar num testemunho vivo do poder de Deus?'
      },
      {
        stepNumber: 2,
        location: 'Monte das Oliveiras -> Jerusalém',
        terrain: 'Descida Panorâmica Para o Vale do Cédron',
        eventTitle: 'A Entrada no Jumentinho e as Lágrimas Pela Cidade',
        narrative: 'Cumprindo Zacarias 9:9, Jesus entra como Rei pacífico aclamado pela multidão, mas chora ao prever a destruição futura de Jerusalém.',
        scriptureRef: 'Lucas 19:28-44',
        bookId: 'luk',
        chapter: 19,
        personaId: 'jesus_cristo',
        personaName: 'Jesus Cristo',
        reflectionPrompt: 'Como o contraste entre os aplausos de domingo e a rejeição dias depois revela a inconstância humana?'
      },
      {
        stepNumber: 3,
        location: 'Cenáculo e Jardim de Getsêmani',
        terrain: 'Olival no Pé do Monte das Oliveiras',
        eventTitle: 'A Última Ceia e a Oração Intensa',
        narrative: 'Após instituir a Comemoração da sua morte e prometer um Reino aos apóstolos fiéis, Jesus ora em agonia até o suor se tornar como gotas de sangue.',
        scriptureRef: 'Lucas 22:14-46',
        bookId: 'luk',
        chapter: 22,
        personaId: 'pedro',
        personaName: 'Apóstolo Pedro',
        reflectionPrompt: 'Por que vigiar e orar é o antídoto contra a fraqueza na hora da provação?'
      },
      {
        stepNumber: 4,
        location: 'Pretório -> Gólgota',
        terrain: 'Fora dos Muros de Jerusalém',
        eventTitle: 'O Madeiro de Execução Segundo a Lei',
        narrative: 'Açoitado e julgado injustamente por Pilatos, Jesus recebe ajuda de Simão de Cirene para carregar a estaca e entrega a vida em resgate por muitos.',
        scriptureRef: 'Mateus 27:27-54',
        bookId: 'mat',
        chapter: 27,
        personaId: 'simao_cirene',
        personaName: 'Simão de Cirene',
        reflectionPrompt: 'O que significa carregar o madeiro e seguir Cristo mesmo quando não o planeávamos?'
      },
      {
        stepNumber: 5,
        location: 'Túmulo no Jardim (Ressurreição)',
        terrain: 'Jardim Junto ao Gólgota',
        eventTitle: 'Ao Terceiro Dia: "Ele Foi Levantado!"',
        narrative: 'Na madrugada de domingo, a pedra é removida; Maria Madalena e os discípulos encontram o túmulo vazio e veem Jesus vivo, ressuscitado pelo Pai.',
        scriptureRef: 'João 20:1-18; Mateus 28:1-20',
        bookId: 'joh',
        chapter: 20,
        personaId: 'maria_madalena',
        personaName: 'Maria Madalena',
        reflectionPrompt: 'Como a certeza da ressurreição muda a forma como enfrentamos qualquer perda ou medo?'
      }
    ]
  }
];
