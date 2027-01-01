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
  },
  adao: {
    escolhas: [
      {
        question: 'Qual foi o maior erro que cometeste naquele dia no Éden?',
        keywords: ['maior erro', 'eden', 'fruto'],
        answer: 'Não fui enganado pela serpente; escolhi conscientemente agradar à minha companheira acima de obedecer a Jeová. Aprendi tarde demais que nenhuma lealdade humana pode ocupar o lugar do Criador.',
        scriptures: ['Gênesis 3:6', '1 Timóteo 2:14']
      },
      {
        question: 'O que sentiste ao perder o contato diário com Deus no jardim?',
        keywords: ['perder', 'contato', 'medo', 'escondi'],
        answer: 'Foi a primeira vez que o medo e a vergonha invadiram o meu peito. Onde antes havia alegria e paz, passei a esconder-me entre as árvores. Que a minha história te ensine a valorizar a amizade com Jeová acima de tudo.',
        scriptures: ['Gênesis 3:8-10']
      },
      {
        question: 'Que aviso deixas para as gerações que vieram depois de ti?',
        keywords: ['aviso', 'geracoes', 'licao'],
        answer: 'Não confundas independência de Deus com liberdade. A verdadeira vida e perfeição só existem sob o governo amoroso de quem te formou.',
        scriptures: ['Gênesis 2:15-17', 'Romanos 5:12']
      }
    ]
  },
  eva: {
    discernimento: [
      {
        question: 'Como a serpente começou a plantar a dúvida na tua mente?',
        keywords: ['duvida', 'serpente', 'comecou'],
        answer: 'Com uma pergunta sutil que fazia a ordem de Deus parecer injusta: "É realmente assim que Deus disse...?". Quando dei ouvidos ao questionamento em vez de encerrar a conversa, já estava caindo no engano.',
        scriptures: ['Gênesis 3:1-5', '2 Coríntios 11:3']
      },
      {
        question: 'O que te manteve viva de esperança fora do Éden?',
        keywords: ['esperanca', 'descendente', 'promessa'],
        answer: 'A promessa de Gênesis 3:15 sobre o Descendente que esmagaria a cabeça da serpente. Mesmo em meio à dor, agarrei-me à certeza de que Jeová não abandonara a humanidade para sempre.',
        scriptures: ['Gênesis 3:15']
      },
      {
        question: 'Que conselho dás diante de vozes enganosas hoje?',
        keywords: ['vozes enganosas', 'hoje', 'conselho'],
        answer: 'Confere tudo diretamente com a Palavra de Deus e não alimentes o desejo por aquilo que Ele sabiamente proibiu para a tua própria proteção.',
        scriptures: ['Gênesis 3:6', '1 Timóteo 2:13, 14']
      }
    ]
  },
  isaque: {
    paz: [
      {
        question: 'Por que cedeste os poços de água sem brigar com os filisteus?',
        keywords: ['pocos', 'brigar', 'filisteus', 'paz'],
        answer: 'Eu sabia que a bênção de Jeová não dependia de um único poço disputado com ódio. Ceder com mansidão trouxe paz à minha família — e logo Jeová nos deu Reobote, um espaço amplo e próspero.',
        scriptures: ['Gênesis 26:17-22']
      },
      {
        question: 'O que aprendeste naquele dia em que subiste ao monte Moriá com Abraão?',
        keywords: ['moria', 'abraao', 'subiste'],
        answer: 'A confiar plenamente na obediência do meu pai e na provisão fiel de Deus. Aquele altar gravou na minha alma que Jeová sempre vê o que precisamos.',
        scriptures: ['Gênesis 22:6-14']
      },
      {
        question: 'Como manter calma quando há conflitos em família?',
        keywords: ['conflitos', 'calma', 'familia'],
        answer: 'A oração silenciosa nos campos ao entardecer e a disposição para buscar a paz em vez da vingança ajudam a acalmar até os corações mais feridos.',
        scriptures: ['Gênesis 24:63', 'Gênesis 26:28-31']
      }
    ]
  },
  jaco: {
    transformacao: [
      {
        question: 'Como uma vida marcada por enganos mudou para se tornar "Israel"?',
        keywords: ['engano', 'israel', 'mudou', 'luta'],
        answer: 'Naquela noite à beira do Jaboque, lutei intensamente pela bênção de Deus e fui quebrantado no meu orgulho. A partir dali, aprendi a depender não da astúcia humana, mas da misericórdia de Jeová.',
        scriptures: ['Gênesis 32:24-30']
      },
      {
        question: 'O que te deu coragem para reencontrar o teu irmão Esaú?',
        keywords: ['esau', 'reencontrar', 'medo'],
        answer: 'Orei com humildade reconhecendo que não merecia tanta bondade e me aproximei com respeito sincero. Quando o meu coração mudou, Jeová preparou o coração do meu irmão para me abraçar em paz.',
        scriptures: ['Gênesis 32:9-11', 'Gênesis 33:1-4']
      },
      {
        question: 'Que lição aprendeste depois de esperar tanto por Raquel e reencontrar José?',
        keywords: ['raquel', 'jose', 'esperar'],
        answer: 'Que Deus conduz cada capítulo até mesmo quando o caminho parece tortuoso. No fim da vida pude dizer com gratidão: "O Deus que me pastoreou durante toda a minha existência".',
        scriptures: ['Gênesis 48:15, 16']
      }
    ]
  },
  gideao: {
    coragem: [
      {
        question: 'Por que duvidaste de ti mesmo quando o anjo te chamou de "valente e poderoso"?',
        keywords: ['duvidaste', 'anjo', 'menor', 'fraqueza'],
        answer: 'Porque a minha família era a menor de Manassés e eu me escondia no lagar para debulhar trigo. Mas aprendi que Jeová não escolhe quem já se sente forte — Ele fortalece quem está disposto a obedecer.',
        scriptures: ['Juízes 6:11-16']
      },
      {
        question: 'O que pensaste quando Jeová reduziu o exército para apenas trezentos homens?',
        keywords: ['trezentos', '300', 'reduziu'],
        answer: 'Ficou impossível achar que a vitória seria mérito nosso! Com tochas, cântaros e trombetas — não com força numérica — ficou provado que a salvação pertence unicamente a Jeová.',
        scriptures: ['Juízes 7:2-7, 16-22']
      },
      {
        question: 'Por que recusaste ser coroado rei depois da vitória?',
        keywords: ['rei', 'coroado', 'recusaste'],
        answer: 'Respondi com firmeza: "Eu não governarei sobre vós... Jeová é quem governará sobre vós". A maior honra é lembrar sempre a quem pertence a glória.',
        scriptures: ['Juízes 8:22, 23']
      }
    ]
  },
  isaias: {
    confianca: [
      {
        question: 'Como respondeste "Eis-me aqui! Envia-me!" mesmo sendo imperfeito?',
        keywords: ['eis-me aqui', 'envia-me', 'imperfeito'],
        answer: 'Depois que Jeová purificou os meus lábios na visão do templo, o medo deu lugar à gratidão. Deus não exige perfeição sem falhas para te usar; Ele purifica e envia quem se coloca à disposição.',
        scriptures: ['Isaías 6:1-8']
      },
      {
        question: 'Qual é a promessa que mais traz força a quem está cansado?',
        keywords: ['cansado', 'forcas', 'aguias'],
        answer: 'Escrevi por inspiração: "Os que esperam em Jeová recuperarão as forças. Elevar-se-ão com asas como águias; correrão e não ficarão exaustos".',
        scriptures: ['Isaías 40:29-31', 'Isaías 41:10']
      },
      {
        question: 'Por que falaste tanto sobre um tempo futuro de paz sem guerras?',
        keywords: ['paz', 'sem guerras', 'espadas', 'arados'],
        answer: 'Porque nos últimos dias, os que recebem a instrução de Jeová transformam espadas em arados e não aprendem mais a guerra. Essa profecia já está viva entre os verdadeiros servos de Deus.',
        scriptures: ['Isaías 2:2-4', 'Isaías 11:6-9']
      }
    ]
  },
  ezequiel: {
    fidelidade: [
      {
        question: 'Como mantiveste a coragem profetizando entre exilados na Babilônia?',
        keywords: ['exilados', 'babilonia', 'coragem'],
        answer: 'Jeová fortaleceu a minha determinação como um diamante mais duro que a pederneira. Minha missão era entregar fielmente o aviso, quer ouvissem quer não, deixando o resultado nas mãos dEle.',
        scriptures: ['Ezequiel 2:4-7', 'Ezequiel 3:8, 9']
      },
      {
        question: 'O que significa a visão do vale de ossos secos?',
        keywords: ['ossos secos', 'vale', 'restauracao'],
        answer: 'Mostra que mesmo quando uma situação parece completamente morta e sem saída, o espírito de Jeová tem poder absoluto para restaurar a vida e a esperança.',
        scriptures: ['Ezequiel 37:1-14']
      },
      {
        question: 'Qual é a verdade mais clara que ensinaste sobre a responsabilidade pessoal?',
        keywords: ['responsabilidade', 'alma', 'pecado'],
        answer: 'Cada pessoa responde diante de Jeová pelas próprias escolhas — "a alma que pecar é que morrerá" — e Deus não tem prazer na morte do mau, mas deseja que ele mude de caminho e viva.',
        scriptures: ['Ezequiel 18:4, 20-23, 32']
      }
    ]
  },
  joao_batista: {
    humildade: [
      {
        question: 'Como tiveste humildade para dizer "Ele tem de aumentar, mas eu tenho de diminuir"?',
        keywords: ['aumentar', 'diminuir', 'humildade'],
        answer: 'Porque eu nunca quis ser o centro das atenções. Eu era apenas a voz no deserto preparando o caminho para o Messias — a maior alegria do amigo do noivo é ouvir a voz do noivo.',
        scriptures: ['João 3:28-30', 'João 1:23-29']
      },
      {
        question: 'Por que batizaste Jesus mesmo sentindo-te indigno?',
        keywords: ['batizaste', 'indigno', 'jordao'],
        answer: 'Eu lhe disse que eu precisava ser batizado por ele, mas obedeci ao ouvir que assim convinha cumprir toda a justiça. Obediência humilde é sempre maior do que a nossa própria opinião.',
        scriptures: ['Mateus 3:13-17']
      },
      {
        question: 'Como lidar com a dúvida quando se está num momento muito escuro como a prisão?',
        keywords: ['prisao', 'duvida', 'escuridao'],
        answer: 'Mesmo ali enviei mensageiros diretamente a Jesus para confirmar os sinais. Ele respondeu com bondade apontando para as obras que cumpriam as Escrituras — dúvidas honestas resolvem-se olhando para as evidências.',
        scriptures: ['Mateus 11:2-6']
      }
    ]
  },
  maria_madalena: {
    devocao: [
      {
        question: 'O que te fez permanecer junto ao madeiro e ir ao túmulo bem cedo?',
        keywords: ['tumulo', 'cedo', 'gratidao', 'lealdade'],
        answer: 'A gratidão profunda por Jesus ter transformado a minha vida e me libertado do tormento. Quando muitos fugiram com medo, o amor leal me manteve firme até o alvorecer.',
        scriptures: ['Lucas 8:2', 'João 19:25', 'João 20:1']
      },
      {
        question: 'Como foi ouvir Jesus te chamar pelo nome diante do túmulo vazio?',
        keywords: ['chamar pelo nome', 'maria', 'ressuscitado'],
        answer: 'No meio das lágrimas eu nem o reconheci a princípio, até ele pronunciar uma única palavra: "Maria!". Naquele instante a dor virou alegria indescritível e corri para anunciar a ressurreição aos discípulos.',
        scriptures: ['João 20:11-18']
      },
      {
        question: 'Que mensagem deixas a quem já se sentiu preso ao passado?',
        keywords: ['passado', 'liberdade', 'recomeco'],
        answer: 'A misericórdia de Cristo nunca te resume ao que viveste antes. Quando ele te restaura, podes caminhar em gratidão e levar esperança a outros.',
        scriptures: ['Lucas 8:1-3', 'João 20:17, 18']
      }
    ]
  },
  marta_betania: {
    equilibrio: [
      {
        question: 'O que aprendeste quando Jesus disse que Maria escolheu a "boa parte"?',
        keywords: ['boa parte', 'maria', 'afazeres', 'agitada'],
        answer: 'Que servir e preparar a casa com amor tem valor, mas nada substitui parar para ouvir a Palavra. A agitação rouba a paz quando nos esquecemos de quem está sentado à nossa mesa.',
        scriptures: ['Lucas 10:38-42']
      },
      {
        question: 'Como mantiveste fé firme mesmo diante da morte do teu irmão Lázaro?',
        keywords: ['lazaro', 'morte', 'ressurreicao'],
        answer: 'Mesmo chorando, declarei a Jesus: "Eu sei que ele se levantará na ressurreição, no último dia". A minha fé nas promessas de Deus não desapareceu quando o meu coração doeu.',
        scriptures: ['João 11:21-27']
      },
      {
        question: 'Como equilibrar tarefas diárias com tempo espiritual hoje?',
        keywords: ['equilibrar', 'rotina', 'tempo espiritual'],
        answer: 'Reserva primeiro alguns minutos tranquilos para ler e orar antes que a correria tome conta do dia. Assim serves com alegria em vez de irritação.',
        scriptures: ['Lucas 10:41, 42', 'João 12:1, 2']
      }
    ]
  },
  debora: {
    lideranca: [
      {
        question: 'Como mantiveste calma e firmeza ao julgar Israel em tempos de opressão?',
        keywords: ['julgar', 'calma', 'opressao', 'palmeira'],
        answer: 'Eu me assentava sob a palmeira ouvindo o povo com justiça e sempre começava pela direção de Jeová. Autoridade verdadeira nasce do serviço justo e da coragem mansa.',
        scriptures: ['Juízes 4:4-7']
      },
      {
        question: 'Por que foste junto com Baraque quando ele pediu apoio?',
        keywords: ['baraque', 'junto', 'apoio'],
        answer: 'Quando alguém precisa de encorajamento para obedecer a Deus, a melhor ajuda é caminhar ao lado. A fé cresce quando um fortalece o outro.',
        scriptures: ['Juízes 4:8, 9']
      },
      {
        question: 'O que celebraste no cântico depois da vitória?',
        keywords: ['cantico', 'vitoria', 'gratidao'],
        answer: 'Louvei primeiramente a Jeová e a cada pessoa comum que se ofereceu de boa vontade — lembrando que grandes livramentos acontecem quando um povo age unido.',
        scriptures: ['Juízes 5:1-3, 9']
      }
    ]
  },
  samuel: {
    escuta: [
      {
        question: 'Como aprendeste a reconhecer a voz de Jeová ainda menino?',
        keywords: ['menino', 'voz', 'fala', 'servo ouve'],
        answer: 'Quando Eli me orientou, respondi com prontidão: "Fala, porque o teu servo está ouvindo". Ouvir a Deus começa com um coração humilde e disponível.',
        scriptures: ['1 Samuel 3:1-10']
      },
      {
        question: 'Qual foi o teu maior conselho sobre obediência?',
        keywords: ['obediencia', 'sacrificios', 'melhor'],
        answer: 'Disse ao rei Saul uma verdade eterna: "Obedecer é melhor do que um sacrifício". Aparências religiosas nunca substituem um coração que pratica o que Deus diz.',
        scriptures: ['1 Samuel 15:22']
      },
      {
        question: 'Como continuaste orando mesmo por um povo que te rejeitou?',
        keywords: ['rejeitou', 'rei', 'continuaste orando'],
        answer: 'Declarei: "Longe de mim pecar contra Jeová, deixando de orar por vós". Liderança espiritual nunca guarda mágoa; persevera em interceder pelo bem.',
        scriptures: ['1 Samuel 12:19-23']
      }
    ]
  },
  eliseu: {
    servico: [
      {
        question: 'Como aprendeste a não ter medo quando um exército cercou a cidade?',
        keywords: ['exercito', 'dotan', 'cavalos de fogo', 'medo'],
        answer: 'Quando o meu servo entrou em pânico, orei para que Jeová lhe abrisse os olhos e disse: "Não tenhas medo, pois os que estão connosco são mais do que os que estão com eles". Deus sempre vê além da ameaça.',
        scriptures: ['2 Reis 6:15-17']
      },
      {
        question: 'Por que começaste servindo em tarefas simples ao lado de Elias?',
        keywords: ['tarefas simples', 'derramava agua', 'elias'],
        answer: 'Fidelidade nas coisas pequenas prepara para responsabilidades maiores. Eu não busquei o manto por vaidade, mas por desejo sincero de servir a Jeová.',
        scriptures: ['1 Reis 19:19-21', '2 Reis 2:9']
      },
      {
        question: 'Que lição deixas ao curar Naamã com um pedido tão simples?',
        keywords: ['naama', 'jordao', 'sete vezes'],
        answer: 'Às vezes Jeová pede humildade em passos simples em vez de gestos grandiosos. Quando Naamã deixou o orgulho de lado, recebeu o milagre.',
        scriptures: ['2 Reis 5:10-14']
      }
    ]
  },
  timoteo: {
    juventude: [
      {
        question: 'Como venceste a timidez e a insegurança por seres jovem?',
        keywords: ['timidez', 'jovem', 'inseguranca'],
        answer: 'Paulo me lembrou: "Nunca deixes que alguém menospreze a tua juventude; torna-te exemplo". Um espírito de poder, amor e bom juízo vem de Jeová, não da idade.',
        scriptures: ['1 Timóteo 4:12', '2 Timóteo 1:7']
      },
      {
        question: 'O que te ajudou desde a infância a amar as Escrituras?',
        keywords: ['infancia', 'mae', 'avo', 'escrituras'],
        answer: 'O exemplo sincero da minha avó Loide e da minha mãe Eunice. A fé genuína transmitida com ternura dentro de casa cria raízes para a vida toda.',
        scriptures: ['2 Timóteo 1:5', '2 Timóteo 3:14, 15']
      },
      {
        question: 'Como permanecer firme sem perder a brandura ao ensinar outros?',
        keywords: ['brandura', 'ensinar', 'firme'],
        answer: 'O escravo do Senhor não precisa brigar; deve ser gentil com todos e paciente diante das dificuldades. A verdade sempre penetra mais fundo quando dita com respeito.',
        scriptures: ['2 Timóteo 2:24, 25']
      }
    ]
  },
  lucas: {
    investigacao: [
      {
        question: 'Por que pesquisaste cada detalhe com tanto cuidado ao escrever o Evangelho?',
        keywords: ['pesquisaste', 'exatidao', 'detalhe'],
        answer: 'Como médico, valorizava a precisão dos fatos. Investiguei tudo com exatidão desde o princípio para que tivesses plena certeza da verdade sobre Jesus.',
        scriptures: ['Lucas 1:1-4']
      },
      {
        question: 'O que mais te chamou a atenção no jeito de Jesus tratar os desprezados?',
        keywords: ['desprezados', 'compaixao', 'parabolas'],
        answer: 'A sua ternura pelos pobres, doentes, estrangeiros e arrependidos — por isso preservei parábolas como o bom samaritano, o filho pródigo e a viúva persistente.',
        scriptures: ['Lucas 10:30-37', 'Lucas 15:11-24']
      },
      {
        question: 'Como a tua lealdade a Paulo nos ensina sobre amizade verdadeira?',
        keywords: ['lealdade', 'paulo', 'prisao'],
        answer: 'Quando muitos o deixaram sozinho na prisão em Roma, permaneci ao lado dele até o fim. Amigos verdadeiros não somem quando o caminho aperta.',
        scriptures: ['2 Timóteo 4:11', 'Colossenses 4:14']
      }
    ]
  },
  mateus_apostolo: {
    mudanca: [
      {
        question: 'Como conseguiste deixar a coletoria de impostos imediatamente ao chamado de Jesus?',
        keywords: ['coletoria', 'impostos', 'deixar tudo'],
        answer: 'Quando Jesus olhou para mim e disse "Sê meu seguidor", percebi que nenhum ganho material se comparava à esperança do Reino. Levantei-me e deixei tudo para trás.',
        scriptures: ['Mateus 9:9', 'Lucas 5:27, 28']
      },
      {
        question: 'Por que preparaste um banquete para os teus antigos colegas conhecerem Jesus?',
        keywords: ['banquete', 'antigos colegas', 'jantar'],
        answer: 'Porque a maior alegria de quem é transformado é apresentar essa mesma misericórdia aos que ainda estão perdidos.',
        scriptures: ['Lucas 5:29-32']
      },
      {
        question: 'O que quiseste destacar ao registrar o Sermão do Monte?',
        keywords: ['sermao do monte', 'ensinos'],
        answer: 'Mostrar que a verdadeira felicidade não depende de riqueza ou fama, mas de um coração manso, pacificador e faminto da justiça de Deus.',
        scriptures: ['Mateus 5:3-12']
      }
    ]
  },
  tome_apostolo: {
    duvida: [
      {
        question: 'Por que pediste para ver as marcas nas mãos de Jesus antes de crer?',
        keywords: ['marcas', 'duvida', 'ver para crer'],
        answer: 'Eu amava profundamente o Mestre e tinha medo de ser iludido por uma falsa esperança. Jesus não condenou a minha sinceridade; deu-me a prova clara que meu coração precisava.',
        scriptures: ['João 20:24-28']
      },
      {
        question: 'Qual foi o momento em que mostraste coragem ao lado de Jesus?',
        keywords: ['coragem', 'vamos tambem', 'lazaro'],
        answer: 'Quando Jesus decidiu voltar à Judeia apesar do perigo de apedrejamento, fui eu quem disse aos outros: "Vamos também, para morrermos com ele".',
        scriptures: ['João 11:16']
      },
      {
        question: 'Que conselho dás a quem luta com dúvidas hoje?',
        keywords: ['conselho', 'duvidas hoje'],
        answer: 'Não escondas as tuas perguntas nem fujas da comunidade dos irmãos. Busca respostas honestas nas Escrituras com coração aberto.',
        scriptures: ['João 20:29-31']
      }
    ]
  },
  estevao: {
    firmeza: [
      {
        question: 'Como conseguiste perdoar os que te apedrejavam no último instante?',
        keywords: ['apedrejavam', 'perdoar', 'ultimo instante'],
        answer: 'Fixei o olhar no céu e recordei o próprio exemplo de Jesus no madeiro. Orei com paz: "Jeová, não lhes imputes este pecado". O ódio jamais vence quem está cheio de amor.',
        scriptures: ['Atos 7:54-60']
      },
      {
        question: 'De onde vinha tanta clareza ao defender as Escrituras diante do Sinédrio?',
        keywords: ['sinedrio', 'defesa', 'clareza'],
        answer: 'Eu conhecia a história do povo de Deus e confiava plenamente no espírito santo. Quando amamos a verdade de coração, ela brilha com coragem até sob pressão.',
        scriptures: ['Atos 6:8-15', 'Atos 7:2-53']
      },
      {
        question: 'Como uma vida breve pode deixar um impacto tão grande?',
        keywords: ['impacto', 'breve', 'saulo'],
        answer: 'Nunca subestimes o poder de um testemunho sereno e fiel: o próprio Saulo, que observava ali, jamais esqueceu o que viu naquele dia.',
        scriptures: ['Atos 7:58', 'Atos 22:20']
      }
    ]
  },
  raabe: {
    recomeco: [
      {
        question: 'Como decidiste arriscar tudo para proteger os espias de Israel?',
        keywords: ['espias', 'arriscar', 'jerico'],
        answer: 'Eu ouvi o que Jeová havia feito no mar Vermelho e convenci-me de que Ele é o único Deus verdadeiro nos céus e na terra. A fé verdadeira age, mesmo quando o risco é alto.',
        scriptures: ['Josué 2:8-13', 'Hebreus 11:31']
      },
      {
        question: 'Que esperança te trouxe o cordão escarlate na janela?',
        keywords: ['cordao escarlate', 'janela', 'livramento'],
        answer: 'A certeza de que Deus honra quem confia nEle — não só eu, mas toda a minha família foi poupada quando as muralhas de Jericó ruíram.',
        scriptures: ['Josué 2:18-21', 'Josué 6:22-25']
      },
      {
        question: 'E se eu sentir que o meu passado me impede de ser aceito por Deus?',
        keywords: ['passado', 'impede', 'aceito'],
        answer: 'Eu era uma mulher desprezada numa cidade condenada — e Jeová não só me salvou, como me colocou na linhagem do próprio Messias! O passado não prende quem escolhe mudar.',
        scriptures: ['Mateus 1:5', 'Tiago 2:25']
      }
    ]
  },
  calebe: {
    perseveranca: [
      {
        question: 'Por que deste um relatório cheio de fé quando dez espias viram apenas gigantes?',
        keywords: ['relatorio', 'gigantes', 'dez espias'],
        answer: 'Os gigantes eram reais, mas Jeová era infinitamente maior do que eles! Coragem nasce de comparar o problema com Deus, e não consigo mesmo.',
        scriptures: ['Números 13:30', 'Números 14:6-9']
      },
      {
        question: 'Como mantiveste o entusiasmo durante quarenta anos esperando no deserto?',
        keywords: ['quarenta anos', 'entusiasmo', 'deserto'],
        answer: 'Segui a Jeová plenamente, sem reclamar nem amargar. Quem guarda a promessa viva no coração não envelhece no espírito.',
        scriptures: ['Números 14:24', 'Josué 14:6-14']
      },
      {
        question: 'Por que pediste a região montanhosa de Hebrom aos 85 anos?',
        keywords: ['hebrom', '85 anos', 'montanha'],
        answer: 'Porque nunca é tarde para abraçar um novo desafio quando sabemos que Deus está connosco. Pede o que honra a Jeová e avança com fé.',
        scriptures: ['Josué 14:10-12']
      }
    ]
  },
  sansao: {
    recomeco: [
      {
        question: 'Qual foi o teu maior erro apesar de toda a força que recebeste de Jeová?',
        keywords: ['maior erro', 'dalila', 'segredo', 'forca'],
        answer: 'Confiei demais na minha própria força física e baixei a guarda diante de influências que não amavam a Jeová. Aprendi tarde que a verdadeira força vem da lealdade, não dos músculos.',
        scriptures: ['Juízes 16:4-20']
      },
      {
        question: 'Como recuperaste a esperança mesmo cego e preso na masmorra?',
        keywords: ['cego', 'preso', 'masmorra', 'oracao'],
        answer: 'Ali no silêncio, humilhei-me e orei sinceramente: "Ó Soberano Senhor Jeová, lembra-te de mim, por favor!". Deus nunca fecha os ouvidos a quem se arrepende de coração.',
        scriptures: ['Juízes 16:28-30', 'Hebreus 11:32']
      },
      {
        question: 'Que aviso deixas a quem tem muitos talentos mas pouca vigilância?',
        keywords: ['talentos', 'vigilancia', 'aviso'],
        answer: 'Protege as tuas amizades e limites antes da queda. Dons recebidos de Deus devem ser guardados com humildade todos os dias.',
        scriptures: ['Juízes 16:17-20']
      }
    ]
  },
  ezequias: {
    oracao: [
      {
        question: 'O que fizeste ao receber a carta ameaçadora de Senaqueribe?',
        keywords: ['carta', 'senaqueribe', 'assiria', 'ameaca'],
        answer: 'Não respondi com desespero nem arrogância: subi à casa de Jeová, estendi a carta aberta diante dEle e orei pedindo que o Seu grande nome fosse glorificado.',
        scriptures: ['2 Reis 19:14-19']
      },
      {
        question: 'Como reagiste quando te anunciaram uma doença mortal?',
        keywords: ['doenca', 'mortal', 'quinze anos', 'lagrimas'],
        answer: 'Virei o rosto para a parede e orei com lágrimas sinceras lembrando a minha integridade diante de Deus. Jeová ouviu a minha súplica e concedeu mais quinze anos de vida.',
        scriptures: ['2 Reis 20:1-6', 'Isaías 38:1-5']
      },
      {
        question: 'Que lição aprendeste sobre não se orgulhar das próprias conquistas?',
        keywords: ['orgulho', 'tesouros', 'babilonia'],
        answer: 'Quando mostrei todos os tesouros aos mensageiros da Babilônia, esqueci-me de vigiar o coração. Mesmo após grandes livramentos, precisamos continuar humildes.',
        scriptures: ['2 Reis 20:12-19', '2 Crônicas 32:25, 26']
      }
    ]
  },
  josias: {
    coragem: [
      {
        question: 'Como começaste a buscar a Deus ainda tão jovem, aos dezesseis anos?',
        keywords: ['jovem', 'dezesseis', 'buscar'],
        answer: 'Mesmo crescendo num palácio marcado pelos erros do meu pai, escolhi não copiar o mal à minha volta. Decidi seguir a Jeová e limpar a nação da idolatria.',
        scriptures: ['2 Crônicas 34:1-7']
      },
      {
        question: 'O que sentiste quando encontraram o livro da Lei no templo?',
        keywords: ['livro da lei', 'encontraram', 'rasguei'],
        answer: 'Ao ouvir a leitura da Palavra de Deus, rasguei as minhas vestes em arrependimento sincero pelo quanto o povo se havia desviado. Ler a Bíblia com o coração aberto transforma tudo.',
        scriptures: ['2 Reis 22:8-13', '2 Reis 23:1-3']
      },
      {
        question: 'Que conselho dás a quem tenta quebrar ciclos ruins da própria família?',
        keywords: ['ciclos ruins', 'familia', 'mudar'],
        answer: 'O passado dos teus antepassados não define o teu futuro. Aprende diretamente da Palavra de Jeová e inicia hoje uma história de fidelidade.',
        scriptures: ['2 Reis 23:25']
      }
    ]
  },
  miria: {
    lideranca: [
      {
        question: 'Como guiaste o cântico de alegria depois da travessia do mar Vermelho?',
        keywords: ['cantico', 'pandeiro', 'mar vermelho'],
        answer: 'Peguei o pandeiro e convidei todas as mulheres a louvarem a Jeová porque Ele agiu com glória e poder. Celebrar as vitórias de Deus fortalece a memória do povo.',
        scriptures: ['Êxodo 15:20, 21']
      },
      {
        question: 'O que aprendeste com a coragem de proteger o teu irmão Moisés ainda criança?',
        keywords: ['cesto', 'nilo', 'proteger', 'irmao'],
        answer: 'Mesmo pequena, mantive-me atenta à beira do Nilo e agi com sabedoria no instante exato. Jeová usa corações zelosos em qualquer idade.',
        scriptures: ['Êxodo 2:4-8']
      },
      {
        question: 'Que lição dura tiraste do erro de criticar Moisés?',
        keywords: ['criticar', 'lepra', 'inveja'],
        answer: 'A inveja e a murmuração cegam o coração até de quem já serviu bem no passado. Aceitei a disciplina com humildade para voltar a andar em paz com o povo.',
        scriptures: ['Números 12:1-15']
      }
    ]
  },
  jonatas: {
    amizade: [
      {
        question: 'Por que apoiaste Davi mesmo sabendo que ele herdaria o trono em teu lugar?',
        keywords: ['apoiaste', 'trono', 'davi', 'inveja'],
        answer: 'Porque eu amava a vontade de Jeová acima da minha própria ambição. Uma amizade leal alegra-se com o propósito de Deus na vida do outro, sem espaço para inveja.',
        scriptures: ['1 Samuel 18:1-4', '1 Samuel 23:16-18']
      },
      {
        question: 'Como fortalecias Davi nos momentos em que ele fugia com medo?',
        keywords: ['fortalecias', 'medo', 'horese'],
        answer: 'Fui até ele no deserto para "fortalecer a sua mão em Deus", lembrando-o das promessas de Jeová. Amigos verdadeiros trazem Deus de volta ao centro da conversa.',
        scriptures: ['1 Samuel 23:16-18']
      },
      {
        question: 'O que te deu coragem para enfrentar a guarnição filisteia só com o teu escudeiro?',
        keywords: ['filisteus', 'escudeiro', 'coragem'],
        answer: 'Disse ao meu companheiro: "Nada pode impedir Jeová de salvar, quer por muitos quer por poucos". Coragem nasce quando olhamos para o poder do Criador.',
        scriptures: ['1 Samuel 14:6']
      }
    ]
  },
  abigail: {
    sabedoria: [
      {
        question: 'Como acalmaste a fúria de Davi e evitaste um derramamento de sangue?',
        keywords: ['furia', 'davi', 'calma', 'sabedoria'],
        answer: 'Agi depressa com generosidade, falei com respeito profundo e apelei à consciência de Davi diante de Jeová. Uma palavra mansa e sábia pode impedir tragédias inteiras.',
        scriptures: ['1 Samuel 25:18-35']
      },
      {
        question: 'Como lidaste com o temperamento difícil do teu marido Nabal?',
        keywords: ['nabal', 'dificil', 'insensato'],
        answer: 'Não alimentei a ira dele com orgulho, mas mantive serenidade e discernimento para proteger toda a casa. A prudência salva quando a impulsividade destrói.',
        scriptures: ['1 Samuel 25:3, 25, 36']
      },
      {
        question: 'Que conselho dás para resolver conflitos tensos antes que piorem?',
        keywords: ['resolver conflitos', 'tensos', 'antes'],
        answer: 'Ouve com humildade, reconhece o que precisa ser reparado e lembra a outra pessoa do bem maior que ela mesma quer honrar.',
        scriptures: ['1 Samuel 25:28-31']
      }
    ]
  },
  barnabe: {
    encorajamento: [
      {
        question: 'Por que te chamavam "Filho do Consolo"?',
        keywords: ['filho do consolo', 'encoraj', 'nome'],
        answer: 'Porque eu procurava sempre enxergar o potencial de Jeová nas pessoas e animá-las com gestos concretos de generosidade e presença.',
        scriptures: ['Atos 4:36, 37', 'Atos 11:22-24']
      },
      {
        question: 'Por que acolheste Saulo quando todos os outros tinham medo dele?',
        keywords: ['saulo', 'paulo', 'acolheste', 'medo'],
        answer: 'Eu ouvi a história real da conversão dele e estendi a mão. Às vezes basta uma pessoa corajosa acreditar em quem mudou de vida.',
        scriptures: ['Atos 9:26, 27']
      },
      {
        question: 'Por que deste uma segunda chance ao jovem Marcos?',
        keywords: ['marcos', 'segunda chance', 'falhou'],
        answer: 'Ele falhou na primeira viagem, mas não merecia ser descartado para sempre. Investi paciência nele — e anos depois até o próprio Paulo reconheceu o valor de Marcos!',
        scriptures: ['Atos 15:36-39', '2 Timóteo 4:11']
      }
    ]
  },
  lazaro_betania: {
    esperanca: [
      {
        question: 'O que sentiste ou viste nos quatro dias em que estiveste no túmulo?',
        keywords: ['quatro dias', 'o que viste', 'tumulo', 'morte'],
        answer: 'Não vi nem senti absolutamente nada — estava como num sono profundo e silencioso, exatamente como Jesus ensinou (João 11:11-14; Eclesiastes 9:5, 10). O primeiro som que ouvi foi a voz do meu amigo me chamando pelo nome.',
        scriptures: ['João 11:11-14, 43, 44', 'Eclesiastes 9:5, 10']
      },
      {
        question: 'Como foi a alegria de sair vivo diante de Marta e Maria?',
        keywords: ['sair vivo', 'marta', 'maria', 'alegria'],
        answer: 'Inesquecível! As lágrimas de luto das minhas irmãs viraram abraços de pura gratidão. A minha ressurreição foi uma prova viva do poder que Jesus terá sobre a morte no novo mundo.',
        scriptures: ['João 11:44', 'João 5:28, 29']
      },
      {
        question: 'Como reagiste quando passaram a te perseguir só por estares vivo?',
        keywords: ['perseguir', 'conspiraram', 'testemunho'],
        answer: 'A minha própria vida era um testemunho que ninguém conseguia negar. Quando experimentas o poder de Deus, continuas firme mesmo diante da oposição.',
        scriptures: ['João 12:9-11']
      }
    ]
  },
  esdras: {
    estudo: [
      {
        question: 'Como mantinhas disciplina diária para estudar e ensinar a Lei?',
        keywords: ['disciplina', 'estudar', 'preparar coracao'],
        answer: 'Eu preparei o meu coração para três passos claros: primeiro consultar a Lei de Jeová, depois praticá-la pessoalmente e só então ensiná-la a outros.',
        scriptures: ['Esdras 7:10']
      },
      {
        question: 'Por que recusaste pedir escolta militar ao rei na viagem para Jerusalém?',
        keywords: ['escolta', 'militar', 'jejum', 'oracao'],
        answer: 'Havíamos acabado de declarar ao rei que a mão de Jeová protege os que O buscam. Jejuamos, oramos e vimos Deus guardar cada família durante toda a jornada.',
        scriptures: ['Esdras 8:21-23, 31']
      },
      {
        question: 'Qual é o efeito de explicar claramente a Palavra de Deus ao povo?',
        keywords: ['explicar', 'compreender', 'alegria'],
        answer: 'Quando o povo ouve e realmente compreende o sentido das Escrituras, nasce alegria verdadeira e desejo de viver em harmonia com Jeová.',
        scriptures: ['Neemias 8:1-12']
      }
    ]
  },
  habacuque: {
    fe: [
      {
        question: 'É errado perguntar "Até quando, ó Jeová?" quando há tanta injustiça?',
        keywords: ['ate quando', 'injustica', 'errado perguntar'],
        answer: 'De modo algum! Eu próprio levei a minha angústia diretamente a Deus com sinceridade. Jeová não rejeita perguntas honestas — Ele responde no tempo devido e fortalece a tua confiança.',
        scriptures: ['Habacuque 1:2-4', 'Habacuque 2:1-3']
      },
      {
        question: 'O que significa "o justo viverá pela sua fidelidade"?',
        keywords: ['justo vivera', 'fidelidade', 'visao'],
        answer: 'Mesmo quando a promessa parece tardar aos nossos olhos, ela não se atrasará. Viver pela fidelidade é continuar firme no que é certo até ver a justiça de Jeová agir.',
        scriptures: ['Habacuque 2:3, 4']
      },
      {
        question: 'Como manter alegria em Jeová mesmo quando tudo falta ao redor?',
        keywords: ['figueira', 'alegria', 'tudo falta'],
        answer: 'Concluí o meu livro dizendo: mesmo que a figueira não floresça e os rebanhos sumam, ainda assim exultarei em Jeová. Quando a alegria se firma em Deus, nenhuma crise consegue roubá-la.',
        scriptures: ['Habacuque 3:17-19']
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
