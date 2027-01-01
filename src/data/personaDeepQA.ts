// src/data/personaDeepQA.ts
// Banco universal de perguntas específicas e respostas únicas sobre o MESMO tema
// para todas as 197 personagens bíblicas (100% offline).

import type { BiblicalPersona } from './biblicalPersonasData';
import type { TopicFollowUpQA } from './jesusDeepQA';

/**
 * Perguntas e respostas manuais de aprofundamento para as personagens mais procuradas
 * além de Jesus Cristo.
 */
export const FEATURED_PERSONA_QA_BANK: Record<string, Record<string, TopicFollowUpQA[]>> = {
  abraao: {
    fe: [
      {
        question: 'Qual foi o momento em que a tua fé em Jeová mais tremeu?',
        keywords: ['tremeu', 'duvidou', 'mais dificil', 'crise'],
        answer: 'Os longos anos de espera sem ver o filho prometido testaram profundamente a minha paciência. Mesmo quando Sara e eu já tínhamos avançado muito em idade, aprendi a olhar não para a fraqueza do nosso corpo, mas para a fidelidade daquele que fez a promessa.',
        scriptures: ['Gênesis 15:1-6', 'Romanos 4:18-21']
      },
      {
        question: 'Como conseguiste deixar o conforto de Ur sem saber para onde ias?',
        keywords: ['deixar ur', 'conforto', 'sem saber', 'partir'],
        answer: 'A cidade de Ur tinha segurança material e família, mas estava cercada de adoração falsa. Quando ouvi a voz de Jeová, compreendi que a amizade dEle vale mais do que qualquer casa de alvenaria. Dei o primeiro passo obedecendo à luz que tinha naquele dia.',
        scriptures: ['Gênesis 12:1-4', 'Hebreus 11:8-10']
      },
      {
        question: 'O que te sustentou na subida do monte Moriá com Isaque?',
        keywords: ['moria', 'isaque', 'sacrificio', 'subida'],
        answer: 'Eu raciocinei no coração que Jeová cumpre a Sua palavra: Ele havia prometido que a descendência viria por meio de Isaque. Confiei que, mesmo diante do impensável, Deus proveria o necessário — e Ele proveu o carneiro no exato instante.',
        scriptures: ['Gênesis 22:1-14', 'Hebreus 11:17-19']
      }
    ]
  },
  moises: {
    lideranca: [
      {
        question: 'Como suportaste liderar um povo que reclamava o tempo todo?',
        keywords: ['reclamava', 'murmur', 'suportar', 'paciencia'],
        answer: 'Sozinho eu teria desabado logo no início. Aprendi a levar toda frustração diretamente a Jeová na tenda de reunião e a dividir o peso com homens fiéis e capazes, como o meu sogro Jetro me aconselhou com sabedoria.',
        scriptures: ['Êxodo 18:17-24', 'Números 11:11-17']
      },
      {
        question: 'Qual foi o teu maior aprendizado diante do mar Vermelho?',
        keywords: ['mar vermelho', 'encurralad', 'sem saida'],
        answer: 'Quando os carros de Faraó se aproximavam e a água fechava o caminho, disse ao povo: "Não tenhais medo. Ficai firmes e vede a salvação de Jeová". Aquele dia gravou para sempre que o nosso papel é permanecer fiéis quando não enxergamos saída humana.',
        scriptures: ['Êxodo 14:13-22']
      },
      {
        question: 'Como mantiveste a humildade mesmo depois de tantos milagres?',
        keywords: ['humildade', 'manso', 'orgulho'],
        answer: 'Eu nunca esqueci que era apenas o servo e que todo o poder vinha exclusivamente de Jeová. Quando falei com dureza em Meribá, perdi o privilégio de entrar na terra prometida — e isso me lembrou o quanto precisamos vigiar o coração mesmo após décadas de serviço.',
        scriptures: ['Números 12:3', 'Números 20:10-12']
      }
    ]
  },
  davi: {
    arrependimento: [
      {
        question: 'Como encontraste forças para seguir depois do teu pecado com Bate-Seba?',
        keywords: ['bate-seba', 'pecado', 'culpa', 'seguir'],
        answer: 'Quando o profeta Natã me confrontou, não tentei mais esconder a ferida: confessei "Pequei contra Jeová". Escrevi o Salmo 51 implorando por um coração puro. A misericórdia de Deus não apagou as consequências, mas restaurou a minha amizade com Ele.',
        scriptures: ['2 Samuel 12:1-13', 'Salmo 51:1-12']
      },
      {
        question: 'O que te ajudava a manter a calma quando Saul te perseguia?',
        keywords: ['saul', 'persegu', 'caverna', 'injustica'],
        answer: 'Eu compunha salmos derramando tanto o medo quanto a esperança diante de Jeová. Nas cavernas escuras, recusei vingar-me com as minhas próprias mãos porque sabia que o trono pertencia a Deus, não à minha impaciência.',
        scriptures: ['1 Samuel 24:4-7', 'Salmo 57:1-3']
      },
      {
        question: 'Que conselho dás a quem se sente pequeno diante de um grande problema?',
        keywords: ['golias', 'pequeno', 'gigante', 'coragem'],
        answer: 'Quando enfrentei Golias, não olhei apenas para a estatura dele; lembrei-me do leão e do urso dos quais Jeová já me havia livrado. Lembra-te das vitórias passadas que Deus já te concedeu antes de medir o desafio de hoje.',
        scriptures: ['1 Samuel 17:34-47']
      }
    ]
  },
  salomao: {
    sabedoria: [
      {
        question: 'Qual é o segredo para começar a ter verdadeira sabedoria?',
        keywords: ['comecar', 'segredo', 'verdadeira'],
        answer: 'Como escrevi em Provérbios: "O temor de Jeová é o princípio do conhecimento". Antes de acumular livros ou opiniões humanas, aprende a respeitar profundamente os padrões do Criador e pede a Ele um coração obediente.',
        scriptures: ['Provérbios 1:7', '1 Reis 3:9']
      },
      {
        question: 'Por que mesmo tendo tanto conhecimento acabaste caindo em erros graves?',
        keywords: ['erros graves', 'queda', 'riquezas', 'mulheres'],
        answer: 'Saber o que é certo não substitui vigiar o coração todos os dias. Quando permiti que alianças e influências contrárias a Jeová entrassem na minha casa, meu coração se inclinou aos poucos. Que o meu erro te ensine a nunca confiar só na própria inteligência.',
        scriptures: ['1 Reis 11:1-6', 'Provérbios 4:23']
      },
      {
        question: 'Como encontrar sentido na rotina comum depois de tantas ilusões?',
        keywords: ['sentido', 'vaidade', 'rotina', 'eclesiastes'],
        answer: 'Depois de testar prazeres, palácios e tesouros, resumi tudo em Eclesiastes: "Teme ao verdadeiro Deus e guarda os seus mandamentos". Desfruta com gratidão do trabalho honesto, da família e da amizade com Jeová.',
        scriptures: ['Eclesiastes 2:24', 'Eclesiastes 12:13']
      }
    ]
  },
  paulo: {
    perseveranca: [
      {
        question: 'Como conseguiste manter a alegria mesmo preso em cadeias?',
        keywords: ['preso', 'cadeia', 'alegria', 'prisao'],
        answer: 'Na prisão em Roma, aprendi a distinguir circunstâncias de propósito. As correntes prendiam os meus pulsos, mas não prendiam a Palavra de Deus. Focar em encorajar outros irmãos em vez de apenas lamentar a minha dor manteve a minha paz intacta.',
        scriptures: ['Filipenses 1:12-14', 'Filipenses 4:4-7']
      },
      {
        question: 'Como lidaste com o teu "espinho na carne" quando Deus não o tirou?',
        keywords: ['espinho', 'nao tirou', 'fraqueza'],
        answer: 'Roguei três vezes a Jeová que o retirasse, mas recebi a lição: "A minha bondade imerecida é suficiente para ti, pois o meu poder está sendo aperfeiçoado na fraqueza". Quando reconhecemos os nossos limites, a força de Deus sustenta-nos.',
        scriptures: ['2 Coríntios 12:7-10']
      },
      {
        question: 'Qual é o segredo do contentamento em qualquer situação?',
        keywords: ['contentamento', 'falta', 'abundancia'],
        answer: 'Aprendi a viver tanto com pouco quanto com fartura. Para todas as coisas tenho força graças àquele que me dá poder. Contentamento não nasce da conta cheia, mas de saber quem nos sustenta.',
        scriptures: ['Filipenses 4:11-13']
      }
    ]
  },
  ester: {
    coragem: [
      {
        question: 'O que te fez agir mesmo tendo tanto medo de entrar perante o rei?',
        keywords: ['medo', 'entrar', 'rei', 'arriscar'],
        answer: 'Eu sabia que o decreto significava morte certa se o rei não estendesse o cetro de ouro. Antes de agir, pedi jejum e oração em unidade por três dias. A coragem não foi ausência de tremor, mas decidir fazer o bem mesmo tremendo.',
        scriptures: ['Ester 4:11-16']
      },
      {
        question: 'Como aprendeste a falar no momento exato e não por impulso?',
        keywords: ['momento exato', 'paciencia', 'banquete'],
        answer: 'Em vez de despejar a verdade de uma vez só no calor do medo, preparei banquetes com calma e esperei a hora certa. Sabedoria é unir coragem com prudência e respeito.',
        scriptures: ['Ester 5:4-8', 'Ester 7:1-6']
      },
      {
        question: 'E se eu sentir que sou comum demais para fazer diferença?',
        keywords: ['comum', 'insignificante', 'proposito'],
        answer: 'Mardoqueu me lembrou uma pergunta que nunca esqueci: "Quem sabe se não foi para um tempo como este que alcançaste a dignidade real?". Jeová usa pessoas disponíveis e humildes onde quer que estejam.',
        scriptures: ['Ester 4:14']
      }
    ]
  },
  rute: {
    lealdade: [
      {
        question: 'Por que decidiste ficar com Noemi quando poderias recomeçar a vida em Moabe?',
        keywords: ['noemi', 'ficar', 'moabe', 'recomecar'],
        answer: 'Meu coração se apegou não apenas a Noemi, mas ao Deus verdadeiro a quem ela servia. Eu lhe disse com firmeza: "O teu povo será o meu povo, e o teu Deus será o meu Deus". A lealdade verdadeira não foge quando a vida fica difícil.',
        scriptures: ['Rute 1:16, 17']
      },
      {
        question: 'Como enfrentaste o recomeço pobre em terra estrangeira?',
        keywords: ['pobre', 'estrangeira', 'espigas', 'trabalho'],
        answer: 'Não esperei tudo cair do céu: levantei-me cedo e fui respigar nos campos atrás dos ceifeiros com humildade e diligência. O trabalho honesto abriu a porta para que Jeová me abençoasse além do que imaginei.',
        scriptures: ['Rute 2:2-7']
      },
      {
        question: 'Que lição deixas sobre confiança depois de uma grande perda?',
        keywords: ['perda', 'viuva', 'esperanca'],
        answer: 'Mesmo no vale mais triste, Jeová tece caminhos que ainda não conseguimos enxergar. Nunca imaginaria que, cuidando fielmente da minha sogra, eu faria parte da linhagem do próprio Messias.',
        scriptures: ['Rute 4:13-17']
      }
    ]
  },
  daniel: {
    integridade: [
      {
        question: 'Como resistir à pressão de se parecer com o mundo ao redor?',
        keywords: ['pressao', 'mundo', 'iguarias', 'ceder'],
        answer: 'Logo jovem na Babilônia, resolvi no coração não me contaminar antes mesmo de a pressão chegar no auge. Decisões firmes tomadas em paz evitam quedas no momento da crise.',
        scriptures: ['Daniel 1:8-16']
      },
      {
        question: 'Por que continuaste orando de janela aberta mesmo sabendo da cova dos leões?',
        keywords: ['cova', 'leoes', 'janela', 'decreto'],
        answer: 'Aquele não era um desafio de teimosia; era o meu hábito diário de gratidão e comunhão com Jeová três vezes ao dia. Nenhuma ameaça humana vale mais do que a lealdade ao Deus vivo.',
        scriptures: ['Daniel 6:10-22']
      },
      {
        question: 'Como manter paz diante de notícias assustadoras e futuro incerto?',
        keywords: ['futuro', 'profecias', 'incerto', 'paz'],
        answer: 'As visões que recebi mostraram reinos humanos subindo e caindo, mas o desfecho é sempre o mesmo: o Reino de Deus prevalece para sempre. Quem conhece o fim da história não vive refém do medo.',
        scriptures: ['Daniel 2:44', 'Daniel 12:13']
      }
    ]
  },
  noe: {
    perseveranca: [
      {
        question: 'Como continuaste construindo a arca por décadas quando ninguém acreditava?',
        keywords: ['decadas', 'ninguem acreditava', 'zombavam'],
        answer: 'Cada golpe de martelo não era para convencer os zombadores, mas para obedecer a Jeová. Aprendi a focar na fidelidade diária com a minha família, sabendo que o tempo de Deus sempre chega.',
        scriptures: ['Gênesis 6:13-22', '2 Pedro 2:5']
      },
      {
        question: 'O que te deu paz dentro da arca enquanto a tempestade não parava?',
        keywords: ['dentro da arca', 'tempestade', 'esperar'],
        answer: 'A mesma mão de Jeová que fechou a porta por fora guardava a nossa casa por dentro. Mesmo quando não víamos terra seca, sabíamos que Ele não nos esqueceria.',
        scriptures: ['Gênesis 7:16', 'Gênesis 8:1']
      },
      {
        question: 'Qual foi o primeiro gesto que fizeste ao pisar de novo em terra firme?',
        keywords: ['terra firme', 'arco-iris', 'gratidao'],
        answer: 'Antes de pensar em casa ou plantação, edifiquei um altar para agradecer a Jeová pelo livramento. A gratidão deve sempre vir primeiro após qualquer grande vitória.',
        scriptures: ['Gênesis 8:20-22', 'Gênesis 9:12-17']
      }
    ]
  },
  jo: {
    integridade: [
      {
        question: 'Como não perdeste a fé quando perdeste filhos, bens e saúde de uma vez?',
        keywords: ['perdeste tudo', 'filhos', 'saude', 'nao perdeu'],
        answer: 'A minha dor foi profunda e eu não fingi estar sorrindo. Mas no meio do luto guardei uma certeza: eu havia recebido tanto bem das mãos de Deus que não deixaria de ser leal só porque o dia escureceu.',
        scriptures: ['Jó 1:20-22', 'Jó 2:9, 10']
      },
      {
        question: 'Como reagir quando até amigos próximos fazem julgamentos injustos?',
        keywords: ['amigos', 'julgamento', 'injusto', 'acusaram'],
        answer: 'Dói quando quem devia consolar só aponta culpa. Mantive a minha consciência limpa perante Jeová e, no fim, até orei em favor dos meus amigos para não carregar ressentimento.',
        scriptures: ['Jó 16:2', 'Jó 42:7-10']
      },
      {
        question: 'O que aprendeste quando Jeová finalmente te respondeu?',
        keywords: ['quando jeova respondeu', 'redemoinho', 'licao'],
        answer: 'Compreendi que o Criador do universo vê muito além da minha vista curta. Confessei que antes só ouvia falar de Deus, mas depois da provação passei a conhecê-Lo de verdade.',
        scriptures: ['Jó 38:1-4', 'Jó 42:1-6']
      }
    ]
  },
  pedro: {
    recomeço: [
      {
        question: 'O que sentiste logo depois de negar Jesus três vezes?',
        keywords: ['negar', 'galo', 'choro', 'culpa'],
        answer: 'Quando o galo cantou e o olhar manso de Jesus cruzou o meu, o coração se partiu. Saí e chorei amargamente. Nunca penses que um erro grave impede o perdão quando há arrependimento sincero.',
        scriptures: ['Lucas 22:60-62']
      },
      {
        question: 'Como foste restaurado e voltaste a servir com coragem?',
        keywords: ['restaurado', 'amas-me', 'apascenta'],
        answer: 'Na praia da Galileia, Jesus não jogou o meu erro na minha cara: perguntou três vezes se eu o amava e me deu novamente propósito. A graça do Mestre transforma quedas em compaixão pelos outros.',
        scriptures: ['João 21:15-17']
      },
      {
        question: 'Como aprendeste a controlar a impulsividade com o tempo?',
        keywords: ['impulsivo', 'espada', 'amadurecer'],
        answer: 'Caminhando com Cristo, apanhando da própria pressa e orando sem cessar. Com os anos, o pescador precipitado aprendeu a dizer: "Lançai sobre Deus toda a vossa ansiedade, porque Ele tem cuidado de vós".',
        scriptures: ['1 Pedro 5:6, 7', 'João 18:10, 11']
      }
    ]
  },
  maria_jesus: {
    obediencia: [
      {
        question: 'O que passou pelo teu coração quando o anjo trouxe uma notícia tão inesperada?',
        keywords: ['anjo', 'gabriel', 'inesperada', 'medo'],
        answer: 'No começo fiquei perturbada e perguntei como aquilo aconteceria. Mas, assim que entendi que vinha de Jeová, rendi-me com serenidade: "Eis a escrava de Jeová! Cumpra-se comigo segundo a tua declaração".',
        scriptures: ['Lucas 1:26-38']
      },
      {
        question: 'Como guardaste a paz mesmo vendo o teu filho incompreendido e rejeitado?',
        keywords: ['incompreendido', 'rejeitado', 'espada'],
        answer: 'Eu guardava cuidadosamente todas as palavras e acontecimentos no coração, meditando neles em silêncio diante de Deus. A confiança paciente no Pai me deu forças até junto ao madeiro.',
        scriptures: ['Lucas 2:19, 34, 35, 51', 'João 19:25-27']
      },
      {
        question: 'Que conselho dás a mães e pais preocupados com o futuro dos filhos?',
        keywords: ['maes', 'pais', 'preocupados', 'futuro'],
        answer: 'Ensinai o caminho de Jeová com ternura e exemplo vivo, depois confiai os vossos filhos ao cuidado do Pai celestial. Como eu disse em Caná: "Fazei tudo o que Jesus vos disser".',
        scriptures: ['João 2:5', 'Lucas 1:46-55']
      }
    ]
  },
  sara: {
    espera: [
      {
        question: 'Como lidaste com os longos anos esperando uma promessa que parecia impossível?',
        keywords: ['anos esperando', 'impossivel', 'ri'],
        answer: 'Eu era humana e cheguei a rir de incredulidade por dentro quando ouvi a promessa na velhice. Mas Jeová me lembrou uma verdade eterna: "Há alguma coisa extraordinária demais para Jeová?".',
        scriptures: ['Gênesis 18:10-14', 'Hebreus 11:11']
      },
      {
        question: 'O que te ajudou a apoiar Abraão mesmo nas mudanças difíceis em tendas?',
        keywords: ['tendas', 'apoiar', 'mudancas'],
        answer: 'Amor leal, respeito e confiança de que caminhávamos na direção certa. Deixar a segurança antiga custou, mas a companhia fiel de Deus transformou aquelas tendas em lar.',
        scriptures: ['1 Pedro 3:5, 6', 'Gênesis 12:5']
      },
      {
        question: 'Como aprendeste a rir de alegria depois de tanta espera?',
        keywords: ['alegria', 'isaque', 'nascimento'],
        answer: 'Quando abracei Isaque nos braços, toda a dor da espera virou testemunho vivo da fidelidade de Deus. Nunca subestimes o que Jeová pode fazer no tempo exato.',
        scriptures: ['Gênesis 21:1-7']
      }
    ]
  },
  jose_egito: {
    perdao: [
      {
        question: 'Como não te entregaste à revolta quando foste vendido pelos próprios irmãos e preso injustamente?',
        keywords: ['vendido', 'irmaos', 'prisao', 'injustamente'],
        answer: 'Em cada lugar — no poço, na casa de Potifar e na masmorra — lembrei-me de uma verdade: "Jeová está comigo". Em vez de nutrir rancor, servi com excelência onde eu estava.',
        scriptures: ['Gênesis 39:2-6, 20-23']
      },
      {
        question: 'Por que resististe à tentação na casa de Potifar quando ninguém estava vendo?',
        keywords: ['potifar', 'tentacao', 'ninguem vendo'],
        answer: 'Porque a minha maior lealdade era a Jeová, não apenas ao medo de ser descoberto. Eu respondi: "Como poderia cometer esta grande maldade e realmente pecar contra Deus?".',
        scriptures: ['Gênesis 39:7-12']
      },
      {
        question: 'Como conseguiste abraçar e perdoar os teus irmãos anos depois?',
        keywords: ['abracar', 'perdoar irmaos', 'reencontro'],
        answer: 'Quando vi o arrependimento sincero deles, compreendi o quadro maior: "Vós intentastes o mal contra mim, mas Deus o intentou para o bem". Perdoar liberta toda a família.',
        scriptures: ['Gênesis 45:1-8', 'Gênesis 50:15-21']
      }
    ]
  },
  josue: {
    coragem: [
      {
        question: 'Como venceste o medo ao assumir a liderança depois de Moisés?',
        keywords: ['medo', 'depois de moises', 'assumir'],
        answer: 'Jeová repetiu para mim três vezes: "Sê corajoso e forte!". A força não vinha de me sentir pronto, mas da promessa de que o mesmo Deus que esteve com Moisés estaria comigo.',
        scriptures: ['Josué 1:5-9']
      },
      {
        question: 'Qual foi o segredo das tuas decisões sábias diante de grandes batalhas?',
        keywords: ['decisoes', 'livro da lei', 'meditar'],
        answer: 'Ouvir a ordem divina de ler e meditar no livro da Lei dia e noite. Quando a Palavra de Deus guia a mente, a coragem deixa de ser teimosia e vira confiança calma.',
        scriptures: ['Josué 1:8', 'Josué 6:2-5']
      },
      {
        question: 'Que legado quiseste deixar para a tua família no fim da vida?',
        keywords: ['legado', 'eu e a minha casa', 'familia'],
        answer: 'Não quis apenas conquistar territórios, mas liderar pelo exemplo dentro de casa: "Quanto a mim e aos da minha casa, serviremos a Jeová".',
        scriptures: ['Josué 24:14, 15']
      }
    ]
  },
  elias: {
    animo: [
      {
        question: 'Como um profeta tão corajoso chegou a sentir tanto cansaço e desânimo no deserto?',
        keywords: ['deserto', 'zimbro', 'desanimo', 'cansaco'],
        answer: 'Mesmo após a grande vitória no monte Carmelo, eu estava fisicamente esgotado e me senti completamente só. Até os servos mais zelosos têm limites — e Jeová não me repreendeu; primeiro me deu pão quente, água e descanso.',
        scriptures: ['1 Reis 19:1-8']
      },
      {
        question: 'O que aprendeste ao ouvir Jeová numa "voz calma e baixa" no monte Horebe?',
        keywords: ['voz calma', 'horebe', 'silencio'],
        answer: 'Aprendi que Deus não age apenas em fogo e terremotos espetaculares; Ele fala ao coração quieto com ternura e renova a visão quando paramos para ouvir.',
        scriptures: ['1 Reis 19:11-18']
      },
      {
        question: 'Que conselho dás a quem sente que é o único tentando fazer o certo?',
        keywords: ['unico', 'sozinho', 'sete mil'],
        answer: 'Jeová me mostrou que ainda havia sete mil fiéis que eu nem conhecia. Nunca aches que estás sozinho: Deus sempre preserva gente leal além do que os teus olhos enxergam.',
        scriptures: ['1 Reis 19:18', '1 Reis 18:21']
      }
    ]
  },
  jeremias: {
    resiliencia: [
      {
        question: 'Como continuaste falando a verdade mesmo quando todos te rejeitavam?',
        keywords: ['rejeitavam', 'ninguem ouvia', 'verdade'],
        answer: 'Houve dias em que jurei não falar mais nada por causa da zombaria. Mas a palavra de Jeová ardia como fogo dentro dos meus ossos e eu não conseguia calar. Falar a verdade com amor vale mais do que a aprovação popular.',
        scriptures: ['Jeremias 20:7-9']
      },
      {
        question: 'O que te consolava mesmo quando choravas pela cidade destruída?',
        keywords: ['chorava', 'destruida', 'lamentacoes'],
        answer: 'No meio das cinzas de Jerusalém, lembrei-me: "As demonstrações de amor leal de Jeová nunca terminam; elas se renovam cada manhã". Mesmo na noite mais dura, a esperança volta ao amanhecer.',
        scriptures: ['Lamentações 3:21-26']
      },
      {
        question: 'E se eu me sentir jovem ou inexperiente demais para servir a Deus?',
        keywords: ['jovem', 'inexperiente', 'medo de falar'],
        answer: 'Eu também disse "Eu não sei falar, pois sou apenas um rapaz!". Mas Jeová me tranquilizou: "Não tenhas medo, pois eu estou contigo para te livrar". Ele capacita quem se dispõe.',
        scriptures: ['Jeremias 1:6-8']
      }
    ]
  },
  jonas: {
    misericordia: [
      {
        question: 'Por que tentaste fugir da missão que Jeová te deu para Nínive?',
        keywords: ['fugir', 'ninive', 'tarsis'],
        answer: 'Eu tinha medo e preconceito contra um povo cruel que havia ferido a minha nação. Aprendi da forma mais dura que fugir da vontade de Deus só traz tempestade para o coração.',
        scriptures: ['Jonas 1:1-12', 'Jonas 4:2']
      },
      {
        question: 'O que mudou na tua mente dentro da barriga do grande peixe?',
        keywords: ['peixe', 'oracao', 'arrependimento'],
        answer: 'Ali no fundo, sem orgulho nem desculpas, lembrei-me de Jeová e orei com humildade. Ele me deu uma segunda chance — provando que nunca é tarde para voltar e obedecer.',
        scriptures: ['Jonas 2:1-10', 'Jonas 3:1-3']
      },
      {
        question: 'Qual é a maior lição que Jeová te ensinou sobre compaixão?',
        keywords: ['compaixao', 'planta', 'misericordia'],
        answer: 'Se eu tive pena de uma planta que nem cultivei, quanto mais Deus se importa com milhares de pessoas que não distinguem o certo do errado! A misericórdia de Jeová é maior do que qualquer mágoa humana.',
        scriptures: ['Jonas 4:6-11']
      }
    ]
  },
  neemias: {
    foco: [
      {
        question: 'Como reconstruíste as muralhas tão rápido mesmo sofrendo ameaças?',
        keywords: ['muralhas', 'ameacas', 'rapido'],
        answer: 'Unimos oração constante com trabalho bem organizado: cada família cuidava de um trecho perto da sua casa, vigiando e edificando com firmeza. "A alegria de Jeová é a vossa fortaleza".',
        scriptures: ['Neemias 4:6-18', 'Neemias 8:10']
      },
      {
        question: 'O que fizeste quando tentaram distrair-te da obra principal?',
        keywords: ['distrair', 'inimigos', 'foco'],
        answer: 'Respondi com clareza: "Estou fazendo um grande trabalho e não posso descer". Saber dizer "não" a distrações protege o que realmente importa.',
        scriptures: ['Neemias 6:1-4']
      },
      {
        question: 'Como começaste antes mesmo de ter recursos ou apoio?',
        keywords: ['antes', 'recursos', 'oracao curta'],
        answer: 'Primeiro chorei, jejuei e orei meses antes de pedir ao rei — e, no instante da conversa, fiz uma oração relâmpago em silêncio. Deus abre portas que nenhum esforço humano abre sozinho.',
        scriptures: ['Neemias 1:4-11', 'Neemias 2:1-5']
      }
    ]
  },
  joao_apostolo: {
    amor: [
      {
        question: 'Como o "Filho do Trovão" virou o apóstolo conhecido pelo amor?',
        keywords: ['trovao', 'mudou', 'amor'],
        answer: 'No início eu queria pedir fogo do céu contra os que nos rejeitavam! Mas conviver de perto com a mansidão de Jesus transformou o meu coração até eu entender que "Deus é amor".',
        scriptures: ['Marcos 3:17', 'Lucas 9:54, 55', '1 João 4:8']
      },
      {
        question: 'O que significa amar não só com palavras, mas em ação e verdade?',
        keywords: ['acao e verdade', 'palavras', 'lingua'],
        answer: 'Como escrevi na velhice: se alguém vê um irmão em necessidade e fecha o coração, como permanece o amor de Deus nele? Amor verdadeiro é concreto, generoso e paciente.',
        scriptures: ['1 João 3:16-18']
      },
      {
        question: 'O que viste em Patmos que ainda consola tantos corações hoje?',
        keywords: ['patmos', 'apocalipse', 'lagrimas'],
        answer: 'Vi a promessa luminosa de Deus: Ele enxugará toda lágrima dos olhos, não haverá mais morte, nem lamento, nem dor. As coisas anteriores já terão passado.',
        scriptures: ['Apocalipse 1:9', 'Apocalipse 21:3-5']
      }
    ]
  }
};

/**
 * Gera automaticamente 4 perguntas específicas e respostas únicas sobre o MESMO tema
 * para qualquer uma das 197 personagens bíblicas, com base nos dados reais dela.
 */
export function buildGenericTopicQAs(
  persona: BiblicalPersona,
  topicLabel: string
): TopicFollowUpQA[] {
  const sources = Array.isArray(persona.scriptureSources) && persona.scriptureSources.length > 0
    ? persona.scriptureSources
    : ['as Escrituras Sagradas'];
  const primaryRef = sources[0];
  const secondaryRef = sources[1] || primaryRef;
  const cleanTopic = topicLabel.replace(/_/g, ' ').trim();

  return [
    {
      question: `Que momento da tua vida mais marcou "${cleanTopic}"?`,
      keywords: ['momento', 'marcou', 'episodio', 'aconteceu na tua vida'],
      answer: `Ao recordar os meus dias (${persona.historicalPeriod} — ${persona.eraLabel}), o que mais marcou "${cleanTopic}" foi justamente o contexto registado em ${primaryRef}: ${persona.biographyContext} Cada detalhe daquele tempo provou que Jeová conduz os passos de quem O busca com sinceridade.`,
      scriptures: [primaryRef]
    },
    {
      question: `Qual foi a parte mais difícil de lidar com "${cleanTopic}" na tua época?`,
      keywords: ['parte mais dificil', 'mais dificil', 'obstaculo', 'prova'],
      answer: `A maior luta nunca foi apenas o que acontecia por fora, mas guardar o coração firme diante da pressão humana e do medo. Como testemunha de ${persona.eraLabel}, aprendi que quando a provação em torno de "${cleanTopic}" parece grande demais, a confiança humilde em Jeová sustenta até os joelhos cansados.`,
      scriptures: [primaryRef, secondaryRef].filter((v, i, a) => a.indexOf(v) === i)
    },
    {
      question: `Que passo prático me aconselhas dar hoje sobre "${cleanTopic}"?`,
      keywords: ['passo pratico', 'aconselhas', 'o que devo fazer', 'aplicar hoje'],
      answer: `Começa por reler com calma ${secondaryRef} e pergunta a ti mesmo: "Que atitude simples de obediência posso tomar hoje?". Em vez de tentares resolver tudo de uma só vez, age com mansidão, ora pedindo discernimento a Jeová e permanece firme nas pequenas escolhas diárias.`,
      scriptures: [secondaryRef]
    },
    {
      question: `Como "${cleanTopic}" fortaleceu a tua confiança em Jeová?`,
      keywords: ['fortaleceu', 'confianca em jeova', 'aprendeu sobre deus'],
      answer: `Quanto mais atravesso essa memória de "${cleanTopic}", mais reconheço a paciência e a lealdade do Criador. Ele nunca desperdiça o que aprendemos na dificuldade: transforma experiências reais em sabedoria e consolo para fortalecer outros que trilham o mesmo caminho.`,
      scriptures: [primaryRef]
    }
  ];
}
