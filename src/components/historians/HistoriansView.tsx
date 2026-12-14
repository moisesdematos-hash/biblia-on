// src/components/historians/HistoriansView.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  Landmark,
  Send,
  BookOpen,
  Sparkles,
  ScrollText,
  Clock,
  MapPin,
  RotateCcw,
  X
} from 'lucide-react';
import {
  ANCIENT_HISTORIANS,
  HISTORIAN_WORKS_INFO,
  type AncientHistorian,
  type HistorianWorkDetail
} from '../../data/historiansData';
import { askAncientFigureWithAI } from '../../services/historianAIService';
import { CouncilOfNicaeaTab } from './CouncilOfNicaeaTab';

interface ChatMessage {
  id: string;
  sender: 'user' | 'historian';
  text: string;
  sourceRef?: string;
}

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function generateHistorianReply(
  historian: AncientHistorian,
  userQuestion: string
): { text: string; sourceRef?: string } {
  const normQ = normalizeText(userQuestion);

  // Verifica primeiro se o utilizador perguntou sobre uma obra específica deste historiador
  for (const workName of historian.majorWorks) {
    if (normQ.includes(normalizeText(workName))) {
      const info = HISTORIAN_WORKS_INFO[workName];
      if (info) {
        return {
          text: `Escrevi "${info.title}" por volta de ${info.year}. ${info.summary} ${info.biblicalRelevance}`,
          sourceRef: `${info.title} (${info.year})`
        };
      }
    }
  }

  let bestMatch: { score: number; answer: string; sourceRef: string } | null = null;
  for (const topic of historian.topics) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normQ.includes(normalizeText(kw))) {
        score += 1;
      }
    }
    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { score, answer: topic.answer, sourceRef: topic.sourceRef };
    }
  }

  if (bestMatch) {
    return { text: bestMatch.answer, sourceRef: bestMatch.sourceRef };
  }

  return {
    text: historian.fallbackAnswer,
    sourceRef: historian.majorWorks[0]
  };
}

export const HistoriansView: React.FC = () => {
  const [innerTab, setInnerTab] = useState<'chat' | 'niceia'>('chat');
  const [selectedHistorian, setSelectedHistorian] = useState<AncientHistorian>(
    ANCIENT_HISTORIANS[0] // Flávio Josefo por padrão
  );
  const [activeWorkDetail, setActiveWorkDetail] = useState<HistorianWorkDetail | null>(null);
  const [messagesByHistorian, setMessagesByHistorian] = useState<Record<string, ChatMessage[]>>(() => {
    const initial: Record<string, ChatMessage[]> = {};
    for (const h of ANCIENT_HISTORIANS) {
      initial[h.id] = [
        {
          id: `greet_${h.id}`,
          sender: 'historian',
          text: h.greeting,
          sourceRef: h.majorWorks[0]
        }
      ];
    }
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('biblia_on_historians_chat_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            return { ...initial, ...parsed };
          }
        }
      } catch {}
    }
    return initial;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('biblia_on_historians_chat_v1', JSON.stringify(messagesByHistorian));
      } catch {}
    }
  }, [messagesByHistorian]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentMessages = messagesByHistorian[selectedHistorian.id] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages.length, isTyping]);

  const handleSend = async (customText?: string) => {
    const questionText = (customText ?? input).trim();
    if (!questionText || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: questionText
    };

    const historianSnapshot = selectedHistorian;
    const targetId = historianSnapshot.id;
    setMessagesByHistorian(prev => ({
      ...prev,
      [targetId]: [...(prev[targetId] || []), userMsg]
    }));

    if (!customText) setInput('');
    setIsTyping(true);

    const localReply = generateHistorianReply(historianSnapshot, questionText);
    const aiReply = await askAncientFigureWithAI({
      name: historianSnapshot.name,
      title: historianSnapshot.title,
      era: historianSnapshot.era,
      origin: historianSnapshot.origin,
      biography: historianSnapshot.biography,
      works: historianSnapshot.majorWorks,
      knownFacts: historianSnapshot.topics.map(t => `${t.answer} (${t.sourceRef})`),
      userQuestion: questionText,
      localFallbackText: localReply.text,
      localFallbackSource: localReply.sourceRef
    });

    const histMsg: ChatMessage = {
      id: `h_${Date.now()}`,
      sender: 'historian',
      text: aiReply.text,
      sourceRef: aiReply.sourceRef
    };
    setMessagesByHistorian(prev => ({
      ...prev,
      [targetId]: [...(prev[targetId] || []), histMsg]
    }));
    setIsTyping(false);
  };

  const handleResetChat = () => {
    setMessagesByHistorian(prev => ({
      ...prev,
      [selectedHistorian.id]: [
        {
          id: `greet_${selectedHistorian.id}_${Date.now()}`,
          sender: 'historian',
          text: selectedHistorian.greeting,
          sourceRef: selectedHistorian.majorWorks[0]
        }
      ]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Cabeçalho */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#1E3E62]/40 border border-[#D4AF37]/30 text-xs font-semibold text-[#D4AF37]">
          <Landmark className="w-4 h-4" />
          <span>Arquivo Vivo da Antiguidade • Fontes Históricas Extrabíblicas</span>
        </div>
        <h1 className="font-title text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Conversa com Historiadores do Passado
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Dialoga com Flávio Josefo, Heródoto, Cornélio Tácito, Fílon de Alexandria e Eusébio de Cesareia sobre o que testemunharam e escreveram nos seus rolos antigos.
        </p>

        {/* Sub-abas dentro de Historiadores */}
        <div className="inline-flex rounded-2xl bg-slate-100 dark:bg-[#0B192C] p-1 border border-slate-200 dark:border-slate-700/80 text-xs mt-2">
          <button
            type="button"
            onClick={() => setInnerTab('chat')}
            className={`px-4 py-2 rounded-xl font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
              innerTab === 'chat'
                ? 'bg-[#D4AF37] text-slate-950 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-white'
            }`}
          >
            <ScrollText className="w-4 h-4" />
            <span>Conversar com Historiadores</span>
          </button>
          <button
            type="button"
            onClick={() => setInnerTab('niceia')}
            className={`px-4 py-2 rounded-xl font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
              innerTab === 'niceia'
                ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-white'
            }`}
          >
            <Landmark className="w-4 h-4" />
            <span>Concílio de Niceia (325 EC)</span>
          </button>
        </div>
      </div>

      {innerTab === 'niceia' ? (
        <CouncilOfNicaeaTab
          onAskEusebio={(q) => {
            const eusebio = ANCIENT_HISTORIANS.find(h => h.id === 'eusebio');
            if (eusebio) setSelectedHistorian(eusebio);
            setInnerTab('chat');
            setTimeout(() => handleSend(q), 50);
          }}
        />
      ) : (
        /* Layout em 2 colunas: Lista fixa à esquerda + Diálogo à direita */
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-6">
        {/* Coluna Esquerda: Seletor de Historiadores (rolagem independente) */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto pr-1 space-y-3">
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5 pb-1">
              <ScrollText className="w-4 h-4 text-[#D4AF37]" />
              <span>Historiadores Antigos ({ANCIENT_HISTORIANS.length})</span>
            </h2>

            {ANCIENT_HISTORIANS.map(h => {
              const isSelected = h.id === selectedHistorian.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedHistorian(h)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-start space-x-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span className="text-2xl shrink-0">{h.avatarEmoji}</span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{h.name}</div>
                    <div className="text-[11px] opacity-80 truncate">{h.title}</div>
                    <div className="text-[10px] font-mono text-[#D4AF37] mt-0.5">{h.era}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Ficha Histórica do Selecionado */}
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5 text-xs">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold">
              <Clock className="w-3.5 h-3.5" />
              <span>{selectedHistorian.era}</span>
              <span>•</span>
              <MapPin className="w-3.5 h-3.5" />
              <span>{selectedHistorian.origin}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedHistorian.biography}
            </p>
            <div className="pt-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">
                Obras Principais (clique para ler):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedHistorian.majorWorks.map(w => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      const detail = HISTORIAN_WORKS_INFO[w] || {
                        title: w,
                        year: selectedHistorian.era,
                        summary: `Obra histórica escrita por ${selectedHistorian.name} (${selectedHistorian.era}).`,
                        biblicalRelevance: `Fonte histórica relevante para compreender o contexto de ${selectedHistorian.origin}.`
                      };
                      setActiveWorkDetail(detail);
                    }}
                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#1E3E62] hover:text-[#D4AF37] hover:border-[#D4AF37]/60 text-[10px] font-semibold border border-slate-200 dark:border-slate-700 transition-all cursor-pointer flex items-center space-x-1"
                    title={`Ler resumo de "${w}"`}
                  >
                    <BookOpen className="w-3 h-3 text-[#D4AF37] shrink-0" />
                    <span>{w}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Sala de Conversa Histórica (rolagem independente) */}
        <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col overflow-hidden min-h-[580px] lg:h-[calc(100vh-6.5rem)]">
          {/* Barra Superior do Chat */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/50">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">{selectedHistorian.avatarEmoji}</span>
              <div>
                <h2 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {selectedHistorian.name}
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {selectedHistorian.title}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetChat}
              className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#D4AF37] text-xs font-semibold flex items-center space-x-1.5 cursor-pointer"
              title="Reiniciar conversa"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Nova Conversa</span>
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[460px] lg:max-h-none">
            {currentMessages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#D4AF37] text-slate-950 font-medium rounded-br-sm'
                      : 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.sourceRef && msg.sender === 'historian' && (
                    <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700/80 flex items-center space-x-1.5 text-[10px] font-mono text-[#D4AF37]">
                      <BookOpen className="w-3 h-3 shrink-0" />
                      <span>Fonte: {msg.sourceRef}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-400 flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" />
                  <span>A consultar os pergaminhos de {selectedHistorian.name}...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Perguntas Sugeridas */}
          <div className="px-4 sm:px-5 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/30">
            <div className="flex flex-wrap gap-1.5">
              {selectedHistorian.suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Campo de Envio */}
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 bg-white dark:bg-[#0B192C]"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Pergunta a ${selectedHistorian.name} sobre o passado...`}
              className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center space-x-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Perguntar</span>
            </button>
          </form>
        </div>
      </div>
      )}

      {/* Modal de Detalhes da Obra Histórica */}
      {activeWorkDetail && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveWorkDetail(null)}
        >
          <div
            className="max-w-lg w-full rounded-3xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/50 p-6 shadow-2xl space-y-4 animate-fadeIn"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40">
                  {selectedHistorian.name} • {activeWorkDetail.year}
                </span>
                <h3 className="font-title text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-2">
                  {activeWorkDetail.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveWorkDetail(null)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-white cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>{activeWorkDetail.summary}</p>
              <div className="p-3.5 rounded-2xl bg-[#1E3E62]/30 border border-[#D4AF37]/30 space-y-1">
                <span className="text-[11px] font-bold text-[#D4AF37] flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Importância Histórica e Bíblica</span>
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {activeWorkDetail.biblicalRelevance}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveWorkDetail(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeWorkDetail.title;
                  setActiveWorkDetail(null);
                  setInnerTab('chat');
                  handleSend(`Fala-me mais sobre a tua obra "${title}".`);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer"
              >
                Perguntar a {selectedHistorian.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
