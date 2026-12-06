// src/data/biblicalTheaterScenes.ts
// Cenas Bíblicas ao Vivo para o módulo "Teatro Bíblico Ao Vivo"

import type { SoundscapeId } from '../services/contemplativeAudioService';

export interface TheaterOpeningLine {
  personaId: string;
  text: string;
  scriptures: string[];
}

export interface BiblicalTheaterScene {
  id: string;
  title: string;
  eraLabel: string;
  location: string;
  scriptureRef: string;
  icon: string;
  soundscapeId: SoundscapeId;
  summary: string;
  castIds: string[];
  openingLines: TheaterOpeningLine[];
  observerPrompts: string[];
}

export const BIBLICAL_THEATER_SCENES: BiblicalTheaterScene[] = [
  {
    id: 'tempestade_galileia',
    title: 'A Tempestade no Mar da Galileia',
    eraLabel: 'Ministério na Galileia',
    location: 'Barco no Mar da Galileia',
    scriptureRef: 'Marcos 4:35-41',
    icon: '🌊',
    soundscapeId: 'galilee_waters',
    summary: 'As ondas cobrem o barco à noite enquanto Jesus dorme na popa. Os discípulos acordam-no em pânico.',
    castIds: ['pedro', 'joao_apostolo', 'jesus_cristo'],
    openingLines: [
      {
        personaId: 'pedro',
        text: 'As ondas estão a encher o barco depressa! Mesmo sendo pescador desde jovem, nunca vi uma ventania descer assim das colinas. Mestre, não te importas que estejamos a perecer?',
        scriptures: ['Marcos 4:37, 38']
      },
      {
        personaId: 'joao_apostolo',
        text: 'A água gelada bate no rosto e a escuridão é total, mas olha para o Mestre: ele levantou-se com uma calma que não é deste mundo e voltou-se para o vento e para o mar.',
        scriptures: ['Marcos 4:39']
      },
      {
        personaId: 'jesus_cristo',
        text: 'Silêncio! Acalma-te, ó mar! Por que tendes tanto medo? Ainda não tendes fé? Aquele que criou as águas está convosco no barco.',
        scriptures: ['Marcos 4:39, 40']
      }
    ],
    observerPrompts: [
      'Pedro, o que sentiste no instante em que o vento parou por completo?',
      'Jesus, por que esperaste que te acordássemos antes de acalmar a tempestade?',
      'João, o que os outros discípulos disseram uns aos outros depois daquela noite?'
    ]
  },
  {
    id: 'vale_ela_davi',
    title: 'O Vale de Elá Antes do Combate',
    eraLabel: 'Reinado de Saul',
    location: 'Vale de Elá, Judá',
    scriptureRef: '1 Samuel 17:32-47',
    icon: '🛡️',
    soundscapeId: 'harp_david',
    summary: 'O exército de Israel treme há 40 dias diante de Golias. O jovem pastor Davi aproxima-se com uma funda e cinco pedras lisas.',
    castIds: ['saul', 'jonatas', 'davi'],
    openingLines: [
      {
        personaId: 'saul',
        text: 'Olha para aquele gigante filisteu no vale! Tu és apenas um rapaz, Davi, e ele é um guerreiro desde a mocidade. Como poderás sair contra ele sem a minha armadura?',
        scriptures: ['1 Samuel 17:33, 38']
      },
      {
        personaId: 'jonatas',
        text: 'Davi, o meu coração admira a tua coragem, mas o perigo é real. Se não usares a espada do rei, em que confias para descer ao ribeiro?',
        scriptures: ['1 Samuel 17:40']
      },
      {
        personaId: 'davi',
        text: 'A armadura pesa demais e não estou acostumado a ela. Jeová, que me livrou das garras do leão e do urso no campo, também me livrará da mão deste filisteu. A batalha pertence a Jeová!',
        scriptures: ['1 Samuel 17:37, 45, 47']
      }
    ],
    observerPrompts: [
      'Davi, sentiste algum medo quando viste a estatura de Golias de perto?',
      'Jónatas, o que nasceu no teu coração ao ver a fé de Davi naquele dia?',
      'Saul, o que pensaste quando viste Davi recusar a tua armadura real?'
    ]
  },
  {
    id: 'cova_leoes_daniel',
    title: 'A Noite na Cova dos Leões',
    eraLabel: 'Exílio em Babilónia',
    location: 'Babilónia',
    scriptureRef: 'Daniel 6:16-23',
    icon: '🦁',
    soundscapeId: 'olive_mount_night',
    summary: 'Por se recusar a parar de orar a Jeová, Daniel é lançado na cova dos leões. Na escuridão, um anjo é enviado para protegê-lo.',
    castIds: ['daniel', 'anjo_gabriel'],
    openingLines: [
      {
        personaId: 'daniel',
        text: 'A pedra foi rolada sobre a abertura da cova. Cá em baixo faz frio e ouço a respiração pesada dos leões na escuridão, mas o meu coração está em paz porque não neguei a oração ao meu Deus.',
        scriptures: ['Daniel 6:10, 17']
      },
      {
        personaId: 'anjo_gabriel',
        text: 'Não temas, Daniel, homem muito precioso aos olhos de Jeová. O Deus a quem serves continuamente enviou-me agora para fechar a boca dos leões, para que não te façam mal algum.',
        scriptures: ['Daniel 6:22; 10:11']
      }
    ],
    observerPrompts: [
      'Daniel, como conseguiste manter a calma quando a pedra fechou a cova?',
      'Anjo de Deus, como foi cumprir essa missão em defesa de um servo fiel?',
      'Daniel, o que disseste ao rei quando ele te chamou ao amanhecer?'
    ]
  },
  {
    id: 'coragem_ester',
    title: 'O Decreto na Pérsia: "Se Perecer, Pereci"',
    eraLabel: 'Império Persa',
    location: 'Palácio de Susã',
    scriptureRef: 'Ester 4:13-16',
    icon: '🌸',
    soundscapeId: 'harp_david',
    summary: 'Um decreto ameaça destruir todo o povo judeu. Mardoqueu envia uma mensagem urgente à rainha Ester para que interceda perante o rei.',
    castIds: ['mardoqueu', 'ester'],
    openingLines: [
      {
        personaId: 'mardoqueu',
        text: 'Ester, não penses que dentro da casa do rei escaparás mais do que os outros judeus. Quem sabe se não foi precisamente para um tempo como este que alcançaste a dignidade real?',
        scriptures: ['Ester 4:13, 14']
      },
      {
        personaId: 'ester',
        text: 'Reúne todos os judeus que se acham em Susã e jejuai por mim durante três dias. Eu e as minhas moças também jejuaremos. Depois, irei falar com o rei, ainda que seja contra a lei; e se perecer, pereci.',
        scriptures: ['Ester 4:16']
      }
    ],
    observerPrompts: [
      'Ester, o que sentiste ao dar o primeiro passo no pátio interior do rei?',
      'Mardoqueu, de onde vinha a tua certeza de que o livramento surgiria?',
      'Como o jejum e a oração prepararam o vosso coração antes de agir?'
    ]
  },
  {
    id: 'sermao_monte',
    title: 'O Sermão no Monte das Bem-Aventuranças',
    eraLabel: 'Ministério na Galileia',
    location: 'Encosta junto ao Mar da Galileia',
    scriptureRef: 'Mateus 5:1-16',
    icon: '⛰️',
    soundscapeId: 'olive_mount_night',
    summary: 'Multidões sobem a encosta verdejante para ouvir Jesus ensinar quem são os verdadeiramente felizes aos olhos de Deus.',
    castIds: ['mateus_apostolo', 'pedro', 'jesus_cristo'],
    openingLines: [
      {
        personaId: 'mateus_apostolo',
        text: 'Subiram pessoas da Galileia, de Jerusalém e até de além do Jordão. Toda a encosta ficou em silêncio quando Jesus se sentou e abriu a boca para ensinar.',
        scriptures: ['Mateus 4:25; 5:1, 2']
      },
      {
        personaId: 'jesus_cristo',
        text: 'Felizes os que têm consciência da sua necessidade espiritual, porque a eles pertence o Reino dos céus. Felizes os de temperamento brando, porque herdarão a terra.',
        scriptures: ['Mateus 5:3, 5']
      },
      {
        personaId: 'pedro',
        text: 'Nunca tínhamos ouvido ninguém ensinar com tanta simplicidade e autoridade! Ele não falava como os escribas, mas falava direto ao coração.',
        scriptures: ['Mateus 7:28, 29']
      }
    ],
    observerPrompts: [
      'Jesus, o que significa ter "consciência da nossa necessidade espiritual" hoje?',
      'Mateus, qual frase daquele sermão mais tocou a tua própria vida?',
      'Pedro, como foi ouvir Jesus dizer que os mansos herdarão a terra?'
    ]
  },
  {
    id: 'muralhas_jerico',
    title: 'Diante das Muralhas de Jericó',
    eraLabel: 'Entrada em Canaã',
    location: 'Planícies de Jericó',
    scriptureRef: 'Josué 2:1-14; 6:1-20',
    icon: '🏰',
    soundscapeId: 'eden_sanctuary',
    summary: 'Israel acampa diante da cidade fortificada de Jericó. Josué confia na promessa de Deus e Raabe pendura o cordão escarlate na janela.',
    castIds: ['raabe', 'josue'],
    openingLines: [
      {
        personaId: 'raabe',
        text: 'Aqui dentro da cidade todos tremem desde que ouvimos como Jeová secou as águas do Mar Vermelho diante de vós. Pendurei o cordão escarlate na minha janela, crendo que Jeová é Deus em cima nos céus e em baixo na terra.',
        scriptures: ['Josué 2:10, 11, 18']
      },
      {
        personaId: 'josue',
        text: 'A ordem de Jeová não é atacar com aríetes, mas marchar em silêncio ao redor da cidade uma vez por dia, e sete vezes no sétimo dia. Quando as trombetas soarem, todo o povo gritará, e a muralha cairá!',
        scriptures: ['Josué 6:3-5, 20']
      }
    ],
    observerPrompts: [
      'Raabe, o que te deu coragem para proteger os espias israelitas na tua casa?',
      'Josué, o que sentiste ao ver a muralha ruir depois de obedecer em silêncio?',
      'Como a fé de vocês dois mostra que Deus aceita quem confia nele?'
    ]
  }
];
