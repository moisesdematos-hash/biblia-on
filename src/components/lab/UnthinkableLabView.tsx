// src/components/lab/UnthinkableLabView.tsx
import React, { useState, useEffect } from 'react';
import {
  Scale,
  Clock,
  GitBranch,
  MessageSquare,
  CheckCircle2,
  XCircle,
  BookOpen,
  Sparkles,
  Newspaper,
  Gavel,
  ArrowRight,
  Compass,
  MapPin,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  BIBLICAL_TRIALS,
  YEAR_CHRONICLES,
  WHAT_IF_SCENARIOS,
  BIBLICAL_JOURNEYS,
  type BiblicalTrial,
  type YearChronicle,
  type WhatIfScenario,
  type BiblicalJourney
} from '../../data/unthinkableLabData';
import { resolveBiblicalPersona } from '../../data/biblicalPersonasData';
import type { ActiveTab } from '../layout/Navbar';

export type LabSubTab = 'tribunal' | 'chronicle' | 'whatif' | 'journey';

interface UnthinkableLabViewProps {
  initialSubTab?: LabSubTab;
  onNavigate: (tab: ActiveTab, context?: any) => void;
}

export const UnthinkableLabView: React.FC<UnthinkableLabViewProps> = ({
  initialSubTab = 'tribunal',
  onNavigate
}) => {
  const [subTab, setSubTab] = useState<LabSubTab>(initialSubTab);

  // 1. Tribunal Bíblico
  const [selectedTrial, setSelectedTrial] = useState<BiblicalTrial>(BIBLICAL_TRIALS[0]);
  const [askedQuestions, setAskedQuestions] = useState<Record<string, boolean>>({});
  const [collapsedWitnesses, setCollapsedWitnesses] = useState<Record<string, boolean>>({});
  const [selectedVerdictId, setSelectedVerdictId] = useState<string | null>(null);

  const toggleAllTrialLines = (open: boolean) => {
    const nextQ: Record<string, boolean> = {};
    const nextW: Record<string, boolean> = {};
    selectedTrial.witnesses.forEach((w) => {
      nextW[`${selectedTrial.id}_${w.personaId}`] = !open;
      w.crossExamQA.forEach((_, idx) => {
        nextQ[`${selectedTrial.id}_${w.personaId}_${idx}`] = open;
      });
    });
    setCollapsedWitnesses(nextW);
    setAskedQuestions(nextQ);
  };

  // 2. Edição Histórica do Ano
  const [selectedYear, setSelectedYear] = useState<YearChronicle>(YEAR_CHRONICLES[0]);

  // 3. Simulador "E Se...?"
  const [selectedScenario, setSelectedScenario] = useState<WhatIfScenario>(WHAT_IF_SCENARIOS[0]);
  const [showAlternativeChain, setShowAlternativeChain] = useState<boolean>(true);

  // 4. Jornadas Bíblicas
  const [selectedJourney, setSelectedJourney] = useState<BiblicalJourney>(BIBLICAL_JOURNEYS[0]);
  const [journeyStepIdx, setJourneyStepIdx] = useState<number>(0);

  useEffect(() => {
    if (initialSubTab) setSubTab(initialSubTab);
  }, [initialSubTab]);

  const openPersonaInterview = (personaId: string) => {
    onNavigate('personas', { personaId });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Cabeçalho Principal */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#1E3E62] to-[#0B192C] border border-[#D4AF37]/50 p-6 sm:p-8 shadow-2xl text-white space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Laboratório Vivo • Experiências Exclusivas</span>
            </div>
            <h1 className="font-title text-2xl sm:text-4xl font-extrabold tracking-tight">
              Simulador Histórico & Tribunal Bíblico
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Interrogue testemunhas em julgamentos reais, explore a primeira página sincronizada dos grandes anos bíblicos e teste decisões contrafactuais lado a lado com as Escrituras.
            </p>
          </div>
        </div>

        {/* Sub-abas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setSubTab('tribunal')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center space-x-3 ${
              subTab === 'tribunal'
                ? 'bg-[#D4AF37] text-slate-950 border-white font-extrabold shadow-lg'
                : 'bg-[#0B192C]/70 text-slate-200 border-slate-700 hover:border-[#D4AF37]/60'
            }`}
          >
            <Scale className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold">1. Tribunal Bíblico</div>
              <div className={`text-[11px] ${subTab === 'tribunal' ? 'text-slate-800' : 'text-slate-400'}`}>
                Interrogatório & Veredicto
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('chronicle')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center space-x-3 ${
              subTab === 'chronicle'
                ? 'bg-[#D4AF37] text-slate-950 border-white font-extrabold shadow-lg'
                : 'bg-[#0B192C]/70 text-slate-200 border-slate-700 hover:border-[#D4AF37]/60'
            }`}
          >
            <Clock className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold">2. Edição do Ano</div>
              <div className={`text-[11px] ${subTab === 'chronicle' ? 'text-slate-800' : 'text-slate-400'}`}>
                Sincronia Histórica Viva
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('whatif')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center space-x-3 ${
              subTab === 'whatif'
                ? 'bg-[#D4AF37] text-slate-950 border-white font-extrabold shadow-lg'
                : 'bg-[#0B192C]/70 text-slate-200 border-slate-700 hover:border-[#D4AF37]/60'
            }`}
          >
            <GitBranch className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold">3. Simulador "E Se...?"</div>
              <div className={`text-[11px] ${subTab === 'whatif' ? 'text-slate-800' : 'text-slate-400'}`}>
                Decisões & Consequências
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('journey')}
            className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center space-x-3 ${
              subTab === 'journey'
                ? 'bg-[#D4AF37] text-slate-950 border-white font-extrabold shadow-lg'
                : 'bg-[#0B192C]/70 text-slate-200 border-slate-700 hover:border-[#D4AF37]/60'
            }`}
          >
            <Compass className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold">4. Jornadas Bíblicas</div>
              <div className={`text-[11px] ${subTab === 'journey' ? 'text-slate-800' : 'text-slate-400'}`}>
                Rotas Reais Passo a Passo
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* =========================================
          MODO 1: TRIBUNAL BÍBLICO INTERATIVO
         ========================================= */}
      {subTab === 'tribunal' && (
        <div className="space-y-6">
          {/* Seletor de Processos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {BIBLICAL_TRIALS.map((trial) => (
              <button
                key={trial.id}
                type="button"
                onClick={() => {
                  setSelectedTrial(trial);
                  setAskedQuestions({});
                  setSelectedVerdictId(null);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                  selectedTrial.id === trial.id
                    ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-lg ring-1 ring-[#D4AF37]/40'
                    : 'bg-white dark:bg-[#0B192C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/60'
                }`}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                  {trial.eraLabel}
                </div>
                <div className="text-xs sm:text-sm font-bold leading-snug">{trial.title}</div>
                <div className="text-[11px] opacity-75 truncate">{trial.location}</div>
              </button>
            ))}
          </div>

          {/* Sala de Audiência */}
          <div className="rounded-3xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-lg space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold">
                  <Gavel className="w-3.5 h-3.5" />
                  <span>{selectedTrial.eraLabel} • {selectedTrial.location}</span>
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {selectedTrial.scriptureRefs.join(' | ')}
                </span>
              </div>
              <h2 className="font-title text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {selectedTrial.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedTrial.summary}
              </p>
            </div>

            {/* Leis Aplicáveis */}
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Leis & Normas da Época Aplicáveis</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                {selectedTrial.applicableLaws.map((law, i) => (
                  <li key={i}>• {law}</li>
                ))}
              </ul>
            </div>

            {/* Testemunhas & Interrogatório Cruzado */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Testemunhas em Audiência (Clique nas Perguntas para Abrir / Fechar)
                </h3>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => toggleAllTrialLines(true)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/40 text-[11px] font-bold cursor-pointer transition-colors"
                  >
                    + Abrir Todas as Conversas
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAllTrialLines(false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 text-[11px] font-bold cursor-pointer transition-colors"
                  >
                    − Fechar Todas
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {selectedTrial.witnesses.map((w) => {
                  const witnessKey = `${selectedTrial.id}_${w.personaId}`;
                  const isWitnessCollapsed = Boolean(collapsedWitnesses[witnessKey]);
                  return (
                  <div
                    key={w.personaId}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-11 h-11 rounded-full bg-[#1E3E62] border border-[#D4AF37]/60 flex items-center justify-center text-2xl shrink-0">
                          {w.avatar}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-slate-900 dark:text-white">{w.name}</div>
                          <span className="inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                            {w.role}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setCollapsedWitnesses(prev => ({ ...prev, [witnessKey]: !prev[witnessKey] }))
                          }
                          className="px-2 py-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-semibold flex items-center space-x-1 cursor-pointer"
                          title={isWitnessCollapsed ? 'Abrir linha de conversa desta testemunha' : 'Fechar linha de conversa desta testemunha'}
                        >
                          {isWitnessCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                          <span>{isWitnessCollapsed ? 'Abrir' : 'Fechar'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openPersonaInterview(w.personaId)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#1E3E62] hover:bg-[#28507d] text-[#D4AF37] text-[11px] font-semibold flex items-center space-x-1 cursor-pointer"
                          title={`Abrir diálogo completo com ${w.name}`}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Entrevistar</span>
                        </button>
                      </div>
                    </div>

                    {!isWitnessCollapsed && (
                      <>
                        <blockquote className="text-xs sm:text-sm italic text-slate-700 dark:text-slate-200 border-l-2 border-[#D4AF37] pl-3 py-0.5">
                          "{w.openingStatement}"
                        </blockquote>

                        <div className="space-y-2.5">
                          {w.crossExamQA.map((qa, idx) => {
                            const qKey = `${selectedTrial.id}_${w.personaId}_${idx}`;
                            const isAsked = Boolean(askedQuestions[qKey]);
                            return (
                              <div key={qKey} className="space-y-2">
                                <button
                                  type="button"
                                  onClick={() => setAskedQuestions(prev => ({ ...prev, [qKey]: !prev[qKey] }))}
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                    isAsked
                                      ? 'bg-[#1E3E62]/40 border-[#D4AF37]/50 text-[#D4AF37]'
                                      : 'bg-white dark:bg-[#0B192C] border-slate-300 dark:border-slate-700 hover:border-[#D4AF37] text-slate-800 dark:text-slate-200'
                                  }`}
                                >
                                  <span>⚖️ Perguntar: "{qa.question}"</span>
                                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono shrink-0">
                                    <span>{isAsked ? 'Fechar' : 'Abrir'}</span>
                                    {isAsked ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                  </span>
                                </button>
                                {isAsked && (
                                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#0B192C] border border-[#D4AF37]/30 text-xs text-slate-700 dark:text-slate-200 space-y-1.5 animate-in fade-in duration-200">
                                    <p className="leading-relaxed">"{qa.answer}"</p>
                                    <div className="text-[10px] font-mono text-[#D4AF37]">
                                      Base Bíblica: {qa.scriptureRef}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                );
                })}
              </div>
            </div>

            {/* Veredicto do Observador */}
            <div className="rounded-2xl bg-gradient-to-r from-[#0B192C] to-[#1E3E62]/80 border border-[#D4AF37]/40 p-5 sm:p-6 space-y-4 text-white">
              <div className="font-bold text-sm sm:text-base text-[#D4AF37]">
                {selectedTrial.verdictQuestion}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedTrial.verdictOptions.map((opt) => {
                  const chosen = selectedVerdictId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedVerdictId(opt.id)}
                      className={`p-4 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-start space-x-2.5 ${
                        chosen
                          ? opt.isBiblicallySound
                            ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100'
                            : 'bg-rose-950/70 border-rose-400 text-rose-100'
                          : 'bg-slate-900/70 border-slate-700 hover:border-[#D4AF37] text-slate-200'
                      }`}
                    >
                      {chosen ? (
                        opt.isBiblicallySound ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )
                      ) : (
                        <Scale className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {selectedVerdictId && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-700 space-y-2 text-xs sm:text-sm">
                  <div className="font-bold text-amber-300">
                    {selectedTrial.verdictOptions.find(o => o.id === selectedVerdictId)?.feedback}
                  </div>
                  <div className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Desfecho Bíblico Real:</strong> {selectedTrial.actualOutcome}
                  </div>
                </div>
              )}
            </div>

            {/* Navegação Anterior / Avançar entre Julgamentos */}
            {(() => {
              const idx = BIBLICAL_TRIALS.findIndex(t => t.id === selectedTrial.id);
              return (
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    disabled={idx <= 0}
                    onClick={() => {
                      setSelectedTrial(BIBLICAL_TRIALS[idx - 1]);
                      setAskedQuestions({});
                      setSelectedVerdictId(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer"
                  >
                    ← Julgamento Anterior
                  </button>
                  <button
                    type="button"
                    disabled={idx >= BIBLICAL_TRIALS.length - 1}
                    onClick={() => {
                      setSelectedTrial(BIBLICAL_TRIALS[idx + 1]);
                      setAskedQuestions({});
                      setSelectedVerdictId(null);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#1E3E62] hover:bg-[#28507d] text-[#D4AF37] text-xs font-bold disabled:opacity-35 cursor-pointer"
                  >
                    Próximo Julgamento →
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* =========================================
          MODO 2: EDIÇÃO HISTÓRICA DO ANO
         ========================================= */}
      {subTab === 'chronicle' && (
        <div className="space-y-6">
          {/* Seletor de Anos */}
          <div className="flex flex-wrap gap-2.5">
            {YEAR_CHRONICLES.map((yc) => (
              <button
                key={yc.id}
                type="button"
                onClick={() => setSelectedYear(yc)}
                className={`px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedYear.id === yc.id
                    ? 'bg-[#D4AF37] text-slate-950 border-white shadow-lg scale-105'
                    : 'bg-white dark:bg-[#0B192C] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#D4AF37]'
                }`}
              >
                🕰️ {yc.yearLabel}
              </button>
            ))}
          </div>

          {/* Primeira Página da Edição */}
          <div className="rounded-3xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/50 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="border-b-2 border-slate-200 dark:border-slate-800 pb-5 space-y-2 text-center">
              <div className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">
                <Newspaper className="w-4 h-4" />
                <span>{selectedYear.editionNumber} • {selectedYear.yearLabel}</span>
              </div>
              <h2 className="font-title text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {selectedYear.headline}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                {selectedYear.subheadline}
              </p>
            </div>

            {/* Painel Sincronizado: Poderes | Profetas | Livros */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  👑 Governantes no Poder
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {selectedYear.politicalPowers.map((p, idx) => (
                    <li key={idx}>
                      <strong>{p.region}:</strong> {p.ruler}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  🔥 Profetas & Testemunhas Vivas
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {selectedYear.livingProphetsAndWitnesses.map((w, idx) => (
                    <li key={idx}>• {w}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  📜 Livros Bíblicos da Época
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {selectedYear.booksBeingWritten.map((b, idx) => (
                    <li key={idx}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Despachos da Edição */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedYear.dispatches.map((d, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#1E3E62]/15 dark:bg-[#1E3E62]/30 border border-[#D4AF37]/30 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37]">
                      {d.tag}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{d.scriptureRef}</span>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {d.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {d.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Entrevistar Protagonistas Deste Ano */}
            <div className="pt-2 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                🎙️ Entrevistar Contemporâneos de {selectedYear.yearLabel}:
              </div>
              <div className="flex flex-wrap gap-2.5">
                {selectedYear.interviewPersonaIds.map((pid) => {
                  const persona = resolveBiblicalPersona(pid);
                  if (!persona) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => openPersonaInterview(persona.id)}
                      className="px-3.5 py-2 rounded-xl bg-[#0B192C] hover:bg-[#1E3E62] text-white border border-slate-700 hover:border-[#D4AF37] text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer"
                    >
                      <span>{persona.avatarSymbol}</span>
                      <span>{persona.name}</span>
                      <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navegação Anterior / Avançar entre Anos */}
            {(() => {
              const idx = YEAR_CHRONICLES.findIndex(y => y.id === selectedYear.id);
              return (
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={idx <= 0}
                    onClick={() => setSelectedYear(YEAR_CHRONICLES[idx - 1])}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer"
                  >
                    ← Edição Anterior
                  </button>
                  <button
                    type="button"
                    disabled={idx >= YEAR_CHRONICLES.length - 1}
                    onClick={() => setSelectedYear(YEAR_CHRONICLES[idx + 1])}
                    className="px-3.5 py-2 rounded-xl bg-[#1E3E62] hover:bg-[#28507d] text-[#D4AF37] text-xs font-bold disabled:opacity-35 cursor-pointer"
                  >
                    Próxima Edição →
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* =========================================
          MODO 3: SIMULADOR "E SE...?"
         ========================================= */}
      {subTab === 'whatif' && (
        <div className="space-y-6">
          {/* Seletor de Encruzilhadas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {WHAT_IF_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setSelectedScenario(sc);
                  setShowAlternativeChain(true);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                  selectedScenario.id === sc.id
                    ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-lg'
                    : 'bg-white dark:bg-[#0B192C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/60'
                }`}
              >
                <div className="text-xl">{sc.protagonistAvatar}</div>
                <div className="text-xs font-bold leading-snug">{sc.title}</div>
                <div className="text-[10px] text-[#D4AF37]">{sc.protagonistName}</div>
              </button>
            ))}
          </div>

          {/* Painel Comparativo */}
          <div className="rounded-3xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#D4AF37]">
                  {selectedScenario.scriptureRefs.join(' • ')}
                </div>
                <h2 className="font-title text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {selectedScenario.crossroadsQuestion}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                  {selectedScenario.historicalContext}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openPersonaInterview(selectedScenario.protagonistPersonaId)}
                className="px-4 py-2.5 rounded-xl bg-[#1E3E62] hover:bg-[#28507d] text-[#D4AF37] text-xs font-bold flex items-center space-x-2 shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Perguntar a {selectedScenario.protagonistName}</span>
              </button>
            </div>

            {/* Alternador de Simulação */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowAlternativeChain(true)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  showAlternativeChain
                    ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                    : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500'
                }`}
              >
                🧬 Ver Simulação Contrafactual ("E Se...")
              </button>
              <button
                type="button"
                onClick={() => setShowAlternativeChain(false)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  !showAlternativeChain
                    ? 'bg-amber-500/20 border-[#D4AF37] text-[#D4AF37]'
                    : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500'
                }`}
              >
                📜 Focar no Registo Bíblico Real
              </button>
            </div>

            {/* Comparação Lado a Lado */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Caminho Alternativo */}
              <div
                className={`rounded-2xl p-5 border space-y-3 transition-all ${
                  showAlternativeChain
                    ? 'bg-sky-950/30 border-sky-500/60 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-75'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  🧬 {selectedScenario.alternativeChoiceLabel}
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {selectedScenario.alternativeChain.map((step, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-sky-400 font-bold">{i + 1}.</span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Registo Bíblico Real */}
              <div
                className={`rounded-2xl p-5 border space-y-3 transition-all ${
                  !showAlternativeChain
                    ? 'bg-amber-950/30 border-[#D4AF37] shadow-md'
                    : 'bg-slate-50 dark:bg-slate-900/80 border-[#D4AF37]/40'
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  📜 {selectedScenario.actualChoiceLabel}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedScenario.actualBiblicalRecord}
                </p>
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-200">
                  <strong>Lição Espiritual:</strong> {selectedScenario.spiritualLesson}
                </div>
              </div>
            </div>

            {/* Navegação Anterior / Avançar entre Cenários */}
            {(() => {
              const idx = WHAT_IF_SCENARIOS.findIndex(s => s.id === selectedScenario.id);
              return (
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={idx <= 0}
                    onClick={() => {
                      setSelectedScenario(WHAT_IF_SCENARIOS[idx - 1]);
                      setShowAlternativeChain(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer"
                  >
                    ← Cenário Anterior
                  </button>
                  <button
                    type="button"
                    disabled={idx >= WHAT_IF_SCENARIOS.length - 1}
                    onClick={() => {
                      setSelectedScenario(WHAT_IF_SCENARIOS[idx + 1]);
                      setShowAlternativeChain(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#1E3E62] hover:bg-[#28507d] text-[#D4AF37] text-xs font-bold disabled:opacity-35 cursor-pointer"
                  >
                    Próximo Cenário →
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* =========================================
          MODO 4: JORNADAS BÍBLICAS PASSO A PASSO
         ========================================= */}
      {subTab === 'journey' && (() => {
        const currentStop = selectedJourney.stops[journeyStepIdx] || selectedJourney.stops[0];
        return (
          <div className="space-y-6">
            {/* Seletor de Jornadas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BIBLICAL_JOURNEYS.map((j) => (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => {
                    setSelectedJourney(j);
                    setJourneyStepIdx(0);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                    selectedJourney.id === j.id
                      ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-lg ring-1 ring-[#D4AF37]/40'
                      : 'bg-white dark:bg-[#0B192C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{j.icon}</span>
                    <span className="text-[10px] font-mono text-[#D4AF37]">{j.eraLabel}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-snug">{j.title}</div>
                </button>
              ))}
            </div>

            {/* Painel da Jornada */}
            <div className="rounded-3xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
              <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="font-title text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                  <span>{selectedJourney.icon}</span>
                  <span>{selectedJourney.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {selectedJourney.overview}
                </p>
              </div>

              {/* Barra de Etapas Clicáveis */}
              <div className="grid grid-cols-5 gap-2">
                {selectedJourney.stops.map((stop, idx) => (
                  <button
                    key={stop.stepNumber}
                    type="button"
                    onClick={() => setJourneyStepIdx(idx)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      idx === journeyStepIdx
                        ? 'bg-[#D4AF37] text-slate-950 border-white font-extrabold shadow-md'
                        : idx < journeyStepIdx
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 font-semibold'
                          : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="text-xs font-bold">Etapa {stop.stepNumber}</div>
                    <div className="text-[10px] truncate hidden sm:block">{stop.location}</div>
                  </button>
                ))}
              </div>

              {/* Detalhe da Parada Atual */}
              <div className="rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#1E3E62]/90 border border-[#D4AF37]/50 p-6 text-white space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Parada {currentStop.stepNumber}/{selectedJourney.stops.length}: {currentStop.location}</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-300">
                    Terreno: {currentStop.terrain}
                  </span>
                </div>

                <h3 className="font-title text-xl sm:text-2xl font-extrabold text-white">
                  {currentStop.eventTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentStop.narrative}
                </p>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-[#D4AF37]/40 text-xs text-amber-200">
                  <strong>Reflexão do Viajante:</strong> {currentStop.reflectionPrompt}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openPersonaInterview(currentStop.personaId)}
                      className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Conversar com {currentStop.personaName}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('explorer', { bookId: currentStop.bookId, chapter: currentStop.chapter })}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold text-xs flex items-center space-x-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Ler {currentStop.scriptureRef}</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      disabled={journeyStepIdx <= 0}
                      onClick={() => setJourneyStepIdx(prev => Math.max(0, prev - 1))}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-300 text-xs font-semibold disabled:opacity-30 cursor-pointer"
                    >
                      ← Anterior
                    </button>
                    <button
                      type="button"
                      disabled={journeyStepIdx >= selectedJourney.stops.length - 1}
                      onClick={() => setJourneyStepIdx(prev => Math.min(selectedJourney.stops.length - 1, prev + 1))}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold disabled:opacity-30 cursor-pointer"
                    >
                      Avançar Etapa →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
