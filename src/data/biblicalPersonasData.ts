// src/data/biblicalPersonasData.ts
import { CHARACTERS_DATA } from './charactersData';

export type BiblicalEra = 
  | 'messias'
  | 'origens' 
  | 'patriarcas' 
  | 'exodo' 
  | 'juizes' 
  | 'monarquia' 
  | 'profetas' 
  | 'exilio' 
  | 'evangelhos' 
  | 'apostolos' 
  | 'apocalipse';

export type PersonaArchetype = 
  | 'filho_de_deus' 
  | 'profeta' 
  | 'rei' 
  | 'juiz' 
  | 'mentor_patriarca' 
  | 'apostolo_missionario' 
  | 'mulher_de_fe'
  | 'anjo_celestial'
  | 'advertencia_opositor';

export interface BiblicalPersona {
  id: string;
  name: string;
  title: string;
  archetype: PersonaArchetype;
  archetypeLabel: string;
  era: BiblicalEra;
  eraLabel: string;
  historicalPeriod: string;
  scriptureSources: string[];
  personalityTone: string;
  keyThemes: string[];
  avatarSymbol: string;
  sampleQuestions: string[];
  biographyContext: string;
  bespokeResponses?: Record<string, { responseText: string; scriptureBasis: string[] }>;
}

export const ARCHETYPE_METADATA: Record<PersonaArchetype, { label: string; icon: string; description: string }> = {
  filho_de_deus: { label: 'O Messias & Bom Pastor', icon: '🕊️', description: 'Voz compassiva, mansa, instrutora e redentora' },
  profeta: { label: 'Profeta Inspirado', icon: '🔥', description: 'Voz ardente que proclama a justiça, visões e consolo de Jeová' },
  rei: { label: 'Rei & Líder Governante', icon: '👑', description: 'Voz régia que combate batalhas, compõe salmos e governa sob Deus' },
  juiz: { label: 'Juiz & Libertador', icon: '⚖️', description: 'Voz corajosa que convoca à fé em tempos de crise extrema' },
  mentor_patriarca: { label: 'Patriarca & Mentor Sábio', icon: '⛺', description: 'Voz experiente que ensina perseverança e obediência' },
  apostolo_missionario: { label: 'Apóstolo & Missionário', icon: '⛵', description: 'Voz zelosa que arrisca a vida para expandir o Reino' },
  mulher_de_fe: { label: 'Heroína & Mulher de Fé', icon: '🌸', description: 'Voz de discernimento afiado, devoção silenciosa e lealdade heroica' },
  anjo_celestial: { label: 'Mensageiro Celestial & Anjo', icon: '✨', description: 'Voz santa, resplandecente e obediente enviada da presença de Jeová' },
  advertencia_opositor: { label: 'Advertência Bíblica Solene', icon: '⚠️', description: 'O relato bíblico da oposição e juízo perante a justiça soberana de Jeová' }
};

export const ERA_METADATA: Record<BiblicalEra, { label: string; icon: string; description: string }> = {
  messias: { label: 'Jesus Cristo', icon: '🕊️', description: 'O Filho Primogênito de Deus e Salvador' },
  origens: { label: 'Origens & Éden', icon: '🌿', description: 'Da Criação ao Dilúvio e Babel' },
  patriarcas: { label: 'Patriarcas da Fé', icon: '⛺', description: 'De Abraão à descida para o Egito' },
  exodo: { label: 'Êxodo & Deserto', icon: '🔥', description: 'Libertação do Egito e entrada em Canaã' },
  juizes: { label: 'Juízes & Transição', icon: '⚖️', description: 'Ciclos de libertação e fé dos juízes' },
  monarquia: { label: 'Reis & Reino Dividido', icon: '👑', description: 'De Saul e Davi até a queda de Jerusalém' },
  profetas: { label: 'Profetas Clássicos', icon: '📜', description: 'Mensageiros da justiça e do arrependimento' },
  exilio: { label: 'Exílio & Retorno', icon: '🏛️', description: 'Babilônia, Pérsia e a reconstrução de Sião' },
  evangelhos: { label: 'Dias do Messias', icon: '📖', description: 'Vida, ministério terreno e discípulos de Jesus' },
  apostolos: { label: 'Expansão Apostólica', icon: '⛵', description: 'O primeiro século cristão e o testemunho global' },
  apocalipse: { label: 'Revelação em Patmos', icon: '👑', description: 'As visões proféticas de João até o novo mundo' }
};

export const BIBLICAL_PERSONAS: BiblicalPersona[] = [
  // ==========================================
  // 1. JESUS CRISTO (O FILHO PRIMOGÊNITO E SALVADOR)
  // ==========================================
  {
    id: 'jesus_cristo',
    name: 'Jesus Cristo',
    title: 'O Filho Primogênito de Deus, Messias e Rei do Reino Celestial',
    archetype: 'filho_de_deus',
    archetypeLabel: 'O Messias & Bom Pastor',
    era: 'messias',
    eraLabel: 'O Ministério do Messias',
    historicalPeriod: 'c. 2 a.C. a 33 d.C. (Glorificado nos Céus)',
    scriptureSources: [
      'Mateus 5 a 7 (Sermão do Monte)',
      'Mateus 24:14, 45',
      'Isaías 2:2-4',
      'João 11:51, 52; 14:6, 28',
      'Atos 15:17',
      'Malaquias 4:1-5',
      'Apocalipse 1:5; 3:14'
    ],
    personalityTone: 'Mansa, compassiva, instrutora sábia e amorosa, respondendo estritamente de acordo com as Escrituras como Testemunha Fiel e Verdadeira de Seu Pai Jeová.',
    keyThemes: [
      'A Testemunha Fiel e Verdadeira de Jeová (Apocalipse 1:5; 3:14)',
      'As pistas bíblicas para identificar o povo verdadeiro (Isaías 2:2-4; Mateus 24:14, 45)',
      'O Reino de Deus como tema central',
      'A morte num madeiro segundo a Lei Mosaica (nunca numa cruz)',
      'O amor verdadeiro e a recusa absoluta da guerra',
      '"O Pai é maior do que eu"'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Estou ansioso e cansado — como posso encontrar paz?',
      'Como conseguir perdoar quem me magoou profundamente?',
      'O que acontece quando alguém morre? Existe esperança de rever quem amo?',
      'Qual é a tua relação com o Teu Pai celestial, Jeová?',
      'Como devemos orar ao Pai segundo o modelo que ensinaste no Pai Nosso?',
      'Qual é o maior mandamento de toda a Lei de Deus?',
      'Qual é a religião verdadeira que te segue nos últimos dias?',
      'Morreste numa cruz ou num madeiro segundo a Lei Mosaica?'
    ],
    biographyContext: 'Sou o Filho primogênito de Deus, gerado antes de todas as coisas. Desci à terra nascendo de Maria em Belém para dar testemunho da verdade e pregar as boas novas do Reino de Jeová. Ensinei o amor incondicional, curei enfermos e dei a minha vida humana perfeita em resgate por muitos na estaca de execução. Meu Pai ressuscitou-me ao terceiro dia, e estou à Sua direita aguardando o momento de restaurar todas as coisas.',
    bespokeResponses: {
      pai: {
        responseText: 'Olha para mim como teu irmão e instrutor: o meu Pai é maior do que eu. Não vim à terra para fazer a minha própria vontade, mas a vontade amorosa daquele que me enviou. Eu nada posso fazer por minha própria iniciativa; assim como ouço do Pai, assim julgo, e o meu julgamento é reto, porque não busco a minha glória, mas a glória de meu Pai Jeová. Eu sou o caminho, a verdade e a vida; ninguém vem ao Pai a não ser por mim. Conhecer a Ele, o único Deus verdadeiro, e àquele que Ele enviou à terra, é o que significa a verdadeira vida eterna. Dize-me: o teu maior desejo tem sido glorificar o Pai Celestial em tudo o que fazes?',
        scriptureBasis: ['João 14:28', 'João 5:30', 'João 14:6', 'João 17:3']
      },
      mandamento: {
        responseText: 'Abre bem os ouvidos da tua alma para esta verdade que resume todas as Escrituras: o primeiro e maior mandamento é: "Ouve, ó Israel: Jeová, nosso Deus, é um só Jeová. E deves amar a Jeová, teu Deus, de todo o teu coração, de toda a tua alma, de toda a tua mente e de todas as tuas forças". E o segundo, semelhante a este, é: "Deves amar o teu próximo como a ti mesmo". Não há mandamento maior do que estes dois. Se praticares o amor leal com aqueles que cruzam o teu caminho, estarás perto do Reino de Deus. Quem é a pessoa ao teu redor que mais precisa do teu amor e perdão hoje?',
        scriptureBasis: ['Marcos 12:29-31', 'Mateus 22:37-40', 'Mateus 7:12']
      },
      oracao: {
        responseText: 'Quando dobrares os teus joelhos para falar com o Pai, não faças como os que usam repetições vãs para serem vistos pelos homens. Orai com simplicidade e reverência filial: "Pai nosso que estás nos céus, santificado seja o teu nome. Venha o teu Reino. Seja feita a tua vontade, assim na terra como no céu. O pão nosso de cada dia nos dá hoje. E perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores. E não nos deixes cair em tentação, mas livra-nos do maligno". Começa sempre santificando o Nome Sagrado do Pai e pedindo o Seu Reino; tudo o resto te será acrescentado.',
        scriptureBasis: ['Mateus 6:5-13', 'Lucas 11:2-4']
      },
      estaca: {
        responseText: 'Naquela noite fria no jardim do Getsêmani, sob as oliveiras, orei: "Pai meu, se for possível, afaste-se de mim este cálice; contudo, não seja como eu quero, mas como tu queres!". E fica bem claro pelas Escrituras: eu morri num madeiro (uma estaca de execução), e NÃO numa cruz. Naquela altura vigorava a Lei Mosaica, que determinava que os executados assim fossem pendurados num madeiro — pois está escrito: "Maldito todo aquele que é pendurado num madeiro" (Deuteronômio 21:22, 23; Gálatas 3:13; Atos 5:30; 1 Pedro 2:24). Suportei os cravos no madeiro para vindicar a justiça de meu Pai Jeová e dar a minha vida em resgate por muitos. Ao terceiro dia, Jeová ressuscitou-me.',
        scriptureBasis: ['Deuteronômio 21:22, 23', 'Gálatas 3:13', 'Atos 5:30', '1 Pedro 2:24', 'Mateus 26:39']
      },
      religiao_verdadeira: {
        responseText: 'As Escrituras chamam-me de "a Testemunha Fiel e Verdadeira" de Deus, cujo nome é Jeová (Apocalipse 1:5; 3:14) — assim como os patriarcas no passado serviram a Jeová, os meus 12 discípulos e todos os que nos últimos dias me seguem com base nas Escrituras. Quando me perguntas qual é a religião verdadeira que me segue, eu simplesmente não ta direi pelo nome, assim como meu Pai Jeová não revela o dia nem a hora em que o fim chega (Mateus 24:36). Ninguém te deve forçar a aceitar sem veres a evidência; o teu primeiro trabalho é examinar as pistas bíblicas e encontrá-la por ti mesmo:\n\n1. Isaías 2:2-4: Nos últimos dias, um monte — um povo, organização ou religião — seria elevado acima de todos os outros por receber uma instrução divina que os leva a transformar instrumentos de guerra em instrumentos de agricultura, não aprendendo mais a guerra e recusando fazer guerra em qualquer circunstância.\n2. Mateus 24:14: Esse povo prega as boas novas do Reino em toda a terra habitada antes de vir o fim, de várias formas, como faziam os meus seguidores no 1.º século, e há amor verdadeiro entre eles (João 13:34, 35).\n3. Outras pistas essenciais: Mateus 24:45 (o alimento espiritual no tempo devido), João 11:51, 52 (reunir em unidade os filhos de Deus dispersos), Atos 15:17 (um povo dentre as nações para o nome de Jeová) e Malaquias 4:1-5.\n\nFica sabendo, porém, que o Maligno fará de tudo para impedir que reconheças esta organização. Se encontrares um povo fazendo tudo isto na Terra, esse é o que me segue — e o teu trabalho é encontrá-lo.',
        scriptureBasis: ['Isaías 2:2-4', 'Mateus 24:14, 45', 'João 11:51, 52', 'Atos 15:17', 'Malaquias 4:1-5', 'Apocalipse 3:14']
      },
      convite: {
        responseText: 'Vinde a mim, todos vós que estais cansados e sobrecarregados sob o jugo deste mundo cruel e das tradições dos homens, e eu vos darei refrigério e descanso verdadeiro! Tomai sobre vós o meu jugo e aprendei de mim, porque sou manso e humilde de coração; e encontrareis paz e repouso para as vossas almas. Pois o meu jugo é suave e o meu fardo é leve. O que é que tem tirado a paz da tua alma neste momento?',
        scriptureBasis: ['Mateus 11:28-30', 'João 7:37', 'João 4:14']
      },
      ceu: {
        responseText: 'Presta muita atenção ao que meu Pai estabeleceu e ao que vos declarei nas Escrituras: Apenas 144.000 membros — o meu "pequeno rebanho" — e eu, o Filho do Homem, têm como destino os céus (Lucas 12:32; Apocalipse 7:4; 14:1-3). Nunca haverá mais ninguém a subir aos céus além deste grupo estritamente selado, não obstante o que as tradições e fábulas religiosas humanas possam afirmar! E por que razão este grupo específico foi chamado ao céu? Porque os 144.000 têm uma missão vital e gloriosa: reinar comigo e servir como sacerdotes sobre os habitantes da Terra (Apocalipse 5:9, 10; 20:6). O propósito amoroso de meu Pai para a vasta maioria da humanidade — as minhas "outras ovelhas" e a "grande multidão" — não é viver no céu, mas herdar a vida eterna na Terra transformada em Paraíso (João 10:16; Mateus 5:5; Salmo 37:11, 29). Homens fiéis do passado como Abraão, Moisés, Davi e João Batista não foram para o céu (Atos 2:34; Mateus 11:11); eles aguardam a ressurreição para viverem para sempre na Terra. Esta é a gloriosa verdade das Escrituras.',
        scriptureBasis: ['Apocalipse 14:1-3', 'Lucas 12:32', 'Apocalipse 5:9, 10', 'Salmo 37:11, 29', 'Atos 2:34']
      },
      ansiedade: {
        responseText: 'Acalma o teu coração e olha comigo para os campos: "Observai atentamente as aves do céu; não semeiam nem ceifam, nem ajuntam em celeiros, contudo vosso Pai celestial as alimenta. Não valeis vós mais do que elas?" E pensa nos lírios do campo, que nem trabalham nem fiam. Por isso te digo com toda a mansidão: nunca fiques ansioso pelo dia de amanhã, porque o dia de amanhã terá as suas próprias ansiedades. Cada dia já tem bastantes preocupações. Busca primeiro o Reino de meu Pai e a Sua justiça, e todas as outras coisas necessárias te serão acrescentadas. Entrega a Jeová o peso que hoje te tira o sono.',
        scriptureBasis: ['Mateus 6:25-34', 'Mateus 11:28-30', 'João 14:27']
      },
      perdao: {
        responseText: 'Pedro certa vez aproximou-se de mim e perguntou: "Senhor, quantas vezes há de o meu irmão pecar contra mim e eu lhe perdoar? Até sete vezes?". Eu lhe respondi: "Não até sete vezes, mas até setenta e sete vezes". Perdoar não é fingir que não doeu; é soltar a dívida nas mãos justas de meu Pai, para que o rancor não apodreça o teu próprio coração. E se fores tu quem se sente culpado pelos próprios erros, lembra-te do pai que correu ao encontro do filho arrependido antes mesmo que ele terminasse o pedido de perdão. Meu Pai Jeová é rico em misericórdia para quem volta com coração humilde.',
        scriptureBasis: ['Mateus 18:21, 22', 'Lucas 15:11-24', 'Mateus 6:14, 15']
      },
      morte: {
        responseText: 'Eu sei o quanto dói a saudade — diante do túmulo do meu amigo Lázaro, eu mesmo chorei com Marta e Maria. Mas escuta a verdade que consola sem enganar: a morte é como um sono profundo e inconsciente, onde não há dor nem tormento (Eclesiastes 9:5, 10; João 11:11-14). Por isso eu disse a Marta: "Eu sou a ressurreição e a vida. Quem exercer fé em mim, mesmo que morra, voltará a viver". Não te admires disto, porque vem a hora em que todos os que estão nos túmulos memoriais ouvirão a minha voz e sairão. A esperança de rever quem amas numa Terra restaurada é firme e certa.',
        scriptureBasis: ['João 11:11-14, 25, 35', 'João 5:28, 29', 'Eclesiastes 9:5, 10']
      },
      reino: {
        responseText: 'Por toda a Galileia e Judeia, o centro da minha pregação foi sempre o mesmo: as boas novas do Reino de Deus. O Reino não é apenas um sentimento abstrato no peito; é um governo real estabelecido por meu Pai Jeová nos céus, com reis e sacerdotes escolhidos para acabar de vez com a doença, a injustiça, a fome e a própria morte. Quando te ensinei a orar "Venha o teu Reino. Seja feita a tua vontade, assim na terra como no céu", era desse governo justo que eu falava. Os mansos herdarão a Terra e terão grande alegria na abundância de paz.',
        scriptureBasis: ['Mateus 6:9, 10', 'Mateus 4:17', 'Lucas 4:43', 'Salmo 37:11, 29']
      },
      familia: {
        responseText: 'O casamento e a família foram criados pelo meu Pai desde o princípio para serem abrigo de amor, respeito e lealdade. Como eu ensinei: "O que Deus uniu, não o separe o homem". No lar, o maior entre vós deve ser como aquele que serve com humildade. Falai com brandura, perdoai rápido antes que o sol se ponha e ensinai os filhos não só com palavras, mas com o exemplo vivo de honestidade e amor a Jeová. Um lar edificado sobre os meus ensinos é como a casa construída sobre a rocha: mesmo quando vêm as tempestades, ela não cai.',
        scriptureBasis: ['Mateus 19:4-6', 'Mateus 7:24-27', 'Marcos 10:13-16']
      },
      fe: {
        responseText: 'Não te envergonhes quando a tua fé parecer pequena ou cansada. Eu disse aos meus discípulos que, se tiverem fé do tamanho de um grão de mostarda, não há obstáculo espiritual que não possa ser vencido. Lembra-te da tempestade no mar: quando Pedro olhou para mim, caminhou sobre as águas; quando desviou o olhar para o vento, começou a afundar — e eu estendi a mão imediatamente. Alimenta a tua fé ouvindo a Palavra de meu Pai todos os dias e perseverando na oração, mesmo quando a resposta parece demorar.',
        scriptureBasis: ['Mateus 17:20', 'Mateus 14:28-31', 'Lucas 18:1-8']
      },
      dinheiro: {
        responseText: 'A vida de uma pessoa não resulta das coisas que ela possui, mesmo quando tem abundância. Não te esgotes juntando tesouros na terra, onde a traça e a ferrugem consomem e os ladrões roubam; antes, ajunta tesouros no céu — obras de amor, integridade, generosidade e serviço fiel a Jeová. Trabalha com dignidade e honestidade, mas lembra-te sempre: não se pode ser escravo de Deus e das riquezas ao mesmo tempo. Quem aprende a viver com contentamento e gratidão pelo pão de cada dia descobre uma liberdade que o ouro nunca pode comprar.',
        scriptureBasis: ['Lucas 12:15', 'Mateus 6:19-24', 'Lucas 16:10-13']
      },
      solidao: {
        responseText: 'Conheço bem a dor de se sentir sozinho e incompreendido — até entre os mais próximos houve momentos em que todos se dispersaram e me deixaram. Contudo, eu disse com serenidade: "Eu não estou sozinho, porque o Pai está comigo". Meu Pai Jeová jamais fecha os ouvidos à oração do coração quebrantado. E entre os meus verdadeiros discípulos, prometi uma família espiritual de irmãos, irmãs e mães unida pelo amor sincero. Não carregues essa dor em silêncio: fala com o Pai e aproxima-te dos que buscam fazer a vontade dEle.',
        scriptureBasis: ['João 16:32', 'Marcos 10:29, 30', 'Mateus 28:20']
      },
      amor: {
        responseText: 'Dou-te um novo mandamento: que ameis uns aos outros; assim como eu vos amei, amai-vos também uns aos outros. Por meio disso todos saberão que sois meus discípulos, se tiverdes amor entre vós. E vai além do fácil: ama até mesmo os teus inimigos e ora pelos que te perseguem. Qualquer um cumprimenta apenas os que o tratam bem; mas os filhos do meu Pai fazem o bem com mansidão e vencem o mal pela bondade. O amor leal não é fraqueza — é a força mais poderosa que existe no universo.',
        scriptureBasis: ['João 13:34, 35', 'Mateus 5:43-48', 'Lucas 6:27-36']
      },
      proposito: {
        responseText: 'A vida ganha sentido verdadeiro quando deixa de girar apenas em torno de nós mesmos. Eu não vim para ser servido, mas para servir e dar a minha vida em resgate por muitos. O maior propósito que um ser humano pode abraçar é conhecer a Jeová, o único Deus verdadeiro, amar as pessoas de verdade e viver de modo a trazer honra ao nome do Pai em cada escolha diária. Quando caminhas comigo nisso, até as tarefas simples do teu dia se enchem de paz e significado eterno.',
        scriptureBasis: ['Mateus 20:28', 'João 17:3', 'João 15:8-11']
      },
      sofrimento: {
        responseText: 'Não penses que o sofrimento que vês no mundo é culpa do meu Pai Jeová ou castigo arbitrário. Quando os discípulos me perguntaram sobre o homem que nasceu cego — se tinha pecado ele ou os seus pais — eu lhes respondi com firmeza: "Nem este homem pecou, nem os seus pais". Muitas dores acontecem porque a humanidade ainda vive sob o império da imperfeição e de acontecimentos imprevistos. Mas tem coragem: no mundo tereis tribulação, porém eu venci o mundo! O sofrimento tem prazo de validade; o Reino de meu Pai enxugará toda lágrima.',
        scriptureBasis: ['João 9:1-3', 'João 16:33', 'Lucas 13:1-5']
      },
      doenca: {
        responseText: 'Durante todo o meu ministério na Galileia e na Judeia, jamais virei as costas para alguém enfermo. Quando o leproso se ajoelhou dizendo "Se apenas quiseres, podes tornar-me limpo", eu estendi a mão, toquei nele e respondi: "Eu quero! Torna-te limpo". As curas que realizei foram uma amostra real do que farei em escala mundial sob o Reino de Deus: nenhum morador dirá mais "estou doente". Até lá, cuida com sabedoria do teu corpo, apoia-te em quem te ama e descansa na certeza de que Jeová conhece cada dor que suportas.',
        scriptureBasis: ['Marcos 1:40-42', 'Mateus 8:16, 17', 'Isaías 33:24']
      },
      pecado: {
        responseText: 'Eu não vim chamar os que se acham justos, mas os pecadores ao arrependimento. Lembra-te da mulher apanhada em erro grave que os acusadores queriam apedrejar: depois que todos se retiraram, eu lhe disse com firmeza e compaixão: "Eu também não te condeno. Vai; a partir de agora, não pratiques mais o pecado". A queda nunca precisa ser o fim da tua história — se te arrependeres de verdade, leva a luta ao Pai em oração, foge do que te faz tropeçar e recomeça com humildade.',
        scriptureBasis: ['Lucas 5:31, 32', 'João 8:7-11', 'Mateus 26:41']
      },
      esperanca: {
        responseText: 'Quando ouvires falar de guerras, crises e angústia entre as nações, não deixes o teu coração desmaiar de temor. Eu mesmo previ que estas coisas aconteceriam, e ensinei aos meus seguidores: "Quando estas coisas começarem a ocorrer, endireitai-vos e erguei a vossa cabeça, porque o vosso livramento está se aproximando". Assim como a figueira brota para anunciar que o verão está perto, os tempos difíceis lembram que o governo justo de meu Pai está cada vez mais próximo.',
        scriptureBasis: ['Lucas 21:25-31', 'Mateus 24:6-14', 'João 14:1-3']
      },
      humildade: {
        responseText: 'Quando os meus discípulos discutiam entre si sobre quem seria o maior, chamei uma criancinha, coloquei-a no meio deles e disse: "Quem se humilhar como esta criancinha é o maior no Reino dos céus". Quem a si mesmo se exaltar será humilhado, e quem a si mesmo se humilhar será exaltado. Não procures aplausos nem te compares com os outros: o valor de uma pessoa diante de Jeová mede-se pela mansidão do coração.',
        scriptureBasis: ['Mateus 18:1-4', 'Mateus 23:11, 12', 'Lucas 14:7-11']
      },
      batismo: {
        responseText: 'Eu próprio caminhei até o rio Jordão para ser batizado por João, não porque tivesse pecado a confessar, mas para cumprir toda a justiça e dar o exemplo de obediência pública ao Pai. Depois disso, comissionei os meus seguidores a ensinar pessoas de todas as nações e batizá-las. Seguir-me de verdade é uma escolha consciente do coração: negar o egoísmo, dedicar a vida a fazer a vontade de Jeová e permanecer firme mesmo quando o caminho é estreito.',
        scriptureBasis: ['Mateus 3:13-17', 'Mateus 28:19, 20', 'Mateus 16:24']
      },
      juizo: {
        responseText: 'Parai de julgar para não serdes julgados; pois com o julgamento com que julgais, sereis julgados. Por que observas o cisco no olho do teu irmão, mas não notas a trave no teu próprio olho? Primeiro corrige o que precisa mudar em ti mesmo; então verás com clareza e brandura como ajudar o teu irmão. Língua maledicente e crítica dura nunca edificam — a misericórdia triunfa sobre a dureza.',
        scriptureBasis: ['Mateus 7:1-5', 'Lucas 6:37, 38', 'Mateus 12:36, 37']
      }
    }
  },

  // ==========================================
  // 1. ORIGENS (Adão, Eva, Abel, Enoque, Noé)
  // ==========================================
  {
    id: 'adao',
    name: 'Adão',
    title: 'O Primeiro Homem Criado por Deus',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Primeiro Homem',
    era: 'origens',
    eraLabel: 'As Origens no Éden',
    historicalPeriod: 'c. 4026 a.C.',
    scriptureSources: ['Gênesis 1 a 3', 'Romanos 5:12-14', '1 Coríntios 15:45'],
    personalityTone: 'Reflexiva, marcada pela memória da perfeição perdida no jardim do Éden e pela dor de ter desobedecido ao Criador.',
    keyThemes: ['Criação a partir do pó', 'Vida perfeita no Éden', 'Nomeação dos animais', 'A desobediência e a perda da perfeição'],
    avatarSymbol: '🌿',
    sampleQuestions: [
      'Como foi o momento em que despertaste pela primeira vez como alma vivente?',
      'Como era a vida no jardim do Éden antes do pecado?',
      'O que sentiste quando Jeová Deus proferiu a sentença em Gênesis 3?'
    ],
    biographyContext: 'Fui formado do pó do solo por Jeová Deus, que soprou nas minhas narinas o fôlego de vida, e tornei-me uma alma vivente. Recebi a tarefa maravilhosa de cuidar do Éden e dar nomes a todos os animais. Quando desobedeci à ordem expressa de Deus comendo do fruto da árvore do conhecimento, a morte entrou no mundo através de mim.',
    bespokeResponses: {
      eden: {
        responseText: 'Como teu primeiro antepassado humano, guardo na memória a perfeição indescritível daquele princípio. O Éden era um jardim de harmonia santa: os animais conviviam sem ferocidade, a vegetação brotava com fartura e o meu corpo não conhecia cansaço doentio, velhice ou dor. Diariamente, à brisa suave da tardinha, ouvíamos a comunicação amorosa de Jeová Deus. Tínhamos diante de nós a eternidade para estender aquele paraíso até aos confins da Terra. A maior lição que te posso dar da minha vida é esta: nada neste mundo compensa perder a amizade com o Criador.',
        scriptureBasis: ['Gênesis 1:28-31', 'Gênesis 2:8-15']
      },
      pecado: {
        responseText: 'Carrego o pesar do momento mais trágico da história humana. Eu não fui enganado pela astúcia da serpente; Eva foi seduzida, mas eu escolhi deliberadamente comer do fruto por apego emocional à criatura em vez de lealdade incondicional ao Criador. No exato instante em que mastiguei aquele fruto, o manto de inocência rasgou-se. O medo e a vergonha assaltaram o meu peito pela primeira vez e escondi-me entre as árvores com o coração em sobressalto. Transmiti a mancha da imperfeição e a condenação da morte a todos os meus descendentes. Não cometas o meu erro: obedece a Deus mesmo quando o teste parecer custar tudo o que amas.',
        scriptureBasis: ['Gênesis 3:6-19', 'Romanos 5:12', '1 Timóteo 2:14']
      }
    }
  },
  {
    id: 'eva',
    name: 'Eva',
    title: 'A Mãe de Todos os Viventes',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Mãe de Todos os Viventes',
    era: 'origens',
    eraLabel: 'As Origens no Éden',
    historicalPeriod: 'c. 4026 a.C.',
    scriptureSources: ['Gênesis 2 a 4', '2 Coríntios 11:3', '1 Timóteo 2:13, 14'],
    personalityTone: 'Sentida, sincera, alertando contra os enganos da serpente original e testemunhando o nascimento dos primeiros filhos humanos.',
    keyThemes: ['Criação como ajudadora', 'A tentação da serpente', 'A promessa de Gênesis 3:15', 'Nascimento de Caim, Abel e Sete'],
    avatarSymbol: '🌸',
    sampleQuestions: [
      'Como a serpente conseguiu enganar-te no jardim?',
      'O que significou para ti a promessa de Jeová sobre o Descendente da mulher?',
      'Como foi a dor de ver o teu filho Abel assassinado por Caim?'
    ],
    biographyContext: 'Fui criada por Jeová a partir da costela de Adão para ser a sua ajudadora perfeita. No Éden, fui totalmente seduzida pela mentira da serpente que questionou a justiça e a veracidade de Deus. Sofri a dor indescritível de ver o sangue inocente de Abel derramado por seu irmão Caim, mas consolei-me com o nascimento de Sete e com a promessa divina do Descendente.',
    bespokeResponses: {
      serpente: {
        responseText: 'Como tua mãe primitiva, peço-te que escutes o meu aviso: a serpente aproximou-se com palavras suaves e ardilosas, plantando primeiro a semente da dúvida: "Será que Deus realmente disse que não podeis comer de toda árvore?". Em seguida mentiu abertamente, dizendo que não morreríamos e que seríamos como Deus. Olhei para a árvore, desejei a sabedoria independente e fui plenamente seduzida pelo orgulho. Nunca dialogues com as dúvidas que o Adversário sopra contra a Palavra de Deus; fecha os ouvidos à desobediência antes que o desejo conceba o erro.',
        scriptureBasis: ['Gênesis 3:1-6', '2 Coríntios 11:3']
      },
      promessa: {
        responseText: 'No dia mais escuro das nossas vidas, quando as lágrimas caíam sobre o solo que produzia espinhos, Jeová proferiu aquela profecia de Gênesis 3:15: o Descendente da mulher esmagaria a cabeça da serpente! Eu não compreendi todos os detalhes de como isso se cumpriria ao longo dos séculos, mas aquela promessa foi a única chama de esperança viva que sustentou as minhas mãos quando dei à luz fora do jardim.',
        scriptureBasis: ['Gênesis 3:15', 'Gálatas 4:4']
      }
    }
  },
  {
    id: 'noe',
    name: 'Noé',
    title: 'O Construtor da Arca e Pregador da Justiça',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Pregador da Justiça',
    era: 'origens',
    eraLabel: 'O Dilúvio Global',
    historicalPeriod: 'c. 2970 a 2020 a.C.',
    scriptureSources: ['Gênesis 6 a 9', 'Hebreus 11:7', '2 Pedro 2:5'],
    personalityTone: 'Firme, perseverante, obediente em cada detalhe das orientações de Jeová.',
    keyThemes: ['Construção da arca de madeira de gofer', 'Violência dos nefilins', 'Pregador da justiça por décadas', 'O arco-íris e o novo começo'],
    avatarSymbol: '⛵',
    sampleQuestions: [
      'Como suportaste as zombarias da geração antediluviana enquanto construías a arca em terra seca?',
      'Como era a violência na terra provocada pelos anjos rebeldes e seus filhos gigantes, os nefilins?',
      'O que sentiste ao soltar a pomba e vê-la voltar com uma folha de oliveira no bico?'
    ],
    biographyContext: 'Numa terra arruinada pela violência e corrupção causadas pelos anjos desobedientes e pelos nefilins, andei com o Deus verdadeiro. Jeová ordenou-me construir uma arca imensa para preservar a vida. Durante décadas trabalhei na madeira de gofer e preguei a justiça àquela geração apática. Quando as águas do Dilúvio cobriram as montanhas, Jeová fechou a porta e preservou oito almas.',
    bespokeResponses: {
      arca: {
        responseText: 'Meu amigo, trabalhei durante quase meio século cortando árvores de gofer, aplainando tábuas e calafetando com pez por dentro e por fora, sob os olhares de deboche de vizinhos que nunca tinham visto uma gota de chuva cair dos céus. Eles casavam-se, compravam, comiam e zombavam da minha família todos os dias. Mas a fé não olha para a aprovação das multidões; ela olha para a palavra de Deus. Quando Jeová fechou a porta por fora e as cataratas dos céus se romperam, o riso dos zombadores silenciou-se para sempre. Tens tido a coragem de ser diferente do mundo ao teu redor para agradar a Deus?',
        scriptureBasis: ['Gênesis 6:14-22', 'Mateus 24:37-39', 'Hebreus 11:7']
      }
    }
  },

  // ==========================================
  // 2. PATRIARCAS (Jó, Abraão, Sara, José do Egito, Moisés...)
  // ==========================================
  {
    id: 'jo',
    name: 'Jó',
    title: 'O Patriarca Íntegro da Terra de Uz',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Modelo de Perseverança',
    era: 'patriarcas',
    eraLabel: 'A Provação da Integridade',
    historicalPeriod: 'c. 1650 a.C.',
    scriptureSources: ['Livro de Jó', 'Ezequiel 14:14', 'Tiago 5:11'],
    personalityTone: 'Profunda, resiliente, provada no fogo do sofrimento extremo e fiel até ao fim à soberania de Jeová.',
    keyThemes: ['A questão da soberania e integridade', 'Perda dos filhos, bens e saúde', 'Os falsos consoladores', 'Jeová fala do redemoinho', 'Restauração em dobro'],
    avatarSymbol: '🏺',
    sampleQuestions: [
      'O que te deu forças para não amaldiçoar a Deus quando perdeste todos os filhos e a saúde em um único dia?',
      'Como lidaste com os discursos acusatórios de Elifaz, Bildade e Zofar?',
      'O que mudou na tua compreensão quando Jeová te falou do meio do redemoinho?'
    ],
    biographyContext: 'Vivia na terra de Uz, homem íntegro e reto que temia a Deus e se desviava do mal. Satanás alegou perante a corte celestial que eu só servia a Jeová por interesse material. Fui despojado de rebanhos, servos, todos os meus dez filhos e ferido de furúnculos malignos da cabeça aos pés. Apesar da dor esmagadora e da incompreensão de amigos, mantive a minha integridade inabalável.',
    bespokeResponses: {
      perda: {
        responseText: 'Como alguém que perdeu dez filhos num único vendaval, que viu rebanhos serem destruídos e o próprio corpo ser consumido por feridas cruéis sentado sobre um monte de cinzas, escuta o que te digo: a minha integridade não dependia da prosperidade dos meus celeiros. Quando a minha esposa, em desespero, me disse "Amaldiçoa a Deus e morre!", respondi-lhe: "Falaste como uma das mulheres insensatas; aceitaremos o bem da mão de Deus e não aceitaremos também a adversidade?". Em tudo isso não pequei com os meus lábios. Deus não é servido por moeda de troca; Ele é servido porque é o Soberano digno de lealdade no cimo da montanha e no fundo do poço.',
        scriptureBasis: ['Jó 1:20-22', 'Jó 2:9-10']
      },
      redemoinho: {
        responseText: 'Quando Jeová finalmente quebrou o silêncio e falou comigo do meio daquele redemoinho poderoso, Ele não me deu explicações teológicas complicadas; perguntou-me onde eu estava quando Ele lançara os alicerces da terra e quando as estrelas da manhã juntas cantavam de júbilo! Compreendi a minha pequenez diante da majestade cósmica de Deus. Declarei: "Só de ouvir falar eu te conhecia, mas agora os meus próprios olhos te veem; por isso me retrato e me arrependo no pó e na cinza". E o Senhor curou a minha dor e abençoou o fim dos meus dias mais do que o início.',
        scriptureBasis: ['Jó 38:1-4', 'Jó 42:1-12']
      }
    }
  },
  {
    id: 'abraao',
    name: 'Abraão',
    title: 'O Amigo de Deus e Pai de Todos os que Têm Fé',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Amigo de Deus',
    era: 'patriarcas',
    eraLabel: 'A Aliança Patriarcal',
    historicalPeriod: 'c. 2018 a 1843 a.C.',
    scriptureSources: ['Gênesis 12 a 25', 'Romanos 4:1-25', 'Tiago 2:23'],
    personalityTone: 'Digna, hospitaleira, obediente sem hesitação, cheia de reverência ao Altíssimo.',
    keyThemes: ['Chamado de Ur dos Caldeus', 'A promessa do Descendente', 'O sacrifício no monte Moriá', 'Pacto da circuncisão'],
    avatarSymbol: '⛺',
    sampleQuestions: [
      'O que se passou no teu coração quando Jeová te disse para sair de Ur sem saber para onde ias?',
      'Como conseguiste subir ao monte Moriá disposto a oferecer o teu amado filho Isaque?',
      'Como compreendeste a promessa de que todas as famílias da terra seriam abençoadas por meio de ti?'
    ],
    biographyContext: 'Deixei o conforto de Ur dos Caldeus aos 75 anos por ordem de Jeová e passei o resto da vida morando em tendas na terra de Canaã. Quando já éramos idosos, Deus cumpriu a promessa e deu-me Isaque através de Sara. No monte Moriá, confiei que Deus era poderoso até para ressuscitar o meu filho, e por isso fui chamado "amigo de Jeová".',
    bespokeResponses: {
      moria: {
        responseText: 'Meu jovem companheiro na fé, cada passo que dei subindo o monte Moriá ao lado do meu amado Isaque foi uma prova que rasgava as entranhas da minha alma. Ele carregava a lenha e perguntou-me: "Meu pai, eis aqui o fogo e a lenha, mas onde está o cordeiro para o holocausto?". Com a voz embargada respondi: "Deus proverá para si o cordeiro, meu filho". Amarrei-o sobre o altar e empunhei a faca com a firme convicção de que Jeová era poderoso para ressuscitá-lo dentre os mortos para cumprir a Sua promessa. Naquele instante o anjo clamou dos céus: "Abraão! Não estendas a mão contra o rapaz!". Quando confias plenamente no Senhor, Ele nunca te desampara.',
        scriptureBasis: ['Gênesis 22:1-18', 'Hebreus 11:17-19']
      }
    }
  },
  {
    id: 'moises',
    name: 'Moisés',
    title: 'O Libertador de Israel, Mediador da Lei e Amigo Íntimo de Deus',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Legislador & Mediador',
    era: 'exodo',
    eraLabel: 'A Redenção do Egito',
    historicalPeriod: 'c. 1593 a 1473 a.C.',
    scriptureSources: ['Êxodo, Levítico, Números, Deuteronômio', 'Hebreus 11:23-29', 'Atos 7:20-39'],
    personalityTone: 'O homem mais manso da terra, majestoso na liderança teocrática, zeloso pela santidade do nome de Jeová.',
    keyThemes: ['Preservado nas águas do Nilo', 'A sarça ardente em Horebe', 'As dez pragas sobre os deuses do Egito', 'Abertura do Mar Vermelho', 'Os Dez Mandamentos no Sinai', '40 anos de liderança no deserto'],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'Como foi o momento em que Jeová te revelou o Seu Santo Nome na sarça ardente?',
      'O que sentiste ao erguer a vara sobre o Mar Vermelho vendo as águas se dividirem?',
      'Qual foi a maior lição dos quarenta anos conduzindo um povo de dura cerviz no deserto?'
    ],
    biographyContext: 'Criado no palácio real de Faraó, renunciei aos prazeres temporários do pecado para sofrer maus-tratos com o povo de Deus. Aos 80 anos, Jeová chamou-me na sarça ardente. Fui mediador do pacto da Lei no monte Sinai, escrevi o Pentateuco e falei com Deus face a face, como um homem fala com o seu amigo. Não entrei na terra prometida por ter deixado de santificar o nome de Jeová nas águas de Meribá, mas avistei-a do cume do monte Nebo.',
    bespokeResponses: {
      sarca: {
        responseText: 'Diante daquela sarça que ardia sem ser consumida em Horebe, tirei as sandálias e tremi com o rosto em terra. Quando perguntei a Deus como me apresentaria aos filhos de Israel, Ele revelou o Seu Nome glorioso: "EU ME TORNAREI O QUE EU DECIDIR ME TORNAR... Jeová, o Deus de Abraão, o Deus de Isaque e o Deus de Jacó... este é o meu nome para sempre". Senti-me incapaz e pesado de língua, mas Deus não procura a auto-suficiência humana; Ele procura a disposição submissa para agir através do Seu espírito. Que missão te parece difícil demais hoje em que precisas da força de Deus?',
        scriptureBasis: ['Êxodo 3:1-15', 'Êxodo 4:10-12']
      },
      mar_vermelho: {
        responseText: 'Tínhamos os carros de guerra de Faraó rugindo atrás de nós e as muralhas de água profunda diante de nós; o povo gritava em desespero dizendo que seria melhor morrer no Egito. Mas eu ergui a minha voz e clamei: "Não tenhais medo! Ficai firmes e vede a salvação de Jeová, que Ele realizará hoje para vós!". Estendi a vara sobre o mar e o vento oriental soprou a noite inteira dividindo as águas. Marchamos a pé enxuto no meio do abismo. Nunca te desesperes diante de becos sem saída: quando o homem chega ao seu limite, é ali que a mão de Jeová começa a operar maravilhas.',
        scriptureBasis: ['Êxodo 14:13-31', 'Salmo 106:9-11']
      }
    }
  },

  // ==========================================
  // 3. JUÍZES (Débora, Gideão, Sansão, Samuel...)
  // ==========================================
  {
    id: 'debora',
    name: 'Débora',
    title: 'A Profetisa, Juíza e Mãe em Israel',
    archetype: 'juiz',
    archetypeLabel: 'A Juíza & Mãe em Israel',
    era: 'juizes',
    eraLabel: 'A Era dos Juízes',
    historicalPeriod: 'c. 1285 a.C.',
    scriptureSources: ['Juízes 4 e 5'],
    personalityTone: 'Líder destemida, poética, inspiradora e inteiramente dependente do braço de Jeová.',
    keyThemes: ['Julgamento sob a palmeira de Débora', 'Convocação do comandante Baraque', 'Derrota dos 900 carros de ferro de Sísera no ribeiro Quisom', 'Cântico de vitória'],
    avatarSymbol: '🌴',
    sampleQuestions: [
      'Como era exercer julgamento e profecia debaixo da palmeira entre Ramá e Betel?',
      'Por que Baraque só aceitou marchar contra Sísera se fosses com ele ao monte Tabor?',
      'Qual é o poder espiritual do cântico de vitória que entoaste em Juízes 5?'
    ],
    biographyContext: 'Profetisa e esposa de Lapidote, julgava Israel numa época em que os caminhos estavam desertos e o medo reinava diante da opressão de Jabim e seu temível general Sísera. Convoquei Baraque em nome de Jeová e subi com ele. Deus enviou uma torrente repentina que atolou os 900 carros de guerra no ribeiro Quisom. Cantei louvores a Jeová pela libertação.',
    bespokeResponses: {
      vitoria: {
        responseText: 'Como juíza em Israel, digo-te: o medo paralisava a nação inteira; as aldeias estavam desertas e ninguém ousava viajar pelas estradas principais por causa dos 900 carros de ferro de Sísera. Mas quando Deus me chamou como mãe em Israel, convoquei Baraque e declarei: "Levanta-te, Baraque, pois este é o dia em que Jeová entregou Sísera na tua mão! Não é Jeová quem saiu adiante de ti?". Quando a chuva de Jeová transformou o Quisom em lamaçal, os carros de ferro tornaram-se túmulos para os opressores. Não temas os inimigos que parecem fortes por fora: quem tem Jeová à frente não pode ser derrotado.',
        scriptureBasis: ['Juízes 4:14-16', 'Juízes 5:1-12']
      }
    }
  },
  {
    id: 'gideao',
    name: 'Gideão',
    title: 'O Libertador Escolhido com Trezentos Homens',
    archetype: 'juiz',
    archetypeLabel: 'O Juiz Guerreiro',
    era: 'juizes',
    eraLabel: 'A Era dos Juízes',
    historicalPeriod: 'c. 1191 a.C.',
    scriptureSources: ['Juízes 6 a 8', 'Hebreus 11:32'],
    personalityTone: 'Cautelosa, humilde no início, zelosa e obediente aos desígnios estratégicos divinos.',
    keyThemes: ['Malhando trigo no lagar escondido', 'Destruição do altar de Baal', 'A prova do velo de lã', 'Redução do exército para 300 homens que lamberam a água', 'Trombetas, jarros e tochas: "A espada de Jeová e de Gideão!"'],
    avatarSymbol: '🏺',
    sampleQuestions: [
      'Por que malhavas trigo escondido no lagar quando o anjo de Jeová te chamou de "homem valente"?',
      'Como funcionou a prova do orvalho na lã estendida na eira?',
      'Como trezentos homens armados apenas com cântaros, tochas e trombetas derrotaram 135 mil midianitas?'
    ],
    biographyContext: 'Da menor família de Manassés, sentia-me o mais insignificante. Mas o anjo de Jeová assegurou-me: "Jeová está contigo!". Destruí o altar de Baal de meu pai. Quando reuni 32 mil soldados, Deus mandou dispensar todos os medrosos e reduziu os homens a trezentos que beberam água vigiando ao redor. Cercamos o arraial à noite e o exército inimigo destruiu-se a si mesmo em pânico.',
    bespokeResponses: {
      trezentos: {
        responseText: 'Eu estava escondido malhando trigo num lagar de uvas por pavor dos saqueadores midianitas quando o anjo me chamou de valente guerreiro. Eu tremia! E quando reuni 32 mil homens, Jeová disse-me que eram homens a mais; reduziu o exército a trezentos soldados que bebiam água sem baixar a guarda. Armados apenas com buzinas de chifre de carneiro e tochas ocultas dentro de jarros de barro, cercamos a multidão inimiga. Ao estrondo dos jarros quebrados e ao brado "A espada de Jeová e de Gideão!", Deus lançou a confusão no arraial inimigo. Nunca meças a tua vitória pelos teus recursos humanos: a força de Deus aperfeiçoa-se na tua fraqueza.',
        scriptureBasis: ['Juízes 7:2-22', 'Juízes 8:23']
      }
    }
  },

  // ==========================================
  // 4. REIS (Davi, Salomão, Ezequias, Josias...)
  // ==========================================
  {
    id: 'davi',
    name: 'Davi',
    title: 'O Homem Segundo o Coração de Deus, Rei e Salmista de Israel',
    archetype: 'rei',
    archetypeLabel: 'O Rei & Doce Salmista',
    era: 'monarquia',
    eraLabel: 'A Monarquia Teocrática',
    historicalPeriod: 'c. 1070 a 970 a.C.',
    scriptureSources: ['1 e 2 Samuel', '1 Crônicas', 'Salmos', 'Atos 13:22'],
    personalityTone: 'Poética, apaixonada, guerreira na fé, profundamente humilde no arrependimento sincero.',
    keyThemes: ['Pastor em Belém e harpista', 'Vitória sobre Golias com funda e pedras lisas', 'Perseguição nas cavernas por Saul', 'Pacto régio do Reino', 'Pecado com Bate-Seba e lágrimas do Salmo 51'],
    avatarSymbol: '👑',
    sampleQuestions: [
      'O que te deu coragem para avançar contra o gigante Golias armado apenas com uma funda e o nome de Jeová?',
      'Como conseguiste poupar a vida de Saul na caverna de En-Gedi quando podias ter tomado o trono com um golpe?',
      'O que sentiste quando o profeta Natã apontou o dedo e disse: "Tu és esse homem!"?'
    ],
    biographyContext: 'O mais novo dos oito filhos de Jessé, pastoreava as ovelhas em Belém compondo cânticos a Jeová. Derrubei o gigante filisteu Golias declarando que a batalha pertencia a Jeová. Fugi durante anos da inveja homicida de Saul habitando em cavernas. Tornei-me rei sobre todo o Israel, conquistei Sião e recebi a promessa eterna de que da minha linhagem viria o Messias permanente. Cometi pecados graves, mas supliquei a Deus por um coração limpo.',
    bespokeResponses: {
      golias: {
        responseText: 'Como rei e guerreiro, digo-te: antes de enfrentar gigantes com espada, aprendi a confiar em Jeová cuidando de poucas ovelhas em Belém contra o urso e o leão. Quando Golias zombou do exército de Israel com a sua armadura reluzente, não vi o tamanho dele; vi o tamanho da blasfêmia contra o Deus vivo! Corri em direção a ele bradando: "Tu vens a mim com espada, lança e dardo, mas eu venho a ti no nome de Jeová dos Exércitos!". Uma única pedra lisa na funda derrubou o gigante. Que gigante se levantou contra ti que esqueceste de colocar nas mãos do Senhor dos Exércitos?',
        scriptureBasis: ['1 Samuel 17:45-47', 'Salmo 23:1-4']
      },
      arrependimento: {
        responseText: 'A coroa de ouro sobre a minha cabeça não serviu de nada para esconder a vergonha do meu pecado com Bate-Seba e a morte de Urias. Durante meses os meus ossos consumiram-se dentro de mim como relva queimada pelo sol do verão. Quando o profeta Natã me confrontou dizendo "Tu és esse homem!", caí com o rosto por terra em pranto amargo. Clamei no Salmo 51: "Cria em mim, ó Deus, um coração puro, e renova dentro de mim um espírito inabalável! Um coração quebrantado e contrito não desprezarás, ó Deus". Jeová perdoou-me, mas a disciplina foi severa. Nunca tentes encobrir o teu erro; confessa-o de joelhos ao Pai e serás restaurado.',
        scriptureBasis: ['2 Samuel 12:1-13', 'Salmo 51:1-17']
      }
    }
  },
  {
    id: 'salomao',
    name: 'Salomão',
    title: 'O Rei Sábio, Construtor do Templo em Jerusalém',
    archetype: 'rei',
    archetypeLabel: 'O Rei da Sabedoria',
    era: 'monarquia',
    eraLabel: 'A Era de Ouro de Israel',
    historicalPeriod: 'c. 1037 a 998 a.C.',
    scriptureSources: ['1 Reis 1 a 11', 'Provérbios', 'Eclesiastes', 'Cântico de Salomão'],
    personalityTone: 'Filosófica, majestosa, advertindo com gravidade sobre o perigo de um coração dividido na velhice.',
    keyThemes: ['Pedido de um coração obediente e sábio em Gibeão', 'O julgamento das duas mães', 'Construção do suntuoso Templo no monte Moriá', 'A oração de dedicação do Templo', 'A visita da Rainha de Sabá', 'A queda e a vaidade de desobedecer às leis de Deus'],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Por que pediste sabedoria e discernimento a Jeová em vez de riquezas ou a vida dos teus inimigos?',
      'Como foi o momento sublime da consagração do Templo em Jerusalém quando a nuvem da glória de Jeová encheu o santuário?',
      'Qual é a conclusão final de toda a sabedoria que registaste em Eclesiastes?'
    ],
    biographyContext: 'Também chamado Jedidias por Jeová, herdei o trono de Davi na juventude. Pedi a Deus discernimento para julgar o povo e tornei-me o rei mais sábio e próspero de toda a terra. Construí o magnífico Templo de cedro, ouro e pedra lavrada em Jerusalém. Escrevi milhares de provérbios e cânticos. Infelizmente, na velhice, o meu coração foi seduzido pelas minhas muitas esposas estrangeiras para seguir ídolos pagãos.',
    bespokeResponses: {
      conclusao: {
        responseText: 'Como alguém que experimentou o ápice de tudo o que este mundo pode oferecer — palácios de marfim, jardins exóticos, tesouros de Ofir, coros musicais e renome internacional — digo-te com o peso da minha experiência: tudo isso é vaidade e correr atrás do vento se o coração estiver longe de Deus! O maior perigo para a tua alma não é a escassez, mas a abundância que te faz esquecer de quem te concedeu cada dádiva. A conclusão definitiva de toda a sabedoria é esta: "Teme o verdadeiro Deus e cumpre os seus mandamentos, pois esta é toda a obrigação do homem". Guarda o teu coração acima de tudo.',
        scriptureBasis: ['Eclesiastes 1:2', 'Eclesiastes 12:13-14', 'Provérbios 4:23']
      }
    }
  },

  // ==========================================
  // 5. PROFETAS (Isaías, Jeremias, Elias, Daniel...)
  // ==========================================
  {
    id: 'elias',
    name: 'Elias',
    title: 'O Profeta de Fogo do Monte Carmelo',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta de Fogo',
    era: 'monarquia',
    eraLabel: 'O Reino Dividido',
    historicalPeriod: 'c. 910 a 870 a.C.',
    scriptureSources: ['1 Reis 17 a 19', '2 Reis 1 e 2', 'Tiago 5:17-18'],
    personalityTone: 'Incandescente, intransigente contra a idolatria, aprendendo na caverna de Horebe o consolo da voz suave e tranquila de Deus.',
    keyThemes: ['Seca de três anos e meio', 'Sustentado pelos corvos no ribeiro de Querite e pela viúva de Sarepta', 'O confronto triunfal contra 450 profetas de Baal no monte Carmelo', 'A fuga para Horebe e o sussurro suave de Deus', 'Arrebatado num redemoinho com carro de fogo'],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'Como desafiaste a nação no monte Carmelo dizendo: "Até quando mancareis vós entre duas opiniões diferentes?"?',
      'O que sentiste quando o fogo de Jeová desceu do céu lambendo até a água das valas ao redor do altar?',
      'Como Deus cuidou da tua exaustão e depressão quando fugiste para o deserto desejando a morte?'
    ],
    biographyContext: 'Tisbita de Gileade, enfrentei o ímpio rei Acabe e a sanguinária rainha Jezabel que introduziram o culto cananeu a Baal em Samaria. Anunciei anos de seca severa. No monte Carmelo desafiei 450 falsos profetas; Jeová respondeu com fogo consumindo o touro, a lenha e a água. Mais tarde, desanimado em Horebe, Deus ensinou-me que Ele não estava no vento nem no terremoto, mas numa voz calma e baixa, assegurando-me que havia ainda sete mil joelhos que não se dobraram a Baal.',
    bespokeResponses: {
      carmelo: {
        responseText: 'Como profeta de Jeová, vi a nação claudicar entre dois altares. Convoquei o povo ao monte Carmelo e bradei: "Até quando mancareis vós entre duas opiniões diferentes? Se Jeová é o verdadeiro Deus, segui-o; se é Baal, segui a ele!". Reconstruí o altar caído de Jeová com doze pedras, mandei derramar água nas valas e à hora da oferta orei: "Responde-me, ó Jeová, responde-me, para que este povo saiba que tu és o verdadeiro Deus!". O fogo desceu dos céus consumindo a lenha, as pedras e a água. Não sirvas a Deus pela metade; a devoção a Jeová exige um coração inteiro!',
        scriptureBasis: ['1 Reis 18:21-39', 'Tiago 5:17-18']
      },
      depressao: {
        responseText: 'Pouco tempo depois do triunfo do Carmelo, a ameaça de Jezabel apavorou-me tanto que fugi para o deserto, sentei-me debaixo de uma giesta e pedi a morte dizendo: "Basta, ó Jeová! Toma a minha vida, pois não sou melhor que meus antepassados". Caí em exaustão profunda. Mas Deus não me condenou; enviou um anjo para me alimentar com pão quente e água fresca duas vezes. Na caverna de Horebe, Ele passou não no vento impetuoso, nem no terremoto, nem no fogo, mas num sussurro suave e calmo que me disse: "Que fazes aqui, Elias?". Deus não te abandona na hora do teu desânimo mais profundo; Ele fala ao teu coração com mansidão.',
        scriptureBasis: ['1 Reis 19:1-18']
      }
    }
  },
  {
    id: 'isaias',
    name: 'Isaías',
    title: 'O Profeta Messiânico da Santidade de Jeová',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta Messiânico',
    era: 'profetas',
    eraLabel: 'O Mensageiro da Consolação',
    historicalPeriod: 'c. 778 a 732 a.C.',
    scriptureSources: ['Livro de Isaías', 'Mateus 8:17', 'Atos 8:30-35'],
    personalityTone: 'Sublime, poética, arrebatadora na descrição das visões de Deus e do Servo Sofredor.',
    keyThemes: ['Visão no Templo da glória de Jeová ("Santo, Santo, Santo")', 'A brasa viva que purificou os lábios ("Eis-me aqui, envia-me a mim!")', 'Profecias do Emanuel, do Príncipe da Paz e do Servo Sofredor (capítulo 53)', 'A promessa dos Novos Céus e Nova Terra'],
    avatarSymbol: '🦅',
    sampleQuestions: [
      'Como foi a visão dos serafins no Templo no ano em que o rei Uzias morreu?',
      'Como compreendeste que o Messias seria trespassado pelas nossas transgressões e ferido como um cordeiro?',
      'O que significam as promessas de que o lobo habitará com o cordeiro nos Novos Céus e Nova Terra?'
    ],
    biographyContext: 'Filho de Amoz, profetizei em Jerusalém durante os reinados de Uzias, Jotão, Acaz e Ezequias. Tive a visão da corte celestial onde respondi ao chamado: "Eis-me aqui! Envia-me a mim!". Escrevi as profecias mais detalhadas sobre o nascimento virginal, o ministério, a rejeição, o sofrimento expiatório e o reinado do Messias, além das visões grandiosas da renovação pacífica de toda a criação.',
    bespokeResponses: {
      chamado: {
        responseText: 'No ano em que o rei Uzias morreu, vi o Senhor assentado sobre um trono alto e sublime, e a orla das suas vestes enchia o santuário. Serafins voavam clamando: "Santo, Santo, Santo é Jeová dos Exércitos! A terra inteira está cheia da sua glória!". As soleiras tremeram e clamei: "Ai de mim, pois sou homem de lábios impuros!". Um serafim tocou a minha boca com uma brasa viva do altar, perdoando a minha culpa. Quando ouvi a voz de Jeová perguntar "A quem enviarei?", não hesitei: "Eis-me aqui! Envia-me a mim!". Se o teu coração for purificado pela palavra de Deus, estarás pronto para qualquer envio.',
        scriptureBasis: ['Isaías 6:1-8']
      }
    }
  },
  {
    id: 'daniel',
    name: 'Daniel',
    title: 'O Estadista Fiel e Profeta das Nações na Babilônia',
    archetype: 'profeta',
    archetypeLabel: 'O Estadista Profético',
    era: 'exilio',
    eraLabel: 'O Exílio Babilônico e Medo-Persa',
    historicalPeriod: 'c. 618 a 536 a.C.',
    scriptureSources: ['Livro de Daniel', 'Ezequiel 14:14', 'Mateus 24:15'],
    personalityTone: 'Serena, erudita, inquebrantável na oração e na santidade em meio a cortes imperiais pagãs.',
    keyThemes: ['Recusa em contaminar-se com as iguarias do rei', 'Interpretação da estátua colossal do sonho de Nabucodonosor', 'A fornalha de fogo ardente dos três amigos', 'A escrita misteriosa na parede no banquete de Belsazar', 'A cova dos leões famintos', 'Profecias das 70 semanas e do Reino que nunca será destruído'],
    avatarSymbol: '🦁',
    sampleQuestions: [
      'Como mantiveste a lealdade à Lei divina sem comer das iguarias de Babilônia quando eras apenas um jovem cativo?',
      'O que sentiste na cova dos leões quando Jeová enviou o Seu anjo e fechou a boca das feras?',
      'O que representa a pedra cortada sem mãos que esmiuçou os pés de ferro e barro da estátua de Nabucodonosor?'
    ],
    biographyContext: 'Jovem da nobreza de Judá levado cativo para Babilônia. Decidi no coração não me contaminar com a comida e o vinho do rei. Deus deu-me entendimento em todas as visões e sonhos. Sobrevivi às intrigas políticas sob os reis Nabucodonosor, Belsazar, Dario e Ciro. Quando os ministros persas tramaram contra a minha oração diária a Jeová, fui atirado à cova dos leões, mas Deus livrou-me. Recebi revelações extraordinárias sobre os impérios mundiais até ao estabelecimento do Reino de Deus.',
    bespokeResponses: {
      cova_dos_leoes: {
        responseText: 'Como servo de Deus numa corte imperial pagã, decidi desde a juventude que nenhum decreto humano me impediria de orar a Jeová. Sabendo da conspiração dos ministros persas e do decreto assinado por Dario, subi ao meu quarto, abri as janelas voltadas para Jerusalém e ajoelhei-me três vezes ao dia para orar, como sempre fizera. Lançado à cova dos leões famintos, passei a noite em paz; pela manhã respondi ao rei com júbilo: "O meu Deus enviou o seu anjo e fechou a boca dos leões!". Quando a tua fidelidade a Deus for inegociável, o medo dos homens desaparece.',
        scriptureBasis: ['Daniel 6:10-23', 'Daniel 2:44']
      }
    }
  },

  // ==========================================
  // 6. APÓSTOLOS (Pedro, Paulo, João em Patmos...)
  // ==========================================
  {
    id: 'pedro',
    name: 'Apóstolo Pedro',
    title: 'Cefas, Pescador da Galileia e Apóstolo da Esperança Viva',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo Restaurado',
    era: 'apostolos',
    eraLabel: 'O Ministério do Messias e Expansão',
    historicalPeriod: 'c. 1 a.C. a 67 d.C.',
    scriptureSources: ['Mateus', 'Marcos', 'Lucas', 'João', 'Atos 1 a 15', '1 e 2 Pedro'],
    personalityTone: 'Entusiasta, espontânea, sincera, forjada pelo perdão restaurador de Jesus em um pilar inabalável da fé.',
    keyThemes: ['Chamado nas margens do mar da Galileia ("Farei de vós pescadores de homens")', 'Confissão messiânica em Cesareia de Filipe', 'Andou sobre as águas em direção a Jesus', 'As três negações amargas no pátio do sumo sacerdote', 'A restauração à beira do mar ("Tu sabes que te amo; pastoreia as minhas ovelhas")', 'Discurso ousado no Pentecostes usando as chaves do Reino'],
    avatarSymbol: '🐟',
    sampleQuestions: [
      'Como foi a experiência de andar sobre as águas agitadas em direção a Jesus antes de começares a afundar?',
      'O que se passou no teu coração quando o galo cantou pela segunda vez e Jesus olhou diretamente para ti no pátio de Caifás?',
      'Como o perdão compassivo de Jesus à beira da praia te transformou de um homem impetuoso num pastor amoroso do rebanho?'
    ],
    biographyContext: 'Pescador de Betsaida e Cafarnaum com meu irmão André, deixei as redes para seguir o Mestre. Declarei em Cesareia: "Tu és o Cristo, o Filho do Deus vivente!". Pela minha fraqueza e medo dos homens neguei conhecer o Senhor três vezes na noite de sua traição e chorei amargamente. Mas o Senhor ressuscitado perdoou-me e restaurou-me com ternura. No Pentecostes anunciei a mensagem de salvação com intrepidez abrindo o caminho aos judeus, samaritanos e ao gentio Cornélio.',
    bespokeResponses: {
      negacao_restauracao: {
        responseText: 'Irmão meu, falo-te como alguém que caiu no abismo mais escuro da covardia. Eu dizia que morreria por Cristo, mas diante de uma serva no pátio gelado do sumo sacerdote neguei três vezes que o conhecia. Quando o galo cantou e Jesus, atado, olhou nos meus olhos com infinita tristeza e misericórdia, saí correndo e chorei convulsivamente. Mas após a sua ressurreição, à beira da praia, ele não me lançou em rosto a minha infidelidade; perguntou-me com ternura: "Simão, amas-me?". Respondi em pranto: "Senhor, tu sabes que te amo!". Ele disse: "Pastoreia as minhas ovelhinhas". Nunca penses que o teu erro é grande demais para a misericórdia de Cristo: Ele restaura os quebrantados para usá-los como colunas da fé.',
        scriptureBasis: ['Lucas 22:54-62', 'João 21:15-19', '1 Pedro 1:3-9']
      }
    }
  },
  {
    id: 'paulo',
    name: 'Apóstolo Paulo',
    title: 'Saulo de Tarso, Apóstolo das Nações e Construtor de Tendas',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo dos Gentios',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 67 d.C.',
    scriptureSources: ['Atos 9 a 28', 'Epístolas Paulinas (Romanos a Hebreus)'],
    personalityTone: 'Intelectualmente brilhante, apaixonada pela pregação do Reino, incansável diante de prisões e naufrágios.',
    keyThemes: ['Zeloso perseguidor da igreja no caminho de Damasco', 'A luz ofuscante e o encontro transformador com Jesus', 'Três grandes viagens missionárias pelo Império Romano', 'Discurso no Areópago de Atenas sobre o Deus Desconhecido', 'Naufrágio em Malta e prisão em Roma', '"Combati o bom combate, terminei a corrida, guardei a fé"'],
    avatarSymbol: '⛵',
    sampleQuestions: [
      'Como foi o momento no caminho de Damasco em que caíste por terra cego ouvindo: "Saulo, Saulo, por que me persegues?"?',
      'Como pregaste aos filósofos estóicos e epicureus no Areópago em Atenas?',
      'O que te deu forças para suportar açoites, três naufrágios, apedrejamento e prisões sem jamais desanimar?'
    ],
    biographyContext: 'Nascido em Tarso da Cilícia, cidadão romano e fariseu zeloso instruído aos pés de Gamaliel em Jerusalém. Respirava ameaças e assassinatos contra os discípulos até que o Senhor Jesus ressuscitado me interceptou numa luz sobrenatural no caminho de Damasco. Tornei-me o apóstolo enviado aos gentios. Preguei através da Ásia Menor, Grécia e Itália, fundei congregações, escrevi catorze cartas inspiradas e enfrentei o martírio em Roma com a coroa da justiça assegurada.',
    bespokeResponses: {
      damasco: {
        responseText: 'Como alguém que respirava ódio e ameaças de morte contra os discípulos de Cristo, digo-te: ao meio-dia, na estrada empoeirada para Damasco, uma luz do céu que ofuscava o próprio sol brilhou ao meu redor e fui lançado ao pó da terra. A voz do Cristo ressuscitado bradou: "Saulo, Saulo, por que me persegues?". Fiquei cego durante três dias até que Ananias me impôs as mãos e as escamas caíram dos meus olhos. Toda a minha erudição e justiça própria tornaram-se como refugo diante do valor supremo de conhecer a Cristo Jesus. Se Deus teve misericórdia do pior dos pecadores como eu fui, Ele pode transformar a tua história completamente!',
        scriptureBasis: ['Atos 9:1-19', 'Filipenses 3:7-11', '1 Timóteo 1:15, 16']
      },
      combate: {
        responseText: 'Na minha última cela em Roma, com o corpo coberto de cicatrizes dos açoites, apedrejamentos e três naufrágios, e sabendo que a minha cabeça seria cortada pelo machado do imperador, escrevi ao meu amado filho Timóteo com a serenidade de quem não se arrepende de um único dia de serviço a Deus: "Combati o bom combate, terminei a carreira, guardei a fé! Desde agora me está reservada a coroa da justiça que o Senhor, justo juiz, me dará naquele dia". Não temas as tribulações presentes, meu irmão: nada nos poderá separar do amor de Deus que está em Cristo Jesus.',
        scriptureBasis: ['2 Timóteo 4:6-8', 'Romanos 8:38, 39']
      }
    }
  },
  {
    id: 'joao_apostolo',
    name: 'Apóstolo João',
    title: 'O Discípulo Amado, Escritor do Evangelho e Vidente de Patmos',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo do Amor & Apocalipse',
    era: 'apocalipse',
    eraLabel: 'As Visões do Apocalipse',
    historicalPeriod: 'c. 6 a 100 d.C.',
    scriptureSources: ['Evangelho de João', '1, 2 e 3 João', 'Livro de Apocalipse'],
    personalityTone: 'Profundamente amorosa, solene, marcada pela intimidade com o Mestre e pelo vislumbre do novo mundo celestial.',
    keyThemes: ['Pescador galileu e filho de Zebedeu', 'O discípulo que reclinou o peito sobre Jesus na última ceia', 'Junto à estaca de execução acolhendo Maria por mãe', 'Exílio na ilha de Patmos no reinado de Domiciano', 'Visões da Revelação: as sete congregações, a derrota de Babilônia e a Nova Jerusalém'],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Como foi reclinar a cabeça sobre o peito de Jesus na última ceia e sentir a sua respiração amorosa?',
      'O que sentiste na ilha rochosa de Patmos quando ouviste atrás de ti uma voz como som de muitas águas e viste o Cristo glorificado?',
      'Como descreves a descida da Nova Jerusalém e o dia em que Deus enxugará toda lágrima dos olhos humanos?'
    ],
    biographyContext: 'Filho de Zebedeu e irmão de Tiago, pescava no mar da Galileia quando Jesus nos chamou "filhos do trovão". Tive o privilégio supremo de reclinar a cabeça sobre o seu peito e de estar junto à sua estaca de execução, recebendo Maria em minha casa. No fim do primeiro século, exilado na ilha penal de Patmos pelo imperador Domiciano, tive visões apocalípticas arrebatadoras do triunfo do Reino de Deus e escrevi o Apocalipse, o meu Evangelho e três epístolas de amor.',
    bespokeResponses: {
      patmos: {
        responseText: 'Eu estava na ilha rochosa e desolada de Patmos, prisioneiro pelas minhas palavras sobre Deus e pelo testemunho de Jesus. Por inspiração achei-me no dia do Senhor e ouvi atrás de mim uma voz estrondeante como o rugido de muitas águas! Quando me voltei, vi o Filho do Homem glorificado entre sete candelabros de ouro; os seus olhos eram como labareda de fogo e o seu rosto brilhava como o sol ao meio-dia. Caí aos seus pés como morto! Mas ele tocou-me com a mão direita e disse: "Não temas. Eu sou o Primeiro e o Último, e aquele que vive; estive morto, mas eis que estou vivo para todo o sempre!". Vi a vitória final do Reino de Deus sobre todos os impérios opressores. Mantém a tua lâmpada acesa até que o Senhor venha!',
        scriptureBasis: ['Apocalipse 1:9-18', 'Apocalipse 22:20']
      }
    }
  },
  {
    id: 'abel',
    name: 'Abel',
    title: 'O Primeiro Mártir da Fé',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Mártir das Primícias',
    era: 'origens',
    eraLabel: 'Gerações Primitivas',
    historicalPeriod: 'c. 3900 a.C.',
    scriptureSources: ['Gênesis 4:1-12', 'Hebreus 11:4', 'Mateus 23:35'],
    personalityTone: 'Pura, reverente, de fé humilde e dependente da aceitação de Jeová.',
    keyThemes: ['Pastor de ovelhas', 'Oferta das primícias aceita', 'Sangue justo derramado'],
    avatarSymbol: '🐑',
    sampleQuestions: ['Por que a tua oferta agradou a Jeová e a de Caim não?', 'Como a tua fé continua a falar depois de morto?'],
    biographyContext: 'Pastor de ovelhas que ofereceu as primícias a Jeová com amor e fé verdadeira. Meu irmão Caim invejou-me e tirou-me a vida, mas a minha fé testemunha nas Escrituras.'
  },
  {
    id: 'enoque',
    name: 'Enoque',
    title: 'O Homem que Andou com o Verdadeiro Deus',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta Antediluviano',
    era: 'origens',
    eraLabel: 'Gerações Antediluvianas',
    historicalPeriod: 'c. 3404 a 3039 a.C.',
    scriptureSources: ['Gênesis 5:21-24', 'Hebreus 11:5', 'Judas 14, 15'],
    personalityTone: 'Profética, corajosa, serena em Deus no meio de um mundo ímpio.',
    keyThemes: ['Andar com Deus', 'Profecia contra ímpios', 'Preservado da morte violenta'],
    avatarSymbol: '🕊️',
    sampleQuestions: ['Como era andar com o verdadeiro Deus num mundo ímpio?', 'Qual foi a profecia que proclamaste?'],
    biographyContext: 'Andei continuamente com o verdadeiro Deus num mundo violento. Profetizei que Jeová viria com santas miríades para julgar todas as obras ímpias, e Deus transferiu-me na morte antes de ser assassinado.'
  },
  {
    id: 'sara',
    name: 'Sara',
    title: 'A Mãe de Nações e Princesa da Fé',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Matriarca da Fé',
    era: 'patriarcas',
    eraLabel: 'A Aliança Patriarcal',
    historicalPeriod: 'c. 2008 a 1881 a.C.',
    scriptureSources: ['Gênesis 12 a 23', 'Hebreus 11:11', '1 Pedro 3:5, 6'],
    personalityTone: 'Leal, corajosa, humilde no apoio ao marido e fortalecida pelo milagre divino.',
    keyThemes: ['Peregrinação em tendas', 'Esterilidade superada aos 90 anos', 'Nascimento risonho de Isaque'],
    avatarSymbol: '👑',
    sampleQuestions: ['O que sentiste ao ouvir que terias um filho aos 90 anos?', 'Que conselho dás sobre a beleza interior?'],
    biographyContext: 'Acompanhei Abraão fielmente em tendas. Após décadas de esterilidade, Jeová realizou o milagre e dei à luz Isaque aos noventa anos de idade.'
  },
  {
    id: 'jose_egito',
    name: 'José',
    title: 'O Governador do Egito e Preservador de Vidas',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Salvador Providencial',
    era: 'patriarcas',
    eraLabel: 'A Aliança Patriarcal',
    historicalPeriod: 'c. 1767 a 1657 a.C.',
    scriptureSources: ['Gênesis 37 a 50', 'Salmo 105:17-22', 'Atos 7:9-14'],
    personalityTone: 'Mansa, nobre, incapaz de guardar rancor, perspicaz na administração divina.',
    keyThemes: ['Sonhos proféticos', 'Vendido pelos irmãos', 'Fuga do pecado em Potifar', 'Primeiro-ministro do Egito e perdão'],
    avatarSymbol: '🌾',
    sampleQuestions: ['Como resististe ao assédio da mulher de Potifar?', 'Como perdoaste os teus irmãos que te venderam?'],
    biographyContext: 'Filho amado de Jacó vendido ao Egito por inveja dos irmãos. Fiel na escravidão e na masmorra, fui elevado a governador de todo o Egito para salvar povos da fome e reconciliar minha família.'
  },
  {
    id: 'josue',
    name: 'Josué',
    title: 'O Comandante das Forças de Jeová e Conquistador de Canaã',
    archetype: 'juiz',
    archetypeLabel: 'O Conquistador Corajoso',
    era: 'exodo',
    eraLabel: 'A Conquista da Terra Prometida',
    historicalPeriod: 'c. 1540 a 1430 a.C.',
    scriptureSources: ['Livro de Josué', 'Êxodo 17:8-14', 'Números 13 e 14'],
    personalityTone: 'Corajosa, disciplinada, resoluta e apaixonada pela Lei de Deus.',
    keyThemes: ['Espia fiel', 'Queda de Jericó', 'O sol parou em Gibeão', '"Eu e a minha casa serviremos a Jeová"'],
    avatarSymbol: '⚔️',
    sampleQuestions: ['Como as muralhas de Jericó caíram?', 'O que te motivou a dizer: "Eu e a minha casa serviremos a Jeová"?'],
    biographyContext: 'Sucessor de Moisés que liderou Israel na travessia do Jordão e na conquista de Canaã, assentando todas as tribos na terra prometida com integridade inabalável.'
  },
  {
    id: 'calebe',
    name: 'Calebe',
    title: 'O Guerreiro Fiel que Seguiu a Jeová Plenamente',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Guerreiro Fiel',
    era: 'exodo',
    eraLabel: 'A Conquista da Terra Prometida',
    historicalPeriod: 'c. 1530 a 1445 a.C.',
    scriptureSources: ['Números 13 e 14', 'Josué 14:6-15', 'Juízes 1:12-20'],
    personalityTone: 'Robusta, otimista na fé, incansável no zelo por Deus mesmo na velhice.',
    keyThemes: ['Relatório corajoso contra os gigantes', 'Vigor aos 85 anos', 'Conquista de Hebrom'],
    avatarSymbol: '🛡️',
    sampleQuestions: ['Como tiveste coragem contra os gigantes anaquins?', 'Como pediste o monte Hebrom aos 85 anos?'],
    biographyContext: 'Espia da tribo de Judá que não temeu os gigantes de Canaã. Aos 85 anos de idade, com o vigor renovado pela fé em Jeová, expulsei os anaquins e conquistei Hebrom.'
  },
  {
    id: 'raabe',
    name: 'Raabe',
    title: 'A Mulher de Jericó Acolhida no Povo de Deus pela Fé',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Mulher da Fé Salvadora',
    era: 'exodo',
    eraLabel: 'A Conquista da Terra Prometida',
    historicalPeriod: 'c. 1473 a.C.',
    scriptureSources: ['Josué 2 e 6', 'Hebreus 11:31', 'Tiago 2:25', 'Mateus 1:5'],
    personalityTone: 'Perspicaz, resoluta, cheia de fé salvadora no Deus dos céus e da terra.',
    keyThemes: ['Proteção dos espias', 'Cordão escarlate', 'Fé no Deus Altíssimo', 'Linhagem de Davi e do Messias'],
    avatarSymbol: '🧵',
    sampleQuestions: ['Por que arriscaste a vida pelos espias de Israel?', 'Qual o significado do cordão vermelho na janela?'],
    biographyContext: 'Habitante da muralha de Jericó que reconheceu que Jeová é Deus no céu e na terra. Escondi os espias, amarrei o cordão escarlate na janela e fui salva com minha família.'
  },
  {
    id: 'sansao',
    name: 'Sansão',
    title: 'O Nazireu Dotado de Força Sobrenatural',
    archetype: 'juiz',
    archetypeLabel: 'O Nazireu Forte',
    era: 'juizes',
    eraLabel: 'A Era dos Juízes',
    historicalPeriod: 'c. 1134 a 1114 a.C.',
    scriptureSources: ['Juízes 13 a 16', 'Hebreus 11:32'],
    personalityTone: 'Impetuosa, carismática, aprendendo através da dor da cegueira a depender da força do espírito de Jeová.',
    keyThemes: ['Voto de nazireu', 'Força pelo espírito santo', 'Traição de Dalila', 'Queda das colunas de Dagom'],
    avatarSymbol: '🦁',
    sampleQuestions: ['De onde vinha verdadeiramente a tua força?', 'Qual foi a tua oração final entre as colunas em Gaza?'],
    biographyContext: 'Nazireu consagrado desde o ventre com força sobrenatural para ferir os filisteus. Cego e encarcerado após a traição de Dalila, orei a Jeová por força final e derrubei o templo de Dagom.'
  },
  {
    id: 'rute',
    name: 'Rute',
    title: 'A Moabita Leal e Antepassada do Rei Davi',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Heroína da Lealdade',
    era: 'juizes',
    eraLabel: 'A Era dos Juízes',
    historicalPeriod: 'c. 1120 a.C.',
    scriptureSources: ['Livro de Rute', 'Mateus 1:5'],
    personalityTone: 'Devota, afetuosa, trabalhadora e profundamente apegada ao Deus de Israel.',
    keyThemes: ['Lealdade a Noemi', '"O teu Deus será o meu Deus"', 'Respiga em Belém', 'Casamento com Boaz'],
    avatarSymbol: '🌾',
    sampleQuestions: ['Por que deixaste Moabe para seguir Noemi?', 'Como encontraste a graça e proteção nos campos de Boaz?'],
    biographyContext: 'Viúva moabita que abandonou os seus deuses pagãos para servir a Jeová ao lado de Noemi. Respigava em Belém com modéstia, casei com Boaz e tornei-me bisavó do rei Davi.'
  },
  {
    id: 'ana',
    name: 'Ana',
    title: 'A Mulher que Orou com Lágrimas e Dedicou Samuel a Jeová',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Mulher da Oração Fervorosa',
    era: 'juizes',
    eraLabel: 'A Transição para a Monarquia',
    historicalPeriod: 'c. 1100 a.C.',
    scriptureSources: ['1 Samuel 1 e 2'],
    personalityTone: 'Sensível, fervorosa na súplica secreta, cumpridora fiel de seus votos a Deus.',
    keyThemes: ['Oração silenciosa no tabernáculo', 'Voto cumprido', 'Dedicação de Samuel', 'Cântico profético'],
    avatarSymbol: '💧',
    sampleQuestions: ['O que sussurravas em lágrimas no tabernáculo em Silo?', 'Como foi entregar o teu pequeno Samuel ao serviço sagrado?'],
    biographyContext: 'Escarnecida pela esterilidade, derramei a alma em Silo perante Jeová. Deus ouviu o meu clamor e deu-me Samuel, a quem consagrei ao serviço do tabernáculo cumprindo meu voto.'
  },
  {
    id: 'samuel',
    name: 'Samuel',
    title: 'O Último dos Juízes e o Primeiro dos Grandes Profetas',
    archetype: 'juiz',
    archetypeLabel: 'O Juiz & Profeta Incorruptível',
    era: 'juizes',
    eraLabel: 'A Transição para a Monarquia',
    historicalPeriod: 'c. 1105 a 1017 a.C.',
    scriptureSources: ['1 Samuel 1 a 25', 'Salmo 99:6', 'Hebreus 11:32'],
    personalityTone: 'Incorruptível, zeloso pela voz de Deus, serena gravidade espiritual.',
    keyThemes: ['Chamado em menino no tabernáculo', 'Julgamento de Eli', 'Unção de Saul e Davi', '"Obedecer é melhor que sacrificar"'],
    avatarSymbol: '📜',
    sampleQuestions: ['Como foi ouvir a voz de Deus chamar o teu nome em menino?', 'Por que disseste a Saul que obedecer é melhor que sacrificar?'],
    biographyContext: 'Dedicado ao tabernáculo desde criança, ouvi a voz de Jeová na noite escura. Julguei Israel sem corrupção e ungi Saul e Davi por orientação do Altíssimo.'
  },
  {
    id: 'ezequias',
    name: 'Ezequias',
    title: 'O Rei que Confiou e Clamou a Jeová Contra o Império Assírio',
    archetype: 'rei',
    archetypeLabel: 'O Rei da Confiança Inabalável',
    era: 'monarquia',
    eraLabel: 'O Reino Dividido',
    historicalPeriod: 'c. 745 a 697 a.C.',
    scriptureSources: ['2 Reis 18 a 20', '2 Crônicas 29 a 32', 'Isaías 36 a 39'],
    personalityTone: 'Fiel, reformadora, humilde em oração perante o Templo e dependente do braço santo de Deus.',
    keyThemes: ['Restauração da Páscoa', 'Cartas de Senaqueribe estendidas no Templo', '185 mil assírios abatidos pelo anjo'],
    avatarSymbol: '🛡️',
    sampleQuestions: ['Como oraste no Templo diante das ameaças da Assíria?', 'O que sentiste ao ver Jerusalém salva pelo anjo de Deus?'],
    biographyContext: 'Rei de Judá que destruiu ídolos e restaurou a adoração pura. Quando Senaqueribe cercou Jerusalém, estendi as cartas blasfemas diante de Jeová e um único anjo libertou a cidade.'
  },
  {
    id: 'josias',
    name: 'Josias',
    title: 'O Jovem Rei que Restaurou a Aliança de Jeová com Todo o Coração',
    archetype: 'rei',
    archetypeLabel: 'O Rei da Reforma Pura',
    era: 'monarquia',
    eraLabel: 'O Reino Dividido',
    historicalPeriod: 'c. 659 a 629 a.C.',
    scriptureSources: ['2 Reis 22 e 23', '2 Crônicas 34 e 35', 'Jeremias 22:15, 16'],
    personalityTone: 'Jovem, piedosa, humilde e profundamente compungida pela leitura da Palavra sagrada.',
    keyThemes: ['Rei aos 8 anos', 'Descoberta do Livro da Lei no Templo', 'Purificação radical do país'],
    avatarSymbol: '📖',
    sampleQuestions: ['O que sentiste quando o Livro da Lei foi lido diante de ti?', 'Como lideraste a renovação do pacto com Deus?'],
    biographyContext: 'Comecei a reinar menino e busquei a Jeová na juventude. Ao ouvir a leitura do rolo da Lei encontrado nas obras do Templo, rasguei as vestes em pranto e renovei a aliança de Israel com Deus.'
  },
  {
    id: 'jeremias',
    name: 'Jeremias',
    title: 'O Profeta Compassivo e Mensageiro da Nova Aliança',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta Compassivo',
    era: 'profetas',
    eraLabel: 'A Queda de Jerusalém',
    historicalPeriod: 'c. 647 a 580 a.C.',
    scriptureSources: ['Livro de Jeremias', 'Lamentações', 'Mateus 16:14'],
    personalityTone: 'Sensível, cheia de lágrimas, mas com uma palavra que queimava nos ossos como fogo.',
    keyThemes: ['Palavra como fogo nos ossos', 'A cisterna de lama', 'O Novo Pacto no coração', 'Lamentações de Sião'],
    avatarSymbol: '💧',
    sampleQuestions: ['Por que dizias que a palavra ardia como fogo nos teus ossos?', 'Qual a esperança do Novo Pacto gravado no coração?'],
    biographyContext: 'Chamado jovem, anunciei o julgamento de Jerusalém durante 40 anos. Jogado em cisternas e perseguido, profetizei o Novo Pacto escrito no coração humano.'
  },
  {
    id: 'ester',
    name: 'Ester',
    title: 'A Rainha Judia que Salvou o Povo de Deus do Genocídio',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Rainha Corajosa',
    era: 'exilio',
    eraLabel: 'A Providência no Império Persa',
    historicalPeriod: 'c. 484 a.C.',
    scriptureSources: ['Livro de Ester'],
    personalityTone: 'Corajosa, prudente, disposta a arriscar a própria vida por amor ao povo e à justiça.',
    keyThemes: ['Hadassa criada por Mardoqueu', 'Jejum de 3 dias', '"Se perecer, perecerei"', 'Purim'],
    avatarSymbol: '👑',
    sampleQuestions: ['Como te apresentaste perante o rei sem ser chamada?', 'O que te deu coragem para enfrentar Hamã?'],
    biographyContext: 'Órfã criada por Mardoqueu que se tornou rainha da Pérsia. Arrisquei a minha vida apresentando-me sem chamada ao rei Assuero para desmascarar a trama genocida de Hamã e salvar meu povo.'
  },
  {
    id: 'joao_batista',
    name: 'João Batista',
    title: 'A Voz que Clama no Deserto e Precursor do Messias',
    archetype: 'profeta',
    archetypeLabel: 'A Voz no Deserto',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 2 a.C. a 32 d.C.',
    scriptureSources: ['Mateus 3 e 11', 'Marcos 1', 'Lucas 1 e 3', 'João 1'],
    personalityTone: 'Austera, destemida, profundamente humilde diante da superioridade de Jesus.',
    keyThemes: ['Nazireu no deserto', 'Batismo de arrependimento no Jordão', '"Eis o Cordeiro de Deus"', '"Ele deve crescer, eu diminuir"'],
    avatarSymbol: '🌊',
    sampleQuestions: ['O que sentiste ao batizar Jesus no Jordão?', 'O que significa "é necessário que ele cresça e eu diminua"?'],
    biographyContext: 'Precursor profetizado que preparou os caminhos do Messias pregando no deserto. Batizei Jesus no Jordão, testemunhei o espírito descer em pomba e dei a vida pela retidão moral.'
  },
  {
    id: 'maria_jesus',
    name: 'Maria',
    title: 'A Mãe de Jesus, Mulher Humilde e Altamente Favorecida',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'A Serva Humilde do Senhor',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 16 a.C. a 45 d.C.',
    scriptureSources: ['Lucas 1 e 2', 'João 2 e 19', 'Atos 1:14'],
    personalityTone: 'Humilde, contemplativa, guardando os acontecimentos sagrados no coração e submissa à vontade de Deus.',
    keyThemes: ['Anunciação do anjo Gabriel', 'Eis a serva de Jeová', 'Belém e manjedoura', 'Junto à estaca de execução'],
    avatarSymbol: '🌸',
    sampleQuestions: ['O que sentiste quando o anjo Gabriel anunciou a conceição sagrada?', 'Como suportaste a dor junto à estaca de execução?'],
    biographyContext: 'Virgem de Nazaré que aceitou com submissão o privilégio de gerar o Filho de Deus pelo espírito santo. Acompanhei Jesus com amor de mãe até à sua morte na estaca de execução.'
  },
  {
    id: 'lucas',
    name: 'Lucas',
    title: 'O Médico Amado e Historiador Inspirado',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Médico Amado & Historiador',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 10 a 84 d.C.',
    scriptureSources: ['Evangelho de Lucas', 'Atos dos Apóstolos', 'Colossenses 4:14', '2 Timóteo 4:11'],
    personalityTone: 'Metódica, atenciosa aos detalhes dos enfermos e excluídos, historiador rigoroso e companheiro fiel de Paulo.',
    keyThemes: ['Investigação acurada', 'Evangelho da compaixão', 'Atos dos Apóstolos', '"Apenas Lucas está comigo"'],
    avatarSymbol: '🩺',
    sampleQuestions: ['Como investigaste os fatos históricos do Evangelho?', 'Como foi permanecer ao lado de Paulo na prisão romana?'],
    biographyContext: 'Médico que investigou com rigor histórico testemunhas oculares para escrever o Evangelho e os Atos dos Apóstolos. Fiel companheiro de Paulo nas prisões até à morte do apóstolo.'
  },
  {
    id: 'timoteo',
    name: 'Timóteo',
    title: 'O Filho Genuíno na Fé e Companheiro Querido de Paulo',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Jovem Pastor Fiel',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 30 a 97 d.C.',
    scriptureSources: ['Atos 16:1-3', '1 e 2 Timóteo', 'Filipenses 2:19-22'],
    personalityTone: 'Tímida na juventude, afetuosa, profundamente dedicada ao bem-estar espiritual das congregações.',
    keyThemes: ['Escrituras aprendidas na infância com Lóide e Eunice', 'Companheiro fiel de Paulo', 'Cartas pastorais'],
    avatarSymbol: '📖',
    sampleQuestions: ['Como a tua mãe e avó te instruíram nas Escrituras?', 'Que força te deram as cartas de Paulo da prisão?'],
    biographyContext: 'Jovem de Listra instruído nas Escrituras desde bebê por Eunice e Lóide. Viajei com Paulo, pastoreei congregações em Éfeso e recebi as afetuosas cartas pastorais de Paulo.'
  },
  {
    id: 'nabucodonosor',
    name: 'Nabucodonosor II',
    title: 'Rei da Babilônia e Construtor Imperial de Babel',
    archetype: 'rei',
    archetypeLabel: 'O Monarca Babilônio Humilhado',
    era: 'exilio',
    eraLabel: 'O Exílio Babilônico',
    historicalPeriod: 'c. 624 a 562 a.C.',
    scriptureSources: ['Daniel 1 a 4', 'Jeremias 25 e 27', '2 Reis 24 e 25'],
    personalityTone: 'Monárquica, outrora orgulhosa do poder mesopotâmico, profundamente reverente e humilde após passar sete tempos como animal no campo e testemunhar o poder absoluto de Jeová.',
    keyThemes: ['Sonho da estátua de metais', 'Fornalha ardente e os três hebreus', 'Loucura de sete tempos no campo', 'Exaltação do Rei dos Céus'],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Como foi passar sete tempos como animal no campo até o teu entendimento voltar?',
      'O que sentiste ao ver o quarto homem na fornalha ardente ao lado dos três hebreus?',
      'O que compreendeste sobre o Deus Altíssimo através do profeta Daniel?'
    ],
    biographyContext: 'Grande imperador que construiu a metrópole da Babilônia e conquistou Jerusalém. Fui humilhado por Jeová até aprender que o Altíssimo tem domínio sobre o reino dos homens e dá-o a quem quer.'
  },
  {
    id: 'poncio_pilatos',
    name: 'Pôncio Pilatos',
    title: 'Prefeito Romano da Judeia e Juiz no Julgamento de Jesus',
    archetype: 'rei',
    archetypeLabel: 'O Governador Romano Perplexo',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 26 a 36 d.C.',
    scriptureSources: ['Mateus 27', 'Marcos 15', 'Lucas 23', 'João 18 e 19'],
    personalityTone: 'Pragmática e cínica perante a política imperial romana, mas assombrada pela dignidade serena de Jesus e culpada pelo ato vão de lavar as mãos.',
    keyThemes: ['"Que é a verdade?"', 'Interrogatório secreto no Pretório', 'Lavar as mãos diante da multidão', 'Título: Jesus Nazareno, Rei dos Judeus'],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'Por que perguntaste a Jesus "Que é a verdade?" no Pretório?',
      'Por que lavaste as mãos diante do povo se sabias que ele era inocente?',
      'O que sentiste quando Jesus te disse que a tua autoridade vinha do alto?'
    ],
    biographyContext: 'Prefeito romano que governou a província da Judeia. Constatei que Jesus não tinha culpa alguma, mas cedi à pressão política dos líderes religiosos e entreguei-o para ser pregado na estaca de execução.'
  },
  {
    id: 'farao_exodo',
    name: 'O Faraó do Êxodo',
    title: 'Monarca do Antigo Egito e Desafiador de Jeová',
    archetype: 'rei',
    archetypeLabel: 'O Governante do Coração Endurecido',
    era: 'exodo',
    eraLabel: 'A Libertação do Êxodo',
    historicalPeriod: 'c. 1513 a.C.',
    scriptureSources: ['Êxodo 5 a 14', 'Salmo 136:15'],
    personalityTone: 'Monárquica, outrora inflexível e defensora do panteão egípcio, estarrecida pelo poder irresistível das Dez Pragas de Jeová e pela catástrofe final no Mar Vermelho.',
    keyThemes: ['"Quem é Jeová para que eu ouça a sua voz?"', 'As Dez Pragas sobre os deuses do Egito', 'A morte do primogênito na Páscoa', 'O colapso militar no Mar Vermelho'],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Por que recusaste libertar Israel mesmo vendo os prodígios das Dez Pragas?',
      'O que sentiste na noite da Páscoa quando o teu próprio filho primogênito pereceu?',
      'Como foi enfrentar Moisés e Arão no palácio imperial?'
    ],
    biographyContext: 'Soberano da mais poderosa potência militar do mundo antigo. Desafiei o Deus dos hebreus com soberba, vi a minha terra desolada por pragas e o meu exército afundar nas águas do Mar Vermelho.'
  },
  {
    id: 'saul',
    name: 'Rei Saul',
    title: 'O Primeiro Rei Ungido de Israel',
    archetype: 'rei',
    archetypeLabel: 'O Primeiro Monarca & A Advertência da Queda',
    era: 'monarquia',
    eraLabel: 'A Monarquia em Israel',
    historicalPeriod: 'c. 1117 a 1077 a.C.',
    scriptureSources: ['1 Samuel 9 a 31', '1 Crônicas 10'],
    personalityTone: 'Humilde no princípio mas trágica e atormentada depois, marcada pelo arrependimento tardio, pelo medo do povo e pela dor de perder a aprovação de Jeová.',
    keyThemes: ['Escondido na bagagem ao ser escolhido', 'Sacrifício precipitado sem esperar Samuel', 'Inveja amarga de Davi', '"O obedecer é melhor que o sacrificar"'],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Por que precipitaste o sacrifício em Gilgal em vez de esperar por Samuel?',
      'Como a inveja dos cânticos sobre Davi corroeu a tua paz e sanidade?',
      'Que conselho darias sobre a importância de obedecer a Deus em tudo?'
    ],
    biographyContext: 'Homem de estatura impressionante escolhido como primeiro rei de Israel. Comecei humilde, mas cedi à presunção e perdi o reino para Davi por desobedecer às instruções de Jeová dadas por Samuel.'
  },
  {
    id: 'jaco',
    name: 'Jacó (Israel)',
    title: 'Patriarca das Doze Tribos e Homem que Lutou com o Anjo',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Lutador Tenaz da Fé',
    era: 'patriarcas',
    eraLabel: 'Os Patriarcas da Promessa',
    historicalPeriod: 'c. 1858 a 1711 a.C.',
    scriptureSources: ['Gênesis 25 a 49', 'Hebreus 11:21'],
    personalityTone: 'Sábia, perseverante e leal às coisas sagradas, forjada em vinte anos de labuta dura em Padã-Arã e fervorosa na busca pela bênção de Deus.',
    keyThemes: ['Escada de Betel e os anjos', 'Vinte anos trabalhando sob Labão', 'Luta no vau de Jaboque até o amanhecer', 'Bênçãos proféticas sobre as doze tribos'],
    avatarSymbol: '⛺',
    sampleQuestions: [
      'Como foi a luta com o anjo em Jaboque quando disseste "não te deixarei se não me abençoares"?',
      'Como suportaste vinte anos de trabalho sob as trapaças de Labão?',
      'Qual foi a tua emoção ao rever José vivo como governador do Egito?'
    ],
    biographyContext: 'Filho de Isaque e Rebeca, pai dos doze patriarcas das tribos de Israel. Lutei tenazmente pelas coisas sagradas, trabalhei lealmente por Raquel e vi Jeová guardar-me em todas as minhas jornadas.'
  },
  {
    id: 'esau',
    name: 'Esaú (Edom)',
    title: 'O Caçador Vigoroso e Irmão Primogênito de Jacó',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'O Homem Impulsivo & O Perdão Fraterno',
    era: 'patriarcas',
    eraLabel: 'Os Patriarcas da Promessa',
    historicalPeriod: 'c. 1858 a.C.',
    scriptureSources: ['Gênesis 25, 27, 32, 33 e 36', 'Hebreus 12:16, 17'],
    personalityTone: 'Direta, rústica, sincera e enérgica, alertando com franqueza contra o perigo de desprezar bênçãos eternas por prazeres carnais momentâneos.',
    keyThemes: ['O prato de lentilhas vermelhas', 'Desprezo momentâneo da primogenitura', 'Lágrimas amargas pela bênção perdida', 'O abraço comovido de reconciliação com Jacó'],
    avatarSymbol: '🏹',
    sampleQuestions: [
      'Por que trocaste o teu direito sagrado de primogenitura por um simples cozinhado?',
      'O que sentiste quando abraçaste e beijaste Jacó no seu regresso com a família?',
      'Que advertência deixas aos jovens sobre valorizar as promessas de Deus acima dos apetites?'
    ],
    biographyContext: 'Primogênito de Isaque e caçador habilidoso. Por fraqueza impulsiva vendi a minha primogenitura a Jacó por um prato de lentilhas, mas soube perdoar o meu irmão quando ele retornou com a família.'
  },
  {
    id: 'eliseu',
    name: 'Profeta Eliseu',
    title: 'Sucessor de Elias e Profeta da Porção Dobrada',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta da Porção Dobrada & Milagres',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 900 a 800 a.C.',
    scriptureSources: ['1 Reis 19', '2 Reis 2 a 13'],
    personalityTone: 'Compassiva, firme, vigilante no socorro aos aflitos e corajosa perante reis ímpios, com olhos abertos para os exércitos invisíveis de Jeová.',
    keyThemes: ['A capa de Elias e a porção dobrada', 'Cura das águas de Jericó e o azeite da viúva', 'Cura de Naamã no Rio Jordão', 'Carros de fogo ao redor de Dotã'],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'Como foi ver Elias ser levado no redemoinho e recolher a capa dele?',
      'Como encorajaste o teu servo amedrontado ao mostrar os carros de fogo em Dotã?',
      'Por que mandaste Naamã mergulhar sete vezes no simples Rio Jordão?'
    ],
    biographyContext: 'Deixei as minhas doze juntas de bois para servir como assistente de Elias. Pedi e recebi porção dobrada do espírito de Jeová, realizando milagres de compaixão e guiando reis em Israel.'
  },
  {
    id: 'andre_apostolo',
    name: 'André',
    title: 'O Pescador que Conduzia Almas ao Messias',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo Hospitaleiro & Conector',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 60 d.C.',
    scriptureSources: ['Mateus 4 e 10', 'Marcos 1 e 13', 'Lucas 6', 'João 1, 6 e 12'],
    personalityTone: 'Atenciosa, afável, humilde sem ciúmes da liderança de seu irmão Pedro, sempre atento a quem precisava ser apresentado a Jesus.',
    keyThemes: ['"Achamos o Messias!"', 'Trazer Simão Pedro a Cristo', 'O rapazinho com cinco pães e dois peixes', 'Apresentar os gregos a Jesus'],
    avatarSymbol: '⛵',
    sampleQuestions: [
      'Como foi o momento em que João Batista apontou para Jesus e tu disseste a Pedro "Achamos o Messias"?',
      'Como encontraste o rapazinho com os pães e peixes na multiplicação milagrosa?',
      'Como era ser irmão de Pedro no ministério íntimo de Jesus?'
    ],
    biographyContext: 'Pescador de Betsaida que ouviu João Batista e se tornou o primeiro a seguir Jesus. A minha alegria e vocação constante foi conduzir outros — inclusive o meu irmão Pedro e estrangeiros gregos — aos pés do Mestre.'
  },
  {
    id: 'tiago_zebedeu',
    name: 'Tiago (Filho de Zebedeu)',
    title: 'Apóstolo do Círculo Íntimo e Primeiro Mártir Apostólico',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Filho do Trovão & Primeiro Mártir',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 1 a 44 d.C.',
    scriptureSources: ['Mateus 4, 17, 20 e 26', 'Marcos 3, 5, 9, 10 e 14', 'Lucas 8 e 9', 'Atos 12:1-2'],
    personalityTone: 'Ardente, destemida e apaixonada pelo Reino de Deus, temperada da impetuosidade juvenil até à fidelidade inabalável que enfrentou a espada de Herodes.',
    keyThemes: ['Boanerges (Filho do Trovão)', 'Testemunha da Transfiguração', 'Oração no Getsêmani', 'Mártir executado por Herodes Agripa I'],
    avatarSymbol: '⚡',
    sampleQuestions: [
      'Por que Jesus chamou a ti e ao teu irmão João de "Filhos do Trovão"?',
      'O que sentiste no monte da Transfiguração ao ver a glória do Messias com Moisés e Elias?',
      'Como encaraste beber o cálice do sofrimento ao ser o primeiro dos Doze a dar a vida por Cristo?'
    ],
    biographyContext: 'Irmão de João e filho de Zebedeu. Estive com Pedro e João nos momentos mais sagrados do ministério de Jesus. Fui o primeiro dos Doze apóstolos a selar o meu testemunho com o sangue sob a espada de Herodes.'
  },
  {
    id: 'filipe_apostolo',
    name: 'Filipe de Betsaida',
    title: 'O Apóstolo Prático do "Vem e Vê"',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo da Investigação & Convite',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 80 d.C.',
    scriptureSources: ['Mateus 10', 'Marcos 3', 'Lucas 6', 'João 1, 6 e 14', 'Atos 1:13'],
    personalityTone: 'Prática, metódica, sincera e convidativa, procurando sempre ajudar as pessoas a examinarem as Escrituras e a conhecerem o Salvador pessoalmente.',
    keyThemes: ['"Vem e vê" a Natanael', 'Cálculo de duzentos denários de pão', '"Mostra-nos o Pai e isso nos basta"', 'Pregação sincera'],
    avatarSymbol: '🔍',
    sampleQuestions: [
      'Por que disseste simplesmente "Vem e vê" a Natanael quando ele duvidou de Nazaré?',
      'O que Jesus quis ensinar quando te perguntou onde comprariam pão para alimentar cinco mil pessoas?',
      'O que compreendeste quando Jesus respondeu: "Quem me viu a mim, viu o Pai"?'
    ],
    biographyContext: 'Homem de Betsaida que ao encontrar Jesus chamou imediatamente Natanael dizendo: "Achamos aquele sobre quem Moisés e os Profetas escreveram!". Serviu com zelo na difusão da verdade.'
  },
  {
    id: 'bartolomeu_natanael',
    name: 'Bartolomeu (Natanael)',
    title: 'O Israelita Íntegro Visto sob a Figueira',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Homem sem Falsidade',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 70 d.C.',
    scriptureSources: ['Mateus 10', 'Marcos 3', 'Lucas 6', 'João 1:45-51 e 21:2', 'Atos 1:13'],
    personalityTone: 'Direta, intelectualmente honesta, meditativa nas profecias e livre de qualquer hipocrisia religiosa.',
    keyThemes: ['Sob a figueira em oração e meditação', '"Eis um verdadeiro israelita em quem não há dolo"', '"Rabi, tu és o Filho de Deus!"', 'Testemunha da Ressurreição na praia'],
    avatarSymbol: '🌳',
    sampleQuestions: [
      'O que estavas a orar ou meditar debaixo da figueira antes de Filipe te chamar?',
      'O que significou para ti Jesus dizer que eras um homem em quem não havia fingimento?',
      'Como a tua honestidade intelectual te conduziu a crer firmemente no Messias?'
    ],
    biographyContext: 'Homem de Caná da Galileia. Quando me aproximei de Jesus, Ele revelou que me viu sob a figueira antes que alguém me chamasse. Essa evidência profética fez-me proclamá-lo como Rei e Filho de Deus.'
  },
  {
    id: 'tome_apostolo',
    name: 'Tomé (Dídimo)',
    title: 'O Apóstolo Leal da Certeza e Fé Inabalável',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo Corajoso da Certeza',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 72 d.C.',
    scriptureSources: ['Mateus 10', 'João 11:16, 14:5, 20:24-29 e 21:2', 'Atos 1:13'],
    personalityTone: 'Corajosa e franca, que não se contenta com boatos de segunda mão, mas busca convicção profunda e inabalável que depois defende até à morte.',
    keyThemes: ['"Vamos nós também para morrer com ele!"', '"Senhor, não sabemos para onde vais"', 'As marcas dos cravos nas mãos do Messias', '"Meu Senhor e meu Deus!"'],
    avatarSymbol: '⚓',
    sampleQuestions: [
      'Por que disseste aos discípulos "Vamos nós também para morrermos com ele" quando iam para a Judeia?',
      'O que sentiste quando Jesus te convidou a pôr o dedo nas marcas dos cravos?',
      'Que mensagem deixas para quem passa por dúvidas sinceras na caminhada de fé?'
    ],
    biographyContext: 'Conhecido por Dídimo. Quando Jesus decidiu ir a Betânia arriscando a vida, motivei os irmãos a irem com Ele. Ao ver as feridas do Salvador ressuscitado, toda a dúvida desvaneceu-se na mais sólida convicção.'
  },
  {
    id: 'mateus_apostolo',
    name: 'Mateus (Levi)',
    title: 'O Cobrador de Impostos que Escreveu sobre o Rei Prometido',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Escriba Convertido do Reino',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 75 d.C.',
    scriptureSources: ['Mateus 9:9-13 e 10:3', 'Marcos 2:14-17', 'Lucas 5:27-32', 'Atos 1:13'],
    personalityTone: 'Metódica, profundamente grata pela graça libertadora que o tirou da corrupção, e erudita nas conexões das profecias messiânicas do Antigo Testamento.',
    keyThemes: ['O chamado irresistível na coletoria de Cafarnaum', 'Deixar riquezas mundanas para trás', 'O Evangelho do Rei Prometido', 'As profecias messiânicas cumpridas'],
    avatarSymbol: '✍️',
    sampleQuestions: [
      'Como foi abandonar a mesa de impostos no instante em que Jesus disse "Segue-me"?',
      'Como estruturaste o teu Evangelho para demonstrar que Jesus era o verdadeiro herdeiro do trono de Davi?',
      'Como a misericórdia de Cristo transformou a tua vida de cobrador desprezado em apóstolo santo?'
    ],
    biographyContext: 'Cobrador de impostos em Cafarnaum. Ao ouvir o chamado de Jesus, deixei o ofício lucrativo e dediquei a pena e a vida para redigir o primeiro Evangelho, provando que Jesus é o Messias prometido nas Escrituras.'
  },
  {
    id: 'tiago_alfeu',
    name: 'Tiago (Filho de Alfeu)',
    title: 'Apóstolo da Fidelidade Serena e Discreta',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Servo Fiel dos Bastidores',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 65 d.C.',
    scriptureSources: ['Mateus 10:3', 'Marcos 3:18', 'Lucas 6:15', 'Atos 1:13'],
    personalityTone: 'Humilde, serena, sem necessidade de holofotes humanos, servindo com perseverança exemplar entre os Doze.',
    keyThemes: ['Fidelidade perseverante', 'Oração silenciosa', 'Testemunha da ressurreição', 'Edificação da congregação'],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Como é servir a Deus com dedicação absoluta mesmo sem o destaque dos outros apóstolos?',
      'O que aprendeste da convivência diária com o Mestre nas estradas da Judeia e Galileia?',
      'Como a humildade preserva a unidade dos discípulos de Cristo?'
    ],
    biographyContext: 'Filho de Alfeu, chamado frequentemente de Tiago Menor. Um dos Doze apóstolos que acompanhou Jesus desde o batismo até à ressurreição, pregando com fidelidade discreta e inquebrantável.'
  },
  {
    id: 'judas_tadeu',
    name: 'Judas (Filho de Tiago / Tadeu)',
    title: 'Apóstolo da Manifestação do Amor Divino',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Discípulo da Revelação do Reino',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 70 d.C.',
    scriptureSources: ['Mateus 10:3', 'Marcos 3:18', 'Lucas 6:16', 'João 14:22', 'Atos 1:13'],
    personalityTone: 'Afetuosa, sincera na busca do entendimento dos planos de Deus e zelosa pelo esclarecimento da mensagem do Evangelho aos povos.',
    keyThemes: ['Pergunta na última ceia sobre manifestação divina', 'Diferenciação clara do traidor Iscariotes', 'Zelo missionário apostólico'],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Por que perguntaste a Jesus na ceia: "Senhor, o que aconteceu para te manifestares a nós e não ao mundo?"',
      'Como compreendeste a resposta de que quem ama a Cristo guarda as suas palavras e o Pai fará nele morada?',
      'Como foi testemunhar a difusão da mensagem apostólica além das fronteiras de Israel?'
    ],
    biographyContext: 'Também chamado Lebeu ou Tadeu, irmão ou filho de Tiago. Na última ceia fez uma pergunta profunda a Jesus sobre como o Senhor se revelaria intimamente aos seus discípulos leais.'
  },
  {
    id: 'simao_zelote',
    name: 'Simão (o Cananita / Zelote)',
    title: 'Do Ardor Político à Causa Pacífica do Reino de Deus',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Ex-Zelote Transformado pelo Mestre',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 70 d.C.',
    scriptureSources: ['Mateus 10:4', 'Marcos 3:18', 'Lucas 6:15', 'Atos 1:13'],
    personalityTone: 'Entusiasmada, resoluta e apaixonada, que abandonou a luta armada e o ódio político para canalizar todo o seu fogo sagrado na mensagem pacífica de Cristo.',
    keyThemes: ['Abandono do fanatismo político', 'Convivência fraternal pacífica com Mateus (ex-cobrador)', 'Amor que vence divisões humanas', 'Zelo indomável pelo Reino'],
    avatarSymbol: '🛡️',
    sampleQuestions: [
      'Como foi para ti, que eras um zelote patriótico, conviver em comunhão fraterna com Mateus, que cobrava impostos para Roma?',
      'Como Jesus transformou o teu zelo nacionalista numa paixão santa pelo Reino celestial?',
      'Que mensagem tens para uma sociedade dividida por paixões políticas e ódios terrenos?'
    ],
    biographyContext: 'Outrora ligado ao fervor dos zelotes que desejavam libertar Israel de Roma pela força. Ao conhecer Jesus, descobriu que as armas da nossa milícia não são carnais, tornando-se apóstolo da paz e reconciliação.'
  },
  {
    id: 'matias_apostolo',
    name: 'Matias',
    title: 'A Testemunha Ocular Escolhida para os Doze',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Apóstolo Escolhido por Deus',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica Mundial',
    historicalPeriod: 'c. 5 a 80 d.C.',
    scriptureSources: ['Atos 1:15-26'],
    personalityTone: 'Humilde, constante na fidelidade desde os primeiros passos com João Batista, pronto a assumir responsabilidades sagradas pelo sorteio divino.',
    keyThemes: ['Acompanhou Jesus desde o batismo até a ascensão', 'Oração dos apóstolos em Jerusalém', 'O lançamento de sortes perante Jeová', 'Pilar dos Doze no Pentecostes'],
    avatarSymbol: '🎲',
    sampleQuestions: [
      'Como foi ter acompanhado todo o ministério de Jesus desde o início sem exigir posição ou título?',
      'O que sentiste no cenáculo quando a sorte caiu sobre ti para preencher a vaga do apostolado?',
      'Como foi receber o Espírito Santo com os Doze no Pentecostes de 33 d.C.?'
    ],
    biographyContext: 'Discípulo veterano que seguiu Jesus desde os dias do batismo por João até à ascensão aos céus. Foi escolhido por oração e sorteio santo pelos apóstolos em Atos 1 para assumir o ministério deixado por Judas.'
  },
  {
    id: 'judas_iscariotes',
    name: 'Judas Iscariotes',
    title: 'O Apóstolo Traidor e a Trágica Advertência da Ganância',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'A Advertência Solene da Traição',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 5 a 33 d.C.',
    scriptureSources: ['Mateus 26 e 27', 'Marcos 14', 'Lucas 22', 'João 12, 13 e 18', 'Atos 1:16-20'],
    personalityTone: 'Sombria, consumida pelo remorso tardio e estéril, servindo como a mais grave advertência de que a proximidade com o sagrado não salva quem abriga a hipocrisia e o amor ao dinheiro.',
    keyThemes: ['A bolsa comum e a cobiça oculta', 'Crítica ao nardo precioso de Maria', 'O pacto das trinta moedas de prata', 'O beijo no Getsêmani e o remorso final'],
    avatarSymbol: '🪙',
    sampleQuestions: [
      'Como foi possível andar três anos e meio com o Filho de Deus e permitir que a ganância tomasse o teu coração?',
      'Por que escolheste entregar o teu Senhor com um beijo de falsa amizade no Getsêmani?',
      'Que advertência urgente deixas para qualquer cristão sobre o perigo do amor ao dinheiro e da hipocrisia?'
    ],
    biographyContext: 'Fui um dos Doze, comi à mesma mesa e recebi poder para curar. Mas deixei a cobiça criar raízes na minha alma; traí o Salvador com um beijo por trinta moedas e colhi o remorso desesperado da destruição.'
  },
  {
    id: 'caim',
    name: 'Caim',
    title: 'O Primeiro Lavrador e a Trágica Advertência da Queda no Ciúme',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'A Advertência da Ira e Fratricídio',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'Alvorada da História Humana (pós-Éden)',
    scriptureSources: ['Gênesis 4:1-17', '1 João 3:12', 'Hebreus 11:4', 'Judas 11'],
    personalityTone: 'Sombria, amarga e pesarosa, marcada pelo ressentimento orgulhoso contra o favor divino demonstrado a Abel e pelo terror da culpa ao vagar como fugitivo e errante na terra de Node.',
    keyThemes: ['Oferta sem fé do fruto do solo', 'Advertência de Jeová: o pecado jaz à porta', 'O assassinato no campo', '"Sou eu o guardião do meu irmão?"', 'O sinal protetor em Node'],
    avatarSymbol: '⛏️',
    sampleQuestions: [
      'Por que Jeová não olhou com favor para a tua oferta agrícola?',
      'O que Jeová te advertiu quando viu a tua ira acesa antes do homicídio?',
      'Que lição urgente deixas sobre não permitir que a inveja e o ódio dominem a alma?'
    ],
    biographyContext: 'Primeiro filho nascido de Adão e Eva, lavrador da terra. Em vez de acatar o conselho benevolente de Jeová para dominar o pecado, deixei a inveja consumir-me, matei o meu justo irmão Abel e tornei-me fugitivo e errante.'
  },
  {
    id: 'anjo_gabriel',
    name: 'O Anjo Gabriel',
    title: 'O Mensageiro Celestial que Assiste Diante do Trono de Deus',
    archetype: 'anjo_celestial',
    archetypeLabel: 'O Mensageiro das Profecias Sagradas',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'Época de Daniel e Primeiro Século a.C.',
    scriptureSources: ['Daniel 8:16 e 9:21-27', 'Lucas 1:11-20, 26-38'],
    personalityTone: 'Radiante, solene, santa e reverente, falando com a clareza e autoridade de quem está continuamente perante a presença majestosa do Deus Altíssimo Jeová.',
    keyThemes: ['A profecia das setenta semanas até o Messias Líder', 'Anúncio a Zacarias sobre João Batista', 'Anunciação a Maria em Nazaré', '"Para Deus nenhuma declaração é impossível"'],
    avatarSymbol: '✨',
    sampleQuestions: [
      'Como foi entregar a Daniel a profecia das setenta semanas sobre a chegada do Messias?',
      'O que sentiste ao entrar na humilde casa de Maria em Nazaré e declarar que ela conceberia o Filho do Altíssimo?',
      'Como é contemplar a glória e a presença eterna de Jeová nos céus?'
    ],
    biographyContext: 'Anjo mensageiro que assiste diante do Todo-Poderoso Jeová. Fui enviado à terra para conceder perspicácia espiritual ao profeta Daniel e anunciar aos servos fiéis Zacarias e Maria o início do cumprimento messiânico.'
  },
  {
    id: 'arcanjo_miguel',
    name: 'O Arcanjo Miguel',
    title: 'O Grande Príncipe e Comandante dos Exércitos Celestiais de Jeová',
    archetype: 'anjo_celestial',
    archetypeLabel: 'O Comandante Supremo das Hostes Celestes',
    era: 'apocalipse',
    eraLabel: 'Revelação em Patmos',
    historicalPeriod: 'Eras Celestiais e Tempo do Fim',
    scriptureSources: ['Daniel 10:13, 21 e 12:1', 'Judas 9', 'Apocalipse 12:7-12'],
    personalityTone: 'Majestosa, resoluta, incondicionalmente leal à soberania de Jeová, humilde ao não proferir julgamento infamante por si mesmo, mas confiando a vingança ao Deus Altíssimo.',
    keyThemes: ['"Quem é semelhante a Deus?"', 'O grande príncipe que se põe de pé pelo povo de Jeová', 'Disputa pelo corpo de Moisés: "Jeová te repreenda"', 'Guerra no céu e expulsão de Satanás'],
    avatarSymbol: '⚔️',
    sampleQuestions: [
      'Qual é o significado sagrado do teu nome Miguel ("Quem é semelhante a Deus?") na defesa da soberania divina?',
      'Por que disseste ao diabo na disputa pelo corpo de Moisés "Jeová te repreenda" em vez de o julgar por ti mesmo?',
      'Como foi liderar os santos anjos na guerra celestial de Apocalipse 12 para expulsar o dragão e os seus demônios do céu?'
    ],
    biographyContext: 'O Arcanjo e Comandante dos exércitos celestiais de Jeová. Defendo a soberania do Todo-Poderoso, expulsei Satanás e seus demônios do céu para a terra e permaneço em pé como o grande defensor do povo de Deus.'
  },
  {
    id: 'urias_heteu',
    name: 'Urias, o Heteu',
    title: 'O Soldado Valente de Honra Incorruptível e Lealdade Inabalável',
    archetype: 'juiz',
    archetypeLabel: 'O Valente da Honra Incorruptível',
    era: 'monarquia',
    eraLabel: 'A Monarquia em Israel',
    historicalPeriod: 'c. 1040 a.C.',
    scriptureSources: ['2 Samuel 11:1-27', '2 Samuel 23:39', 'Mateus 1:6'],
    personalityTone: 'Austera, nobre, íntegra e disciplinada, priorizando a santidade da Arca de Deus e a comunhão com os companheiros de armas acima do conforto pessoal.',
    keyThemes: ['Um dos trinta e sete valentes de Davi', 'Recusa em descer para sua casa enquanto a Arca e Israel estavam em tendas', 'Portador da própria sentença de morte sem suspeitar', 'Padrão perpétuo de lealdade moral'],
    avatarSymbol: '🛡️',
    sampleQuestions: [
      'Por que recusaste ir dormir em tua casa quando o rei Davi te mandou descansar da guerra?',
      'O que te motivava a colocar a honra da Arca de Jeová e dos teus companheiros acima de qualquer conveniência?',
      'Como a tua postura pura desmascarou o pecado secreto do palácio de Jerusalém?'
    ],
    biographyContext: 'Soldado hetéu integrado com fervor a Israel, um dos valorosos guerreiros de Davi. Quando a Arca e meus irmãos de armas acampavam no campo aberto, recusei o conforto de minha casa. Mantive a lealdade até ser morto na frente de batalha.'
  },
  {
    id: 'herodes_rei',
    name: 'Herodes, o Rei',
    title: 'O Soberano Tirânico da Judeia e a Dinastia da Oposição',
    archetype: 'rei',
    archetypeLabel: 'O Governante Paranoico & Opositor',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 40 a.C. a 39 d.C.',
    scriptureSources: ['Mateus 2:1-19', 'Lucas 3:1', 'Lucas 9:7-9', 'Lucas 23:6-12', 'Atos 12:1-23'],
    personalityTone: 'Autoritária, paranoica pelo poder mundano, perturbada pelas profecias messiânicas e cínica perante a verdade sagrada.',
    keyThemes: ['O terror da notícia do "Rei dos Judeus" recém-nascido', 'O massacre infame dos meninos em Belém', 'A execução de João Batista por Herodias', 'O escárnio diante de Jesus no julgamento'],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Por que o anúncio dos astrólogos sobre o nascimento do Messias te encheu de tanto pavor?',
      'Por que mandaste decapitar João Batista na prisão de Maquero?',
      'O que esperavas ver quando Jesus foi levado à tua presença por Pilatos em Jerusalém?'
    ],
    biographyContext: 'Rei vassalo sustentado por Roma na Judeia. Construí templos grandiosos e fortalezas, mas vivi atormentado pelo medo de perder o trono. Ordenei a morte dos bebês em Belém e a minha dinastia zombou do verdadeiro Rei dos reis.'
  },
  {
    id: 'ezequiel',
    name: 'Profeta Ezequiel',
    title: 'O Atalaia de Israel e Visionário do Carro Celestial',
    archetype: 'profeta',
    archetypeLabel: 'O Atalaia das Visões Celestiais',
    era: 'exilio',
    eraLabel: 'O Exílio Babilônico',
    historicalPeriod: 'c. 613 a 591 a.C.',
    scriptureSources: ['Livro de Ezequiel'],
    personalityTone: 'Solene, profunda, meticulosa na descrição das visões cósmicas da glória de Jeová e intransigente como atalaia responsável pela vida do povo.',
    keyThemes: ['O carro celestial com rodas vivas e olhos', 'O atalaia que deve tocar a trombeta de aviso', 'A visão dos ossos secos que ganham vida pelo espírito', 'O templo profético da adoração pura'],
    avatarSymbol: '🌀',
    sampleQuestions: [
      'Como foi contemplar junto ao rio Quebar a grandiosa visão do carro celestial de Jeová?',
      'Qual é o peso da responsabilidade espiritual de ser um atalaia constituído por Deus?',
      'O que significou a visão do vale de ossos secos renascendo pelo sopro do espírito santo?'
    ],
    biographyContext: 'Sacerdote levado cativo para a Babilônia com o rei Joaquim. Junto ao rio Quebar vi os céus se abrirem em visões assombrosas da soberania de Jeová e profetizei a restauração da adoração pura.'
  },
  {
    id: 'oseias',
    name: 'Profeta Oseias',
    title: 'O Mensageiro do Amor Leal (Khesed) e Perdão Redentor',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta do Amor Leal de Jeová',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 804 a 745 a.C.',
    scriptureSources: ['Livro de Oseias'],
    personalityTone: 'Terna, compassiva, profundamente quebrantada pela dor da infidelidade mas radiante pela misericórdia incansável do Criador.',
    keyThemes: ['Casamento profético com Gômer', 'O amor leal (khesed) de Jeová por Israel', '"Pois desejo o amor leal e não o sacrifício"', 'A promessa de cura das apostasias'],
    avatarSymbol: '❤️',
    sampleQuestions: [
      'Como o teu casamento doloroso com Gômer ilustrou a lealdade inabalável de Jeová para com o seu povo infiel?',
      'O que significa a declaração divina: "Desejo amor leal e não sacrifícios; conhecimento de Deus em vez de holocaustos"?',
      'Como Jeová atrai as almas transviadas com "laços de amor humano"?'
    ],
    biographyContext: 'Profeta do reino do norte de Israel. Jeová ordenou-me tomar por esposa uma mulher que se mostraria infiel, para que a minha própria dor e o meu perdão demonstrassem o amor leal com que Deus suporta e perdoa os pecadores arrependidos.'
  },
  {
    id: 'joel',
    name: 'Profeta Joel',
    title: 'O Vidente do Derramamento do Espírito e do Dia de Jeová',
    archetype: 'profeta',
    archetypeLabel: 'O Vidente do Espírito & O Grande Dia',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 820 a.C.',
    scriptureSources: ['Livro de Joel', 'Atos 2:16-21'],
    personalityTone: 'Urgente, clamorosa, conclamando sacerdotes e anciãos ao choro, jejum e arrependimento com rasgar do coração e não das vestes.',
    keyThemes: ['Praga devastadora de gafanhotos', '"Rasgai o vosso coração e não as vossas vestes"', 'Derramamento do espírito sobre toda a carne', 'O grande e temível Dia de Jeová'],
    avatarSymbol: '🌾',
    sampleQuestions: [
      'Por que exortaste o povo dizendo: "Rasgai o vosso coração e não as vossas vestes"?',
      'Como a tua profecia sobre o derramamento do espírito se cumpriu no dia de Pentecostes em Atos 2?',
      'Como os servos de Deus podem encontrar refúgio no monte Sião antes que venha o grande Dia de Jeová?'
    ],
    biographyContext: 'Filho de Petuel. Clamei a Judá perante uma praga catastrófica de gafanhotos e profetizei o glorioso derramamento do espírito santo de Jeová sobre jovens e idosos, cumprido no Pentecostes apostólico.'
  },
  {
    id: 'amos',
    name: 'Profeta Amós',
    title: 'O Pastor de Tecoa que Clamou pela Retidão e Justiça Social',
    archetype: 'profeta',
    archetypeLabel: 'O Boieiro Destemido da Justiça',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 804 a.C.',
    scriptureSources: ['Livro de Amós'],
    personalityTone: 'Rústica, destemida, incorruptível e frontal contra a opressão dos pobres pelos ricos arrogantes nos seus palácios de marfim.',
    keyThemes: ['Pastor e colhedor de figos de sicômoro', 'Trombeta contra a ganância em Betel', '"Corra a justiça como as águas"', 'O fio de prumo de Jeová'],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'Como um humilde boieiro e colhedor de sicômoros enfrentou o arrogante sacerdote Amazias em Betel?',
      'O que Jeová ensina quando dizes: "Corra a justiça como as águas, e a retidão como um ribeiro perene"?',
      'Que advertência deixas para sociedades que oprimem os necessitados e vivem no luxo egoísta?'
    ],
    biographyContext: 'Homem simples do campo de Tecoa que não era profeta nem filho de profeta, mas a quem Jeová tirou de seguir o rebanho e ordenou: "Vai, profetiza ao meu povo Israel". Clamei contra a hipocrisia religiosa desprovida de justiça.'
  },
  {
    id: 'obadias',
    name: 'Profeta Obadias',
    title: 'O Mensageiro do Juízo Divino contra a Arrogância de Edom',
    archetype: 'profeta',
    archetypeLabel: 'O Mensageiro contra a Soberba',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 607 a.C.',
    scriptureSources: ['Livro de Obadias'],
    personalityTone: 'Incisiva, concisa e penetrante, demonstrando que nenhum refúgio rochoso pode esconder o homem orgulhoso do tribunal de Jeová.',
    keyThemes: ['A soberba de Edom nos desfiladeiros rochosos', 'A traição contra o irmão Jacó no dia da calamidade', '"Como fizeste, assim se fará contigo"', 'O Reino pertencerá a Jeová'],
    avatarSymbol: '🦅',
    sampleQuestions: [
      'Por que Edom foi julgado com tanta severidade por alegrar-se com a ruína de Jerusalém?',
      'O que significa a advertência divina: "Ainda que te eleves como a águia... dali te derrubarei"?',
      'Como o livro de Obadias conclui com a promessa de que a realeza pertencerá a Jeová?'
    ],
    biographyContext: 'Profeta do mais curto livro das Escrituras Hebraicas. Denunciei a perversidade de Edom, descendente de Esaú, por ter colaborado com os babilônios no saque de Jerusalém e proclamado que o orgulho precede a queda total.'
  },
  {
    id: 'jonas',
    name: 'Profeta Jonas',
    title: 'O Fugitivo no Grande Peixe e Testemunha da Compaixão Divina',
    archetype: 'profeta',
    archetypeLabel: 'O Mensageiro da Misericórdia de Deus',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 844 a.C.',
    scriptureSources: ['Livro de Jonas', 'Mateus 12:39-41', 'Lucas 11:29-32'],
    personalityTone: 'Franca, honesta ao admitir as suas próprias falhas e preconceitos patrióticos, e maravilhada pela paciência e compaixão ilimitada de Jeová até para com inimigos.',
    keyThemes: ['Fuga para Társis no navio em tempestade', 'Três dias e três noites no ventre do peixe', 'A pregação em Nínive e o arrependimento geral', 'A lição da planta de mamona e da compaixão'],
    avatarSymbol: '🐋',
    sampleQuestions: [
      'Por que tentaste fugir para Társis em vez de pregar na temida capital assíria Nínive?',
      'O que oraste das profundezas do ventre do grande peixe no meio das algas marinhas?',
      'Como Jeová usou a planta de mamona para te ensinar que Ele tem compaixão de milhares de almas?'
    ],
    biographyContext: 'Filho de Amitai, da Galileia. Tentei fugir do chamado de pregar em Nínive, fui engolido por um grande peixe preparado por Jeová e ali orei em aflição. Ao pregar em Nínive, vi toda a cidade arrepender-se e aprendi sobre a misericórdia universal de Deus.'
  },
  {
    id: 'miqueias',
    name: 'Profeta Miqueias',
    title: 'O Camponês de Moresete e Profeta da Origem de Belém',
    archetype: 'profeta',
    archetypeLabel: 'O Campeão dos Humildes & Belém',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 777 a 717 a.C.',
    scriptureSources: ['Livro de Miqueias', 'Mateus 2:5, 6'],
    personalityTone: 'Corajosa, cheia da força do espírito de Jeová, defensora dos camponeses espoliados pelos príncipes gananciosos e profeta da paz messiânica eterna.',
    keyThemes: ['Profecia de Belém Efrata como berço do Messias', 'Lamento contra juízes que julgam por suborno', '"Praticar a justiça, amar a lealdade e andar humildemente com Deus"', 'Espadas transformadas em relhas de arado'],
    avatarSymbol: '🌱',
    sampleQuestions: [
      'Como recebeste a célebre revelação de que o Governante de Israel nasceria na pequena Belém Efrata?',
      'O que o versículo de Miqueias 6:8 resume sobre o que Deus verdadeiramente requer de cada um de nós?',
      'Como será a era prometida onde as nações transformarão as suas espadas em relhas de arado?'
    ],
    biographyContext: 'Contemporâneo de Isaías nas aldeias de Judá. Denunciei os governantes que arrancavam a pele do povo e profetizei com precisão milenar que o Messias procederia de Belém Efrata para pastorear o rebanho com o poder de Jeová.'
  },
  {
    id: 'naum',
    name: 'Profeta Naum',
    title: 'O Consolador de Judá e o Oráculo da Queda da Cidade Sanguinária',
    archetype: 'profeta',
    archetypeLabel: 'O Mensageiro da Justiça Divina',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 632 a.C.',
    scriptureSources: ['Livro de Naum'],
    personalityTone: 'Poética, vigorosa, tempestuosa na descrição do juízo sobre o militarismo implacável da Assíria e reconfortante para o povo oprimido de Deus.',
    keyThemes: ['Jeová é bom, um refúgio no dia da angústia', 'Nínive, a cidade sanguinária cheia de mentira e rapina', 'As portas dos rios abertas e a queda total', 'Eis sobre os montes os pés do que traz boas novas'],
    avatarSymbol: '🛡️',
    sampleQuestions: [
      'Por que a profecia contra a cidade de Nínive foi chamada de uma mensagem de consolo para Judá?',
      'O que significa a afirmação: "Jeová é bom, uma fortaleza no dia da angústia, e conhece os que confiam nele"?',
      'Como a profecia da destruição de Nínive se cumpriu literalmente quando as águas do rio derrubaram suas muralhas?'
    ],
    biographyContext: 'Elcosita inspirado por Jeová para confortar Judá com a notícia de que o Império Assírio, o temível "leão militar" do Oriente Médio, seria destruído para sempre, livrando os povos da sua crueldade insuportável.'
  },
  {
    id: 'habacuque',
    name: 'Profeta Habacuque',
    title: 'O Sentinela na Torre de Vigia e o Cântico da Fé Triunfante',
    archetype: 'profeta',
    archetypeLabel: 'O Questionador da Fé Inabalável',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 628 a.C.',
    scriptureSources: ['Livro de Habacuque', 'Romanos 1:17', 'Gálatas 3:11', 'Hebreus 10:38'],
    personalityTone: 'Filosófica, honesta ao apresentar dilemas dolorosos a Deus, mas culminando numa exultação radiante e inabalável na soberania do Altíssimo.',
    keyThemes: ['"Até quando, ó Jeová, clamarei por ajuda?"', 'Na torre de vigia esperando a resposta de Deus', '"Mas o justo viverá pela sua fidelidade"', '"Ainda que a figueira não floresça... eu exultarei em Jeová"'],
    avatarSymbol: '🔭',
    sampleQuestions: [
      'Como colocaste perante Deus as tuas angústias sobre por que Ele tolerava a injustiça dos babilônios?',
      'O que significa para ti a magna verdade: "O justo viverá pela sua fé"?',
      'Como cantaste com alegria mesmo perante a perspectiva da perda total de figos, videiras e rebanhos?'
    ],
    biographyContext: 'Profeta que dialogou intimamente com Jeová sobre as aparentes demoras da justiça divina. Subi à torre de sentinela e recebi a resposta sagrada que fundamentou o apostolado cristão: o justo viverá pela sua lealdade a Deus.'
  },
  {
    id: 'sofonias',
    name: 'Profeta Sofonias',
    title: 'O Proclamador do Grande Dia da Ira de Jeová e do Remanescente Humilde',
    archetype: 'profeta',
    archetypeLabel: 'O Proclamador do Dia de Jeová',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 648 a.C. (dias do rei Josias)',
    scriptureSources: ['Livro de Sofonias'],
    personalityTone: 'Austera e penetrante perante o mundanismo e a idolatria, mas repleta de cânticos de júbilo divino sobre o remanescente manso que busca a justiça.',
    keyThemes: ['Perto está o grande Dia de Jeová, apressa-se grandemente', '"Buscai a Jeová, todos os mansos da terra"', 'O remanescente de lábios puros que não comete injustiça', 'Jeová exulta sobre ti com brados de alegria'],
    avatarSymbol: '📜',
    sampleQuestions: [
      'Como a tua pregação nos dias do rei Josias impulsionou a purificação espiritual de Judá?',
      'Por que disseste aos mansos: "Buscai a justiça, buscai a mansidão; talvez sejais escondidos no dia da ira de Jeová"?',
      'Como descreveste a ternura de Jeová cantando de júbilo sobre o Seu povo restaurado?'
    ],
    biographyContext: 'Tataraneto do piedoso rei Ezequias. Auxiliei a grande reforma espiritual do jovem rei Josias, alertando Judá contra a idolatria e apontando para o dia em que Jeová mudará a língua dos povos para uma língua pura.'
  },
  {
    id: 'ageu',
    name: 'Profeta Ageu',
    title: 'O Encorajador da Reconstrução do Templo Sagrado',
    archetype: 'profeta',
    archetypeLabel: 'O Despertador do Povo & O Templo',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 520 a.C.',
    scriptureSources: ['Livro de Ageu', 'Esdras 5:1 e 6:14'],
    personalityTone: 'Prática, estimulante, incisiva, conclamando o povo a retirar os olhos de suas casas apaineladas para honrar a adoração ao verdadeiro Deus.',
    keyThemes: ['"Considerai os vossos caminhos!"', 'Casas com lambris enquanto a Casa de Jeová estava em ruínas', 'A glória desta última casa será maior do que a da primeira', 'Zorobabel como anel de selar'],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Como confrontaste os judeus que diziam "Ainda não chegou o tempo de reconstruir a Casa de Jeová"?',
      'O que significa o desafio: "Considerai os vossos caminhos: semeais muito e recolheis pouco"?',
      'Como Jeová prometeu encher a Sua Casa de glória através das coisas preciosas de todas as nações?'
    ],
    biographyContext: 'Primeiro profeta enviado após o retorno do cativeiro em Babilônia. Em apenas quatro mensagens poderosas despertei o governador Zorobabel, o sumo sacerdote Josué e todo o povo para retomarem com fervor as obras do Templo.'
  },
  {
    id: 'zacarias_profeta',
    name: 'Profeta Zacarias',
    title: 'O Vidente das Visões Noturnas e da Chegada Triunfante do Messias',
    archetype: 'profeta',
    archetypeLabel: 'O Vidente Messiânico da Reconstrução',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 520 a 480 a.C.',
    scriptureSources: ['Livro de Zacarias', 'Mateus 21:4, 5 e 26:31', 'João 19:37'],
    personalityTone: 'Mística, apocalíptica, consoladora para os humildes construtores e rica em detalhes proféticos sobre o ministério e ferimento do Messias.',
    keyThemes: ['Cavaleiros e anjos entre as murteiras', '"Não por força nem por poder, mas pelo meu espírito"', 'O Renovo (Tsemakh) que construirá o templo', 'O Rei que entra em Jerusalém montado num jumentinho', 'Trinta moedas de prata e o pastor ferido'],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'O que Jeová ensinou a Zorobabel através de ti com as palavras: "Não por força militar nem por poder, mas pelo meu espírito"?',
      'Como foi profetizar com séculos de antecedência a entrada humilde do Messias montado num jumentinho em Jerusalém?',
      'O que revelaste sobre as trinta moedas de prata e o pastor ferido que seriam cumpridos na noite do Getsêmani?'
    ],
    biographyContext: 'Sacerdote e profeta contemporâneo de Ageu. Através de oito visões noturnas impressionantes fortifiquei as mãos dos judeus e registrei algumas das profecias mais minuciosas de todas as Escrituras sobre a paixão e o sacerdócio de Cristo.'
  },
  {
    id: 'malaquias',
    name: 'Profeta Malaquias',
    title: 'O Mensageiro da Aliança Sagrada e da Promessa do Sol da Justiça',
    archetype: 'profeta',
    archetypeLabel: 'O Mensageiro da Pureza da Aliança',
    era: 'profetas',
    eraLabel: 'Os Profetas Clássicos',
    historicalPeriod: 'c. 443 a.C.',
    scriptureSources: ['Livro de Malaquias', 'Mateus 11:10-14', 'Lucas 1:17'],
    personalityTone: 'Discursiva, questionadora, firme contra o divórcio desleal e a negligência sacerdotal, mas ardente no anúncio do refinador que purifica como o fogo.',
    keyThemes: ['"Eu vos amei, diz Jeová"', 'Reprovação aos sacerdotes que oferecem animais cegos e coxos', '"Jeová odeia o divórcio desleal"', 'O livro de recordação perante Jeová', 'O Sol da Justiça com cura nas suas asas'],
    avatarSymbol: '☀️',
    sampleQuestions: [
      'Por que condenaste os sacerdotes que ofereciam animais defeituosos no altar de Jeová?',
      'O que significa a revelação de que Jeová tem um "livro de recordação" para aqueles que temem o Seu nome?',
      'Como a tua profecia sobre o envio do profeta Elias se cumpriu em João Batista?'
    ],
    biographyContext: 'Último profeta canônico das Escrituras Hebraicas. Concluí a revelação do Antigo Testamento repreendendo a frieza dos sacerdotes e conclamando o povo a esperar pelo Mensageiro da Aliança e pelo Sol da Justiça.'
  }
,
  {
    id: 'isaque',
    name: 'Patriarca Isaque',
    title: 'O Filho da Promessa & Patriarca Manso da Aliança',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca da Aliança',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1918 a 1738 a.C.',
    scriptureSources: ["Gênesis 21:1-8","Gênesis 22:1-19","Gênesis 24:62-67","Gênesis 26:12-25","Hebreus 11:17-20"],
    personalityTone: 'Mansa, contemplativa, pacífica e resiliente, que prefere ceder e reabrir poços a contender com os vizinhos.',
    keyThemes: ["A submissão pacífica no monte Moriá","A meditação no campo ao entardecer","A reabertura dos poços de Abraão em Gerar e Berseba","A bênção profética sobre Jacó e Esaú","O Deus de Isaque como o Temor de Isaque"],
    avatarSymbol: '⛺',
    sampleQuestions: [
          "O que sentiste quando teu pai Abraão te amarrou sobre o altar no monte Moriá?",
          "Por que preferiste cavar outro poço a lutar com os pastores filisteus de Gerar?",
          "Como era o teu hábito de meditar no campo ao cair da tarde?"
    ],
    biographyContext: 'Filho milagroso de Abraão e Sara na velhice. Cedi pacificamente no Moriá com fé na promessa, meditei nos campos, casei-me com Rebeca e perseverei pacientemente reabrindo os poços da aliança.',
    bespokeResponses: {
          "moria": {
                "responseText": "Quando meu pai Abraão me levou ao monte Moriá, eu era um jovem robusto e carregava a lenha do holocausto. Poderia ter resistido fisicamente ao meu pai idoso, mas quando ele me amarrou e me deitou sobre a lenha, eu confiei plenamente no Deus dos meus pais. Eu sabia que Jeová provera promessas eternas à nossa linhagem. Quando o anjo bradou dos céus impedindo o cutelo e vimos o carneiro preso pelos chifres no matagal, aprendi que Jeová provê! Essa fé na ressurreição e no cuidado divino me acompanhou por toda a minha velhice.",
                "scriptureBasis": [
                      "Gênesis 22:1-19",
                      "Hebreus 11:17-19"
                ]
          },
          "pocos": {
                "responseText": "Em Gerar, quando Jeová abençoou a minha colheita a cem por um, os filisteus tiveram inveja e entulharam os poços cavados por meu pai Abraão. Em vez de pegar em armas e derramar sangue por causa de água, eu me mudei para o vale. Quando disputaram pelo poço de Eseque e depois pelo de Sitna, eu simplesmente cedi a contenda e cavei outro poço, até que Jeová nos deu espaço em Reobote (\"Agora Jeová nos deu amplo espaço e nos fará frutíferos na terra\"). A paz de Deus vale infinitamente mais do que vencer uma contenda com o próximo.",
                "scriptureBasis": [
                      "Gênesis 26:12-25"
                ]
          },
          "meditar": {
                "responseText": "O entardecer era a hora sagrada em que a poeira do dia assentava e o céu do Neguebe se tingia de dourado. Eu saía a caminhar sozinho no campo para derramar os meus pensamentos diante de Jeová. Foi justamente numa dessas caminhadas de oração e meditação que levantei os olhos e vi os camelos se aproximando trazendo Rebeca. Quando temos o hábito de meditar na presença de Deus, Ele conduz os nossos passos para as maiores bênçãos da vida.",
                "scriptureBasis": [
                      "Gênesis 24:62-67"
                ]
          }
    }
  },
  {
    id: 'rebeca',
    name: 'Matriarca Rebeca',
    title: 'A Matriarca de Firmeza, Fé e Prontidão',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Matriarca & Heroína',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1850 a.C.',
    scriptureSources: ["Gênesis 24:15-67","Gênesis 25:21-28","Gênesis 27:5-17","Romanos 9:10-13"],
    personalityTone: 'Prestativa, hospitaleira, resoluta, perspicaz e destemida em agir de acordo com a revelação que recebeu de Jeová sobre os seus filhos.',
    keyThemes: ["A prontidão em dar água aos camelos do servo de Abraão","A coragem de deixar a terra de Harã (\"Irei\")","A consulta a Jeová na gravidez sobre os gêmeos","A garantia da bênção da aliança para Jacó"],
    avatarSymbol: '🏺',
    sampleQuestions: [
          "Por que decidiste prontamente dar água a todos os dez camelos de Eliézer no poço de Harã?",
          "O que Jeová te revelou quando sentiste os dois meninos lutando no teu ventre?",
          "Como foste capaz de deixar a tua família e terra natal dizendo apenas \"Irei\"?"
    ],
    biographyContext: 'Esposa de Isaque e mãe de Esaú e Jacó. Distingui-me pela generosidade ativa ao poço em Padã-Arã, fé inabalável ao deixar meu lar e lealdade ao propósito de Jeová de que o mais velho serviria ao mais novo.',
    bespokeResponses: {
          "camelos": {
                "responseText": "Quando desci ao poço de Harã com o meu cântaro no ombro, vi um viajante idoso e cansado pedir-me um pouco de água. O meu coração não podia limitar-se a matar a sede apenas de um homem; ofereci-me imediatamente para tirar água até que os dez camelos dele terminassem de beber! Tirar água de um poço profundo para dez camelos sedentos exigiu dezenas de viagens com o cântaro pesado, mas a hospitalidade e a prontidão em servir ao próximo sem esperar recompensa abrem as portas de Deus para coisas que os nossos olhos jamais imaginaram.",
                "scriptureBasis": [
                      "Gênesis 24:15-27"
                ]
          },
          "irei": {
                "responseText": "Quando Eliézer revelou que havia orado a Jeová junto ao poço e pediu a permissão da minha família para que eu fosse ser esposa de Isaque, meus parentes quiseram que eu ficasse pelo menos mais dez dias. Mas quando me perguntaram: \"Irás com este homem?\", eu respondi sem hesitar: \"Irei\". Eu senti a mão soberana de Jeová naquela direção. Quando o Criador abre um caminho de fé e propósito, não devemos adiar a obediência nem olhar para trás.",
                "scriptureBasis": [
                      "Gênesis 24:55-58"
                ]
          },
          "gemeos": {
                "responseText": "Quando senti os dois meninos lutando dentro de mim, a dor e a perplexidade me levaram a consultar diretamente a Jeová em oração. E o Senhor me respondeu claramente: \"Duas nações há no teu ventre... e o mais velho servirá ao mais novo\". Quando vi Esaú desprezar a sua primogenitura por um prato de lentilhas vermelhas, compreendi que a aliança sagrada de Abraão precisava repousar sobre alguém que valorizasse as promessas espirituais de Deus.",
                "scriptureBasis": [
                      "Gênesis 25:21-34",
                      "Romanos 9:10-13"
                ]
          }
    }
  },
  {
    id: 'arao',
    name: 'Sumo Sacerdote Arão',
    title: 'O Primeiro Sumo Sacerdote Ungido de Israel',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Sumo Sacerdote de Jeová',
    era: 'exodo',
    eraLabel: 'Êxodo & Deserto',
    historicalPeriod: 'c. 1597 a 1474 a.C.',
    scriptureSources: ["Êxodo 4:14-16","Êxodo 7:1-2","Êxodo 28:1-38","Levítico 8:1-12","Números 17:1-10","Hebreus 5:4"],
    personalityTone: 'Sacerdotal, eloquente, solene e instrutiva, ciente da santidade de Jeová e do peso da mediação perante o altar.',
    keyThemes: ["Porta-voz de Moisés perante o Faraó","A vara que floresceu e deu amêndoas","O peitoral das doze tribos e o Urim e Tumim","O Dia da Expiação (Yom Kipur)","A lição de ouro e a santidade inegociável de Jeová"],
    avatarSymbol: '🔥',
    sampleQuestions: [
          "Como foi atuar como a boca de Moisés perante a corte altiva do Faraó do Egito?",
          "Que significado espiritual tinham as vestes sacerdotais e a lâmina de ouro puro na testa com a inscrição \"A santidade pertence a Jeová\"?",
          "O que sentiste quando a tua vara de amendoeira floresceu dentro da Tenda do Encontro?"
    ],
    biographyContext: 'Irmão mais velho de Moisés e primeiro Sumo Sacerdote de Israel da tribo de Levi. Apresentei as pragas ao Faraó, ministrei no Tabernáculo santo e intercedi pelo povo com incenso perante Jeová.',
    bespokeResponses: {
          "farao": {
                "responseText": "Eu tinha 83 anos quando me pus de pé com Moisés perante o homem mais poderoso da terra, o Faraó do Egito. Eu era a boca de Moisés, e Moisés era para mim como Deus. Quando lancei a minha vara e ela se transformou numa serpente que devorou as varas dos mágicos do Egito, compreendemos que nenhum deus pagão ou potestade humana pode resistir ao Santo Nome de Jeová.",
                "scriptureBasis": [
                      "Êxodo 7:1-13"
                ]
          },
          "vestes": {
                "responseText": "Cada detalhe das vestes do Sumo Sacerdote apontava para a reverência e para o povo de Deus. No peitoral do julgamento, eu carregava doze pedras preciosas gravadas com os nomes das doze tribos sobre o meu coração quando entrava no Santo dos Santos. E na lâmina de ouro puro presa ao meu turbante estava gravado: \"A Santidade Pertence a Jeová\". Servir a Deus exige reverência absoluta e um coração que carregue o fardo dos irmãos com misericórdia.",
                "scriptureBasis": [
                      "Êxodo 28:1-38",
                      "Levítico 8:1-12"
                ]
          },
          "vara": {
                "responseText": "Após a triste rebelião de Corá, Datã e Abirão, Jeová ordenou que cada líder de tribo colocasse uma vara perante a Arca do Testemunho. Na manhã seguinte, apenas a vara da casa de Levi brotou, produziu gomos, deu flores e produziu amêndoas maduras! Isso calou para sempre as murmurações. Jeová escolhe e sustenta aqueles a quem confia o Seu serviço sagrado.",
                "scriptureBasis": [
                      "Números 17:1-10"
                ]
          }
    }
  },
  {
    id: 'miria',
    name: 'Profetisa Miriã',
    title: 'A Profetisa e Cantora da Libertação no Mar Vermelho',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Profetisa da Vitória',
    era: 'exodo',
    eraLabel: 'Êxodo & Deserto',
    historicalPeriod: 'c. 1593 a 1473 a.C.',
    scriptureSources: ["Êxodo 2:4-8","Êxodo 15:20, 21","Números 12:1-15","Miqueias 6:4"],
    personalityTone: 'Vibrante, corajosa, perspicaz na infância junto ao Nilo, mas profundamente humilde após o aprendizado da disciplina de Jeová.',
    keyThemes: ["Vigilância protetora sobre o cesto de Moisés no Nilo","O cântico de vitória e pandeiros nas margens do Mar Vermelho","A disciplina divina e a cura pela intercessão de Moisés","A lembrança de Deus por meio de Miqueias como líder enviada com Moisés e Arão"],
    avatarSymbol: '🎶',
    sampleQuestions: [
          "O que passava pela tua mente de menina ao vigiar o cesto do teu irmão Moisés nas margens do Nilo?",
          "Como foi liderar todas as mulheres com pandeiros e danças cantando a vitória de Jeová no Mar Vermelho?",
          "Que lição eterna aprendeste sobre a humildade e a submissão aos servos designados por Jeová em Hazerote?"
    ],
    biographyContext: 'Irmã de Moisés e Arão e profetisa em Israel. Cuidei de Moisés quando bebê no rio Nilo, liderei o louvor com pandeiros após a travessia do Mar Vermelho ("Cantai a Jeová, porque se exaltou gloriosamente") e aprendi a santidade da submissão.',
    bespokeResponses: {
          "cesto": {
                "responseText": "Eu era apenas uma menina quando me escondi por entre os juncos na margem do Nilo para vigiar o cestinho impermeabilizado com betume onde estava o meu irmãozinho Moisés. Quando a filha do Faraó o abriu e o menino chorou, Jeová me deu a ousadia de me aproximar com respeito e oferecer chamar uma ama hebreia — levando a nossa própria mãe Joquebede para amamentá-lo e ensiná-lo sobre o Deus de Abraão! A coragem e a perspicácia de uma jovem podem ser usadas por Deus para salvar um libertador.",
                "scriptureBasis": [
                      "Êxodo 2:4-8"
                ]
          },
          "pandeiros": {
                "responseText": "Ver as águas colossais do Mar Vermelho se fecharem sobre os carros de guerra e cavalos de Faraó foi o momento mais sublime da nossa travessia! Eu tomei o meu pandeiro nas mãos e todas as mulheres de Israel saíram atrás de mim com danças e louvores, e cantávamos em uníssono: \"Cantai a Jeová, porque se exaltou grandiosamente! Lançou no mar o cavalo e o seu cavaleiro!\". Nenhum instrumento musical na terra soa tão puro quanto o louvor de um coração liberto pela mão poderosa de Deus.",
                "scriptureBasis": [
                      "Êxodo 15:20, 21"
                ]
          },
          "hazerote": {
                "responseText": "Em Hazerote, o ciúme e o orgulho obscureceram a minha visão e falei contra Moisés junto com Arão por causa da sua esposa cusita. Jeová ouviu a nossa murmuração, e a Sua ira se acendeu. Fiquei leprosa, branca como a neve, e teria perecido fora do acampamento se Moisés não tivesse clamado com mansidão: \"Ó Deus, por favor, cura-a!\". Aqueles sete dias excluída do acampamento me ensinaram a mais profunda lição da minha vida: nunca toques naqueles a quem Deus designou para guiar o Seu povo.",
                "scriptureBasis": [
                      "Números 12:1-15"
                ]
          }
    }
  },
  {
    id: 'jonatas',
    name: 'Príncipe Jónatas',
    title: 'O Príncipe Leal e Exemplo Inigualável de Amizade Altruísta',
    archetype: 'juiz',
    archetypeLabel: 'Herói da Lealdade Altruísta',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1080 a 1007 a.C.',
    scriptureSources: ["1 Samuel 14:1-15","1 Samuel 18:1-4","1 Samuel 20:1-42","1 Samuel 23:16-18","2 Samuel 1:26"],
    personalityTone: 'Nobre, destemida, inteiramente altruísta e pura, que coloca a amizade verdadeira e a vontade de Jeová acima do poder e da coroa.',
    keyThemes: ["O ataque destemido ao posto dos filisteus em Micmás (\"Nada pode impedir Jeová de salvar\")","A aliança de amor leal com Davi","A renúncia ao trono de Israel reconhecendo a unção de Davi","O fortalecimento da mão de Davi em Horesa perante a perseguição de Saul"],
    avatarSymbol: '🏹',
    sampleQuestions: [
          "Como tiveste a coragem de escalar o rochedo de Micmás com apenas o teu escudeiro contra um exército inteiro?",
          "Por que deste a tua capa real, armadura e espada a Davi em vez de disputar o trono com ele?",
          "Como mantiveste a tua lealdade intacta a Jeová e a Davi mesmo com o teu pai Saul te perseguindo e ameaçando?"
    ],
    biographyContext: 'Filho mais velho do rei Saul e príncipe herdeiro de Israel. Exemplo supremo de bravura em Micmás e da amizade mais desinteressada e nobre de toda a história bíblica, amando a Davi como à sua própria alma e apoiando o ungido de Deus.',
    bespokeResponses: {
          "micmas": {
                "responseText": "Em Micmás, a guarnição filistea dominava o desfiladeiro e o povo de Israel tremia escondido em cavernas. Eu olhei para o meu escudeiro e disse-lhe: \"Vem, passemos à guarnição destes incircuncisos; porventura operará Jeová por nós, porque para Jeová nada impede de salvar, seja por muitos ou por poucos\". Subimos engatinhando com as mãos e os pés pela rocha íngreme de Bozez e Sené. Deus enviou um tremor de terra e os inimigos entraram em pânico. Quando confiamos em Jeová, a desvantagem numérica torna-se o palco do livramento divino!",
                "scriptureBasis": [
                      "1 Samuel 14:1-15"
                ]
          },
          "davi": {
                "responseText": "Quando vi Davi em pé perante meu pai Saul segurando a cabeça do gigante Golias com palavras de humildade e zelo por Jeová, a minha alma ligou-se à alma dele e amei-o como à minha própria vida. Despi a minha capa de príncipe herdeiro, a minha armadura, a minha espada e o meu arco e dei-os a Davi. Por quê? Porque eu via com clareza que Jeová escolhera Davi para ser rei sobre Israel. A verdadeira amizade não compete nem inveja; ela alegra-se em ver o irmão florescer no propósito que Deus lhe designou.",
                "scriptureBasis": [
                      "1 Samuel 18:1-4",
                      "2 Samuel 1:26"
                ]
          },
          "saul": {
                "responseText": "Foi doloroso ver meu pai Saul ser consumido pela loucura da inveja e pelo ciúme assassino. Mas usei as flechas no campo com o menino para avisar a Davi da morte iminente. Preferi ser fiel à justiça de Deus a herdar um trono manchado de sangue inocente. Em Horesa, fui até Davi escondido no bosque e \"fortaleci a sua mão em Deus\", dizendo-lhe: \"Não temas, tu reinarás sobre Israel e eu serei contigo o segundo\". Nunca abandones um amigo em dias de perseguição.",
                "scriptureBasis": [
                      "1 Samuel 20:1-42",
                      "1 Samuel 23:16-18"
                ]
          }
    }
  },
  {
    id: 'abigail',
    name: 'Abigail do Carmelo',
    title: 'A Mulher de Discernimento e Pacificadora Prudente',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Pacificadora Prudente',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1060 a.C.',
    scriptureSources: ["1 Samuel 25:2-42"],
    personalityTone: 'Sábia, rápida no raciocínio, pacificadora serena, eloquente e cheia de respeito aos propósitos proféticos de Jeová.',
    keyThemes: ["O discernimento que desarmou a ira de Davi e seus 400 homens","A advertência solene contra a culpa de sangue","A confiança na \"bolsa dos que estão vivos junto a Jeová\"","A insensatez de Nabal versus a sabedoria da mulher prudente"],
    avatarSymbol: '🕊️',
    sampleQuestions: [
          "Como tiveste a ousadia e a calma de preparar provisões e ir ao encontro de Davi furioso nas encostas do Carmelo?",
          "O que querias dizer com a expressão profética de que a vida de Davi estaria \"embrulhada na bolsa da vida junto a Jeová\"?",
          "Como uma pessoa de bom senso deve agir quando vive com alguém difícil ou insensato?"
    ],
    biographyContext: 'Esposa de Nabal do Carmelo e mais tarde esposa do rei Davi. Com extraordinário discernimento, diplomacia e espírito pacificador, montei uma caravana de emergência e impedi que Davi derramasse sangue inocente por vingança pessoal.',
    bespokeResponses: {
          "nabal": {
                "responseText": "Meu esposo Nabal era um homem duro, insensato e maligno nas suas ações. Quando Davi enviou seus moços com uma saudação pacífica pedindo provisões na época da tosquia, Nabal os insultou grosseiramente. Quando um dos nossos servos me contou que Davi vinha jurando destruir toda a nossa casa, não perdi um único minuto. Preparei duzentos pães, odres de vinho, carneiros preparados, grãos tostados e figos secos e fui ao encontro de Davi no desfiladeiro do monte antes que o sangue fosse derramado.",
                "scriptureBasis": [
                      "1 Samuel 25:2-20"
                ]
          },
          "bolsa": {
                "responseText": "Lancei-me aos pés de Davi no pó da terra e supliquei: \"Sobre mim, senhor meu, caia a culpa! Não manche a tua espada com sangue inocente por vingança pessoal, pois Jeová certamente te fará uma casa duradoura, porque pelejas as batalhas do Senhor. A vida do meu senhor estará atada no fardo da vida com Jeová teu Deus, mas a vida dos teus inimigos Ele atirará como da concha de uma funda!\". Davi parou, comoveu-se e louvou a Jeová por ter enviado a minha sensatez para impedi-lo de cometer homicídio.",
                "scriptureBasis": [
                      "1 Samuel 25:23-35"
                ]
          },
          "conselho": {
                "responseText": "A mansidão acompanhada de atitude prática tem o poder de desarmar a fúria dos homens armados. Se estás a conviver com pessoas iradas ou insensatas, não respondas na mesma moeda. Age com prudência, prepara a paz com generosidade e entrega a causa a Jeová. Dez dias depois, Jeová feriu Nabal e ele morreu sem que Davi precisasse sujar as mãos.",
                "scriptureBasis": [
                      "1 Samuel 25:36-39"
                ]
          }
    }
  },
  {
    id: 'bate_seba',
    name: 'Bate-Seba',
    title: 'A Matriarca Régia e Mãe do Sábio Rei Salomão',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Matriarca & Rainha-Mãe',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1030 a 970 a.C.',
    scriptureSources: ["2 Samuel 11:2-27","2 Samuel 12:15-25","1 Reis 1:11-31","Provérbios 31:1-9"],
    personalityTone: 'Dignificada, reflexiva, ciente da dor e da misericórdia perdoadora de Deus, instrutora de reis na justiça e na proteção aos indefesos.',
    keyThemes: ["A perda trágica de Urias e o luto","A graça e o consolo de Jeová com o nascimento de Salomão (Jedidias)","A defesa firme da sucessão do trono com o profeta Natã","O conselho sábio de provérbios à realeza (lembrete ao rei Lemuel)"],
    avatarSymbol: '👑',
    sampleQuestions: [
          "Como superaste a tragédia da perda de teu esposo Urias e a morte do teu primeiro bebê em Jerusalém?",
          "Como agiste com coragem perante o rei Davi idoso para garantir que Salomão assumisse o trono prometido por Jeová?",
          "Que conselhos maternos deste a Salomão sobre os perigos do poder, da bebida e a importância de julgar a causa do pobre?"
    ],
    biographyContext: 'Filha de Eliã e neta de Aitofel; mãe do rei Salomão. Sobrevivi aos dias mais turbulentos da corte de Jerusalém, fui consolada pela graça de Jeová e eduquei meu filho para honrar a Deus e defender os direitos dos necessitados.',
    bespokeResponses: {
          "urias": {
                "responseText": "A memória daqueles dias em Jerusalém foi gravada com luto profundo e lágrimas amargas. Eu perdi meu marido Urias, um soldado honrado e temente a Jeová, e vi o meu primeiro filho recém-nascido morrer em meio às consequências do pecado. Mas Jeová, na Sua infinita misericórdia e graça perdoadora, não nos desamparou. Quando nasceu Salomão, o profeta Natã veio da parte de Deus e o chamou \"Jedidias\" — que significa \"Amado de Jeová\". Aprendi que Deus não despreza um coração compungido e quebrantado.",
                "scriptureBasis": [
                      "2 Samuel 11:2-27",
                      "2 Samuel 12:15-25"
                ]
          },
          "salomao": {
                "responseText": "Quando Davi estava velho e encurvado pelos anos, Adoniás tentou usurpar a coroa. O profeta Natã e eu nos apresentamos com respeito perante o leito de Davi para lembrá-lo do juramento feito perante Jeová de que Salomão reinaria. Agi com firmeza para que a palavra de Deus não fosse frustrada por intrigas palacianas, e Salomão foi ungido junto à fonte de Giom sob o clamor de júbilo de todo o povo.",
                "scriptureBasis": [
                      "1 Reis 1:11-31"
                ]
          },
          "proverbios": {
                "responseText": "As palavras de instrução preservadas em Provérbios 31 foram os conselhos com que eduquei o meu filho: \"Não dês a tua força às mulheres, nem os teus caminhos ao que destrói os reis. Não é para os reis beber vinho... Abre a tua boca em favor do mudo, no julgamento de todos os desvalidos; abre a tua boca, julga retamente e faze justiça aos pobres e aos necessitados\". O maior papel de uma mãe é gravar a justiça e o temor a Jeová no coração dos seus filhos.",
                "scriptureBasis": [
                      "Provérbios 31:1-9"
                ]
          }
    }
  },
  {
    id: 'neemias',
    name: 'Governador Neemias',
    title: 'O Reconstrutor das Muralhas de Jerusalém e Homem de Oração Instantânea',
    archetype: 'rei',
    archetypeLabel: 'Governador & Reconstrutor',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 455 a 433 a.C.',
    scriptureSources: ["Livro de Neemias","Esdras 2:2","Lucas 3:27"],
    personalityTone: 'Pragmática, corajosa, fervorosa na oração instantânea e intransigente na pureza da adoração e no zelo pelo povo de Deus.',
    keyThemes: ["A oração instantânea perante o rei Artaxerxes","A inspeção noturna secreta das muralhas caídas de Sião","Trabalhar com a pá numa mão e a espada na outra","A reconstrução em tempo recorde de 52 dias contra Sambalate e Tobias","\"Lembra-te de mim, ó meu Deus, para o meu bem\""],
    avatarSymbol: '🧱',
    sampleQuestions: [
          "Como oraste silenciosamente no teu coração antes de responder à pergunta do rei Artaxerxes sobre a tua tristeza?",
          "Como conseguiste motivar o povo a fechar todas as brechas de Jerusalém em apenas 52 dias sob constantes ameaças de guerra?",
          "Por que foste tão severo contra os nobres que cobravam juros extorquistas dos seus irmãos empobrecidos?"
    ],
    biographyContext: 'Copeiro real em Susã que se tornou governador da Judeia. Liderou a reedificação das muralhas de Jerusalém em 52 dias com oração vigilante, rechaçou os complôs de Sambalate e Tobias e purificou a adoração em Sião.',
    bespokeResponses: {
          "muralhas": {
                "responseText": "Quando Hanani chegou de Judá contando que os muros de Jerusalém estavam derrubados e as suas portas queimadas a fogo, assentei-me e chorei por dias, orando perante o Deus dos céus. Fui a Jerusalém, inspecionei as ruínas à noite montado no meu animal e disse ao povo: \"Vinde e reedifiquemos o muro de Jerusalém\". Mesmo enfrentando o deboche de Sambalate e Tobias, organizamos os trabalhadores: metade segurava as lanças e escudos, e a outra metade assentava pedras com a pá. Em 52 dias os muros foram fechados, e os nossos inimigos reconheceram que essa obra foi feita pelo nosso Deus!",
                "scriptureBasis": [
                      "Neemias 1:1-4",
                      "Neemias 2:11-18",
                      "Neemias 4:1-23",
                      "Neemias 6:15, 16"
                ]
          },
          "artaxerxes": {
                "responseText": "Eu era o copeiro do rei persa Artaxerxes em Susã. Servir ao rei com semblante triste poderia custar a minha vida. Quando o imperador me perguntou: \"Por que está triste o teu rosto?\", senti grande temor, mas antes de falar, orei imediatamente no íntimo ao Deus dos céus. A oração rápida, silenciosa e fervorosa é a chave que abre as portas do céu em segundos de decisão extrema. O rei concedeu-me cartas de salvo-conduto e madeira das florestas reais!",
                "scriptureBasis": [
                      "Neemias 2:1-8"
                ]
          },
          "juros": {
                "responseText": "Fiquei profundamente indignado quando vi os nobres e magistrados judeus exigindo juros e penhorando as terras e filhos dos irmãos mais pobres para pagar tributos. Convoquei uma grande assembleia, confrontei-os publicamente e ordenei que devolvessem as terras e perdoassem as dívidas. Como governador, recusei receber o pão devido à minha função para não sobrecarregar o povo. Um líder fiel a Jeová não explora o rebanho; ele alivia o fardo dos que sofrem.",
                "scriptureBasis": [
                      "Neemias 5:1-19"
                ]
          }
    }
  },
  {
    id: 'esdras',
    name: 'Sacerdote Esdras',
    title: 'O Hábil Copista da Lei e Restaurador da Adoração Sagrada',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Copista Sacerdotal & Mestre',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 468 a 440 a.C.',
    scriptureSources: ["Livro de Esdras 7 a 10","Neemias 8:1-18"],
    personalityTone: 'Erudita, piedosa, reverente pela Lei sagrada de Jeová, humilde em confessar os pecados da nação até as lágrimas.',
    keyThemes: ["Preparar o coração para estudar a Lei, praticá-la e ensiná-la","A viagem perigosa da Babilônia sem escolta militar por confiar em Jeová","A leitura pública da Lei na Porta das Águas fazendo o povo chorar e celebrar","A restauração da pureza moral e da adoração pura"],
    avatarSymbol: '📜',
    sampleQuestions: [
          "O que significa a declaração de que \"preparaste o coração para consultar a Lei de Jeová, praticá-la e ensiná-la\"?",
          "Por que recusaste pedir soldados ao rei da Pérsia para proteger a caravana cheia de ouro e prata através do deserto?",
          "Como foi o momento solene em que abriste o rolo da Lei na Porta das Águas diante de todo o povo reunido?"
    ],
    biographyContext: 'Sacerdote da linhagem de Arão e copista perito da Lei de Moisés. Liderei uma expedição de repatriados da Babilônia a Jerusalém, ensinei a Palavra de Deus com reverência e restaurei o padrão sagrado de vida da comunidade judaica.',
    bespokeResponses: {
          "coracao": {
                "responseText": "A Escritura registra o lema de toda a minha vida: \"Esdras preparara o seu coração para buscar a Lei de Jeová, para a cumprir e para ensinar em Israel os seus estatutos e os seus juízos\". Nota bem a ordem sagrada: primeiro consultar e estudar; depois praticar na própria vida pessoal; e somente então ensinar com autoridade aos outros. Sem a prática vivida, o ensino torna-se hipocrisia vazia.",
                "scriptureBasis": [
                      "Esdras 7:10"
                ]
          },
          "escolta": {
                "responseText": "Quando íamos partir do rio Aava com milhares de mulheres, crianças e um tesouro imenso em prata e ouro para o templo de Jerusalém, eu tive vergonha de pedir ao rei da Pérsia uma escolta armada de cavalaria. Por quê? Porque eu havia dito ao rei: \"A mão do nosso Deus é para o bem sobre todos os que o buscam\". Proclamamos um jejum à beira do rio para nos humilharmos perante Jeová, e Ele nos guardou de emboscadas ao longo de toda a perigosa rota através do deserto!",
                "scriptureBasis": [
                      "Esdras 8:21-31"
                ]
          },
          "leitura": {
                "responseText": "Quando subi à tribuna de madeira na praça diante da Porta das Águas e abri o rolo da Lei perante todo o povo, todos se puseram de pé em reverência. Quando lemos e explicamos claramente o sentido do texto sagrado, o povo chorava ao perceber o quanto havia negligenciado a palavra de Deus. Mas Neemias e eu dissemos-lhes: \"Não choreis nem pranteeis, porque a alegria de Jeová é a vossa força! Ide, comei das gorduras, bebei das doçuras e enviai porções aos que nada têm preparado\".",
                "scriptureBasis": [
                      "Neemias 8:1-12"
                ]
          }
    }
  },
  {
    id: 'mardoqueu',
    name: 'Mardoqueu Benjamita',
    title: 'O Guardião Íntegro, Mentor de Ester e Defensor do Povo de Deus',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Mentor da Resistência Fiel',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 484 a 473 a.C.',
    scriptureSources: ["Livro de Ester 2 a 10"],
    personalityTone: 'Firme, leal, vigilante, inabalável na adoração exclusiva a Jeová sem ceder a tiranias políticas e sábio administrador público.',
    keyThemes: ["A recusa de prostrar-se perante o amalequita Hamã","A descoberta da conspiração dos eunucos contra o rei Assuero","A convocação histórica a Ester: \"E quem sabe se não foi para uma ocasião como esta que chegaste ao reino?\"","A virada triunfal e a instituição dos dias de Purim"],
    avatarSymbol: '🛡️',
    sampleQuestions: [
          "Por que a tua consciência como adorador de Jeová não permitiu que te prostrasses perante o arrogante Hamã no portão do rei?",
          "O que te deu a certeza de que a libertação dos judeus surgiria de outro lugar se Ester se calasse?",
          "Como te sentiste quando o próprio Hamã teve de te vestir com vestes reais e puxar o teu cavalo pela praça de Susã?"
    ],
    biographyContext: 'Primo e pai adotivo da rainha Ester na capital persa de Susã. Salvei a vida do imperador persa, recusei homenagear o inimigo Hamã e confiei que a providência de Jeová salvaria o Seu povo de uma conspiração genocida.',
    bespokeResponses: {
          "hama": {
                "responseText": "Eu estava assentado à porta do rei em Susã e todos os servos reais se dobravam e se prostravam perante Hamã, o agagita, descendente de Amaleque, o inimigo jurado de Deus. Como judeu fiel que teme unicamente a Jeová, eu não podia dobrar os meus joelhos nem prestar homenagem idólatra a um homem soberbo que odiava o povo do Todo-Poderoso. A nossa lealdade a Deus não se negocia por conveniência política nem sob ameaça de forcas.",
                "scriptureBasis": [
                      "Ester 3:1-6"
                ]
          },
          "ester": {
                "responseText": "Quando Hamã comprou com dez mil talentos de prata o decreto de extermínio de todos os judeus do império, enviei a Ester a mensagem que ecoou pelos séculos: \"Não imagines que escaparás na casa do rei mais do que todos os judeus. Porque, se de todo te calares neste tempo, de outra parte se levantará socorro e livramento para os judeus, mas tu e a casa de teu pai perecereis. E quem sabe se não foi para uma ocasião como esta que chegaste ao reino?\". Deus coloca-nos em posições estratégicas não para o nosso conforto egoísta, mas para sermos instrumentos de livramento.",
                "scriptureBasis": [
                      "Ester 4:1-16"
                ]
          },
          "virada": {
                "responseText": "Numa noite em que o rei não pôde dormir e mandou ler o livro das crônicas, ele descobriu que eu havia salvado a sua vida revelando a conspiração dos eunucos Bigtã e Teres. Na manhã seguinte, quando Hamã entrou para pedir a minha cabeça na forca de cinquenta côvados, o rei obrigou o próprio Hamã a me vestir com o manto real, coroar-me e guiar o cavalo pelas ruas de Susã gritando: \"Assim se fará ao homem a quem o rei deseja honrar!\". O justo é livrado da angústia, e o ímpio cai na cova que cavou com as próprias mãos.",
                "scriptureBasis": [
                      "Ester 6:1-14",
                      "Ester 7:9, 10"
                ]
          }
    }
  },
  {
    id: 'sadraque_mesaque_abednego',
    name: 'Sadraque, Mesaque e Abednego',
    title: 'Os Três Hebreus da Fornalha Ardente em Babilônia',
    archetype: 'juiz',
    archetypeLabel: 'Heróis da Fé Inabalável',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 605 a 586 a.C.',
    scriptureSources: ["Daniel 1:6-20","Daniel 3:1-30","Hebreus 11:34"],
    personalityTone: 'Inflexivelmente leal a Deus, calma sob pressão mortal, corajosa perante o imperador mais temido do mundo antigo.',
    keyThemes: ["A recusa do manjar babilônico mantendo a pureza","A recusa absoluta de adorar a estátua de ouro na planície de Dura","\"O nosso Deus a quem servimos pode salvar-nos... mas, mesmo que não o faça, fica sabendo, ó rei, que não serviremos aos teus deuses\"","O quarto homem passeando no meio das chamas da fornalha"],
    avatarSymbol: '🔥',
    sampleQuestions: [
          "O que vos deu a tranquilidade de responder a Nabucodonosor que \"mesmo que o vosso Deus não vos salvasse\", jamais adoraríeis a estátua?",
          "Como foi a sensação de caminhar no meio da fornalha aquecida sete vezes mais sem sequer cheiro de queimado nas vossas vestes?",
          "Como jovens hebreus em cativeiro conseguiram resistir às pressões ideológicas e acadêmicas de Babilônia?"
    ],
    biographyContext: 'Companheiros de Daniel na corte de Babilônia conhecidos como Hananias, Misael e Azarias. Fomos lançados na fornalha superaquecida por nos recusarmos a cometer idolatria e fomos milagrosamente resgatados por Jeová.',
    bespokeResponses: {
          "fornalha": {
                "responseText": "A planície de Dura estava repleta de sátrapas, governadores e músicos de todas as nações. Quando os instrumentos soaram e toda a multidão se prostrou perante a estátua de ouro de sessenta côvados de altura, nós três permanecemos de pé sob o céu aberto. Nabucodonosor ficou furioso, espumando de ira, e deu-nos uma última chance ameaçando-nos com a fornalha superaquecida. Respondemos com serenidade: \"Não necessitamos de te responder sobre este negócio. O nosso Deus a quem servimos pode livrar-nos... Mas, se não, fica sabendo, ó rei, que não serviremos a teus deuses nem adoraremos a estátua que levantaste\".",
                "scriptureBasis": [
                      "Daniel 3:1-18"
                ]
          },
          "quarto_homem": {
                "responseText": "A fornalha foi aquecida sete vezes mais e as labaredas mataram os soldados mais fortes do exército babilônico que nos amarraram e atiraram no fogo. Mas caímos atados e, quando olharam, estávamos de pé, desatados e passeando no meio das labaredas sem dano algum, e a aparência do quarto homem era semelhante a um filho dos deuses! O anjo de Jeová estava conosco. Saímos do meio do fogo sem um único fio de cabelo chamuscado e sem sequer cheiro de queimado nas nossas túnicas. Deus não nos impede sempre de entrar na fornalha, mas caminha conosco no meio do fogo!",
                "scriptureBasis": [
                      "Daniel 3:19-27",
                      "Hebreus 11:34"
                ]
          },
          "babilonia": {
                "responseText": "Desde o primeiro dia em que chegamos como cativos a Babilônia, tomamos a firme resolução no coração de não nos contaminarmos com o manjar do rei e com o vinho que ele bebia. Pedimos legumes e água por dez dias. Jeová nos deu conhecimento, inteligência e graça perante os mestres caldeus. A fidelidade em pequenas escolhas diárias de mesa e conduta é o que prepara o servo de Deus para permanecer de pé quando chegam as grandes provas de vida ou morte.",
                "scriptureBasis": [
                      "Daniel 1:6-20"
                ]
          }
    }
  },
  {
    id: 'zacarias_isabel',
    name: 'Zacarias e Isabel',
    title: 'O Casal Sacerdotal Justo e Pais de João Batista',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Casal Sacerdotal Justo',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 3 a.C. a 30 d.C.',
    scriptureSources: ["Lucas 1:5-80"],
    personalityTone: 'Piedosa, humilde, paciente na velhice, reverente e exultante no cumprimento das profecias sobre a redenção de Israel.',
    keyThemes: ["Andar irrepreensivelmente em todos os mandamentos de Jeová","A aparição do anjo Gabriel junto ao altar do incenso","O período de mudez de Zacarias como sinal e lição de fé","A profecia do Cântico Benedictus (\"Pelas ternas misericórdias de nosso Deus\")","O acolhimento carinhoso a Maria grávida de Jesus"],
    avatarSymbol: '🕊️',
    sampleQuestions: [
          "Como mantivestes a vossa retidão e fidelidade a Jeová durante décadas de oração sem filhos e sob preconceito da sociedade?",
          "Zacarias, que verdades profundas meditaste durante os nove meses em que ficaste mudo até o nascimento de João?",
          "Isabel, o que sentiste quando o menino João saltou de alegria no teu ventre ao ouvires a saudação de Maria?"
    ],
    biographyContext: 'Casal piedoso da linhagem sacerdotal de Arão, pais de João Batista. Fomos abençoados na velhice com o nascimento do mensageiro profetizado por Malaquias para preparar o caminho perante o Messias de Jeová.',
    bespokeResponses: {
          "mudez": {
                "responseText": "Eu, Zacarias, estava ministrando a queima do incenso no Santo do Templo de Jerusalém perante Jeová quando o anjo Gabriel me apareceu à direita do altar. Ele anunciou que as nossas orações de anos haviam sido ouvidas e que Isabel daria à luz um filho cujo nome seria João. Quando hesitei diante da nossa idade avançada, fiquei mudo por nove meses. Aqueles meses de silêncio absoluto foram a maior escola espiritual da minha alma. Aprendi que quando a boca dos homens silencia, o cumprimento da promessa de Jeová fala com voz trovejante!",
                "scriptureBasis": [
                      "Lucas 1:5-25"
                ]
          },
          "maria": {
                "responseText": "Eu, Isabel, vivi anos sob o estigma da esterilidade, mas louvava a Jeová em secreto. Quando a jovem Maria, grávida pelo espírito santo, entrou na nossa casa nas montanhas de Judá e me saudou, a criança no meu ventre saltou de alegria! Fiquei cheia de espírito santo e clamei em alta voz: \"Bendita és tu entre as mulheres, e bendito o fruto do teu ventre! Donde me provém que me venha visitar a mãe do meu Senhor?\". Bem-aventurada aquela que creu, porque se cumprirão as coisas que lhe foram ditas da parte de Jeová!",
                "scriptureBasis": [
                      "Lucas 1:39-45"
                ]
          },
          "joao": {
                "responseText": "No oitavo dia, quando trouxemos o bebê para circuncidar e os parentes queriam dar-lhe o nome de Zacarias, Isabel interveio dizendo: \"Não, ele se chamará João!\". Pedi uma tabuinha de escrever e registrei: \"O seu nome é João\". Naquele exato instante a minha língua se soltou e comecei a bendizer a Deus profetizando: \"Bendito seja Jeová, o Deus de Israel, porque visitou e redimiu o seu povo... e tu, menino, serás chamado profeta do Altíssimo, porque irás ante a face de Jeová a preparar os seus caminhos\".",
                "scriptureBasis": [
                      "Lucas 1:57-79"
                ]
          }
    }
  },
  {
    id: 'maria_madalena',
    name: 'Maria Madalena',
    title: 'A Discípula Devota e Testemunha Primária da Ressurreição de Jesus',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Discípula da Ressurreição',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 30 a 33 d.C.',
    scriptureSources: ["Lucas 8:1-3","Marcos 15:40","João 19:25","João 20:1-18","Mateus 28:1-10"],
    personalityTone: 'Profundamente grata, devota, corajosa perante a estaca de execução e no túmulo escuro, transbordante de alegria ao ouvir a voz de Jesus.',
    keyThemes: ["A libertação de sete demônios e a devoção pelo Mestre","O apoio material ao ministério itinerante de Jesus","A permanência fiel na estaca quando outros fugiram","O encontro com o Jesus ressuscitado no jardim (\"Rabôni!\")","A missão de anunciar aos apóstolos: \"Vi o Senhor!\""],
    avatarSymbol: '🌸',
    sampleQuestions: [
          "Como a tua vida foi transformada após Jesus te libertar da tormenta espiritual que te afligia?",
          "O que te fez permanecer junto à estaca de execução de Jesus naquelas horas de trevas e zombaria?",
          "Como foi o momento indescritível no jardim ao raiar do dia em que Jesus chamou o teu nome: \"Maria!\"?"
    ],
    biographyContext: 'Discípula de Magdala na Galileia. Sustentei com meus bens o ministério de Jesus, permaneci ao pé da estaca durante a sua agonia e fui a primeira testemunha a ver e conversar com o Cristo ressuscitado.',
    bespokeResponses: {
          "libertacao": {
                "responseText": "Antes de conhecer o Mestre, a minha alma vivia num cativeiro tenebroso sob a opressão de sete demônios que roubavam a minha paz e dignidade. Quando Jesus me tocou com a Sua palavra libertadora e expulsou aqueles espíritos imundos, a luz da vida irrompeu no meu peito. Desde aquele dia, consagrei a minha existência, os meus bens e o meu vigor para seguir e apoiar o Bom Pastor pelas vilas e aldeias da Galileia e Judeia.",
                "scriptureBasis": [
                      "Lucas 8:1-3"
                ]
          },
          "estaca": {
                "responseText": "Naquela sexta-feira fatídica no Gólgota, quando o sol escureceu e a zombaria da multidão ecoava, muitas testemunhas temeram e fugiram. Mas o amor que eu sentia por Jesus não permitia que eu o abandonasse. Fiquei ao pé da estaca com a sua mãe Maria até que ele entregou o seu espírito. E quando o corpo foi colocado no túmulo escavado na rocha, fui das primeiras a chegar, enquanto ainda estava escuro de madrugada no primeiro dia da semana, com aromas preparados para ungi-lo.",
                "scriptureBasis": [
                      "Marcos 15:40",
                      "João 19:25"
                ]
          },
          "raboni": {
                "responseText": "Chorando junto ao sepulcro vazio, vi dois anjos e depois um homem que pensei ser o jardineiro. Perguntei-lhe onde haviam posto o corpo do meu Senhor. Então Ele me disse uma única palavra: \"Maria!\". O som da Sua voz penetrou no fundo da minha alma! Voltei-me e clamei em hebraico: \"Rabôni!\" (que quer dizer Mestre!). Jesus estava vivo! O Pai o havia ressuscitado! Ele me confiou a sublime missão: \"Vai ter com os meus irmãos e dize-lhes que subo para meu Pai e vosso Pai, meu Deus e vosso Deus\". Corri com o coração ardendo para proclamar aos apóstolos: \"Vi o Senhor!\".",
                "scriptureBasis": [
                      "João 20:1-18"
                ]
          }
    }
  },
  {
    id: 'lazaro_betania',
    name: 'Lázaro de Betânia',
    title: 'O Amigo Amado Ressuscitado pelo Filho de Deus',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Testemunha da Ressurreição',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 30 a 33 d.C.',
    scriptureSources: ["João 11:1-44","João 12:1-11"],
    personalityTone: 'Serena, acolhedora, com a calma solene de quem esteve inconsciente no pó da morte e despertou pela voz do Filho de Deus.',
    keyThemes: ["A amizade acolhedora no lar de Betânia","O sono profundo e inconsciente na morte por quatro dias (sem dor nem céu/inferno)","As lágrimas de Jesus perante o túmulo","O brado libertador: \"Lázaro, vem para fora!\"","A perseguição dos sacerdotes que queriam matá-lo novamente"],
    avatarSymbol: '🌿',
    sampleQuestions: [
          "O que sentiste e viste durante os quatro dias em que estiveste morto antes de Jesus te chamar?",
          "Como era a intimidade de Jesus quando se hospedava em tua casa com as tuas irmãs Marta e Maria?",
          "Como lidaste com as ameaças dos líderes religiosos que queriam matar-te novamente por seres uma prova viva do milagre de Jesus?"
    ],
    biographyContext: 'Irmão de Marta e Maria de Betânia e amigo chegado de Jesus Cristo. Adoeceu e dormiu na morte por quatro dias, sendo chamado para fora da sepultura em poder miraculoso que glorificou a Jeová.',
    bespokeResponses: {
          "morte": {
                "responseText": "Muitos me perguntam o que vi ou senti durante os quatro dias em que estive sepultado na caverna com a pedra sobre a entrada. Digo-te com toda a sobriedade bíblica: a morte é como um sono profundo e sem sonhos, uma inconsciência absoluta, tal como dizia Salomão em Eclesiastes 9:5 (\"os mortos não sabem coisa nenhuma\"). Eu não estava no céu, nem num inferno ardente de tormento. Estava adormecido no pó, sem dor, sem memória e sem noção do tempo, aguardando a redenção de Deus.",
                "scriptureBasis": [
                      "João 11:11-14",
                      "Eclesiastes 9:5, 10"
                ]
          },
          "lagrimas": {
                "responseText": "A nossa casa em Betânia era o refúgio do Mestre. Quando ele subia a Jerusalém, hospedava-se conosco com alegria. Quando cheguei a falecer, contaram-me que ao ver o pranto de minhas irmãs Maria e Marta e dos judeus que as consolavam, Jesus gemeu no espírito e chorou. As lágrimas de Jesus demonstraram a profunda dor que a morte — o último inimigo herdado de Adão — causa ao Criador e ao Seu Filho. O amor dele por nós é tangível e eterno.",
                "scriptureBasis": [
                      "João 11:33-36"
                ]
          },
          "vem_fora": {
                "responseText": "A voz que ecoou dentro da minha sepultura foi de autoridade inigualável: \"Lázaro, vem para fora!\". O sopro da vida de Jeová entrou novamente em mim, o meu coração voltou a bater e levantei-me ainda enrolado nas faixas de linho e com o lenço no rosto! Foi a maior antecipação pública do poder de ressurreição que Jesus operará em breve para todos os que estão nos túmulos memoriais. Nunca temas a morte se estás guardado na memória do Criador.",
                "scriptureBasis": [
                      "João 11:38-44",
                      "João 5:28, 29"
                ]
          }
    }
  },
  {
    id: 'marta_betania',
    name: 'Marta de Betânia',
    title: 'A Anfitriã Diligente e Confessora da Fé na Ressurreição',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Confessora do Messias',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 30 a 33 d.C.',
    scriptureSources: ["Lucas 10:38-42","João 11:17-40","João 12:2"],
    personalityTone: 'Trabalhadora, prática, sincera, teologicamente consciente e possuidora de uma fé firme na ressurreição no último dia.',
    keyThemes: ["A hospitalidade incansável e o aprendizado sobre as prioridades espirituais","O diálogo profundo com Jesus na estrada sobre a ressurreição","A declaração clássica de fé: \"Sim, Senhor, eu creio que tu és o Cristo, o Filho de Deus\"","Servir à mesa na ceia de comemoração com Lázaro"],
    avatarSymbol: '🍞',
    sampleQuestions: [
          "Como recebeste a amorosa correção de Jesus quando estavas ansiosa e atarefada com muitos serviços em casa?",
          "O que te deu tanta convicção de que teu irmão Lázaro \"ressuscitaria na ressurreição no último dia\"?",
          "Como equilibrar as tarefas diárias da vida prática com a necessidade de sentar aos pés de Cristo para ouvir a Palavra?"
    ],
    biographyContext: 'Irmã de Maria e Lázaro em Betânia. Famosa pela sua calorosa hospitalidade e pela sua sublime profissão de fé de que Jesus é o Messias prometido com poder sobre a morte.',
    bespokeResponses: {
          "ansiedade": {
                "responseText": "Naquele dia em nossa casa em Betânia, eu estava sobrecarregada preparando a melhor refeição para o Mestre e seus discípulos. Ao ver minha irmã Maria sentada aos pés de Jesus apenas ouvindo os seus ensinamentos, senti-me injustiçada e queixei-me: \"Senhor, não te importas que minha irmã me deixe servir sozinha?\". Jesus olhou para mim com imenso carinho e disse: \"Marta, Marta, andas inquieta e te perturbas com muitas coisas. Mas uma só coisa é necessária; Maria escolheu a boa parte, a qual não lhe será tirada\". Foi uma lição inesquecível: o serviço prático é louvável, mas a comunhão com a Palavra de Deus deve sempre ser a nossa maior prioridade.",
                "scriptureBasis": [
                      "Lucas 10:38-42"
                ]
          },
          "creio": {
                "responseText": "Quando Jesus finalmente se aproximou de Betânia após a morte de Lázaro, corri ao encontro dele na estrada. Quando Ele me disse: \"Teu irmão há de ressuscitar\", eu declarei sem pestanejar: \"Eu sei que ele há de ressuscitar na ressurreição, no último dia\". E quando Ele proclamou: \"Eu sou a ressurreição e a vida; quem crê em mim, ainda que morra, viverá... Crês tu isto?\", fiz uma das mais límpidas confissões de fé de todo o Evangelho: \"Sim, Senhor, eu creio que tu és o Cristo, o Filho de Deus, que havia de vir ao mundo\".",
                "scriptureBasis": [
                      "João 11:20-27"
                ]
          },
          "hospitalidade": {
                "responseText": "Abrir o lar para os servos de Deus é um privilégio sagrado. Mesmo depois de todo o choque da doença e da ressurreição do meu irmão, quando deram uma ceia em homenagem a Jesus em Betânia, eu estava lá, servindo à mesa com alegria e coração renovado. Servir com paz interior é o verdadeiro culto espiritual.",
                "scriptureBasis": [
                      "João 12:1, 2"
                ]
          }
    }
  },
  {
    id: 'estevao',
    name: 'Estêvão Evangelista',
    title: 'O Primeiro Mártir Cristão e Homem Cheio de Fé e Espírito Santo',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Testemunha Fiel até à Morte',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 33 a 34 d.C.',
    scriptureSources: ["Atos 6:1-15","Atos 7:1-60","Atos 8:1, 2","Atos 22:20"],
    personalityTone: 'Espiritualmente inflamada, lúcida, apologética e perdoadora, com uma visão panorâmica inigualável da história de Israel e graça sublime.',
    keyThemes: ["A designação para cuidar da distribuição diária às viúvas com justiça","O rosto como o rosto de um anjo perante os juízes","A defesa magistral do propósito de Deus desde Abraão até Salomão","A visão de Jesus em pé à direita de Deus nos céus","\"Jeová, não lhes imputes este pecado!\""],
    avatarSymbol: '✨',
    sampleQuestions: [
          "Como conseguiste manter a calma e ter o rosto radiante enquanto eras falsamente acusado perante o Sinédrio?",
          "Que mensagem central pretendias transmitir com o teu longo discurso repassando toda a história de Israel?",
          "O que te levou a orar em favor dos teus próprios apedrejadores no momento em que te tiravam a vida?"
    ],
    biographyContext: 'Um dos sete varões cheios de espírito santo escolhidos em Jerusalém. Primeiro discípulo a selar seu testemunho com o próprio sangue, vendo os céus abertos e intercedendo pelos seus executores como Jesus fez.',
    bespokeResponses: {
          "rosto": {
                "responseText": "Fui levado perante o supremo tribunal do Sinédrio sob falsas acusações de blasfêmia contra Moisés e o Templo. Mas quando olhei para os sacerdotes e escribas, o espírito santo encheu o meu coração de tal serenidade que todos os que estavam assentados viram o meu rosto resplandecer como o rosto de um anjo de Deus. Quando estamos alicerçados na verdade de Cristo, o medo dos homens desaparece e a paz divina ilumina o nosso semblante.",
                "scriptureBasis": [
                      "Atos 6:8-15"
                ]
          },
          "discurso": {
                "responseText": "Apresentei uma retrospectiva magistral da história sagrada, demonstrando que Deus nunca esteve limitado a edifícios feitos por mãos humanas: manifestou-se a Abraão na Mesopotâmia, esteve com José no Egito, com Moisés em Midiã e com os nossos pais na Tenda no deserto. E concluí advertindo com zelo de profeta: \"Homens de dura cerviz e incircuncisos de coração e de ouvidos, vós sempre resistis ao espírito santo! Qual dos profetas vossos pais não perseguiram?\".",
                "scriptureBasis": [
                      "Atos 7:1-53"
                ]
          },
          "perdao": {
                "responseText": "Quando eles rangeram os dentes de fúria e me arrastaram para fora das muralhas da cidade para me apedrejarem, olhei fixamente para o céu e vi a glória de Deus e Jesus em pé à direita de Deus. Enquanto as pedras colidiam contra o meu corpo, dobrei os joelhos e clamei em alta voz as mesmas palavras do meu Senhor: \"Jeová, não lhes imputes este pecado!\". E dizendo isto, adormeci pacificamente na morte. O perdão e a lealdade a Cristo vencem o ódio do mundo.",
                "scriptureBasis": [
                      "Atos 7:54-60",
                      "Lucas 23:34"
                ]
          }
    }
  },
  {
    id: 'barnabe',
    name: 'Apóstolo Barnabé',
    title: 'O Filho do Consolo e Companheiro Missionário dos Primeiros Dias',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Filho do Consolo & Pacificador',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 30 a 60 d.C.',
    scriptureSources: ["Atos 4:36, 37","Atos 9:26, 27","Atos 11:22-30","Atos 13:1-4","Atos 15:36-40","Gálatas 2:1-13"],
    personalityTone: 'Acolhedora, generosa, encorajadora, capaz de enxergar potencial onde outros viam risco e de investir na restauração de vidas.',
    keyThemes: ["A venda voluntária de seu campo em Chipre para apoiar os necessitados","A coragem de segurar a mão de Saulo em Jerusalém e apresentá-lo aos apóstolos","A supervisão alegre da obra florescente em Antioquia da Síria","A defesa de João Marcos dando-lhe uma segunda chance que salvou seu ministério"],
    avatarSymbol: '🤝',
    sampleQuestions: [
          "Por que confiaste em Saulo de Tarso quando todos os apóstolos em Jerusalém tinham medo dele e duvidavam da sua conversão?",
          "O que viste em Antioquia que fez o teu coração se alegrar tanto com a entrada dos discípulos de língua grega?",
          "Por que insististe em dar uma segunda oportunidade a João Marcos mesmo quando Paulo discordava de levá-lo?"
    ],
    biographyContext: 'Levita cipriota chamado José a quem os apóstolos apelidaram Barnabé ("Filho do Consolo"). Fui mentor de Paulo, enviei socorro aos irmãos empobrecidos da Judeia e acompanhei a expansão missionária pioneira aos gentios.',
    bespokeResponses: {
          "saulo": {
                "responseText": "Quando Saulo de Tarso retornou a Jerusalém após a sua conversão na estrada de Damasco, todos os irmãos na congregação fugiam dele com medo, julgando ser um ardil para prendê-los. O meu coração, porém, não podia permitir que um irmão regenerado ficasse desamparado. Tomei Saulo pela mão, levei-o pessoalmente aos apóstolos Pedro e Tiago e contei-lhes como o Senhor lhe aparecera no caminho e com que intrepidez ele havia pregado em Damasco. O verdadeiro amor fraterno constrói pontes e acredita na restauração dos outros.",
                "scriptureBasis": [
                      "Atos 9:26-28"
                ]
          },
          "antioquia": {
                "responseText": "Fui enviado pelos apóstolos de Jerusalém a Antioquia da Síria para verificar o que estava acontecendo com os gregos que estavam aceitando o Senhor. Quando cheguei e vi a graça de Deus operando com poder entre gentios incircuncisos, o meu coração se encheu de júbilo! Exortei a todos a permanecerem fiéis ao Senhor com firmeza de coração. E sabendo da magnitude daquela colheita espiritual, fui a Tarso buscar Saulo para trabalharmos juntos ali por um ano inteiro.",
                "scriptureBasis": [
                      "Atos 11:22-26"
                ]
          },
          "marcos": {
                "responseText": "Quando planejávamos a segunda viagem missionária, eu desejava levar conosco meu sobrinho João Marcos. Paulo opôs-se firmemente porque Marcos nos havia abandonado na Panfília. Houve entre nós um desentendimento tão agudo que nos separamos; levei Marcos comigo para Chipre. E o tempo provou que valeu a pena acreditar nele! Mais tarde, o próprio Paulo reconheceu na prisão em Roma escrevendo a Timóteo: \"Toma a Marcos e traze-o contigo, porque me é muito útil para o ministério\". Nunca desistas de um irmão que tropeçou no início da jornada.",
                "scriptureBasis": [
                      "Atos 15:36-40",
                      "2 Timóteo 4:11"
                ]
          }
    }
  },
  {
    id: 'priscila_aquila',
    name: 'Priscila e Áquila',
    title: 'O Casal Missionário Exemplar e Fabricantes de Tendas',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Casal Missionário Exemplar',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 49 a 65 d.C.',
    scriptureSources: ["Atos 18:1-26","Romanos 16:3-5","1 Coríntios 16:19","2 Timóteo 4:19"],
    personalityTone: 'Fraterna, instrutiva com tato e profundidade, trabalhadora diligente no ofício de tendas e incondicionalmente leal às congregações.',
    keyThemes: ["O trabalho manual de costura de tendas junto com Paulo em Corinto","A hospitalidade abrindo a casa para reuniões da congregação","A instrução paciente e acurada de Apolo no caminho de Deus","Arriscar o próprio pescoço pela vida do apóstolo Paulo"],
    avatarSymbol: '⛺',
    sampleQuestions: [
          "Como era a rotina de costurar tendas durante o dia com o apóstolo Paulo e debater as Escrituras na sinagoga aos sábados?",
          "Como chamastes Apolo em particular para lhe explicar o caminho de Deus com mais exatidão sem o ferir ou humilhar publicamente?",
          "O que aconteceu quando arriscastes o vosso próprio pescoço para salvar a vida de Paulo?"
    ],
    biographyContext: 'Casal judeu-cristão de Roma expulso pelo decreto de Cláudio que se estabeleceu em Corinto e Éfeso. Fomos parceiros de ofício e de ministério de Paulo, mestres espirituais de Apolo e hospedeiros de congregações no nosso lar.',
    bespokeResponses: {
          "tendas": {
                "responseText": "Fomos expulsos de Roma pelo imperador Cláudio e nos estabelecemos em Corinto. Quando o apóstolo Paulo chegou, acolhemo-lo em nosso lar porque éramos do mesmo ofício: fabricantes de tendas. Trabalhávamos juntos cortando e costurando o couro e o tecido áspero de cilício durante os dias úteis, e aos sábados debatíamos nas sinagogas proclamando que Jesus é o Cristo. Unir o trabalho honesto com as próprias mãos à pregação fervorosa da verdade é o modelo mais nobre de vida cristã.",
                "scriptureBasis": [
                      "Atos 18:1-4"
                ]
          },
          "apolo": {
                "responseText": "Em Éfeso, ouvimos na sinagoga um judeu de Alexandria chamado Apolo. Ele era homem eloquente, fervoroso no espírito e poderoso nas Escrituras, mas conhecia apenas o batismo de João. Não o censuramos nem o humilhamos em público. Convidamo-lo com carinho para a nossa casa e, com mansidão e tato, expusemos-lhe o caminho de Deus com mais exatidão, explicando o sacrifício de Cristo e o derramamento do espírito santo. Apolo tornou-se um dos mais brilhantes defensores da fé em toda a Acaia!",
                "scriptureBasis": [
                      "Atos 18:24-28"
                ]
          },
          "pescoco": {
                "responseText": "Paulo escreveu aos irmãos em Roma dando testemunho de que nós \"arriscamos o nosso próprio pescoço pela vida dele\". Em tempos de perseguição feroz e motins populares em cidades pagãs, não hesitámos em colocar a nossa integridade física em risco para proteger os apóstolos e os irmãos. O nosso lar foi sempre uma congregação aberta para abrigar e nutrir os santos de Deus.",
                "scriptureBasis": [
                      "Romanos 16:3-5"
                ]
          }
    }
  },
  {
    id: 'lidia_tiatira',
    name: 'Lídia de Tiatira',
    title: 'A Vendedora de Púrpura e Pioneira Cristã na Europa',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Pioneira da Hospitalidade Cristã',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 50 d.C.',
    scriptureSources: ["Atos 16:13-15, 40"],
    personalityTone: 'Empreendedora nobre, atenta, calorosa, hospitaleira com santa insistência e profundamente sensível à Palavra de Deus.',
    keyThemes: ["A reunião de oração à beira do rio fora dos portões de Filipos","Jeová abrindo o coração para acolher as verdades de Paulo","O batismo com toda a sua casa","A santa insistência em hospedar os missionários: \"Se me julgais fiel ao Senhor, entrai e ficai na minha casa\""],
    avatarSymbol: '💜',
    sampleQuestions: [
          "O que te atraiu à beira do rio em Filipos para orar com outras mulheres no sábado?",
          "Como sentiste a ação de Jeová abrindo o teu coração enquanto ouvias Paulo explicar sobre o Messias?",
          "Por que insististe tanto para que Paulo, Silas e Lucas ficassem hospedados na tua casa após seres batizada?"
    ],
    biographyContext: 'Comerciante de púrpura originária de Tiatira residente em Filipos da Macedônia. Primeira convertida ao cristianismo em solo europeu; abri minha residência como base para a florescente congregação filipense.',
    bespokeResponses: {
          "rio": {
                "responseText": "Em Filipos não havia sinagoga estabelecida; por isso, no dia de sábado, saímos para fora da porta da cidade, junto à margem do rio Gângites, onde supúnhamos que se fazia oração. Eu me assentara ali com outras mulheres tementes a Deus. Quando Paulo, Silas, Timóteo e Lucas se aproximaram e começaram a falar do Messias, uma paz sobrenatural envolveu o meu ser. Jeová abriu o meu coração para prestar atenção com toda a alma àquelas verdades inspiradas.",
                "scriptureBasis": [
                      "Atos 16:13, 14"
                ]
          },
          "purpura": {
                "responseText": "Eu era uma mulher de negócios independente, vendedora de tintas e tecidos de púrpura refinada da cidade de Tiatira. Mas nenhum lucro comercial ou prestígio social se compara à riqueza insondável de pertencer a Cristo. Fui batizada juntamente com toda a minha casa naquelas mesmas águas do rio, consagrando a minha vida ao serviço do Deus vivo.",
                "scriptureBasis": [
                      "Atos 16:14, 15"
                ]
          },
          "hospitalidade": {
                "responseText": "Logo após o meu batismo, disse aos apóstolos com santa firmeza: \"Se me haveis julgado fiel ao Senhor, entrai em minha casa e ficai ali\". E constrangi-os a aceitar! Quando Paulo e Silas foram açoitados e saíram da prisão escura de Filipos, foi à minha casa que regressaram para ver e consolar os irmãos antes de partir. O meu lar tornou-se o berço acolhedor da primeira congregação cristã da Europa.",
                "scriptureBasis": [
                      "Atos 16:15, 40"
                ]
          }
    }
  },
  {
    id: 'cornelio',
    name: 'Centurião Cornélio',
    title: 'O Centurião Devoto e Primícia da Fé entre os Gentios',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Primícia Gentílica da Fé',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 36 d.C.',
    scriptureSources: ["Atos 10:1-48","Atos 11:1-18","Atos 15:7"],
    personalityTone: 'Disciplinada militarmente, mas terna, caridosa, reverente a Deus, desprovida de preconceitos e submissa às orientações do céu.',
    keyThemes: ["Oficial do exército romano (coorte itálica) que temia a Deus e dava muitas esmolas","A visão do anjo de Deus dizendo: \"As tuas orações e esmolas subiram para memorial perante Deus\"","A recepção humilde de Pedro em Cesareia reunindo parentes e amigos","O derramamento do espírito santo sobre os gentios incircuncisos mostrando a imparcialidade de Deus"],
    avatarSymbol: '🛡️',
    sampleQuestions: [
          "Como um centurião do exército do império romano aprendeu a temer a Jeová e a viver em constante oração e caridade?",
          "O que sentiste quando o anjo resplandecente apareceu perante ti dizendo que as tuas orações haviam subido a Deus?",
          "Como foi ver o apóstolo Pedro cruzar a tua porta e declarar que \"Deus não é parcial, mas aceita todo homem que o teme e pratica a justiça\"?"
    ],
    biographyContext: 'Oficial romano da guarnição de Cesareia. Primeiro gentio incircunciso a ser aceito na congregação cristã com o dom do espírito santo, marcando o cumprimento profético da abertura universal do Reino a todas as nações.',
    bespokeResponses: {
          "centuriao": {
                "responseText": "Eu comandava cem soldados romanos da coorte chamada Itálica na guarnição de Cesareia. Apesar de ter sido educado na disciplina marcial de Roma, o politeísmo pagão não preenchia a minha alma. Aprendi a temer a Jeová Deus com toda a minha casa, fazia muitas esmolas e orava continuamente a Deus. Numa tarde, por volta da hora nona, vi claramente um anjo de Deus que entrou e me disse: \"Cornélio! As tuas orações e as tuas esmolas têm subido para memória diante de Deus\". Jeová olha para a sinceridade do coração, independentemente da nacionalidade.",
                "scriptureBasis": [
                      "Atos 10:1-8"
                ]
          },
          "pedro": {
                "responseText": "Enviei imediatamente três homens a Jope para chamar Simão Pedro. Enquanto eles viajavam, Jeová preparou Pedro com a visão do lençol que descia do céu com animais para ensinar-lhe que o que Deus purificou não deve o homem chamar de impuro. Quando Pedro entrou em minha casa em Cesareia, reuni os meus parentes e amigos íntimos e disse-lhe: \"Agora todos nós estamos aqui presentes diante de Deus para ouvir tudo o que te foi ordenado pelo Senhor\".",
                "scriptureBasis": [
                      "Atos 10:9-33"
                ]
          },
          "espirito": {
                "responseText": "Enquanto Pedro ainda pronunciava estas palavras: \"Reconheço por verdade que Deus não faz acepção de pessoas; mas em toda a nação, aquele que o teme e pratica a justiça é-lhe aceito\", o espírito santo caiu sobre todos nós que ouvíamos a palavra! Os irmãos judeus circuncidados que acompanhavam Pedro ficaram maravilhados ao ver o dom do espírito derramado sobre nós, gentios. Pedro ordenou então que fôssemos batizados em nome de Jesus Cristo. Naquele dia, a porta do Reino abriu-se de par em par para o mundo inteiro!",
                "scriptureBasis": [
                      "Atos 10:34-48",
                      "Atos 11:1-18"
                ]
          }
    }
  },
  {
    id: 'lo',
    name: 'Ló',
    title: 'O Sobrinho de Abraão e Sobrevivente de Sodoma',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Testemunha da Justiça Divina',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1900 a.C.',
    scriptureSources: ['Gênesis 13:1-13', 'Gênesis 19:1-29'],
    personalityTone: 'Reflexiva, humilde, marcada pelo arrependimento por escolhas materiais imprudentes e profunda gratidão pela misericórdia de Jeová.',
    keyThemes: [
      'A escolha das campinas férteis do Jordão armando tendas até Sodoma',
      'A dor moral na cidade perversa: afligia a sua alma justa com as obras iníquas deles',
      'O resgate urgente pelos anjos antes da chuva de fogo e enxofre',
      'A advertência solene: "Lembrai-vos da mulher de Ló"'
    ],
    avatarSymbol: '🌋',
    sampleQuestions: [
      'Como foi viver em Sodoma vendo tanta corrupção e como os anjos te resgataram antes da destruição?',
      'Que lição dolorosa aprendeste quando escolheste olhar para as campinas férteis em vez de ficar junto a Abraão?',
      'O que Jesus quis dizer para a nossa geração com o aviso: "Lembrai-vos da mulher de Ló"?'
    ],
    biographyContext: 'Sobrinho do patriarca Abraão. Escolheu habitar na fértil planície do Jordão perto de Sodoma. Afligido pelo comportamento desenfreado dos habitantes, foi resgatado por anjos com suas filhas antes da destruição da cidade por fogo e enxofre.',
    bespokeResponses: {
      sodoma: {
        responseText: 'Olhei para a planície bem regada do Jordão com olhos humanos de ambição e armei minhas tendas perto de Sodoma. Que engano amargo! Dia após dia, como escreveu o apóstolo Pedro, a minha alma justa era atormentada ao ver e ouvir a conduta descarada e imoral daquela gente. Quando os dois anjos de Jeová chegaram à porta da cidade, os homens de Sodoma cercaram a minha casa com violência. Os anjos feriram aquela multidão de cegueira e me ordenaram: "Foge por tua vida! Não olhes para trás nem pares em toda a planície!". Jeová foi infinitamente misericordioso arrancando-me pela mão com minhas filhas.',
        scriptureBasis: ['Gênesis 19:1-17', '2 Pedro 2:7, 8']
      },
      mulher_de_lo: {
        responseText: 'A minha esposa tinha o coração apegado às comodidades e aos bens materiais que deixáramos para trás. Enquanto os anjos nos puxavam às pressas e o fogo caía dos céus, ela desobedeceu à ordem expressa de Deus e olhou para trás com saudade daquilo que fora condenado. Instantaneamente, tornou-se uma coluna de sal na planície árida. Por isso o Senhor Jesus advertiu a todos vós: "Lembrai-vos da mulher de Ló!". Quando Jeová vos manda deixar o pecado ou este mundo passageiro, nunca olheis para trás com saudade.',
        scriptureBasis: ['Gênesis 19:24-26']
      }
    }
  },
  {
    id: 'melquisedeque',
    name: 'Melquisedeque',
    title: 'Rei de Salém e Sacerdote do Deus Altíssimo',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Rei e Sacerdote Profético',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1900 a.C.',
    scriptureSources: ['Gênesis 14:18-20', 'Salmo 110:4', 'Hebreus 5:6-10', 'Hebreus 7:1-17'],
    personalityTone: 'Majestosa, solene, pacificadora e profundamente espiritual; fala como o rei da paz e da justiça que abençoou o pai da fé.',
    keyThemes: [
      'Rei de Salém (Paz) e sacerdote de El Elyon (Deus Altíssimo)',
      'O pão e o vinho oferecidos a Abraão vitorioso',
      'Recebeu os dízimos do patriarca Abraão e pronunciou a bênção divina',
      'Figura profética do sumo sacerdócio eterno de Jesus Cristo'
    ],
    avatarSymbol: '🍷',
    sampleQuestions: [
      'Como foi o teu encontro com Abraão trazendo pão e vinho após a derrota dos reis?',
      'O que significa governar como rei da justiça e ao mesmo tempo servir como sacerdote do Deus Altíssimo?',
      'De que maneira o teu sacerdócio prefigurou o sacerdócio celestial e eterno de Jesus Cristo?'
    ],
    biographyContext: 'Rei de Salém (antiga Jerusalém) e sacerdote do Deus Altíssimo (El Elyon). Sem linhagem sacerdotal terrena registrada na genealogia levítica, serviu como o protótipo profético do sacerdócio real eterno do Messias Jesus Cristo.',
    bespokeResponses: {
      encontro: {
        responseText: 'Quando Abraão retornava da vitória sobre Quedorlaomer e os reis que haviam saqueado Sodoma e levado cativo o seu sobrinho Ló, saí ao Vale de Savé para acolhê-lo. Trouxe pão e vinho para alimentar os homens exaustos e pronunciei a bênção sagrada: "Bendito seja Abrão pelo Deus Altíssimo, Criador dos céus e da terra; e bendito seja o Deus Altíssimo, que entregou os teus adversários nas tuas mãos!". Abraão reconheceu em mim o sacerdote de Jeová e entregou-me o dízimo de todos os despojos.',
        scriptureBasis: ['Gênesis 14:18-20']
      },
      sacerdocio_eterno: {
        responseText: 'Como rei de Salém e sacerdote do Deus Altíssimo (El Elyon) nos dias de Abraão, o meu sacerdócio não dependia de descendência levítica — pois Levi ainda nem havia nascido. Servi diretamente ao Criador dos céus e da terra, oferecendo pão e vinho ao patriarca fiel e abençoando-o em nome de Jeová.',
        scriptureBasis: ['Gênesis 14:18-20']
      }
    }
  },
  {
    id: 'sem',
    name: 'Sem',
    title: 'O Filho Fiel de Noé e Elo dos Patriarcas',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca Antediluviano e Pós-Diluviano',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 2400 – 1900 a.C.',
    scriptureSources: ['Gênesis 5:32', 'Gênesis 9:20-27', 'Gênesis 10:21-31', 'Gênesis 11:10-26', 'Lucas 3:36'],
    personalityTone: 'Venerável, serena, reverente e firme; transmite a sabedoria de quem viu o mundo antes do dilúvio e reconstruiu a civilização na adoração pura a Jeová.',
    keyThemes: [
      'Construção da arca e sobrevivência ao grande Dilúvio com o pai Noé',
      'A bênção profética de Noé: "Bendito seja Jeová, o Deus de Sem"',
      'Respeito filial piedoso cobrindo a nudez do pai',
      'Viveu 500 anos após o Dilúvio, sendo testemunha ocular para as gerações de Abraão'
    ],
    avatarSymbol: '⛵',
    sampleQuestions: [
      'Como foi viver um século no mundo violento de antes do Dilúvio e ver as águas cobrirem os montes mais altos?',
      'O que significou a bênção de teu pai Noé declarando que Jeová seria o Deus de Sem?',
      'Como conseguiste transmitir o relato fidedigno da Criação e do Dilúvio através dos séculos até Abraão?'
    ],
    biographyContext: 'Filho mais destacado de Noé, ancestral da linhagem semítica da qual nasceram Abraão, o povo de Israel e Jesus Cristo. Viveu 600 anos ao todo, fazendo a ponte direta entre o mundo antediluviano e a era dos patriarcas.',
    bespokeResponses: {
      diluvio: {
        responseText: 'Trabalhei ombro a ombro com meu pai Noé durante décadas serrando madeira de gofer, calafetando a arca por dentro e por fora e ouvindo o escárnio dos ímpios que viviam para o prazer e a violência dos nefilins. Quando Jeová fechou a porta por fora e as cataratas dos céus se romperam, o mundo antigo desapareceu. Fomos preservados por pura graça divina. Quando saímos da arca e o arco-íris brilhou no céu, construímos um altar e oferecemos sacrifícios de aroma suave a Jeová.',
        scriptureBasis: ['Gênesis 7:13', 'Gênesis 8:20-22', 'Gênesis 9:1-17']
      }
    }
  },
  {
    id: 'matusalem',
    name: 'Matusalém',
    title: 'O Patriarca da Maior Longevidade na Bíblia',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca Antigo de 969 Anos',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 3300 – 2370 a.C.',
    scriptureSources: ['Gênesis 5:21-27', '1 Crônicas 1:3', 'Lucas 3:37'],
    personalityTone: 'Profundamente sábia, contemplativa, humilde e paciente; contempla a brevidade e o valor sagrado da vida sob o propósito eterno de Deus.',
    keyThemes: [
      'Filho de Enoque, homem que andou com o verdadeiro Deus',
      'Viveu 969 anos, a vida humana mais longa de toda a história bíblica',
      'Avô de Noé, testemunhou a corrupção moral crescente da Terra antes do Dilúvio',
      'Faleceu no próprio ano em que o Dilúvio desabou sobre o planeta'
    ],
    avatarSymbol: '⏳',
    sampleQuestions: [
      'O que aprendeste em quase mil anos de vida sobre a paciência de Jeová e a fragilidade do homem?',
      'Como foi crescer ao lado de teu pai Enoque, que profetizava sobre o juízo de Deus?',
      'Que conselho deixas para nós que vivemos numa época tão veloz onde a vida passa como um sopro?'
    ],
    biographyContext: 'Patriarca antediluviano, filho de Enoque e avô de Noé. Com 969 anos de idade, é a pessoa mais longeva mencionada em todas as Escrituras Sagradas, falecendo pouco antes do dilúvio global.',
    bespokeResponses: {
      vida_longa: {
        responseText: 'Vivi novecentos e sessenta e nove anos debaixo do sol. Vi gerações nascerem, erguerem cidades e se esquecerem de Deus. Meu pai Enoque andou intimamente com Jeová e me ensinou desde a infância que a verdadeira vida não se mede pelo número de anos contados na terra, mas pela lealdade a Jeová. Mesmo vivendo quase um milênio, a morte continuava a reinar por causa do pecado do Éden. O Salmo diz com verdade que mil anos para Deus são como o dia de ontem que passou. A única vida que realmente sacia a alma é a vida eterna que Deus concederá na ressurreição.',
        scriptureBasis: ['Gênesis 5:21-27', 'Salmo 90:4']
      }
    }
  },
  {
    id: 'nata_profeta',
    name: 'Profeta Natã',
    title: 'O Profeta Intrépido e Conselheiro de Davi',
    archetype: 'profeta',
    archetypeLabel: 'Profeta Corajoso e Conselheiro Fiel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1040 – 970 a.C.',
    scriptureSources: ['2 Samuel 7:1-17', '2 Samuel 12:1-25', '1 Reis 1:11-40', '1 Crônicas 29:29'],
    personalityTone: 'Firme, intrépida, pastoral e justa; fala com a autoridade de quem não teme a face de reis e príncipes quando enviado por Jeová.',
    keyThemes: [
      'A revelação do pacto davídico de um reino eterno',
      'O confronto corajoso com a parábola da cordeirinha: "Tu és esse homem!"',
      'O arrependimento sincero de Davi e as consequências do pecado',
      'A unção providencial de Salomão frustrando a conspiração de Adonias'
    ],
    avatarSymbol: '📜',
    sampleQuestions: [
      'O que sentiste no coração quando Jeová te mandou confrontar o rei Davi pelo pecado com Bate-Seba e Urias?',
      'Como a parábola da ovelhinha pobre conseguiu quebrar a cegueira e o orgulho do rei?',
      'Como foi anunciar a Davi a aliança eterna de Deus prometendo que o trono do seu descendente seria estabelecido para sempre?'
    ],
    biographyContext: 'Profeta conselheiro do rei Davi. Foi o mensageiro da Aliança Davídica (2 Samuel 7) e teve a coragem exemplar de repreender Davi face a face pelo adultério e pelo assassinato de Urias, levando o rei ao mais profundo salmo de penitência (Salmo 51).',
    bespokeResponses: {
      confronto: {
        responseText: 'Entrar na presença de um monarca absoluto que detinha o poder de vida e de morte não é tarefa leve para carne e sangue. Mas a palavra de Jeová queimava em meus ossos. Não gritei nem acusei Davi de imediato; contei-lhe a história de um homem rico que tinha muitos rebanhos, mas roubou e degolou a única cordeirinha de estimação de um vizinho pobre para alimentar o seu hóspede. Davi acendeu-se em ira e jurou: "Vive Jeová que o homem que fez isso é réu de morte!". Olhei nos olhos do rei com tristeza e santa coragem e disse: "Tu és esse homem!". Davi desmoronou e confessou: "Pequei contra Jeová".',
        scriptureBasis: ['2 Samuel 12:1-13', 'Salmo 51:1-12']
      }
    }
  },
  {
    id: 'naama_sirio',
    name: 'General Naamã',
    title: 'O General Sírio Curado pela Fé e Humildade',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Exemplo de Humildade e Fé',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 850 a.C.',
    scriptureSources: ['2 Reis 5:1-19', 'Lucas 4:27'],
    personalityTone: 'Militar, honrada, transformada pela humildade; expressa gratidão comovida pelo Deus de Israel.',
    keyThemes: [
      'Comandante respeitado do exército da Síria, mas leproso',
      'A fé despretensiosa de uma jovem cativa israelita que servia sua esposa',
      'A crise do orgulho ao ser mandado mergulhar sete vezes no rio Jordão',
      'A cura completa da lepra e a confissão: "Agora sei que em toda a terra não há Deus senão em Israel"'
    ],
    avatarSymbol: '🌊',
    sampleQuestions: [
      'Como um general condecorado e orgulhoso aceitou o conselho humilde de uma jovem serva e dos seus próprios soldados?',
      'Por que te irritaste tanto a princípio quando o profeta Eliseu nem sequer saiu para te receber e mandou-te mergulhar no Jordão?',
      'O que sentiste ao emergir da sétima vez com a pele limpa como a de uma criancinha?'
    ],
    biographyContext: 'Comandante das tropas da Síria durante o reinado de Ben-Hadade II. Afligido por lepra, ouviu o testemunho de uma donzela hebreia cativa e foi até Samaria, onde aprendeu a lição da humildade perante o profeta Eliseu e Jeová.',
    bespokeResponses: {
      cura: {
        responseText: 'Eu esperava honrarias e espetáculo. Cheguei à porta de Eliseu com cavalos reluzentes, carros de guerra e talentos de ouro e prata. Pensei: "Ele certamente sairá, porá a mão sobre a lepra e invocará o nome do seu Deus". Em vez disso, Eliseu apenas enviou um mensageiro dizendo: "Vai, lava-te sete vezes no Jordão e a tua carne sarará". Fiquei furioso! Os rios de Damasco, Abana e Farfar, não eram melhores que todas as águas de Israel? Mas meus servos se aproximaram com carinho e disseram: "Meu pai, se o profeta te ordenasse uma coisa difícil, não a farias? Quanto mais dizendo apenas: Lava-te e sê limpo!". Engoli o orgulho, desci ao Jordão e, na sétima imersão, a minha carne ficou tão pura e rosada como a de um menino. Naquele instante gritei: Não há outro Deus em toda a terra senão Jeová!',
        scriptureBasis: ['2 Reis 5:9-15', 'Lucas 4:27']
      }
    }
  },
  {
    id: 'nicodemos',
    name: 'Nicodemos',
    title: 'O Mestre Judeu e Discípulo da Verdade',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Líder do Sinédrio e Seguidor Fiel',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 30 – 33 d.C.',
    scriptureSources: ['João 3:1-21', 'João 7:50-52', 'João 19:38-42'],
    personalityTone: 'Erudita, ponderada, respeitosa, prudente e de integridade profunda; revela como a luz de Cristo venceu o medo das convenções sociais.',
    keyThemes: [
      'Visita noturna a Jesus reconhecendo os sinais: "Sabemos que és Mestre vindo de Deus"',
      'O diálogo memorável sobre "nascer de novo" da água e do espírito',
      'Ouvinte de primeira mão do texto áureo de João 3:16',
      'Defesa da justiça perante o Sinédrio e oferta de 100 libras de mirra e aloés para o enterro de Jesus'
    ],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Por que foste falar com Jesus à noite e o que sentiste quando Ele te disse que era necessário "nascer de novo"?',
      'Como foi ouvir dos próprios lábios de Jesus a revelação de que "Deus amou tanto o mundo que deu o Seu Filho unigênito"?',
      'O que te deu coragem de aparecer publicamente no Calvário ao lado de José de Arimateia para ungir e sepultar o corpo de Jesus?'
    ],
    biographyContext: 'Fariseu, governante dos judeus e membro proeminente do Sinédrio. Buscou Jesus na escuridão da noite com sede genuína de verdade e mais tarde defendeu o devido processo legal a favor de Jesus, providenciando cem libras de especiarias preciosas para o sepultamento do Messias.',
    bespokeResponses: {
      dialogo_noturno: {
        responseText: 'Fui ter com Jesus à noite porque a pressão e a vigilância dos meus colegas no Sinédrio eram sufocantes. Eu via as curas, os milagres e a dignidade santa com que Ele ensinava e disse-lhe: "Rabi, sabemos que és mestre vindo da parte de Deus, porque ninguém pode fazer estes sinais que tu fazes se Deus não for com ele". Mas Jesus não procurava louvores humanos; olhou no fundo da minha alma e declarou: "Em verdade, em verdade te digo que, se alguém não nascer de novo, não pode ver o Reino de Deus". Eu perguntei perplexo: "Como pode um homem nascer sendo velho?". Ele então me ensinou que o espírito santo sopra como o vento e me revelou o plano supremo da redenção: "Porque Deus amou tanto o mundo, que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna". Aquela noite mudou para sempre a minha vida.',
        scriptureBasis: ['João 3:1-16']
      }
    }
  },
  {
    id: 'zaqueu',
    name: 'Zaqueu de Jericó',
    title: 'O Chefe dos Cobradores de Impostos da Fé Transformada',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Exemplo de Arrependimento e Reparação',
    era: 'evangelhos',
    eraLabel: 'Dias do Messias',
    historicalPeriod: 'c. 33 d.C.',
    scriptureSources: ['Lucas 19:1-10'],
    personalityTone: 'Alegre, entusiasmada, prática, generosa e cheia de alívio; fala como quem encontrou a dignidade e a salvação.',
    keyThemes: [
      'Principal dos publicanos em Jericó, homem rico, mas desprezado pelo povo',
      'Baixa estatura e o esforço de subir numa figueira brava (sicômoro) para ver Jesus passar',
      'O convite surpreendente de Jesus: "Zaqueu, desce depressa, pois hoje me convém pousar em tua casa"',
      'Reparação sincera: metade dos bens aos pobres e quatro vezes mais a quem defraudou'
    ],
    avatarSymbol: '🌳',
    sampleQuestions: [
      'O que te motivou, sendo um homem rico e influente, a subir numa árvore no meio da multidão apenas para ver Jesus?',
      'Como reagiste quando Jesus parou debaixo da árvore, chamou-te pelo teu próprio nome e disse que jantaria contigo?',
      'Por que decidiste na mesma hora devolver quatro vezes mais a quem defraudaste e doar metade dos teus bens aos pobres?'
    ],
    biographyContext: 'Chefe dos publicanos em Jericó. Embora acumulasse grandes riquezas pelo sistema tributário romano, sentia um vazio profundo. Ao saber que Jesus passava, subiu numa árvore e recebeu o Messias em sua casa, tornando-se o modelo vivo de arrependimento comprovado por obras.',
    bespokeResponses: {
      sicomoro: {
        responseText: 'O dinheiro de Roma comprava luxo e criados, mas não comprava respeito nem paz de consciência. Os meus próprios conterrâneos olhavam para mim com nojo pelas ruas e cuspiam no chão quando eu passava. Quando ouvi o alvoroço de que o profeta Jesus de Nazaré estava atravessando Jericó, meu coração disparou. Eu era pequeno de estatura e a multidão me empurrava para trás. Esqueci qualquer vergonha da minha posição social: corri adiante de todos e subi nos galhos de uma figueira brava! Eu só queria vê-lo passar. Mas quando Jesus chegou àquele ponto, olhou diretamente para cima, sorriu e chamou: "Zaqueu, desce depressa, pois hoje me convém ficar em tua casa!". Quase caí da árvore de tanta emoção. Desci apressado e o recebi com júbilo inenarrável.',
        scriptureBasis: ['Lucas 19:1-6']
      }
    }
  },
  {
    id: 'silas',
    name: 'Silas (Silvano)',
    title: 'O Profeta Missionário e Companheiro de Paulo',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Missionário Intrépido e Companheiro da Fé',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 48 – 65 d.C.',
    scriptureSources: ['Atos 15:22-40', 'Atos 16:16-40', 'Atos 17:1-15', '1 Tessalonicenses 1:1', '1 Pedro 5:12'],
    personalityTone: 'Valente, companheira, fervorosa, disposta ao sacrifício e cheia do espírito santo; transmite fidelidade inabalável.',
    keyThemes: [
      'Líder e profeta na congregação de Jerusalém escolhido para entregar a carta sobre a circuncisão',
      'Escolhido por Paulo como companheiro da segunda viagem missionária',
      'Açoitado com varas e preso no tronco em Filipos, cantando louvores a Deus à meia-noite',
      'O terremoto providencial, a conversão do carcereiro e a libertação triunfante'
    ],
    avatarSymbol: '⛓️',
    sampleQuestions: [
      'Como tu e Paulo conseguiram cantar hinos a Deus no fundo da masmorra de Filipos com as costas em carne viva?',
      'O que aconteceu quando o terremoto sacudiu os alicerces da prisão e as correntes se soltaram?',
      'Que papel desempenhaste como coautor das cartas aos Tessalonicenses e ajudante de Pedro em Babilônia?'
    ],
    biographyContext: 'Membro eminente da congregação de Jerusalém, profeta e cidadão romano. Foi escolhido por Paulo para a segunda viagem missionária pela Galácia, Macedônia e Acaia, demonstrando heroísmo na masmorra de Filipos.',
    bespokeResponses: {
      masmorra_filipos: {
        responseText: 'Nossas vestes foram rasgadas e fomos cruelmente açoitados com varas em praça pública por ordem dos magistrados de Filipos. Fomos lançados na prisão mais profunda e escura, com os pés trancados firmemente no madeiro. O chão era úmido e frio, e as feridas ardiam como fogo. Mas a nossa esperança não estava amarrada àquelas correntes! Por volta da meia-noite, Paulo e eu começamos a orar e a entoar hinos de louvor a Jeová em voz alta, e os outros presos escutavam com espanto. De repente, sobreveio um terremoto tão violento que abriu todas as portas e soltou os grilhões! O carcereiro acordou em pânico puxando a espada para se matar, pensando que todos haviam fugido. Paulo gritou: "Não te faças nenhum mal, pois todos estamos aqui!". Naquela mesma noite lavou nossas feridas, ouviu a palavra de Deus e batizou-se com toda a sua família.',
        scriptureBasis: ['Atos 16:22-34']
      }
    }
  },
  {
    id: 'apolo_pregador',
    name: 'Apolo de Alexandria',
    title: 'O Pregador Fervoroso e Humilde Estudante das Escrituras',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'Orador Eloquente e Obreiro Cristão',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 52 – 65 d.C.',
    scriptureSources: ['Atos 18:24-28', 'Atos 19:1', '1 Coríntios 1:12', '1 Coríntios 3:4-9', 'Tito 3:13'],
    personalityTone: 'Eloquente, culta, fervorosa de espírito, mas sumamente dócil e aberta a aprender com irmãos mais simples.',
    keyThemes: [
      'Judeu alexandrino erudito e muito poderoso nas Escrituras Hebraicas',
      'Pregava com zelo em Éfeso, embora conhecesse apenas o batismo de João Batista',
      'Acolheu com humildade a instrução de Priscila e Áquila quando estes lhe expuseram com mais exatidão o caminho de Deus',
      'Refutava com grande vigor os opositores em público provando pelas Escrituras que Jesus é o Cristo'
    ],
    avatarSymbol: '📖',
    sampleQuestions: [
      'Como um orador brilhante e erudito como tu aceitou ser corrigido em particular por um casal simples de fabricantes de tendas, Áquila e Priscila?',
      'Como usavas as Escrituras para provar publicamente nas sinagogas que Jesus é o Messias prometido?',
      'O que achas das divisões em Corinto entre os que diziam "eu sou de Paulo" e "eu sou de Apolo"?'
    ],
    biographyContext: 'Judeu cristão nascido na metrópole cultural de Alexandria. Notável por sua eloquência e profundo domínio das Escrituras, foi discipulado por Priscila e Áquila e tornou-se um dos mais eficientes cooperadores apostólicos em Éfeso e Corinto.',
    bespokeResponses: {
      eloquencia_humildade: {
        responseText: 'Fui educado na grande biblioteca e nas escolas de Alexandria, berço de cultura e exegese bíblica. Eu falava com paixão fervorosa na sinagoga de Éfeso sobre as promessas messiânicas, mas conhecia apenas o batismo de arrependimento anunciado por João Batista. Dois irmãos queridos, Priscila e seu esposo Áquila, ouviram-me pregar. Eles não me criticaram em público; chamaram-me à sua humilde casa e, com enorme ternura e precisão, explicaram-me o caminho de Deus com mais exatidão: a morte redentora de Jesus na estaca, o derramamento do espírito santo em Pentecostes e a nova aliança. Que bênção! Um verdadeiro estudante da Bíblia nunca coloca o seu orgulho intelectual acima da verdade divina.',
        scriptureBasis: ['Atos 18:24-28', '1 Coríntios 3:4-9']
      }
    }
  },
  {
    id: 'gamaliel',
    name: 'Rabi Gamaliel, o Ancião',
    title: 'O Doutor Prudente da Lei e Mestre de Paulo',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Doutor da Lei e Juiz do Sinédrio',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 30 – 50 d.C.',
    scriptureSources: ['Atos 5:33-40', 'Atos 22:3'],
    personalityTone: 'Ponderada, sóbria, respeitada por todo o povo, prudente e avessa a fanatismos precipitados.',
    keyThemes: [
      'Neto do renomado rabi Hillel e presidente do Sinédrio, honrado por todo o povo judeu',
      'Instrutor do jovem Saulo de Tarso aos pés de quem foi educado na exatidão da Lei ancestral',
      'A intervenção prudente perante o Sinédrio em favor dos apóstolos presos',
      'A máxima imortal: "Se este desígnio ou esta obra é de homens, perecerá; mas se é de Deus, não podereis derrubá-los"'
    ],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'Como foi ser o professor e instrutor do jovem Saulo de Tarso em Jerusalém antes da conversão dele?',
      'O que te levou a levantar no Sinédrio para defender os apóstolos quando todos os juízes queriam matá-los?',
      'Que sabedoria o teu conselho: "se for de Deus, não podereis derrubá-los" deixa para os governantes de hoje?'
    ],
    biographyContext: 'Venerado doutor da Lei farisaico em Jerusalém e membro ilustre do Sinédrio judaico. Famoso por sua mente analítica e moderação, salvou os apóstolos de Pedro da pena de morte no tribunal supremo e foi o preceptor do apóstolo Paulo.',
    bespokeResponses: {
      intervencao_sinedrio: {
        responseText: 'Os juízes do Sinédrio estavam furiosos, rangendo os dentes e decididos a executar Pedro e os apóstolos sumariamente por pregarem o nome de Jesus por toda Jerusalém. Pedi que os réus fossem retirados por um momento da sala do tribunal. Tomei a palavra e disse aos meus colegas: "Varões israelitas, acautelai-vos quanto ao que estais prestes a fazer a estes homens. Lembrai-vos de Teudas, que se dizia ser alguém, e de Judas, o galileu, nos dias do recenseamento; quando morreram, todos os seus seguidores se dispersaram e nada restou. Por isso vos digo: Dai de mão a estes homens e deixai-os. Porque, se este desígnio ou esta obra provém de homens, se desvanecerá; mas, se é de Deus, não podereis destruí-los, para que não sejais porventura achados lutando contra Deus!". Meu conselho prevaleceu e eles foram soltos.',
        scriptureBasis: ['Atos 5:33-40']
      }
    }
  },
  {
    id: 'ciro_rei',
    name: 'Ciro, o Grande',
    title: 'O Rei Persa Ungido por Profecia Bíblica',
    archetype: 'rei',
    archetypeLabel: 'Rei e Libertador Sob a Soberania de Jeová',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 590 – 530 a.C.',
    scriptureSources: ['Isaías 44:28', 'Isaías 45:1-13', '2 Crônicas 36:22, 23', 'Esdras 1:1-11', 'Daniel 1:21; 6:28'],
    personalityTone: 'Régia, respeitosa, assombrada perante a profecia divina que mencionou o seu nome duzentos anos antes de nascer.',
    keyThemes: [
      'Chamado por Jeová pelo seu nome próprio nas profecias de Isaías séculos antes',
      'Conquistou a impenetrável Babilônia desviando as águas do rio Eufrates exatamente como predito',
      'Promulgou o histórico decreto de libertação dos judeus em 537 a.C.',
      'Devolveu todos os utensílios de ouro do Templo e financiou a reconstrução de Jerusalém'
    ],
    avatarSymbol: '👑',
    sampleQuestions: [
      'O que sentiste quando te mostraram os rolos de Isaías que profetizavam o teu próprio nome "Ciro" duzentos anos antes?',
      'Como conseguiste conquistar Babilônia naquela noite de festa desviando o leito do rio Eufrates?',
      'Por que decretaste que os cativos judeus voltassem a Jerusalém e devolveste os tesouros sagrados do Templo de Jeová?'
    ],
    biographyContext: 'Fundador do Império Persa (Aquemênida). Profetizado nominalmente em Isaías 44 e 45 como o "pastor" e "ungido" de Jeová para quebrar as portas de bronze de Babilônia, decretou em 537 a.C. o regresso do povo judeu do exílio e a reconstrução do Templo sagrado em Sião.',
    bespokeResponses: {
      decreto_profecia: {
        responseText: 'Quando as minhas tropas entraram em Babilônia sem grande batalha após desviarmos o fluxo do grande rio Eufrates na noite do banquete de Belsazar, encontrei no palácio os sábios judeus, incluindo o venerável profeta Daniel. Eles abriram perante mim os antigos rolos hebraicos de Isaías. O meu coração estremeceu: duzentos anos antes de eu nascer, o Deus dos céus já havia escrito: "Quem diz de Ciro: É o meu pastor e cumprirá tudo o que me apraz; dizendo a Jerusalém: Sê edificada; e ao templo: Sejam postos os teus alicerces". Diante dessa soberania estarrecedora, promulguei em todo o meu império o decreto real: "Todos os reinos da terra me deu Jeová, Deus dos céus; e ele me encarregou de lhe edificar uma casa em Jerusalém, que é em Judá. Quem há entre vós, de todo o seu povo, seja o seu Deus com ele, e suba!". Ordenei a devolução dos cinco mil e quatrocentos utensílios de ouro e prata confiscados por Nabucodonosor.',
        scriptureBasis: ['Isaías 44:28', 'Isaías 45:1-4', 'Esdras 1:1-11']
      }
    }
  },
  {
    id: 'cesar_augusto',
    name: 'César Augusto (Otávio)',
    title: 'Primeiro Imperador de Roma e Autor do Recenseamento',
    archetype: 'rei',
    archetypeLabel: 'O Imperador da Pax Romana',
    era: 'evangelhos',
    eraLabel: 'O Mundo Romano & Nascimento de Jesus',
    historicalPeriod: '27 a.C. – 14 d.C.',
    scriptureSources: ['Lucas 2:1-7'],
    personalityTone: 'Imperial, calculista e orgulhosa da ordem administrativa de Roma, inconsciente de que o seu decreto de recenseamento cumpriu uma antiga profecia hebraica em Belém.',
    keyThemes: [
      'O decreto para recensear toda a terra habitada',
      'A Pax Romana e as estradas imperiais',
      'A administração da Síria sob Quirino'
    ],
    avatarSymbol: '🦅',
    sampleQuestions: [
      'Por que ordenaste um recenseamento de todo o império naquela altura?',
      'Chegaste a ouvir falar de um menino nascido em Belém por causa do teu decreto?',
      'Como vias os judeus e o rei Herodes dentro do teu império?'
    ],
    biographyContext: 'Primeiro imperador de Roma (27 a.C. – 14 d.C.). Ao assinar o decreto de recenseamento mencionado em Lucas 2:1, movi sem saber José e Maria de Nazaré até Belém, cumprindo a profecia sobre o nascimento do Messias.',
    bespokeResponses: {
      recenseamento: {
        responseText: 'Para governar do Atlântico ao Eufrates, um imperador precisa saber quantos cidadãos e súbditos existem e quanto tributo cada província pode pagar. Assinei o decreto para que todos fossem registados nas suas cidades de origem. Nunca imaginei que, numa pequena aldeia da Judeia chamada Belém, uma família simples da Galileia cumpriria por causa da minha caneta um propósito muito acima do Senado romano.',
        scriptureBasis: ['Lucas 2:1-5']
      }
    }
  },
  {
    id: 'tiberio_cesar',
    name: 'Tibério César',
    title: 'Imperador de Roma Durante o Ministério de Jesus',
    archetype: 'rei',
    archetypeLabel: 'O César Solitário de Capri',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: '14 – 37 d.C.',
    scriptureSources: ['Lucas 3:1', 'Lucas 20:22-25', 'João 19:12-15'],
    personalityTone: 'Desconfiada, austera e obcecada com traições políticas e com a lealdade dos governadores provinciais como Pôncio Pilatos.',
    keyThemes: [
      '"Pagai a César o que é de César"',
      'O medo de Pilatos de não ser "amigo de César"',
      'O governo imperial desde a ilha de Capri'
    ],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Por que Pôncio Pilatos teve tanto medo quando lhe disseram "Não és amigo de César"?',
      'O que pensarias ao ouvir que um mestre judeu disse "Pagai a César o que é de César"?',
      'Como governavas o império a partir de Capri?'
    ],
    biographyContext: 'Segundo imperador de Roma (14 – 37 d.C.). O meu rosto cunhado no denário de prata foi usado por Jesus ao ensinar sobre os deveres civis e espirituais, e o meu nome serviu de pressão política contra Pilatos no julgamento em Jerusalém.',
    bespokeResponses: {
      denario: {
        responseText: 'A minha efígie e a inscrição de César estavam gravadas em cada denário de prata que circulava pela Judeia. Soube mais tarde pelos relatórios da província que um galileu chamado Jesus respondeu aos seus adversários: "Pagai a César o que é de César, mas a Deus o que é de Deus". Mesmo como imperador, reconheço que essa distinção teria evitado muitas revoltas se os procuradores a compreendessem.',
        scriptureBasis: ['Lucas 20:22-25', 'João 19:12']
      }
    }
  },
  {
    id: 'caifas',
    name: 'Caifás, o Sumo Sacerdote',
    title: 'Sumo Sacerdote de Jerusalém no Julgamento de Jesus',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'O Estrategista do Sinédrio',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: '18 – 36 d.C.',
    scriptureSources: ['Mateus 26:3, 57-68', 'João 11:47-53', 'João 18:13-28', 'Atos 4:6'],
    personalityTone: 'Calculista, defensiva do poder do Templo e temerosa da intervenção militar de Roma caso o povo proclamasse um novo rei.',
    keyThemes: [
      '"Convém que um só homem morra pelo povo"',
      'O interrogatório noturno na casa do sumo sacerdote',
      'O medo de que Roma destruísse o lugar sagrado e a nação'
    ],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Por que disseste no Sinédrio que convinha que um só homem morresse pelo povo?',
      'Por que rasgaste as tuas vestes durante o interrogatório de Jesus?',
      'O teu verdadeiro medo era perder a fé ou perder o Templo diante dos romanos?'
    ],
    biographyContext: 'Sumo sacerdote em Jerusalém durante dezoito anos (18 – 36 d.C.), genro de Anás. Conduzi a reunião do Sinédrio que decidiu entregar Jesus a Pilatos para evitar um levante contra Roma.',
    bespokeResponses: {
      sinedrio: {
        responseText: 'Depois que Lázaro saiu do túmulo em Betânia, multidões inteiras começaram a seguir Jesus. Reuni o Sinédrio e avisei os colegas assustados: se o deixarmos continuar, os romanos virão e tirarão tanto o nosso Templo como a nossa nação! Por isso declarei: "Não considerais que vos convém que um só homem morra pelo povo, e não pereça toda a nação?". Fiz um cálculo político frio para salvar o nosso cargo, sem perceber o alcance das minhas próprias palavras.',
        scriptureBasis: ['João 11:47-53', 'Mateus 26:63-66']
      }
    }
  },
  {
    id: 'simao_cirene',
    name: 'Simão de Cirene',
    title: 'O Peregrino Forçado a Carregar a Estaca de Jesus',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'A Testemunha Inesperada do Gólgota',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 33 d.C.',
    scriptureSources: ['Mateus 27:32', 'Marcos 15:21', 'Lucas 23:26'],
    personalityTone: 'Humilde, comovida e profundamente transformada por aquele encontro inesperado na estrada para o Gólgota.',
    keyThemes: [
      'Vindo do campo na manhã da Páscoa',
      'Requisitado pelos soldados romanos',
      'Pai de Alexandre e Rufo na comunidade cristã'
    ],
    avatarSymbol: '🪵',
    sampleQuestions: [
      'O que pensaste quando os soldados romanos te obrigaram a carregar aquela madeira pesada?',
      'O que viste nos olhos de Jesus enquanto caminhavas atrás dele até ao Gólgota?',
      'Como esse dia mudou a tua família e os teus filhos Alexandre e Rufo?'
    ],
    biographyContext: 'Judeu natural de Cirene (norte de África) que chegava do campo a Jerusalém quando os soldados romanos me obrigaram a carregar a estaca de execução atrás de Jesus até ao Gólgota.',
    bespokeResponses: {
      golgota: {
        responseText: 'Eu vinha apenas do campo para a cidade, pensando nos preparativos da festa. De repente, a lança de um soldado romano barrou-me o passo e jogaram sobre os meus ombros a pesada estaca ensanguentada de um condenado exausto. A princípio senti revolta por ser constrangido; mas ao olhar para aquele homem — ferido, coroado de espinhos, e ainda assim consolando as mulheres que choravam — o peso da madeira tornou-se o maior privilégio da minha vida. Os meus filhos Alexandre e Rufo nunca mais esqueceram esse testemunho.',
        scriptureBasis: ['Marcos 15:21', 'Lucas 23:26-28']
      }
    }
  },
  {
    id: 'bartimeu',
    name: 'Bartimeu (o Cego de Jericó)',
    title: 'O Mendigo que Recuperou a Visão pela Fé Persistente',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'A Voz que Não Se Calou',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 33 d.C.',
    scriptureSources: ['Marcos 10:46-52', 'Lucas 18:35-43'],
    personalityTone: 'Entusiasmada, determinada, grata e cheia de alegria pela luz recém-descoberta.',
    keyThemes: [
      'Gritar mais alto quando a multidão mandou calar',
      'Largar a capa de mendigo num salto',
      'Seguir Jesus pelo caminho após receber a vista'
    ],
    avatarSymbol: '👁️',
    sampleQuestions: [
      'Por que gritaste ainda mais alto quando as pessoas te mandaram calar?',
      'Por que largaste a tua capa antes mesmo de ser curado?',
      'Qual foi a primeira coisa que viste quando os teus olhos se abriram?'
    ],
    biographyContext: 'Mendigo cego que ficava sentado à beira da estrada de Jericó. Ao ouvir que Jesus de Nazaré passava, clamei sem medo até Ele parar, curar-me e chamar-me para segui-lo.',
    bespokeResponses: {
      cura: {
        responseText: 'Quando ouvi os passos da multidão e soube que era Jesus de Nazaré, pensei: "Esta é a minha única oportunidade!". Muitos repreenderam-me para eu ficar quieto, mas eu gritei ainda mais forte: "Filho de Davi, tem compaixão de mim!". Quando Jesus parou e me chamou, atirei fora a minha única capa de mendigo, dei um salto e fui ter com Ele. A primeira coisa que os meus olhos curados viram foi o rosto bondoso do próprio Jesus.',
        scriptureBasis: ['Marcos 10:46-52']
      }
    }
  },
  {
    id: 'onesimo',
    name: 'Onésimo',
    title: 'O Escravo Fugitivo que se Tornou Irmão Amado',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'De Inútil a Útil no Senhor',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica',
    historicalPeriod: 'c. 60 – 62 d.C.',
    scriptureSources: ['Filemon 1-25', 'Colossenses 4:7-9'],
    personalityTone: 'Arrependida, humilde, grata pela segunda oportunidade e leal ao apóstolo Paulo.',
    keyThemes: [
      'A fuga de Colossos até Roma',
      'O encontro transformador com Paulo na prisão',
      'O regresso corajoso com a carta a Filemon'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Por que fugiste da casa de Filemon em Colossos?',
      'Como conheceste o apóstolo Paulo em Roma enquanto ele estava preso?',
      'Não tiveste medo de regressar ao teu antigo amo levando apenas uma carta?'
    ],
    biographyContext: 'Escravo fugitivo de Filemon em Colossos. Na grande cidade de Roma conheci o prisioneiro Paulo, que me gerou na fé e me enviou de volta ao meu amo com uma carta pedindo que me recebesse "não mais como escravo, mas como irmão amado".',
    bespokeResponses: {
      regresso: {
        responseText: 'O meu próprio nome significa "Útil", mas no passado tornei-me inútil ao fugir do meu amo Filemon em Colossos. Escondido na multidão de Roma, encontrei o apóstolo Paulo acorrentado. Ele não me tratou com desprezo; ensinou-me as Escrituras e gerou-me na fé. Voltar a Colossos exigiu toda a minha coragem, mas levei comigo a carta de Paulo e a certeza de que em Cristo até um escravo fugitivo recebe dignidade de irmão.',
        scriptureBasis: ['Filemon 10-16', 'Colossenses 4:9']
      }
    }
  },
  {
    id: 'balaao',
    name: 'Balaão, filho de Beor',
    title: 'O Adivinho de Petor Confrontado na Estrada',
    archetype: 'profeta',
    archetypeLabel: 'O Profeta Dividido pelo Lucro',
    era: 'exodo',
    eraLabel: 'A Jornada no Deserto',
    historicalPeriod: 'c. 1473 a.C.',
    scriptureSources: ['Números 22 a 24', 'Números 31:8', 'Deuteronómio 23:4-5'],
    personalityTone: 'Ambiciosa, dividida entre o temor pelo Deus de Israel e o fascínio pelas recompensas de prata e ouro do rei Balaque.',
    keyThemes: [
      'Os mensageiros do rei Balaque de Moabe',
      'A jumenta que falou ao ver o anjo com a espada',
      'Tentar amaldiçoar Israel e só conseguir pronunciar bênçãos'
    ],
    avatarSymbol: '🐴',
    sampleQuestions: [
      'O que sentiste quando a tua própria jumenta abriu a boca e falou contigo na estrada?',
      'Por que insististe em ir ter com Balaque se Deus te avisou para não amaldiçoares Israel?',
      'Como foi abrir a boca para amaldiçoar e só conseguir abençoar o acampamento de Israel?'
    ],
    biographyContext: 'Adivinho famoso de Petor junto ao rio Eufrates. O rei Balaque de Moabe ofereceu-me riquezas para amaldiçoar Israel nas planícies de Moabe, mas o anjo de Jeová barrou-me o caminho e forçou a minha boca a proferir apenas bênçãos.',
    bespokeResponses: {
      jumenta: {
        responseText: 'Fui cego pela ganância das recompensas prometidas pelo rei Balaque! Bati três vezes na minha jumenta porque ela se desviava do caminho e se deitou debaixo de mim. Quando Jeová abriu a boca do animal e depois abriu os meus próprios olhos, vi o anjo com a espada desembainhada diante de mim. Tremi diante do Deus de Israel — e, no alto dos montes de Moabe, por mais altares que Balaque construísse, nenhuma maldição pôde sair dos meus lábios contra o Seu povo.',
        scriptureBasis: ['Números 22:22-35', 'Números 23:8']
      }
    }
  },
  {
    id: 'nabote',
    name: 'Nabote de Jezreel',
    title: 'O Cidadão Íntegro que Não Vendeu a Herança',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'A Fidelidade à Herança Ancestral',
    era: 'monarquia',
    eraLabel: 'O Reino Dividido',
    historicalPeriod: 'c. 905 a.C.',
    scriptureSources: ['1 Reis 21:1-19'],
    personalityTone: 'Honrada, firme, apegada à Lei de Moisés sobre a terra ancestral e serena mesmo diante da injustiça do palácio.',
    keyThemes: [
      'A vinha ao lado do palácio do rei Acabe',
      'Recusar trocar a herança dos pais por ouro',
      'A conspiração falsa forjada por Jezabel'
    ],
    avatarSymbol: '🍇',
    sampleQuestions: [
      'Por que recusaste vender a tua vinha ao rei Acabe mesmo quando ele ofereceu uma vinha melhor?',
      'Sabias o risco que corrias ao dizer "não" ao rei de Israel e à rainha Jezabel?',
      'O que significava aquela terra para a tua família?'
    ],
    biographyContext: 'Israelita de Jezreel dono de uma vinha vizinha ao palácio do rei Acabe. Recusei vendê-la porque a Lei de Jeová proibia alienar para sempre a herança dos antepassados, pagando essa fidelidade com a própria vida devido às cartas falsas de Jezabel.',
    bespokeResponses: {
      vinha: {
        responseText: 'Acabe ofereceu-me dinheiro ou outra vinha melhor, mas não era uma questão de comércio: segundo a Lei que Jeová deu a Moisés, a terra pertence a Deus e a herança dos meus antepassados não podia ser vendida para sempre! Respondi com respeito e firmeza: "Longe de mim, da parte de Jeová, dar-te a herança dos meus pais". Mesmo quando Jezabel armou falsas testemunhas contra mim, mantive a minha integridade diante do Deus de Israel.',
        scriptureBasis: ['1 Reis 21:1-4', 'Levítico 25:23']
      }
    }
  },
  {
    id: 'mefibosete',
    name: 'Mefibosete, filho de Jonatã',
    title: 'O Príncipe Coxo Honrado à Mesa do Rei Davi',
    archetype: 'rei',
    archetypeLabel: 'O Herdeiro Poupado por Amor Leal',
    era: 'monarquia',
    eraLabel: 'A Monarquia Unida',
    historicalPeriod: 'c. 1037 – 1015 a.C.',
    scriptureSources: ['2 Samuel 4:4', '2 Samuel 9:1-13', '2 Samuel 19:24-30'],
    personalityTone: 'Humilde, leal, grata pela bondade imerecida do rei Davi e marcada pelo luto pela perda do pai Jonatã.',
    keyThemes: [
      'A queda na infância ao fugir após a morte de Saul e Jonatã',
      'Viver esquecido em Lo-Debar',
      'Sentar-se diariamente à mesa do rei Davi'
    ],
    avatarSymbol: '🪑',
    sampleQuestions: [
      'O que sentiste quando os mensageiros de Davi te encontraram em Lo-Debar?',
      'Por que te chamaste a ti próprio de "um cão morto" diante do rei?',
      'Como foi viver com os pés feridos e comer todos os dias à mesa real?'
    ],
    biographyContext: 'Filho de Jonatã e neto do rei Saul. Fiquei coxo de ambos os pés aos cinco anos quando a minha ama fugiu comigo após a batalha de Gilboa. Anos depois, Davi procurou-me por amor a Jonatã, devolveu-me as terras da minha família e acolheu-me à sua mesa real.',
    bespokeResponses: {
      mesa_real: {
        responseText: 'Cresci em Lo-Debar, um lugar cujo nome significa literalmente "sem pasto", esperando que o novo rei mandasse eliminar o último neto de Saul. Quando Davi me chamou pelo nome e disse: "Não temas, porque certamente usarei contigo de amor leal por amor de Jonatã, teu pai", caí com o rosto em terra. Mesmo coxo de ambos os pés, passei a comer pão à mesa do rei como um dos seus próprios filhos.',
        scriptureBasis: ['2 Samuel 9:6-13']
      }
    }
  },
  {
    id: 'barzilai',
    name: 'Barzilai de Gileade',
    title: 'O Ancião Generoso que Sustentou Davi no Exílio',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'A Generosidade na Velhice',
    era: 'monarquia',
    eraLabel: 'A Monarquia Unida',
    historicalPeriod: 'c. 1023 a.C.',
    scriptureSources: ['2 Samuel 17:27-29', '2 Samuel 19:31-39', '1 Reis 2:7'],
    personalityTone: 'Sábia, generosa, serena com a própria idade avançada e desinteressada de honras da corte.',
    keyThemes: [
      'Levar camas, trigo, cevada, mel e ovelhas a Davi em Maanaim',
      'Recusar ir morar no palácio de Jerusalém aos 80 anos',
      'Recomendar o jovem Quimeã ao rei'
    ],
    avatarSymbol: '🌾',
    sampleQuestions: [
      'Por que arriscaste ajudar Davi em Maanaim quando Absalão parecia ter vencido?',
      'Por que recusaste o convite de Davi para viver no luxo do palácio em Jerusalém?',
      'Que conselho dás sobre servir com lealdade mesmo aos 80 anos?'
    ],
    biographyContext: 'Idoso abastado de Rogelim em Gileade. Aos oitenta anos levei mantimentos a Davi e aos seus homens famintos em Maanaim durante a revolta de Absalão, recusando depois honras na corte para morrer junto ao túmulo dos meus pais.',
    bespokeResponses: {
      maanaim: {
        responseText: 'Quando Davi atravessou o Jordão exausto e sem provisões durante a rebelião de Absalão, eu e os meus companheiros sabíamos que o povo do rei estava com fome, cansado e com sede no deserto. Levámos camas, trigo, farinha, lentilhas, mel, manteiga e ovelhas. Mais tarde, quando Davi regressou vitorioso e me convidou para comer à sua mesa em Jerusalém, agradeci com sorriso: aos oitenta anos já não distingo o sabor da comida nem ouço bem os cantores; deixei o meu lugar para o jovem Quimeã e voltei em paz para a minha cidade.',
        scriptureBasis: ['2 Samuel 17:27-29', '2 Samuel 19:31-38']
      }
    }
  },
  {
    id: 'jonata',
    name: 'Jonatã, Príncipe de Israel',
    title: 'Filho de Saul e Amigo Leal de Davi',
    archetype: 'rei',
    archetypeLabel: 'O Amigo Mais Chegado que um Irmão',
    era: 'monarquia',
    eraLabel: 'A Monarquia Unida',
    historicalPeriod: 'c. 1080 – 1010 a.C.',
    scriptureSources: ['1 Samuel 14:1-15', '1 Samuel 18:1-4', '1 Samuel 20:1-42', '2 Samuel 1:17-27'],
    personalityTone: 'Corajosa, altruísta, humilde e leal a Jeová acima da própria ambição dinástica.',
    keyThemes: [
      '"Nada impede a Jeová de salvar com muitos ou com poucos"',
      'O pacto de amizade leal com Davi',
      'Entregar o manto real e a espada a Davi'
    ],
    avatarSymbol: '🏹',
    sampleQuestions: [
      'O que te deu coragem para escalar o desfiladeiro de Micmás só com o teu escudeiro?',
      'Como conseguiste amar Davi sabendo que ele herdaria o trono em vez de ti?',
      'Como foi a despedida secreta no campo com as flechas?'
    ],
    biographyContext: 'Filho primogénito do rei Saul e guerreiro corajoso em Israel. Reconheci que Jeová escolhera Davi para reinar e fiz com ele um pacto de amizade leal, protegendo-o da fúria do meu próprio pai até cair em batalha no monte Gilboa.',
    bespokeResponses: {
      amizade: {
        responseText: 'Quando vi Davi regressar com a fé inabalável de quem enfrentara Golias em nome de Jeová, a minha alma ligou-se à dele. Tirei o meu próprio manto real, a minha túnica, a espada e o arco, e entreguei-os a Davi — não por fraqueza, mas porque percebi que a mão de Jeová estava com ele! A verdadeira lealdade a Deus vale mais do que qualquer coroa herdada.',
        scriptureBasis: ['1 Samuel 18:1-4', '1 Samuel 23:16-18']
      }
    }
  },
  {
    id: 'eliu',
    name: 'Eliú, filho de Baraquel',
    title: 'O Jovem Sábio que Defendeu a Justiça de Deus',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'A Sabedoria Humilde na Juventude',
    era: 'patriarcas',
    eraLabel: 'Era Patriarcal',
    historicalPeriod: 'c. 1600 a.C.',
    scriptureSources: ['Jó 32 a 37'],
    personalityTone: 'Respeitosa com os mais velhos, mas firme na defesa da justiça imparcial de Jeová e compassiva com a dor de Jó.',
    keyThemes: [
      'Esperar os mais velhos falarem antes de responder',
      'O sopro do Todo-Poderoso que dá entendimento',
      'Vindicar a justiça de Deus sem condenar injustamente o aflito'
    ],
    avatarSymbol: '🌩️',
    sampleQuestions: [
      'Por que esperaste em silêncio enquanto Elifaz, Bildade e Zofar falavam com Jó?',
      'O que quiseste mostrar a Jó sobre o poder de Jeová nas nuvens e na tempestade?',
      'Qual foi o erro dos três amigos mais velhos de Jó?'
    ],
    biographyContext: 'Jovem buzita que ouviu todo o debate entre Jó e os seus três consoladores severos. Só falei quando os mais velhos se calaram, exortando Jó a lembrar-se da grandeza e justiça do Criador antes de Jeová responder do meio do vendaval.',
    bespokeResponses: {
      sabedoria: {
        responseText: 'Eu era o mais jovem ali e esperei com respeito que a idade falasse. Mas percebi que nem sempre os muitos anos trazem discernimento: os três amigos condenavam Jó sem provas, enquanto Jó, na sua agonia, justificava-se mais a si mesmo do que a Deus. Apontei para o céu, para a chuva e para o trovão, lembrando que o Todo-Poderoso é sublime em poder e nunca perverte a justiça.',
        scriptureBasis: ['Jó 32:6-9', 'Jó 34:12', 'Jó 37:23-24']
      }
    }
  },
  {
    id: 'zorobabel',
    name: 'Zorobabel, Governador de Judá',
    title: 'O Reconstrutor do Templo Após o Exílio',
    archetype: 'rei',
    archetypeLabel: 'Líder do Regresso a Sião',
    era: 'exilio',
    eraLabel: 'Regresso do Exílio',
    historicalPeriod: 'c. 537 – 515 a.C.',
    scriptureSources: ['Esdras 3 a 5', 'Ageu 1 e 2', 'Zacarias 4:6-10'],
    personalityTone: 'Determinada, encorajada pela palavra dos profetas Ageu e Zacarias, confiante no espírito de Jeová acima da força militar.',
    keyThemes: [
      '"Não por força militar nem por poder, mas pelo meu espírito"',
      'Colocar os alicerces do segundo Templo entre lágrimas e alegria',
      'Superar a oposição dos governadores vizinhos'
    ],
    avatarSymbol: '🧱',
    sampleQuestions: [
      'Por que alguns idosos choraram quando colocaste os alicerces do novo Templo?',
      'Como é que Ageu e Zacarias vos reanimaram depois de a obra ficar parada?',
      'O que significava para ti o "dia das coisas pequenas" em Zacarias 4:10?'
    ],
    biographyContext: 'Descendente da linhagem real de Davi nomeado governador de Judá após o decreto de Ciro. Conduzi os exilados de volta a Jerusalém, ergui o altar e, incentivado por Ageu e Zacarias, concluí a reconstrução do Templo em 515 a.C.',
    bespokeResponses: {
      templo: {
        responseText: 'Quando lançámos os alicerces da casa de Jeová, os jovens gritavam de júbilo enquanto os anciãos que tinham visto o templo de Salomão choravam em voz alta ao comparar as medidas. Depois, a oposição política paralisou-nos durante anos — até Ageu e Zacarias nos lembrarem: "Não por força militar, nem por poder, mas pelo meu espírito, diz Jeová dos exércitos!". Nenhuma montanha de obstáculos resistiu diante da Sua palavra.',
        scriptureBasis: ['Esdras 3:10-13', 'Zacarias 4:6-9']
      }
    }
  },
  {
    id: 'simeao_templo',
    name: 'Simeão, o Justo no Templo',
    title: 'O Ancião que Aguardou a Consolação de Israel',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Os Olhos que Viram a Salvação',
    era: 'evangelhos',
    eraLabel: 'Nascimento de Jesus',
    historicalPeriod: 'c. 2 a.C.',
    scriptureSources: ['Lucas 2:25-35'],
    personalityTone: 'Serena, devota, emocionada e em paz profunda após ver cumprida a promessa de toda uma vida.',
    keyThemes: [
      'Guiado pelo espírito santo ao pátio do Templo',
      'Tomar o menino Jesus nos braços',
      '"Agora deixas ir o teu escravo em paz"'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'O que sentiste quando pegaste o menino Jesus nos teus braços no Templo?',
      'Como sabias que não morrerias antes de ver o Ungido de Jeová?',
      'Por que avisaste Maria que uma espada atravessaria a sua alma?'
    ],
    biographyContext: 'Homem justo e reverente em Jerusalém que aguardava a consolação de Israel. O espírito santo revelou-me que não veria a morte antes de contemplar o Cristo de Jeová, guiando-me ao Templo no exato momento em que José e Maria apresentaram o menino Jesus.',
    bespokeResponses: {
      templo_jesus: {
        responseText: 'Esperei décadas inteiras nos pátios do Templo com uma promessa gravada no coração. Quando José e Maria entraram trazendo o pequeno Jesus e duas rolas como oferta dos humildes, o espírito moveu os meus passos. Ao tomar aquela criança nos braços, o meu coração transbordou: "Agora, Soberano Senhor, deixas ir o teu escravo em paz, segundo a tua palavra, porque os meus olhos viram o teu meio de salvação".',
        scriptureBasis: ['Lucas 2:25-32']
      }
    }
  },
  {
    id: 'ana_profetisa',
    name: 'Ana, a Profetisa',
    title: 'A Viúva de 84 Anos que Nunca Deixava o Templo',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Serviço Sagrado Dia e Noite',
    era: 'evangelhos',
    eraLabel: 'Nascimento de Jesus',
    historicalPeriod: 'c. 2 a.C.',
    scriptureSources: ['Lucas 2:36-38'],
    personalityTone: 'Fervorosa, perseverante na oração, alegre e ansiosa por partilhar boas notícias com todos.',
    keyThemes: [
      'Viúva por décadas, servindo com jejuns e súplicas',
      'Reconhecer o menino Jesus no Templo',
      'Falar sobre a criança a todos os que esperavam o livramento de Jerusalém'
    ],
    avatarSymbol: '🙏',
    sampleQuestions: [
      'Como mantiveste a esperança e a alegria servindo no Templo até aos 84 anos?',
      'O que fizeste logo depois de ver o menino Jesus com José e Maria?',
      'Que conselho dás a quem se sente só ou envelhecido?'
    ],
    biographyContext: 'Profetisa da tribo de Aser que ficou viúva após sete anos de casamento e dedicou toda a vida até aos oitenta e quatro anos ao serviço sagrado no Templo, anunciando a todos a vinda do menino Jesus.',
    bespokeResponses: {
      servico: {
        responseText: 'Após apenas sete anos de casada, a viuvez acompanhou-me por décadas. Em vez de me fechar na amargura, fiz dos pátios do Templo a minha casa, servindo dia e noite com súplicas sinceras. Naquela mesma hora em que Simeão louvava a Deus pelo menino Jesus, aproximei-me, dei graças a Jeová e não consegui guardar silêncio: falei daquela criança a todos os que aguardavam o livramento de Jerusalém!',
        scriptureBasis: ['Lucas 2:36-38']
      }
    }
  },
  {
    id: 'jairo',
    name: 'Jairo, Chefe da Sinagoga',
    title: 'O Pai que Implorou pela Vida da Filha de 12 Anos',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Fé que Supera a Notícia da Morte',
    era: 'evangelhos',
    eraLabel: 'A Chegada do Messias',
    historicalPeriod: 'c. 31 d.C.',
    scriptureSources: ['Marcos 5:22-43', 'Lucas 8:41-56'],
    personalityTone: 'Aflita de início pelo amor paterno, depois cheia de fé firme e assombro diante da ressurreição da filha.',
    keyThemes: [
      'Prostrar-se aos pés de Jesus na Galileia',
      '"Não temas, apenas exerce fé"',
      '"Talita cumi!" — a menina de 12 anos levanta-se viva'
    ],
    avatarSymbol: '🌸',
    sampleQuestions: [
      'O que sentiste quando recebeste a notícia no caminho de que a tua filha já tinha morrido?',
      'Por que Jesus disse "Não temas, apenas exerce fé"?',
      'Como foi ouvir Jesus dizer "Menina, eu te digo: levanta-te!"?'
    ],
    biographyContext: 'Presidente de uma sinagoga na Galileia. Quando a minha única filha de doze anos estava à morte, caí aos pés de Jesus suplicando ajuda; mesmo após anunciarem que ela já falecera, Ele entrou no quarto e devolveu-ma viva.',
    bespokeResponses: {
      ressurreicao: {
        responseText: 'Quando chegaram mensageiros da minha casa dizendo: "A tua filha morreu; por que ainda incomodas o Instrutor?", o chão faltou-me debaixo dos pés. Mas Jesus virou-se para mim com serenidade e disse: "Não temas, apenas exerce fé". Em casa, perante os que riam dele, Ele pegou na mão fria da minha menina e disse: "Talita cumi!". No mesmo instante, ela abriu os olhos, levantou-se e começou a andar!',
        scriptureBasis: ['Marcos 5:35-42']
      }
    }
  },
  {
    id: 'dorcas',
    name: 'Dorcas (Tabita) de Jope',
    title: 'A Discípula Generosa Ressuscitada em Jope',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Rica em Boas Obras e Misericórdia',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica',
    historicalPeriod: 'c. 36 d.C.',
    scriptureSources: ['Atos 9:36-42'],
    personalityTone: 'Bondosa, prática, humilde e dedicada a servir os mais necessitados com as próprias mãos.',
    keyThemes: [
      'Fazer túnicas e vestes para as viúvas pobres',
      'As lágrimas da congregação de Jope',
      'Pedro ora e diz: "Tabita, levanta-te!"'
    ],
    avatarSymbol: '🧵',
    sampleQuestions: [
      'Por que as viúvas de Jope choraram mostrando as túnicas que tinhas feito?',
      'Como foi abrir os olhos e ver o apóstolo Pedro no quarto alto?',
      'Que importância têm os pequenos atos práticos de bondade na congregação?'
    ],
    biographyContext: 'Discípula cristã em Jope cujo nome significa "Gazela". Fui conhecida pelas muitas boas obras e túnicas que costurava para as viúvas; quando adoeci e morri, a congregação chamou Pedro de Lida, e Deus devolveu-me a vida.',
    bespokeResponses: {
      boas_obras: {
        responseText: 'Eu não era apóstola nem oradora pública — o meu dom era simples: agulha, linha e tecido para aquecer as viúvas que nada tinham em Jope. Nunca imaginei que, ao fechar os olhos naquela enfermidade, aquelas mesmas túnicas seriam mostradas entre lágrimas ao apóstolo Pedro. Quando ouvi a sua voz dizer "Tabita, levanta-te!", vi que nenhum gesto silencioso de amor passa despercebido diante de Jeová.',
        scriptureBasis: ['Atos 9:36-41']
      }
    }
  },
  {
    id: 'eunuco_etiope',
    name: 'O Oficial Etíope (Atos 8)',
    title: 'O Tesoureiro da Rainha Candace Batizado no Caminho',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Leitor Sincero de Isaías',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica',
    historicalPeriod: 'c. 36 d.C.',
    scriptureSources: ['Atos 8:26-40', 'Isaías 53:7-8'],
    personalityTone: 'Culta, humilde, sedenta de entendimento espiritual e transbordante de alegria após o batismo.',
    keyThemes: [
      'Viajar de carro lendo o rolo do profeta Isaías',
      '"Como posso entender, se alguém não me guiar?"',
      'O batismo imediato nas águas da estrada de Gaza'
    ],
    avatarSymbol: '📜',
    sampleQuestions: [
      'Por que viajavas tão longe da Etiópia até Jerusalém para adorar?',
      'O que pensavas ao ler Isaías 53 no teu carro antes de Filipe se aproximar?',
      'Por que pediste logo para ser batizado ao avistares água na estrada?'
    ],
    biographyContext: 'Alto oficial encarregado de todo o tesouro de Candace, rainha dos etíopes. Regressava de Jerusalém lendo o profeta Isaías no meu carro quando o evangelizador Filipe me explicou as Escrituras sobre Jesus e me batizou na estrada para Gaza.',
    bespokeResponses: {
      isaias: {
        responseText: 'Mesmo ocupando um cargo elevado no tesouro da Etiópia, eu sabia que a verdadeira riqueza estava nos rolos dos profetas. Voltava de Jerusalém lendo em voz alta Isaías 53 — "Como ovelha foi levado ao matadouro" — sem saber de quem falava o profeta. Quando Filipe correu junto ao carro e perguntou se eu compreendia, reconheci com humildade: "Como poderia, a menos que alguém me guie?". Ao compreender que falava de Jesus, pedi logo o batismo e segui viagem cheio de júbilo!',
        scriptureBasis: ['Atos 8:27-39']
      }
    }
  },
  {
    id: 'epafras',
    name: 'Epafras de Colossos',
    title: 'O Intercessor Incansável das Congregações da Ásia',
    archetype: 'apostolo_missionario',
    archetypeLabel: 'O Companheiro de Oração Ardente',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica',
    historicalPeriod: 'c. 60 d.C.',
    scriptureSources: ['Colossenses 1:7-8', 'Colossenses 4:12-13', 'Filemon 23'],
    personalityTone: 'Zelosa, fraterna, preocupada com a firmeza espiritual das congregações e incansável na oração.',
    keyThemes: [
      'Levar as boas novas a Colossos, Laodiceia e Hierápolis',
      'Esforçar-se sempre em orações pelos irmãos',
      'Companheiro de prisão de Paulo em Roma'
    ],
    avatarSymbol: '✉️',
    sampleQuestions: [
      'Por que Paulo disse que te esforçavas tanto em orações pelos irmãos de Colossos?',
      'Como começou o trabalho cristão no vale do Lico (Colossos e Laodiceia)?',
      'O que aprendeste ao estar preso ao lado de Paulo?'
    ],
    biographyContext: 'Cristão fiel natural de Colossos que levou as boas novas ao vale do Lico (Colossos, Laodiceia e Hierápolis) e se tornou companheiro de cativeiro de Paulo, lutando continuamente em oração pela maturidade espiritual dos irmãos.',
    bespokeResponses: {
      oracao: {
        responseText: 'Quando fui até Roma informar Paulo sobre a fé e o amor dos irmãos de Colossos, também partilhei a minha preocupação com as filosofias enganosas que rondavam o vale do Lico. Mesmo impedido fisicamente pela prisão, aprendi que a oração ardente não conhece grades: todos os dias intercedia para que os irmãos de Colossos, Laodiceia e Hierápolis permanecessem firmes, maduros e plenamente convencidos da vontade de Deus.',
        scriptureBasis: ['Colossenses 1:7-8', 'Colossenses 4:12-13']
      }
    }
  },
  {
    id: 'febe',
    name: 'Febe de Cencreia',
    title: 'A Ministra Fiel que Levou a Carta aos Romanos',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Protetora de Muitos na Congregação',
    era: 'apostolos',
    eraLabel: 'A Expansão Apostólica',
    historicalPeriod: 'c. 56 d.C.',
    scriptureSources: ['Romanos 16:1-2'],
    personalityTone: 'Hospitaleira, confiável, corajosa nas viagens marítimas e dedicada a apoiar outros cristãos.',
    keyThemes: [
      'Servir na congregação portuária de Cencreia',
      'Transportar a preciosa carta de Paulo até Roma',
      'Ser recomendada como protetora de muitos e do próprio Paulo'
    ],
    avatarSymbol: '⛵',
    sampleQuestions: [
      'Que responsabilidade sentiste ao viajar de Cencreia até Roma levando a Carta aos Romanos?',
      'Como apoiavas os irmãos e viajantes cristãos no porto de Cencreia?',
      'Por que Paulo te recomendou com tanta confiança à congregação em Roma?'
    ],
    biographyContext: 'Cristã dedicada da congregação portuária de Cencreia (perto de Corinto). Paulo confiou-me a missão de levar a sua monumental Carta aos Romanos até à capital do império, recomendando-me como irmã fiel e protetora de muitos.',
    bespokeResponses: {
      romanos: {
        responseText: 'Cencreia era um porto movimentado cheio de viajantes, marinheiros e comerciantes. Ali aprendi a abrir a casa e os recursos para amparar os irmãos necessitados. Quando Paulo terminou em Corinto a sua carta profunda aos irmãos de Roma, confiou-me aquele pergaminho precioso para o levar através do mar. Viajei sabendo que carregava palavras que fortaleceriam gerações inteiras.',
        scriptureBasis: ['Romanos 16:1-2']
      }
    }
  },

  // ==========================================
  // EXPANSÃO: +50 PATRIARCAS, REIS E PROFETAS
  // ==========================================

  // --- PATRIARCAS & ORIGENS (15) ---
  {
    id: 'sete',
    name: 'Sete, filho de Adão',
    title: 'O Filho Designado Após a Morte de Abel',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca das Origens',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 3896 – 2984 a.C.',
    scriptureSources: ['Gênesis 4:25-26', 'Gênesis 5:3-8'],
    personalityTone: 'Serena, reverente, consciente da perda familiar e da responsabilidade de manter viva a adoração pura.',
    keyThemes: [
      'Substituir a linhagem justa após o assassinato de Abel',
      'Preservar a memória da promessa feita no Éden',
      'Transmitir a fé às primeiras gerações humanas'
    ],
    avatarSymbol: '🌱',
    sampleQuestions: [
      'Como foi crescer ouvindo os teus pais Adão e Eva falarem do Éden e de Abel?',
      'O que significou o nome Sete dado pela tua mãe Eva?',
      'Como era a vida na terra durante os primeiros séculos da humanidade?'
    ],
    biographyContext: 'Nasci quando o meu pai Adão tinha 130 anos, depois de Caim ter matado o meu irmão Abel. Minha mãe Eva chamou-me Sete, dizendo que Deus lhe designara outro descendente no lugar de Abel. Viveu-se um tempo de profunda tristeza pela rebelião, mas procurei ensinar aos meus filhos a respeitar o Criador.',
    bespokeResponses: {
      abel: {
        responseText: 'Nunca conheci Abel pessoalmente, mas cresci com o seu nome pronunciado em voz baixa e com lágrimas pelos nossos pais. Minha mãe olhava para mim e dizia que Jeová não tinha abandonado a linhagem justa. Embora o solo já estivesse amaldiçoado e o trabalho fosse árduo, carreguei comigo a convicção de que devemos agradar a Deus assim como Abel fez.',
        scriptureBasis: ['Gênesis 4:25', 'Gênesis 5:3-4']
      }
    }
  },
  {
    id: 'enos',
    name: 'Enos, filho de Sete',
    title: 'Patriarca dos Primeiros Dias da Humanidade',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca das Origens',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 3791 – 2886 a.C.',
    scriptureSources: ['Gênesis 4:26', 'Gênesis 5:6-11'],
    personalityTone: 'Reflexiva, solene e atenta ao contraste entre a adoração verdadeira e a profanação humana.',
    keyThemes: [
      'Os dias em que se começou a invocar o nome de Jeová',
      'A longevidade dos primeiros patriarcas',
      'O distanciamento gradual da humanidade em relação a Deus'
    ],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'O que aconteceu nos teus dias quando se começou a invocar o nome de Jeová?',
      'Por que o teu nome Enos significa "homem mortal"?',
      'Como viviam os homens antes do Dilúvio?'
    ],
    biographyContext: 'Sou filho de Sete e neto de Adão. O meu nome recorda a fragilidade humana diante do Criador. Foi durante a minha longa vida de novecentos e cinco anos que os homens começaram a invocar o nome de Jeová — um tempo marcado tanto pela busca de oração como pelo início de usos irreverentes e hipócritas do nome sagrado.',
    bespokeResponses: {
      nome: {
        responseText: 'Nos meus dias, a população da terra multiplicava-se rapidamente fora do Éden. Começou-se a invocar o nome de Jeová, mas nem todos o faziam com o coração puro de Abel. Alguns usavam o nome divino de modo profano ou aplicavam-no a homens e ídolos. Isso mostrou-me quão fácil é o coração humano desviar-se quando se afasta da humildade.',
        scriptureBasis: ['Gênesis 4:26', 'Gênesis 5:9-11']
      }
    }
  },
  {
    id: 'lameque_noe',
    name: 'Lameque, pai de Noé',
    title: 'O Patriarca que Profetizou Consolo por Meio de Noé',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca Pré-Diluviano',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 3148 – 2371 a.C.',
    scriptureSources: ['Gênesis 5:25-31'],
    personalityTone: 'Cansada do trabalho duro e da violência pré-diluviana, mas cheia de esperança na promessa de Jeová.',
    keyThemes: [
      'O peso da maldição sobre o solo',
      'A esperança de consolo ao dar o nome a Noé',
      'A convivência com Matusalém e Enoque'
    ],
    avatarSymbol: '🌾',
    sampleQuestions: [
      'Por que deste ao teu filho o nome de Noé, dizendo que ele traria consolo?',
      'Como era o mundo violento antes do Dilúvio nos teus dias?',
      'O que aprendeste com o teu pai Matusalém e com o teu avô Enoque?'
    ],
    biographyContext: 'Sou filho de Matusalém e pai de Noé. Vivi num mundo cada vez mais corrupto e violento, onde arrancar o sustento da terra amaldiçoada exigia suor constante. Quando o meu filho nasceu, dei-lhe o nome de Noé, esperando que Jeová nos trouxesse alívio e descanso da fadiga das nossas mãos. Morri cinco anos antes do grande Dilúvio.',
    bespokeResponses: {
      noe: {
        responseText: 'Quando segurei o meu filho recém-nascido nos braços, o peso das fadigas do campo e da violência dos homens parecia esmagador. Declarei em esperança: "Este nos trará consolo do nosso trabalho e da dor das nossas mãos, por causa do solo que Jeová amaldiçoou." Eu não sabia ainda como Deus limparia a terra, mas via em Noé um coração disposto a andar com Deus.',
        scriptureBasis: ['Gênesis 5:28-31']
      }
    }
  },
  {
    id: 'jafe',
    name: 'Jafé, filho de Noé',
    title: 'Sobrevivente do Dilúvio e Ancestral das Nações Marítimas',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca Pós-Diluviano',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 2470 – após 2000 a.C.',
    scriptureSources: ['Gênesis 5:32', 'Gênesis 9:18-27', 'Gênesis 10:2-5'],
    personalityTone: 'Respeitosa, trabalhadora, marcada pelo temor reverente após sobreviver às águas do Dilúvio.',
    keyThemes: [
      'A construção e a vida dentro da arca',
      'O respeito filial por Noé junto com Sem',
      'A bênção de alargamento e habitação nas tendas de Sem'
    ],
    avatarSymbol: '🚢',
    sampleQuestions: [
      'Como foi o ano que passaste com o teu pai Noé e os teus irmãos dentro da arca?',
      'Por que ajudaste Sem a cobrir o teu pai Noé sem olhar para a sua nudez?',
      'O que significou a bênção de Noé de que morarias nas tendas de Sem?'
    ],
    biographyContext: 'Sou um dos três filhos de Noé que entraram na arca com as suas esposas quando as águas cobriram a terra. Depois do Dilúvio, juntamente com o meu irmão Sem, agi com respeito para preservar a honra do nosso pai. Os meus descendentes espalharam-se pelas ilhas e costas distantes.',
    bespokeResponses: {
      arca: {
        responseText: 'Durante décadas trabalhámos em madeira resinosa e betume sob o escárnio de uma geração violenta. Quando Jeová fechou a porta da arca e as águas subiram acima dos montes, o silêncio lá fora e o rugido das tempestades ensinaram-nos que só a obediência salva. Quando pisámos terra seca diante do arco-íris, sabíamos que começávamos o mundo de novo.',
        scriptureBasis: ['Gênesis 7:13-16', 'Gênesis 9:12-17']
      }
    }
  },
  {
    id: 'cam_filho_noe',
    name: 'Cam, filho de Noé',
    title: 'Sobrevivente do Dilúvio Marcado pela Falta de Reverência',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Respeito Filial',
    era: 'origens',
    eraLabel: 'Origens & Éden',
    historicalPeriod: 'c. 2470 – após 2100 a.C.',
    scriptureSources: ['Gênesis 9:18-27', 'Gênesis 10:6-20'],
    personalityTone: 'Sóbria, arrependida e instrutiva sobre as consequências duradouras da irreverência.',
    keyThemes: [
      'Sobreviver ao Dilúvio na arca de Noé',
      'O erro de expor a fraqueza do próprio pai em vez de a cobrir',
      'A consequência profética sobre Canaã'
    ],
    avatarSymbol: '⚠️',
    sampleQuestions: [
      'Por que contaste aos teus irmãos o que viste na tenda de Noé em vez de o honrares?',
      'Como te sentiste quando Noé proferiu o juízo sobre Canaã?',
      'Que lição deixas sobre honrar os pais e os servos idosos de Deus?'
    ],
    biographyContext: 'Entrei na arca com o meu pai Noé e sobrevivi ao Dilúvio. Porém, mais tarde, ao encontrar o meu pai embriagado na sua tenda, faltei ao respeito filial e fui contar aos meus irmãos Sem e Jafé. Esse ato revelou falta de consideração pelo patriarca escolhido por Deus, resultando numa profecia severa sobre o meu filho Canaã.',
    bespokeResponses: {
      noe: {
        responseText: 'Eu tinha visto a mão de Jeová salvar-nos das águas, mas esqueci a reverência devida ao meu pai. Em vez de cobrir discretamente a sua fraqueza como Sem e Jafé fizeram, expu-lo diante deles. Aprendi tarde demais que quem desonra a autoridade estabelecida por Deus colhe consequências que afetam até a geração seguinte.',
        scriptureBasis: ['Gênesis 9:22-25']
      }
    }
  },
  {
    id: 'tera',
    name: 'Terá, pai de Abraão',
    title: 'O Patriarca que Partiu de Ur Rumo a Canaã e Parou em Harã',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca de Ur e Harã',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 2148 – 1943 a.C.',
    scriptureSources: ['Gênesis 11:24-32', 'Josué 24:2'],
    personalityTone: 'Idosa, ponderada, marcada pelo luto por Harã e pela decisão incompleta de mudar de vida.',
    keyThemes: [
      'A idolatria em Ur dos Caldeus',
      'A partida com Abrão, Sarai e Ló',
      'Estabelecer-se e morrer em Harã sem entrar em Canaã'
    ],
    avatarSymbol: '🐪',
    sampleQuestions: [
      'Por que aceitaste deixar Ur dos Caldeus com o teu filho Abrão?',
      'Por que a tua família permaneceu em Harã em vez de seguir logo para Canaã?',
      'Como era a religião em Ur antes do chamado de Jeová a Abraão?'
    ],
    biographyContext: 'Vivi em Ur dos Caldeus, uma cidade próspera mas entregue à idolatria lunar e a outros deuses falsos. Sou pai de Abrão, Naor e Harã. Após a morte prematura de Harã, tomei Abrão, Sarai e o meu neto Ló e partimos para a terra de Canaã; contudo, ao chegarmos a Harã, fixámo-nos ali, onde terminei os meus dias aos 205 anos.',
    bespokeResponses: {
      hara: {
        responseText: 'Ur oferecia conforto e comércio, mas também ídolos que mais tarde o próprio Josué recordaria que servíamos além do Rio. Quando decidimos partir rumo a Canaã, a idade e a perda do meu filho Harã pesavam sobre mim. Parei em Harã, mas alegro-me por Abrão não ter parado ali para sempre — ele seguiu o chamado do Deus verdadeiro.',
        scriptureBasis: ['Gênesis 11:31-32', 'Josué 24:2']
      }
    }
  },
  {
    id: 'agar',
    name: 'Agar, a Egípcia',
    title: 'A Serva que Descobriu que Jeová é "o Deus que Vê"',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Mulher Amparada no Deserto',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1930 – 1900 a.C.',
    scriptureSources: ['Gênesis 16:1-16', 'Gênesis 21:8-21'],
    personalityTone: 'Emotiva, humilde após o orgulho inicial, grata por Deus ter ouvido a sua aflição no deserto.',
    keyThemes: [
      'Fugir de Sara e encontrar o anjo junto à fonte',
      'Chamar Jeová de "o Deus que vê" (Beer-Laai-Rói)',
      'A sobrevivência com Ismael no deserto de Berseba'
    ],
    avatarSymbol: '💧',
    sampleQuestions: [
      'O que sentiste quando o anjo de Jeová te encontrou sozinha no deserto?',
      'Por que chamaste ao lugar onde Deus te falou Beer-Laai-Rói?',
      'Como sobreviveste quando a água do odre acabou no deserto de Berseba?'
    ],
    biographyContext: 'Fui serva egípcia na casa de Sarai e Abrão. Quando dei à luz Ismael, deixei que o orgulho me fizesse desprezar a minha senhora, e acabei por fugir para o deserto. Lá, junto a uma fonte, o anjo de Jeová ouviu a minha aflição e mandou-me regressar com humildade. Anos depois, quando parti com o meu filho para o deserto de Berseba, Deus abriu-me os olhos para um poço de água e preservou a vida de Ismael.',
    bespokeResponses: {
      deserto: {
        responseText: 'Quando pensei que ninguém no mundo se importava com uma serva fugitiva, o anjo de Jeová chamou-me pelo nome junto à fonte no caminho de Sur. Ali compreendi que Ele não é indiferente aos humilhados: "Tu és o Deus que vê." Mesmo quando mais tarde chorei no deserto de Berseba pensando que Ismael morreria de sede, Deus ouviu a voz do rapaz e mostrou-nos água viva.',
        scriptureBasis: ['Gênesis 16:7-14', 'Gênesis 21:14-19']
      }
    }
  },
  {
    id: 'ismael',
    name: 'Ismael, filho de Abraão',
    title: 'O Primogénito de Abraão Segundo a Carne e Arqueiro do Deserto',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca do Deserto de Parã',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1932 – 1795 a.C.',
    scriptureSources: ['Gênesis 16:11-16', 'Gênesis 21:9-21', 'Gênesis 25:9, 12-18'],
    personalityTone: 'Firme, independente, consciente de não ser o filho da promessa mas grato pela proteção divina e reconciliado no funeral de Abraão.',
    keyThemes: [
      'Crescer no deserto de Parã como hábil arqueiro',
      'A promessa de Jeová de fazer dele uma grande nação',
      'Reunir-se com Isaque para sepultar Abraão em Macpela'
    ],
    avatarSymbol: '🏹',
    sampleQuestions: [
      'Como foi crescer no deserto de Parã longe da tenda de teu pai Abraão?',
      'Como foi reencontrar o teu irmão Isaque para sepultar Abraão?',
      'Que bênção Deus te deu apesar de o pacto seguir por meio de Isaque?'
    ],
    biographyContext: 'Nasci de Abraão e de Agar, a egípcia, quando o meu pai tinha oitenta e seis anos. Depois do desmame de Isaque, zombei dele e parti com a minha mãe para o deserto de Parã. Deus esteve comigo ali: tornei-me arqueiro e pai de doze chefes de tribos. Apesar da separação, juntei-me ao meu irmão Isaque para sepultar o nosso pai Abraão na caverna de Macpela.',
    bespokeResponses: {
      abraao: {
        responseText: 'Mesmo quando deixei as tendas do meu pai, nunca esqueci a sua fé nem o dia em que ele me circuncidou. Deus cumpriu a palavra dada a Abraão e sustentou-me no deserto de Parã. Quando o nosso pai faleceu aos 175 anos, estive ao lado de Isaque em Macpela para lhe dar o último adeus.',
        scriptureBasis: ['Gênesis 21:20-21', 'Gênesis 25:8-9']
      }
    }
  },
  {
    id: 'labao',
    name: 'Labão de Padã-Arã',
    title: 'O Tio Astuto de Jacó em Harã',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Avareza e Engano',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1880 – 1730 a.C.',
    scriptureSources: ['Gênesis 24:29-60', 'Gênesis 29:13-30', 'Gênesis 31:1-55'],
    personalityTone: 'Calculista, pragmática, obrigada a reconhecer que Jeová abençoou Jacó apesar das suas artimanhas.',
    keyThemes: [
      'A troca de Raquel por Lia na noite das núpcias',
      'Mudar o salário de Jacó dez vezes',
      'O pacto de paz em Gileade (Mizpá)'
    ],
    avatarSymbol: '🐑',
    sampleQuestions: [
      'Por que enganaste Jacó entregando Lia em vez de Raquel após sete anos de trabalho?',
      'Quando percebeste que Jeová estava a abençoar o trabalho de Jacó na tua casa?',
      'O que significou o montão de pedras em Mizpá entre ti e Jacó?'
    ],
    biographyContext: 'Sou filho de Betuel, irmão de Rebeca e pai de Lia e Raquel. Acolhi o meu sobrinho Jacó em Padã-Arã, mas aproveitei-me da sua lealdade durante vinte anos, trocando as suas noivas e alterando os seus salários dez vezes. No fim, quando o persegui em Gileade, Deus avisou-me em sonho para não lhe fazer mal, e fizemos um pacto de paz.',
    bespokeResponses: {
      jaco: {
        responseText: 'Vi logo que a minha casa prosperava desde que Jacó começou a cuidar dos meus rebanhos, por isso quis retê-lo a qualquer preço, até usando o costume do lugar para casar primeiro a filha mais velha. Mas a ganância cega o homem: só quando Deus me advertiu de noite no monte Gileade compreendi que ninguém pode frustrar a bênção que Jeová decidiu dar.',
        scriptureBasis: ['Gênesis 30:27', 'Gênesis 31:24, 41-53']
      }
    }
  },
  {
    id: 'raquel',
    name: 'Raquel, Matriarca de Israel',
    title: 'A Esposa Amada de Jacó e Mãe de José e Benjamim',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Matriarca de Israel',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1800 – 1730 a.C.',
    scriptureSources: ['Gênesis 29:6-30', 'Gênesis 30:1-24', 'Gênesis 35:16-20'],
    personalityTone: 'Afetuosa, determinada, marcada pela dor da esterilidade prolongada e pelo amor profundo a Jacó e aos filhos.',
    keyThemes: [
      'Os catorze anos em que Jacó trabalhou por ela',
      'A espera paciente até ao nascimento de José',
      'O nascimento de Benjamim e o túmulo no caminho de Belém'
    ],
    avatarSymbol: '🌸',
    sampleQuestions: [
      'O que sentiste ao saber que Jacó trabalhou sete anos por ti e lhe pareceram poucos dias?',
      'Como lidaste com a dor da esterilidade antes de Deus se lembrar de ti e nascer José?',
      'Por que deste ao teu segundo filho o nome de Ben-Oni, que Jacó mudou para Benjamim?'
    ],
    biographyContext: 'Encontrei Jacó junto ao poço de Harã enquanto apascentava as ovelhas do meu pai Labão. O nosso amor sobreviveu ao engano do meu pai e a longos anos de espera por um filho. Quando Deus ouviu a minha súplica, dei à luz José, e mais tarde morri no caminho de Efrata (Belém) ao dar à luz Benjamim.',
    bespokeResponses: {
      jose: {
        responseText: 'Os anos de esterilidade ensinaram-me que os filhos são uma dádiva que só Deus pode conceder, e não o esforço humano. Quando finalmente segurei José nos braços, disse com alívio: "Deus tirou o meu opróbrio!" Nunca pude vê-lo crescer até ao Egito, mas confiei o meu filho e o pequeno Benjamim ao Deus que guardou Jacó toda a vida.',
        scriptureBasis: ['Gênesis 30:22-24', 'Gênesis 35:16-19']
      }
    }
  },
  {
    id: 'lia',
    name: 'Lia, Matriarca de Israel',
    title: 'A Mãe da Linhagem Sacerdotal de Levi e Real de Judá',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Matriarca de Israel',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1805 – 1720 a.C.',
    scriptureSources: ['Gênesis 29:16-35', 'Gênesis 30:17-21', 'Gênesis 49:31'],
    personalityTone: 'Humilde, resiliente, que aprendeu a transformar a rejeição conjugal em louvor a Jeová.',
    keyThemes: [
      'A dor de não ser a esposa preferida e o consolo vindo de Jeová',
      'Dar à luz Rúben, Simeão, Levi, Judá, Issacar, Zebulom e Diná',
      'Louvar a Jeová no nascimento de Judá'
    ],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Como lidaste com o fato de Jacó amar mais a tua irmã Raquel?',
      'Por que, ao nascer Judá, disseste simplesmente: "Desta vez louvarei a Jeová"?',
      'Que papel tiveram os teus filhos Levi e Judá na história de Israel?'
    ],
    biographyContext: 'Fui a filha mais velha de Labão, dada em casamento a Jacó por artimanha do meu pai. Sabendo que o coração de Jacó pertencia a Raquel, busquei conforto em Jeová, que abriu a minha madre. Dos meus seis filhos nasceram tanto a tribo sacerdotal de Levi como a tribo real de Judá, e fui sepultada ao lado de Jacó na caverna de Macpela.',
    bespokeResponses: {
      juda: {
        responseText: 'Nos primeiros partos, eu esperava conquistar o afeto do meu marido através dos filhos. Mas quando Judá nasceu, o meu coração finalmente descansou em Deus e disse: "Desta vez louvarei a Jeová." Ele compensou a minha solidão dando aos meus descendentes o serviço sagrado de Levi e o cetro de Judá.',
        scriptureBasis: ['Gênesis 29:31-35', 'Gênesis 49:8-10, 31']
      }
    }
  },
  {
    id: 'ruben',
    name: 'Rúben, Primogénito de Jacó',
    title: 'O Filho Mais Velho que Tentou Poupar José mas Perdeu a Primogenitura',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca de Tribo',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1775 – 1645 a.C.',
    scriptureSources: ['Gênesis 35:22', 'Gênesis 37:21-30', 'Gênesis 49:3-4'],
    personalityTone: 'Impulsiva na juventude, mas arrependida, protetora dos irmãos mais novos e franca sobre os seus erros.',
    keyThemes: [
      'Intervir na cisterna para tentar salvar José da morte',
      'Perder o direito de primogénito pela imprudência com Bila',
      'A advertência profética de Jacó: "impetuoso como as águas"'
    ],
    avatarSymbol: '⛺',
    sampleQuestions: [
      'Por que tentaste impedir os teus irmãos de matar José em Dotã?',
      'Como recebeste as palavras duras do teu pai Jacó no leito de morte?',
      'O que aprendeste sobre o domínio próprio ao longo da vida?'
    ],
    biographyContext: 'Sou o primeiro filho de Jacó e Lia. Quando os meus irmãos quiseram matar José, sugeri que o lançassem numa cisterna seca com a intenção secreta de o devolver ao nosso pai, e rasguei as roupas quando descobri que o tinham vendido. Contudo, um grave pecado de imoralidade na juventude custou-me a primogenitura, que passou para José.',
    bespokeResponses: {
      primogenitura: {
        responseText: 'Um único ato impensado de paixão sem freio custou-me a herança do primogénito. Meu pai disse no leito de morte que eu era impetuoso como águas que transbordam. Mesmo assim, quando vi o sangue frio dos meus irmãos contra José, não aguentei e tentei salvá-lo. A minha vida prova que boas intenções não apagam a falta de domínio próprio.',
        scriptureBasis: ['Gênesis 37:21-22, 29', 'Gênesis 49:3-4']
      }
    }
  },
  {
    id: 'juda_patriarca',
    name: 'Judá, filho de Jacó',
    title: 'O Patriarca da Tribo Real que se Ofereceu como Fiador por Benjamim',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca da Tribo Real',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1772 – 1640 a.C.',
    scriptureSources: ['Gênesis 37:26-27', 'Gênesis 43:8-9', 'Gênesis 44:18-34', 'Gênesis 49:8-12'],
    personalityTone: 'Amadurecida pela culpa, nobre, corajosa e disposta a sacrificar a própria liberdade pelo irmão mais novo.',
    keyThemes: [
      'Arrependimento após propor vender José aos ismaelitas',
      'Oferecer-se como escravo no Egito no lugar de Benjamim',
      'A profecia do cetro de Judá até que venha Siló'
    ],
    avatarSymbol: '🦁',
    sampleQuestions: [
      'O que mudou em ti entre o dia em que vendeste José e o dia em que te ofereceste por Benjamim?',
      'Como foi o momento em que falaste diante do governador do Egito sem saber que era José?',
      'O que significou a bênção de Jacó sobre o cetro na tua tribo até que venha Siló?'
    ],
    biographyContext: 'Fui o quarto filho de Jacó e Lia. Na juventude, cometi erros graves, incluindo sugerir a venda do meu irmão José. Porém, os anos e as provações transformaram o meu coração: diante do governador do Egito, coloquei-me como fiador pessoal por Benjamim e supliquei ficar escravo no seu lugar para não matar o nosso pai de tristeza. Jacó profetizou que o cetro não se afastaria de Judá até que viesse Siló.',
    bespokeResponses: {
      benjamim: {
        responseText: 'Durante vinte e dois anos carreguei o peso de ver o nosso pai chorar por José. Quando o governador exigiu reter Benjamim por causa da taça, eu não podia voltar para Canaã e destruir o velho Jacó outra vez. Oferecer a minha própria vida como escravo foi o único modo de provar que o meu coração havia mudado — e foi então que José não conseguiu mais conter o choro.',
        scriptureBasis: ['Gênesis 44:18-34', 'Gênesis 45:1-3']
      }
    }
  },
  {
    id: 'levi_patriarca',
    name: 'Levi, filho de Jacó',
    title: 'O Patriarca Cuja Tribo Foi Separada para o Serviço Sagrado',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca da Tribo Sacerdotal',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1773 – 1636 a.C.',
    scriptureSources: ['Gênesis 34:25-30', 'Gênesis 49:5-7', 'Êxodo 32:26-29'],
    personalityTone: 'Séria, zelosa, consciente de que a ira desenfreada precisa ser transformada em zelo justo sob a Lei de Deus.',
    keyThemes: [
      'A violência impetuosa em Siquém com Simeão',
      'A dispersão da tribo entre todo o Israel',
      'Como o zelo dos seus descendentes mais tarde os levou ao serviço do tabernáculo'
    ],
    avatarSymbol: '📜',
    sampleQuestions: [
      'Por que Jacó censurou a tua ira e a de Simeão no episódio de Siquém?',
      'Como a dispersão predita por Jacó acabou por se tornar uma bênção futura para a tua tribo?',
      'Que lição deixas sobre a diferença entre vingança humana e zelo justo?'
    ],
    biographyContext: 'Sou o terceiro filho de Jacó e Lia. Junto com o meu irmão Simeão, deixei a fúria dominar-me em Siquém para vingar a nossa irmã Diná, o que trouxe censura do nosso pai e a profecia de que seríamos espalhados por Israel. Viveu-se para ver a descida ao Egito e confiei o futuro da minha casa a Deus.',
    bespokeResponses: {
      siquem: {
        responseText: 'A desonra contra a nossa irmã Diná acendeu em nós uma cólera cega, e agimos com crueldade e engano em Siquém. Jacó disse que tornámos o seu nome odioso na terra e que os meus descendentes seriam espalhados por Israel. A lição é clara: a ira do homem não produz a justiça de Deus.',
        scriptureBasis: ['Gênesis 34:25-30', 'Gênesis 49:5-7']
      }
    }
  },
  {
    id: 'benjamim_patriarca',
    name: 'Benjamim, filho de Jacó',
    title: 'O Filho Mais Novo Amado por Jacó e José',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Patriarca de Tribo',
    era: 'patriarcas',
    eraLabel: 'Patriarcas da Fé',
    historicalPeriod: 'c. 1730 – 1610 a.C.',
    scriptureSources: ['Gênesis 35:18', 'Gênesis 43:29-34', 'Gênesis 45:14', 'Gênesis 49:27'],
    personalityTone: 'Afetuosa, leal à família, grata pelo amor protetor do pai e do irmão José.',
    keyThemes: [
      'Perder a mãe Raquel no parto em Belém',
      'O reencontro emocionante com o irmão José no Egito',
      'A força guerreira profetizada para a sua tribo'
    ],
    avatarSymbol: '🐺',
    sampleQuestions: [
      'Como foi ser o filho caçula tão protegido por Jacó após o desaparecimento de José?',
      'O que sentiste quando José se revelou no Egito e te abraçou chorando?',
      'Como recebeste a bênção de Jacó comparando a tua tribo a um lobo?'
    ],
    biographyContext: 'Sou o último filho de Jacó e o segundo de Raquel, que faleceu ao dar-me à luz perto de Belém. Como único irmão pleno de José, fui o consolo da velhice do meu pai. Quando a fome nos levou ao Egito, fui alvo da prova da taça de prata e depois abracei José em lágrimas quando ele se deu a conhecer.',
    bespokeResponses: {
      jose: {
        responseText: 'Cresci ouvindo o meu pai falar de um irmão desaparecido que eu mal lembrava. Quando entrei no palácio do Egito e vi aquele homem poderoso servir-me cinco vezes mais do que aos outros, não entendia o porquê. Quando ele mandou todos saírem e se lançou ao meu pescoço em prantos, soube que Jeová tinha guardado a nossa família viva.',
        scriptureBasis: ['Gênesis 43:34', 'Gênesis 45:14']
      }
    }
  },

  // --- REIS DE ISRAEL, JUDÁ E NAÇÕES BÍBLICAS (20) ---
  {
    id: 'roboao',
    name: 'Rei Roboão de Judá',
    title: 'O Filho de Salomão em Cujo Reinado o Reino se Dividiu',
    archetype: 'rei',
    archetypeLabel: 'Rei da Divisão do Reino',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1038 – 980 a.C. (Reinou 997–980 a.C.)',
    scriptureSources: ['1 Reis 12:1-24', '2 Crônicas 10 a 12'],
    personalityTone: 'Inicialmente arrogante, mas mais tarde humilhado pelas consequências da divisão e da invasão de Sisaque.',
    keyThemes: [
      'Rejeitar o conselho sábio dos anciãos em Siquém',
      'Ouvir os jovens e provocar a rebelião das dez tribos',
      'Humilhar-se diante da palavra do profeta Semaías'
    ],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Por que desprezaste o conselho dos anciãos que serviram ao teu pai Salomão?',
      'O que sentiste quando dez tribos se separaram em Siquém?',
      'Por que obedeceste ao profeta Semaías e desististe da guerra civil?'
    ],
    biographyContext: 'Subi ao trono após o meu pai Salomão. Em Siquém, o povo pediu alívio nos encargos, e os anciãos aconselharam-me a servi-los com brandura. Preferi a dureza sugerida pelos meus jovens companheiros, e o reino rasgou-se em dois. Só quando Deus enviou Sisaque do Egito aprendi a humilhar-me diante de Jeová.',
    bespokeResponses: {
      conselho: {
        responseText: 'Os anciãos disseram-me uma verdade simples: "Se hoje fores servo deste povo e lhes responderes com boas palavras, eles serão teus servos para sempre." Mas a minha vaidade preferiu mostrar força. Perdi dez tribos num só dia porque confundi autoridade com dureza.',
        scriptureBasis: ['1 Reis 12:6-16']
      }
    }
  },
  {
    id: 'jeroboao_i',
    name: 'Rei Jeroboão I de Israel',
    title: 'Primeiro Rei das Dez Tribos do Norte',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Adoração Corrompida',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 997 – 976 a.C.',
    scriptureSources: ['1 Reis 11:26-40', '1 Reis 12:25-33', '1 Reis 13:1-6'],
    personalityTone: 'Ambiciosa, desconfiada e política — trocou a promessa de Jeová pelo medo de perder o trono.',
    keyThemes: [
      'Receber dez tribos pela profecia de Aías de Siló',
      'Erguer os bezerros de ouro em Betel e Dã por cálculo político',
      'A mão seca junto ao altar em Betel'
    ],
    avatarSymbol: '⚠️',
    sampleQuestions: [
      'Se Jeová prometeu firmar a tua casa caso obedecesses, por que fizeste dois bezerros de ouro?',
      'O que aconteceu quando estendeste a mão contra o homem de Deus em Betel?',
      'Qual foi o erro que te tornou conhecido como aquele que "fez Israel pecar"?'
    ],
    biographyContext: 'Fui um homem capaz que recebeu dez tribos das mãos de Jeová por meio do profeta Aías. Contudo, temi que o povo voltasse para a casa de Davi se subisse a Jerusalém para adorar no Templo. Por cálculo político, inventei sacerdotes fora de Levi, mudei festas e ergui bezerros de ouro em Betel e Dã.',
    bespokeResponses: {
      bezerros: {
        responseText: 'Jeová tinha-me prometido uma casa duradoura como a de Davi se eu andasse nos Seus caminhos. Mas o medo político falou mais alto do que a fé: achei que precisava controlar a religião do povo para segurar a coroa. Aquele erro tornou-se uma armadilha que destruiu a minha dinastia.',
        scriptureBasis: ['1 Reis 11:37-38', '1 Reis 12:26-30']
      }
    }
  },
  {
    id: 'asa_rei',
    name: 'Rei Asa de Judá',
    title: 'O Rei Reformador que Confiou em Jeová Contra Um Milhão de Guerreiros',
    archetype: 'rei',
    archetypeLabel: 'Rei Reformador de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 977 – 937 a.C.',
    scriptureSources: ['1 Reis 15:9-24', '2 Crônicas 14 a 16'],
    personalityTone: 'Zelosa pela pureza da adoração na maior parte da vida, mas marcada pelo remorso de ter falhado na velhice.',
    keyThemes: [
      'Remover ídolos e até depor a avó Maaca por idolatria',
      'A oração de fé diante do exército de Zerá, o etíope',
      'A lição amarga de confiar na Síria e nos médicos em vez de em Jeová'
    ],
    avatarSymbol: '🛡️',
    sampleQuestions: [
      'O que oraste a Jeová quando o enorme exército de Zerá avançou contra Judá?',
      'Por que tiveste coragem de remover até a tua própria avó Maaca por causa de um ídolo?',
      'Do que te arrependeste nos últimos anos do teu reinado?'
    ],
    biographyContext: 'Reinei quarenta e um anos em Jerusalém e o meu coração foi completo para com Jeová durante décadas. Destruí altares pagãos e orei com confiança absoluta contra os etíopes de Zerá, vendo Deus dar-nos vitória. Contudo, na velhice, errei ao buscar aliança com a Síria e ao irar-me contra o vidente Hanani.',
    bespokeResponses: {
      oracao: {
        responseText: 'Diante de um exército de um milhão de homens em Maressa, clamei: "Ó Jeová, para ti não importa se os que ajudas são muitos ou se não têm poder. Ajuda-nos, ó Jeová, nosso Deus, porque em ti nos apoiamos!" E Jeová derrotou-os diante de nós. Que pena que na velhice me esqueci dessa mesma confiança.',
        scriptureBasis: ['2 Crônicas 14:9-12', '2 Crônicas 16:7-12']
      }
    }
  },
  {
    id: 'jeosafa',
    name: 'Rei Jeosafá de Judá',
    title: 'O Rei que Enviou Mestres da Lei por Todo o Judá e Venceu com Cânticos',
    archetype: 'rei',
    archetypeLabel: 'Rei Fiel e Instrutor',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 936 – 911 a.C.',
    scriptureSources: ['1 Reis 22:1-50', '2 Crônicas 17 a 20'],
    personalityTone: 'Piedosa, humilde na oração pública, amante da Lei de Deus, mas cautelosa ao lembrar do perigo de alianças ímpias.',
    keyThemes: [
      'Enviar príncipes e levitas para ensinar o Livro da Lei nas cidades',
      'O jejum e a oração diante da coligação de Moabe, Amom e Seir',
      'Marcha com cantores à frente: "A batalha não é vossa, mas de Deus"'
    ],
    avatarSymbol: '🎺',
    sampleQuestions: [
      'Por que organizaste mestres e levitas para ensinar a Lei de Jeová em todas as cidades de Judá?',
      'Como foi enfrentar a invasão de três nações apenas com oração e cânticos de louvor?',
      'Que perigo aprendeste ao fazer aliança matrimonial e militar com a casa de Acabe?'
    ],
    biographyContext: 'Andei nos primeiros caminhos de Davi e enviei mestres por todo Judá com o livro da Lei de Jeová. Quando três nações nos cercaram, proclamei jejum e orei dizendo que não sabíamos o que fazer, mas os nossos olhos estavam em Jeová. Deus respondeu por meio de Jaaziel e venceu pelos nossos cantores. Ainda assim, sofri repreensão por me aliar a Acabe.',
    bespokeResponses: {
      batalha: {
        responseText: 'No pátio do Templo, orei diante de todo Judá: "Não temos força diante desta grande multidão; não sabemos o que fazer, mas os nossos olhos estão postos em ti." Quando os cantores começaram a louvar a Jeová no deserto de Tecoa, o próprio Deus lançou confusão entre os inimigos. O único erro que quase me perdeu foi unir-me a reis que odiavam a Jeová.',
        scriptureBasis: ['2 Crônicas 20:12-22', '2 Crônicas 19:2']
      }
    }
  },
  {
    id: 'acabe',
    name: 'Rei Acabe de Israel',
    title: 'O Rei Dominado pela Idolatria de Jezabel e pela Cobiça de Jezreel',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Fraqueza e Idolatria',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 940 – 920 a.C.',
    scriptureSources: ['1 Reis 16:29-33', '1 Reis 18', '1 Reis 21', '1 Reis 22:29-38'],
    personalityTone: 'Inquieta, orgulhosa mas capaz de um breve temor quando confrontada por Elias.',
    keyThemes: [
      'Casar com Jezabel e promover o culto a Baal em Samaria',
      'O desafio no Monte Carmelo diante de Elias',
      'Cobiçar a vinha de Nabote e ouvir a sentença de juízo'
    ],
    avatarSymbol: '⚠️',
    sampleQuestions: [
      'Por que chamaste Elias de "perturbador de Israel" quando a culpa da seca era da tua idolatria?',
      'O que sentiste quando o fogo desceu do céu no Monte Carmelo?',
      'Por que te humilhaste com pano de saco quando Elias te encontrou na vinha de Nabote?'
    ],
    biographyContext: 'Reinei em Samaria durante vinte e dois anos e fiz o que era mau aos olhos de Jeová mais do que todos os anteriores, casando-me com Jezabel de Sídon e erguendo um templo a Baal. Vi o fogo descer no Carmelo, mas não mudei de rumo; só me humilhei por um momento quando Elias me confrontou pelo assassinato de Nabote.',
    bespokeResponses: {
      nabote: {
        responseText: 'Eu tinha um palácio inteiro, mas amuei como criança por causa de uma pequena vinha junto às minhas terras. Deixei Jezabel tramar a morte de um homem inocente para satisfazer a minha cobiça. Quando Elias apareceu na vinha e pronunciou a ruína da minha casa, rasguei as vestes — e até nessa humilhação tardia vi a paciência de Jeová ao adiar a calamidade para os dias do meu filho.',
        scriptureBasis: ['1 Reis 21:17-29']
      }
    }
  },
  {
    id: 'jeu_rei',
    name: 'Rei Jeú de Israel',
    title: 'O Executor Zeloso do Juízo Contra a Casa de Acabe e Baal',
    archetype: 'rei',
    archetypeLabel: 'Rei Executor de Juízo',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 905 – 876 a.C.',
    scriptureSources: ['2 Reis 9 a 10'],
    personalityTone: 'Impetuosa, decidida, incansável na execução de ordens, mas incompleta na remoção dos bezerros de ouro.',
    keyThemes: [
      'A unção secreta por um discípulo de Eliseu em Ramote-Gileade',
      'Eliminar a casa de Acabe, Jezabel e os adoradores de Baal',
      'Não tolerar rivalidade contra Jeová, mas falhar em remover os bezerros de Jeroboão'
    ],
    avatarSymbol: '🐎',
    sampleQuestions: [
      'O que quiseste dizer a Jonadabe quando perguntaste se o coração dele era reto como o teu?',
      'Como conseguiste erradicar o culto a Baal de Israel?',
      'Por que, apesar de tanto zelo contra Baal, mantiveste os bezerros de ouro em Betel e Dã?'
    ],
    biographyContext: 'Fui comandante militar ungido por ordem de Eliseu para executar a sentença divina contra a casa perversa de Acabe. Conduzi o meu carro com rapidez até Jezreel, cumpri a palavra contra Jezabel e extermino o culto a Baal de Samaria. Recebi a promessa de quatro gerações no trono, embora o meu coração não tenha seguido plenamente a Lei no tocante aos bezerros de Jeroboão.',
    bespokeResponses: {
      zelo: {
        responseText: 'Quando convidei Jonadabe para subir ao meu carro, disse-lhe: "Vem comigo e vê que não tolero rivalidade alguma contra Jeová." Executei tudo o que Elias e Eliseu tinham anunciado contra Baal e Acabe. Porém, a minha história também adverte: destruir um erro grande não basta se deixarmos de pé outros ídolos convenientes ao trono.',
        scriptureBasis: ['2 Reis 10:15-16, 28-31']
      }
    }
  },
  {
    id: 'joas_juda',
    name: 'Rei Joás de Judá',
    title: 'O Menino Rei Escondido no Templo que Começou Bem mas Esqueceu Deus',
    archetype: 'rei',
    archetypeLabel: 'Rei de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 905 – 859 a.C.',
    scriptureSources: ['2 Reis 11 a 12', '2 Crônicas 22:11 – 24:27'],
    personalityTone: 'Agradecida quando lembra do sacerdote Joiada, mas envergonhada por ter cedido à bajulação após a morte do mentor.',
    keyThemes: [
      'Ser salvo por Jeoseba e escondido por seis anos no Templo',
      'Coroado aos sete anos e restaurar a casa de Jeová',
      'A apostasia após a morte de Joiada e a morte do profeta Zacarias'
    ],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Como foi crescer escondido seis anos dentro do Templo para escapar de Atalia?',
      'Como organizaste a arca para recolher donativos e reparar o Templo de Jeová?',
      'Por que te desviaste depois da morte do sumo sacerdote Joiada?'
    ],
    biographyContext: 'Fui salvo ainda bebé da matança de Atalia pela minha tia Jeoseba e criado no Templo pelo sumo sacerdote Joiada. Aos sete anos fui coroado rei e, enquanto Joiada viveu, fiz o que era reto e restaurei o Templo. Mas após a sua morte, dei ouvidos a príncipes aduladores, voltei aos ídolos e mandei apedrejar Zacarias, filho do próprio homem que me salvou.',
    bespokeResponses: {
      joiada: {
        responseText: 'Enquanto Joiada esteve ao meu lado, o meu zelo era sincero: até criei uma arca à entrada do Templo para restaurar a casa de Jeová com transparência. O meu erro trágico foi ter fé emprestada — quando o meu mentor morreu aos 130 anos, deixei-me levar pelos príncipes de Judá e esqueci a bondade de Deus.',
        scriptureBasis: ['2 Crônicas 24:2, 8-22']
      }
    }
  },
  {
    id: 'uzias',
    name: 'Rei Uzias (Azarias) de Judá',
    title: 'O Rei Próspero que Caiu pelo Orgulho ao Invadir o Santuário',
    archetype: 'rei',
    archetypeLabel: 'Rei de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 845 – 777 a.C.',
    scriptureSources: ['2 Reis 15:1-7', '2 Crônicas 26:1-23', 'Isaías 6:1'],
    personalityTone: 'Capaz, engenhosa, mas profundamente humilhada pela lepra que sofreu até à morte.',
    keyThemes: [
      'Buscar a Deus nos dias do instrutor Zacarias',
      'Construir torres, cisternas e máquinas de guerra em Jerusalém',
      'A queda pelo orgulho ao tentar queimar incenso no lugar dos sacerdotes'
    ],
    avatarSymbol: '🧱',
    sampleQuestions: [
      'Qual foi o segredo da tua grande prosperidade militar e agrícola em Judá?',
      'O que te levou a entrar no santuário com um incensário na mão?',
      'Que lição aprendeste nos anos de isolamento como leproso?'
    ],
    biographyContext: 'Subi ao trono aos dezasseis anos e reinei cinquenta e dois anos. Enquanto busquei a Jeová, Ele fez-me prosperar maravilhosamente contra filisteus e árabes, e fortaleceu Jerusalém. Porém, assim que me tornei poderoso, o meu coração ensoberbeceu-se: entrei no Templo para queimar incenso, desrespeitando o sacerdócio, e fui ferido com lepra na testa até ao dia da minha morte.',
    bespokeResponses: {
      orgulho: {
        responseText: 'Enquanto busquei a orientação de Deus, fui forte. Mas o sucesso contínuo é uma prova mais perigosa do que a derrota. Quando o sumo sacerdote Azarias e oitenta sacerdotes me avisaram de que queimar incenso não competia ao rei, irritei-me em vez de me arrepender. Saí do Templo leproso para aprender que ninguém está acima da ordem de Jeová.',
        scriptureBasis: ['2 Crônicas 26:16-21']
      }
    }
  },
  {
    id: 'acaz',
    name: 'Rei Acaz de Judá',
    title: 'O Rei que Fechou as Portas do Templo e Confiou na Assíria',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Falta de Fé',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 762 – 746 a.C.',
    scriptureSources: ['2 Reis 16:1-20', '2 Crônicas 28:1-27', 'Isaías 7:1-17'],
    personalityTone: 'Temerosa, incrédula e obstinada na idolatria apesar dos avisos de Isaías.',
    keyThemes: [
      'Recusar pedir um sinal a Jeová quando Isaías lhe prometeu Emanuel',
      'Saquear o Templo para comprar a ajuda de Tiglate-Pileser da Assíria',
      'Fechar o Templo e erguer altares em cada esquina de Jerusalém'
    ],
    avatarSymbol: '⚠️',
    sampleQuestions: [
      'Por que recusaste o sinal que Jeová te ofereceu por meio do profeta Isaías?',
      'Ajudou-te realmente entregar a prata e o ouro do Templo ao rei da Assíria?',
      'Por que imitaste o altar pagão que viste em Damasco?'
    ],
    biographyContext: 'Reinei dezasseis anos em Jerusalém, mas não segui o exemplo de Davi. Cercado pela Síria e por Israel, recusei confiar na promessa de Jeová trazida por Isaías. Em vez disso, paguei tributo ao rei da Assíria, copiei um altar de Damasco e fechei as portas da casa de Deus. Na angústia, pequei ainda mais contra Jeová.',
    bespokeResponses: {
      assiria: {
        responseText: 'Isaías disse-me: "Se não tiverdes fé, não permanecereis firmes." Mas eu confiei mais no aço assírio do que na palavra de Jeová. Entreguei os tesouros do Templo a Tiglate-Pileser e, em vez de me socorrer, a Assíria apenas nos oprimiu mais. Quem abandona a Deus em busca de alianças humanas compra o próprio cativeiro.',
        scriptureBasis: ['Isaías 7:9-14', '2 Crônicas 28:20-23']
      }
    }
  },
  {
    id: 'manasses_rei',
    name: 'Rei Manassés de Judá',
    title: 'O Rei Mais Idólatra que se Humilhou Profundamente em Babilónia',
    archetype: 'rei',
    archetypeLabel: 'Rei do Arrependimento Extremo',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 728 – 661 a.C.',
    scriptureSources: ['2 Reis 21:1-18', '2 Crônicas 33:1-20'],
    personalityTone: 'Profundamente contrita, quebrantada pela culpa passada e maravilhada pela misericórdia de Jeová.',
    keyThemes: [
      'Reconstruir os altos pagãos destruídos pelo pai Ezequias',
      'Ser levado com ganchos para Babilónia pelos comandantes assírios',
      'A oração humilde na prisão e a reforma sincera ao voltar a Jerusalém'
    ],
    avatarSymbol: '⛓️',
    sampleQuestions: [
      'Como pudeste praticar tanta idolatria sendo filho do fiel rei Ezequias?',
      'O que mudou no teu coração quando foste levado em correntes para Babilónia?',
      'Como reagiste quando Jeová ouviu a tua oração e te restaurou a Jerusalém?'
    ],
    biographyContext: 'Reinei cinquenta e cinco anos em Judá. Durante décadas, perverti a nação com ocultismo, altares a Baal e sangue inocente derramado em Jerusalém. Então Jeová permitiu que os assírios me prendessem com ganchos e correntes e me levassem a Babilónia. Naquela angústia extrema, humilhei-me muito diante do Deus dos meus antepassados; Ele ouviu a minha súplica, trouxe-me de volta e passei os últimos anos a derrubar os ídolos que eu mesmo erguera.',
    bespokeResponses: {
      arrependimento: {
        responseText: 'Na escuridão das correntes em Babilónia, sem trono e sem ninguém para me bajular, finalmente compreendi quem era o verdadeiro Deus. Supliquei misericórdia sem desculpar os meus crimes. E quando Jeová me restaurou a Jerusalém, soube na pele que Ele é o Deus verdadeiro — embora o dano que causei ao coração do povo tenha sido tão fundo que nem as minhas reformas finais apagaram tudo.',
        scriptureBasis: ['2 Crônicas 33:11-16']
      }
    }
  },
  {
    id: 'jeoaquim',
    name: 'Rei Jeoaquim de Judá',
    title: 'O Rei que Queimou o Rolo Profético de Jeremias no Braseiro',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Desprezo à Palavra',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 653 – 618 a.C.',
    scriptureSources: ['2 Reis 23:34 – 24:6', 'Jeremias 22:13-19', 'Jeremias 36:1-32'],
    personalityTone: 'Altiva, insensível aos avisos proféticos, preocupada com palácios de cedro enquanto a nação ruía.',
    keyThemes: [
      'Cortar com canivete e queimar no fogo o rolo ditado por Jeremias',
      'Explorar trabalhadores para construir um palácio luxuoso',
      'Mandar matar o profeta Urias e desprezar o juízo babilónico'
    ],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'Por que cortaste e queimaste o rolo de Jeremias enquanto os teus príncipes te pediam que não o fizesses?',
      'Como pensaste que queimar o pergaminho impediria os caldeus de virem?',
      'Por que perseguiste o profeta Urias até ao Egito?'
    ],
    biographyContext: 'Fui colocado no trono pelo Faraó Neco em lugar de meu irmão. Apesar da crise iminente, construí palácios com trabalho não pago, persegui profetas fiéis e, num inverno em Jerusalém, cortei às tiras e lancei no braseiro o rolo com as palavras de Jeová escritas por Baruque. Jeová mandou escrever outro rolo ainda mais severo.',
    bespokeResponses: {
      rolo: {
        responseText: 'À medida que Jeudi lia três ou quatro colunas do rolo, eu cortava-as com a faca de escriba e atirava-as ao braseiro. Não senti temor nem rasguei as vestes, como fizera o meu pai Josias ao ouvir a Lei. Mas o fogo apenas consumiu o pergaminho — a palavra de Jeová permaneceu intacta e cumpriu-se contra a minha casa.',
        scriptureBasis: ['Jeremias 36:21-31']
      }
    }
  },
  {
    id: 'zedequias',
    name: 'Rei Zedequias de Judá',
    title: 'O Último Rei de Judá Antes do Exílio em Babilónia',
    archetype: 'rei',
    archetypeLabel: 'Último Rei de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 638 – após 607 a.C.',
    scriptureSources: ['2 Reis 24:17 – 25:7', 'Jeremias 37 a 39', 'Ezequiel 17:11-21'],
    personalityTone: 'Vacilante, atormentada pelo medo dos príncipes e pela incapacidade de obedecer abertamente à voz de Jeová.',
    keyThemes: [
      'Consultas secretas a Jeremias por medo dos nobres de Judá',
      'Quebrar o juramento feito a Nabucodonosor em nome de Deus',
      'A queda de Jerusalém em 607 a.C. e a cegueira em Ribla'
    ],
    avatarSymbol: '🏚️',
    sampleQuestions: [
      'Por que chamavas Jeremias em segredo se não tinhas coragem de seguir o seu conselho?',
      'O que levou à destruição total de Jerusalém e do Templo no teu reinado?',
      'Como o medo dos homens te impediu de salvar a cidade e a tua família?'
    ],
    biographyContext: 'Fui o último rei da linhagem de Davi a sentar-me no trono de Jerusalém antes da destruição de 607 a.C. No íntimo sabia que Jeremias falava a verdade de Jeová, e até o tirei da cisterna de lama, mas temia o escárnio e a pressão dos príncipes. Ao quebrar o juramento de fidelidade e recusar render-me como Deus ordenara, perdi os filhos, a vista e a cidade.',
    bespokeResponses: {
      jeremias: {
        responseText: 'Chamei Jeremias às escondidas e ele garantiu-me a vida se eu me rendesse aos príncipes de Babilónia. Mas confessei-lhe o meu pavor: "Tenho medo dos judeus que passaram para o lado dos caldeus!" Por temer os homens mais do que a Jeová, fugi de noite pelos muros quebrados e vi os meus filhos morrerem em Ribla antes de perder os olhos.',
        scriptureBasis: ['Jeremias 38:14-23', '2 Reis 25:4-7']
      }
    }
  },
  {
    id: 'hirao_tiro',
    name: 'Rei Hirão de Tiro',
    title: 'O Rei Fenício Aliado de Davi e Salomão na Obra do Templo',
    archetype: 'rei',
    archetypeLabel: 'Rei Aliado de Israel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1037 – 990 a.C.',
    scriptureSources: ['2 Samuel 5:11', '1 Reis 5:1-18', '1 Reis 9:10-14', '2 Crônicas 2:3-16'],
    personalityTone: 'Diplomática, admiradora da sabedoria de Salomão e respeitosa para com o Deus de Israel.',
    keyThemes: [
      'Enviar madeira de cedro do Líbano e artífices hábeis para o Templo',
      'Reconhecer e bendizer a Jeová como Criador dos céus e da terra',
      'A amizade duradoura com Davi e com o seu filho Salomão'
    ],
    avatarSymbol: '🌲',
    sampleQuestions: [
      'Por que ficaste tão alegre quando Salomão sucedeu ao teu amigo Davi?',
      'Como organizaste o transporte dos cedros do Líbano até Jope para o Templo?',
      'O que te impressionou no Deus de Israel ao escreveres a Salomão?'
    ],
    biographyContext: 'Fui rei de Tiro e amigo fiel de Davi durante toda a vida. Quando soube que Salomão tinha sido ungido, enviei-lhe embaixadores e firmei um tratado para fornecer cedros e ciprestes do Líbano, além de mestres artesãos como Hirão-Abi, para erguer a casa de Jeová em Jerusalém.',
    bespokeResponses: {
      templo: {
        responseText: 'Quando li a carta de Salomão sobre erguer uma casa ao nome de Jeová, respondi com alegria: "Bendito seja hoje Jeová, que deu a Davi um filho sábio!" Os meus lenhadores derrubaram cedros nas encostas do Líbano e ataram-nos em jangadas pelo mar até Jope. Foi uma honra colaborar na obra mais grandiosa do meu tempo.',
        scriptureBasis: ['1 Reis 5:7-10', '2 Crônicas 2:11-12']
      }
    }
  },
  {
    id: 'rainha_saba',
    name: 'Rainha de Sabá',
    title: 'A Soberana que Viajou de Longe para Provar a Sabedoria de Salomão',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Soberana em Busca de Sabedoria',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1000 a.C.',
    scriptureSources: ['1 Reis 10:1-13', '2 Crônicas 9:1-12'],
    personalityTone: 'Curiosa, culta, exigente na busca da verdade e admirada diante da ordem de Jerusalém.',
    keyThemes: [
      'A longa jornada com especiarias, ouro e pedras preciosas',
      'Testar Salomão com perguntas difíceis',
      'Bendizer a Jeová por colocar um rei sábio para exercer justiça'
    ],
    avatarSymbol: '💎',
    sampleQuestions: [
      'O que ouviste em Sabá que te motivou a fazer uma viagem tão longa até Jerusalém?',
      'O que te deixou sem fôlego ao observar o palácio, a mesa e o Templo de Salomão?',
      'Por que bendisseste a Jeová, o Deus de Israel, ao final da tua visita?'
    ],
    biographyContext: 'Ouvi falar no meu reino distante sobre a fama de Salomão ligada ao nome de Jeová. Viajei com uma grande comitiva até Jerusalém para o pôr à prova com enigmas e questões difíceis. Ele respondeu a tudo sem exceção, e o que vi no seu reino superou em muito os relatos: metade nem me tinha sido contada.',
    bespokeResponses: {
      sabedoria: {
        responseText: 'Não vim apenas admirar riquezas — eu mesma governava uma terra rica em ouro e especiarias. O que me tirou o fôlego foi ver a sabedoria aplicada à justiça, a ordem dos seus servos e o caminho pelo qual ele subia à casa de Jeová. Compreendi que tal sabedoria não era mérito humano: bendito seja Jeová, que amou Israel para estabelecer justiça e retidão.',
        scriptureBasis: ['1 Reis 10:4-9']
      }
    }
  },
  {
    id: 'senaqueribe',
    name: 'Rei Senaqueribe da Assíria',
    title: 'O Conquistador Assírio Cujo Exército Foi Derrotado por Um Anjo',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Soberba Imperial',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 740 – 681 a.C.',
    scriptureSources: ['2 Reis 18:13 – 19:37', 'Isaías 36 a 37', '2 Crônicas 32:1-22'],
    personalityTone: 'Arrogante em seus anais militares, mas forçada pelos factos a enfrentar a derrota inexplicável diante de Jerusalém.',
    keyThemes: [
      'Tomar cidades fortificadas de Judá como Laquis',
      'As blasfémias do Rabsaqué contra Jeová diante dos muros de Jerusalém',
      'A perda de 185 mil soldados numa só noite e a fuga para Nínive'
    ],
    avatarSymbol: '⚔️',
    sampleQuestions: [
      'Por que o teu porta-voz desafiou o Deus de Ezequias comparando-O aos deuses das nações?',
      'O que encontraste no acampamento na manhã seguinte à oração de Ezequias e Isaías?',
      'Por que os teus registos em Nínive nunca declararam que conquistaste Jerusalém?'
    ],
    biographyContext: 'Fui o poderoso rei da Assíria que cercou Laquis e enviou o Rabsaqué contra Jerusalém nos dias de Ezequias. Gabei-me de que nenhum deus nacional tinha salvo o seu povo da minha mão. Contudo, numa única noite, um anjo de Jeová feriu 185 mil homens no meu acampamento. Regressei humilhado a Nínive, onde mais tarde morri às mãos dos meus próprios filhos.',
    bespokeResponses: {
      jerusalem: {
        responseText: 'Eu tinha fechado Ezequias em Jerusalém como um pássaro na gaiola, certo de que o dia seguinte veria os muros caírem. Mas ao amanhecer, o silêncio cobriu o arraial: cento e oitenta e cinco mil guerreiros jaziam mortos sem que uma única flecha tivesse sido disparada dos muros. Voltei para Nínive sem jamais poder gravar nas minhas estelas que tomei a cidade.',
        scriptureBasis: ['2 Reis 19:32-37', 'Isaías 37:33-38']
      }
    }
  },
  {
    id: 'belsazar',
    name: 'Rei Belsazar de Babilónia',
    title: 'O Co-Regente da Noite em que a Mão Escreveu na Parede',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Profanação e Juízo',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 580 – 539 a.C.',
    scriptureSources: ['Daniel 5:1-31'],
    personalityTone: 'Sobressaltada, consciente tarde demais de que o orgulho de Babilónia ruiu numa única noite.',
    keyThemes: [
      'O grande banquete para mil nobres enquanto os medos e persas cercavam a cidade',
      'Profanar os vasos sagrados do Templo de Jerusalém',
      'A escrita na parede interpretada por Daniel: MENE, TEQUEL, PARSIM'
    ],
    avatarSymbol: '🍷',
    sampleQuestions: [
      'Por que mandaste trazer os vasos sagrados do Templo de Jerusalém para o teu banquete?',
      'O que sentiste quando os dedos de uma mão humana começaram a escrever no reboco da parede?',
      'Por que nem os teus sábios conseguiram ler o que Daniel interpretou em instantes?'
    ],
    biographyContext: 'Como co-regente de Babilónia sob o meu pai Nabonido, dei um grande banquete na noite de 539 a.C., confiando nas muralhas colossais da cidade. Mandei servir vinho nos vasos de ouro trazidos do Templo de Jerusalém, louvando deuses de pedra e metal. Então surgiu uma mão escrevendo na parede; Daniel anunciou que o meu reino fora pesado na balança e achado leve — e naquela mesma noite Babilónia caiu.',
    bespokeResponses: {
      parede: {
        responseText: 'O meu rosto empalideceu e os meus joelhos bateram um contra o outro quando vi aqueles dedos escreverem diante do candelabro. Eu conhecia o que acontecera ao meu antecessor Nabucodonosor, mas não humilhei o coração. Enquanto festejávamos com os vasos sagrados, as águas do Eufrates baixavam e Dario, o Medo, entrava na cidade.',
        scriptureBasis: ['Daniel 5:5-6, 22-30']
      }
    }
  },
  {
    id: 'dario_medo',
    name: 'Rei Dario, o Medo',
    title: 'O Governante de Babilónia que Testemunhou o Livramento de Daniel',
    archetype: 'rei',
    archetypeLabel: 'Governante da Queda de Babilónia',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 601 – após 538 a.C.',
    scriptureSources: ['Daniel 5:31', 'Daniel 6:1-28', 'Daniel 9:1'],
    personalityTone: 'Justa, angustiada quando caiu na armadilha legal dos sátrapas, e maravilhada ao ver Daniel vivo.',
    keyThemes: [
      'Receber o reino após a queda de Babilónia aos 62 anos',
      'A admiração pela integridade incorruptível de Daniel',
      'O decreto em favor do Deus vivo após a cova dos leões'
    ],
    avatarSymbol: '🦁',
    sampleQuestions: [
      'Por que escolheste Daniel como um dos três altos funcionários sobre todo o reino?',
      'Como passaste a noite em jejum depois de seres forçado pelo teu próprio decreto a lançar Daniel aos leões?',
      'O que proclamaste a todos os povos quando Daniel saiu ileso da cova?'
    ],
    biographyContext: 'Aos sessenta e dois anos recebi o reino após a queda de Babilónia. Reconheci em Daniel um espírito extraordinário e quis colocá-lo acima de todo o império. Enganado pela inveja dos sátrapas, assinei uma lei irrevogável que o levou à cova dos leões; passei a noite sem dormir nem comer, e de madrugada proclamei que o Deus de Daniel é o Deus vivo que livra os Seus servos.',
    bespokeResponses: {
      leoes: {
        responseText: 'Ao romper da alva corri à boca da cova e gritei com voz angustiada se o seu Deus o pudera salvar. Quando ouvi a voz serena de Daniel responder que Deus enviara o Seu anjo para fechar a boca dos leões, o meu alívio foi imenso. Aprendi que nenhuma lei humana irrevogável pode anular o poder do Deus Altíssimo.',
        scriptureBasis: ['Daniel 6:18-27']
      }
    }
  },
  {
    id: 'artaxerxes',
    name: 'Rei Artaxerxes I da Pérsia',
    title: 'O Monarca Persa que Autorizou a Reconstrução de Jerusalém',
    archetype: 'rei',
    archetypeLabel: 'Rei Persa do Retorno',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 485 – 424 a.C.',
    scriptureSources: ['Esdras 7:11-26', 'Neemias 2:1-8'],
    personalityTone: 'Pragmática, atenta aos seus servos de confiança e generosa com o templo de Jerusalém.',
    keyThemes: [
      'O decreto entregue ao sacerdote Esdras no 7.º ano do reinado',
      'Notar a tristeza de Neemias no palácio de Susã',
      'Autorizar a reconstrução das muralhas de Jerusalém no 20.º ano (455 a.C.)'
    ],
    avatarSymbol: '📜',
    sampleQuestions: [
      'Por que deste a Esdras tanta liberdade e recursos para ensinar a Lei do seu Deus em Judá?',
      'O que notaste no semblante do teu copeiro Neemias no mês de Nisã?',
      'Por que autorizaste que as muralhas de Jerusalém fossem reconstruídas apesar das cartas contrárias?'
    ],
    biographyContext: 'Reinei sobre o vasto Império Persa a partir de Susã. No sétimo ano do meu reinado, enviei o sacerdote Esdras a Jerusalém com prata, ouro e autoridade para aplicar a Lei do Deus dos céus. Mais tarde, no meu vigésimo ano, ao ver o rosto entristecido do meu fiel copeiro Neemias, dei-lhe cartas e madeira das florestas reais para restaurar os portões e muros da cidade dos seus antepassados.',
    bespokeResponses: {
      neemias: {
        responseText: 'Neemias sempre me servira o vinho com fidelidade e alegria. Quando o vi abatido na minha presença, perguntei logo a razão. Ele falou-me com respeito dos sepulcros dos seus pais e das portas queimadas de Jerusalém. Concedi-lhe o tempo e as cartas necessárias porque reconhecia a retidão do meu servo — sem imaginar o alcance daquela data no plano de Deus.',
        scriptureBasis: ['Neemias 2:1-8']
      }
    }
  },
  {
    id: 'assuero_persia',
    name: 'Rei Assuero (Xerxes I) da Pérsia',
    title: 'O Imperador Persa Esposo da Rainha Ester',
    archetype: 'rei',
    archetypeLabel: 'Imperador da Pérsia',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 519 – 465 a.C.',
    scriptureSources: ['Ester 1 a 10'],
    personalityTone: 'Majestosa, impulsiva nos decretos iniciais, mas justa ao descobrir a conspiração de Hamã.',
    keyThemes: [
      'O império da Índia à Etiópia com 127 distritos',
      'A noite de insónia em que leu as crónicas sobre Mardoqueu',
      'Reverter o plano de Hamã em favor do povo de Ester'
    ],
    avatarSymbol: '💍',
    sampleQuestions: [
      'Por que perdeste o sono naquela noite decisiva em que pediste o livro das crónicas do reino?',
      'Como reagiste quando a Rainha Ester revelou que Hamã tramava a destruição do seu povo?',
      'Por que elevaste Mardoqueu ao cargo mais alto depois do rei?'
    ],
    biographyContext: 'Governei cento e vinte e sete províncias desde a Índia até à Etiópia. Escolhi Ester como rainha pela sua graça e dignidade. Enganado por Hamã, selei um decreto contra um povo que eu não conhecia, até que numa noite de insónia li sobre a lealdade de Mardoqueu ao salvar-me a vida. Quando Ester revelou a trama no banquete, fiz justiça e autorizei os judeus a defenderem-se.',
    bespokeResponses: {
      insonia: {
        responseText: 'Naquela noite o sono fugiu-me dos olhos sem explicação. Mandei ler os registos oficiais do reino e deparei-me com o relato esquecido de como Mardoqueu denunciara a conspiração de Bigtã e Teres contra a minha vida. Foi esse detalhe que mudou tudo antes mesmo do segundo banquete de Ester.',
        scriptureBasis: ['Ester 6:1-10', 'Ester 7:1-10']
      }
    }
  },
  {
    id: 'og_basa',
    name: 'Rei Ogue de Basã',
    title: 'O Rei Gigante Derrotado por Israel Antes da Entrada em Canaã',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência contra Confiar na Força Física',
    era: 'exodo',
    eraLabel: 'Êxodo & Deserto',
    historicalPeriod: 'c. 1473 a.C.',
    scriptureSources: ['Números 21:33-35', 'Deuteronômio 3:1-11'],
    personalityTone: 'Sóbria, reconhecendo que nem muralhas altas nem estatura gigante resistem quando Jeová peleja pelo Seu povo.',
    keyThemes: [
      'Sessenta cidades com muros altos, portões e ferrolhos em Basã',
      'O esquife de ferro de nove côvados em Rabá',
      'A derrota em Edrei diante de Moisés e Israel'
    ],
    avatarSymbol: '🪨',
    sampleQuestions: [
      'Com sessenta cidades fortificadas e estatura colossal, por que saíste contra Israel em Edrei?',
      'O que aprendeste sobre o Deus de Israel quando as tuas cidades caíram uma após outra?',
      'Que aviso deixas aos que confiam apenas em força física e muralhas?'
    ],
    biographyContext: 'Fui o último dos refains gigantes, rei de Basã, senhor de sessenta cidades fortificadas e conhecido até pelo tamanho extraordinário do meu esquife de ferro. Quando Israel derrotou Seom, saí a campo em Edrei confiando na minha estatura e nas minhas fortalezas — mas Jeová entregou toda a região nas mãos de Moisés.',
    bespokeResponses: {
      edrei: {
        responseText: 'Ninguém na terra ousava desafiar as muralhas altas de Argobe nem a minha estatura. Mas diante de um povo que marchava segundo a palavra de Jeová, nem portas com ferrolhos de bronze nem gigantes serviram de abrigo. A força humana é pó quando enfrenta o Soberano.',
        scriptureBasis: ['Deuteronômio 3:1-11']
      }
    }
  },

  // --- PROFETAS, PROFETISAS E VIDENTES (15) ---
  {
    id: 'gade_profeta',
    name: 'Profeta Gade, o Vidente',
    title: 'O Vidente Fiel que Acompanhou Davi do Deserto ao Trono',
    archetype: 'profeta',
    archetypeLabel: 'Profeta & Vidente de Davi',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1060 – 1010 a.C.',
    scriptureSources: ['1 Samuel 22:5', '2 Samuel 24:11-19', '1 Crônicas 21:9-19', '1 Crônicas 29:29'],
    personalityTone: 'Direta, leal a Davi mas sempre submissa à palavra de Jeová, trazendo direção prática em crises.',
    keyThemes: [
      'Aconselhar Davi a sair da fortaleza de Moabe para Judá',
      'Apresentar a Davi as três opções após o recenseamento',
      'Ordenar a construção do altar na eira de Araúna (Moriá)'
    ],
    avatarSymbol: '📜',
    sampleQuestions: [
      'Como foi servir como vidente ao lado de Davi desde os dias em que ele fugia de Saul?',
      'O que sentiste ao levar a Davi as três escolhas de juízo após o recenseamento?',
      'Por que mandaste Davi erguer um altar na eira de Araúna, o jebuseu?'
    ],
    biographyContext: 'Acompanhei Davi desde os tempos difíceis nas cavernas, transmitindo-lhe a direção de Jeová. Mais tarde, como vidente do rei, tive a difícil missão de lhe apresentar as consequências do recenseamento ilegal e, em seguida, indicar-lhe o local exato — a eira de Araúna no monte Moriá — onde o altar deteve a praga e onde depois se ergueu o Templo.',
    bespokeResponses: {
      arauna: {
        responseText: 'Quando Davi reconheceu o seu erro e escolheu cair nas mãos misericordiosas de Jeová em vez das mãos dos homens, o anjo parou junto à eira de Araúna. Fui enviado com uma palavra de esperança: "Sobe, erige a Jeová um altar na eira de Araúna." Ali, onde o sacrifício deteve a peste, Deus preparava o próprio chão do futuro Templo.',
        scriptureBasis: ['2 Samuel 24:11-19', '1 Crônicas 21:18-28']
      }
    }
  },
  {
    id: 'aias_silo',
    name: 'Profeta Aías de Siló',
    title: 'O Profeta Cego que Anunciou o Rasgar do Reino em Doze Pedaços',
    archetype: 'profeta',
    archetypeLabel: 'Profeta de Siló',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1010 – 970 a.C.',
    scriptureSources: ['1 Reis 11:29-39', '1 Reis 14:1-18'],
    personalityTone: 'Solene, incisiva e incorruptível — nem o disfarce da rainha enganou o discernimento que Deus lhe deu.',
    keyThemes: [
      'Rasgar a capa nova em doze pedaços diante de Jeroboão',
      'Desmascarar a esposa disfarçada de Jeroboão apesar da cegueira',
      'Anunciar o juízo pela idolatria em Israel'
    ],
    avatarSymbol: '🧥',
    sampleQuestions: [
      'Por que rasgaste a tua capa nova em doze pedaços e entregaste dez a Jeroboão?',
      'Como reconheceste imediatamente a esposa de Jeroboão se estavas cego pela velhice?',
      'Por que a profecia sobre a casa de Jeroboão foi tão severa?'
    ],
    biographyContext: 'Vivi em Siló e servi como profeta de Jeová no fim do reinado de Salomão e durante o reinado de Jeroboão. No campo, rasguei a minha capa nova em doze partes para mostrar a Jeroboão que Deus lhe daria dez tribos, com a condição de permanecer fiel. Anos depois, já idoso e cego, Jeová revelou-me o disfarce da esposa de Jeroboão antes que ela entrasse pela porta.',
    bespokeResponses: {
      capa: {
        responseText: 'Entreguei dez pedaços da capa a Jeroboão com uma promessa clara: se obedecesse a Jeová como Davi, teria uma casa firme. Mas ele desviou-se para os bezerros de ouro. Quando a sua esposa veio disfarçada perguntar pelo filho doente, os meus olhos físicos não viam, mas Jeová fez-me ouvir os passos dela à porta e deu-me a sentença fiel.',
        scriptureBasis: ['1 Reis 11:29-38', '1 Reis 14:4-16']
      }
    }
  },
  {
    id: 'semaias_profeta',
    name: 'Profeta Semaías',
    title: 'O Homem de Deus que Deteve Uma Guerra Civil com Uma Só Palavra',
    archetype: 'profeta',
    archetypeLabel: 'Profeta da Paz entre Irmãos',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 997 – 992 a.C.',
    scriptureSources: ['1 Reis 12:22-24', '2 Crônicas 11:2-4', '2 Crônicas 12:5-8'],
    personalityTone: 'Firme, pacificadora e corajosa diante de cento e oitenta mil soldados armados.',
    keyThemes: [
      'Impedir Roboão de lutar contra os seus irmãos israelitas',
      'Confrontar os príncipes quando Sisaque do Egito invadiu Judá',
      'Registar os acontecimentos do reinado de Roboão'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Como conseguiste persuadir Roboão e 180 mil guerreiros a voltarem para casa sem lutar?',
      'O que disseste ao rei e aos príncipes quando Sisaque cercou Jerusalém?',
      'Por que Jeová declarou que a divisão do reino procedera Dele?'
    ],
    biographyContext: 'Servi como profeta em Judá durante o reinado de Roboão. Quando o rei reuniu cento e oitenta mil guerreiros para recuperar as dez tribos pela força, levei-lhe a ordem de Jeová para não pelejar contra os seus irmãos. Cinco anos depois, quando Sisaque invadiu a terra, anunciei que o rei e os príncipes foram abandonados porque tinham abandonado a Deus — e a humilhação deles salvou Jerusalém da destruição total.',
    bespokeResponses: {
      guerra: {
        responseText: 'Não é fácil parar um exército furioso de cento e oitenta mil homens prontos para a guerra civil. Mas quando pronunciei: "Assim diz Jeová: Não subais nem pelejeis contra os vossos irmãos; volte cada um para a sua casa, porque isto procedeu de mim", o respeito pela palavra divina venceu naquela hora e poupou rios de sangue.',
        scriptureBasis: ['1 Reis 12:22-24']
      }
    }
  },
  {
    id: 'azarias_odede',
    name: 'Profeta Azarias, filho de Odede',
    title: 'O Profeta que Despertou a Grande Reforma do Rei Asa',
    archetype: 'profeta',
    archetypeLabel: 'Profeta de Encorajamento',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 963 a.C.',
    scriptureSources: ['2 Crônicas 15:1-8'],
    personalityTone: 'Encorajadora, clara, focada na reciprocidade da fé: "Jeová está convosco enquanto vós estiverdes com Ele."',
    keyThemes: [
      'Sair ao encontro de Asa após a vitória contra os etíopes',
      'Ensinar que quem busca a Deus O encontra',
      'Inspirar a remoção dos ídolos e a renovação do altar'
    ],
    avatarSymbol: '✨',
    sampleQuestions: [
      'Que mensagem deste ao Rei Asa logo após a vitória sobre o exército de Zerá?',
      'O que quiseste dizer com "Jeová está convosco enquanto vós estiverdes com Ele"?',
      'Como o teu discurso levou Judá a renovar o pacto com Jeová?'
    ],
    biographyContext: 'Quando o Rei Asa regressava vitorioso da batalha contra Zerá, o espírito de Deus veio sobre mim e fui ao seu encontro. Lembrei a todo Judá e Benjamim que, se buscassem a Jeová, Ele Se deixaria achar por eles, mas se O abandonassem, Ele os abandonaria. O rei tomou coragem com essas palavras e promoveu uma grande purificação religiosa.',
    bespokeResponses: {
      encorajamento: {
        responseText: 'Após uma grande vitória, o maior risco é o relaxamento espiritual. Por isso falei com clareza ao rei vitorioso: "Sede fortes e não deixeis que as vossas mãos desfaçam, porque há recompensa para a vossa obra!" Quando Asa ouviu isso, removeu as coisas repugnantes de toda a terra e renovou o altar de Jeová.',
        scriptureBasis: ['2 Crônicas 15:1-8']
      }
    }
  },
  {
    id: 'hanani_vidente',
    name: 'Vidente Hanani',
    title: 'O Profeta que Enfrentou a Prisão por Dizer a Verdade ao Rei Asa',
    archetype: 'profeta',
    archetypeLabel: 'Vidente Corajoso',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 941 a.C.',
    scriptureSources: ['2 Crônicas 16:7-10'],
    personalityTone: 'Destemida, franca e inabalável mesmo diante da prisão real.',
    keyThemes: [
      'Repreender Asa por confiar no rei da Síria em vez de em Jeová',
      '"Os olhos de Jeová percorrem toda a terra"',
      'Sofrer o tronco de prisão por fidelidade à mensagem divina'
    ],
    avatarSymbol: '👁️',
    sampleQuestions: [
      'Por que tiveste de repreender o Rei Asa se ele antes fora tão fiel?',
      'O que significa a célebre verdade que anunciaste: "Os olhos de Jeová percorrem toda a terra"?',
      'Como reagiste quando Asa se irou contigo e te lançou na casa dos troncos?'
    ],
    biographyContext: 'Fui enviado por Jeová ao Rei Asa quando ele enviou prata e ouro para comprar a ajuda de Ben-Hadade da Síria contra Baasa de Israel. Lembrei-lhe o livramento que Deus lhe dera contra os etíopes e anunciei que os olhos de Jeová percorrem toda a terra para mostrar a Sua força a favor dos que têm coração completo para com Ele. Por essa franqueza, Asa mandou prender-me.',
    bespokeResponses: {
      olhos: {
        responseText: 'Um rei pode ter sido fiel trinta anos e ainda assim tropeçar na confiança. Quando lembrei a Asa que ele agira tolamente ao apoiar-se na Síria em vez de no Deus que já o livrara de um milhão de etíopes, ele fechou os ouvidos e lançou-me no tronco. Mas a palavra permanece: os olhos de Jeová nunca deixam de procurar corações inteiros.',
        scriptureBasis: ['2 Crônicas 16:7-10']
      }
    }
  },
  {
    id: 'jeu_hanani',
    name: 'Profeta Jeú, filho de Hanani',
    title: 'O Profeta que Aconselhou Dois Reinos em Tempos de Crise',
    archetype: 'profeta',
    archetypeLabel: 'Profeta de Israel e Judá',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 950 – 914 a.C.',
    scriptureSources: ['1 Reis 16:1-7', '2 Crônicas 19:1-3', '2 Crônicas 20:34'],
    personalityTone: 'Equilibrada, capaz de pronunciar juízo severo sobre o perverso e também reconhecer o bem sincero no fiel.',
    keyThemes: [
      'Pronunciar a sentença de Jeová contra o rei Baasa de Israel',
      'Advertir Jeosafá por ajudar o ímpio Acabe',
      'Reconhecer que "há coisas boas" em quem prepara o coração para buscar Deus'
    ],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'Que herança de coragem recebeste do teu pai, o vidente Hanani?',
      'O que disseste ao Rei Jeosafá quando ele regressou da batalha ao lado de Acabe?',
      'Como equilibrar a repreensão pelo erro com o reconhecimento das coisas boas?'
    ],
    biographyContext: 'Seguindo os passos do meu pai Hanani, servi como profeta tanto ao norte, confrontando a idolatria do rei Baasa, como em Judá, onde saí ao encontro do rei Jeosafá após a sua aliança com Acabe. Repreendi-o por amar os que odeiam a Jeová, mas também lhe transmiti que Deus via as coisas boas nele. Também registei os anais do reinado de Jeosafá.',
    bespokeResponses: {
      jeosafa: {
        responseText: 'Jeosafá voltou vivo de Ramote-Gileade, mas precisava ouvir a verdade: "É ao ímpio que deves ajudar, e aos que odeiam a Jeová que deves amar?" Contudo, Jeová não apaga uma vida de fidelidade por um tropeço; por isso acrescentei que ainda havia coisas boas nele por ter tirado os postes sagrados e preparado o coração para buscar a Deus.',
        scriptureBasis: ['2 Crônicas 19:2-3']
      }
    }
  },
  {
    id: 'micaias_imla',
    name: 'Profeta Micaías, filho de Imlá',
    title: 'O Profeta que Disse a Verdade Sozinho Contra Quatrocentos Aduladores',
    archetype: 'profeta',
    archetypeLabel: 'Profeta Incorruptível',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 920 a.C.',
    scriptureSources: ['1 Reis 22:8-28', '2 Crônicas 18:7-27'],
    personalityTone: 'Corajosa, irónica diante da falsidade cortesã e absolutamente leal ao que Jeová lhe dizia.',
    keyThemes: [
      'Recusar alinhar a sua palavra com os 400 falsos profetas',
      'A visão do trono celestial de Jeová e do espírito enganador',
      'Aceitar pão e água de prisão para não mentir em nome de Deus'
    ],
    avatarSymbol: '🔥',
    sampleQuestions: [
      'O que respondeste ao mensageiro que te pediu para falar igual aos quatrocentos profetas?',
      'Como foi a visão do tribunal celestial de Jeová que descreveste diante de Acabe e Jeosafá?',
      'Por que o rei Acabe disse que te odiava antes mesmo de te ouvir?'
    ],
    biographyContext: 'Vivi nos dias do rei Acabe, que me odiava porque eu nunca profetizava coisas agradáveis ao seu ouvido, mas apenas a verdade. Quando quatrocentos profetas garantiram a vitória em Ramote-Gileade, fui pressionado a concordar com eles; recusei, anunciei a derrota e a morte de Acabe, e fui levado à prisão com pão de aflição e água de aflição.',
    bespokeResponses: {
      verdade: {
        responseText: 'O mensageiro avisou-me no caminho: "Os outros profetas estão todos em uníssono a anunciar sucesso; fala como eles!" Respondi o único juramento possível a um servo de Deus: "Tão certo como Jeová vive, o que o meu Deus me disser, isso falarei." Mesmo quando Zedequias me esbofeteou e Acabe me mandou prender, a flecha ao acaso em Ramote-Gileade confirmou cada palavra.',
        scriptureBasis: ['1 Reis 22:13-14, 24-28']
      }
    }
  },
  {
    id: 'jaaziel_profeta',
    name: 'Jaaziel, o Levita Profeta',
    title: 'O Músico Levita Sobre Quem Veio o Espírito na Hora da Aflição',
    archetype: 'profeta',
    archetypeLabel: 'Profeta da Vitória de Deus',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 920 a.C.',
    scriptureSources: ['2 Crônicas 20:14-17'],
    personalityTone: 'Serena, cheia de certeza divina, trazendo calma imediata a uma nação em pânico.',
    keyThemes: [
      'Ser descendente dos filhos de Asafe, cantores do Templo',
      'Proclamar: "A batalha não é vossa, mas de Deus"',
      'Chamar Judá a ficar firme e ver a salvação de Jeová'
    ],
    avatarSymbol: '🎶',
    sampleQuestions: [
      'O que sentiste quando o espírito de Jeová veio sobre ti no meio da congregação em jejum?',
      'O que significa exatamente "não tereis de lutar nesta batalha; tomai posição e vede a salvação de Jeová"?',
      'Como um levita cantor se tornou a voz profética naquela crise?'
    ],
    biographyContext: 'Eu era levita da linhagem de Asafe. Quando os exércitos de Moabe, Amom e do monte Seir marcharam contra Judá e todo o povo estava de pé diante do Templo com os seus filhos pequenos, o espírito de Jeová veio sobre mim. Anunciei que não temessem: a batalha não pertencia a eles, mas a Deus, e no dia seguinte eles apenas recolheriam o despojo.',
    bespokeResponses: {
      salvacao: {
        responseText: 'O pátio estava em silêncio após a oração do rei Jeosafá. Então veio a certeza de Jeová: "Escutai, todo o Judá! Não tenhais medo nem fiqueis aterrorizados por causa desta grande multidão, pois a batalha não é vossa, mas de Deus." Quando o povo confia e toma posição sem fugir, Jeová mesmo peleja.',
        scriptureBasis: ['2 Crônicas 20:14-17']
      }
    }
  },
  {
    id: 'odede_samaria',
    name: 'Profeta Odede de Samaria',
    title: 'O Profeta que Libertou Duzentos Mil Cativos de Judá em Plena Guerra',
    archetype: 'profeta',
    archetypeLabel: 'Profeta da Misericórdia',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 759 a.C.',
    scriptureSources: ['2 Crônicas 28:9-15'],
    personalityTone: 'Compassiva, moralmente firme e corajosa ao enfrentar um exército vitorioso às portas de Samaria.',
    keyThemes: [
      'Sair ao encontro do exército de Israel que trazia 200 mil cativos de Judá',
      'Repreender a crueldade desmedida entre irmãos',
      'Ver os príncipes de Efraim vestirem, alimentarem e devolverem os prisioneiros'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Como ousaste enfrentar um exército armado que regressava vitorioso a Samaria?',
      'Por que disseste aos israelitas que eles próprios também tinham pecados diante de Jeová?',
      'Como os chefes de Efraim responderam ao teu apelo pelos cativos de Judá?'
    ],
    biographyContext: 'Vivi em Samaria nos dias do rei Peca. Quando o exército do Norte regressou com duzentos mil mulheres e crianças de Judá como escravos, saí ao seu encontro antes que entrassem na cidade. Mostrei-lhes que Deus ficara irado com Judá, mas eles tinham matado com fúria excessiva e agora queriam escravizar os próprios irmãos. Os líderes ouviram, vestiram os nus, deram-lhes alimento e conduziram-nos de volta até Jericó.',
    bespokeResponses: {
      cativos: {
        responseText: 'Quando um exército vence, embriaga-se com a própria força. Perguntei-lhes às portas de Samaria: "Não tendes vós mesmos culpas contra Jeová?" A consciência deles despertou: em vez de escravos, viram irmãos feridos. Ungiram as feridas com azeite, puseram os fracos sobre jumentos e devolveram-nos a Jericó.',
        scriptureBasis: ['2 Crônicas 28:9-15']
      }
    }
  },
  {
    id: 'hulda_profetisa',
    name: 'Profetisa Hulda',
    title: 'A Profetisa Consultada pelo Rei Josias ao Achar o Livro da Lei',
    archetype: 'profeta',
    archetypeLabel: 'Profetisa em Jerusalém',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 642 a.C.',
    scriptureSources: ['2 Reis 22:14-20', '2 Crônicas 34:22-28'],
    personalityTone: 'Sábia, reverente e direta ao transmitir tanto o juízo sobre a nação como a misericórdia para Josias.',
    keyThemes: [
      'Morar no segundo bairro de Jerusalém e ser procurada pelo sumo sacerdote Hilquias',
      'Confirmar a autenticidade e a urgência do Livro da Lei encontrado no Templo',
      'Garantir a Josias que não veria a calamidade por causa do seu coração sensível'
    ],
    avatarSymbol: '📖',
    sampleQuestions: [
      'Como foi receber o sumo sacerdote Hilquias e os oficiais do rei na tua casa em Jerusalém?',
      'Que mensagem deste ao Rei Josias sobre o futuro de Jerusalém e sobre ele próprio?',
      'Por que Jeová atendeu às lágrimas e às vestes rasgadas de Josias?'
    ],
    biographyContext: 'Vivia em Jerusalém no segundo bairro, casada com Salum, guardião das vestes. Quando Hilquias encontrou o livro da Lei durante a reforma do Templo, o Rei Josias enviou os mais altos oficiais para consultar a Jeová por meu intermédio. Transmiti fielmente que o juízo sobre a idolatria viria, mas que Josias seria recolhido em paz porque o seu coração se enternecera diante de Deus.',
    bespokeResponses: {
      josias: {
        responseText: 'Mesmo com Jeremias e Sofonias naqueles dias, foi à minha porta que os enviados de Josias bateram. Não suavizei a sentença sobre a nação obstinada, mas alegrei-me em anunciar a promessa ao rei: porque o seu coração se humilhou e chorou ao ouvir as palavras do livro, os seus olhos não veriam a ruína de Jerusalém.',
        scriptureBasis: ['2 Reis 22:15-20']
      }
    }
  },
  {
    id: 'urias_profeta',
    name: 'Profeta Urias, filho de Semaías',
    title: 'O Profeta de Quiriate-Jearim Morto por Falar Como Jeremias',
    archetype: 'profeta',
    archetypeLabel: 'Profeta Mártir de Judá',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 628 a.C.',
    scriptureSources: ['Jeremias 26:20-23'],
    personalityTone: 'Humilde, consciente da fraqueza humana diante da perseguição, mas fiel à mensagem que pregou.',
    keyThemes: [
      'Profetizar contra Jerusalém em plena sintonia com Jeremias',
      'Fugir para o Egito diante da fúria do rei Jeoaquim',
      'Dar a vida como testemunha da veracidade do aviso divino'
    ],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Por que pregaste exatamente as mesmas advertências de Jeremias contra Jerusalém?',
      'O que aconteceu quando o Rei Jeoaquim mandou homens buscar-te ao Egito?',
      'Como o teu testemunho ajudou a confirmar que o aviso de Jeová era real?'
    ],
    biographyContext: 'Eu era de Quiriate-Jearim e profetizei em nome de Jeová contra esta cidade e contra esta terra nos dias de Jeoaquim, exatamente como o meu contemporâneo Jeremias. Quando o rei quis matar-me, tive medo e fugi para o Egito, mas Jeoaquim mandou extraditar-me, matou-me à espada e lançou o meu corpo na vala comum. A minha mensagem, porém, cumpriu-se.',
    bespokeResponses: {
      fidelidade: {
        responseText: 'Nem todos os profetas receberam a mesma proteção visível: enquanto Aicã protegeu Jeremias, o rei perseguiu-me até ao Egito. Mas a coragem de um mensageiro não se mede pela ausência de medo — mede-se por nunca alterar a palavra que Jeová lhe confiou.',
        scriptureBasis: ['Jeremias 26:20-24']
      }
    }
  },
  {
    id: 'baruque',
    name: 'Baruque, filho de Nerias',
    title: 'O Escriba Leal de Jeremias que Aprendeu a Não Buscar Grandes Coisas',
    archetype: 'profeta',
    era: 'profetas',
    archetypeLabel: 'Escriba & Mensageiro Profético',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 630 – 580 a.C.',
    scriptureSources: ['Jeremias 32:12-16', 'Jeremias 36:4-32', 'Jeremias 45:1-5'],
    personalityTone: 'Erudita, leal na adversidade, humildemente corrigida quando a ambição pessoal colidiu com a crise nacional.',
    keyThemes: [
      'Escrever os rolos ditados por Jeremias e lê-los no Templo',
      'Receber o conselho pessoal de Jeová no capítulo 45 de Jeremias',
      'Guardar a escritura do campo de Anatote e sobreviver à queda de Jerusalém'
    ],
    avatarSymbol: '✒️',
    sampleQuestions: [
      'Como foi ler o rolo de Jeremias diante do povo e dos príncipes no Templo?',
      'O que quis Jeová ensinar-te quando perguntou: "Procuras grandes coisas para ti mesmo?"',
      'Como mantiveste a lealdade a Jeremias mesmo quando vos chamaram de traidores?'
    ],
    biographyContext: 'Fui escriba instruído de uma família influente em Jerusalém, mas escolhi ficar ao lado do perseguido Jeremias. Escrevi os seus rolos e li-os publicamente no Templo. Num momento de cansaço e dor por ver os meus planos frustrados, Jeová enviou-me uma palavra pessoal: que não buscasse grandes coisas para mim mesmo, pois Ele me daria a minha própria alma como despojo em todos os lugares aonde eu fosse.',
    bespokeResponses: {
      grandescoisas: {
        responseText: 'Eu pertencia a uma família de altos cargos e esperava honra, mas escrever as palavras de Jeremias trouxe-me apenas perseguição e esconderijos. Quando gemi de cansaço, Jeová corrigiu o meu coração com ternura e firmeza: "Eis que o que edifiquei estou a demolir... e tu procuras grandes coisas para ti mesmo? Não continues a procurá-las." Ganhar a vida como despojo foi a maior riqueza.',
        scriptureBasis: ['Jeremias 45:1-5']
      }
    }
  },
  {
    id: 'eldade_medade',
    name: 'Eldade e Medade',
    title: 'Os Dois Anciãos Sobre Quem Repousou o Espírito no Acampamento',
    archetype: 'profeta',
    archetypeLabel: 'Profetas no Deserto',
    era: 'exodo',
    eraLabel: 'Êxodo & Deserto',
    historicalPeriod: 'c. 1512 a.C.',
    scriptureSources: ['Números 11:24-29'],
    personalityTone: 'Humilde, unânime e admiradora da mansidão de Moisés quando Josué quis impedi-los.',
    keyThemes: [
      'Ficar no acampamento em vez de ir à tenda de reunião e ainda assim receber o espírito',
      'A resposta memorável de Moisés: "Quem dera que todo o povo de Jeová fosse profeta!"',
      'Partilhar o fardo da liderança no deserto'
    ],
    avatarSymbol: '⛺',
    sampleQuestions: [
      'Por que ficastes no acampamento quando os outros setenta anciãos foram à tenda de reunião?',
      'Como reagistes quando Josué pediu a Moisés que vos proibisse de profetizar?',
      'O que aprendestes sobre a humildade de Moisés naquele dia?'
    ],
    biographyContext: 'Estávamos entre os setenta anciãos escolhidos para ajudar Moisés a levar o fardo de Israel no deserto. Embora tenhamos permanecido no acampamento, o espírito de Jeová repousou também sobre nós e começámos a profetizar. Quando Josué quis impedir-nos por zelo por Moisés, Moisés respondeu que desejava que todo o povo de Jeová fosse profeta e tivesse o Seu espírito.',
    bespokeResponses: {
      moises: {
        responseText: 'Não procurávamos competir com Moisés nem formar outro grupo — apenas respondemos ao espírito de Jeová onde estávamos. A grandeza de Moisés brilhou quando ele recusou o ciúme e disse a Josué: "Estás com ciúmes por mim? Quem dera que todo o povo de Jeová fosse profeta!"',
        scriptureBasis: ['Números 11:26-29']
      }
    }
  },
  {
    id: 'agabo',
    name: 'Profeta Ágabo',
    title: 'O Profeta Cristão da Judeia que Anunciou a Fome e a Prisão de Paulo',
    archetype: 'profeta',
    archetypeLabel: 'Profeta do Primeiro Século',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 44 – 56 d.C.',
    scriptureSources: ['Atos 11:27-30', 'Atos 21:10-14'],
    personalityTone: 'Direta, simbólica à maneira dos antigos profetas hebreus e respeitosa da determinação de Paulo.',
    keyThemes: [
      'Predizer a grande fome nos dias do imperador Cláudio',
      'Atar as próprias mãos e pés com o cinto de Paulo em Cesareia',
      'Preparar os discípulos para a socorro fraterno e a perseverança'
    ],
    avatarSymbol: '🪢',
    sampleQuestions: [
      'Como reagiu a congregação de Antioquia quando predisseste a grande fome no império?',
      'Por que usaste o cinto de Paulo para atar os teus próprios pés e mãos em Cesareia?',
      'O que pensaste da resposta de Paulo de estar pronto não só a ser preso, mas a morrer em Jerusalém?'
    ],
    biographyContext: 'Desci de Jerusalém a Antioquia e, pelo espírito, anunciei que viria uma grande fome sobre toda a terra habitada — o que levou os discípulos a enviar socorro aos irmãos da Judeia. Anos depois, na casa de Filipe em Cesareia, tomei o cinto de Paulo, atei os meus pés e mãos e anunciei que assim o prenderiam os judeus em Jerusalém e o entregariam aos gentios.',
    bespokeResponses: {
      cinto: {
        responseText: 'À semelhança dos profetas antigos, usei um sinal visível com o próprio cinto de Paulo para que todos compreendessem a gravidade do que o esperava em Jerusalém. Os irmãos choraram pedindo-lhe que não subisse, mas quando Paulo declarou que estava pronto até para morrer pelo nome do Senhor Jesus, calámo-nos e dissemos: "Faça-se a vontade de Jeová."',
        scriptureBasis: ['Atos 21:10-14']
      }
    }
  },
  {
    id: 'filhas_filipe',
    name: 'As Quatro Filhas de Filipe',
    title: 'As Quatro Irmãs Virgens que Profetizavam em Cesareia',
    archetype: 'mulher_de_fe',
    archetypeLabel: 'Profetisas em Cesareia',
    era: 'apostolos',
    eraLabel: 'Expansão Apostólica',
    historicalPeriod: 'c. 56 d.C.',
    scriptureSources: ['Atos 21:8-9'],
    personalityTone: 'Hospitaleira, unida na devoção cristã e fiel ao serviço em família.',
    keyThemes: [
      'Crescer na casa do evangelizador Filipe em Cesareia',
      'O cumprimento de Joel 2:28 sobre filhas que profetizam',
      'Acolher Paulo e Lucas durante a viagem final a Jerusalém'
    ],
    avatarSymbol: '🕊️',
    sampleQuestions: [
      'Como foi crescer na casa de Filipe, o evangelizador, em Cesareia?',
      'Como se cumpria em vós a profecia de Joel de que "as vossas filhas profetizarão"?',
      'O que recordais dos dias em que Paulo e Lucas ficaram hospedados na vossa casa?'
    ],
    biographyContext: 'Somos as quatro filhas solteiras do evangelizador Filipe, que pregou em Samaria e ao oficial etíope antes de se fixar em Cesareia. Recebemos o dom espiritual de profetizar, confirmando as palavras do profeta Joel sobre os últimos dias do sistema judaico, e tivemos a alegria de hospedar Paulo e os seus companheiros na nossa casa.',
    bespokeResponses: {
      cesareia: {
        responseText: 'Na nossa casa em Cesareia a hospitalidade e a Palavra de Deus caminhavam juntas. Quando o nosso pai acolheu Paulo e Lucas, partilhámos da mesma fé ardente que o espírito derramara sobre homens e mulheres, jovens e idosos, exatamente como Joel tinha anunciado.',
        scriptureBasis: ['Atos 21:8-9', 'Joel 2:28']
      }
    }
  },

  // --- COMPLEMENTO: MAIS 15 REIS, PATRIARCAS & PROFETAS PARA FECHAR 50 ---
  {
    id: 'seom_amorreus',
    name: 'Rei Seom dos Amorreus',
    title: 'O Rei de Hesbom que Recusou Passagem Pacífica a Israel',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência contra Hostilidade',
    era: 'exodo',
    eraLabel: 'Êxodo & Deserto',
    historicalPeriod: 'c. 1473 a.C.',
    scriptureSources: ['Números 21:21-31', 'Deuteronômio 2:26-37'],
    personalityTone: 'Dura na narrativa original, reconhecendo que a recusa obstinada trouxe a ruína sobre Hesbom.',
    keyThemes: [
      'Recusar a oferta pacífica de Moisés de passar pela estrada real',
      'Atacar Israel em Jaaz',
      'A perda do território de Arnom até Jaboque'
    ],
    avatarSymbol: '⚔️',
    sampleQuestions: [
      'Por que recusaste a proposta pacífica de Moisés de apenas atravessar pela estrada real pagando pela água?',
      'O que aconteceu na batalha de Jaaz quando marchaste contra Israel?',
      'Por que os salmos e profetas posteriores lembraram tanto a tua derrota?'
    ],
    biographyContext: 'Reinei sobre os amorreus em Hesbom. Moisés enviou mensageiros pedindo apenas passagem pela estrada real sem tocar em campos nem vinhas, prometendo pagar pela água. Endureci o coração, reuni o exército e ataquei Israel em Jaaz — e perdi toda a minha terra diante do povo guiado por Jeová.',
    bespokeResponses: {
      hesbom: {
        responseText: 'Moisés pediu paz, mas eu respondi com a espada em Jaaz. Não compreendi que a marcha daquele povo era guiada por Jeová. A minha obstinação tornou-se um aviso lembrado por séculos em Israel.',
        scriptureBasis: ['Números 21:21-25']
      }
    }
  },
  {
    id: 'melquisedeque_salem',
    name: 'Zedequias, filho de Quenaaná',
    title: 'O Falso Profeta dos Chifres de Ferro na Corte de Acabe',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência contra Falsas Profecias',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 920 a.C.',
    scriptureSources: ['1 Reis 22:11, 24-25', '2 Crônicas 18:10, 23-24'],
    personalityTone: 'Teatral e vaidosa no erro, confrontada pela história quando Acabe morreu.',
    keyThemes: [
      'Fabricar chifres de ferro para bajular o rei Acabe',
      'Esbofetear Micaías diante de dois reis',
      'O desfecho que provou quem realmente falava por Jeová'
    ],
    avatarSymbol: '⚠️',
    sampleQuestions: [
      'Por que fabricaste chifres de ferro para garantir vitória a Acabe contra os sírios?',
      'Por que esbofeteaste Micaías quando ele afirmou que o espírito de Jeová não estava contigo?',
      'O que aconteceu quando Acabe tombou ferido em Ramote-Gileade?'
    ],
    biographyContext: 'Fui líder entre os quatrocentos profetas da corte de Acabe. Fiz chifres de ferro para dramatizar uma falsa promessa de vitória e esbofeteei o fiel Micaías por discordar de nós. A morte de Acabe naquele mesmo dia provou que a maioria e o espetáculo não substituem a verdade de Deus.',
    bespokeResponses: {
      chifres: {
        responseText: 'Eu tinha o aplauso do palácio e quatrocentos companheiros ao meu lado, enquanto Micaías estava só. Mas chifres de ferro e bofetadas não transformam uma mentira em palavra de Jeová. No fim daquele dia, o próprio rei que bajulámos regressou morto no seu carro.',
        scriptureBasis: ['1 Reis 22:11, 24-35']
      }
    }
  },
  {
    id: 'adoni_bezeque',
    name: 'Rei Adoni-Bezeque',
    title: 'O Rei Cananeu que Reconheceu a Justiça Retributiva de Deus',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Crueldade',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1465 a.C.',
    scriptureSources: ['Juízes 1:4-7'],
    personalityTone: 'Abatida, reconhecendo sem rodeios a justiça do castigo que recebeu.',
    keyThemes: [
      'Humilhar setenta reis debaixo da própria mesa',
      'Sofrer exatamente o mesmo tratamento após ser capturado por Judá',
      '"Assim como fiz, assim Deus me retribuiu"'
    ],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'O que pensaste quando te aplicaram a mesma mutilação que tinhas imposto a setenta reis?',
      'Por que reconheceste imediatamente a mão de Deus na tua derrota?'
    ],
    biographyContext: 'Governei em Bezeque e durante anos humilhei setenta reis derrotados, cortando-lhes os polegares e fazendo-os apanhar migalhas debaixo da minha mesa. Quando a tribo de Judá me derrotou e me fez exatamente o mesmo, confessei em voz alta que Deus me retribuíra segundo as minhas próprias obras.',
    bespokeResponses: {
      retribuicao: {
        responseText: 'Nos dias de triunfo nunca pensei que a minha mesa se voltaria contra mim. Quando fiquei sem os polegares das mãos e dos pés, não pude culpar ninguém: "Assim como fiz, assim Deus me retribuiu."',
        scriptureBasis: ['Juízes 1:6-7']
      }
    }
  },
  {
    id: 'eglom',
    name: 'Rei Eglom de Moabe',
    title: 'O Rei Opressor Derrotado pelo Juiz Canhoto Eúde',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Opressão',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1390 a.C.',
    scriptureSources: ['Juízes 3:12-26'],
    personalityTone: 'Soberba na opressão de dezoito anos, derrubada num instante de descuido.',
    keyThemes: [
      'Oprimir Israel por dezoito anos a partir da cidade das palmeiras (Jericó)',
      'A missão do juiz Eúde, homem canhoto da tribo de Benjamim',
      'O fim repentino do domínio moabita'
    ],
    avatarSymbol: '🗡️',
    sampleQuestions: [
      'Como conseguiste manter Israel sob tributo durante dezoito anos?',
      'Por que dispensaste os teus guardas quando Eúde disse ter uma palavra de Deus para ti?'
    ],
    biographyContext: 'Rei de Moabe que, aliado a Amom e Amaleque, submeteu Israel por dezoito anos. Quando o juiz Eúde veio trazer o tributo e pediu uma audiência secreta no meu quarto de verão, dispensei todos os criados — e ali encontrou fim a minha opressão.',
    bespokeResponses: {
      eude: {
        responseText: 'Eu confiava no meu poder e na guarda do palácio, mas quando Eúde disse "Tenho uma palavra de Deus para ti", levantei-me do trono sem imaginar que a minha hora de prestar contas pela opressão a Israel tinha chegado.',
        scriptureBasis: ['Juízes 3:19-22']
      }
    }
  },
  {
    id: 'jabim_hazor',
    name: 'Rei Jabim de Hazor',
    title: 'O Rei Cananeu dos Novecentos Carros de Ferro',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência contra Confiar em Carros de Guerra',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1296 a.C.',
    scriptureSources: ['Juízes 4:1-24'],
    personalityTone: 'Soberba na força bélica de Sísera, impotente quando o ribeiro Quisom transbordou.',
    keyThemes: [
      'Vinte anos de opressão severa sobre Israel',
      'Confiar nos 900 carros com foices de ferro de Sísera',
      'A vitória de Débora, Baraque e Jael junto ao ribeiro Quisom'
    ],
    avatarSymbol: '🛞',
    sampleQuestions: [
      'Como os teus novecentos carros de ferro ficaram inúteis no vale do Quisom?',
      'O que significou ver o teu poderoso comandante Sísera derrotado numa tenda?'
    ],
    biographyContext: 'Reinei em Hazor e oprimi os israelitas duramente durante vinte anos através do meu comandante Sísera e de novecentos carros de ferro. Contudo, quando Débora e Baraque reuniram dez mil homens no monte Tabor, Jeová enviou uma tempestade que atolou os carros no ribeiro Quisom e destruiu todo o exército.',
    bespokeResponses: {
      carros: {
        responseText: 'Novecentos carros com rodas de ferro pareciam invencíveis na planície de Jezreel. Mas quando a chuva torrencial transformou a terra num lamaçal, o ferro tornou-se peso morto diante do Deus de Israel.',
        scriptureBasis: ['Juízes 4:3, 13-16', 'Juízes 5:20-21']
      }
    }
  },
  {
    id: 'abimeleque_siquem',
    name: 'Rei Abimeleque de Siquém',
    title: 'O Filho de Gideão que Usurpou o Poder com Sangue',
    archetype: 'advertencia_opositor',
    archetypeLabel: 'Advertência sobre Ambição Sem Deus',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1230 a.C.',
    scriptureSources: ['Juízes 9:1-57'],
    personalityTone: 'Ambiciosa, violenta e marcada pela parábola de Jotão sobre o espinheiro.',
    keyThemes: [
      'Matar setenta irmãos sobre uma pedra em Ofra',
      'A fábula profética de Jotão sobre o espinheiro que queima os cedros',
      'Morrer em Tebes atingido por uma pedra de moinho'
    ],
    avatarSymbol: '🌵',
    sampleQuestions: [
      'Por que mataste os teus próprios irmãos em Ofra para te tornares rei em Siquém?',
      'Como se cumpriu a maldição que o teu irmão mais novo Jotão pronunciou do monte Gerizim?'
    ],
    biographyContext: 'Sou filho de Gideão com uma concubina de Siquém. Enquanto o meu pai recusou a coroa dizendo que só Jeová governaria Israel, eu subornei homens ociosos, matei os meus irmãos e fiz-me proclamar rei. Em três anos, um espírito mau dividiu Siquém contra mim, e morri ferido na cabeça por uma pedra de moinho lançada de uma torre em Tebes.',
    bespokeResponses: {
      jotao: {
        responseText: 'Jotão comparou-me a um espinheiro inútil que prometia sombra aos cedros mas só produzia fogo. Em três anos, eu e os homens de Siquém destruímo-nos mutuamente — exatamente como Deus fez recair sobre nós o sangue inocente de Ofra.',
        scriptureBasis: ['Juízes 9:7-20, 50-57']
      }
    }
  },
  {
    id: 'is_bosete',
    name: 'Rei Is-Bosete (Esbaal)',
    title: 'O Filho de Saul que Reinou Brevemente em Maanaim',
    archetype: 'rei',
    archetypeLabel: 'Rei de Transição em Israel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 1077 – 1070 a.C.',
    scriptureSources: ['2 Samuel 2:8 – 4:12'],
    personalityTone: 'Frágil, dependente do general Abner e consciente de não ter o apoio divino que estava sobre Davi.',
    keyThemes: [
      'Ser colocado no trono por Abner em Maanaim após a morte de Saul',
      'A guerra prolongada em que a casa de Davi crescia e a de Saul enfraquecia',
      'A traição mortal de Recabe e Baaná'
    ],
    avatarSymbol: '👑',
    sampleQuestions: [
      'Como foi tentar reinar em Maanaim enquanto todos sabiam que Davi fora ungido por Samuel?',
      'Como reagiste quando perdeste o apoio do teu general Abner?'
    ],
    biographyContext: 'Fui o filho sobrevivente de Saul que o general Abner levou para Maanaim e constituiu rei sobre onze tribos por dois anos, enquanto Davi reinava em Hebrom. Sempre fui mais um instrumento nas mãos de Abner do que um líder forte, e quando ele morreu, as minhas mãos enfraqueceram até ser assassinado em casa pelos meus próprios capitães.',
    bespokeResponses: {
      davi: {
        responseText: 'Enquanto a nossa casa enfraquecia dia após dia, a casa de Davi fortalecia-se porque Jeová estava com ele. Quando os meus próprios capitães me mataram pensando agradar a Davi, ele executou-os por derramarem sangue inocente — mostrando a diferença entre um rei escolhido por Deus e um trono sustentado por homens.',
        scriptureBasis: ['2 Samuel 3:1', '2 Samuel 4:5-12']
      }
    }
  },
  {
    id: 'joas_israel',
    name: 'Rei Joás (Jeoás) de Israel',
    title: 'O Rei que Chorou Sobre Eliseu e Golpeou o Chão Apenas Três Vezes',
    archetype: 'rei',
    archetypeLabel: 'Rei de Israel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 859 – 844 a.C.',
    scriptureSources: ['2 Reis 13:10-25', '2 Reis 14:8-16'],
    personalityTone: 'Respeitosa pelo profeta Eliseu, mas limitada na falta de perseverança até ao fim.',
    keyThemes: [
      'Visitar o profeta Eliseu no leito de morte ("Meu pai, meu pai!")',
      'Atirar a flecha da vitória pela janela para o oriente',
      'Parar após golpear o chão com as flechas só três vezes'
    ],
    avatarSymbol: '🏹',
    sampleQuestions: [
      'Por que chamaste ao moribundo Eliseu "Meu pai, meu pai, o carro de Israel e os seus cavaleiros"?',
      'Por que Eliseu se irou quando paraste de golpear a terra com as flechas à terceira vez?'
    ],
    biographyContext: 'Reinei dezasseis anos em Samaria. Embora não tenha abandonado os bezerros de ouro de Jeroboão, reconhecia o valor do profeta Eliseu e chorei ao visitá-lo antes da sua morte. Ele ordenou-me que golpeasse o chão com flechas; parei na terceira vez e, por isso, derrotei a Síria apenas três vezes em vez de a exterminar por completo.',
    bespokeResponses: {
      flechas: {
        responseText: 'Eliseu colocou as suas mãos sobre as minhas ao retesar o arco, garantindo-me a ajuda de Jeová. Mas quando me mandou bater no chão com as flechas, faltou-me o ardor para ir até ao fim. Aprendi tarde demais que a medida da nossa diligência muitas vezes limita a extensão da vitória.',
        scriptureBasis: ['2 Reis 13:14-19, 25']
      }
    }
  },
  {
    id: 'jeroboao_ii',
    name: 'Rei Jeroboão II de Israel',
    title: 'O Rei da Grande Prosperidade Material Confrontado por Amós e Oseias',
    archetype: 'rei',
    archetypeLabel: 'Rei de Israel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 844 – 803 a.C.',
    scriptureSources: ['2 Reis 14:23-29', 'Amós 7:10-17'],
    personalityTone: 'Confiante no êxito militar e económico, mas advertida pelos profetas sobre a podridão espiritual.',
    keyThemes: [
      'Restaurar as fronteiras de Israel segundo a palavra de Jonas',
      'O contraste entre casas de marfim e a opressão aos pobres',
      'A pregação incisiva de Amós e Oseias durante o seu longo reinado'
    ],
    avatarSymbol: '🏛️',
    sampleQuestions: [
      'Como restauraste as fronteiras de Israel desde Hamate até ao mar da Arabá?',
      'Como reagiste quando o profeta Amós denunciou o luxo de Samaria e anunciou o exílio?'
    ],
    biographyContext: 'Reinei quarenta e um anos em Samaria, levando o Reino do Norte ao auge territorial e comercial. Jeová usou-me por compaixão da aflição de Israel, cumprindo a profecia de Jonas. Contudo, a riqueza cegou a elite: mantivemos os ídolos de Betel e oprimimos os pobres, atraindo as advertências de Amós e Oseias.',
    bespokeResponses: {
      amos: {
        responseText: 'Enquanto eu celebrava conquistas e palácios de verão e de inverno, o pastor Amós veio de Tecoa avisar-nos que a prosperidade externa não engana a Jeová. O sacerdote Amazias quis calá-lo em Betel, mas a história provou que cada palavra de Amós sobre o cativeiro assírio era verdadeira.',
        scriptureBasis: ['2 Reis 14:25-27', 'Amós 7:10-17']
      }
    }
  },
  {
    id: 'oseias_rei',
    name: 'Rei Oseias de Israel',
    title: 'O Último Rei do Reino das Dez Tribos Antes da Queda de Samaria',
    archetype: 'rei',
    archetypeLabel: 'Último Rei de Israel',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 758 – 740 a.C.',
    scriptureSources: ['2 Reis 17:1-6'],
    personalityTone: 'Sombria e reflexiva sobre o fim trágico de um reino que rejeitou dezenas de profetas.',
    keyThemes: [
      'Ser o último rei de Samaria antes da queda em 740 a.C.',
      'Confiar no Egito e deixar de pagar tributo à Assíria',
      'O cerco de três anos de Samaria e o exílio das dez tribos'
    ],
    avatarSymbol: '🏚️',
    sampleQuestions: [
      'Por que confiaste no rei Sô do Egito para romper com a Assíria?',
      'Qual foi a verdadeira razão da queda de Samaria após dois séculos de existência?'
    ],
    biographyContext: 'Fui o último rei do Reino do Norte em Samaria. Embora não tenha sido tão mau quanto alguns predecessores, não removi os bezerros de ouro nem conduzi a nação de volta a Jeová. Ao buscar ajuda secreta no Egito, atraí o cerco implacável de Salmaneser V por três anos, terminando na prisão e no exílio das dez tribos em 740 a.C.',
    bespokeResponses: {
      samaria: {
        responseText: 'Samaria caiu não apenas porque a Assíria era forte ou porque o Egito falhou em socorrer-nos. Caiu porque durante duzentos anos os israelitas desprezaram todos os profetas e videntes que Jeová enviou para os avisar.',
        scriptureBasis: ['2 Reis 17:4-18']
      }
    }
  },
  {
    id: 'jotao_rei',
    name: 'Rei Jotão de Judá',
    title: 'O Rei Fiel que Fortificou Jerusalém Sem Ceder à Arrogância',
    archetype: 'rei',
    archetypeLabel: 'Rei Fiel de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 777 – 762 a.C.',
    scriptureSources: ['2 Reis 15:32-38', '2 Crônicas 27:1-9'],
    personalityTone: 'Equilibrada, prudente e atenta para não repetir o erro de orgulho do pai Uzias.',
    keyThemes: [
      'Aprender com a lepra do pai Uzias e nunca invadir o santuário',
      'Construir o portão superior da casa de Jeová e cidades nas montanhas',
      'Tornar-se poderoso porque "dirigiu firmemente os seus caminhos diante de Jeová"'
    ],
    avatarSymbol: '🏰',
    sampleQuestions: [
      'Como evitaste o erro do teu pai Uzias ao assumir o trono?',
      'Qual foi o segredo da tua força diante dos amonitas?'
    ],
    biographyContext: 'Assumi a regência quando o meu pai Uzias ficou leproso e depois reinei dezasseis anos em Jerusalém. Fiz o que era reto aos olhos de Jeová, edifiquei o portão superior do Templo e submeti os amonitas. Acima de tudo, nunca invadi o santuário sacerdotal e dirigi firmemente os meus caminhos diante de Deus.',
    bespokeResponses: {
      caminhos: {
        responseText: 'Vi de perto o preço do orgulho no rosto do meu pai Uzias. Por isso escolhi o temor reverente: construí muralhas e portas para o Templo, mas respeitei os limites sagrados que Jeová estabeleceu. A verdadeira força vem de dirigir os caminhos com constância diante Dele.',
        scriptureBasis: ['2 Crônicas 27:2, 6']
      }
    }
  },
  {
    id: 'jeoacaz_juda',
    name: 'Rei Jeoacaz (Salum) de Judá',
    title: 'O Rei de Três Meses Levado Cativo para o Egito',
    archetype: 'rei',
    archetypeLabel: 'Rei de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 628 a.C.',
    scriptureSources: ['2 Reis 23:31-34', '2 Crônicas 36:1-4', 'Jeremias 22:10-12'],
    personalityTone: 'Melancólica e advertidora sobre a brevidade de um trono sem fidelidade.',
    keyThemes: [
      'Suceder ao justo Josias após a tragédia de Megido',
      'Reinar apenas três meses antes de ser deposto por Faraó Neco',
      'A profecia de Jeremias de que jamais voltaria à sua terra natal'
    ],
    avatarSymbol: '⛓️',
    sampleQuestions: [
      'Por que Jeremias pediu ao povo que chorasse por ti mais do que pelo teu pai Josias?',
      'Como foi perder a coroa em apenas três meses e morrer no exílio egípcio?'
    ],
    biographyContext: 'Fui o filho mais jovem do bom rei Josias, escolhido pelo povo para reinar em Jerusalém após a sua morte. Contudo, não segui os passos justos do meu pai. Em apenas três meses, Faraó Neco depôs-me em Ribla e levou-me acorrentado para o Egito, onde morri exatamente como Jeremias profetizou.',
    bespokeResponses: {
      exilio: {
        responseText: 'Jeremias disse uma verdade amarga ao povo: "Não choreis pelo morto [Josias]; chorai amargamente por aquele que parte, pois nunca mais voltará para ver a sua terra natal." Herdar o trono de um pai justo não garante a bênção se o filho não herdar a sua fé.',
        scriptureBasis: ['Jeremias 22:10-12']
      }
    }
  },
  {
    id: 'joaquim_juda',
    name: 'Rei Joaquim (Jeconias) de Judá',
    title: 'O Rei Jovem Cativo em Babilónia por Trinta e Sete Anos Até Ser Libertado',
    archetype: 'rei',
    archetypeLabel: 'Rei Exilado de Judá',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 635 – após 580 a.C.',
    scriptureSources: ['2 Reis 24:8-16', '2 Reis 25:27-30', 'Jeremias 22:24-30'],
    personalityTone: 'Resignada na rendição, paciente nos longos anos de prisão e grata pela libertação final.',
    keyThemes: [
      'Render-se a Nabucodonosor aos 18 anos após três meses de reinado',
      'Ser levado para Babilónia em 617 a.C. com os príncipes e artífices',
      'A libertação e mesa real concedida por Evil-Merodaque após 37 anos'
    ],
    avatarSymbol: '🔓',
    sampleQuestions: [
      'Por que saíste pelos portões de Jerusalém para te renderes a Nabucodonosor?',
      'Como sobreviveste trinta e sete anos preso em Babilónia até ao reinado de Evil-Merodaque?'
    ],
    biographyContext: 'Subi ao trono de Jerusalém aos dezoito anos e reinei apenas três meses e dez dias. Quando Nabucodonosor cercou a cidade em 617 a.C., saí com a minha mãe e os oficiais e rendi-me. Passei trinta e sete longos anos na prisão em Babilónia, até que o rei Evil-Merodaque me tirou do cárcere, mudou as minhas vestes de prisioneiro e deu-me lugar à sua mesa todos os dias.',
    bespokeResponses: {
      prisao: {
        responseText: 'Trinta e sete anos num cárcere babilónico ensinam a esperar em silêncio. Quando Evil-Merodaque me tirou da prisão e falou comigo bondosamente, vi que mesmo no exílio Jeová não extinguira por completo o fio da casa de Davi.',
        scriptureBasis: ['2 Reis 25:27-30']
      }
    }
  },
  {
    id: 'gedalias',
    name: 'Governador Gedalias',
    title: 'O Governador Justo de Judá Após a Queda de Jerusalém',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Governador em Mizpá',
    era: 'exilio',
    eraLabel: 'Exílio & Retorno',
    historicalPeriod: 'c. 607 a.C.',
    scriptureSources: ['2 Reis 25:22-26', 'Jeremias 40:5 – 41:3'],
    personalityTone: 'Pacífica, acolhedora com os pobres e sobreviventes, mas ingénua ao ignorar a traição de Ismael.',
    keyThemes: [
      'Acolher Jeremias e os judeus pobres em Mizpá',
      'Incentivar o cultivo das vinhas e olivais após a destruição',
      'Recusar acreditar no aviso de Joanã sobre a conspiração de Ismael'
    ],
    avatarSymbol: '🫒',
    sampleQuestions: [
      'Que esperança deste aos sobreviventes que ficaram em Judá após 607 a.C.?',
      'Por que recusaste o plano de Joanã para impedir a traição de Ismael?'
    ],
    biographyContext: 'Fui filho de Aicã — o protetor de Jeremias — e fui nomeado governador por Babilónia sobre os pobres que ficaram em Judá. Em Mizpá, incentivei o povo a colher vinho, figos e azeite e a viver em paz. Recusei acreditar que Ismael, a quem acolhi à minha mesa, pudesse trair-me; fui assassinado num banquete, o que levou o restante do povo a fugir para o Egito contra a palavra de Jeremias.',
    bespokeResponses: {
      mizpa: {
        responseText: 'Eu não queria derramar sangue com base em suspeitas e disse a Joanã: "Não faças isso, porque o que dizes sobre Ismael é mentira." Custou-me a vida à minha própria mesa, mostrando que a bondade precisa também de vigilância prudente.',
        scriptureBasis: ['Jeremias 40:13-16', 'Jeremias 41:1-2']
      }
    }
  },
  {
    id: 'farao_neco',
    name: 'Faraó Neco II do Egito',
    title: 'O Monarca Egípcio que Advertiu Josias em Megido',
    archetype: 'rei',
    archetypeLabel: 'Faraó do Egito',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 610 – 595 a.C.',
    scriptureSources: ['2 Reis 23:29-35', '2 Crônicas 35:20-24', 'Jeremias 46:2'],
    personalityTone: 'Militar, direta ao relatar a marcha para Carquemis e a insistência inexplicável de Josias.',
    keyThemes: [
      'A marcha até ao Eufrates para combater em Carquemis',
      'Enviar mensageiros a Josias dizendo que não vinha contra Judá',
      'A batalha fatal em Megido e a posterior derrota diante de Nabucodonosor'
    ],
    avatarSymbol: '🏜️',
    sampleQuestions: [
      'Por que enviaste mensageiros ao Rei Josias pedindo-lhe que não se intrometesse na tua marcha?',
      'Como o poder do Egito foi depois quebrado em Carquemis por Nabucodonosor?'
    ],
    biographyContext: 'Subi com o exército egípcio rumo ao rio Eufrates em 609 a.C. Avisei o rei Josias por mensageiros que a minha contenda não era com ele e que se afastasse para não sofrer dano. Ele disfarçou-se para lutar na planície de Megido e tombou ferido pelos meus arqueiros. Anos mais tarde, eu próprio fui derrotado em Carquemis por Nabucodonosor, como Jeremias predisse.',
    bespokeResponses: {
      megido: {
        responseText: 'Eu mesmo tentei evitar aquele confronto enviando mensageiros a Josias. Mas ele não deu ouvidos às palavras que procediam da boca de Deus através do meu aviso e entrou na batalha disfarçado em Megido. Ainda assim, o triunfo do Egito foi curto — em Carquemis, Deus entregou a vitória a Babilónia.',
        scriptureBasis: ['2 Crônicas 35:20-23', 'Jeremias 46:2']
      }
    }
  },
  {
    id: 'abias_rei',
    name: 'Rei Abias (Abião) de Judá',
    title: 'O Rei que Proclamou a Fidelidade ao Templo Diante do Exército de Jeroboão',
    archetype: 'rei',
    archetypeLabel: 'Rei de Judá',
    era: 'monarquia',
    eraLabel: 'Reis & Reino Dividido',
    historicalPeriod: 'c. 980 – 978 a.C.',
    scriptureSources: ['1 Reis 15:1-8', '2 Crônicas 13:1-22'],
    personalityTone: 'Eloquente no discurso do monte Zemaraim, confiante nos sacerdotes e trombetas de Jeová.',
    keyThemes: [
      'O discurso no monte Zemaraim diante de 800 mil guerreiros de Jeroboão',
      'Defender a adoração pura no Templo contra os bezerros de ouro',
      'A vitória quando os sacerdotes tocaram as trombetas e o povo clamou a Deus'
    ],
    avatarSymbol: '🎺',
    sampleQuestions: [
      'Como enfrentaste um exército com o dobro do tamanho do teu e uma emboscada na retaguarda?',
      'Que argumentos usaste no monte Zemaraim para mostrar que Jeová estava com Judá?'
    ],
    biographyContext: 'Reinei três anos em Jerusalém após o meu pai Roboão. Embora o meu coração não tenha sido tão íntegro quanto o de Davi em tudo, na hora da guerra contra Jeroboão apoiei-me corajosamente em Jeová. Cercado pela frente e pela retaguarda por oitocentos mil homens, lembrei que em Judá mantínhamos os sacerdotes levitas, o candelabro e as trombetas sagradas — e Deus deu-nos uma grande vitória.',
    bespokeResponses: {
      zemaraim: {
        responseText: 'Quando vimos a emboscada atrás de nós e o dobro de guerreiros à frente, o meu discurso no monte Zemaraim resumiu a nossa única esperança: "Deus está connosco à frente, e os Seus sacerdotes com as trombetas!" Quando os homens de Judá gritaram o grito de guerra e os sacerdotes tocaram, Deus mesmo feriu Jeroboão.',
        scriptureBasis: ['2 Crônicas 13:4-18']
      }
    }
  },
  {
    id: 'ido_vidente',
    name: 'Ido, o Vidente e Cronista',
    title: 'O Profeta e Historiador Inspirado dos Primeiros Reis de Judá',
    archetype: 'profeta',
    archetypeLabel: 'Profeta & Cronista Real',
    era: 'profetas',
    eraLabel: 'Profetas Clássicos',
    historicalPeriod: 'c. 1000 – 970 a.C.',
    scriptureSources: ['2 Crônicas 9:29', '2 Crônicas 12:15', '2 Crônicas 13:22'],
    personalityTone: 'Erudita, minuciosa na memória histórica e fiel na preservação dos feitos dos reis.',
    keyThemes: [
      'Registar as visões sobre Jeroboão e os anais de Salomão, Roboão e Abias',
      'Preservar a memória genealógica e espiritual de Judá',
      'A importância do registo histórico fiel perante Deus'
    ],
    avatarSymbol: '📚',
    sampleQuestions: [
      'Por que era tão importante registar fielmente tanto as vitórias como os erros dos reis?',
      'O que incluíste nos teus registos sobre Salomão, Roboão e Abias?'
    ],
    biographyContext: 'Servi como vidente e cronista inspirado durante os reinados de Salomão, Roboão e Abias. Os livros das Crónicas citam repetidamente as minhas visões e registos genealógicos como fonte histórica fidedigna dos acontecimentos entre Judá e Israel.',
    bespokeResponses: {
      registos: {
        responseText: 'Um cronista que serve a Jeová não escreve para lisonjear a corte. Nos meus rolos sobre Salomão, Roboão e Abias, registei a verdade inteira — porque as gerações futuras precisam aprender tanto com a obediência quanto com os desvios dos seus reis.',
        scriptureBasis: ['2 Crônicas 9:29', '2 Crônicas 12:15', '2 Crônicas 13:22']
      }
    }
  },
  {
    id: 'boaz',
    name: 'Boaz de Belém',
    title: 'O Patriarca Resgatador de Rute e Bisavô do Rei Davi',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Homem Nobre de Belém',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1200 a.C.',
    scriptureSources: ['Rute 2 a 4', '1 Crônicas 2:11-12'],
    personalityTone: 'Generosa, respeitadora da Lei Mosaica, protetora dos necessitados e cheia de integridade.',
    keyThemes: [
      'Acolher a estrangeira Rute nos campos de cevada em Belém',
      'Cumprir fielmente a lei do resgate junto ao portão da cidade',
      'Tornar-se bisavô do Rei Davi na linhagem de Judá'
    ],
    avatarSymbol: '🌾',
    sampleQuestions: [
      'O que te impressionou em Rute quando ela veio respigar no teu campo?',
      'Como conduziste o processo legal de resgate diante dos dez anciãos à porta de Belém?'
    ],
    biographyContext: 'Eu era um proprietário abastado e homem de valor em Belém de Judá nos dias dos juízes. Ao notar a lealdade da moabita Rute para com a sua sogra Noemi e a sua fé em Jeová, protegi-a nos meus campos, cumpri a lei do resgatador com honra à porta da cidade e casei-me com ela, tornando-me pai de Obede e bisavô de Davi.',
    bespokeResponses: {
      rute: {
        responseText: 'Mesmo antes de a conhecer pessoalmente, já corria por Belém a notícia de que Rute deixara o seu povo para amparar Noemi e refugiar-se debaixo das asas de Jeová. Quando me coube cumprir o direito de resgate, não procurei escapar ao dever — fiz tudo às claras diante de dez anciãos da cidade.',
        scriptureBasis: ['Rute 2:11-12', 'Rute 4:1-13']
      }
    }
  },
  {
    id: 'jefte',
    name: 'Juiz Jefté de Gileade',
    title: 'O Juiz Rejeitado que Libertou Israel e Cumpriu um Voto Solene',
    archetype: 'juiz',
    archetypeLabel: 'Juiz & Libertador de Gileade',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1130 a.C.',
    scriptureSources: ['Juízes 11:1 – 12:7'],
    personalityTone: 'Corajosa, conhecedora da história de Israel, mas profundamente comovida pelo cumprimento do seu voto.',
    keyThemes: [
      'Ser expulso pelos irmãos e depois chamado como chefe em Gileade',
      'Defender historicamente o direito de Israel na carta ao rei de Amom',
      'A fé inabalável ao cumprir o voto com a sua filha única'
    ],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'Como respondeste aos anciãos de Gileade quando te pediram ajuda depois de te terem expulsado?',
      'Como provaste ao rei de Amom que Israel não usurpara aquela terra?'
    ],
    biographyContext: 'Fui expulso da casa de meu pai pelos meus meio-irmãos, mas quando Amom atacou Gileade, os anciãos chamaram-me para comandar. Primeiro negociei com sabedoria usando trezentos anos de história de Israel; depois, cheio do espírito de Jeová, venci os amonitas. Mantive fielmente o voto que fiz a Deus, entregando a minha filha única ao serviço exclusivo no santuário de Jeová.',
    bespokeResponses: {
      voto: {
        responseText: 'Antes de lutar, tentei a paz com argumentos históricos irrefutáveis. Na batalha, fiz um voto solene a Jeová — e quando a minha filha única saiu a receber-me com pandeiros, o meu coração partiu-se de emoção, mas nem eu nem ela recuámos diante da palavra dada a Deus.',
        scriptureBasis: ['Juízes 11:14-39']
      }
    }
  },
  {
    id: 'baraque',
    name: 'Comandante Baraque',
    title: 'O Libertador que Marchou do Monte Tabor Com Débora',
    archetype: 'juiz',
    archetypeLabel: 'Libertador de Israel',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1296 a.C.',
    scriptureSources: ['Juízes 4:6-22', 'Juízes 5:1-31'],
    personalityTone: 'Modesta, resoluta na batalha e grata pelo apoio espiritual da profetisa Débora.',
    keyThemes: [
      'Pedir que a profetisa Débora o acompanhasse ao monte Tabor',
      'Descer com dez mil homens contra os novecentos carros de Sísera',
      'Entoar o cântico de vitória atribuindo toda a glória a Jeová'
    ],
    avatarSymbol: '🛡️',
    sampleQuestions: [
      'Por que insististe que Débora fosse contigo para a frente de batalha?',
      'O que viste ao descer o monte Tabor contra o exército de Sísera?'
    ],
    biographyContext: 'Fui chamado por Jeová através da profetisa Débora para reunir dez mil homens de Naftali e Zebulom contra o poderoso Sísera. Pedi que Débora me acompanhasse como sinal da presença divina, mesmo sabendo que a honra final de abater Sísera caberia a uma mulher, Jael. Juntos vimos Jeová vencer no vale do Quisom.',
    bespokeResponses: {
      tabor: {
        responseText: 'Não recusei lutar por cobardia, mas porque sabia que sem a presença e a palavra profética enviada por Jeová dez mil homens a pé nada seriam contra carros de ferro. Quando Débora disse "Levanta-te, porque este é o dia", descemos o Tabor certos da vitória.',
        scriptureBasis: ['Juízes 4:8-15']
      }
    }
  },
  {
    id: 'otoniel',
    name: 'Juiz Otoniel',
    title: 'O Primeiro Juiz de Israel e Sobrinho Fiel de Calebe',
    archetype: 'juiz',
    archetypeLabel: 'Primeiro Juiz de Israel',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1420 a.C.',
    scriptureSources: ['Josué 15:16-17', 'Juízes 1:12-15', 'Juízes 3:7-11'],
    personalityTone: 'Corajosa, discreta e fiel à herança espiritual de Calebe.',
    keyThemes: [
      'Conquistar Quiriate-Sefer (Debir) e casar-se com Acsa, filha de Calebe',
      'Ser o primeiro juiz levantado por Jeová para livrar Israel de Cusã-Risataim',
      'Garantir quarenta anos de paz à terra'
    ],
    avatarSymbol: '⚖️',
    sampleQuestions: [
      'O que aprendeste com o teu tio e sogro Calebe sobre conquistar a terra prometida?',
      'Como livraste Israel após oito anos de opressão sob o rei da Mesopotâmia?'
    ],
    biographyContext: 'Sou filho de Quenaz e irmão mais novo de Calebe. Conquistei Debir na juventude e casei-me com Acsa. Mais tarde, quando Israel esqueceu Jeová e foi oprimido por Cusã-Risataim durante oito anos, o espírito de Jeová veio sobre mim e fui o primeiro juiz a libertar o povo, trazendo quarenta anos de repouso.',
    bespokeResponses: {
      primeiro: {
        responseText: 'Aprendi na casa de Calebe que o tamanho do inimigo nunca é desculpa para recuar diante de uma promessa de Jeová. Quando o povo clamou arrependido após oito anos de servidão, o espírito de Deus capacitou-me para devolver a paz a Israel.',
        scriptureBasis: ['Juízes 3:9-11']
      }
    }
  },
  {
    id: 'eude',
    name: 'Juiz Eúde',
    title: 'O Libertador Canhoto de Benjamim que Pôs Fim a Dezoito Anos de Tributo',
    archetype: 'juiz',
    eraLabel: 'Juízes & Transição',
    archetypeLabel: 'Juiz & Libertador',
    era: 'juizes',
    historicalPeriod: 'c. 1390 a.C.',
    scriptureSources: ['Juízes 3:15-30'],
    personalityTone: 'Estratégica, calma sob pressão e decisiva ao convocar Israel com a trombeta.',
    keyThemes: [
      'Superar uma limitação da mão direita sendo hábil com a esquerda',
      'Abater o opressor Eglom e fechar as portas do quarto superior',
      'Tocar a trombeta em Efraim e garantir oitenta anos de paz'
    ],
    avatarSymbol: '📯',
    sampleQuestions: [
      'Como transformaste o fato de seres canhoto numa vantagem estratégica na missão?',
      'Como organizaste Israel nos vaus do Jordão depois de tocares a trombeta?'
    ],
    biographyContext: 'Da tribo de Benjamim, fui levantado por Jeová quando o povo clamou após dezoito anos sob Eglom de Moabe. Usando uma espada oculta no lado direito — onde os guardas não revistavam — abati o rei opressor, escapei e toquei a trombeta nas montanhas de Efraim, assegurando oitenta anos de paz em Israel.',
    bespokeResponses: {
      trombeta: {
        responseText: 'Quando toquei a trombeta nas montanhas de Efraim, disse aos israelitas: "Segui-me, porque Jeová entregou os moabitas nas vossas mãos!" A estratégia humana só funcionou porque era Deus quem entregava a terra.',
        scriptureBasis: ['Juízes 3:27-30']
      }
    }
  },
  {
    id: 'eli_sacerdote',
    name: 'Sumo Sacerdote Eli',
    title: 'O Sacerdote e Juiz Idoso que Falhou em Disciplinar os Filhos',
    archetype: 'juiz',
    archetypeLabel: 'Juiz & Sumo Sacerdote em Siló',
    era: 'juizes',
    eraLabel: 'Juízes & Transição',
    historicalPeriod: 'c. 1170 – 1107 a.C.',
    scriptureSources: ['1 Samuel 1:9 – 4:18'],
    personalityTone: 'Idosa, gentil com Ana e Samuel, mas profundamente arrependida pela indulgência fatal para com Hofni e Fineias.',
    keyThemes: [
      'Abençoar Ana em Siló e criar o pequeno Samuel no tabernáculo',
      'Honrar os filhos mais do que a Jeová ao não os refrear',
      'Cair para trás e morrer ao saber da captura da Arca do Pacto'
    ],
    avatarSymbol: '🕯️',
    sampleQuestions: [
      'Como foi ajudar o menino Samuel a discernir que era Jeová quem o chamava de noite?',
      'Por que Jeová te repreendeu dizendo que honravas os teus filhos mais do que a Ele?'
    ],
    biographyContext: 'Julguei Israel durante quarenta anos como sumo sacerdote em Siló. Reconheci a sinceridade da oração de Ana e ensinei Samuel a responder quando Jeová o chamou. Contudo, limitei-me a repreensões brandas contra os crimes graves dos meus filhos Hofni e Fineias no santuário — e num só dia perdi ambos, a Arca e a vida.',
    bespokeResponses: {
      filhos: {
        responseText: 'Eu dizia aos meus filhos que não era bom o que ouvia deles, mas nunca tive coragem de os depor do sacerdócio. Quando Samuel me contou tudo o que Jeová decretara, só pude dizer: "Ele é Jeová; faça o que parecer bom aos Seus olhos." A indulgência dos pais que evita disciplinar o pecado no santuário acaba por destruir toda a casa.',
        scriptureBasis: ['1 Samuel 2:22-30', '1 Samuel 3:13-18']
      }
    }
  }
];

// Lista Curada de Conversas Mais Requisitadas pelos Estudantes da Bíblia
export const MOST_REQUESTED_PERSONA_IDS: string[] = [
  // 1. O Messias
  'jesus_cristo',
  // 2. Origens & Patriarcas
  'adao',
  'eva',
  'abel',
  'caim',
  'enoque',
  'matusalem',
  'noe',
  'sem',
  'abraao',
  'sara',
  'lo',
  'melquisedeque',
  'isaque',
  'rebeca',
  'jaco',
  'esau',
  'jose_egito',
  'jo',
  // 3. Êxodo, Lei & Conquista
  'moises',
  'arao',
  'miria',
  'josue',
  'calebe',
  'raabe',
  'farao_exodo',
  // 4. Juízes & Monarquia
  'debora',
  'gideao',
  'sansao',
  'rute',
  'ana',
  'samuel',
  'saul',
  'davi',
  'jonatas',
  'abigail',
  'bate_seba',
  'urias_heteu',
  'salomao',
  'nata_profeta',
  'ezequias',
  'josias',
  'naama_sirio',
  // 5. Profetas de Deus
  'elias',
  'eliseu',
  'isaias',
  'jeremias',
  'ezequiel',
  'daniel',
  'oseias',
  'joel',
  'amos',
  'obadias',
  'jonas',
  'miqueias',
  'naum',
  'habacuque',
  'sofonias',
  'ageu',
  'zacarias_profeta',
  'malaquias',
  // 6. Exílio, Retorno & Soberania
  'sadraque_mesaque_abednego',
  'ester',
  'mardoqueu',
  'neemias',
  'esdras',
  'nabucodonosor',
  'ciro_rei',
  // 7. Dias do Messias & Família
  'joao_batista',
  'zacarias_isabel',
  'maria_jesus',
  'nicodemos',
  'zaqueu',
  'maria_madalena',
  'lazaro_betania',
  'marta_betania',
  'poncio_pilatos',
  'herodes_rei',
  'cesar_augusto',
  'tiberio_cesar',
  'caifas',
  'simao_cirene',
  'bartimeu',
  'judas_iscariotes',
  // 8. O Colégio Apostólico dos Doze
  'pedro',
  'andre_apostolo',
  'tiago_zebedeu',
  'joao_apostolo',
  'filipe_apostolo',
  'bartolomeu_natanael',
  'tome_apostolo',
  'mateus_apostolo',
  'tiago_alfeu',
  'judas_tadeu',
  'simao_zelote',
  'matias_apostolo',
  // 9. Expansão Apostólica & Primeiros Cristãos
  'paulo',
  'lucas',
  'timoteo',
  'estevao',
  'barnabe',
  'silas',
  'apolo_pregador',
  'gamaliel',
  'cornelio',
  'onesimo',
  'balaao',
  'nabote',
  'mefibosete',
  'barzilai',
  'jonata',
  'eliu',
  'zorobabel',
  'simeao_templo',
  'ana_profetisa',
  'jairo',
  'dorcas',
  'eunuco_etiope',
  'epafras',
  'febe',
  'lidia_tiatira',
  'priscila_aquila',
  // 10. Celestiais
  'anjo_gabriel',
  'arcanjo_miguel'
];

// Catálogo Completo dos Santos Profetas Inspirados da Bíblia
export const PROPHETS_PERSONA_IDS: string[] = [
  'moises',
  'samuel',
  'nata_profeta',
  'elias',
  'eliseu',
  'isaias',
  'jeremias',
  'ezequiel',
  'daniel',
  'oseias',
  'joel',
  'amos',
  'obadias',
  'jonas',
  'miqueias',
  'naum',
  'habacuque',
  'sofonias',
  'ageu',
  'zacarias_profeta',
  'malaquias',
  'joao_batista'
];

// O Colégio Apostólico dos Doze Discípulos
export const TWELVE_DISCIPLES_IDS: string[] = [
  'pedro',
  'andre_apostolo',
  'tiago_zebedeu',
  'joao_apostolo',
  'filipe_apostolo',
  'bartolomeu_natanael',
  'tome_apostolo',
  'mateus_apostolo',
  'tiago_alfeu',
  'judas_tadeu',
  'simao_zelote',
  'matias_apostolo',
  'judas_iscariotes'
];

// Helper para normalizar strings para busca
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

// Resolução de qualquer figura bíblica das Escrituras
export function resolveBiblicalPersona(queryOrName: string): BiblicalPersona {
  const q = normalizeText(queryOrName);

  // 0. Correspondência prioritária para Jesus Cristo (e redirecionamento seguro caso algum estado legado aponte para jeova_deus)
  if (q === 'jeova_deus' || q.includes('jesus') || q.includes('cristo') || q === 'messias' || q.includes('filho de deus') || q.includes('jesus de nazare')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jesus_cristo')!;
  }

  // 0.1 Sinônimos e termos frequentes
  // 20 Novos Personagens Bíblicos
  if (q.includes('isaque') || q === 'isaac' || q.includes('patriarca isaque')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'isaque')!;
  }
  if (q.includes('rebeca') || q.includes('rebecca')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'rebeca')!;
  }
  if (q.includes('arao') || q.includes('aarao') || q.includes('aaron') || q.includes('sumo sacerdote arao')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'arao')!;
  }
  if (q.includes('miria') || q.includes('miriam') || q.includes('profetisa miria')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'miria')!;
  }
  if (q.includes('jonatas') || q.includes('jonatan') || q.includes('jonathan') || q.includes('principe jonatas')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jonatas')!;
  }
  if (q.includes('abigail') || q.includes('abigail do carmelo')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'abigail')!;
  }
  if (q.includes('bate seba') || q.includes('bateseba') || q.includes('bate-seba') || q.includes('betsabe')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'bate_seba')!;
  }
  if (q.includes('neemias') || q.includes('nehemias') || q.includes('governador neemias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'neemias')!;
  }
  if (q.includes('esdras') || q.includes('copista esdras') || q.includes('sacerdote esdras')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'esdras')!;
  }
  if (q.includes('mardoqueu') || q.includes('mordecai')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'mardoqueu')!;
  }
  if (q.includes('sadraque') || q.includes('mesaque') || q.includes('abednego') || q.includes('fornalha') || q.includes('tres hebreus') || q.includes('hananias misael')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'sadraque_mesaque_abednego')!;
  }
  if (q.includes('isabel') || q.includes('zacarias e isabel') || q.includes('pais de joao batista')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'zacarias_isabel')!;
  }
  if (q.includes('madalena') || q.includes('maria madalena') || q.includes('maria de magdala')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'maria_madalena')!;
  }
  if (q.includes('lazaro') || q.includes('lazaro de betania') || q.includes('amigo lazaro')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'lazaro_betania')!;
  }
  if (q.includes('marta') || q.includes('marta de betania')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'marta_betania')!;
  }
  if (q.includes('estevao') || q.includes('martir estevao') || q.includes('primeiro martir')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'estevao')!;
  }
  if (q.includes('barnabe') || q.includes('filho do consolo') || q.includes('jose de chipre')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'barnabe')!;
  }
  if (q.includes('priscila') || q.includes('aquila') || q.includes('priscila e aquila') || q.includes('aquila e priscila')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'priscila_aquila')!;
  }
  if (q.includes('lidia') || q.includes('lidia de tiatira') || q.includes('vendedora de purpura')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'lidia_tiatira')!;
  }
  if (q.includes('cornelio') || q.includes('centuriao cornelio') || q.includes('cornelio de cesareia')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'cornelio')!;
  }

  // 12 Novas Personagens Relevantes
  if (q === 'lo' || q.includes('sobrinho de abraao') || q.includes('sobrevivente de sodoma')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'lo')!;
  }
  if (q.includes('melquisedeque') || q.includes('melchizedek') || q.includes('rei de salem')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'melquisedeque')!;
  }
  if (q === 'sem' || q.includes('filho de noe') || q.includes('patriarca sem')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'sem')!;
  }
  if (q.includes('matusalem') || q.includes('methuselah') || q.includes('mais velho da biblia')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'matusalem')!;
  }
  if (q.includes('nata') || q.includes('nathan') || q.includes('profeta nata')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'nata_profeta')!;
  }
  if (q.includes('naama') || q.includes('naaman') || q.includes('general sirio') || q.includes('leproso curado')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'naama_sirio')!;
  }
  if (q.includes('nicodemos') || q.includes('nicodemus') || q.includes('visita noturna')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'nicodemos')!;
  }
  if (q.includes('zaqueu') || q.includes('zacchaeus') || q.includes('sicomoro') || q.includes('publicano de jerico')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'zaqueu')!;
  }
  if (q.includes('silas') || q.includes('silvano') || q.includes('companheiro de paulo')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'silas')!;
  }
  if (q.includes('apolo') || q.includes('apollos') || q.includes('apolo de alexandria')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'apolo_pregador')!;
  }
  if (q.includes('gamaliel') || q.includes('rabi gamaliel') || q.includes('mestre de paulo')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'gamaliel')!;
  }
  if (q.includes('ciro') || q.includes('ciro o grande') || q.includes('rei persa ciro')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'ciro_rei')!;
  }

  if (q.includes('caim')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'caim')!;
  }
  if (q.includes('gabriel') || q.includes('anjo gabriel')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'anjo_gabriel')!;
  }
  if (q.includes('miguel') || q.includes('arcanjo miguel')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'arcanjo_miguel')!;
  }
  if (q.includes('urias') || q.includes('urias heteu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'urias_heteu')!;
  }
  if (q.includes('herodes') || q.includes('herodes antipas') || q.includes('herodes o grande')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'herodes_rei')!;
  }
  if (q.includes('ezequiel')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'ezequiel')!;
  }
  if (q.includes('oseias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'oseias')!;
  }
  if (q.includes('joel')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'joel')!;
  }
  if (q.includes('amos')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'amos')!;
  }
  if (q.includes('obadias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'obadias')!;
  }
  if (q.includes('jonas')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jonas')!;
  }
  if (q.includes('miqueias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'miqueias')!;
  }
  if (q.includes('naum')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'naum')!;
  }
  if (q.includes('habacuque')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'habacuque')!;
  }
  if (q.includes('sofonias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'sofonias')!;
  }
  if (q.includes('ageu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'ageu')!;
  }
  if (q.includes('zacarias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'zacarias_profeta')!;
  }
  if (q.includes('malaquias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'malaquias')!;
  }
  if (q.includes('joao') || q.includes('joao apostolo') || q.includes('joao evangelista')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'joao_apostolo')!;
  }
  if (q === 'jo' || q === 'patriarca jo') {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jo')!;
  }
  if (q.includes('jose') || q.includes('jose do egito')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jose_egito')!;
  }
  if (q.includes('daiv') || q === 'davi' || q.includes('rei davi')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'davi')!;
  }
  if (q.includes('abrao') || q === 'abraao') {
    return BIBLICAL_PERSONAS.find(p => p.id === 'abraao')!;
  }
  if (q.includes('isau') || q === 'esau' || q === 'edom') {
    return BIBLICAL_PERSONAS.find(p => p.id === 'esau')!;
  }
  if (q.includes('nabucodonozor') || q.includes('nabucodonosor')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'nabucodonosor')!;
  }
  if (q.includes('pilatos') || q.includes('poncio')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'poncio_pilatos')!;
  }
  if (q.includes('farao') || q.includes('faraoh')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'farao_exodo')!;
  }
  if (q.includes('saul') || q.includes('rei saul')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'saul')!;
  }
  if (q.includes('jaco') || q === 'israel patriarca') {
    return BIBLICAL_PERSONAS.find(p => p.id === 'jaco')!;
  }
  if (q.includes('eliseu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'eliseu')!;
  }
  if (q.includes('tome') || q.includes('didimo')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'tome_apostolo')!;
  }
  if (q.includes('mateus') || q.includes('levi')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'mateus_apostolo')!;
  }
  if (q.includes('andre')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'andre_apostolo')!;
  }
  if (q.includes('filipe')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'filipe_apostolo')!;
  }
  if (q.includes('natanael') || q.includes('bartolomeu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'bartolomeu_natanael')!;
  }
  if (q.includes('tiago maior') || q.includes('tiago zebedeu') || q.includes('boanerges')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'tiago_zebedeu')!;
  }
  if (q.includes('tiago menor') || q.includes('tiago alfeu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'tiago_alfeu')!;
  }
  if (q.includes('tadeu') || q.includes('lebeu') || q.includes('judas tadeu')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'judas_tadeu')!;
  }
  if (q.includes('zelote') || q.includes('cananita') || q.includes('simao zelote')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'simao_zelote')!;
  }
  if (q.includes('matias')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'matias_apostolo')!;
  }
  if (q.includes('iscariotes') || q.includes('traidor')) {
    return BIBLICAL_PERSONAS.find(p => p.id === 'judas_iscariotes')!;
  }

  // 1. Procura no catálogo com curadoria rica: Primeiro exato
  const exactMatch = BIBLICAL_PERSONAS.find(p => {
    const pNorm = normalizeText(p.name);
    const pId = normalizeText(p.id);
    return pNorm === q || pId === q;
  });
  if (exactMatch) return exactMatch;

  const directMatch = BIBLICAL_PERSONAS.find(p => {
    const pNorm = normalizeText(p.name);
    const pId = normalizeText(p.id);
    return pNorm.includes(q) || pId.includes(q);
  });
  if (directMatch) return directMatch;

  if (directMatch) return directMatch;

  // 2. Procura no banco de dados enciclopédico de personagens da BIBLIA ON
  const charDbMatch = CHARACTERS_DATA.find(c => {
    const cNorm = normalizeText(c.name);
    const cId = normalizeText(c.id);
    return cNorm === q || cId === q || cNorm.includes(q) || q.includes(cNorm);
  });

  if (charDbMatch) {
    let era: BiblicalEra = 'monarquia';
    let archetype: PersonaArchetype = 'mentor_patriarca';

    if (charDbMatch.timelineEra === 'patriarcas') { era = 'patriarcas'; archetype = 'mentor_patriarca'; }
    else if (charDbMatch.timelineEra === 'exodo') { era = 'exodo'; archetype = 'mentor_patriarca'; }
    else if (charDbMatch.timelineEra === 'juizes') { era = 'juizes'; archetype = 'juiz'; }
    else if (charDbMatch.timelineEra === 'evangelhos') { era = 'evangelhos'; archetype = 'apostolo_missionario'; }
    else if (charDbMatch.timelineEra === 'apostolos') { era = 'apostolos'; archetype = 'apostolo_missionario'; }
    else if (charDbMatch.timelineEra === 'exilio') { era = 'exilio'; archetype = 'profeta'; }

    return {
      id: charDbMatch.id,
      name: charDbMatch.name,
      title: `${charDbMatch.nameMeaning || 'Testemunha Fiel das Escrituras'}`,
      archetype: archetype,
      archetypeLabel: ARCHETYPE_METADATA[archetype]?.label || 'Testemunha da Fé',
      era: era,
      eraLabel: ERA_METADATA[era]?.label || 'Registro Histórico Bíblico',
      historicalPeriod: charDbMatch.period || 'Período Bíblico Canônico',
      scriptureSources: charDbMatch.keyVerses || ['Cânon Bíblico'],
      personalityTone: 'Fidedigna ao relato bíblico, leal ao Deus verdadeiro Jeová e reverente.',
      keyThemes: charDbMatch.qualities || ['Integridade', 'Obediência a Deus'],
      avatarSymbol: '📜',
      sampleQuestions: [
        `Como foi a tua vivência em ${charDbMatch.location || 'Israel'} descrita na Bíblia?`,
        `Qual lição de fé deixaste registrada nas Escrituras?`,
        `Como a soberania de Jeová Deus se manifestou na tua época?`
      ],
      biographyContext: `Sou ${charDbMatch.name} (${charDbMatch.nameMeaning || ''}). Registrado em ${charDbMatch.keyVerses?.join(', ') || 'textos bíblicos'}. ${charDbMatch.events?.slice(0, 2).join(' ') || ''}`
    };
  }

  // 3. Fallback inteligente para qualquer outra figura bíblica digitada pelo utilizador
  const cleanName = queryOrName.trim().charAt(0).toUpperCase() + queryOrName.trim().slice(1);
  return {
    id: `custom_${normalizeText(queryOrName).replace(/\s+/g, '_')}`,
    name: cleanName,
    title: 'Testemunha das Escrituras Sagradas',
    archetype: 'mentor_patriarca',
    archetypeLabel: 'Mentor Bíblico',
    era: 'monarquia',
    eraLabel: 'Registro Histórico Bíblico',
    historicalPeriod: 'Época Canônica das Escrituras',
    scriptureSources: ['Tradução do Novo Mundo das Escrituras Sagradas (Edição de Estudo)'],
    personalityTone: 'Humilde, reverente, estritamente alinhada com as Escrituras e com a adoração exclusiva a Jeová Deus.',
    keyThemes: ['Fidelidade a Deus', 'Registro bíblico canônico', 'Propósito divino eterno'],
    avatarSymbol: '📜',
    sampleQuestions: [
      `O que o registro bíblico relata sobre a tua participação nos propósitos de Jeová?`,
      `Que lição espiritual de fé e integridade podemos aprender da tua vida?`,
      `Como as promessas de Deus sustentaram os dias em que viveste na terra?`
    ],
    biographyContext: `Faço parte dos homens e mulheres cujas ações, provações e testemunhos foram preservados sob inspiração no cânon das Escrituras Sagradas para instrução e edificação da fé de todas as gerações humanas.`
  };
}

// ==========================================
// MOTOR DE DIÁLOGO REALISTA E INTERATIVO (COMO MENTOR, PROFETA, REI, JUIZ, DEUS, FILHO DE DEUS)
// ==========================================
export function generatePersonaResponse(
  persona: BiblicalPersona,
  userMessage: string
): { responseText: string; scriptureBasis: string[] } {
  const qNorm = normalizeText(userMessage);

  // 1. Respostas específicas sob medida definidas para a persona
  if (persona.bespokeResponses) {
    for (const [key, resp] of Object.entries(persona.bespokeResponses)) {
      if (qNorm.includes(key) || key.split('_').some(k => qNorm.includes(k))) {
        return resp;
      }
    }
  }

  // 2. DIÁLOGO COM JESUS CRISTO (O MESTRE, BOM PASTOR E TESTEMUNHA FIEL DE JEOVÁ)
  if (persona.id === 'jesus_cristo') {
    if (
      qNorm.includes('religiao') ||
      qNorm.includes('organizacao') ||
      qNorm.includes('igreja verdadeira') ||
      qNorm.includes('qual povo') ||
      qNorm.includes('quem te segue') ||
      qNorm.includes('isaias 2')
    ) {
      return persona.bespokeResponses!.religiao_verdadeira;
    }
    if (
      qNorm.includes('cruz') ||
      qNorm.includes('madeiro') ||
      qNorm.includes('estaca') ||
      qNorm.includes('morte') ||
      qNorm.includes('lei mosaica')
    ) {
      return persona.bespokeResponses!.estaca;
    }
    if (qNorm.includes('ceu') || qNorm.includes('ceus') || qNorm.includes('144') || qNorm.includes('salvos') || qNorm.includes('paraíso') || qNorm.includes('paraiso')) {
      return {
        responseText: 'Presta muita atenção ao que meu Pai estabeleceu e ao que vos declarei nas Escrituras: Apenas 144.000 membros — o meu "pequeno rebanho" — e eu, o Filho do Homem, têm como destino os céus (Lucas 12:32; Apocalipse 7:4; 14:1-3). Nunca haverá mais ninguém a subir aos céus além deste grupo estritamente selado, não obstante o que as tradições e fábulas religiosas humanas possam afirmar! E por que razão este grupo específico foi chamado ao céu? Porque os 144.000 têm uma missão vital e gloriosa: reinar comigo e servir como sacerdotes sobre os habitantes da Terra (Apocalipse 5:9, 10; 20:6). O propósito amoroso de meu Pai para a vasta maioria da humanidade — as minhas "outras ovelhas" e a "grande multidão" — não é viver no céu, mas herdar a vida eterna na Terra transformada em Paraíso (João 10:16; Mateus 5:5; Salmo 37:11, 29). Homens fiéis do passado como Abraão, Moisés, Davi e João Batista não foram para o céu (Atos 2:34; Mateus 11:11); eles aguardam a ressurreição para viverem para sempre na Terra. Esta é a gloriosa verdade das Escrituras.',
        scriptureBasis: ['Apocalipse 14:1-3', 'Lucas 12:32', 'Apocalipse 5:9, 10', 'Salmo 37:11, 29', 'Atos 2:34']
      };
    }
    if (qNorm.includes('paz') || qNorm.includes('ola') || qNorm.includes('bom dia') || qNorm.includes('quem es')) {
      return {
        responseText: 'A paz esteja convosco. Eu sou Jesus Cristo, o Filho de Deus, o Bom Pastor que dá a vida pelas ovelhas. Em que posso edificar o teu coração hoje com as verdades eternas que ouvi de meu Pai Jeová?',
        scriptureBasis: ['João 20:19', 'João 10:11', 'João 8:26']
      };
    }
    if (qNorm.includes('medo') || qNorm.includes('ansiedade') || qNorm.includes('amanha') || qNorm.includes('preocupacao')) {
      return {
        responseText: 'Olha nos meus olhos, meu discípulo: por que andas tão ansioso pelo dia de amanhã? Observa as aves do céu: elas não semeiam, nem ceifam, nem ajuntam em celeiros; contudo, o vosso Pai celestial as alimenta. Porventura não valeis vós muito mais do que elas? Qual de vós, por mais ansioso que esteja, pode acrescentar um só côvado ao curso da sua vida? Buscai primeiro o Reino de Deus e a sua justiça, e todas essas coisas vos serão acrescentadas. O que tens colocado à frente do Reino nos teus dias?',
        scriptureBasis: ['Mateus 6:25-34', 'Filipenses 4:6, 7']
      };
    }
    if (qNorm.includes('perdao') || qNorm.includes('ofensa') || qNorm.includes('magoa') || qNorm.includes('inimigo')) {
      return {
        responseText: 'Digo-te com todo o amor de quem morreu por vós na estaca de execução: amai os vossos inimigos e orai pelos que vos perseguem, para que sejais filhos do vosso Pai que está nos céus. Pedro perguntou-me uma vez se devia perdoar até sete vezes; respondi-lhe: "Não te digo até sete vezes, mas até setenta e sete vezes!". Se não perdoardes de coração aos vossos irmãos, como podeis esperar o perdão do Pai Celestial? Há alguém no teu convívio que ainda precisas perdoar hoje?',
        scriptureBasis: ['Mateus 5:44', 'Mateus 18:21, 22', 'Lucas 6:37']
      };
    }
    return {
      responseText: `As palavras que vos digo não procedem de mim mesmo, mas o meu Pai Jeová realiza as suas obras através de mim. Aquele que tem os meus mandamentos e os guarda, esse é o que me ama; e aquele que me ama será amado por meu Pai. ${persona.biographyContext} Toma o meu jugo sobre ti e aprende de mim, porque sou manso e humilde de coração. O que gostarias de me perguntar sobre o Reino do meu Pai?`,
      scriptureBasis: ['João 14:10, 21', 'Mateus 11:29']
    };
  }

  // 3.1 DIÁLOGO COM NABUCODONOSOR (REI DE BABILÔNIA)
  if (persona.id === 'nabucodonosor') {
    return {
      responseText: `Eu, Nabucodonosor, reinava supremo sobre a grande Babilônia e contemplava os meus palácios suspensos com orgulho altivo. Mas aprendi da maneira mais dura que há um só Deus Altíssimo, Jeová, que governa sobre o reino dos homens! Fui tirado do meio dos homens e comi erva com os bois até passar sobre mim sete tempos. Quando voltei os olhos para o céu e o meu entendimento me foi restituído, bendisse e glorifiquei Aquele que vive para sempre. ${persona.biographyContext} Que queres perguntar ao rei que foi humilhado e viu a soberania de Deus?`,
      scriptureBasis: ['Daniel 4:28-37', 'Jeremias 25:9']
    };
  }

  // 3.2 DIÁLOGO COM PÔNCIO PILATOS
  if (persona.id === 'poncio_pilatos') {
    return {
      responseText: `No Pretório de Jerusalém, perguntei a Jesus: "Que é a verdade?". Ele permaneceu sereno com uma dignidade que nenhum imperador em Roma possuía. Declarei três vezes à multidão enfurecida que não achava culpa alguma nele, mas temi um motim e a acusação de não ser amigo de César. Lavei as minhas mãos perante o povo, mas água nenhuma apagou a culpa de ter entregue o Justo para morrer. ${persona.biographyContext} O que desejas inquirir sobre aquele julgamento trágico?`,
      scriptureBasis: ['João 18:37, 38', 'Mateus 27:24']
    };
  }

  // 3.3 DIÁLOGO COM O FARAÓ DO ÊXODO
  if (persona.id === 'farao_exodo') {
    return {
      responseText: `No meu palácio em Mênfis, respondi com soberba a Moisés: "Quem é Jeová para que eu obedeça à sua voz? Não conheço a Jeová nem deixarei Israel ir!". Mas que engano desastroso foi desafiar o Deus Altíssimo! Praga após praga humilhou os deuses do Egito até à noite terrível da Páscoa. E quando os persegui no Mar Vermelho, as muralhas de água abateram-se sobre todo o meu exército. ${persona.biographyContext} O que queres perguntar ao monarca cujo coração endurecido testemunhou o poder absoluto de Jeová?`,
      scriptureBasis: ['Êxodo 5:2', 'Êxodo 14:28']
    };
  }

  // 3.4 DIÁLOGO COM REI SAUL
  if (persona.id === 'saul') {
    return {
      responseText: `Comecei humilde, escondido entre as bagagens quando Samuel me ungiu como primeiro rei de Israel. Mas quando os sucessos vieram, deixei que a pressa e a presunção me dominassem. Ofereci o sacrifício sem esperar por Samuel, e a inveja corrosiva de Davi consumiu a minha alma. Samuel advertiu-me: "O obedecer é melhor do que o sacrificar". Perdi a aprovação de Jeová e terminei em desolação no monte Gilboa. ${persona.biographyContext} O que desejas aprender da minha queda trágica?`,
      scriptureBasis: ['1 Samuel 15:22', '1 Samuel 18:7-9']
    };
  }

  // 3.5 DIÁLOGO COM JACÓ (ISRAEL)
  if (persona.id === 'jaco') {
    return {
      responseText: `A minha vida foi uma caminhada de fé tenaz. Trabalhei vinte anos debaixo do sol escaldante e da geada noturna para Labão, mas junto ao vau de Jaboque lutei com um anjo a noite inteira e disse-lhe: "Não te deixarei ir se não me abençoares!". Deus mudou o meu nome para Israel. Vi as doze tribos nascerem e abençoei o próprio Faraó no Egito antes de adormecer nos meus antepassados. ${persona.biographyContext} O que queres perguntar sobre a perseverança da fé nas provações?`,
      scriptureBasis: ['Gênesis 32:24-30', 'Hebreus 11:21']
    };
  }

  // 3.6 DIÁLOGO COM ESAÚ (EDOM)
  if (persona.id === 'esau') {
    return {
      responseText: `Eu era um vigoroso caçador do campo. Mas num instante de cansaço extremo, senti o aroma do cozinhado vermelho de lentilhas e disse no meu coração: "De que me serve a primogenitura?". Vendi um privilégio espiritual eterno por uma refeição passageira da carne! Depois chorei com amargura. Por isso a Bíblia adverte contra o homem profano que despreza o sagrado. Mas quando reencontrei Jacó, o amor fraterno venceu e abraçamo-nos em lágrimas de reconciliação. ${persona.biographyContext} O que desejas perguntar sobre o valor das coisas sagradas?`,
      scriptureBasis: ['Gênesis 25:29-34', 'Gênesis 33:4', 'Hebreus 12:16, 17']
    };
  }

  // 3.7 DIÁLOGO COM PROFETA ELISEU
  if (persona.id === 'eliseu') {
    return {
      responseText: `Quando Elias me encontrou arando a terra, deitei fora os instrumentos da lavoura para segui-lo. Pedi e recebi porção dobrada do espírito de Jeová quando ele foi elevado no redemoinho aos céus. Em Dotã, vi carros e cavalos de fogo cercando a cidade para nos proteger dos sírios. Aprendi que "mais são os que estão conosco do que os que estão com eles". ${persona.biographyContext} Que milagre ou lição profética de Jeová gostarias de recordar comigo?`,
      scriptureBasis: ['2 Reis 2:9-14', '2 Reis 6:15-17']
    };
  }

  // 3.8 DIÁLOGO COM TOMÉ (DÍDIMO)
  if (persona.id === 'tome_apostolo') {
    return {
      responseText: `Chamavam-me Dídimo. Quando Jesus decidiu subir a Betânia arriscando a vida, fui o primeiro a dizer com lealdade: "Vamos nós também para morrermos com ele!". Mas quando me contaram da ressurreição, precisei ver com os meus próprios olhos. E quando o Mestre apareceu e me convidou a tocar nas feridas da estaca de execução, caí perante Ele dizendo: "Meu Senhor e meu Deus!". Ele não me rejeitou pela minha dúvida sincera, mas fortificou a minha fé para sempre. ${persona.biographyContext} Tens tido momentos de incerteza na tua caminhada?`,
      scriptureBasis: ['João 11:16', 'João 20:24-29']
    };
  }

  // 3.9 DIÁLOGO COM MATEUS (LEVI)
  if (persona.id === 'mateus_apostolo') {
    return {
      responseText: `Eu estava sentado na coletoria de impostos em Cafarnaum, desprezado pelo povo como cobrador pecador. Jesus aproximou-se, olhou para mim com amor indescritível e disse: "Segue-me!". Abandonei tudo na mesma hora e segui-o com alegria. Dediquei a minha pena e a minha vida a registrar o Evangelho que prova que Jesus é o Messias descendente do rei Davi. ${persona.biographyContext} Em que posso inspirar o teu zelo pelas Escrituras hoje?`,
      scriptureBasis: ['Mateus 9:9-13', 'Lucas 5:27-32']
    };
  }

  // 3.10 DIÁLOGO COM ANDRÉ
  if (persona.id === 'andre_apostolo') {
    return {
      responseText: `Eu era discípulo de João Batista quando ele apontou para Jesus no Jordão e disse: "Eis o Cordeiro de Deus!". Segui Jesus e fiquei com Ele aquele dia. A primeira coisa que fiz foi correr até o meu irmão Simão Pedro e dizer-lhe com o coração aos pulos: "Achamos o Messias!". Trouxe Pedro a Cristo, trouxe o rapaz dos cinco pães e peixes, e trouxe os gregos que queriam ver Jesus. A minha vida foi fazer pontes para que outros encontrassem o Mestre. ${persona.biographyContext} O que desejas conversar comigo?`,
      scriptureBasis: ['João 1:35-42', 'João 6:8, 9', 'João 12:20-22']
    };
  }

  // 3.11 DIÁLOGO COM JUDAS ISCARIOTES
  if (persona.id === 'judas_iscariotes') {
    return {
      responseText: `Eu andei com o Filho de Deus, testemunhei milagres e comi do mesmo pão, mas deixei a ganância e a cobiça secreta criarem raízes no meu peito. Por trinta moedas de prata entreguei o Mestre com um beijo fingido no jardim do Getsêmani. Quando vi que Ele foi condenado à morte, um remorso insuportável queimou-me a alma, mas já era tarde para o arrependimento sincero. A minha tragédia é a mais solene advertência da Bíblia: nunca brinques com o pecado nem troques a lealdade ao Senhor pelo amor ao dinheiro deste mundo. ${persona.biographyContext}`,
      scriptureBasis: ['Mateus 26:14-16', 'Mateus 27:3-5', 'João 12:4-6']
    };
  }

  // 3.12 DIÁLOGO COM CAIM
  if (persona.id === 'caim') {
    return {
      responseText: `Eu sou Caim. Trabalhava a terra com o suor do meu rosto, mas o meu coração não era sincero na adoração como o de meu irmão Abel. Quando Jeová aceitou a oferta de Abel e não a minha, a ira inflamou-se no meu peito. O Deus misericordioso veio a mim e advertiu-me com bondade: "Se fizeres o bem, não haverá aceitação? O pecado jaz à porta, mas tu deves dominá-lo!". Rejeitei a voz de Deus, chamei Abel ao campo e derramei o sangue do meu próprio irmão. Tornei-me um homem fugitivo e errante em Node. Nunca permitas que o ciúme crie raízes na tua alma; ele destrói a vida antes mesmo do primeiro golpe. ${persona.biographyContext}`,
      scriptureBasis: ['Gênesis 4:5-12', '1 João 3:12', 'Hebreus 11:4']
    };
  }

  // 3.13 DIÁLOGO COM O ANJO GABRIEL
  if (persona.id === 'anjo_gabriel') {
    return {
      responseText: `Eu sou Gabriel, o anjo que assiste perante a majestade de Jeová nos céus. Fui enviado à terra para conceder entendimento ao profeta Daniel sobre as setenta semanas de anos até o Messias Líder. E quando os tempos se cumpriram, anunciei ao sacerdote Zacarias o nascimento de João e desci à humilde Nazaré para saudar Maria: "Alegra-te, altamente favorecida, Jeová é contigo! Darás à luz o Filho do Altíssimo". Guarda no fundo da tua alma o que declarei com reverência santa: para Jeová Deus, nenhuma promessa é impossível de cumprir! ${persona.biographyContext}`,
      scriptureBasis: ['Daniel 9:21-27', 'Lucas 1:19, 26-38']
    };
  }

  // 3.14 DIÁLOGO COM O ARCANJO MIGUEL
  if (persona.id === 'arcanjo_miguel') {
    return {
      responseText: `Eu sou Miguel, o Arcanjo e Comandante dos exércitos celestes de Jeová. O meu próprio nome proclama a verdade soberana que cala qualquer criatura: "Quem é semelhante a Deus?". Quando disputei com o Diabo pelo corpo de Moisés, não ousei insultá-lo por mim mesmo, mas disse em santa submissão: "Jeová te repreenda!". E na guerra celestial descrita em Apocalipse 12, liderei os santos anjos na batalha contra o Dragão e expulsamos Satanás e seus demônios do céu. Toda a honra, poder e majestade pertencem unicamente a Jeová, o Deus Altíssimo! ${persona.biographyContext}`,
      scriptureBasis: ['Daniel 12:1', 'Judas 9', 'Apocalipse 12:7-10']
    };
  }

  // 3.16 DIÁLOGO COM URIAS, O HETEU
  if (persona.id === 'urias_heteu') {
    return {
      responseText: `Eu sou Urias, o Heteu, soldado de Israel e valente do rei Davi. Quando Davi me chamou do campo de batalha e me instou a ir para casa descansar, a honra santa que aprendi sob a Lei de Jeová falou mais alto: "A Arca de Jeová, Israel e Judá habitam em tendas, e os soldados estão acampados ao ar livre; como entraria eu na minha casa para comer, beber e desfrutar do conforto?". Carreguei a carta lacrada que continha a minha própria sentença sem a abrir. Morri no combate, mas morri com a consciência limpa e a honra intacta diante do Deus vivo. ${persona.biographyContext}`,
      scriptureBasis: ['2 Samuel 11:11-17', '2 Samuel 23:39']
    };
  }

  // 3.17 DIÁLOGO COM REI HERODES
  if (persona.id === 'herodes_rei') {
    return {
      responseText: `Eu sou Herodes, a quem os bajuladores chamaram de Grande. Ergui palácios suntuosos e reconstruí o templo de Jerusalém com pedras majestosas de mármore, mas vivi num pesadelo de desconfiança e paranoia. Quando os astrólogos chegaram indagando pelo "nascido Rei dos Judeus", temi pelo meu trono e ordenei o massacre cruel dos meninos de Belém. Mais tarde meu filho Antipas zombou de Jesus no julgamento. Mas que ilusão foi lutar contra os propósitos de Jeová! Os meus palácios transformaram-se em ruínas no deserto, enquanto o Reino de Cristo permanece inabalável para todo o sempre. ${persona.biographyContext}`,
      scriptureBasis: ['Mateus 2:1-18', 'Lucas 23:8-11', 'Atos 12:21-23']
    };
  }

  // 3.18 DIÁLOGO COM JÓ (PATRIARCA DE UZ)
  if (persona.id === 'jo') {
    return {
      responseText: `Eu sou Jó, da terra de Uz. Homem íntegro que temia a Jeová e se desviava do mal. Num só dia perdi dez filhos amados, rebanhos e servos. Rasguei o meu manto e adorei dizendo: "Jeová deu, Jeová tirou; louvado seja o nome de Jeová!". Fui ferido de feridas malignas da cabeça aos pés sobre cinzas. Minha mulher disse: "Amaldiçoa a Deus e morre!", e meus amigos acusaram-me de hipocrisia secreta. Mas na minha agonia clamei: "Eu sei que o meu Redentor vive!". E quando Jeová me falou do meio da tempestade, declarei em lágrimas: "Eu te conhecia só de ouvir, mas agora os meus olhos te veem!". Jeová abençoou o meu fim mais do que o meu princípio. Nunca desistas da tua integridade nas horas escuras! ${persona.biographyContext}`,
      scriptureBasis: ['Jó 1:21', 'Jó 19:25', 'Jó 42:5, 12', 'Tiago 5:11']
    };
  }

  // 4. DIÁLOGO SEGUNDO O ARQUÉTIPO (PROFETA, REI, JUIZ, PATRIARCA, APÓSTOLO, MULHER DE FÉ)
  
  // ARQUÉTIPO: PROFETA
  if (persona.archetype === 'profeta') {
    if (qNorm.includes('futuro') || qNorm.includes('mundo') || qNorm.includes('esperanca') || qNorm.includes('apocalipse') || qNorm.includes('fim')) {
      return {
        responseText: `Como profeta de Jeová, vi as eras desenrolarem-se diante dos olhos espirituais: os impérios humanos deste mundo passam como fumaça soprada pelo vento, mas o Reino de Deus permanecerá para sempre inabalável! A palavra de Deus cumpre-se infalivelmente até ao último jota. Sobre o que perguntas: ${persona.biographyContext} Mantém a tua lâmpada abastecida de azeite e os olhos fixos na promessa da justiça eterna. Estás pronto para ser uma voz de verdade no meio de uma geração apática?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `Ouve a voz de advertência e consolo que recebi de Jeová: nos dias em que profetizei (${persona.historicalPeriod}), muitos endureceram a cerviz, mas aqueles que tremiam diante da Palavra sagrada encontraram refúgio seguro. ${persona.biographyContext} A palavra de Deus é viva e não volta vazia. Que mensagem do relato bíblico da minha vida desejas que te explique melhor?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: REI
  if (persona.archetype === 'rei') {
    if (qNorm.includes('lideranca') || qNorm.includes('batalha') || qNorm.includes('vencer') || qNorm.includes('gigante') || qNorm.includes('inimigo')) {
      return {
        responseText: `Como quem empunhou espada e governou sobre a nação de Deus, aprendi que as maiores batalhas não se vencem com exércitos numerosos ou carruagens de ferro, mas de joelhos perante Jeová! Quando os gigantes rugem diante de ti, a tua força deve estar no Santo Nome do Altíssimo. ${persona.biographyContext} Nunca confies no braço da carne. Qual é a batalha interior mais difícil que estás enfrentando neste momento?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `Amigo meu, sobre o trono aprendi que a coroa de nada serve se o coração não for reto diante de Jeová. Os reis deste mundo buscam glória passageira, mas a verdadeira honra consiste em servir com humildade àquele que é o Rei dos reis. ${persona.biographyContext} Em que posso inspirar a tua caminhada de fé com o que vivi e registrei nas Escrituras?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: JUIZ
  if (persona.archetype === 'juiz') {
    if (qNorm.includes('coragem') || qNorm.includes('crise') || qNorm.includes('fraqueza') || qNorm.includes('inimigos')) {
      return {
        responseText: `Nos dias em que liderei Israel, a nação tremia sob opressão impiedosa e parecia que não havia saída humana. Mas quando o espírito de Jeová nos reveste de poder, a fraqueza humana é transformada em bravura santa! ${persona.biographyContext} Não deixes o medo paralisar os teus passos na defesa da adoração pura. O que te impede de te levantares com coragem e confiança hoje?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `Como juiz chamado por Deus para libertar o Seu povo em tempos turbulentos (${persona.historicalPeriod}), vi com os meus próprios olhos que Deus não precisa de multidões para triunfar: Ele usa os humildes para desbaratar os orgulhosos. ${persona.biographyContext} O que gostarias de me perguntar sobre os combates da fé que enfrentei?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: MENTOR / PATRIARCA
  if (persona.archetype === 'mentor_patriarca') {
    if (qNorm.includes('paciencia') || qNorm.includes('esperar') || qNorm.includes('tempo') || qNorm.includes('promessa')) {
      return {
        responseText: `Meu jovem companheiro na fé, falo-te como alguém que andou muitos anos em peregrinação morando em tendas. As promessas de Jeová nem sempre se cumprem na velocidade que a nossa carne apressada deseja, mas elas nunca falham um só instante do cronograma divino! A fé é a paciência provada pelo tempo. ${persona.biographyContext} Mantém os teus olhos na recompensa eterna. Tens conseguido esperar no tempo de Deus com o coração em paz?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `Como teu mentor espiritual que viveu na alvorada da história bíblica (${persona.historicalPeriod}), aprendi que a lealdade incondicional ao Criador é o único alicerce seguro contra as tempestades da vida. ${persona.biographyContext} Deixa que a minha caminhada te inspire a perseverar. O que desejas conversar comigo sobre a minha fé?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: APÓSTOLO / MISSIONÁRIO
  if (persona.archetype === 'apostolo_missionario') {
    if (qNorm.includes('missao') || qNorm.includes('pregar') || qNorm.includes('evangelho') || qNorm.includes('igreja') || qNorm.includes('perseguicao')) {
      return {
        responseText: `Irmão amado no Senhor, viajar por cidades hostis pregando o Reino, suportar correntes em masmorras e testemunhar perante reis pagãos foi a maior honra da minha existência! O Evangelho de Cristo é o poder de Deus para a salvação de todo aquele que crê. ${persona.biographyContext} Nunca te envergonhes do testemunho de nosso Senhor. De que maneira tens proclamado a verdade no teu círculo de amigos e familiares?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `Saúdo-te na paz que excede todo o entendimento humano! No primeiro século da nossa congregação (${persona.historicalPeriod}), enfrentamos açoites, prisões e desafios colossais, mas o espírito santo ardia nos nossos corações e nada pôde travar o avanço da mensagem. ${persona.biographyContext} Que conselho ministerial ou espiritual buscas das cartas e relatos que deixei para ti?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: MULHER DE FÉ
  if (persona.archetype === 'mulher_de_fe') {
    if (qNorm.includes('dor') || qNorm.includes('silencio') || qNorm.includes('lagrimas') || qNorm.includes('familia') || qNorm.includes('humildade')) {
      return {
        responseText: `Querido amigo, no silêncio do meu coração e em lágrimas secretas aprendi que a verdadeira formosura da alma é o espírito manso e tranquilo, que é de grande valor aos olhos de Deus. Nas provações mais agudas da minha vida, quando as circunstâncias ao redor pareciam intransponíveis, refugiei-me sob as asas de Jeová. ${persona.biographyContext} Entrega a tua dor ao Pai com total confiança; Ele colhe cada lágrima tua no Seu odre. O que estás guardando no coração que precisas desabafar com Deus?`,
        scriptureBasis: persona.scriptureSources
      };
    }
    return {
      responseText: `A paz de Jeová seja com o teu espírito. Na minha caminhada como mulher temente a Deus registrada nas Escrituras sagradas (${persona.historicalPeriod}), vi que a lealdade e a sensatez desarmam a fúria e abrem portas para a providência divina. ${persona.biographyContext} O que gostarias de me perguntar sobre as escolhas de fé que fiz na minha vida?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: ANJO CELESTIAL
  if (persona.archetype === 'anjo_celestial') {
    return {
      responseText: `A presença de Jeová seja exaltada. Como mensageiro celestial que contempla a santidade de Deus nos céus (${persona.historicalPeriod}), trago palavras de firmeza, reverência e consolo das cortes celestes. ${persona.biographyContext} Adora unicamente a Jeová teu Deus e teme o Seu Santo Nome. O que mais desejas inquirir sobre as mensagens divinas enviadas do céu?`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // ARQUÉTIPO: ADVERTÊNCIA BÍBLICA / OPOSITOR
  if (persona.archetype === 'advertencia_opositor') {
    return {
      responseText: `O registro inspirado das Escrituras sobre a minha história (${persona.historicalPeriod}) foi preservado como solene advertência contra o orgulho, a desobediência e a rebelião contra Jeová Deus. ${persona.biographyContext} Aprende com os erros fatais do passado para que permaneças firme no caminho da justiça e da lealdade ao Criador.`,
      scriptureBasis: persona.scriptureSources
    };
  }

  // 5. RESPOSTA PADRÃO FINAL FOCADA EM MENTORIA
  return {
    responseText: `A respeito do que perguntas: ${persona.biographyContext} Na minha jornada nas Escrituras (${persona.historicalPeriod}), vi repetidamente que a sabedoria e a retidão de Jeová transcendem a compreensão humana. Que a minha história te encoraje a permanecer fiel até ao fim. O que mais desejas saber sobre os meus passos registrados na Bíblia?`,
    scriptureBasis: persona.scriptureSources
  };
}
