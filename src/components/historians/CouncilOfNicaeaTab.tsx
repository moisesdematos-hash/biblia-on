// src/components/historians/CouncilOfNicaeaTab.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  Landmark,
  Users,
  Scale,
  BookOpen,
  Calendar,
  AlertCircle,
  CheckCircle2,
  ScrollText,
  MessageSquare,
  Send,
  RotateCcw
} from 'lucide-react';
import { askAncientFigureWithAI } from '../../services/historianAIService';

interface NicaeaSection {
  id: 'contexto' | 'protagonistas' | 'dialogo' | 'decisoes' | 'mitos';
  label: string;
}

const SECTIONS: NicaeaSection[] = [
  { id: 'contexto', label: '1. Contexto (325 EC)' },
  { id: 'protagonistas', label: '2. Protagonistas' },
  { id: 'dialogo', label: '3. Conversar com Protagonistas' },
  { id: 'decisoes', label: '4. Decisões do Concílio' },
  { id: 'mitos', label: '5. Factos vs Mitos' }
];

interface NicaeaProtagonist {
  id: string;
  name: string;
  role: string;
  badge: string;
  avatar: string;
  summary: string;
  greeting: string;
  suggestedQuestions: string[];
  topics: { keywords: string[]; answer: string; source: string }[];
  fallback: string;
}

const NICAEA_PROTAGONISTS: NicaeaProtagonist[] = [
  {
    id: 'constantino',
    name: 'Constantino I (Imperador)',
    role: 'Convocador e Árbitro Político',
    badge: 'Poder Imperial',
    avatar: '👑',
    summary:
      'Não era teólogo, mas desejava unidade administrativa no império. Sugeriu ou endossou a inclusão da palavra grega "homoousios" ("da mesma substância") para encerrar a divisão.',
    greeting:
      'Entro no salão imperial de Niceia vestido de púrpura e ouro. Como Augusto de todo o Império Romano, convoquei os bispos de Oriente e Ocidente porque a discórdia religiosa ameaça a paz do Estado. O que queres perguntar ao imperador sobre este concílio?',
    suggestedQuestions: [
      'Por que convocaste este concílio se ainda não foste batizado?',
      'Por que apoiaste o termo "homoousios" no credo?',
      'O que fizeste aos bispos que recusaram assinar?'
    ],
    topics: [
      {
        keywords: ['batizado', 'batismo', 'convocaste', 'motivo', 'politica', 'imperio'],
        answer:
          'Embora ainda adie o meu batismo (como muitos governantes fazem até ao fim da vida), considero-me um "bispo das coisas externas" da Igreja. A divisão entre Alexandre e Ário incendiava o Egito e o Oriente; um império dividido espiritualmente não pode permanecer unido politicamente.',
        source: 'Eusébio, Vida de Constantino 3.12; 4.24'
      },
      {
        keywords: ['homoousios', 'substancia', 'credo', 'palavra'],
        answer:
          'Quando os bispos não chegavam a um acordo com expressões apenas bíblicas — pois ambos os lados citavam versículos diferentes — propus ou apoiei a inclusão do termo grego "homoousios" (da mesma substância), sugerido pelo meu conselheiro Ósio de Córdoba, para fechar qualquer brecha e obrigar todos a subscrever uma única fórmula.',
        source: 'Eusébio, Carta à Igreja de Cesareia (325 EC)'
      },
      {
        keywords: ['exilio', 'assinar', 'recusaram', 'castigo', 'ario'],
        answer:
          'Como imperador, transformei a decisão do concílio em decreto civil: Ário e os dois bispos líbios que recusaram assinar (Teonas e Segundo) foram exilados para a Ilíria, e ordenei que os escritos de Ário fossem queimados para restaurar a concórdia pública.',
        source: 'Édito de Constantino contra os Arianos (325 EC)'
      }
    ],
    fallback:
      'Em Niceia procurei sobretudo a paz e a unidade do Império Romano. Pergunta-me sobre o meu papel como imperador, o motivo do concílio, o termo "homoousios" ou o exílio dos dissidentes.'
  },
  {
    id: 'ario',
    name: 'Ário de Alexandria',
    role: 'Presbítero (~256–336 EC)',
    badge: 'Posição Subordinacionista',
    avatar: '📜',
    summary:
      'Argumentava que só o Pai é eterno e sem princípio, e que o Filho foi criado por Deus antes dos tempos ("houve um tempo em que Ele não existia"). Foi condenado e exilado após o concílio.',
    greeting:
      'Sou Ário, presbítero da igreja de Baucalis em Alexandria. Defendi publicamente que só existe um Deus não gerado e sem princípio — o Pai — e que o Filho teve um começo antes de todas as eras. Queres ouvir os meus argumentos e o que enfrentei em Niceia?',
    suggestedQuestions: [
      'Por que defendeste que o Filho teve um princípio?',
      'O que pensas da palavra "homoousios"?',
      'Como reagiste quando foste condenado em Niceia?'
    ],
    topics: [
      {
        keywords: ['principio', 'criado', 'filho', 'pai', 'eterno', 'argumento'],
        answer:
          'A minha posição baseava-se no monoteísmo estrito: se o Pai gerou o Filho, então Aquele que foi gerado teve um começo de existência; logo, só o Pai é verdadeiramente incriado e eterno, e o próprio Jesus disse: "O Pai é maior do que eu" (João 14:28) e Provérbios 8:22 fala da Sabedoria como princípio dos Seus caminhos.',
        source: 'Carta de Ário a Eusébio de Nicomédia; Thalia'
      },
      {
        keywords: ['homoousios', 'substancia', 'filosofia', 'palavra'],
        answer:
          'Rejeitei "homoousios" porque essa palavra não aparece em nenhuma página das Escrituras! Além disso, parecia-me materialista, como se a substância divina pudesse ser dividida em duas partes ou confundir o Pai e o Filho numa só pessoa.',
        source: 'Atanásio, De Synodis; Sócrates, História Eclesiástica 1.6'
      },
      {
        keywords: ['condenado', 'exilio', 'reagiste', 'depois'],
        answer:
          'Fui exilado para a Ilíria após o concílio e os meus escritos foram queimados por decreto imperial. Contudo, poucos anos depois, o próprio Constantino reviu a minha causa e permitiu o meu regresso antes da minha morte súbita em Constantinopla em 336 EC.',
        source: 'Sócrates Escolástico, História Eclesiástica 1.37–38'
      }
    ],
    fallback:
      'Em Alexandria e em Niceia defendi a unicidade absoluta de Deus Pai como único não gerado. Pergunta-me sobre os meus argumentos bíblicos, a minha oposição ao termo "homoousios" ou o meu exílio.'
  },
  {
    id: 'atanasio',
    name: 'Atanásio de Alexandria',
    role: 'Diácono & Defensor Niceno',
    badge: 'Partido Niceno',
    avatar: '🛡️',
    summary:
      'Jovem diácono e secretário do bispo Alexandre em Niceia. Tornou-se o mais firme defensor do Credo Niceno nas décadas seguintes, enfrentando cinco exílios.',
    greeting:
      'Sou Atanásio, ainda jovem diácono ao lado do meu bispo Alexandre aqui em Niceia. Embora não tenha voto oficial como bispo, ajudei a formular os argumentos contra Ário. O que desejas perguntar sobre a defesa do Credo Niceno?',
    suggestedQuestions: [
      'Por que insististe no termo não bíblico "homoousios"?',
      'Por que achavas perigosa a doutrina de Ário?',
      'O concílio encerrou o debate logo em 325 EC?'
    ],
    topics: [
      {
        keywords: ['homoousios', 'palavra', 'nao biblica', 'termo'],
        answer:
          'Tentámos primeiro usar apenas expressões bíblicas, mas os partidários de Ário aceitavam todas elas dando-lhes outro sentido! Por isso adotámos "homoousios" ("da mesma substância") como uma cerca linguística clara para afirmar que o Filho não é uma criatura feita do nada, mas partilha da natureza divina do Pai.',
        source: 'Atanásio, De Decretis Nicaenae Synodi 19–21'
      },
      {
        keywords: ['ario', 'perigosa', 'doutrina', 'salvacao'],
        answer:
          'Para nós, a questão era soteriológica: se o Filho fosse apenas uma criatura mutável, argumentávamos que Ele não poderia unir plenamente a humanidade a Deus nem ser objeto da mesma adoração prestada ao Pai.',
        source: 'Atanásio, Orações contra os Arianos I–II'
      },
      {
        keywords: ['encerrou', 'depois', '325', 'exilio', 'debate'],
        answer:
          'De modo algum! O concílio não trouxe paz imediata: durante mais de cinquenta anos após 325 EC, imperadores seguintes apoiaram fórmulas arianas ou semi-arianas, e eu próprio fui exilado cinco vezes antes do Concílio de Constantinopla em 381 EC.',
        source: 'História da Controvérsia Ariana (325–381 EC)'
      }
    ],
    fallback:
      'Acompanhei o bispo Alexandre em Niceia e dediquei toda a minha vida a defender a fórmula nicena. Pergunta-me por que usámos "homoousios" ou o que aconteceu nas décadas seguintes a 325 EC.'
  },
  {
    id: 'alexandre',
    name: 'Alexandre de Alexandria',
    role: 'Bispo de Alexandria',
    badge: 'Líder Antiariano',
    avatar: '⛪',
    summary:
      'Bispo que excomungou Ário num sínodo local no Egito antes de 325 EC e liderou a acusação teológica contra o arianismo no Concílio de Niceia.',
    greeting:
      'Paz da parte do bispo Alexandre de Alexandria. Foi na minha diocese que este grande debate começou por volta de 318 EC, levando-me a convocar o sínodo egípcio antes de virmos para Niceia. Que parte desta controvérsia queres esclarecer?',
    suggestedQuestions: [
      'Como começou a disputa contigo e com Ário em Alexandria?',
      'Qual era a tua relação com o jovem Atanásio?'
    ],
    topics: [
      {
        keywords: ['comecou', 'disputa', 'alexandria', 'sinodo', '318'],
        answer:
          'Por volta de 318 EC, num discurso ao clero de Alexandria sobre a unidade de Deus, Ário acusou-me de sabelianismo e começou a ensinar publicamente que o Filho teve um princípio. Quando se recusou a retratar-se, convoquei cerca de cem bispos do Egito e Líbia e depus Ário do presbiterado.',
        source: 'Carta Encíclica de Alexandre de Alexandria (c. 324 EC)'
      },
      {
        keywords: ['atanasio', 'sucessor', 'jovem'],
        answer:
          'Atanásio serviu-me como secretário e diácono fiel em Niceia. Antes de morrer em 328 EC, indiquei-o para me suceder na sé de Alexandria, sabendo que a luta teológica estava apenas no início.',
        source: 'Sócrates, História Eclesiástica 1.15'
      }
    ],
    fallback:
      'Como bispo de Alexandria, iniciei o processo sinodal contra Ário antes de Constantino convocar Niceia. Pergunta-me como começou a disputa no Egito ou sobre Atanásio.'
  },
  {
    id: 'eusebio_niceia',
    name: 'Eusébio de Cesareia',
    role: 'Historiador & Bispo Conciliador',
    badge: 'Testemunha Histórica',
    avatar: '📖',
    summary:
      'Apresentou um credo batismal tradicional da Palestina tentando conciliar os lados. Embora hesitasse quanto ao termo não bíblico "homoousios", acabou por assinar por pressão imperial e registou os eventos em carta e na "Vida de Constantino".',
    greeting:
      'Saudações de Eusébio de Cesareia. Sentei-me à direita do imperador Constantino em Niceia e propus o credo antigo da minha igreja da Palestina. Queres saber por que hesitei diante do termo "homoousios" e como testemunhei este concílio?',
    suggestedQuestions: [
      'Por que hesitaste em aceitar a palavra "homoousios"?',
      'Que credo apresentaste aos bispos em Niceia?'
    ],
    topics: [
      {
        keywords: ['hesitaste', 'homoousios', 'palavra', 'aceitar', 'carta'],
        answer:
          'Na carta que escrevi à minha congregação em Cesareia logo após o concílio, expliquei que hesitei inicialmente porque "homoousios" não está nas Escrituras. Só aceitei assinar depois que o próprio imperador garantiu que o termo não implicava divisão física da natureza de Deus.',
        source: 'Carta de Eusébio à Igreja de Cesareia (325 EC)'
      },
      {
        keywords: ['credo', 'cesareia', 'palestina', 'apresentaste'],
        answer:
          'Apresentei o credo batismal que eu próprio aprendera desde a infância em Cesareia — um credo simples, totalmente bíblico. Constantino elogiou-o, mas ordenou que lhe acrescentassem o termo "homoousios" e os anátemas finais contra Ário.',
        source: 'Carta de Eusébio de Cesareia; Vida de Constantino 3.13'
      }
    ],
    fallback:
      'Como historiador presente em Niceia, documentei tanto a magnificência imperial da assembleia quanto as reservas que tive antes de assinar o credo. Pergunta-me sobre o credo de Cesareia ou sobre Constantino.'
  }
];

interface DialogMessage {
  id: string;
  sender: 'user' | 'protagonist';
  text: string;
  source?: string;
}

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function replyFromProtagonist(p: NicaeaProtagonist, question: string): { text: string; source?: string } {
  const nq = normalizeStr(question);
  let best: { score: number; answer: string; source: string } | null = null;
  for (const t of p.topics) {
    let score = 0;
    for (const kw of t.keywords) {
      if (nq.includes(normalizeStr(kw))) score += 1;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: t.answer, source: t.source };
    }
  }
  if (best) return { text: best.answer, source: best.source };
  return { text: p.fallback, source: 'Registos do Concílio de Niceia (325 EC)' };
}

export const CouncilOfNicaeaTab: React.FC<{
  onAskEusebio?: (question: string) => void;
}> = () => {
  const [activeSection, setActiveSection] = useState<NicaeaSection['id']>('contexto');
  const [selectedProtagonist, setSelectedProtagonist] = useState<NicaeaProtagonist>(
    NICAEA_PROTAGONISTS[0]
  );
  const [messagesById, setMessagesById] = useState<Record<string, DialogMessage[]>>(() => {
    const init: Record<string, DialogMessage[]> = {};
    for (const p of NICAEA_PROTAGONISTS) {
      init[p.id] = [
        {
          id: `greet_${p.id}`,
          sender: 'protagonist',
          text: p.greeting,
          source: 'Niceia, 325 EC'
        }
      ];
    }
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('biblia_on_nicaea_chat_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            return { ...init, ...parsed };
          }
        }
      } catch {}
    }
    return init;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('biblia_on_nicaea_chat_v1', JSON.stringify(messagesById));
      } catch {}
    }
  }, [messagesById]);
  const [chatInput, setChatInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const currentChat = messagesById[selectedProtagonist.id] || [];

  useEffect(() => {
    if (activeSection === 'dialogo') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentChat.length, activeSection]);

  const handleSendToProtagonist = async (customText?: string) => {
    const q = (customText ?? chatInput).trim();
    if (!q) return;

    const pSnapshot = selectedProtagonist;
    const pid = pSnapshot.id;
    const userMsg: DialogMessage = { id: `u_${Date.now()}`, sender: 'user', text: q };
    setMessagesById(prev => ({
      ...prev,
      [pid]: [...(prev[pid] || []), userMsg]
    }));
    if (!customText) setChatInput('');

    const localReply = replyFromProtagonist(pSnapshot, q);
    const aiReply = await askAncientFigureWithAI({
      name: pSnapshot.name,
      title: pSnapshot.role,
      era: '325 EC (Primeiro Concílio de Niceia)',
      origin: 'Niceia (Bitínia, Império Romano)',
      biography: pSnapshot.summary,
      works: ['Atas e Cartas do Concílio de Niceia (325 EC)'],
      knownFacts: pSnapshot.topics.map(t => `${t.answer} (${t.source})`),
      userQuestion: q,
      localFallbackText: localReply.text,
      localFallbackSource: localReply.source
    });

    const botMsg: DialogMessage = {
      id: `p_${Date.now() + 1}`,
      sender: 'protagonist',
      text: aiReply.text,
      source: aiReply.sourceRef
    };

    setMessagesById(prev => ({
      ...prev,
      [pid]: [...(prev[pid] || []), botMsg]
    }));
  };

  const openChatWith = (p: NicaeaProtagonist) => {
    setSelectedProtagonist(p);
    setActiveSection('dialogo');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Banner Introdutório */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1E3E62]/70 via-[#0B192C] to-[#0B192C] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-xs font-bold text-[#D4AF37]">
            <Calendar className="w-3.5 h-3.5" />
            <span>Maio – Junho de 325 EC • Niceia (Bitínia)</span>
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            Convocado pelo Imperador Constantino I
          </span>
        </div>

        <h2 className="font-title text-xl sm:text-3xl font-bold text-white">
          O Concílio de Niceia (325 EC)
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          O Primeiro Concílio de Niceia reuniu cerca de 250 a 318 bispos sob a presidência do imperador romano Constantino I para resolver a controvérsia entre Ário e Alexandre de Alexandria, além de uniformizar a data da Páscoa e cânones disciplinares.
        </p>

        {/* Sub-navegação das secções */}
        <div className="flex flex-wrap gap-2 pt-2">
          {SECTIONS.map(sec => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSection === sec.id
                  ? 'bg-[#D4AF37] text-slate-950 shadow-md'
                  : 'bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-[#D4AF37]/50'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Contexto */}
      {activeSection === 'contexto' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <Landmark className="w-4 h-4" />
              <span>De Perseguida a Religião Imperial</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Após o Édito de Milão (313 EC), Constantino procurou usar o cristianismo como cimento político para unificar o Império Romano. Quando a disputa teológica no Egito ameaçou dividir o Oriente, o próprio imperador financiou a viagem dos bispos até Niceia.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <Users className="w-4 h-4" />
              <span>Quem Participou?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              A maioria esmagadora veio das províncias orientais (Egito, Síria, Palestina, Ásia Menor). Do Ocidente vieram pouquíssimos representantes, incluindo Ósio de Córdoba e dois presbíteros enviados pelo bispo Silvestre de Roma.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <ScrollText className="w-4 h-4" />
              <span>O Papel de Constantino</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Embora ainda não fosse batizado em 325 EC (só seria batizado em 337 EC), Constantino abriu os debates, interveio ativamente e transformou as decisões do concílio em lei imperial, impondo o exílio a quem se recusasse a assinar.
            </p>
          </div>
        </div>
      )}

      {/* 2. Protagonistas (com botão para conversar com cada um) */}
      {activeSection === 'protagonistas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NICAEA_PROTAGONISTS.map(p => (
            <div
              key={p.id}
              className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2.5">
                    <span className="text-2xl">{p.avatar}</span>
                    <h3 className="font-title font-bold text-base text-slate-900 dark:text-white">
                      {p.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/30 shrink-0">
                    {p.badge}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#D4AF37]">{p.role}</div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {p.summary}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => openChatWith(p)}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs flex items-center space-x-1.5 cursor-pointer hover:opacity-95"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Conversar com {p.name.split(' (')[0]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Sala de Diálogo com Todos os Protagonistas */}
      {activeSection === 'dialogo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-5">
          {/* Lista de Protagonistas */}
          <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-1">
              Protagonistas de 325 EC ({NICAEA_PROTAGONISTS.length})
            </h3>
            {NICAEA_PROTAGONISTS.map(p => {
              const active = p.id === selectedProtagonist.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProtagonist(p)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center space-x-3 cursor-pointer ${
                    active
                      ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span className="text-2xl shrink-0">{p.avatar}</span>
                  <div className="min-w-0">
                    <div className="font-bold text-xs sm:text-sm truncate">{p.name}</div>
                    <div className="text-[11px] opacity-80 truncate">{p.role}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Chat do Protagonista Selecionado */}
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col overflow-hidden h-[540px]">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/50">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{selectedProtagonist.avatar}</span>
                <div>
                  <div className="font-title font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {selectedProtagonist.name}
                  </div>
                  <div className="text-[11px] text-[#D4AF37]">{selectedProtagonist.role}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setMessagesById(prev => ({
                    ...prev,
                    [selectedProtagonist.id]: [
                      {
                        id: `greet_${selectedProtagonist.id}_${Date.now()}`,
                        sender: 'protagonist',
                        text: selectedProtagonist.greeting,
                        source: 'Niceia, 325 EC'
                      }
                    ]
                  }))
                }
                className="px-2.5 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {currentChat.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed space-y-1.5 ${
                      msg.sender === 'user'
                        ? 'bg-[#D4AF37] text-slate-950 font-medium rounded-br-sm'
                        : 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.source && msg.sender === 'protagonist' && (
                      <div className="pt-1 border-t border-slate-200 dark:border-slate-700/80 flex items-center space-x-1 text-[10px] font-mono text-[#D4AF37]">
                        <BookOpen className="w-3 h-3 shrink-0" />
                        <span>Fonte: {msg.source}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/30 flex flex-wrap gap-1.5">
              {selectedProtagonist.suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendToProtagonist(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendToProtagonist();
              }}
              className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder={`Pergunta a ${selectedProtagonist.name}...`}
                className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim()}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center space-x-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Enviar</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. Decisões */}
      {activeSection === 'decisoes' && (
        <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
            <Scale className="w-4 h-4" />
            <span>Principais Resoluções de 325 EC</span>
          </div>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong>O Credo Niceno e o termo "Homoousios":</strong> Introduziu na fórmula oficial uma palavra filosófica grega ausente das Escrituras — <em>homoousios</em> ("consubstancial / da mesma substância"). A doutrina completa da Trindade só seria formalizada mais tarde, em Constantinopla (381 EC).
              </span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong>Separação da Páscoa Judaica (14 de Nisã):</strong> Decidiu-se que a celebração da Páscoa eclesiástica não seguiria mais o cálculo judaico de 14 de Nisã, fixando-a sempre num domingo após o equinócio da primavera.
              </span>
            </li>
            <li className="flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                <strong>20 Cânones Disciplinares:</strong> Estabeleceram hierarquias regionais (Roma, Alexandria e Antioquia) e regras sobre ordenação e disciplina do clero.
              </span>
            </li>
          </ul>
        </div>
      )}

      {/* 5. Factos vs Mitos */}
      {activeSection === 'mitos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-rose-500/30 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Mito: "A Bíblia foi escolhida ou censurada em Niceia"</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Facto Histórico:</strong> Nenhuma ata, lista de cânones nem historiador antigo regista qualquer votação sobre o cânon bíblico em Niceia. Os 4 Evangelhos, Atos e as cartas paulinas já circulavam e eram citados como Escritura desde o século II.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-emerald-500/30 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <BookOpen className="w-4 h-4" />
              <span>Facto: A Política Imperial entrou na Teologia</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              O verdadeiro marco de Niceia foi a fusão entre o poder imperial romano e a definição de ortodoxia religiosa: pela primeira vez, um imperador convocou bispos e exilou dissidentes por decreto estatal.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
