// src/data/jesusDeepQA.ts
// Banco de perguntas específicas e respostas únicas para aprofundar o MESMO tema com Jesus Cristo (100% offline)

export interface TopicFollowUpQA {
  question: string;
  keywords: string[];
  answer: string;
  scriptures: string[];
}

export const JESUS_TOPIC_QA_BANK: Record<string, TopicFollowUpQA[]> = {
  ansiedade: [
    {
      question: 'E quando a ansiedade vem de madrugada e não consigo dormir?',
      keywords: ['madrugada', 'noite', 'dormir', 'insonia'],
      answer: 'Naquela noite escura no jardim do Getsêmani, quando a angústia quase me esmagou até o suor se tornar como gotas de sangue, eu não guardei a dor em silêncio: caí com o rosto no chão e abri o coração ao meu Pai em oração sincera repetidas vezes. Quando a noite pesar para ti, senta-te com calma, fala com Jeová sem pressa, lembra-te das bênçãos que já recebeste e confia-Lhe o dia de amanhã antes de voltar a deitar-te.',
      scriptures: ['Lucas 22:41-44', 'Mateus 6:34']
    },
    {
      question: 'Como confiar em Jeová quando o problema não se resolve logo?',
      keywords: ['nao resolve', 'demora', 'tempo', 'esperar', 'continua igual'],
      answer: 'Eu contei a parábola da viúva persistente e do juiz injusto justamente para ensinar a perseverar sem desanimar. Enquanto o problema não muda por fora, meu Pai fortalece o teu coração por dentro. Confiança verdadeira não exige ver o final da estrada hoje; exige apenas dar o próximo passo fiel sabendo que o Pai está contigo.',
      scriptures: ['Lucas 18:1-8', 'João 14:27']
    },
    {
      question: 'O que faço quando a minha mente só imagina o pior cenário?',
      keywords: ['pior cenario', 'pensamento', 'mente', 'imagino', 'catastrof'],
      answer: 'Eu avisei no Sermão do Monte: "Quem de vós, por ficar ansioso, pode acrescentar um só côvado à duração da sua vida?". A mente assustada costuma sofrer dez vezes por algo que talvez nem aconteça. Traz o teu pensamento de volta ao presente: pergunta "o que posso fazer hoje com serenidade?" e entrega o resto às mãos seguras de meu Pai.',
      scriptures: ['Mateus 6:27, 34', 'Lucas 12:25, 26']
    },
    {
      question: 'É falta de fé sentir ansiedade mesmo sendo cristão?',
      keywords: ['falta de fe', 'pecado sentir', 'culpa por sentir'],
      answer: 'Não, não te condenes por sentires pressão no peito. Até eu mesmo disse aos meus amigos no jardim: "A minha alma está profundamente triste, a ponto de morrer". Sentir emoções fortes faz parte da natureza humana imperfeita; a verdadeira fé aparece no que fazes com essa dor — quando a levas ao Pai em vez de fugir dEle.',
      scriptures: ['Mateus 26:38', 'Marcos 14:33-36']
    }
  ],
  perdao: [
    {
      question: 'Perdoar significa ter de voltar a conviver normalmente com quem me feriu?',
      keywords: ['voltar a conviver', 'confiar de novo', 'mesma forma', 'limites'],
      answer: 'Não confundas perdão com ingenuidade. Eu mesmo enviei os meus discípulos recomendando: "Sede cautelosos como as serpentes e, contudo, inocentes como as pombas". Perdoar liberta o teu coração do ódio e do desejo de vingança, mas a confiança reconstruída depende de arrependimento verdadeiro e frutos concretos de mudança.',
      scriptures: ['Mateus 10:16', 'Lucas 17:3, 4']
    },
    {
      question: 'Como perdoar alguém que nem sequer pediu desculpas?',
      keywords: ['nao pediu', 'sem desculpa', 'nao se arrepend', 'orgulhos'],
      answer: 'Lembra-te de mim no madeiro de execução: os que me feriam não me pediram desculpas, e mesmo assim eu orei: "Pai, perdoa-lhes, porque não sabem o que estão fazendo". Quando o outro não reconhece o erro, tu entregas a causa à justiça perfeita de Jeová e escolhes não carregar veneno no peito.',
      scriptures: ['Lucas 23:34', 'Mateus 5:44']
    },
    {
      question: 'E como faço para perdoar a mim mesmo pelos meus erros antigos?',
      keywords: ['me perdoar', 'a mim mesmo', 'erros antigos', 'remorso', 'culpa propria'],
      answer: 'Olha para Pedro: ele me negou três vezes com medo numa noite difícil e chorou amargamente. Depois da minha ressurreição, não o humilhei nem o descartei; encontrei-o à beira do mar, reafirmei a confiança nele três vezes e o convidei a apascentar as minhas ovelhas. Se meu Pai te perdoou pelo teu arrependimento sincero, não te consideres mais juiz acima dEle.',
      scriptures: ['Lucas 22:61, 62', 'João 21:15-17']
    },
    {
      question: 'A dor ainda volta quando lembro do que aconteceu — isso quer dizer que não perdoei?',
      keywords: ['dor volta', 'lembro', 'memoria', 'ainda doi'],
      answer: 'Memória ferida não é falta de perdão. Perdão verdadeiro não é apagar a lembrança da cabeça; é decidir, cada vez que a lembrança voltar, não alimentar o rancor nem desejar o mal daquela pessoa. A cura emocional vem aos poucos, enquanto caminhas perto do Pai.',
      scriptures: ['Mateus 18:21, 22', 'Marcos 11:25']
    }
  ],
  morte: [
    {
      question: 'A pessoa que morreu está sofrendo ou vendo o que acontece aqui?',
      keywords: ['sofrendo', 'vendo', 'sabendo', 'ceu agora', 'sentindo'],
      answer: 'Fica em paz no teu coração: quando o meu amigo Lázaro faleceu, eu disse claramente aos discípulos que ele "adormeceu" — e os mortos não têm consciência de nada, não sofrem dor nem veem a tristeza dos que ficam (Eclesiastes 9:5, 10; João 11:11-14). Ele descansa em silêncio absoluto até o dia em que ouvir a minha voz para voltar à vida.',
      scriptures: ['João 11:11-14', 'Eclesiastes 9:5, 10']
    },
    {
      question: 'Quando será que vou poder rever quem eu perdi?',
      keywords: ['quando vou rever', 'quanto tempo', 'reencontr', 'ressurreic'],
      answer: 'O dia e a hora exatos pertencem apenas ao meu Pai Jeová (Mateus 24:36), mas a promessa é inabalável: sob o governo do Reino de Deus, os túmulos memoriais se abrirão e os mortos sairão para viver na Terra restaurada. Para Deus, aqueles que dormem na memória dEle estão vivos no Seu propósito.',
      scriptures: ['Mateus 24:36', 'João 5:28, 29', 'Lucas 20:37, 38']
    },
    {
      question: 'Existe algum lugar de tormento eterno para onde as pessoas vão?',
      keywords: ['tormento', 'inferno', 'fogo eterno', 'castigo eterno'],
      answer: 'Nunca ensinei que meu Pai Jeová tortura pessoas eternamente no fogo. Quando falei da Geena, referia-me ao vale de lixo fora de Jerusalém onde o fogo consumia totalmente o que lá era jogado — símbolo da destruição definitiva, não de sofrimento sem fim. A recompensa do pecado é a morte, não tormento eterno; o Pai é justo e amoroso.',
      scriptures: ['Mateus 10:28', 'Ezequiel 18:4', 'Romanos 6:23']
    },
    {
      question: 'Como lidar com a saudade nos dias mais difíceis?',
      keywords: ['saudad', 'aniversario', 'datas especiais', 'choro', 'vazio'],
      answer: 'Mesmo sabendo que eu ia ressuscitar Lázaro minutos depois, eu chorei diante do túmulo ao ver a dor de Marta e Maria. Lágrimas não são fraqueza nem falta de fé; são expressão de amor. Guarda as lembranças boas com gratidão, procura companhia de gente amorosa e lembra-te: o luto é um capítulo temporário, não a história inteira.',
      scriptures: ['João 11:33-36', 'Mateus 5:4']
    }
  ],
  oracao: [
    {
      question: 'Por que às vezes parece que minhas orações não são respondidas?',
      keywords: ['nao responde', 'parece que nao', 'silencio', 'nao ouve'],
      answer: 'Nem sempre a resposta do Pai é um "sim" imediato ou do jeito que imaginamos. No Getsêmani, eu orei pedindo que aquele cálice passasse de mim, e o Pai não o tirou — mas enviou um anjo para me fortalecer e me capacitar a suportar. Confia: Jeová sempre ouve a oração humilde e responde no tempo e da maneira mais sábia.',
      scriptures: ['Lucas 22:42, 43', 'Mateus 7:7-11']
    },
    {
      question: 'Posso orar por coisas simples do dia a dia ou só por assuntos grandes?',
      keywords: ['coisas simples', 'pequenas', 'dia a dia', 'bobo'],
      answer: 'No Pai Nosso, ensinei-te a pedir até mesmo "o pão nosso de cada dia". Se o teu Pai celestial se importa com um pardal que cai no chão e conhece até o número dos fios de cabelo da tua cabeça, nada que pesa no teu coração é pequeno demais para Ele ouvir.',
      scriptures: ['Mateus 6:11', 'Mateus 10:29-31']
    },
    {
      question: 'A quem devo dirigir as minhas orações e em nome de quem?',
      keywords: ['a quem', 'em nome de quem', 'santos', 'maria', 'direcionar'],
      answer: 'Dirige sempre as tuas orações diretamente ao meu Pai celestial, Jeová — pois ensinei: "Pai nosso que estás nos céus, santificado seja o teu nome". E apresenta o teu pedido em meu nome, pois sou o caminho e o mediador designado pelo Pai para que tenhas acesso livre a Ele.',
      scriptures: ['Mateus 6:9', 'João 14:6, 13, 14', 'João 16:23']
    },
    {
      question: 'O que faço quando nem consigo encontrar palavras para orar?',
      keywords: ['sem palavras', 'nao sei o que dizer', 'como comecar'],
      answer: 'Não precisas de frases bonitas nem de longos discursos. Uma oração curta e verdadeira — "Pai, ajuda-me, estou sem forças" — vale muito mais diante de Jeová do que centenas de palavras decoradas. Como o cobrador de impostos no templo, abre apenas o coração com sinceridade.',
      scriptures: ['Mateus 6:7, 8', 'Lucas 18:13, 14']
    }
  ],
  fe: [
    {
      question: 'Como distinguir fé verdadeira de apenas emoção ou superstição?',
      keywords: ['emocao', 'superstic', 'cega', 'verdadeira'],
      answer: 'A fé que eu ensinei nunca é crédula nem baseada no medo. Ela se apoia no conhecimento exato das Escrituras e se confirma nas ações diárias — como o construtor sábio que cavou fundo e assentou a casa sobre a rocha. Emoção passa em uma tempestade; fé alicerçada na verdade permanece firme.',
      scriptures: ['Mateus 7:24-27', 'João 17:3']
    },
    {
      question: 'O que fazer quando tenho dúvidas honestas sobre alguma passagem bíblica?',
      keywords: ['duvida', 'honesta', 'nao entendo', 'passagem'],
      answer: 'Pergunta com humildade e examina o contexto. Mesmo Tomé teve dificuldade para crer na notícia da ressurreição até ver as marcas nas minhas mãos — e eu não o expulsei; acolhi o seu coração sincero e lhe dei evidência clara. Busca resposta nas próprias Escrituras, pois a verdade de meu Pai resiste a qualquer exame honesto.',
      scriptures: ['João 20:24-29', 'João 17:17']
    },
    {
      question: 'Como manter a fé forte quando minha família ou amigos não acreditam?',
      keywords: ['familia nao acredita', 'amigos nao', 'sozinho na fe', 'criticam'],
      answer: 'Nem todos os meus próprios irmãos terrestres creram em mim durante o meu ministério. Continua tratando a tua família com respeito, paciência e bondade genuína. Muitas vezes, um exemplo calmo de integridade e amor fala mais alto ao coração dos outros do que qualquer discussão.',
      scriptures: ['João 7:5', 'Mateus 5:16', 'Mateus 10:36-39']
    },
    {
      question: 'Por que a fé pequena como um grão de mostarda já faz diferença?',
      keywords: ['grao de mostarda', 'pequena', 'crescer'],
      answer: 'Porque o poder não está no tamanho da tua própria força, mas na grandeza do Pai em quem confias. Um passo pequeno de obediência dado hoje abre espaço para Jeová fortalecer o teu coração amanhã. Não desprezes os começos humildes da tua caminhada.',
      scriptures: ['Mateus 17:20', 'Lucas 17:5, 6']
    }
  ],
  familia: [
    {
      question: 'Como manter a paz quando há discussões constantes em casa?',
      keywords: ['discuss', 'briga', 'grito', 'paz em casa'],
      answer: 'Eu disse no Sermão do Monte: "Felizes os pacificadores, porque serão chamados filhos de Deus". Quando os ânimos sobem, responder no mesmo tom só joga lenha no fogo. Às vezes a atitude mais sábia é baixar a voz, dar alguns minutos para acalmar e retomar a conversa com respeito mútuo.',
      scriptures: ['Mateus 5:9', 'Mateus 5:23-25']
    },
    {
      question: 'Como criar filhos com valores bons num mundo tão difícil?',
      keywords: ['criar filhos', 'educar', 'jovens', 'adolescent'],
      answer: 'Eu nunca afastei as crianças como um incômodo; abri os braços, acolhi-as e as abençoei. Os filhos aprendem muito mais observando como os pais tratam um ao outro e como reagem às crises do que apenas ouvindo sermões. Dedica tempo real a ouvi-los, dá limites com calma e vive o que ensinas.',
      scriptures: ['Marcos 10:13-16', 'Mateus 7:9-11']
    },
    {
      question: 'Como honrar pais difíceis ou que já me magoaram?',
      keywords: ['pais dificeis', 'honrar pai', 'mae dificil', 'magoa dos pais'],
      answer: 'Honrar os pais faz parte dos princípios eternos de meu Pai, mas honrar com sabedoria significa tratá-los com dignidade e respeito, sem reproduzir erros ou aceitar abusos. Ora por eles, mantém limites saudáveis quando necessário e busca quebrar qualquer ciclo de dureza na tua própria geração.',
      scriptures: ['Mateus 15:4', 'Mateus 5:44']
    },
    {
      question: 'O que mantém um casamento firme ao longo dos anos?',
      keywords: ['casamento firme', 'espos', 'marid', 'fidelidade'],
      answer: 'Compromisso leal, humildade para pedir perdão e cuidado nas pequenas coisas. O amor verdadeiro no casamento não é apenas paixão passageira, mas escolha diária de proteger, respeitar e servir o cônjuge assim como eu me doei pelos meus discípulos.',
      scriptures: ['Mateus 19:4-6', 'João 13:14, 15']
    }
  ],
  sofrimento: [
    {
      question: 'Se Deus é todo-poderoso e amoroso, por que ainda não acabou com a dor?',
      keywords: ['se deus e', 'por que ainda', 'nao acabou', 'demora de deus'],
      answer: 'A questão levantada lá no início envolveu o direito de meu Pai governar — não apenas a força dEle. Se Jeová simplesmente impusesse obediência à força, nunca se provaria que a humanidade pode servi-Lo por amor livre e leal. O tempo permitido serve para resolver essa questão de uma vez por todas e trazer uma paz que nunca mais será interrompida.',
      scriptures: ['Mateus 6:9, 10', 'João 16:33']
    },
    {
      question: 'Meu sofrimento é castigo por algum pecado que cometi?',
      keywords: ['castigo', 'punicao', 'meu pecado', 'culpa minha'],
      answer: 'Não tires essa conclusão dura sobre ti mesmo. Quando uma torre caiu em Siloé matando dezoito pessoas, eu perguntei claramente: "Achais que eles eram mais culpados do que todos os outros homens que moravam em Jerusalém? Não, de modo algum!". Muitas dores simplesmente acontecem neste mundo imperfeito.',
      scriptures: ['Lucas 13:1-5', 'João 9:1-3']
    },
    {
      question: 'Onde está Deus quando me sinto esmagado pela injustiça?',
      keywords: ['onde esta deus', 'esmagad', 'injustic'],
      answer: 'Ele nunca está indiferente. Eu mesmo enfrentei o tribunal mais injusto da história e fui abandonado pelos amigos, mas disse com serenidade: "O Pai está comigo". Cada injustiça vista e chorada por ti está registada diante dEle e será corrigida plenamente pelo Reino.',
      scriptures: ['João 16:32', 'Lucas 18:7, 8']
    },
    {
      question: 'Como não ficar amargo quando passo por uma dor longa?',
      keywords: ['amargo', 'amargura', 'revoltado', 'dor longa'],
      answer: 'A amargura nasce quando guardamos a dor trancada e tentamos carregá-la sozinhos. Transforma a dor em oração honesta, deixa pessoas bondosas caminharem ao teu lado e mantém os olhos fixos na esperança do novo mundo — como eu suportei o madeiro pela alegria posta diante de mim.',
      scriptures: ['Hebreus 12:2', 'Mateus 5:4, 5']
    }
  ],
  pecado: [
    {
      question: 'E se eu continuar caindo no mesmo erro várias vezes?',
      keywords: ['mesmo erro', 'varias vezes', 'de novo', 'recaid'],
      answer: 'Volta para o Pai toda vez que cair — não fujas dEle por vergonha. Quando Pedro me perguntou se devia perdoar até sete vezes, eu respondi até setenta e sete vezes. Se eu peço isso a humanos imperfeitos, imagina a disposição de meu Pai para levantar quem luta sinceramente para mudar!',
      scriptures: ['Mateus 18:21, 22', 'Lucas 15:20-24']
    },
    {
      question: 'Qual é a diferença entre arrependimento verdadeiro e apenas remorso?',
      keywords: ['diferenca', 'arrependimento', 'remorso'],
      answer: 'Remorso apenas chora por causa das consequências ou da vergonha. Arrependimento verdadeiro muda a direção da vida: reconhece o erro diante de Jeová, pede ajuda e faz ajustes concretos para não alimentar o mesmo caminho.',
      scriptures: ['Lucas 19:8, 9', 'Mateus 3:8']
    },
    {
      question: 'Existe algum erro grande demais para Jeová perdoar?',
      keywords: ['grande demais', 'imperdoavel', 'nao tem volta'],
      answer: 'Se o teu coração dói e tem medo de não ser perdoado, isso já mostra que não endureceste a consciência contra a bondade de Deus. Todo aquele que se arrepende com humildade e busca a misericórdia de Jeová pelo meu resgate encontra porta aberta.',
      scriptures: ['Lucas 23:42, 43', 'João 6:37']
    },
    {
      question: 'Como vencer a tentação logo no começo antes de cair?',
      keywords: ['vencer tentacao', 'logo no comeco', 'antes de cair', 'evitar'],
      answer: 'Na minha provação no deserto, eu não negociei com a tentação: respondi imediatamente com as Escrituras ("Está escrito...") e cortei a conversa. Afasta-te do ambiente que te enfraquece e fortalece a mente antes que a prova chegue.',
      scriptures: ['Mateus 4:1-11', 'Mateus 26:41']
    }
  ],
  pai: [
    {
      question: 'Por que dizes que o Pai é maior do que tu?',
      keywords: ['por que dizes', 'maior do que eu', 'igual ao pai', 'trindad'],
      answer: 'Porque falo sempre a verdade com humildade: meu Pai Jeová é o Criador sem princípio nem fim, e eu sou o Seu Filho Primogênito, enviado por Ele. Eu disse com todas as letras: "O Pai é maior do que eu" e "Eu vivo por causa do Pai". Nunca busquei roubar a glória que pertence somente a Ele.',
      scriptures: ['João 14:28', 'João 6:57', 'João 17:3']
    },
    {
      question: 'O que quer dizer "quem me viu a mim viu também o Pai"?',
      keywords: ['quem me viu', 'viu tambem', 'viu o pai'],
      answer: 'Significa que eu reflito perfeitamente a personalidade, a compaixão, a justiça e o amor de meu Pai — assim como um filho bem ensinado imita o caráter do pai em tudo. Não que sejamos a mesma pessoa, pois eu orava a Ele e fazia a vontade dEle; eu sou o reflexo vivo de como Jeová trata as pessoas.',
      scriptures: ['João 14:9, 10', 'João 5:19']
    },
    {
      question: 'Por que o nome do Pai é tão importante nas tuas palavras?',
      keywords: ['nome do pai', 'nome de deus', 'jeova', 'santificado'],
      answer: 'Na minha última oração antes de morrer, declarei: "Tornei conhecido o teu nome aos homens... e continuarei a torná-lo conhecido". Conhecer e santificar o nome Jeová cria uma amizade pessoal e verdadeira com o Criador.',
      scriptures: ['João 17:6, 26', 'Mateus 6:9']
    },
    {
      question: 'Como saber se estou realmente agradando ao Pai?',
      keywords: ['agradar ao pai', 'fazendo a vontade', 'como saber se'],
      answer: 'Eu ensinei uma medida simples: "Se me amais, observareis os meus mandamentos". Agradar ao Pai não é perfeição sem falhas, mas um coração leal que busca a verdade, ama as pessoas com sinceridade e corrige o rumo quando erra.',
      scriptures: ['João 14:15, 21', 'João 15:10']
    }
  ],
  religiao_verdadeira: [
    {
      question: 'Por que não dizes simplesmente o nome da religião verdadeira?',
      keywords: ['por que nao dizes', 'diz o nome', 'fala o nome'],
      answer: 'Porque a fé verdadeira não se constrói por obediência cega a um rótulo, mas por examinar as evidências das Escrituras por ti mesmo. Eu te dei as pistas bíblicas claras — amor sincero, recusa da guerra, pregação do Reino em toda a terra e santificação do nome de Jeová — para que reconheças com plena convicção.',
      scriptures: ['Isaías 2:2-4', 'Mateus 24:14', 'João 13:34, 35']
    },
    {
      question: 'Qual é o sinal mais fácil de observar entre os verdadeiros discípulos?',
      keywords: ['sinal mais facil', 'como reconhecer', 'primeiro sinal'],
      answer: 'Eu mesmo destaquei: "Por meio disso todos saberão que sois meus discípulos: se tiverdes amor entre vós". Um amor tão real que supera diferenças de nação, idioma e raça — a ponto de recusar pegar em armas uns contra os outros em qualquer circunstância.',
      scriptures: ['João 13:34, 35', 'Isaías 2:4']
    },
    {
      question: 'Por que existem tantas religiões diferentes dizendo seguir a Cristo?',
      keywords: ['tantas religioes', 'diferentes', 'divididas', 'confusao'],
      answer: 'Na parábola do trigo e do joio, eu já havia previsto que um inimigo semearia falsos ensinamentos no meio da boa semente durante a noite. Por isso avisei: não basta dizer "Senhor, Senhor"; é preciso fazer a vontade de meu Pai que está nos céus.',
      scriptures: ['Mateus 13:24-30', 'Mateus 7:21-23']
    },
    {
      question: 'Que devo fazer enquanto estou pesquisando e comparando?',
      keywords: ['enquanto pesquiso', 'o que fazer agora', 'como examinar'],
      answer: 'Lê a Bíblia diretamente, ora a Jeová pedindo discernimento sincero e observa os frutos práticos de cada grupo: eles pregam o Reino como eu preguei? Vivem em paz uns com os outros? Mantêm a Palavra de Deus acima das tradições humanas?',
      scriptures: ['Mateus 7:7, 16-20', 'João 17:17']
    }
  ],
  reino: [
    {
      question: 'O Reino de Deus já está dentro de nós ou é um governo real?',
      keywords: ['dentro de nos', 'governo real', 'abstrato', 'sentimento'],
      answer: 'Quando eu disse aos fariseus que "o Reino de Deus está no meio de vós", eu falava de mim mesmo — o Rei designado ali presente diante deles. Nas Escrituras, o Reino é um governo celestial real que acabará com toda opressão humana e governará toda a Terra com justiça.',
      scriptures: ['Lucas 17:20, 21', 'Daniel 2:44', 'Mateus 6:10']
    },
    {
      question: 'O que vai mudar concretamente na vida das pessoas sob esse Reino?',
      keywords: ['o que vai mudar', 'como vai ser', 'vida no reino'],
      answer: 'As curas que realizei e o alimento que multipliquei para as multidões foram pequenas amostras daquele tempo: fim da doença, da fome, das guerras, da injustiça e da própria morte. Os mansos viverão em paz abundante na Terra restaurada.',
      scriptures: ['Mateus 5:5', 'Salmo 37:11, 29', 'Apocalipse 21:4']
    },
    {
      question: 'Como saber que estamos perto de o Reino agir?',
      keywords: ['estamos perto', 'sinais', 'quando vem'],
      answer: 'Em Mateus 24, dei um sinal composto — guerras, escassez de alimentos, pestilências, aumento da maldade e a pregação mundial das boas novas do Reino. Mesmo sem saber o dia nem a hora exatos, mantemos os olhos atentos e a vida em paz com Deus.',
      scriptures: ['Mateus 24:3-14, 36', 'Lucas 21:28']
    },
    {
      question: 'O que preciso fazer para viver sob esse governo justo?',
      keywords: ['o que preciso fazer', 'entrar no reino', 'herdar'],
      answer: 'Aprender a conhecer a Jeová e a mim, arrepender-se do que fere a justiça divina e praticar desde já os valores do Reino: honestidade, mansidão, perdão e amor leal. Quem é fiel no pouco agora mostra que está pronto para o muito depois.',
      scriptures: ['João 17:3', 'Lucas 16:10', 'Mateus 7:21']
    }
  ],
  ceu: [
    {
      question: 'Então a maioria das pessoas boas vai viver na Terra e não no céu?',
      keywords: ['maioria', 'pessoas boas', 'viver na terra', 'terra paraiso'],
      answer: 'Sim — e essa nunca foi uma recompensa inferior, mas o propósito original de meu Pai desde o Éden! Deus criou a Terra para ser habitada para sempre por pessoas justas e felizes. Por isso ensinei: "Felizes os de temperamento brando, porque herdarão a terra".',
      scriptures: ['Mateus 5:5', 'Salmo 37:29', 'Isaías 45:18']
    },
    {
      question: 'Por que existem exatamente 144.000 escolhidos para o céu?',
      keywords: ['por que 144', 'exatamente', 'funcao', 'papel dos'],
      answer: 'Porque eles formam o governo sacerdotal comigo nos céus para abençoar todos os habitantes da Terra durante o meu reinado. Não é favoritismo, mas uma designação específica de serviço estabelecida por meu Pai Jeová.',
      scriptures: ['Apocalipse 5:9, 10', 'Apocalipse 14:1-3', 'Apocalipse 20:6']
    },
    {
      question: 'E homens fiéis como Abraão, Moisés e Davi — onde estão?',
      keywords: ['abraao', 'moises', 'davi', 'antigo testamento'],
      answer: 'O apóstolo Pedro deixou bem claro após a minha ascensão: "Davi não subiu aos céus". Eles dormem em paz na morte aguardando a ressurreição aqui na Terra para desfrutarem do Paraíso prometido.',
      scriptures: ['Atos 2:29, 34', 'João 3:13']
    },
    {
      question: 'Quem são as "outras ovelhas" que mencionaste em João 10?',
      keywords: ['outras ovelhas', 'grande multidao', 'um so rebanho'],
      answer: 'São milhões de pessoas leais de todas as nações que, unidas ao "pequeno rebanho", formam um só rebanho sob um só pastor. Elas têm a esperança luminosa de viver para sempre na Terra transformada em Paraíso sob o cuidado de Jeová.',
      scriptures: ['João 10:16', 'Lucas 12:32', 'Apocalipse 7:9, 10']
    }
  ],
  dinheiro: [
    {
      question: 'Como não entrar em pânico quando faltam recursos para pagar as contas?',
      keywords: ['pagar conta', 'faltam recursos', 'aperto', 'sem dinheiro'],
      answer: 'Lembra-te de que o meu Pai celestial sabe exatamente de que coisas precisas antes mesmo de lhes pedir. Faz a tua parte com trabalho honesto e orçamento simples, evita dívidas desnecessárias e apresenta cada necessidade a Jeová com serenidade — Ele jamais abandona quem busca primeiro o Seu Reino.',
      scriptures: ['Mateus 6:31-33', 'Lucas 12:22-31']
    },
    {
      question: 'É errado querer melhorar de vida ou ter um bom emprego?',
      keywords: ['melhorar de vida', 'bom emprego', 'errado ter dinheiro'],
      answer: 'O problema não está no dinheiro honesto nem no desejo de sustentar bem a família. O perigo é quando as riquezas se tornam o senhor do coração. Mantém o trabalho como meio para viver e abençoar outros, não como motivo de orgulho ou escravidão.',
      scriptures: ['Mateus 6:24', 'Lucas 16:10-13']
    },
    {
      question: 'Como ser generoso mesmo quando tenho pouco?',
      keywords: ['generos', 'tenho pouco', 'ajudar outros'],
      answer: 'A viúva pobre no templo ensinou que generosidade não se mede pela quantia, mas pela sinceridade. Um prato de comida partilhado, uma palavra de ânimo ou tempo doado a quem precisa são tesouros reais diante de meu Pai.',
      scriptures: ['Marcos 12:41-44', 'Lucas 6:38']
    },
    {
      question: 'Como ensinar a família a viver com contentamento?',
      keywords: ['ensinar', 'contentamento', 'consumism'],
      answer: 'Mostra pelo próprio exemplo que alegria verdadeira não vem de comprar coisas novas, mas de estar junto, agradecer pelo pão de cada dia e cultivar paz em casa. A vida vale infinitamente mais do que os bens acumulados.',
      scriptures: ['Lucas 12:15', 'Mateus 6:19-21']
    }
  ],
  solidao: [
    {
      question: 'Por que às vezes me sinto sozinho mesmo rodeado de pessoas?',
      keywords: ['rodeado', 'no meio de gente', 'vazio'],
      answer: 'Porque companhia superficial não preenche o anseio profundo de ser compreendido e amado de verdade. Eu próprio caminhei entre multidões que só queriam milagres, e mesmo assim encontrava consolo real na comunhão íntima com meu Pai Jeová.',
      scriptures: ['João 6:26', 'João 16:32']
    },
    {
      question: 'Como construir amizades verdadeiras e leais?',
      keywords: ['amizades', 'fazer amigos', 'leais'],
      answer: 'Sê tu primeiro o amigo leal que desejas encontrar: ouve sem julgar, guarda confidências, alegra-te com as vitórias dos outros e aproxima-te de pessoas que amam a verdade e respeitam a Jeová.',
      scriptures: ['João 15:13-15', 'Mateus 7:12']
    },
    {
      question: 'E quando me sinto rejeitado até por quem deveria me apoiar?',
      keywords: ['rejeitad', 'deveria apoiar', 'decepc'],
      answer: 'Na minha própria cidade de Nazaré, aqueles que me viram crescer me rejeitaram e quiseram me lançar de um precipício. A rejeição humana dói, mas nunca define o teu valor aos olhos de meu Pai — Ele conhece e acolhe quem é rejeitado injustamente.',
      scriptures: ['Lucas 4:24-30', 'Mateus 10:29-31']
    },
    {
      question: 'O que fazer nos fins de semana ou noites em que a solidão aperta mais?',
      keywords: ['fim de semana', 'noite sozinho', 'quando aperta'],
      answer: 'Prepara um pequeno plano com propósito: lê um capítulo dos Evangelhos, conversa com Jeová como um amigo próximo, manda uma mensagem gentil para alguém que também pode estar solitário e sai ao ar livre para contemplar a criação.',
      scriptures: ['Mateus 25:35-40', 'Marcos 1:35']
    }
  ],
  amor: [
    {
      question: 'Como amar alguém que me trata com desprezo ou injustiça?',
      keywords: ['desprezo', 'me trata mal', 'inimigo'],
      answer: 'Amar os inimigos não é fingir afinidade nem aceitar maltratos. Significa recusar a vingança, responder com serenidade e orar para que Deus toque o coração daquela pessoa. Assim te tornas semelhante ao meu Pai, que faz o sol nascer sobre bons e maus.',
      scriptures: ['Mateus 5:43-45', 'Lucas 6:27, 28']
    },
    {
      question: 'O que é mais importante: falar palavras bonitas ou mostrar amor em ações?',
      keywords: ['palavras', 'acoes', 'pratica'],
      answer: 'Na parábola do bom samaritano, as ações falaram mais alto do que qualquer discurso religioso. O amor autêntico nota quem está caído à beira do caminho e estende a mão de verdade.',
      scriptures: ['Lucas 10:30-37', 'João 13:34, 35']
    },
    {
      question: 'Posso dizer "não" e ainda assim agir com amor?',
      keywords: ['dizer nao', 'limites', 'ainda amar'],
      answer: 'Sim! Até eu recusei pedidos que não estavam em harmonia com a vontade de meu Pai, e disse claramente quando algo precisava de correção. Amor maduro é bondoso, mas também honesto e firme no que é justo.',
      scriptures: ['Mateus 5:37', 'Marcos 1:37, 38']
    },
    {
      question: 'Como manter o amor vivo quando estou cansado demais?',
      keywords: ['cansado de amar', 'esgotado', 'sem energia'],
      answer: 'Ninguém consegue encher o copo dos outros com o próprio cântaro vazio. Retira-te como eu fazia para descansar, orar e renovar as forças junto ao Pai — então voltarás a servir com leveza e verdade.',
      scriptures: ['Marcos 6:31', 'Mateus 11:28-30']
    }
  ],
  proposito: [
    {
      question: 'Como descobrir o que Jeová realmente espera de mim nesta fase da vida?',
      keywords: ['esta fase', 'o que jeova espera', 'descobrir'],
      answer: 'Não precisas enxergar todos os próximos dez anos de uma vez. Começa sendo fiel no que já sabes hoje: ama a Deus, trata as pessoas com bondade e aprende as Escrituras com regularidade. À medida que caminhas, o Pai ilumina o próximo passo.',
      scriptures: ['João 17:3', 'Lucas 16:10']
    },
    {
      question: 'Sinto que minha vida comum não tem nada de especial — isso importa?',
      keywords: ['vida comum', 'nada especial', 'pequeno'],
      answer: 'Durante trinta anos vivi como um carpinteiro simples em Nazaré antes mesmo de iniciar o ministério público. Diante de Jeová, nenhum trabalho honesto nem cuidado silencioso com a família é pequeno.',
      scriptures: ['Marcos 6:3', 'Mateus 25:21']
    },
    {
      question: 'Qual é a diferença entre buscar sucesso humano e viver com propósito?',
      keywords: ['sucesso', 'fama', 'carreira'],
      answer: 'Sucesso humano mede o quanto acumulas e quantos te aplaudem; propósito divino mede o quanto amas, serves e honras ao Pai. O primeiro passa rápido; o segundo ecoa por toda a eternidade.',
      scriptures: ['Mateus 16:26', 'Mateus 20:26-28']
    },
    {
      question: 'E se eu sentir que perdi tempo demais no passado?',
      keywords: ['perdi tempo', 'tarde demais', 'idade'],
      answer: 'Na parábola dos trabalhadores da vinha, até os que chegaram na última hora receberam recompensa justa. Nunca é tarde para escolher o bem e caminhar com Jeová de coração sincero.',
      scriptures: ['Mateus 20:1-16']
    }
  ],
  mandamento: [
    {
      question: 'Por que amar a Deus vem antes de amar o próximo?',
      keywords: ['antes', 'ordem', 'primeiro'],
      answer: 'Porque o amor humano sozinho se cansa quando não é retribuído. Quando amas primeiro a Jeová — a fonte do amor leal — Ele enche o teu coração com paciência e bondade para amar até quem é difícil.',
      scriptures: ['Marcos 12:29-31', 'Mateus 22:37-40']
    },
    {
      question: 'Como saber se estou amando a Deus "de toda a mente"?',
      keywords: ['toda a mente', 'entendimento', 'estudar'],
      answer: 'Envolve encher os pensamentos com a verdade das Escrituras, questionar mentiras que ferem a tua consciência e alinhar decisões racionais com os princípios do Criador.',
      scriptures: ['Mateus 22:37', 'João 17:17']
    },
    {
      question: 'Respeitar os mandamentos tira a minha liberdade?',
      keywords: ['tira liberdade', 'prisao', 'regras'],
      answer: 'Pelo contrário: "Conhecereis a verdade, e a verdade vos libertará". Os mandamentos de meu Pai são como cercas de proteção junto a um penhasco — existem para te guardar da dor, nunca para te oprimir.',
      scriptures: ['João 8:31, 32', 'Mateus 11:30']
    },
    {
      question: 'Qual é o jeito mais simples de praticar a Regra de Ouro hoje?',
      keywords: ['regra de ouro', 'praticar hoje'],
      answer: 'Escolhe um gesto concreto que gostarias de receber — uma mensagem gentil, paciência no trânsito, justiça numa conversa — e toma a iniciativa de oferecê-lo primeiro.',
      scriptures: ['Mateus 7:12', 'Lucas 6:31']
    }
  ],
  estaca: [
    {
      question: 'Por que a Bíblia fala em "madeiro" ou "estaca de execução" e não em cruz?',
      keywords: ['por que madeiro', 'cruz ou estaca', 'lei mosaica'],
      answer: 'Nos dias em que vivi na terra, os apóstolos Pedro e Paulo repetiram várias vezes que fui pendurado num "madeiro" (Atos 5:30; Gálatas 3:13; 1 Pedro 2:24), em cumprimento direto de Deuteronômio 21:22, 23. A palavra grega original *stauros* indica um poste ou estaca ereta de execução.',
      scriptures: ['Atos 5:30', 'Gálatas 3:13', '1 Pedro 2:24', 'Deuteronômio 21:22, 23']
    },
    {
      question: 'Como o teu sacrifício paga o resgate pela humanidade?',
      keywords: ['resgate', 'como funciona', 'preco'],
      answer: 'Um homem perfeito (Adão) perdeu a vida perfeita para os seus descendentes. Eu vim como o "último Adão", igualmente perfeito, e entreguei voluntariamente a minha vida como preço correspondente para libertar todos os que exercem fé.',
      scriptures: ['Mateus 20:28', 'João 3:16', '1 Coríntios 15:45']
    },
    {
      question: 'Por que o Pai não poupou o teu sofrimento no Getsêmani?',
      keywords: ['nao poupou', 'getsemani', 'calice'],
      answer: 'Porque a salvação da humanidade e a vindicação do nome sagrado de Jeová dependiam de um homem perfeito permanecer leal até o fim. Eu aceitei aquele cálice por amor ao Pai e por amor a ti.',
      scriptures: ['Mateus 26:39', 'João 10:17, 18']
    },
    {
      question: 'Que atitude devo ter em gratidão ao teu sacrifício?',
      keywords: ['gratidao', 'como agradecer', 'memorial'],
      answer: 'Recorda o significado da minha morte com reverência e vive uma vida de amor, perdão e fidelidade ao meu Pai. Quem valoriza o resgate procura honrar o nome de Jeová cada dia.',
      scriptures: ['Lucas 22:19', 'João 14:15']
    }
  ],
  convite: [
    {
      question: 'O que significa exatamente "tomar sobre si o teu jugo"?',
      keywords: ['o que significa jugo', 'meu jugo'],
      answer: 'Um jugo une dois bois para puxarem juntos a mesma carga com menos esforço. Tomar o meu jugo significa caminhar lado a lado comigo, aceitando a direção suave de meu Pai em vez de puxar sozinho o peso das tradições humanas.',
      scriptures: ['Mateus 11:29, 30']
    },
    {
      question: 'Por que tantas pessoas sentem a fé como um fardo pesado hoje?',
      keywords: ['fardo pesado', 'religiao pesada', 'cansativa'],
      answer: 'Porque homens muitas vezes acrescentam regras rígidas e exigências sem misericórdia que Deus nunca pediu. O meu caminho não esmaga a alma cansada; ele restaura e dá paz verdadeira.',
      scriptures: ['Mateus 23:4', 'Mateus 11:28']
    },
    {
      question: 'Como saber quando estou tentando carregar tudo sozinho?',
      keywords: ['carregar sozinho', 'controle'],
      answer: 'Quando a irritação aumenta, o sono some e sentes que tudo vai ruir se soltares por um minuto. Essa é a hora exata de parar, orar e lembrar que o mundo está nas mãos de Jeová — não nos teus ombros.',
      scriptures: ['Mateus 6:25-34']
    },
    {
      question: 'Qual é o primeiro passo para encontrar descanso real hoje?',
      keywords: ['primeiro passo', 'descanso hoje'],
      answer: 'Aproximar-se de mim com sinceridade, abrir os Evangelhos por alguns minutos e entregar em oração aquilo que mais te pesa. Descanso verdadeiro começa na paz de quem sabe que é amado pelo Pai.',
      scriptures: ['João 14:27', 'Mateus 11:28']
    }
  ],
  doenca: [
    {
      question: 'Por que Deus não cura automaticamente todas as doenças hoje?',
      keywords: ['nao cura hoje', 'milagre', 'automatic'],
      answer: 'Os milagres de cura do primeiro século serviram como provas visíveis de que o Reino de Deus tem poder real sobre a enfermidade. A cura permanente e mundial virá no tempo designado sob o governo pleno desse Reino.',
      scriptures: ['Lucas 4:40, 41', 'Isaías 33:24']
    },
    {
      question: 'É certo procurar médicos e tratamentos humanos?',
      keywords: ['medicos', 'remedios', 'tratamento'],
      answer: 'Sim! Eu mesmo reconheci que "os que estão doentes precisam de médico". Cuidar do corpo com sabedoria e buscar ajuda médica confiável honra o dom da vida que Jeová te deu.',
      scriptures: ['Mateus 9:12', 'Lucas 5:31']
    },
    {
      question: 'Como manter o ânimo durante um tratamento longo?',
      keywords: ['tratamento longo', 'animo', 'cansaço fisico'],
      answer: 'Vive um dia de cada vez, celebra cada pequena melhora, aceita ajuda de familiares e amigos sem vergonha e alimenta a mente com a certeza de que a fraqueza atual não é para sempre.',
      scriptures: ['Mateus 6:34', 'Apocalipse 21:4']
    },
    {
      question: 'Como consolar um ente querido que está muito doente?',
      keywords: ['consolar', 'ente querido', 'acompanhante'],
      answer: 'Muitas vezes a melhor ajuda é a presença calma: segura a mão, ouve sem pressa, oferece ajuda prática nas tarefas da casa e ora com ternura ao lado da pessoa.',
      scriptures: ['Mateus 25:36', 'Marcos 1:41']
    }
  ],
  esperanca: [
    {
      question: 'Como ter esperança se as notícias do mundo só pioram?',
      keywords: ['noticias', 'so pioram', 'pessimism'],
      answer: 'As notícias contam os sintomas do mundo atual; as Escrituras contam o desfecho garantido por Jeová. Não te desconectes da realidade, mas nunca entregues o governo da tua paz ao medo.',
      scriptures: ['Lucas 21:28', 'João 16:33']
    },
    {
      question: 'Como será um dia comum na Terra restaurada?',
      keywords: ['dia comum', 'terra restaurada', 'novo mundo'],
      answer: 'Pensa em casas cheias de paz, famílias reunidas sem medo da morte, terra fértil sem fome, saúde perfeita e amizade sincera com o Criador e com o próximo.',
      scriptures: ['Mateus 5:5', 'Salmo 37:11, 29', 'Apocalipse 21:3, 4']
    },
    {
      question: 'Essa esperança realmente ajuda a suportar os problemas de hoje?',
      keywords: ['ajuda hoje', 'pratica'],
      answer: 'Sim — assim como a luz do farol guia a barca no meio da neblina. Saber que a dor tem fim dá forças para perseverar com mansidão e bondade.',
      scriptures: ['João 14:1-3', 'Mateus 12:21']
    },
    {
      question: 'Como compartilhar esperança com alguém sem parecer insistente?',
      keywords: ['compartilhar', 'sem insistir', 'falar com outros'],
      answer: 'Ouve primeiro a dor da pessoa com respeito. Depois partilha brevemente uma promessa bíblica que te dá paz, deixando o teu próprio exemplo calmo confirmar as tuas palavras.',
      scriptures: ['Mateus 5:16', 'Mateus 10:12, 13']
    }
  ],
  humildade: [
    {
      question: 'Humildade significa aceitar ser pisado pelos outros?',
      keywords: ['ser pisado', 'submissao cega', 'fraqueza'],
      answer: 'De modo algum! Eu era manso e humilde de coração, mas também tive firmeza absoluta para defender a verdade e expulsar a injustiça do templo. Humildade é força sob controle, não fraqueza.',
      scriptures: ['Mateus 11:29', 'João 2:14-17']
    },
    {
      question: 'Como parar de me comparar com o sucesso dos outros?',
      keywords: ['parar de comparar', 'inveja', 'redes'],
      answer: 'Cada pessoa recebe talentos diferentes na parábola dos talentos — e o mestre elogiou igualmente quem trabalhou bem com cinco e quem trabalhou bem com dois. Foca na tua própria fidelidade.',
      scriptures: ['Mateus 25:14-23']
    },
    {
      question: 'Por que o orgulho atrapalha tanto a amizade com Deus?',
      keywords: ['orgulho atrapalha', 'soberba'],
      answer: 'Porque o coração orgulhoso acredita que não precisa aprender nem pedir perdão. Já o coração humilde abre a porta para a misericórdia, a sabedoria e o crescimento real.',
      scriptures: ['Lucas 18:10-14', 'Mateus 18:3, 4']
    },
    {
      question: 'Que exercício simples cultiva humildade toda semana?',
      keywords: ['exercicio', 'cultivar'],
      answer: 'Faz um ato de bondade sem contar para ninguém, reconhece abertamente um erro quando acontecer e pergunta a alguém de confiança onde podes melhorar.',
      scriptures: ['Mateus 6:1-4', 'Mateus 23:12']
    }
  ],
  batismo: [
    {
      question: 'Preciso ser perfeito para me dedicar a Deus e me batizar?',
      keywords: ['ser perfeito', 'ainda erro'],
      answer: 'Nenhum dos meus doze apóstolos era perfeito quando me seguiu. Deus pede coração sincero, arrependimento verdadeiro e disposição de aprender — a maturidade cresce ao longo da caminhada.',
      scriptures: ['Mateus 28:19, 20', 'Lucas 5:32']
    },
    {
      question: 'Por que foste batizado se nunca pecaste?',
      keywords: ['por que foste', 'nunca pecaste'],
      answer: 'Fui batizado no Jordão para me apresentar publicamente pronto para cumprir toda a vontade do meu Pai Jeová e deixar um exemplo claro para todos os meus seguidores.',
      scriptures: ['Mateus 3:13-17']
    },
    {
      question: 'O que muda no dia a dia depois de assumir esse compromisso?',
      keywords: ['o que muda', 'dia a dia depois'],
      answer: 'As tuas prioridades ganham clareza: o egoísmo dá lugar ao serviço, o medo dá lugar à confiança em Jeová e as tuas decisões diárias passam a refletir lealdade ao Pai.',
      scriptures: ['Mateus 16:24', 'João 14:21']
    },
    {
      question: 'Como me preparar com calma para essa decisão?',
      keywords: ['preparar', 'com calma'],
      answer: 'Estuda os Evangelhos regularmente, ora a Jeová com sinceridade todos os dias e analisa com calma o que significa amar a Deus e ao próximo acima de tudo.',
      scriptures: ['Lucas 14:28', 'João 17:3']
    }
  ],
  juizo: [
    {
      question: 'Não julgar significa nunca poder apontar algo errado?',
      keywords: ['nunca apontar', 'corrigir'],
      answer: 'Eu ensinei a remover primeiro a trave do próprio olho — não para ignorar o erro, mas para ajudar o irmão com brandura e humildade, em vez de condená-lo com superioridade.',
      scriptures: ['Mateus 7:1-5', 'João 7:24']
    },
    {
      question: 'Como lidar quando sou alvo de fofoca ou julgamento injusto?',
      keywords: ['alvo de fofoca', 'julgado injustamente'],
      answer: 'Não entres no jogo da retaliação. Disseram mentiras até sobre mim, chamando-me de glutão e beberrão. Mantém a consciência limpa e deixa a tua conduta íntegra responder por si mesma.',
      scriptures: ['Mateus 11:19', 'Mateus 5:11, 12']
    },
    {
      question: 'Por que temos tanta facilidade de criticar os defeitos dos outros?',
      keywords: ['facilidade', 'defeitos'],
      answer: 'Porque olhar o erro alheio desvia a atenção dos nossos próprios ajustes. Quando praticamos misericórdia, reconhecemos o quanto nós mesmos precisamos da paciência de Jeová.',
      scriptures: ['Lucas 6:36-38', 'Mateus 5:7']
    },
    {
      question: 'Como transformar uma conversa de crítica em algo construtivo?',
      keywords: ['construtiv', 'mudar a conversa'],
      answer: 'Muda a pergunta de "o que essa pessoa fez de errado?" para "como posso orar por ela ou ajudá-la a melhorar?". O bem sempre vence o mal pela sabedoria.',
      scriptures: ['Mateus 18:15', 'Lucas 6:31']
    }
  ]
};
