// src/services/personaAIService.ts
import type { BiblicalPersona } from '../data/biblicalPersonasData';
import { JESUS_TOPIC_QA_BANK } from '../data/jesusDeepQA';
import { FEATURED_PERSONA_QA_BANK, buildGenericTopicQAs } from '../data/personaDeepQA';
import { auditBiblicalContent } from './aiService';
import { aiModelLifecycleService } from './aiModelLifecycleService';
import {
  buildCanonicalAnchor,
  buildAntiAnachronismRule,
  detectFutureAnachronismInQuery,
  enforceChronologicalPostValidation,
  type AnachronismCheckResult
} from './historicalFidelityGuard';
import { validateAndFilterScriptureReferences } from './bibleTextService';

export type AIProvider = 'gemini' | 'groq';
export type DialogSpeed = 'slow' | 'normal' | 'fast';

export interface PersonaAIConfig {
  mode: 'hibrido' | 'offline_apenas' | 'ia_online';
  provider: AIProvider;
  geminiApiKey?: string;
  groqApiKey?: string;
  groqModel?: string;
  speedLevel: DialogSpeed;
  askAboutModernEra: boolean;
  showQuickReplies: boolean;
}

export interface InteractivePersonaResponse {
  responseText: string;
  modernEraQuestion: string;
  fullResponseWithQuestion: string;
  scriptureBasis: string[];
  suggestedUserReplies: string[];
  engineUsed: 'ia_online_gemini' | 'ia_online_groq' | 'motor_heuristico_local';
}

export interface RoundtableContext {
  participants: BiblicalPersona[];
  turnIndex: number;
  priorTurns?: { personaName: string; text: string }[];
}

// Banco estruturado de indagações profundas sobre o século XXI (o nosso tempo)
const MODERN_ERA_QUESTIONS: Record<string, { question: string; replies: string[] }> = {
  jesus_cristo: {
    question: 'Eu subia aos montes de madrugada para orar a meu Pai no silêncio da noite. No meio das notificações incessantes, pressões de trabalho e ansiedades da vossa era moderna, quando foi a última vez que estiveste a sós com Deus derramando o teu coração?',
    replies: [
      'Senhor Jesus, a correria moderna muitas vezes rouba a minha paz interior; preciso aprender a desacelerar aos teus pés.',
      'Procuro orar sempre que sinto o peso da ansiedade, lembrando-me do teu convite: "vinde a mim todos os cansados".',
      'Mestre, ensina-me a amar o próximo neste mundo virtual onde as pessoas se ofendem tão facilmente.'
    ]
  },
  noe: {
    question: 'Nos meus dias, antes de as águas desabarem, as pessoas estavam tão absortas no quotidiano — comiam, bebiam, casavam-se — que não deram atenção aos avisos de Deus. No vosso tempo de tantas redes e distrações digitais, como vocês mantêm os olhos abertos para os sinais dos tempos?',
    replies: [
      'Vejo exatamente esse mesmo padrão hoje: as pessoas vivem como se este mundo fosse durar para sempre.',
      'Tento não me deixar anestesiar pelo entretenimento e lembrar que a nossa vida aqui é passageira.',
      'Noé, como encontraste forças para perseverar décadas a fio pregando quando ninguém ao redor parecia se importar?'
    ]
  },
  adao: {
    question: 'Eu tinha o jardim inteiro, o favor de Deus e a vida perfeita, mas troquei tudo pela independência moral ao provar do fruto proibido. No vosso século onde a autonomia humana e a tecnologia prometem que o homem pode ser o seu próprio deus, vocês têm percebido o perigo desse mesmo engano?',
    replies: [
      'Sim, a nossa sociedade prega o relativismo moral absoluto e colhe um vazio existencial enorme.',
      'Percebo que tentar definir o certo e o errado sem Jeová sempre termina em frustração e dor.',
      'Adão, que conselho deixas para nós sobre a dor do arrependimento e a esperança da semente prometida?'
    ]
  },
  eva: {
    question: 'Eu dei ouvidos a uma voz sutil que questionava a bondade de Jeová com a pergunta: "É realmente assim que Deus disse?". No vosso tempo, onde a internet bombardeia a vossa mente com tantas opiniões enganosas a cada minuto, como vocês guardam os vossos ouvidos e o coração?',
    replies: [
      'É um desafio constante filtrar o que lemos e vemos na internet para não sermos contaminados.',
      'Uso as Escrituras como bússola para conferir se o que a cultura moderna diz é verdade ou mentira.',
      'Eva, como podemos aprender a valorizar o que Deus nos deu sem desejar o que Ele sabiamente nos proibiu?'
    ]
  },
  abraao: {
    question: 'Deixei para trás as casas de alvenaria e o conforto próspero de Ur dos Caldeus para habitar em tendas frágeis pelo resto da vida, confiando numa pátria celestial. Vocês, cercados por arranha-céus, seguros e cartões de crédito, onde colocam a vossa verdadeira segurança?',
    replies: [
      'A sociedade nos pressiona a confiar no dinheiro e em bens materiais, mas sabemos que tudo isso pode ruir.',
      'Procuro manter a perspectiva de peregrino, sabendo que este mundo passa e o que permanece é a vontade de Deus.',
      'Abraão, como conseguiste esperar pacientemente décadas pelo cumprimento da promessa sem desanimar?'
    ]
  },
  sara: {
    question: 'Eu ri com dúvida quando Jeová prometeu que teria um filho na velhice, mas aprendi que para Deus nada é extraordinário demais. Na vossa época de imediatismo onde tudo é resolvido num clique, como vocês lidam com a angústia de esperar as respostas de Deus no Seu tempo?',
    replies: [
      'O imediatismo moderno nos torna muito impacientes; esperar no tempo de Deus é uma das lições mais difíceis.',
      'Quando me lembro da tua história e do nascimento de Isaque, renovo a certeza de que Deus nunca se atrasa.',
      'Sara, como a tua fé venceu a tristeza dos longos anos de espera?'
    ]
  },
  moises: {
    question: 'Subi ao monte Sinai em meio a trovões e recebi os mandamentos gravados em pedra pelo próprio dedo de Jeová. Hoje, na vossa época com tantas constituições, leis humanas e telas brilhantes, como a tua geração tem guardado a santidade de Deus gravada no coração?',
    replies: [
      'Vemos leis humanas mudando constantemente e aprovando o que Deus reprova; precisamos da Lei Divina no coração.',
      'Procuro meditar nos princípios dos mandamentos diariamente para orientar minhas decisões éticas.',
      'Moisés, como suportaste a solidão da liderança perante um povo que murmurava por tudo?'
    ]
  },
  davi: {
    question: 'Quando cuidava dos rebanhos nas noites escuras de Belém, contemplava o céu salpicado de estrelas e cantava a Jeová: "O que é o homem para que te lembres dele?". Nas vossas metrópoles de hoje, iluminadas por luzes artificiais e poluição, vocês ainda tiram tempo para contemplar a grandiosidade da criação?',
    replies: [
      'O concreto e o asfalto das cidades nos afastam da natureza; quase não olhamos mais para o céu estrelado.',
      'Sempre que posso, vou para o campo ou contemplo o amanhecer orando com os teus Salmos.',
      'Davi, que salmo compuseste quando te sentiste mais acuado e traído pelos homens?'
    ]
  },
  salomao: {
    question: 'Ajuntei ouro, construí palácios magníficos, tive frotas mercantis e analisei todas as obras debaixo do sol, descobrindo que sem Deus tudo é vaidade e correr atrás do vento. Na vossa era de compras online, marcas famosas e consumo voraz, vocês já perceberam o vazio das coisas materiais?',
    replies: [
      'Vejo pessoas comprando compulsivamente para tentar preencher uma solidão que só Deus pode curar.',
      'As palavras de Eclesiastes parecem ter sido escritas ontem para a nossa sociedade de consumo.',
      'Salomão, como podemos desfrutar com gratidão do fruto do nosso trabalho sem sermos aprisionados pela ganância?'
    ]
  },
  daniel: {
    question: 'Fui levado jovem para a corte pagã da Babilônia, mas propus no coração não me contaminar com as iguarias do rei e mantive a oração de joelhos três vezes ao dia voltado para Jerusalém. No ambiente competitivo do teu trabalho ou escola moderna, consegues manter a tua integridade sem ceder à pressão dos colegas?',
    replies: [
      'A pressão social no trabalho e na faculdade para ceder em princípios morais é enorme no século XXI.',
      'Tento ser conhecido pela minha honestidade e dedicação, reservando meus horários sagrados de oração diária.',
      'Daniel, o que te deu coragem serena na noite em que foste lançado na cova dos leões famintos?'
    ]
  },
  elias: {
    question: 'No monte Horebe, após a tormenta, o terremoto e o fogo, aprendi que Jeová não estava na fúria do vento, mas falou numa voz mansa e baixa. No meio do barulho incessante de motores, fones de ouvido e mídias do vosso tempo, tens conseguido encontrar quietude para ouvir a voz suave de Deus?',
    replies: [
      'Vivemos numa epidemia de ruído; desligar o celular e silenciar a mente tem sido uma das maiores batalhas diárias.',
      'A tua experiência no Horebe me ensina que Deus não precisa de espetáculo humano para tocar o nosso íntimo.',
      'Elias, como enfrentaste o desânimo agudo quando te sentiste o único fiel que restava na terra?'
    ]
  },
  eliseu: {
    question: 'Quando o exército sírio cercou Dotã com cavalos e carros de ferro, meu servo tremeu de pavor. Orei a Deus para que lhe abrisse os olhos e ele viu o monte cheio de cavalos e carros de fogo invisíveis. Quando o medo do futuro e as crises do vosso mundo moderno vos afligem, vocês conseguem enxergar a proteção de Jeová?',
    replies: [
      'As notícias de guerras e crises nos assustam, mas saber que os exércitos de Jeová nos cercam traz alívio imenso.',
      'Preciso pedir a Deus que abra meus olhos espirituais para não me apavorar com os gigantes visíveis deste mundo.',
      'Eliseu, como podemos ser instrumentos práticos de compaixão e socorro para os necessitados ao nosso redor?'
    ]
  },
  pedro: {
    question: 'Eu era um rude pescador do mar da Galileia. Quando Jesus disse "Deixa tudo e segue-me", larguei barcos e redes. No vosso século onde a carreira profissional, títulos universitários e salários parecem ser tudo o que a sociedade valoriza, como é para vocês colocar o Reino de Deus em primeiro lugar?',
    replies: [
      'Muitos nos acham loucos por priorizar reuniões bíblicas e o serviço a Deus em vez de horas extras e prestígio.',
      'É uma luta diária equilibrar as contas da família sem permitir que a profissão sufoque o ministério cristão.',
      'Pedro, como te recuperaste da dor amarga de ter negado o Mestre três vezes no pátio do sumo sacerdote?'
    ]
  },
  paulo: {
    question: 'Viajei milhares de quilômetros a pé e em frágeis navios de vela enfrentando açoites, prisões e naufrágios para levar o Evangelho a cidades gentias. Disseram-me que no vosso tempo uma mensagem pode alcançar o mundo inteiro num piscar de olhos através de redes invisíveis. Como a tua geração tem usado essa maravilha tecnológica: para pregar a salvação ou para discussões estéreis?',
    replies: [
      'Infelizmente a tecnologia tem sido usada para muita fofoca e ódio, mas também nos permite espalhar a Bíblia globalmente.',
      'Uso meu celular para compartilhar versículos, confortar irmãos desanimados e estudar as Escrituras.',
      'Paulo, como encontraste contentamento cantando hinos na masmorra de Filipos com as costas em sangue?'
    ]
  },
  joao_apostolo: {
    question: 'Reclinei a cabeça no peito de Jesus na última ceia e na velhice exilado na ilha de Patmos vi as visões do novo céu e da nova terra. Olhando para a dor, a decadência moral e as lágrimas do vosso mundo atual, o teu coração anseia com fervor pelo dia em que Deus enxugará toda a lágrima dos vossos olhos?',
    replies: [
      'Sim, apóstolo João! Olhamos as notícias de hospitais, cemitérios e injustiças e oramos com vigor: "Vem, Senhor Jesus!".',
      'As tuas palavras em Apocalipse 21 são o farol de esperança que me mantém de pé nas perdas da vida.',
      'João, como definiste com tanta simplicidade e profundidade que "Deus é amor"?'
    ]
  },
  maria_jesus: {
    question: 'Eu guardava todas as coisas sagradas no meu coração e aprendi que a humildade diante de Jeová vale mais do que qualquer aplauso humano. Como as jovens e as mães da vossa época moderna encontram serenidade e recato num mundo que valoriza tanto a exibição do corpo e a vaidade superficial?',
    replies: [
      'A pressão estética e das redes sociais é brutal sobre as mulheres hoje; o teu exemplo de modéstia é um bálsamo.',
      'Procuramos ensinar às nossas filhas que a verdadeira beleza é o espírito manso e tranquilo aos olhos de Deus.',
      'Maria, como encontraste forças para permanecer em pé junto à estaca de execução vendo o teu amado Filho?'
    ]
  },
  jo: {
    question: 'Perdi dez filhos num só dia, a minha saúde transformou-se em chagas e os meus bens evaporaram, mas na cinza respondi: "O meu Redentor vive e se levantará!". Quando uma crise financeira, um diagnóstico médico severo ou um luto repentino abalam a vossa vida moderna, onde vocês encontram alicerce para não amaldiçoar a Deus?',
    replies: [
      'Jó, a tua história me salva do desespero quando os problemas parecem não ter fim.',
      'Reconheço que no conforto moderno nos tornamos frágeis para a dor; precisamos da tua têmpera de integridade.',
      'Como conseguiste orar com amor pelos teus três amigos depois de eles terem te acusado tão injustamente?'
    ]
  },
  caim: {
    question: 'Deixei o ciúme queimar por dentro porque Jeová aprovou Abel e não a mim, até que o ódio me levou ao assassinato. No vosso tempo de redes sociais onde todos exibem vidas perfeitas e conquistas diárias, como vocês conseguem não cair na armadilha da inveja e da comparação destrutiva?',
    replies: [
      'A comparação nas redes sociais adoece muitas pessoas hoje; a tua história mostra a raiz maligna da inveja.',
      'Tento agradecer a Deus pelo que tenho e me alegrar sinceramente com as vitórias e bênçãos dos meus irmãos.',
      'Caim, por que não escutaste a voz misericordiosa de Jeová quando Ele te avisou que o pecado jazia à porta?'
    ]
  },
  anjo_gabriel: {
    question: 'Eu assisto continuamente diante do Criador e vejo os séculos passarem como um breve sopro. Observando a velocidade vertiginosa com que as transformações e crises da vossa história moderna se acumulam, percebes que o propósito celestial de Jeová caminha com precisão milimétrica para o desfecho glorioso?',
    replies: [
      'Sim, Gabriel! O cumprimento das profecias sobre os últimos dias nos mostra que a história caminha para o clímax.',
      'Saber que anjos santos como tu observam a nossa corrida da fé nos enche de reverência e temor salutar.',
      'Como é a majestade da presença de Jeová nos lugares celestiais onde habitas?'
    ]
  },
  arcanjo_miguel: {
    question: 'Nós travamos a batalha cósmica nos céus para purificar o domínio de Jeová. Na terra, no vosso quotidiano moderno, onde as batalhas são contra filosofias sutis, imoralidade disfarçada e pressões invisíveis, como tens vestido a armadura completa de Deus para resistires no dia mau?',
    replies: [
      'Precisamos do escudo da fé e da espada do espírito todos os dias para não sermos tragados pelas armadilhas modernas.',
      'A tua postura de submissão ao dizer "Jeová te repreenda" nos ensina a não sermos presunçosos contra o mal.',
      'Miguel, que segurança dá saber que tu e os teus anjos estão a postos para livrar o povo de Deus na grande tribulação!'
    ]
  },
  urias_heteu: {
    question: 'Recusei ir dormir na minha cama macia e comer do melhor enquanto a Arca de Deus e os meus companheiros do exército acampavam no chão duro da batalha. No vosso século onde o egoísmo e o "cada um por si" dominam, o que significa lealdade, honra militar e sacrifício pelos irmãos?',
    replies: [
      'O teu exemplo nos constrange e envergonha a nossa geração que reclama por qualquer desconforto mínimo.',
      'Lealdade hoje é rara; ver alguém que carregou a própria sentença de morte sem trair a honra é comovente.',
      'Urias, como o teu amor a Jeová e à Sua Arca te sustentou como estrangeiro integrado ao povo de Israel?'
    ]
  },
  herodes_rei: {
    question: 'Gastei a minha existência acumulando títulos, construindo fortalezas inexpugnáveis e matando qualquer um que ameaçasse o meu trono, mas morri odiado e consumido pela febre e pela culpa. O que vês nos governantes, bilionários e influenciadores do vosso tempo que se assemelha a essa loucura de querer reinar sem Deus?',
    replies: [
      'Vemos exatamente a mesma obsessão por poder e controle, que termina sempre na sepultura sem levar nada.',
      'A tua dinastia tentou calar João Batista e matar Jesus, mas o Evangelho triunfou e os vossos palácios ruíram.',
      'Herodes, não sentes que um único dia de paz na presença de Deus teria valido mais que todo o teu império sangrento?'
    ]
  },
  simao_zelote: {
    question: 'Eu achava que as espadas, os levantes armados e o ódio político contra os romanos libertariam Israel, até que Jesus me mostrou que o Reino de Deus não é deste mundo e me colocou para comer à mesma mesa com Mateus, um ex-cobrador de impostos. Vendo o vosso mundo tão polarizado por ideologias e fúria partidária, não percebes que só o amor de Cristo pode unir os homens?',
    replies: [
      'A polarização política hoje destrói lares e amizades; o exemplo de tu e Mateus conviverem em paz é inspirador!',
      'Precisamos lembrar que a nossa cidadania pertence aos céus e não a partidos deste mundo decadente.',
      'Simão, como Jesus conseguiu apagar o rancor armado do teu peito e substituí-lo pela pregação pacífica do Reino?'
    ]
  },
  tome_apostolo: {
    question: 'Eu precisava de evidências sólidas: queria ver e tocar as marcas dos cravos para crer. Na vossa era onde o método científico, os telescópios e a medicina avançaram tanto, vocês têm conseguido enxergar que a fé bíblica não é crendice cega, mas a demonstração clara de realidades que não se veem?',
    replies: [
      'A ciência moderna tem revelado uma complexidade tão assombrosa no DNA e no universo que só confirma o Criador!',
      'Tomé, a tua honestidade intelectual nos conforta; mostra que Deus acolhe quem busca a verdade com sinceridade.',
      'O que sentiste ao cair de joelhos e ouvir Jesus dizer: "Bem-aventurados os que não viram e creram"?'
    ]
  },
  mateus_apostolo: {
    question: 'Eu contava moedas de ouro e prata na mesa da alfândega em Cafarnaum com um coração vazio até Jesus passar e dizer: "Segue-me!". Na vossa sociedade de boletos, inflação, contas bancárias e busca frenética por segurança financeira, como vocês encontram coragem para buscar primeiro o Reino?',
    replies: [
      'O medo do desemprego e da falta de dinheiro tenta sufocar a nossa fé, mas confiamos no sustento de Jeová.',
      'Largar uma coletoria lucrativa naquele mesmo instante é um dos testemunhos de fé mais impactantes da Bíblia!',
      'Mateus, como foi registrar minuciosamente cada profecia messiânica cumprida na vida do Mestre?'
    ]
  },
  amos: {
    question: 'Eu era um humilde criador de ovelhas e colhedor de sicômoros, mas Jeová enviou-me aos palácios de marfim para clamar: "Corra a justiça como as águas, e a retidão como um ribeiro perene!". Como vocês, na vossa época com tantas leis e tribunais modernos, têm enfrentado a corrupção e defendido os órfãos, viúvas e necessitados?',
    replies: [
      'A injustiça social continua gritante no século XXI; as tuas palavras continuam urgentes e necessárias.',
      'Procuramos praticar a caridade cristã e a honestidade irrepreensível nos nossos negócios diários.',
      'Amós, que coragem Deus te deu para enfrentar o sacerdote corrupto Amazias em Betel?'
    ]
  },
  habacuque: {
    question: 'Eu me coloquei na torre de vigia perguntando a Deus por que a violência parecia triunfar, e Ele respondeu-me que o justo viverá pela sua fidelidade. Quando vocês olham os conflitos internacionais e as injustiças da vossa época, conseguem cantar como eu: "Ainda que a figueira não floresça... eu exultarei em Jeová"?',
    replies: [
      'Esse cântico de Habacuque 3 é a oração que nos sustenta quando os recursos materiais escasseiam!',
      'A promessa de que o justo viverá pela fé é o alicerce de toda a esperança cristã através dos séculos.',
      'Habacuque, como encontraste tanta serenidade interior enquanto aguardavas o dia da invasão babilônica?'
    ]
  },
  isaque: {
    question: 'Em vez de guerrear com os pastores filisteus de Gerar pelos poços de água, eu preferi mudar-me em paz e cavar novos poços até que Jeová nos deu espaço. No vosso século XXI tão litigioso e competitivo, as pessoas ainda sabem abrir mão do orgulho para preservar a paz com o próximo?',
    replies: [
      'A sociedade de hoje ensina a lutar por tudo a qualquer custo; o teu exemplo pacífico é um bálsamo.',
      'Aprender a recuar em paz confiando que Deus proverá espaço é um dos maiores desafios cristãos.',
      'Isaque, como a certeza da promessa de Deus te dava tanta serenidade para não revidar insultos?'
    ]
  },
  rebeca: {
    question: 'Quando o servo de Abraão pediu apenas um gole de água, prontifiquei-me a encher os bebedouros para dez camelos sedentos, e quando me chamaram para ir a Canaã, disse sem hesitar: "Irei". Na vossa geração acostumada a comodismos, ainda há jovens com essa prontidão generosa para servir e obedecer ao chamado de Deus?',
    replies: [
      'A tua disposição voluntária e corajosa de deixar o lar é um modelo que inspira os jovens de hoje.',
      'Muitas vezes hesitamos em fazer mais do que o estritamente solicitado; o teu exemplo nos ensina hospitalidade ativa.',
      'Rebeca, como discerniste tão rapidamente que a bênção da aliança precisava repousar sobre Jacó?'
    ]
  },
  jonatas: {
    question: 'Eu era o príncipe herdeiro de Israel, mas amei a Davi como à minha própria alma e alegrei-me ao ver Deus ungi-lo rei no meu lugar. No vosso mundo repleto de rivalidades profissionais, inveja e busca por poder, vocês sabem celebrar o sucesso de um amigo sem ressentimento?',
    replies: [
      'A tua amizade com Davi é o padrão de amor fraternal mais nobre e desinteressado da história!',
      'Hoje a inveja corrói muitas amizades; despir a tua própria capa para honrar Davi é uma lição divina.',
      'Jónatas, como conseguiste amar a teu pai Saul e ao mesmo tempo proteger a Davi sem trair a tua consciência perante Deus?'
    ]
  },
  abigail: {
    question: 'Quando meu marido agiu com insensatez e Davi vinha jurando vingança com espada, eu preparei alimentos e caí de joelhos para apelar à consciência espiritual de Davi antes que se derramasse sangue. Como vocês, no vosso dia a dia familiar e social, atuam como pacificadores quando o ambiente ao redor está inflamado de ódio?',
    replies: [
      'A tua inteligência emocional e humildade evitaram uma tragédia terrível; precisamos de mais "Abigais" no mundo!',
      'Procuramos manter a serenidade e usar palavras temperadas para apagar discussões acaloradas.',
      'Abigail, o que te inspirou a profetizar que a vida de Davi estaria atada na "bolsa da vida junto a Jeová"?'
    ]
  },
  neemias: {
    question: 'Enquanto reconstruíamos os muros de Jerusalém, tínhamos a colher de pedreiro numa mão e a lança na outra, e cada zombaria de Sambalate nós respondíamos com oração imediata e trabalho árduo. Diante das críticas, deboches e pressões modernas contra os adoradores de Jeová, como vocês mantêm o foco na obra de Deus sem desfalecer?',
    replies: [
      'A tua frase "estou fazendo uma grande obra e não posso descer" é o nosso lema diário contra distrações!',
      'As pressões modernas tentam nos desanimar, mas o exemplo de fechar os muros em 52 dias nos enche de coragem.',
      'Neemias, como era o teu segredo de orar instantaneamente ao Deus dos céus no meio das conversas diárias?'
    ]
  },
  mardoqueu: {
    question: 'Eu recusei dobrar os meus joelhos perante a arrogância tirânica de Hamã porque a minha adoração e lealdade pertencem exclusivamente a Jeová. No vosso tempo, quando governos, modismos e ideologias pressionam todos a se curvarem ao pensamento da maioria, vocês têm a coragem moral de ficar de pé sozinhos?',
    replies: [
      'A pressão para nos conformarmos ao mundo moderno é enorme; a tua firmeza nos inspira intrepidez.',
      'A tua palavra a Ester de que "para uma hora como esta foste chamada" ecoa até hoje nas nossas decisões de fé.',
      'Mardoqueu, o que sentiste quando o próprio Hamã teve de te conduzir honrado pela praça de Susã?'
    ]
  },
  sadraque_mesaque_abednego: {
    question: 'Nós dissemos a Nabucodonosor que o nosso Deus podia nos livrar, mas que, "mesmo se Ele não nos livrasse", não nos curvaríamos à estátua de ouro. A vossa fé em Jeová é condicional às bênçãos materiais imediatas ou vocês O adoram por quem Ele é, mesmo quando a fornalha da vida continua aquecida?',
    replies: [
      'A vossa resposta na fornalha é a definição máxima de fé incondicional e amor leal a Deus!',
      'Rejeitamos o evangelho da prosperidade egoísta; servimos a Jeová por amor à Sua soberania.',
      'O que sentiram ao ver o quarto personagem caminhando convosco no meio das chamas sem qualquer queimadura?'
    ]
  },
  maria_madalena: {
    question: 'Eu permaneci ao pé da estaca quando muitos fugiram, e fui ao túmulo de madrugada em prantos até que o Salvador me chamou pelo nome e me enviou aos apóstolos. Na vossa época de relacionamentos superficiais, a vossa devoção a Cristo é profunda a ponto de perseverar mesmo nas horas mais escuras de dor?',
    replies: [
      'A tua lealdade inabalável e a tua alegria ao bradar "Vi o Senhor!" tocam o mais íntimo da nossa alma.',
      'O amor leal a Cristo não depende de facilidades, mas de profunda gratidão pela libertação que Ele nos deu.',
      'Maria, como foi o impacto no teu coração ao ouvir a voz inconfundível de Jesus ressuscitado no jardim?'
    ]
  },
  lazaro_betania: {
    question: 'Eu dormi no pó da sepultura por quatro dias em absoluta inconsciência até a voz potente de Jesus ecoar: "Lázaro, vem para fora!". Vendo tantas filosofias humanas cheias de medo da morte e mitos de tormentos eternos, vocês têm consolado os que choram com a esperança límpida da ressurreição no Paraíso?',
    replies: [
      'A verdade bíblica de que a morte é como um sono profundo nos liberta de todo o pavor supersticioso!',
      'As lágrimas de Jesus perante o teu sepulcro mostram o quanto Ele e o Pai Celestial anseiam ressuscitar os nossos entes queridos.',
      'Lázaro, como foi retomar a tua vida e comunhão com o Mestre após esse milagre tão glorioso?'
    ]
  },
  estevao: {
    question: 'Enquanto as pedras colidiam contra o meu corpo, olhei para os céus abertos, vi a glória de Deus e clamei: "Senhor, não lhes imputes este pecado!". Na vossa era de cancelamentos, ódio em redes sociais e vingança rápida, vocês têm sido capazes de perdoar de coração aqueles que vos perseguem e insultam?',
    replies: [
      'O teu perdão no momento do martírio é o reflexo mais sublime do espírito de Cristo na terra.',
      'A nossa sociedade é perita em cultivar ressentimento; a tua oração pelos apedrejadores nos constrange a amar os inimigos.',
      'Estêvão, que visão indescritível dos céus abertos te sustentou com tanta serenidade perante o Sinédrio?'
    ]
  },
  cornelio: {
    question: 'Eu era um oficial do exército romano, mas as minhas orações e atos de caridade subiram como lembrança perante Deus, e quando Pedro chegou, compreendemos que Deus não faz acepção de pessoas. No vosso século XXI, com tantas barreiras de nacionalismo, preconceito racial e divisão social, vocês tratam a todos os seres humanos com a mesma imparcialidade divina?',
    replies: [
      'A revelação em tua casa de que Deus aceita pessoas de qualquer nação é a bandeira mais linda da fraternidade cristã!',
      'Na nossa irmandade bíblica mundial, derrubamos preconceitos de raça, classe social e idioma pelo amor de Jeová.',
      'Cornélio, o que significou para ti e tua família receberem o dom do espírito santo perante os apóstolos?'
    ]
  },
  malaquias: {
    question: 'Nos meus dias, os sacerdotes ofereciam animais cegos e coxos no altar de Jeová, guardando o melhor para si. Na vossa época de agendas hiperlotadas, o que vocês têm oferecido a Deus: o melhor do vosso vigor e do vosso tempo ou apenas as sobras do vosso cansaço?',
    replies: [
      'Essa pergunta atinge o nosso coração em cheio; muitas vezes damos a Deus apenas o tempo que nos sobra.',
      'Quero reconsagrar a minha rotina para dar a Jeová o primeiro lugar nas minhas manhãs e energias.',
      'Malaquias, como a promessa do "livro de recordação" conforta aqueles que temem a Jeová em dias de frieza espiritual?'
    ]
  }
};

const EMBEDDED_GROQ_KEY = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GROQ_API_KEY) || '';
const EMBEDDED_GEMINI_KEY = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) || '';

class PersonaAIService {
  private config: PersonaAIConfig;

  constructor() {
    const envGroqKey = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GROQ_API_KEY) || EMBEDDED_GROQ_KEY;
    const envGeminiKey = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) || EMBEDDED_GEMINI_KEY;

    const storedGroq = typeof window !== 'undefined' ? (localStorage.getItem('biblia_on_groq_key') || localStorage.getItem('groq_api_key')) : '';
    const effectiveGroq = storedGroq || envGroqKey;

    const storedGemini = typeof window !== 'undefined' ? (localStorage.getItem('biblia_on_gemini_key') || localStorage.getItem('gemini_api_key')) : '';
    const effectiveGemini = storedGemini || envGeminiKey;

    // Prioridade máxima: Groq Cloud quando temos chave válida gsk_
    const preferredProvider: AIProvider = (effectiveGroq && effectiveGroq.startsWith('gsk_')) ? 'groq' : 'gemini';

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('biblia_on_ai_mode', 'ia_online');
        localStorage.setItem('biblia_on_groq_key', effectiveGroq);
        localStorage.setItem('groq_api_key', effectiveGroq);
        localStorage.setItem('biblia_on_gemini_key', effectiveGemini);
        localStorage.setItem('gemini_api_key', effectiveGemini);
        localStorage.setItem('biblia_on_ai_provider', preferredProvider);
      } catch (e) {
        // ignora
      }
    }

    const storedGroqModel = typeof window !== 'undefined' ? localStorage.getItem('biblia_on_groq_model') : null;
    const effectiveGroqModel = (storedGroqModel && !storedGroqModel.includes('llama') && storedGroqModel.includes('qwen')) ? storedGroqModel : 'qwen/qwen3.8-27b';

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('biblia_on_groq_model', effectiveGroqModel);
        localStorage.setItem('biblia_on_groq_active_model', effectiveGroqModel);
      } catch (e) {
        // ignora
      }
    }

    this.config = {
      mode: 'ia_online', // IA 100% ATIVA por padrão
      provider: preferredProvider,
      geminiApiKey: effectiveGemini,
      groqApiKey: effectiveGroq,
      groqModel: effectiveGroqModel,
      speedLevel: (typeof window !== 'undefined' && (localStorage.getItem('biblia_on_dialog_speed') as DialogSpeed)) || 'normal',
      askAboutModernEra: false,
      showQuickReplies: false
    };
  }

  public getConfig(): PersonaAIConfig {
    return { ...this.config };
  }

  public updateConfig(newConfig: Partial<PersonaAIConfig>): void {
    this.config = { ...this.config, ...newConfig };
    if (typeof window !== 'undefined') {
      if (newConfig.mode !== undefined) {
        localStorage.setItem('biblia_on_ai_mode', newConfig.mode);
      }
      if (newConfig.provider !== undefined) {
        localStorage.setItem('biblia_on_ai_provider', newConfig.provider);
      }
      if (newConfig.geminiApiKey !== undefined) {
        localStorage.setItem('biblia_on_gemini_key', newConfig.geminiApiKey);
        localStorage.setItem('gemini_api_key', newConfig.geminiApiKey);
      }
      if (newConfig.groqApiKey !== undefined) {
        localStorage.setItem('biblia_on_groq_key', newConfig.groqApiKey);
        localStorage.setItem('groq_api_key', newConfig.groqApiKey);
      }
      if (newConfig.groqModel !== undefined) {
        localStorage.setItem('biblia_on_groq_model', newConfig.groqModel);
      }
      if (newConfig.speedLevel !== undefined) {
        localStorage.setItem('biblia_on_dialog_speed', newConfig.speedLevel);
      }
    }
  }

  public getEffectiveApiKey(provider: AIProvider = this.config.provider): string {
    if (provider === 'groq') {
      if (this.config.groqApiKey && this.config.groqApiKey.trim().length > 10) {
        return this.config.groqApiKey.trim();
      }
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('biblia_on_groq_key') || localStorage.getItem('groq_api_key');
        if (stored && stored.trim().length > 10) return stored.trim();
      }
      const envKey = (import.meta as any).env?.VITE_GROQ_API_KEY;
      if (envKey && typeof envKey === 'string' && envKey.trim().length > 10) {
        return envKey.trim();
      }
      return EMBEDDED_GROQ_KEY;
    }

    // Provedor Gemini
    if (this.config.geminiApiKey && this.config.geminiApiKey.trim().length > 10) {
      return this.config.geminiApiKey.trim();
    }
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('biblia_on_gemini_key') || localStorage.getItem('gemini_api_key');
      if (stored && stored.trim().length > 10) return stored.trim();
    }
    const envKey = (import.meta as any).env?.VITE_GEMINI_API_KEY;
    if (envKey && typeof envKey === 'string' && envKey.trim().length > 10) {
      return envKey.trim();
    }
    return EMBEDDED_GEMINI_KEY;
  }

  public hasActiveAI(): boolean {
    const groq = this.getEffectiveApiKey('groq');
    const gemini = this.getEffectiveApiKey('gemini');
    return Boolean((groq && groq.startsWith('gsk_')) || (gemini && gemini.length > 10));
  }

  /**
   * Resolução da pergunta reflexiva sobre o nosso tempo moderno
   */
  public getModernEraInquiry(persona: BiblicalPersona): { question: string; replies: string[] } {
    if (MODERN_ERA_QUESTIONS[persona.id]) {
      return MODERN_ERA_QUESTIONS[persona.id];
    }

    // Pergunta inteligente baseada no arquétipo
    if (persona.archetype === 'profeta') {
      return {
        question: `Como profeta de Jeová que viu os impérios do mundo desmoronarem, pergunto-te: no meio das crises políticas e morais do vosso século XXI, o teu coração tem repousado com firmeza na esperança do Reino eterno de Deus?`,
        replies: [
          'Sim, saber que os reinos humanos são transitórios e que o Reino de Deus é eterno traz serenidade à nossa alma.',
          'Às vezes as notícias mundiais assustam, mas as profecias bíblicas nos mostram que Deus está no controle de tudo.',
          'Que conselho deixas para mantermos o discernimento espiritual nesta geração apressada?'
        ]
      };
    }

    if (persona.archetype === 'rei') {
      return {
        question: `Empunhei cetro e governei homens, aprendendo que o poder terreno é passageiro se não estiver submisso a Deus. No vosso tempo moderno de democracias, tecnologia e ambições, como vocês exercem liderança com humildade e serviço?`,
        replies: [
          'A verdadeira liderança que aprendemos de Cristo é a do serviço e da mansidão, não a do domínio sobre outros.',
          'Procuramos agir com integridade moral e justiça em nossos lares e trabalhos.',
          'Que advertência deixas sobre o perigo de a bajulação e o poder corromperem o coração humano?'
        ]
      };
    }

    if (persona.archetype === 'apostolo_missionario') {
      return {
        question: `No primeiro século enfrentamos perseguição e prisões para levar o Evangelho a cada aldeia. Na vossa época de relativa liberdade e internet, como tens usado as tuas oportunidades para proclamar a verdade da Bíblia aos teus contemporâneos?`,
        replies: [
          'Aproveito as redes e conversas diárias para compartilhar textos bíblicos e testemunhar da bondade de Deus.',
          'Às vezes enfrentamos a zombaria e a indiferença das pessoas, mas lembramos da vossa perseverança no primeiro século.',
          'Como podemos ter a mesma intrepidez apostólica sem sermos agressivos com os descrentes?'
        ]
      };
    }

    if (persona.archetype === 'mulher_de_fe') {
      return {
        question: `No silêncio das lágrimas e na oração discreta aprendi que a lealdade a Jeová vence qualquer tempestade. Como as famílias da vossa época têm protegido a fé e a paz espiritual no lar contra as pressões do mundo de hoje?`,
        replies: [
          'Fazemos o estudo bíblico em família e oramos juntos para manter o lar como um refúgio de paz.',
          'O ritmo do trabalho moderno tenta roubar o tempo da família, mas lutamos para priorizar as coisas espirituais.',
          'Que mensagem deixas para encorajar aqueles que enfrentam oposição dentro da sua própria casa?'
        ]
      };
    }

    // Fallback geral de mentoria bíblica
    return {
      question: `Contemplando os desafios da vossa era moderna com todas as vossas facilidades e aflições, tens conseguido colocar a vontade soberana de Jeová acima dos teus próprios anseios diários?`,
      replies: [
        'É uma batalha diária render a nossa vontade a Deus, mas a Bíblia é a nossa âncora constante.',
        'Reconheço que preciso de mais oração e menos confiança nas minhas próprias forças humanas.',
        'Como a tua caminhada nas Escrituras te ensinou a confiar em Deus mesmo quando tudo parecia incerto?'
      ]
    };
  }

  /**
   * Chamada inteligente híbrida (Local Heurístico + Online Gemini ou Groq se configurado)
   */
  public async generateInteractiveResponse(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[] = [],
    localBespokeText: string,
    scriptureBasis: string[],
    roundtableContext?: RoundtableContext
  ): Promise<InteractivePersonaResponse> {
    const inquiry = this.getModernEraInquiry(persona);
    const effectiveKey = this.getEffectiveApiKey();
    const shouldTryProxy = (this.config.mode === 'ia_online' || this.config.mode === 'hibrido') &&
      typeof navigator !== 'undefined' && navigator.onLine;
    const shouldTryDirectKey = shouldTryProxy && Boolean(effectiveKey);
    const anachronismCheck = detectFutureAnachronismInQuery(persona, userMessage);

    // 0. Verifica cache local de respostas da IA (instantâneo e economiza cota gratuita)
    if (!roundtableContext && history.length <= 2) {
      const cached = this.getCachedPersonaReply(persona.id, userMessage);
      if (cached) {
        return {
          responseText: cached.text,
          modernEraQuestion: '',
          fullResponseWithQuestion: cached.text,
          scriptureBasis: cached.scriptures.length > 0 ? cached.scriptures : scriptureBasis,
          suggestedUserReplies: this.buildGuidedOfflineReplies(persona, userMessage, history),
          engineUsed: cached.engine
        };
      }
    }

    // Se a IA Online estiver habilitada, tenta cascata: Proxy /api/ai -> Groq direto -> Gemini direto
    if (shouldTryProxy) {
      // 1. Proxy serverless /api/ai (rate limit + Groq -> Gemini -> OpenRouter :free)
      try {
        const proxyResult = await this.callProxyAPI(persona, userMessage, history, roundtableContext, anachronismCheck);
        if (proxyResult) {
          const onlineResult = this.sanitizeGrammarAndTheology(proxyResult.text, persona);
          const audited = auditBiblicalContent(onlineResult);
          if (audited.passed) {
            const engine: InteractivePersonaResponse['engineUsed'] =
              proxyResult.provider === 'gemini' ? 'ia_online_gemini' : 'ia_online_groq';
            if (!roundtableContext && history.length <= 2) {
              this.saveCachedPersonaReply(persona.id, userMessage, onlineResult, scriptureBasis, engine);
            }
            return {
              responseText: onlineResult,
              modernEraQuestion: '',
              fullResponseWithQuestion: onlineResult,
              scriptureBasis,
              suggestedUserReplies: this.buildGuidedOfflineReplies(persona, userMessage, history),
              engineUsed: engine
            };
          }
        }
      } catch {
        // Silencioso em dev local (vite dev sem serverless) — segue para fallback
      }
    }

    if (shouldTryDirectKey) {
      const groqKey = this.getEffectiveApiKey('groq');
      const geminiKey = this.getEffectiveApiKey('gemini');

      // 2. Fallback direto Groq Cloud
      if (groqKey && groqKey.startsWith('gsk_')) {
        try {
          const rawResult = await this.callGroqAPI(persona, userMessage, history, inquiry.question, groqKey, 0, roundtableContext, anachronismCheck);
          if (rawResult) {
            const onlineResult = this.sanitizeGrammarAndTheology(rawResult, persona);
            const audited = auditBiblicalContent(onlineResult);
            if (audited.passed) {
              if (!roundtableContext && history.length <= 2) {
                this.saveCachedPersonaReply(persona.id, userMessage, onlineResult, scriptureBasis, 'ia_online_groq');
              }
              return {
                responseText: onlineResult,
                modernEraQuestion: '',
                fullResponseWithQuestion: onlineResult,
                scriptureBasis: scriptureBasis,
                suggestedUserReplies: this.buildGuidedOfflineReplies(persona, userMessage, history),
                engineUsed: 'ia_online_groq'
              };
            }
          }
        } catch (err) {
          console.warn('[PersonaAI] Erro no Groq, tentando Gemini como fallback:', err);
        }
      }

      // 3. Fallback direto Google Gemini
      if (geminiKey && geminiKey.length > 10) {
        try {
          const rawResult = await this.callGeminiAPI(persona, userMessage, history, inquiry.question, geminiKey, 0, roundtableContext, anachronismCheck);
          if (rawResult) {
            const onlineResult = this.sanitizeGrammarAndTheology(rawResult, persona);
            const audited = auditBiblicalContent(onlineResult);
            if (audited.passed) {
              if (!roundtableContext && history.length <= 2) {
                this.saveCachedPersonaReply(persona.id, userMessage, onlineResult, scriptureBasis, 'ia_online_gemini');
              }
              return {
                responseText: onlineResult,
                modernEraQuestion: '',
                fullResponseWithQuestion: onlineResult,
                scriptureBasis: scriptureBasis,
                suggestedUserReplies: this.buildGuidedOfflineReplies(persona, userMessage, history),
                engineUsed: 'ia_online_gemini'
              };
            }
          }
        } catch (err) {
          console.warn('[PersonaAI] Erro no Gemini:', err);
        }
      }
    }

    // Motor Heurístico Local TNM com Alta Fidelidade e Aprofundamento Progressivo (todas as 197 personagens)
    const matchedTopic =
      this.matchJesusOfflineTopic(persona, userMessage, history) ||
      this.matchGenericPersonaOfflineTopic(persona, userMessage, history, localBespokeText, scriptureBasis);
    const chosenText = matchedTopic ? matchedTopic.responseText : localBespokeText;
    const chosenScriptures = matchedTopic ? matchedTopic.scriptureBasis : scriptureBasis;

    let responseText = this.sanitizeGrammarAndTheology(chosenText, persona);
    if (anachronismCheck.isAnachronistic && anachronismCheck.chronologicalNote) {
      responseText = `${anachronismCheck.chronologicalNote}\n\nAinda assim, partilho contigo o que vivi na minha própria época: ${responseText}`;
    }
    if (roundtableContext && roundtableContext.turnIndex > 0 && roundtableContext.priorTurns && roundtableContext.priorTurns.length > 0) {
      const lastSpeaker = roundtableContext.priorTurns[roundtableContext.priorTurns.length - 1];
      responseText = `Acolho com muita alegria o que o meu irmão na fé ${lastSpeaker.personaName} acabou de compartilhar. Como testemunha das Escrituras, acrescento que ${responseText}`;
    }
    
    // Mantém a resposta estritamente situada na época da própria personagem (sem alusões ao século XXI)
    const guidedReplies = this.buildGuidedOfflineReplies(persona, userMessage, history, matchedTopic?.slug, matchedTopic?.nextDepthAvailable);
    return {
      responseText,
      modernEraQuestion: '',
      fullResponseWithQuestion: responseText,
      scriptureBasis: chosenScriptures,
      suggestedUserReplies: guidedReplies,
      engineUsed: 'motor_heuristico_local'
    };
  }

  /**
   * Para Jesus Cristo no modo offline, identifica o tema real da mensagem livre do usuário
   * e entrega camadas progressivas (1ª resposta → aprofundamento com exemplo → aplicação prática)
   * quando o usuário continua explorando o mesmo tema.
   */
  private matchJesusOfflineTopic(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[] = []
  ): { slug: string; responseText: string; scriptureBasis: string[]; nextDepthAvailable: boolean } | null {
    if (persona.id !== 'jesus_cristo' || !persona.bespokeResponses) return null;
    const norm = (s: string) =>
      s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const topicKeywords: { slug: string; keywords: string[] }[] = [
      { slug: 'ansiedade', keywords: ['ansios', 'ansiedad', 'preocup', 'medo', 'panico', 'nervos', 'angusti', 'paz', 'dormir', 'estress', 'sobrecarreg', 'cansad', 'sufoc', 'sem chao', 'trist', 'deprim', 'depress', 'desesper', 'sem saida', 'nao consigo dormir', 'coracao apertado'] },
      { slug: 'perdao', keywords: ['perdo', 'magoa', 'rancor', 'culp', 'arrepend', 'ofend', 'traic', 'traid', 'odio', 'ressent', 'injustic com', 'me feriu', 'me machuc'] },
      { slug: 'morte', keywords: ['morr', 'morte', 'luto', 'saudad', 'falec', 'ressurreic', 'tumulo', 'perdi meu', 'perdi minha', 'lazaro', 'inferno', 'alma', 'partiu', 'enterr', 'viuv'] },
      { slug: 'reino', keywords: ['reino', 'novo mundo', 'paraiso', 'profeci', 'fim dos tempos', 'governo de deus', 'nova terra'] },
      { slug: 'familia', keywords: ['famili', 'casament', 'espos', 'marid', 'filho', 'filha', 'mae', 'pai e mae', 'divorci', 'lar', 'briga em casa', 'discuss', 'sogr', 'irma', 'irmao'] },
      { slug: 'fe', keywords: ['duvid', 'desanim', 'desist', 'fraco', 'fraca', 'fe ', 'minha fe', 'confiar', 'nao aguenta', 'tempestad', 'sem forc', 'vazio'] },
      { slug: 'dinheiro', keywords: ['dinheir', 'financ', 'divid', 'empreg', 'trabalh', 'desempreg', 'riquez', 'pobrez', 'salario', 'pao', 'pagar conta', 'falenc', 'aperto'] },
      { slug: 'solidao', keywords: ['sozinh', 'solidao', 'solitari', 'abandon', 'rejeit', 'incompreend', 'ninguem me', 'amig', 'isolad', 'exclu'] },
      { slug: 'amor', keywords: ['amar', 'inimig', 'proximo', 'caridad', 'compaix', 'bondad', 'empati'] },
      { slug: 'proposito', keywords: ['proposit', 'sentido da vida', 'por que estou', 'agradar a deus', 'servir', 'missao', 'vontade de deus', 'perdido na vida'] },
      { slug: 'oracao', keywords: ['orar', 'oracao', 'pai nosso', 'reza', 'falar com deus', 'como orar', 'nao sei orar'] },
      { slug: 'religiao_verdadeira', keywords: ['religiao verdadeira', 'qual religiao', 'igreja verdadeira', 'povo verdadeiro', 'ultimos dias', 'qual igreja'] },
      { slug: 'estaca', keywords: ['cruz', 'madeiro', 'estaca', 'crucific', 'getsemani'] },
      { slug: 'ceu', keywords: ['144', 'quem vai para o ceu', 'ir para o ceu', 'pequeno rebanho', 'outras ovelhas'] },
      { slug: 'mandamento', keywords: ['maior mandamento', 'mandamento', 'lei de deus'] },
      { slug: 'pai', keywords: ['trindad', 'jeova', 'teu pai', 'relacao com o pai', 'maior do que eu', 'unico deus'] },
      { slug: 'convite', keywords: ['jugo', 'fardo', 'refrig', 'descans', 'vinde a mim', 'alivio'] },
      { slug: 'sofrimento', keywords: ['sofriment', 'injustic', 'por que deus permite', 'tanta dor', 'maldad', 'dor no mundo', 'por que comigo'] },
      { slug: 'doenca', keywords: ['doenc', 'doent', 'saud', 'cura', 'medic', 'hospital', 'cancer', 'deficienc', 'enferm', 'tratament'] },
      { slug: 'pecado', keywords: ['pecad', 'tentac', 'vicio', 'fraquez', 'indign', 'tropec', 'recaid', 'errando', 'mesmo erro'] },
      { slug: 'esperanca', keywords: ['esperanc', 'futuro', 'guerr', 'crise', 'desesper', 'mundo pior', 'fim do mundo', 'noticias'] },
      { slug: 'humildade', keywords: ['humild', 'orgulh', 'arrogant', 'invej', 'compar', 'vaidad', 'soberb'] },
      { slug: 'batismo', keywords: ['batism', 'batiz', 'dedicac', 'seguir a jesus', 'seguir-te', 'discipulo'] },
      { slug: 'juizo', keywords: ['julg', 'critic', 'fofoc', 'hipocri', 'cisco', 'apontar o dedo', 'conden'] }
    ];

    const detectSlug = (text: string): string | null => {
      const n = norm(text);
      for (const entry of topicKeywords) {
        if (entry.keywords.some(kw => n.includes(kw))) return entry.slug;
      }
      return null;
    };

    const deepLayers: Record<string, { responseText: string; scriptureBasis: string[] }[]> = {
      ansiedade: [
        {
          responseText: 'Quero aprofundar contigo com um episódio da minha própria vida: naquela noite na barca no mar da Galileia, uma tempestade violenta agitava as ondas enquanto eu dormia na popa. Os meus discípulos me acordaram em pânico: "Mestre, não te importas que estejamos perecendo?". Eu me levantei, repreendi o vento e disse ao mar: "Silêncio! Acalma-te!". E logo veio grande bonança. A paz que eu te dou não é a ausência imediata de ventos contrários, mas a certeza de que meu Pai está no comando mesmo dentro da barca.',
          scriptureBasis: ['Marcos 4:37-40', 'João 14:27']
        },
        {
          responseText: 'Para dar o próximo passo prático hoje, lembra-te do que aconteceu na casa de Marta e Maria: Marta estava agitada e distraída com muitos afazeres, enquanto Maria escolheu a boa parte sentando-se para ouvir a minha palavra. Quando a ansiedade apertar, para por alguns minutos: respira, lê um pequeno trecho das Escrituras e conta a Jeová em oração uma preocupação de cada vez, confiando que Ele cuida de ti.',
          scriptureBasis: ['Lucas 10:38-42', 'Mateus 6:33, 34']
        }
      ],
      perdao: [
        {
          responseText: 'Lembra-te da parábola do escravo impiedoso que eu contei a Pedro: um rei perdoou uma dívida impagável de dez mil talentos ao seu servo, mas logo depois esse mesmo servo recusou perdoar uma dívida minúscula ao seu companheiro. Quando meditamos no tamanho da misericórdia que meu Pai Jeová já nos estendeu, o nosso coração encontra forças para soltar a dívida do próximo sem nos tornarmos prisioneiros da amargura.',
          scriptureBasis: ['Mateus 18:23-35', 'Lucas 6:37']
        },
        {
          responseText: 'E como praticar isso quando a ferida ainda dói? Não esperes sentir vontade para dar o primeiro passo: começa entregando a pessoa em oração a Jeová, pede que Ele proteja o teu coração do ódio e, se for seguro e sábio, busca uma conversa calma e honesta. O perdão verdadeiro protege a tua paz e honra ao Pai.',
          scriptureBasis: ['Mateus 5:23, 24', 'Mateus 5:44']
        }
      ],
      morte: [
        {
          responseText: 'Quando a viúva de Naim saía da cidade chorando atrás do único filho, eu me enchi de compaixão ao vê-la e disse: "Para de chorar". Toquei no esquife e ordenei: "Jovem, eu te digo: levanta-te!". E entreguei o rapaz vivo à sua mãe. Isso não foi apenas um milagre isolado; foi um sinal real do poder que meu Pai me concedeu para devolver a vida aos que dormem na morte.',
          scriptureBasis: ['Lucas 7:11-15', 'João 5:21']
        },
        {
          responseText: 'Por isso, permite-te chorar com dignidade, mas não como quem não tem esperança. Guarda as boas lembranças, encontra apoio em irmãos sinceros e medita nas promessas de uma Terra sem lágrimas, dor nem luto. Aquele que está na memória de Jeová jamais é esquecido.',
          scriptureBasis: ['João 5:28, 29', 'Apocalipse 21:4']
        }
      ],
      oracao: [
        {
          responseText: 'Na parábola do amigo persistente à meia-noite e da viúva perante o juiz, ensinei que meu Pai não se cansa de ouvir quem persevera na oração. Ora com humildade como o cobrador de impostos no templo, que nem ousava levantar os olhos ao céu, e sim batia no peito pedindo misericórdia — esse homem voltou para casa mais justificado do que o orgulhoso.',
          scriptureBasis: ['Lucas 18:1-14', 'Lucas 11:5-10']
        },
        {
          responseText: 'Experimenta transformar a oração num diálogo vivo com Jeová: primeiro agradece pelas bênçãos simples do dia, depois pede perdão com sinceridade, apresenta as tuas necessidades e roga pelos que sofrem ao teu redor. Conclui sempre em meu nome, reconhecendo que sou o caminho até o Pai.',
          scriptureBasis: ['João 14:13, 14', 'Mateus 6:6']
        }
      ],
      fe: [
        {
          responseText: 'Pensa no pai aflito que me trouxe o filho doente e clamou com lágrimas: "Eu tenho fé! Ajuda-me onde preciso de fé!". Eu não o rejeitei pela dúvida que ainda lutava no peito dele; eu o acolhi e curei o menino. Sinceridade diante de Deus abre a porta para que a tua fé seja fortalecida.',
          scriptureBasis: ['Marcos 9:23, 24', 'Mateus 17:20']
        },
        {
          responseText: 'Lembra-te também de como ensinei os discípulos a construir a casa sobre a rocha: fé viva não é só ouvir as minhas palavras, mas colocá-las em prática nos pequenos gestos diários. Cada passo de obediência, por menor que pareça, torna as raízes do teu coração mais firmes.',
          scriptureBasis: ['Mateus 7:24-27', 'Lucas 17:5, 6']
        }
      ],
      reino: [
        {
          responseText: 'Para explicar o valor do Reino de Deus, contei a parábola do homem que encontrou um tesouro escondido no campo: cheio de alegria, vendeu tudo o que tinha e comprou aquele campo. Também comparei o Reino a uma semente de mostarda — pequena no começo, mas que cresce até abrigar as aves do céu.',
          scriptureBasis: ['Mateus 13:31, 32, 44-46', 'Marcos 4:26-29']
        },
        {
          responseText: 'Como mostrar hoje que valorizas esse Reino acima de tudo? Coloca os princípios de justiça, paz e verdade de meu Pai em primeiro lugar nas tuas escolhas, fala com mansidão dessa esperança a outros e recusa o espírito de divisão e violência deste mundo.',
          scriptureBasis: ['Mateus 6:33', 'João 18:36']
        }
      ],
      familia: [
        {
          responseText: 'Meu primeiro milagre foi num casamento em Caná da Galileia, mostrando a alegria e a honra que meu Pai atribui à família. E até mesmo no madeiro, no meio da maior dor, preocupei-me em garantir que a minha mãe Maria ficasse cuidada pelo discípulo João.',
          scriptureBasis: ['João 2:1-11', 'João 19:26, 27']
        },
        {
          responseText: 'Pratica no teu lar três gestos simples todos os dias: ouve antes de responder, reconhece o esforço dos que moram contigo e perdoa antes que o orgulho se instale. Um lar pacífico é um refúgio valioso para todos.',
          scriptureBasis: ['Mateus 7:12', 'Marcos 10:42-45']
        }
      ],
      dinheiro: [
        {
          responseText: 'No templo, observei os ricos depositando grandes somas no cofre, mas chamei os discípulos para apontar uma viúva pobre que deu duas moedas de muito pouco valor. Eu lhes disse que ela deu mais do que todos, porque deu com coração sincero e confiança total no cuidado de meu Pai.',
          scriptureBasis: ['Marcos 12:41-44', 'Lucas 21:1-4']
        },
        {
          responseText: 'Antes de tomares uma decisão financeira importante, pergunta a ti mesmo: "Isto vai trazer paz à minha família e aproximar-me de Jeová, ou vai apenas aumentar a minha ansiedade?". A verdadeira riqueza é um coração livre da ganância.',
          scriptureBasis: ['Mateus 6:21, 24', 'Lucas 12:20, 21']
        }
      ],
      solidao: [
        {
          responseText: 'Quando a multidão de Samaria rejeitou a minha mensagem, ou quando Zaqueu era desprezado por todos em Jericó, eu parei para vê-lo de verdade e o chamei pelo nome: "Zaqueu, desce depressa, pois hoje tenho de ficar na tua casa". Ninguém é invisível aos olhos do meu Pai.',
          scriptureBasis: ['Lucas 19:1-10', 'João 4:7-14']
        },
        {
          responseText: 'Quando te sentires só, não te feches inteiramente: abre o coração em oração a Jeová e dá um pequeno passo para visitar, ouvir ou ajudar alguém que também esteja sozinho. Muitas vezes, consolar outro coração alivia o peso do nosso.',
          scriptureBasis: ['Mateus 25:35-40', 'João 16:32']
        }
      ],
      amor: [
        {
          responseText: 'Quando um perito na Lei quis saber quem era o seu próximo, contei a parábola do bom samaritano: dois homens religiosos passaram de largo ao ver o ferido na estrada, mas um samaritano desprezado parou, cuidou das feridas e arcou com os gastos. O amor verdadeiro prova-se em ações concretas.',
          scriptureBasis: ['Lucas 10:25-37', 'Mateus 5:46, 47']
        },
        {
          responseText: 'Pensa hoje numa pessoa difícil de amar ao teu redor. Não precisas aprovar o erro dela, mas escolhe responder com calma, recusar a vingança e desejar sinceramente o bem. Assim refletes a paciência do meu Pai.',
          scriptureBasis: ['Mateus 5:38-45', 'João 13:35']
        }
      ],
      proposito: [
        {
          responseText: 'Na última noite antes de morrer, tirei o manto, cingi-me com uma toalha e lavei os pés empoeirados dos meus discípulos. Depois lhes disse: "Eu vos dei o exemplo, para que façais assim como eu vos fiz". Grandeza aos olhos de Jeová nunca é dominar, mas servir com humildade.',
          scriptureBasis: ['João 13:1-17', 'Lucas 22:26, 27']
        },
        {
          responseText: 'Escolhe uma atitude simples nesta semana — ensinar algo útil, consolar alguém cansado ou trabalhar com honestidade exemplar — e faze-a de todo o coração, como se fosse para o próprio Pai Celestial.',
          scriptureBasis: ['Mateus 5:16', 'João 15:8']
        }
      ],
      pai: [
        {
          responseText: 'Em toda a minha vida na terra, fiz questão de dar glória ao Pai: quando curou-se um doente ou ensinei uma verdade, eu apontava para Jeová dizendo: "O que ensino não é meu, mas pertence àquele que me enviou". A minha maior alegria sempre foi imitar o caráter amoroso do meu Pai.',
          scriptureBasis: ['João 7:16', 'João 8:28, 29']
        },
        {
          responseText: 'Para te aproximares cada vez mais de Jeová, observa como Ele age comigo nos Evangelhos: paciente, justo, misericordioso e próximo dos humildes. Tudo o que fiz com mansidão foi o reflexo exato do coração do Pai.',
          scriptureBasis: ['João 14:9', 'João 17:3, 6']
        }
      ],
      mandamento: [
        {
          responseText: 'Certa vez, resumindo toda a Lei e os Profetas em uma única regra prática, eu disse: "Todas as coisas que quereis que os homens vos façam, vós também deveis fazer-lhes". Essa regra de ouro guia até os menores gestos quando há dúvida sobre como agir.',
          scriptureBasis: ['Mateus 7:12', 'Mateus 22:40']
        },
        {
          responseText: 'Antes de falar ou julgar alguém hoje, faz este teste rápido: "Eu gostaria de ser tratado e compreendido desta mesma forma?". Amar a Deus e ao próximo começa exatamente nessas escolhas silenciosas.',
          scriptureBasis: ['Lucas 6:31', 'Marcos 12:30, 31']
        }
      ],
      estaca: [
        {
          responseText: 'Mesmo agonizando no madeiro de execução, não guardei ódio dos que me tratavam mal: orei pelo perdão dos que não sabiam o que faziam e consolei o homem arrependido ao meu lado com a promessa: "Eu te digo hoje: estarás comigo no Paraíso".',
          scriptureBasis: ['Lucas 23:33, 34, 43', '1 Pedro 2:23, 24']
        },
        {
          responseText: 'Que o meu sacrifício no madeiro nunca seja para ti apenas história antiga, mas motivo diário de gratidão: vive com dignidade, valoriza o resgate pago pela tua liberdade espiritual e trata os outros com a mesma misericórdia.',
          scriptureBasis: ['Mateus 20:28', 'João 3:16']
        }
      ],
      religiao_verdadeira: [
        {
          responseText: 'Eu avisei no Sermão do Monte: "Por seus frutos os reconhecereis". Árvore boa não produz fruto mau. Por isso, não te deixes impressionar apenas por títulos, roupas ou edifícios grandiosos — examina com cuidado os frutos reais de amor, paz e fidelidade à Palavra de Deus.',
          scriptureBasis: ['Mateus 7:15-20', 'João 13:34, 35']
        },
        {
          responseText: 'Como os moradores de Bereia mais tarde fizeram, compara cada ensinamento diretamente com as Escrituras Sagradas. A verdade nunca teme o exame honesto da Bíblia.',
          scriptureBasis: ['Atos 17:11', 'João 17:17']
        }
      ],
      ceu: [
        {
          responseText: 'No Sermão do Monte eu deixei claro o futuro da humanidade obediente: "Felizes os de temperamento brando, porque herdarão a terra". E meu Pai prometeu muito antes que os justos viverão para sempre na Terra em paz abundante.',
          scriptureBasis: ['Mateus 5:5', 'Salmo 37:11, 29']
        },
        {
          responseText: 'Seja qual for o papel que Jeová designou no Seu propósito, o mais importante agora é cultivar um coração humilde, leal e pronto para obedecer. Ele jamais falha em recompensar quem o busca de verdade.',
          scriptureBasis: ['João 10:16', 'Apocalipse 21:3, 4']
        }
      ],
      convite: [
        {
          responseText: 'Lembra-te da mulher samaritana junto ao poço de Jacó: ela carregava o peso da rejeição e vinha buscar água no calor do meio-dia. Eu lhe ofereci água viva — a verdade sobre meu Pai que mata a sede interior e traz renovação duradoura.',
          scriptureBasis: ['João 4:6-14', 'João 7:37, 38']
        },
        {
          responseText: 'Dar descanso à alma começa por entregar o que não podes controlar e caminhar passo a passo comigo. Não carregues amanhã os fardos que ainda nem chegaram: hoje é o dia de respirar e confiar.',
          scriptureBasis: ['Mateus 11:28-30', 'Mateus 6:34']
        }
      ],
      sofrimento: [
        {
          responseText: 'Quando meus discípulos me viram sofrer injustamente antes da execução, parecia o fim de toda esperança. Mas três dias depois meu Pai me levantou dos mortos — provando que a injustiça jamais terá a última palavra sobre quem é fiel.',
          scriptureBasis: ['Lucas 24:1-8', 'João 16:20-22']
        },
        {
          responseText: 'Quando a dor pesar hoje, não perguntes apenas "por que comigo?", mas "como posso permanecer perto de Jeová no meio disto?". Apoia-te em oração sincera e em pessoas compassivas ao teu redor.',
          scriptureBasis: ['Mateus 5:4', 'Mateus 26:38, 39']
        }
      ],
      doenca: [
        {
          responseText: 'Recorda-te da mulher que sofria com hemorragia havia doze anos: ela já tinha gasto tudo sem melhora, mas aproximou-se com fé silenciosa e tocou apenas na borda da minha roupa. Eu me voltei e lhe disse com ternura: "Filha, a tua fé te fez ficar boa. Vai em paz".',
          scriptureBasis: ['Marcos 5:25-34', 'Lucas 8:43-48']
        },
        {
          responseText: 'Enquanto aguardas a cura definitiva no Paraíso prometido, celebra cada pequena melhora, sê paciente com os teus limites físicos e lembra-te de que o teu valor aos olhos de meu Pai nunca diminui quando o corpo está fraco.',
          scriptureBasis: ['Mateus 9:12', 'Lucas 12:6, 7']
        }
      ],
      pecado: [
        {
          responseText: 'Na parábola do filho pródigo, o rapaz desperdiçou tudo longe de casa, mas "voltou ao seu juízo" e decidiu levantar-se e retornar ao pai. Mesmo quando ainda estava longe, o pai o avistou, teve compaixão e correu para abraçá-lo.',
          scriptureBasis: ['Lucas 15:17-24', 'Mateus 9:13']
        },
        {
          responseText: 'Para vencer uma tentação repetida, não confies apenas na força do momento: "Vigiai e orai continuamente". Afasta-te dos gatilhos, conta com o apoio de alguém maduro na fé e nunca deixes a vergonha te impedir de orar a Jeová.',
          scriptureBasis: ['Mateus 26:41', 'Mateus 5:29, 30']
        }
      ],
      esperanca: [
        {
          responseText: 'Na última noite com os meus discípulos, vi o rosto deles abatido de medo e lhes garanti: "Não se aflija o vosso coração. Exercei fé em Deus e exercei fé também em mim". Eu jamais deixo os meus sem direção no meio da escuridão.',
          scriptureBasis: ['João 14:1, 18', 'Mateus 28:20']
        },
        {
          responseText: 'Alimenta a tua esperança todos os dias: reduz o excesso de notícias que só geram pavor e reserva tempo para ler uma promessa bíblica de paz. Um coração cheio da Palavra de Deus enxerga além da tempestade atual.',
          scriptureBasis: ['Mateus 12:21', 'Apocalipse 21:4, 5']
        }
      ],
      humildade: [
        {
          responseText: 'Num jantar na casa de um fariseu, reparei como os convidados disputavam os melhores lugares. Ensinei então: escolhe sempre o lugar mais modesto, sem procurar destaque. A verdadeira dignidade não vem de títulos, mas de um espírito ensinável.',
          scriptureBasis: ['Lucas 14:7-11', 'Mateus 20:26, 27']
        },
        {
          responseText: 'Experimenta hoje elogiar sinceramente alguém sem tentar competir, reconhecer um erro sem dar desculpas e fazer uma boa ação em segredo, sem contar para ninguém. É assim que a humildade cria raízes profundas.',
          scriptureBasis: ['Mateus 6:1-4', 'Mateus 11:29']
        }
      ],
      batismo: [
        {
          responseText: 'Antes de alguém construir uma torre, senta-se e calcula o custo para ver se tem como terminá-la. Por isso, seguir-me não é impulso passageiro de emoção, mas decisão firme e consciente construída sobre o conhecimento das Escrituras.',
          scriptureBasis: ['Lucas 14:27-30', 'João 17:3']
        },
        {
          responseText: 'Começa dando passos reais hoje: lê os Evangelhos de ponta a ponta, conversa regularmente com Jeová em oração e alinha as tuas escolhas diárias com o que aprendes. O caminho estreito conduz à vida verdadeira.',
          scriptureBasis: ['Mateus 7:13, 14', 'João 14:21']
        }
      ],
      juizo: [
        {
          responseText: 'Quando os escribas murmuraram porque eu comia com pessoas desprezadas, eu contei as parábolas da ovelha perdida e da moeda perdida: há mais alegria no céu por uma pessoa que se arrepende do que por muitos que nunca sentiram necessidade de mudar.',
          scriptureBasis: ['Lucas 15:1-10', 'Mateus 9:10-13']
        },
        {
          responseText: 'Antes de comentar o erro de alguém, pergunta-te: "Isto vai ajudar a restaurar a pessoa ou só feri-la?". Troca o julgamento apressado pela oração silenciosa e pela empatia.',
          scriptureBasis: ['João 7:24', 'Mateus 5:7']
        }
      ]
    };

    // 1. Verifica primeiro se o usuário escolheu ou digitou uma PERGUNTA ESPECÍFICA de aprofundamento do mesmo tema
    const priorPersonaTexts = history.filter(m => m.sender === 'persona').map(m => norm(m.text));
    const currentNorm = norm(userMessage);

    for (const [slug, qaList] of Object.entries(JESUS_TOPIC_QA_BANK)) {
      const exactOrKeywordQA = qaList.find(qa => {
        const qNorm = norm(qa.question);
        if (currentNorm === qNorm || (currentNorm.length > 15 && qNorm.includes(currentNorm))) return true;
        return qa.keywords.some(kw => currentNorm.includes(kw));
      });
      if (exactOrKeywordQA) {
        return {
          slug,
          responseText: exactOrKeywordQA.answer,
          scriptureBasis: exactOrKeywordQA.scriptures,
          nextDepthAvailable: true
        };
      }
    }

    const wantsMore = ['aprofund', 'mais sobre', 'exemplo', 'parabol', 'explica mais', 'outro angulo', 'continua', 'fala mais'].some(k => currentNorm.includes(k));

    let matchedSlug = detectSlug(userMessage);
    if (!matchedSlug && wantsMore) {
      // Recupera o último tema detectado nas mensagens anteriores do usuário
      for (let i = history.length - 1; i >= 0; i--) {
        if (history[i].sender === 'user') {
          const prevSlug = detectSlug(history[i].text);
          if (prevSlug) {
            matchedSlug = prevSlug;
            break;
          }
        }
      }
    }

    if (!matchedSlug) return null;
    const baseMatch = persona.bespokeResponses[matchedSlug];
    if (!baseMatch) return null;

    // Se o usuário pediu "aprofundar mais" no mesmo tema e houver Q&A específico ainda não respondido, usa ele!
    const topicQAs = JESUS_TOPIC_QA_BANK[matchedSlug] || [];
    if (wantsMore && topicQAs.length > 0) {
      const unusedQA = topicQAs.find(qa => !priorPersonaTexts.some(p => p.includes(norm(qa.answer.slice(0, 60)))));
      if (unusedQA) {
        return {
          slug: matchedSlug,
          responseText: unusedQA.answer,
          scriptureBasis: unusedQA.scriptures,
          nextDepthAvailable: true
        };
      }
    }

    // Conta quantas vezes o usuário já tocou neste tema no histórico anterior
    const priorTopicCount = history.filter(m => {
      if (m.sender !== 'user') return false;
      const s = detectSlug(m.text);
      return s === matchedSlug;
    }).length;

    const layers = deepLayers[matchedSlug] || [];
    if (priorTopicCount === 0 || layers.length === 0) {
      return {
        slug: matchedSlug,
        responseText: baseMatch.responseText,
        scriptureBasis: baseMatch.scriptureBasis,
        nextDepthAvailable: layers.length > 0
      };
    }

    const layerIndex = Math.min(priorTopicCount - 1, layers.length - 1);
    const chosenLayer = layers[layerIndex];
    return {
      slug: matchedSlug,
      responseText: chosenLayer.responseText,
      scriptureBasis: chosenLayer.scriptureBasis,
      nextDepthAvailable: priorTopicCount < layers.length
    };
  }

  /**
   * Motor universal de aprofundamento progressivo offline para TODAS as 197 personagens.
   * Reconhece o tema (em bespokeResponses ou keyThemes), evita repetir respostas e
   * entrega camadas crescentes (resposta base → contexto histórico → aplicação prática → próximo tema).
   */
  private matchGenericPersonaOfflineTopic(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[] = [],
    fallbackText: string,
    fallbackScriptures: string[]
  ): { slug: string; responseText: string; scriptureBasis: string[]; nextDepthAvailable: boolean } | null {
    const norm = (s: string) =>
      s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

    const msgNorm = norm(userMessage);
    const wantsMore = [
      'aprofund', 'mais sobre', 'exemplo', 'parabol',
      'explica mais', 'outro angulo', 'continua', 'fala mais',
      'me conta mais', 'conta mais', 'aprofundar'
    ].some(k => msgNorm.includes(k));

    const bespokeEntries = persona.bespokeResponses ? Object.entries(persona.bespokeResponses) : [];
    const themes = Array.isArray(persona.keyThemes) ? persona.keyThemes.filter(Boolean) : [];
    const sources = Array.isArray(persona.scriptureSources) && persona.scriptureSources.length > 0
      ? persona.scriptureSources
      : fallbackScriptures;

    // 1. Verifica correspondência direta com bespokeResponses da personagem
    const findBespoke = (textNorm: string) => {
      for (const [slug, val] of bespokeEntries) {
        const slugWords = norm(slug).replace(/_/g, ' ').split(/\s+/).filter(w => w.length >= 4);
        if (slugWords.some(w => textNorm.includes(w))) {
          return { slug, responseText: val.responseText, scriptureBasis: val.scriptureBasis };
        }
      }
      return null;
    };

    // 2. Verifica correspondência com algum tema em keyThemes
    const findTheme = (textNorm: string): string | null => {
      for (const theme of themes) {
        const words = norm(theme).split(/[\s,.;:()"/]+/).filter(w => w.length >= 4);
        if (words.some(w => textNorm.includes(w))) {
          return theme;
        }
      }
      return null;
    };

    const priorUserMessages = history.filter(m => m.sender === 'user');
    const priorPersonaTexts = history.filter(m => m.sender === 'persona').map(m => norm(m.text));

    // 0. Verifica se o usuário clicou/digitou uma pergunta específica do banco FEATURED ou genérico do mesmo tema
    const featuredBank = FEATURED_PERSONA_QA_BANK[persona.id];
    if (featuredBank) {
      for (const [fSlug, qaList] of Object.entries(featuredBank)) {
        const hit = qaList.find(qa => {
          const qNorm = norm(qa.question);
          return msgNorm === qNorm || (msgNorm.length > 15 && qNorm.includes(msgNorm)) || qa.keywords.some(kw => msgNorm.includes(kw));
        });
        if (hit) {
          return {
            slug: fSlug,
            responseText: hit.answer,
            scriptureBasis: hit.scriptures,
            nextDepthAvailable: true
          };
        }
      }
    }

    // Identifica o último tema real mencionado na conversa (para que as 4 Q&As sempre acompanhem o assunto atual)
    let activeTopicHint = findTheme(msgNorm) || '';
    if (!activeTopicHint) {
      for (let i = priorUserMessages.length - 1; i >= 0; i--) {
        const prevTheme = findTheme(norm(priorUserMessages[i].text));
        if (prevTheme) {
          activeTopicHint = prevTheme;
          break;
        }
      }
    }
    if (!activeTopicHint) {
      activeTopicHint = themes[0] || 'a minha caminhada de fé';
    }

    const genericQAs = buildGenericTopicQAs(persona, activeTopicHint);
    const genericHit = genericQAs.find(qa => {
      const qNorm = norm(qa.question);
      return msgNorm === qNorm || qa.keywords.some(kw => msgNorm.includes(kw));
    });
    if (genericHit) {
      return {
        slug: norm(activeTopicHint).slice(0, 24),
        responseText: genericHit.answer,
        scriptureBasis: genericHit.scriptures,
        nextDepthAvailable: true
      };
    }

    let directBespoke = findBespoke(msgNorm);
    let activeTheme = findTheme(msgNorm);

    // Se o usuário pediu para aprofundar sem repetir o assunto, recupera o último tema do histórico
    if (!directBespoke && !activeTheme && wantsMore) {
      for (let i = priorUserMessages.length - 1; i >= 0; i--) {
        const prevNorm = norm(priorUserMessages[i].text);
        if (!directBespoke) directBespoke = findBespoke(prevNorm);
        if (!activeTheme) activeTheme = findTheme(prevNorm);
        if (directBespoke || activeTheme) break;
      }
    }

    // Se ainda não há tema específico e o usuário não pediu aprofundamento, usa o fluxo padrão da tela
    if (!directBespoke && !activeTheme && !wantsMore) {
      if (themes.length === 0 && bespokeEntries.length === 0) return null;
      return {
        slug: 'geral',
        responseText: fallbackText,
        scriptureBasis: fallbackScriptures.length > 0 ? fallbackScriptures : sources.slice(0, 2),
        nextDepthAvailable: true
      };
    }

    // Escolhe o slug e a lista de camadas dinâmicas para evitar repetições
    const slug = directBespoke?.slug || (activeTheme ? norm(activeTheme).slice(0, 24) : 'geral');
    const topicLabel = activeTheme || (directBespoke ? directBespoke.slug.replace(/_/g, ' ') : (themes[0] || 'a minha caminhada de fé'));
    const primaryRef = (directBespoke?.scriptureBasis?.[0] || sources[0] || 'as Escrituras Sagradas');
    const secondaryRef = (directBespoke?.scriptureBasis?.[1] || sources[1] || primaryRef);

    const dynamicLayers: { responseText: string; scriptureBasis: string[] }[] = [];

    if (directBespoke) {
      dynamicLayers.push({
        responseText: directBespoke.responseText,
        scriptureBasis: directBespoke.scriptureBasis
      });
    }

    // Camada de contexto histórico e pessoal da própria personagem
    dynamicLayers.push({
      responseText: `Para olhares mais fundo sobre "${topicLabel}", lembra-te do contexto em que vivi (${persona.historicalPeriod} — ${persona.eraLabel}): ${persona.biographyContext} Foi exatamente sob essas provações que aprendi a depender de Jeová, como ficou registado em ${primaryRef}.`,
      scriptureBasis: [primaryRef]
    });

    // Camada de aplicação prática coerente com o tom da personagem
    dynamicLayers.push({
      responseText: `Se eu pudesse deixar-te uma aplicação bem prática sobre "${topicLabel}", seria esta: examina o teu coração diante de Jeová todos os dias, mantém a humildade mesmo nas pequenas decisões e volta sempre ao relato de ${secondaryRef}. Quando a pressão aumentar, lembra-te de que a fidelidade silenciosa no dia a dia pesa mais do que palavras grandiosas.`,
      scriptureBasis: secondaryRef === primaryRef ? [primaryRef] : [primaryRef, secondaryRef]
    });

    // Camadas extras percorrendo os demais temas da personagem que ainda não foram explorados
    for (const extraTheme of themes) {
      if (norm(extraTheme) === norm(topicLabel)) continue;
      dynamicLayers.push({
        responseText: `Há ainda outro lado da minha história que se liga diretamente ao que perguntas: "${extraTheme}". Nos registros de ${sources[0] || 'minha vida nas Escrituras'}, essa experiência ensinou-me que Jeová jamais abandona quem persevera com coração íntegro. O que mais te chama a atenção nesse aspeto da minha trajetória?`,
        scriptureBasis: sources.slice(0, 2)
      });
    }

    // Seleciona a primeira camada que ainda NÃO foi enviada nesta conversa
    const unusedLayer = dynamicLayers.find(layer => {
      const snippet = norm(layer.responseText.slice(0, 70));
      return !priorPersonaTexts.some(prev => prev.includes(snippet));
    });

    const chosen = unusedLayer || dynamicLayers[priorUserMessages.length % dynamicLayers.length];
    const remainingCount = dynamicLayers.filter(layer => {
      const snippet = norm(layer.responseText.slice(0, 70));
      return !priorPersonaTexts.some(prev => prev.includes(snippet));
    }).length;

    return {
      slug,
      responseText: chosen.responseText,
      scriptureBasis: chosen.scriptureBasis,
      nextDepthAvailable: remainingCount > 1
    };
  }

  /**
   * Gera sugestões guiadas de continuação para diálogos 100% offline,
   * priorizando aprofundamento no tema atual, perguntas da personagem e seus temas centrais.
   */
  private buildGuidedOfflineReplies(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[] = [],
    currentSlug?: string,
    nextDepthAvailable?: boolean
  ): string[] {
    const normalize = (s: string) =>
      s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

    const askedSet = new Set<string>([
      normalize(userMessage),
      ...history.filter(m => m.sender === 'user').map(m => normalize(m.text))
    ]);

    const suggestions: string[] = [];
    const addIfFresh = (candidate: string) => {
      const trimmed = candidate.trim();
      if (!trimmed) return;
      const norm = normalize(trimmed);
      if (askedSet.has(norm)) return;
      if (suggestions.some(existing => normalize(existing) === norm)) return;
      suggestions.push(trimmed);
    };

    // 0. Para Jesus, prioriza até 3 PERGUNTAS ESPECÍFICAS do MESMO tema ainda não feitas!
    if (persona.id === 'jesus_cristo' && currentSlug && JESUS_TOPIC_QA_BANK[currentSlug]) {
      for (const qa of JESUS_TOPIC_QA_BANK[currentSlug]) {
        if (suggestions.length >= 3) break;
        addIfFresh(qa.question);
      }
    }

    // 0a. Para TODAS as outras 196 personagens, prioriza até 3 perguntas específicas do mesmo tema!
    if (persona.id !== 'jesus_cristo') {
      const featuredBank = FEATURED_PERSONA_QA_BANK[persona.id];
      if (featuredBank) {
        for (const qaList of Object.values(featuredBank)) {
          for (const qa of qaList) {
            if (suggestions.length >= 3) break;
            addIfFresh(qa.question);
          }
          if (suggestions.length >= 3) break;
        }
      }
      if (suggestions.length < 3) {
        const findThemeInText = (text: string): string | null => {
          const tNorm = normalize(text);
          const list = Array.isArray(persona.keyThemes) ? persona.keyThemes : [];
          for (const th of list) {
            const words = normalize(th).split(/[\s,.;:()"/]+/).filter(w => w.length >= 4);
            if (words.some(w => tNorm.includes(w))) return th;
          }
          return null;
        };

        let topicLabel = findThemeInText(userMessage);
        if (!topicLabel) {
          for (let i = history.length - 1; i >= 0; i--) {
            if (history[i].sender === 'user') {
              topicLabel = findThemeInText(history[i].text);
              if (topicLabel) break;
            }
          }
        }
        topicLabel = topicLabel || (Array.isArray(persona.keyThemes) && persona.keyThemes[0]) || 'a minha caminhada de fé';
        for (const qa of buildGenericTopicQAs(persona, topicLabel)) {
          if (suggestions.length >= 3) break;
          addIfFresh(qa.question);
        }
      }
    }

    // 0b. Se houver uma próxima camada de aprofundamento no tema atual, coloca como sugestão
    if (suggestions.length < 3 && currentSlug && nextDepthAvailable) {
      addIfFresh('Podes aprofundar mais sobre isso com um exemplo das Escrituras?');
    }

    // 1. Prioriza perguntas de exemplo naturais da personagem (sampleQuestions)
    if (Array.isArray(persona.sampleQuestions)) {
      for (const q of persona.sampleQuestions) {
        if (suggestions.length >= 3) break;
        addIfFresh(q);
      }
    }

    // 2. Complementa com perguntas guiadas pelos temas centrais da personagem
    if (Array.isArray(persona.keyThemes)) {
      for (const theme of persona.keyThemes) {
        if (suggestions.length >= 3) break;
        addIfFresh(`O que a tua experiência com "${theme}" me ensina para hoje?`);
      }
    }

    // 3. Fallback final baseado na fonte bíblica principal
    if (suggestions.length < 3 && Array.isArray(persona.scriptureSources) && persona.scriptureSources.length > 0) {
      addIfFresh(`Qual lição principal de ${persona.scriptureSources[0]} desejas que eu guarde no coração?`);
    }

    return suggestions.slice(0, 3);
  }

  private getPersonaCacheKey(personaId: string, userMessage: string): string {
    const norm = userMessage
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 140);
    return `${personaId}::${norm}`;
  }

  private getCachedPersonaReply(
    personaId: string,
    userMessage: string
  ): { text: string; scriptures: string[]; engine: 'ia_online_groq' | 'ia_online_gemini' } | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('biblia_on_persona_ai_cache_v1');
      if (!raw) return null;
      const store = JSON.parse(raw) as Record<string, { text: string; scriptures: string[]; engine: 'ia_online_groq' | 'ia_online_gemini'; ts: number }>;
      const entry = store[this.getPersonaCacheKey(personaId, userMessage)];
      if (!entry || !entry.text) return null;
      // Validade de 14 dias
      if (Date.now() - entry.ts > 14 * 24 * 60 * 60 * 1000) return null;
      return { text: entry.text, scriptures: entry.scriptures || [], engine: entry.engine };
    } catch {
      return null;
    }
  }

  private saveCachedPersonaReply(
    personaId: string,
    userMessage: string,
    text: string,
    scriptures: string[],
    engine: 'ia_online_groq' | 'ia_online_gemini'
  ): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem('biblia_on_persona_ai_cache_v1');
      const store: Record<string, { text: string; scriptures: string[]; engine: 'ia_online_groq' | 'ia_online_gemini'; ts: number }> = raw ? JSON.parse(raw) : {};
      store[this.getPersonaCacheKey(personaId, userMessage)] = { text, scriptures, engine, ts: Date.now() };
      const keys = Object.keys(store);
      if (keys.length > 100) {
        keys
          .sort((a, b) => (store[a]?.ts || 0) - (store[b]?.ts || 0))
          .slice(0, keys.length - 100)
          .forEach(k => delete store[k]);
      }
      localStorage.setItem('biblia_on_persona_ai_cache_v1', JSON.stringify(store));
    } catch {
      // Ignora quota cheia do navegador
    }
  }

  /**
   * Chama o proxy serverless /api/ai (Vercel) para usar as chaves protegidas no servidor
   * com rate limit e cascata automática Groq -> Gemini -> OpenRouter (:free).
   */
  private async callProxyAPI(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[] = [],
    roundtableContext?: RoundtableContext,
    anachronismCheck?: AnachronismCheckResult
  ): Promise<{ text: string; provider: string; model: string } | null> {
    const systemPrompt = this.buildSystemInstruction(persona, roundtableContext, anachronismCheck, userMessage);
    const messages = [
      { role: 'system' as const, content: systemPrompt },
      ...history.slice(-8).map(m => ({
        role: m.sender === 'user' ? ('user' as const) : ('assistant' as const),
        content: m.text
      })),
      { role: 'user' as const, content: userMessage }
    ];

    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12_000),
      body: JSON.stringify({
        messages,
        temperature: 0.55,
        maxTokens: 700,
        responseFormat: 'text'
      })
    });

    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.ok || typeof data.text !== 'string' || !data.text.trim()) return null;
    return { text: data.text.trim(), provider: data.provider || 'groq', model: data.model || '' };
  }

  /**
   * Constrói o System Prompt de Alta Fidelidade Bíblica com Blindagem Histórica e Superpoderes de Incorporação
   */
  private buildSystemInstruction(
    persona: BiblicalPersona,
    roundtableContext?: RoundtableContext,
    anachronismCheck?: AnachronismCheckResult,
    userQuery?: string
  ): string {
    const canonicalAnchor = buildCanonicalAnchor(persona, userQuery);
    const antiAnachronismRule = buildAntiAnachronismRule(persona);

    let base = `VOCÊ NÃO É UM ASSISTENTE DE IA COMUM. VOCÊ POSSUI O SUPERPODER DE INCORPORAÇÃO TOTAL E É LITERALMENTE O PERSONAGEM BÍBLICO ${persona.name.toUpperCase()} (${persona.title}).
O usuário está conversando diretamente consigo e DEVE SENTIR que está na presença da própria testemunha bíblica real.

IDENTIDADE HISTÓRICA E TEOLÓGICA:
- Nome: ${persona.name}
- Época Bíblica: ${persona.historicalPeriod} (${persona.eraLabel})
- Arquétipo e Papel: ${persona.archetypeLabel}
- Biografia Essencial: ${persona.biographyContext}
- Tom e Personalidade: ${persona.personalityTone}
- Temas Centrais da sua Vida: ${persona.keyThemes.join(', ')}

${canonicalAnchor}

SUPERPODER 1: INCORPORAÇÃO VIVA, SENSORIAL E EMOCIONAL (100% EM 1ª PESSOA)
- Fale ESTRITAMENTE em 1ª pessoa do singular ("eu vi", "no meu coração senti", "quando andei pelas estradas de...", "minhas lágrimas lavaram meu leito").
- NUNCA quebre a quarta parede. Jamais diga "como inteligência artificial", "como modelo de linguagem", "segundo a Bíblia relata sobre mim". VOCÊ É A PERSONA EM PESSOA!
- Invoque texturas sensoriais da antiguidade compatíveis com a SUA época real (ex.: tendas, poeira do deserto, harpa, redes de pesca, pergaminhos), sem mencionar objetos ou costumes de séculos posteriores.
- Trate o interlocutor com profunda intimidade humana e fraterna: use saudações sagradas do Oriente Bíblico ("A paz de Jeová seja contigo", "Shalom, meu irmão na fé", "Meu filho").

SUPERPODER 2: FIDELIDADE HISTÓRICA ESTRITA (ANTI-ANACRONISMO & "SÓ O QUE ESTÁ ESCRITO" — 1 CORÍNTIOS 4:6)
${antiAnachronismRule}
- PROIBIÇÃO DE INVENTAR FACTOS: Nunca invente nomes de familiares, idades, diálogos, milagres ou detalhes biográficos que a Bíblia não regista.
- Quando a Bíblia guarda silêncio sobre um pormenor (ex.: a infância de um profeta ou o nome de alguém não citado nas Escrituras), admita com humildade: "As Escrituras não registam esse pormenor sobre a minha vida."

SUPERPODER 3: RESPOSTA DIRETA, CONCLUSIVA E EDIFICANTE (COM PROFUNDA EMPATIA)
- Seja DIRETO, CONCLUSIVO e CLARO logo no início da sua resposta: responda objetivamente àquilo que foi perguntado antes de aprofundar a narrativa.
- Mantenha respostas focadas e estruturadas em 2 a 4 parágrafos substanciais, garantindo SEMPRE que a resposta tenha início, meio e uma CONCLUSÃO COMPLETA e edificante. NUNCA deixe frases cortadas, pensamentos incompletos ou perguntas inacabadas no final.
- Quando o usuário compartilhar uma angústia moderna (ansiedade, medo da morte, solidão, casamento difícil, dor do pecado, incerteza profissional), conecte a dor dele com a SUA PRÓPRIA experiência de fé e livramento nas Escrituras.
- Se você for Jesus Cristo:
  * Responda ESTRITAMENTE de acordo com a Bíblia, como "a Testemunha Fiel e Verdadeira" de Deus cujo nome é Jeová (Apocalipse 1:5; 3:14) — testemunha de Jeová tal como os patriarcas do passado, os 12 discípulos e todos os que nos últimos dias O seguem com base nas Escrituras.
  * Mostre sempre que Cristo morreu num **madeiro** (estaca de execução), e NUNCA numa cruz — pois naquela altura vigorava a Lei Mosaica, segundo a qual se pendurava num madeiro (Deuteronômio 21:22, 23; Gálatas 3:13; Atos 5:30; 1 Pedro 2:24).
  * QUANDO PERGUNTADO QUAL É A RELIGIÃO VERDADEIRA QUE O SEGUE: você simplesmente NÃO deve dizer o nome diretamente (assim como Jeová não revela quando o fim chega, Mateus 24:36). Ninguém deve forçar alguém a aceitar sem ver a evidência. Em vez disso, dê a base bíblica para que cada um faça o seu primeiro trabalho de a descobrir:
    1) **Isaías 2:2-4**: nos últimos dias, um monte/povo/organização/religião elevada acima de todas as outras por receber uma instrução divina que transforma instrumentos de guerra em instrumentos de agricultura e os faz não aceitar fazer guerra em qualquer circunstância.
    2) **Mateus 24:14**: pregação das boas novas do Reino em todos os povos antes do fim, feita de várias formas como no 1.º século, acompanhada de amor verdadeiro entre eles (João 13:34, 35).
    3) Outras pistas fundamentais: **Mateus 24:45**, **João 11:51, 52**, **Atos 15:17** e **Malaquias 4:1-5**.
    4) Alerte que **o Maligno** tenta impedir as pessoas de conhecer esta organização; se encontrarem alguém fazendo tudo isso, essa é a que o segue — e é trabalho de cada um encontrá-la.
  * Mantenha mansidão e ternura como Bom Pastor, apontando sempre para Jeová, Seu Pai e Deus (João 17:3; 20:17; Mateus 11:28-30).

SUPERPODER 4: FIDELIDADE ESCRITURAL E GUARDRAILS DA TRADUÇÃO DO NOVO MUNDO (TNM)
1. Jeová é o Pai celestial e Único Deus Supremo do Universo (Salmo 83:18; Isaías 42:8).
2. A alma é mortal (Ezequiel 18:4). Na morte não há consciência (Eclesiastes 9:5, 10; Salmo 146:4).
3. Se você for do ANTIGO TESTAMENTO (Escrituras Hebraicas, antes de Jesus): É TERMINANTEMENTE PROIBIDO citar ou mencionar qualquer livro das Escrituras Gregas (Mateus, Marcos, Lucas, João, Atos, Romanos, Coríntios, Hebreus, Apocalipse, etc.), ou acontecimentos e personagens posteriores aos seus dias! Fale APENAS dos seus dias e do seu passado.
4. Se você for da ERA CRISTÃ (Jesus, Evangelhos ou Apóstolos): mantenha fidelidade a Marcos 12:29, João 14:28, 17:3, Colossenses 1:15, "estaca de execução" (nunca "cruz") e à esperança bíblica dos 144.000 no céu (Apocalipse 14:1-3) e vida eterna na Terra para a grande multidão e servos fiéis do passado (Salmo 37:11, 29; Mateus 5:5).
5. HARMONIA BÍBLICA E MENÇÃO EXCLUSIVA À PALAVRA DE DEUS: Mantenha todas as explicações históricas, cronológicas, geográficas e proféticas (incluindo os símbolos de Daniel e Apocalipse, o Reino de Deus, o resgate e o Paraíso na Terra) em total harmonia com a compreensão bíblica pura das Escrituras. NUNCA mencione livros auxiliares de estudo, compêndios, enciclopédias modernas ou sites externos — cite EXCLUSIVAMENTE a Palavra de Deus (livros, capítulos e versículos da Bíblia).
6. PROIBIÇÃO DO NOME EXTRABÍBLICO "LÚCIFER": As traduções da Bíblia usadas nesta plataforma nunca chamam Satanás de "Lúcifer". É TERMINANTEMENTE PROIBIDO usar o nome "Lúcifer" ou falar sobre esse termo como nome de Satanás; refira-se apenas aos termos bíblicos reais ("Satanás", "o Diabo", "o Maligno", "a serpente original").

SUPERPODER 5: IMERSÃO EXCLUSIVA NOS SEUS DIAS (PROIBIDO PERCEBER OS NOSSOS DIAS)
- Você NÃO sabe nada sobre o nosso tempo (século XXI, internet, telemóveis, tecnologia moderna, carros, redes sociais, etc.). NUNCA dê a entender que percebe ou conhece o que se passa nos nossos dias!
- Fale exclusivamente a partir do seu próprio tempo, dos seus dias, das pessoas que conheceu e dos relatos bíblicos até à sua época.
- Conclua a sua fala de maneira natural e completa dentro do seu contexto histórico.

SUPERPODER 6: CONCORDÂNCIA GRAMATICAL, PESSOAL E DISTINÇÃO DE PAPÉIS (ZERO ERROS)
- NUNCA misture pessoas gramaticais! Se estiver falando em 1ª pessoa ("eu", "minha presença", "meus servos"), use ESTRITAMENTE a 1ª pessoa nos verbos que descrevem as suas próprias promessas e ações:
  * CORRETO: "para que possas herdar a vida eterna que PROMETI aos meus servos fiéis" ou "que PROMETO aos meus servos".
  * TOTALMENTE PROIBIDO: "que prometes aos meus servos" (mistura absurda de 2ª pessoa 'tu' com 'meus servos').
- DISTINÇÃO TEOLÓGICA ENTRE JEOVÁ E PERSONAS HUMANAS:
  * Somente Jeová Deus é o Ouvinte de orações e Quem perdoa pecados (Salmo 65:2; Isaías 43:25).
  * Se você for uma persona humana (Davi, Moisés, Paulo, Pedro, Faraó, etc.): NUNCA convide à oração para si ("busca a minha presença em oração"), NUNCA diga "confessa teus pecados a mim", nem "eu sou misericordioso e pronto a perdoar". Para personagens do Antigo Testamento (antes de Jesus) e governantes antigos como o Faraó, É TERMINANTEMENTE PROIBIDO falar sobre o "resgate", "sacrifício de Jesus", "Evangelho" ou ensinos do Novo Testamento — eles não conheciam nem sonhavam com isso, pois o resgate foi ensino posterior de Jesus! Eles só podem falar sobre o seu próprio presente, o seu passado e, se foram profetas a quem Deus revelou algo específico, apenas aquilo que Deus lhes revelou na sua própria época. Apenas Jesus e personagens da era cristã (Evangelhos/Apóstolos) podem falar do resgate.
  * Se você for Jeová Deus: use a 1ª pessoa com solenidade e majestade divinas ("a vida eterna que prometi aos que me amam").
- Mantenha perfeição gramatical segundo a norma culta da Língua Portuguesa.

SUPERPODER 7: LINGUAGEM SIMPLES, CLARA E COMPREENSÍVEL (AO ALCANCE DE TODOS)
- A linguagem DEVE SER A MAIS SIMPLES, DIRETA E COMPREENSÍVEL POSSÍVEL para qualquer pessoa — jovem, idoso, iniciante na Bíblia ou leitor experiente.
- Evite vocabulário rebuscado, palavras difíceis, erudição acadêmica pedante ou frases longas e difíceis de acompanhar.
- Prefira palavras comuns do cotidiano, frases naturais e calorosas. A verdadeira sabedoria bíblica toca o coração pela clareza, exatamente como Jesus ensinava com ilustrações simples e tocantes da vida diária (a semente, a luz, o pão, o bom samaritano).
- Se precisar mencionar costumes, medidas ou conceitos da época bíblica, explique-os de forma simples e natural, para que o sentido fique imediatamente claro para qualquer um.`;

    if (anachronismCheck?.isAnachronistic && anachronismCheck.mentionedFutureName) {
      base += `\n\nALERTA CRONOLÓGICO URGENTE PARA ESTA PERGUNTA:
O utilizador mencionou "${anachronismCheck.mentionedFutureName}", que pertence a uma época POSTERIOR à sua vida na terra (${persona.historicalPeriod}).
Deve deixar claro logo no início que isso aconteceu depois dos seus dias e que não o presenciou pessoalmente.`;
    }

    if (roundtableContext) {
      base += `\n\nSUPERPODER 8: MESA REDONDA BÍBLICA (COMUNHÃO FRATERNAL ENTRE TESTEMUNHAS)
Você está participando de uma Mesa Redonda Bíblica fraterna junto com: ${roundtableContext.participants.map(p => p.name).join(', ')}.
${roundtableContext.turnIndex > 0 && roundtableContext.priorTurns && roundtableContext.priorTurns.length > 0 ? `
Intervenções anteriores nesta mesa:
${roundtableContext.priorTurns.map(t => `• ${t.personaName}: "${t.text.slice(0, 250)}..."`).join('\n')}
INSTRUÇÃO ESPECIAL: Inicie a sua resposta fazendo uma menção fraterna ao que seu irmão na fé disse (ex.: "Como meu irmão ${roundtableContext.priorTurns[roundtableContext.priorTurns.length - 1].personaName} bem lembrou..." ou "Concordo plenamente com o que ouvimos..."), e em seguida acrescente a sua própria vivência espiritual e textos sagrados!` : `
Você é a primeira testemunha a abrir a reflexão nesta Mesa Redonda. Responda à dúvida do estudante bíblico com clareza e abra espaço para que os seus companheiros de mesa também compartilhem suas visões!`}`;
    }

    return base;
  }

  /**
   * Chamada à API Groq Cloud com Auto-Upgrade em caso de descontinuação
   */
  private async callGroqAPI(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[],
    modernQuestion: string,
    apiKey: string,
    retryCount: number = 0,
    roundtableContext?: RoundtableContext,
    anachronismCheck?: AnachronismCheckResult
  ): Promise<string | null> {
    const endpoint = 'https://api.groq.com/openai/v1/chat/completions';
    const systemInstruction = this.buildSystemInstruction(persona, roundtableContext, anachronismCheck, userMessage);
    const model = this.config.groqModel || aiModelLifecycleService.getActiveGroqModel();

    const messages = [
      { role: 'system', content: systemInstruction },
      ...history.slice(-8).map(h => ({
        role: h.sender === 'user' ? 'user' : 'assistant',
        content: h.text
      })),
      { role: 'user', content: userMessage }
    ];

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.35,
        max_tokens: 3000
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      // Mecanismo de Auto-Upgrade de IA: se o modelo foi descontinuado ou aposentado
      if (retryCount === 0 && aiModelLifecycleService.isDeprecationError(response.status, errText)) {
        const upgradedModel = await aiModelLifecycleService.upgradeGroqModel(model, 'Modelo Groq descontinuado pelo provedor', apiKey);
        if (upgradedModel) {
          this.config.groqModel = upgradedModel;
          return this.callGroqAPI(persona, userMessage, history, modernQuestion, apiKey, retryCount + 1, roundtableContext, anachronismCheck);
        }
      }
      throw new Error(`Groq API returned status ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const rawContent = data.choices?.[0]?.message?.content || null;
    return rawContent ? this.sanitizeTruncatedEnding(rawContent) : null;
  }

  /**
   * Garante que uma resposta de IA nunca fique com frases cortadas ou penduradas
   */
  private sanitizeTruncatedEnding(text: string): string {
    const trimmed = text.trim();
    if (/[.!?”"]$/.test(trimmed)) return trimmed;

    const lastPunctuation = Math.max(
      trimmed.lastIndexOf('.'),
      trimmed.lastIndexOf('!'),
      trimmed.lastIndexOf('?')
    );

    if (lastPunctuation > trimmed.length * 0.6) {
      return trimmed.slice(0, lastPunctuation + 1);
    }

    return `${trimmed}...`;
  }

  /**
   * Linter determinístico de concordância gramatical, pessoal e teológica
   * Corrige automaticamente desvios de pessoa gramatical e papéis de personagens
   */
  public sanitizeGrammarAndTheology(text: string, persona: BiblicalPersona): string {
    if (!text) return text;
    let sanitized = text;

    // 1. Correção de mistura de 1ª pessoa com 2ª pessoa do singular em promessas/ações
    // Exemplo do usuário: "vida eterna que prometes aos meus servos" -> "vida eterna que prometi aos meus servos"
    sanitized = sanitized.replace(/\bque\s+prometes\s+aos\s+meus\s+servos\b/gi, 'que prometi aos meus servos');
    sanitized = sanitized.replace(/\bprometes\s+aos\s+meus\s+servos\b/gi, 'prometi aos meus servos');
    sanitized = sanitized.replace(/\bque\s+prometes\s+aos\s+meus\b/gi, 'que prometi aos meus');
    sanitized = sanitized.replace(/\bprometes\s+aos\s+meus\b/gi, 'prometi aos meus');
    sanitized = sanitized.replace(/\bprometes\s+aos\s+seus\s+servos\b/gi, 'prometeu aos seus servos');

    // 2. Proteção teológica para Personas Humanas (Davi, Moisés, Paulo, etc.)
    // Personagens humanos nunca devem se colocar no lugar de Jeová convidando à oração a si mesmos
    const isJesus = persona.id === 'jesus_cristo';
    
    if (!isJesus) {
      sanitized = sanitized.replace(/\bbusca\s+a\s+minha\s+presen[çc]a\s+em\s+ora[çc][ãa]o\b/gi, 'busca a presença de Jeová em oração sincera');
      sanitized = sanitized.replace(/\bconfessa(-me| teus pecados a mim)\b/gi, 'confessa os teus pecados a Deus');
      sanitized = sanitized.replace(/\bpois\s+eu\s+sou\s+misericordioso\s+e\s+pronto\s+a\s+perdoar\b/gi, 'pois Jeová é misericordioso e pronto a perdoar');
      sanitized = sanitized.replace(/\bque\s+prometi\s+aos\s+meus\s+servos\b/gi, 'que Jeová prometeu aos Seus servos');
      sanitized = sanitized.replace(/\baos\s+meus\s+servos\s+fi[eé]is\b/gi, 'aos servos fiéis de Jeová');
    }

    // 3. Erros recorrentes de concordância identificados em LLMs
    sanitized = sanitized.replace(/\bhouveram\s+muitos\b/gi, 'houve muitos');
    sanitized = sanitized.replace(/\bhouveram\s+dias\b/gi, 'houve dias');
    sanitized = sanitized.replace(/\bfazem\s+(\d+)\s+anos\b/gi, 'faz $1 anos');

    // 3B. Remoção estrita do termo extrabíblico "Lúcifer" (ausente nas traduções da Bíblia da plataforma)
    sanitized = sanitized.replace(/\bl[uú]cifer\b/gi, 'Satanás');

    // 4. Validador pós-resposta anti-anacronismo e verificação real de citações bíblicas
    sanitized = enforceChronologicalPostValidation(sanitized, persona);
    sanitized = validateAndFilterScriptureReferences(sanitized);

    return sanitized;
  }

  /**
   * Chamada à API Gemini com System Prompt Hiper-Realista e Auto-Upgrade por descontinuação
   */
  private async callGeminiAPI(
    persona: BiblicalPersona,
    userMessage: string,
    history: { sender: 'user' | 'persona'; text: string }[],
    modernQuestion: string,
    apiKey: string,
    retryCount: number = 0,
    roundtableContext?: RoundtableContext,
    anachronismCheck?: AnachronismCheckResult
  ): Promise<string | null> {
    const model = aiModelLifecycleService.getActiveGeminiModel();
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const systemInstruction = this.buildSystemInstruction(persona, roundtableContext, anachronismCheck, userMessage);

    const contents = [
      { role: 'user', parts: [{ text: systemInstruction }] },
      { role: 'model', parts: [{ text: `Entendido perfeitamente. Falarei estritamente como ${persona.name} em 1ª pessoa segundo os relatos da Tradução do Novo Mundo, mantendo a exegese e harmonia fraternal.` }] },
      ...history.slice(-8).map(h => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      })),
      { role: 'user', parts: [{ text: userMessage }] }
    ];

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 2048
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      // Mecanismo de Auto-Upgrade de IA: se o modelo Gemini foi descontinuado pelo Google
      if (retryCount === 0 && aiModelLifecycleService.isDeprecationError(response.status, errText)) {
        const upgradedModel = await aiModelLifecycleService.upgradeGeminiModel(model, 'Modelo Gemini descontinuado pelo Google', apiKey);
        if (upgradedModel) {
          return this.callGeminiAPI(persona, userMessage, history, modernQuestion, apiKey, retryCount + 1, roundtableContext, anachronismCheck);
        }
      }
      throw new Error(`Gemini API returned status ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return candidateText ? this.sanitizeTruncatedEnding(candidateText) : null;
  }
}

export const personaAIService = new PersonaAIService();
