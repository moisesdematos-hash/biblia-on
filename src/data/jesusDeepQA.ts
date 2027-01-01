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
  ]
};
