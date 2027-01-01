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
