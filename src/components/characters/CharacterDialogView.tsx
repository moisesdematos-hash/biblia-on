// src/components/characters/CharacterDialogView.tsx
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  MessageSquare, Send, Sparkles, BookOpen, Volume2, VolumeX, 
  Copy, Check, ShieldCheck, Search, Filter, RefreshCw, UserCheck, 
  Info, ChevronRight, X, HeartHandshake, Compass, Flame, Crown, Scale, Tent, Anchor,
  Sliders, Mic, MicOff, Zap, Play, Pause, Tv, FastForward, ChevronLeft, Grid, Star, Users, Bot, Cpu, Settings2, Key, CheckCircle2,
  Trash2, Eye, EyeOff, Share2, Download, ExternalLink, Printer, UserPlus, Layers, Headphones, Music, ScrollText, MapPin, Film, Clock
} from 'lucide-react';
import { SAMPLE_VERSES } from '../../data/bibleVerses';
import { ensureFullBibleLoaded, lookupVerseByReference } from '../../services/bibleTextService';
import type { ExtendedBiblicalPlace } from '../../data/placesData';
import { BiblicalMap } from '../atlas/BiblicalMap';
import { getPlacesForPersona } from '../../services/personaLocationService';
import { BIBLICAL_THEATER_SCENES, type BiblicalTheaterScene } from '../../data/biblicalTheaterScenes';
import { getContemporariesForPersona } from '../../services/contemporariesService';
import { 
  BIBLICAL_PERSONAS, 
  MOST_REQUESTED_PERSONA_IDS,
  PROPHETS_PERSONA_IDS,
  TWELVE_DISCIPLES_IDS,
  resolveBiblicalPersona, 
  generatePersonaResponse, 
  ERA_METADATA,
  ARCHETYPE_METADATA,
  type BiblicalPersona, 
  type BiblicalEra,
  type PersonaArchetype
} from '../../data/biblicalPersonasData';
import { speechService } from '../../services/speechService';
import { completeDailyMission } from '../../services/dailyStreakService';
import {
  contemplativeAudioService,
  SOUNDSCAPE_PRESETS,
  type ContemplativeState
} from '../../services/contemplativeAudioService';
import {
  PARCHMENT_THEMES,
  renderSacredParchmentDataUrl,
  dataUrlToPngFile,
  type ParchmentThemeId
} from '../../services/parchmentGeneratorService';
import { personaAIService } from '../../services/personaAIService';
import { aiModelLifecycleService, type ModelUpgradeEvent } from '../../services/aiModelLifecycleService';
import { 
  getPersonaConversation, 
  savePersonaConversation, 
  clearPersonaConversation 
} from '../../db/bibliaOnDb';

interface DialogMessage {
  id: string;
  sender: 'user' | 'persona';
  text: string;
  scriptures?: string[];
  timestamp: number;
  personaId?: string;
  personaName?: string;
  avatarSymbol?: string;
}

export interface RoundtablePreset {
  id: string;
  name: string;
  description: string;
  memberIds: string[];
  themeIcon: string;
}

export const ROUNDTABLE_PRESETS: RoundtablePreset[] = [
  {
    id: 'provacoes_paciencia',
    name: 'Paciência & Fé nas Provações',
    description: 'Jó, Abraão e Paulo ensinam como perseverar e manter a confiança inabalável nas tribulações.',
    memberIds: ['jo', 'abraao', 'paulo'],
    themeIcon: '🕊️'
  },
  {
    id: 'coragem_batalhas',
    name: 'Coragem & Força em Deus',
    description: 'Davi, Josué e Gideão mostram como vencer gigantes, medos e incertezas com a ajuda divina.',
    memberIds: ['davi', 'josue', 'gideao'],
    themeIcon: '🛡️'
  },
  {
    id: 'sabedoria_lideranca',
    name: 'Sabedoria & Boas Decisões',
    description: 'Salomão, Moisés e Daniel ensinam discernimento, liderança humilde e justiça prática.',
    memberIds: ['salomao', 'moises', 'daniel'],
    themeIcon: '👑'
  },
  {
    id: 'mestre_apostolos',
    name: 'Amor & Graça do Reino',
    description: 'Jesus Cristo, Pedro e o Apóstolo João explicam o coração do Evangelho e o perdão.',
    memberIds: ['jesus_cristo', 'pedro', 'joao_apostolo'],
    themeIcon: '✨'
  },
  {
    id: 'heroinas_da_fe',
    name: 'Heroínas de Fé Inabalável',
    description: 'Ester, Rute e Débora inspiram lealdade familiar, bravura e confiança no livramento divino.',
    memberIds: ['ester', 'rute', 'debora'],
    themeIcon: '🌸'
  },
  {
    id: 'profetas_avivamento',
    name: 'Voz dos Profetas & Esperança',
    description: 'Elias, Isaías e Jeremias proclamam a justiça, as promessas eternas e a fidelidade divina.',
    memberIds: ['elias', 'isaias', 'jeremias'],
    themeIcon: '📜'
  }
];

export interface SavedTeaching {
  id: string;
  personaId: string;
  personaName: string;
  avatarSymbol: string;
  text: string;
  scriptures?: string[];
  savedAt: number;
}

interface CharacterDialogViewProps {
  initialPersonaId?: string;
  onNavigate?: (tab: string, ctx?: any) => void;
}

export const CharacterDialogView: React.FC<CharacterDialogViewProps> = ({ initialPersonaId, onNavigate }) => {
  const [selectedPersona, setSelectedPersona] = useState<BiblicalPersona>(() => {
    if (initialPersonaId) {
      const found = resolveBiblicalPersona(initialPersonaId);
      if (found) return found;
    }
    return BIBLICAL_PERSONAS[0];
  });

  useEffect(() => {
    if (initialPersonaId) {
      const found = resolveBiblicalPersona(initialPersonaId);
      if (found) {
        setSelectedPersona(found);
      }
    }
  }, [initialPersonaId]);
  const [filterMode, setFilterMode] = useState<'most_requested' | 'prophets' | 'disciples' | 'archetype' | 'era'>('most_requested');
  const [selectedArchetype, setSelectedArchetype] = useState<PersonaArchetype | 'all'>('all');
  const [selectedEra, setSelectedEra] = useState<BiblicalEra | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPersonaInfo, setShowPersonaInfo] = useState(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiConfig, setAiConfig] = useState(personaAIService.getConfig());
  const [apiKeyInput, setApiKeyInput] = useState(aiConfig.geminiApiKey || '');
  const [groqKeyInput, setGroqKeyInput] = useState(aiConfig.groqApiKey || '');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [suggestedReplies, setSuggestedReplies] = useState<string[]>(() => {
    return personaAIService.getModernEraInquiry(BIBLICAL_PERSONAS[0]).replies;
  });
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [isTickerPaused, setIsTickerPaused] = useState(false);
  const [tickerSpeed, setTickerSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [tickerMode, setTickerMode] = useState<'tv' | 'static'>('tv');
  const [isMobileGalleryOpen, setIsMobileGalleryOpen] = useState(false);
  const chatPanelRef = useRef<HTMLDivElement>(null);

  const tickerDuration = useMemo(() => {
    if (tickerSpeed === 'slow') return '180s'; // 0.25x (lenta e contemplativa)
    if (tickerSpeed === 'fast') return '90s';   // 0.5x (velocidade máxima permitida)
    return '115s';                              // 0.4x (suave e serena)
  }, [tickerSpeed]);

  const [isCleanMode, setIsCleanMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('biblia_on_clean_chat_mode') === 'true';
    }
    return false;
  });

  const toggleCleanMode = () => {
    setIsCleanMode(prev => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem('biblia_on_clean_chat_mode', String(next));
      }
      return next;
    });
  };
  
  const [messages, setMessages] = useState<DialogMessage[]>([
    {
      id: 'init_welcome',
      sender: 'persona',
      text: `A paz esteja convosco. Eu sou Jesus Cristo, o Filho Primogênito de Deus e o Bom Pastor. Quem me segue nunca andará em escuridão, mas terá a luz da vida. O que gostarias de aprender comigo hoje?`,
      scriptures: BIBLICAL_PERSONAS[0].scriptureSources,
      timestamp: Date.now()
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [upgradeNotice, setUpgradeNotice] = useState<ModelUpgradeEvent | null>(aiModelLifecycleService.getLastNotice());
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [streamedText, setStreamedText] = useState<string>('');
  const streamingIntervalRef = useRef<any>(null);
  const fullTextPendingRef = useRef<string>('');

  // Capacidade 5: Guardar nos Favoritos / Meu Caderno de Fé
  const [savedFavorites, setSavedFavorites] = useState<SavedTeaching[]>(() => {
    try {
      const stored = localStorage.getItem('biblia_on_saved_teachings');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);
  const [favoriteToast, setFavoriteToast] = useState<string | null>(null);

  // Capacidade Revolucionária 1: 🏛️ Mesa Redonda Bíblica (Diálogo Simultâneo entre Testemunhas da Fé)
  const [isRoundtableActive, setIsRoundtableActive] = useState<boolean>(false);
  const [roundtableMembers, setRoundtableMembers] = useState<BiblicalPersona[]>(() => {
    const defaultIds = ['jo', 'abraao', 'paulo'];
    return defaultIds.map(id => resolveBiblicalPersona(id)).filter(Boolean) as BiblicalPersona[];
  });
  const [showRoundtableModal, setShowRoundtableModal] = useState<boolean>(false);
  const [roundtableSearchTerm, setRoundtableSearchTerm] = useState<string>('');

  // Capacidade Revolucionária 2: 🎧 Modo Contemplativo (Harpa Antiga de Davi & Sons Bíblicos)
  const [contemplative, setContemplative] = useState<ContemplativeState>(() =>
    contemplativeAudioService.getState()
  );
  const [showContemplativePanel, setShowContemplativePanel] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = contemplativeAudioService.subscribe(setContemplative);
    return unsubscribe;
  }, []);

  const activeSoundscape = useMemo(
    () => SOUNDSCAPE_PRESETS.find(s => s.id === contemplative.presetId) || SOUNDSCAPE_PRESETS[0],
    [contemplative.presetId]
  );

  // Capacidade Revolucionária 3: 📜 Gerador de Pergaminhos Sagrados (Arte Digital Antiga)
  const [parchmentTarget, setParchmentTarget] = useState<{
    text: string;
    scriptures?: string[];
    personaName: string;
    personaTitle: string;
    avatarSymbol: string;
  } | null>(null);
  const [parchmentThemeId, setParchmentThemeId] = useState<ParchmentThemeId>('pergaminho_classico');
  const [parchmentIncludeQuestion, setParchmentIncludeQuestion] = useState<boolean>(false);

  // Capacidade Revolucionária 4: 🗺️ Teletransporte ao Local Bíblico (Onde esta personagem pisou)
  const personaPlaces = useMemo(() => getPlacesForPersona(selectedPersona), [selectedPersona]);
  const [showTeleportModal, setShowTeleportModal] = useState<boolean>(false);
  const [teleportPlace, setTeleportPlace] = useState<ExtendedBiblicalPlace>(() => personaPlaces[0]);

  useEffect(() => {
    if (personaPlaces.length > 0) {
      setTeleportPlace(personaPlaces[0]);
    }
  }, [personaPlaces]);

  // Capacidade Revolucionária 5: 🤝 Resolução de Dúvidas Difíceis a Duas Vozes (Harmonia Bíblica)
  const [showTwoVoicesModal, setShowTwoVoicesModal] = useState<boolean>(false);
  const [twoVoicesCustomQuestion, setTwoVoicesCustomQuestion] = useState<string>('');
  const [twoVoicesPair, setTwoVoicesPair] = useState<[string, string]>(['paulo', 'tiago_irmao_jesus']);

  const twoVoicesTopics = useMemo(
    () => [
      {
        id: 'fe_obras',
        title: 'Fé ou Obras: Como Somos Salvos?',
        refs: 'Romanos 3:28 • Tiago 2:24',
        pair: ['paulo', 'tiago_irmao_jesus'] as [string, string],
        question: 'Paulo escreveu que somos justificados pela fé sem obras da lei, mas Tiago diz que a fé sem obras é morta. Como vocês harmonizam esses dois ensinamentos?'
      },
      {
        id: 'ver_deus',
        title: 'Alguém Já Viu Deus ou Ninguém Pode Vê-lo?',
        refs: 'Êxodo 33:20 • João 1:18',
        pair: ['moises', 'joao_apostolo'] as [string, string],
        question: 'Em Êxodo diz que Jeová falava face a face com Moisés, mas João escreveu que nenhum homem jamais viu a Deus. Como harmonizar essas passagens?'
      },
      {
        id: 'harmonia_evangelhos',
        title: 'Harmonia dos Evangelhos nos Detalhes',
        refs: 'Mateus 20:30 • Lucas 18:35',
        pair: ['mateus_apostolo', 'lucas_evangelista'] as [string, string],
        question: 'Por que alguns relatos dos Evangelhos trazem pormenores diferentes sobre os mesmos milagres e acontecimentos de Jesus?'
      },
      {
        id: 'ceu_terra',
        title: 'Vida no Céu ou Paraíso na Terra?',
        refs: 'Salmo 37:29 • Apocalipse 14:1-3',
        pair: ['davi', 'joao_apostolo'] as [string, string],
        question: 'Davi escreveu que os justos herdarão a terra para sempre, e o Apocalipse fala dos 144.000 no céu. Como se harmonizam essas duas esperanças?'
      },
      {
        id: 'justica_misericordia',
        title: 'Deus de Justiça ou Deus de Misericórdia?',
        refs: 'Ezequiel 18:23 • 2 Pedro 3:9',
        pair: ['ezequiel', 'pedro'] as [string, string],
        question: 'Como harmonizar os juízos rigorosos do Antigo Testamento com a grande paciência e misericórdia de Deus ensinada aos cristãos?'
      }
    ],
    []
  );

  const handleLaunchTwoVoices = (pairIds: [string, string], questionText: string) => {
    const q = questionText.trim();
    if (!q) return;
    const members = pairIds.map(id => resolveBiblicalPersona(id)).filter(Boolean);
    if (members.length < 2) return;

    setRoundtableMembers(members);
    setIsRoundtableActive(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_roundtable_active', 'true');
    }
    setShowTwoVoicesModal(false);
    setTwoVoicesCustomQuestion('');
    handleSendMessage(q, members);
  };

  // Diferencial Impensável 1: 🎬 Teatro Bíblico Ao Vivo ("Estar Lá Dentro da Cena")
  const [showTheaterModal, setShowTheaterModal] = useState<boolean>(false);
  const [theaterWithAudio, setTheaterWithAudio] = useState<boolean>(true);
  const [activeTheaterScene, setActiveTheaterScene] = useState<BiblicalTheaterScene | null>(null);

  const handleStartTheaterScene = async (scene: BiblicalTheaterScene) => {
    const cast = scene.castIds.map(id => resolveBiblicalPersona(id)).filter(Boolean);
    if (cast.length === 0) return;

    speechService.stop();
    setIsSpeakingId(null);
    setShowTheaterModal(false);
    setActiveTheaterScene(scene);
    setRoundtableMembers(cast);
    setIsRoundtableActive(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_roundtable_active', 'true');
    }

    if (theaterWithAudio) {
      contemplativeAudioService.start(scene.soundscapeId);
    }

    const introMsg: DialogMessage = {
      id: `theater_intro_${Date.now()}`,
      sender: 'persona',
      text: `🎬 **CENA AO VIVO: ${scene.title.toUpperCase()}**\n📍 *${scene.location}* (${scene.scriptureRef})\n\n${scene.summary}\n\n*(Está agora dentro da cena. Pode ouvir cada testemunha ou enviar qualquer pergunta no chat abaixo!)*`,
      scriptures: [scene.scriptureRef],
      timestamp: Date.now(),
      personaName: 'Narrador Bíblico',
      avatarSymbol: scene.icon
    };

    setMessages([introMsg]);
    setSuggestedReplies(scene.observerPrompts);

    for (let i = 0; i < scene.openingLines.length; i++) {
      await new Promise(r => setTimeout(r, 450));
      const line = scene.openingLines[i];
      const speaker = resolveBiblicalPersona(line.personaId);
      const lineMsg: DialogMessage = {
        id: `theater_line_${scene.id}_${i}_${Date.now()}`,
        sender: 'persona',
        text: line.text,
        scriptures: line.scriptures,
        timestamp: Date.now() + i * 20,
        personaId: speaker.id,
        personaName: speaker.name,
        avatarSymbol: speaker.avatarSymbol
      };
      setMessages(prev => [...prev, lineMsg]);
    }
  };

  // Diferencial Impensável 3: 🕰️ Contemporâneos Vivos ("Quem Estava Vivo ao Mesmo Tempo?")
  const [showContemporariesModal, setShowContemporariesModal] = useState<boolean>(false);
  const contemporaries = useMemo(
    () => getContemporariesForPersona(selectedPersona),
    [selectedPersona]
  );

  const handlePairContemporary = (other: BiblicalPersona) => {
    const pair = [selectedPersona, other];
    setRoundtableMembers(pair);
    setIsRoundtableActive(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('biblia_on_roundtable_active', 'true');
    }
    setShowContemporariesModal(false);

    const joinMsg: DialogMessage = {
      id: `contemp_join_${Date.now()}`,
      sender: 'persona',
      text: `🕰️ **Encontro de Contemporâneos (${selectedPersona.eraLabel}):**\n**${selectedPersona.name}** e **${other.name}** estão agora reunidos na mesma conversa! Faça uma pergunta para ouvir os dois lados da mesma época bíblica.`,
      scriptures: other.scriptureSources.slice(0, 2),
      timestamp: Date.now(),
      personaId: other.id,
      personaName: other.name,
      avatarSymbol: other.avatarSymbol
    };
    setMessages(prev => [...prev, joinMsg]);
  };

  const parchmentPreviewUrl = useMemo(() => {
    if (!parchmentTarget) return '';
    return renderSacredParchmentDataUrl({
      personaName: parchmentTarget.personaName,
      personaTitle: parchmentTarget.personaTitle,
      avatarSymbol: parchmentTarget.avatarSymbol,
      rawText: parchmentTarget.text,
      scriptures: parchmentTarget.scriptures,
      themeId: parchmentThemeId,
      includeModernQuestion: parchmentIncludeQuestion
    });
  }, [parchmentTarget, parchmentThemeId, parchmentIncludeQuestion]);

  const handleOpenParchment = (msg: DialogMessage) => {
    const speaker = msg.personaId ? resolveBiblicalPersona(msg.personaId) : selectedPersona;
    setParchmentTarget({
      text: msg.text,
      scriptures: msg.scriptures,
      personaName: msg.personaName || speaker.name,
      personaTitle: speaker.title,
      avatarSymbol: msg.avatarSymbol || speaker.avatarSymbol
    });
  };

  const handleDownloadParchment = () => {
    if (!parchmentPreviewUrl || !parchmentTarget) return;
    const slug = parchmentTarget.personaName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');
    const link = document.createElement('a');
    link.href = parchmentPreviewUrl;
    link.download = `pergaminho-${slug}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setFavoriteToast('Pergaminho sagrado descarregado em PNG!');
    setTimeout(() => setFavoriteToast(null), 2600);
  };

  const handleShareParchment = async () => {
    if (!parchmentPreviewUrl || !parchmentTarget) return;
    const slug = parchmentTarget.personaName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');
    const file = await dataUrlToPngFile(parchmentPreviewUrl, `pergaminho-${slug}.png`);

    if (
      file &&
      typeof navigator !== 'undefined' &&
      'share' in navigator &&
      typeof navigator.canShare === 'function' &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share({
          title: `Pergaminho Sagrado — ${parchmentTarget.personaName}`,
          text: `Palavra bíblica de ${parchmentTarget.personaName} na BIBLIA ON`,
          files: [file]
        });
        return;
      } catch {
        // Utilizador cancelou ou dispositivo recusou partilha nativa; segue para fallback
      }
    }

    handleDownloadParchment();
    handleShareWhatsApp(parchmentTarget.text, parchmentTarget.scriptures);
  };

  const toggleRoundtableMode = () => {
    setIsRoundtableActive(prev => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem('biblia_on_roundtable_active', String(next));
      }
      return next;
    });
  };

  const handleSelectRoundtablePreset = (preset: RoundtablePreset) => {
    const resolved = preset.memberIds.map(id => resolveBiblicalPersona(id)).filter(Boolean) as BiblicalPersona[];
    if (resolved.length > 0) {
      setRoundtableMembers(resolved);
      setIsRoundtableActive(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('biblia_on_roundtable_active', 'true');
      }
      setShowRoundtableModal(false);
    }
  };

  const handleToggleRoundtableMember = (persona: BiblicalPersona) => {
    setRoundtableMembers(prev => {
      const exists = prev.some(p => p.id === persona.id);
      if (exists) {
        if (prev.length <= 2) return prev; // Mantém no mínimo 2 participantes
        return prev.filter(p => p.id !== persona.id);
      } else {
        if (prev.length >= 4) return prev; // No máximo 4 participantes na mesa
        return [...prev, persona];
      }
    });
  };

  const handleToggleFavorite = (msg: DialogMessage) => {
    setSavedFavorites(prev => {
      const exists = prev.some(f => f.id === msg.id);
      let updated: SavedTeaching[];
      if (exists) {
        updated = prev.filter(f => f.id !== msg.id);
        setFavoriteToast('Ensinamento removido dos favoritos');
      } else {
        const item: SavedTeaching = {
          id: msg.id,
          personaId: selectedPersona.id,
          personaName: selectedPersona.name,
          avatarSymbol: selectedPersona.avatarSymbol,
          text: msg.text,
          scriptures: msg.scriptures,
          savedAt: Date.now()
        };
        updated = [item, ...prev];
        setFavoriteToast('⭐ Salvo no seu Caderno de Favoritos!');
      }
      try {
        localStorage.setItem('biblia_on_saved_teachings', JSON.stringify(updated));
      } catch {}
      setTimeout(() => setFavoriteToast(null), 3000);
      return updated;
    });
  };

  const isFavorite = (msgId: string) => savedFavorites.some(f => f.id === msgId);

  // Capacidade 2: Bíblia Interativa com 1 Clique (Visualizador de Versículo)
  const [activeVersePreview, setActiveVersePreview] = useState<{
    reference: string;
    text: string;
    bookId?: string;
    chapter?: number;
  } | null>(null);

  const handleOpenVerse = async (refString: string) => {
    const clean = refString.trim();
    const matched = SAMPLE_VERSES.find(v => {
      const fullName = `${v.bookName} ${v.chapter}:${v.verse}`.toLowerCase();
      return clean.toLowerCase().includes(fullName) || fullName.includes(clean.toLowerCase());
    });

    if (matched) {
      setActiveVersePreview({
        reference: `${matched.bookName} ${matched.chapter}:${matched.verse}`,
        text: matched.text,
        bookId: matched.bookId,
        chapter: matched.chapter
      });
      return;
    }

    await ensureFullBibleLoaded();
    const fullMatch = lookupVerseByReference(clean);
    if (fullMatch) {
      setActiveVersePreview(fullMatch);
      return;
    }

    const parts = clean.split(' ');
    const chapVer = parts[parts.length - 1] || '1';
    const chapNum = parseInt(chapVer.split(':')[0] || '1', 10) || 1;

    setActiveVersePreview({
      reference: clean,
      text: `Texto sagrado registado nas Escrituras Sagradas. Clique abaixo para abrir o capítulo completo no Explorador Bíblico.`,
      bookId: 'gen',
      chapter: chapNum
    });
  };

  // Capacidade 3: Partilhar no WhatsApp com 1 Toque
  const handleShareWhatsApp = (text: string, scriptures?: string[]) => {
    const cleanText = text.replace(/\*\*/g, '').slice(0, 950);
    const scriptureText = scriptures && scriptures.length > 0 ? `\n\n📖 *Base Bíblica:* ${scriptures.join('; ')}` : '';
    const shareMsg = `✨ *Palavra de Fé com ${selectedPersona.name}* (${selectedPersona.title})\n\n"${cleanText}"${scriptureText}\n\n🌟 *BIBLIA ON:* https://biblia-on.vercel.app`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMsg)}`;
    window.open(url, '_blank');
  };

  // Capacidade 4: Troca Rápida de Ponto de Vista (Perguntar a Outra Personagem)
  const getCompanionPersonas = (personaId: string): BiblicalPersona[] => {
    const companionsMap: Record<string, string[]> = {
      jesus_cristo: ['pedro', 'joao_apostolo', 'paulo'],
      moises: ['josue', 'arao', 'elias'],
      davi: ['jonatas', 'salomao', 'samuel'],
      salomao: ['davi', 'daniel', 'paulo'],
      pedro: ['paulo', 'joao_apostolo', 'andre_apostolo'],
      paulo: ['pedro', 'timoteo', 'silas'],
      abraao: ['sara', 'isaque', 'melquisedeque'],
      elias: ['eliseu', 'moises', 'joao_batista'],
      daniel: ['sadraque_mesaque_abednego', 'ezequiel', 'jeremias'],
      ester: ['mardoqueu', 'rute', 'abigail'],
      noe: ['sem', 'matusalem', 'enoque'],
      lo: ['abraao', 'noe', 'pedro'],
      zaqueu: ['mateus_apostolo', 'nicodemos', 'jesus_cristo'],
      nicodemos: ['jose_egito', 'zaqueu', 'jesus_cristo'],
      apolo_pregador: ['priscila_aquila', 'paulo', 'silas'],
      naama_sirio: ['eliseu', 'cornelio', 'davi']
    };

    const ids = companionsMap[personaId] || ['jesus_cristo', 'abraao', 'davi'];
    return ids
      .map(id => BIBLICAL_PERSONAS.find(p => p.id === id))
      .filter((p): p is BiblicalPersona => Boolean(p));
  };

  const handleSwitchToCompanion = (comp: BiblicalPersona) => {
    setSelectedPersona(comp);
    const followUp = `Paz seja contigo, ${comp.name}. Estava a refletir sobre as Escrituras e gostaria de ouvir também a tua perspectiva sobre este assunto.`;
    handleSendMessage(followUp);
  };

  // Capacidade 6: Baixar / Imprimir Estudo Bíblico
  const handleExportStudy = () => {
    if (messages.length === 0) return;
    const lines: string[] = [
      `=============================================================`,
      `📖 BIBLIA ON — ESTUDO BÍBLICO E DIÁLOGO COM PERSONAGENS`,
      `Personagem: ${selectedPersona.name} (${selectedPersona.title})`,
      `Período Bíblico: ${selectedPersona.historicalPeriod} (${selectedPersona.eraLabel})`,
      `Data do Registro: ${new Date().toLocaleDateString('pt-BR')}`,
      `=============================================================\n`
    ];

    messages.forEach(m => {
      const senderName = m.sender === 'user' ? 'ESTUDANTE' : selectedPersona.name.toUpperCase();
      const time = new Date(m.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      lines.push(`[${time}] ${senderName}:`);
      lines.push(m.text.replace(/\*\*/g, ''));
      if (m.scriptures && m.scriptures.length > 0) {
        lines.push(`Base Bíblica: ${m.scriptures.join('; ')}`);
      }
      lines.push('\n-------------------------------------------------------------\n');
    });

    lines.push(`\nEstudo gerado na plataforma BIBLIA ON: https://biblia-on.vercel.app\nO Conhecimento Bíblico ao alcance de todos.`);

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Estudo_Biblico_${selectedPersona.id}_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleMic = async () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      setMicNotice(null);
      return;
    }

    const supported = speechService.isRecognitionSupported();
    if (!supported) {
      const perm = await speechService.requestMicrophonePermission();
      if (!perm) {
        setMicNotice('Reconhecimento de voz não suportado nativamente. Recomendamos o Google Chrome ou Edge.');
        setTimeout(() => setMicNotice(null), 5000);
        return;
      }
    }

    setMicNotice(`🎙️ Ouvindo a sua voz... Fale a sua pergunta para ${selectedPersona.name} agora...`);
    const ok = speechService.startListening({
      onStart: () => {
        setIsListening(true);
      },
      onResult: (transcript, isFinal) => {
        setInputQuery(transcript);
        if (isFinal) {
          setIsListening(false);
          setMicNotice('Pergunta captada com sucesso! Clique no botão de enviar.');
          setTimeout(() => setMicNotice(null), 3500);
        }
      },
      onError: (err) => {
        setIsListening(false);
        setMicNotice(err);
        setTimeout(() => setMicNotice(null), 5000);
      },
      onEnd: () => {
        setIsListening(false);
      }
    }, 'pt-BR');

    if (!ok) {
      setIsListening(false);
    }
  };

  const renderFormattedMessage = (text: string, isPersona: boolean) => {
    const paragraphs = text.split('\n\n').filter(Boolean);

    return (
      <div className="space-y-2.5">
        {paragraphs.map((p, idx) => {
          const formattedParts = p.split(/(\*\*[^*]+\*\*)/g).map((sub, i) => {
            if (sub.startsWith('**') && sub.endsWith('**')) {
              return (
                <strong key={i} className="text-[#D4AF37] font-semibold">
                  {sub.slice(2, -2)}
                </strong>
              );
            }
            return sub;
          });

          return (
            <p key={idx} className="font-serif text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-100">
              {isPersona && idx === 0 && !p.startsWith('"') && !p.startsWith('“') ? `“${p}` : p}{isPersona && idx === paragraphs.length - 1 && !p.endsWith('"') && !p.endsWith('”') ? '”' : ''}
            </p>
          );
        })}
      </div>
    );
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Carregar histórico persistente do IndexedDB ao trocar de personagem
  useEffect(() => {
    let active = true;
    getPersonaConversation(selectedPersona.id).then(saved => {
      if (!active) return;
      if (saved && saved.messages && saved.messages.length > 0) {
        setMessages(saved.messages);
      } else {
        let greeting = `A paz seja contigo. Eu sou ${selectedPersona.name} (${selectedPersona.archetypeLabel}). Como testemunha dos propósitos sagrados de Deus durante ${selectedPersona.historicalPeriod}, estou pronto para conversar contigo. O que tens no coração para inquirir hoje?`;
        
        if (selectedPersona.id === 'jesus_cristo') {
          greeting = `A paz esteja convosco. Eu sou Jesus Cristo, o Filho Primogênito de Deus e o Bom Pastor. Quem me segue nunca andará em escuridão, mas terá a luz da vida. O que gostarias de aprender comigo hoje?`;
        }

        const freshMsg: DialogMessage = {
          id: `init_${Date.now()}`,
          sender: 'persona',
          text: greeting,
          scriptures: selectedPersona.scriptureSources,
          timestamp: Date.now()
        };
        setMessages([freshMsg]);
      }
    });

    return () => { active = false; };
  }, [selectedPersona.id]);

  // Salvar histórico no IndexedDB automaticamente a cada mensagem enviada ou recebida
  useEffect(() => {
    if (messages.length > 1) {
      savePersonaConversation(selectedPersona.id, selectedPersona.name, messages);
    }
  }, [messages, selectedPersona.id, selectedPersona.name]);

  // Carrega vozes do sistema operacional
  useEffect(() => {
    const updateVoices = () => {
      const pt = speechService.getPortugueseVoices();
      setAvailableVoices(pt.length > 0 ? pt : speechService.getVoices());
    };
    updateVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = aiModelLifecycleService.onModelUpgraded((evt) => {
      setUpgradeNotice(evt);
      setAiConfig(personaAIService.getConfig());
      setTimeout(() => setUpgradeNotice(null), 12000);
    });
    return () => {
      unsubscribe();
      if (streamingIntervalRef.current) {
        clearInterval(streamingIntervalRef.current);
      }
    };
  }, []);

  const acousticPreset = useMemo(() => {
    return speechService.getPersonaAcousticPreset(selectedPersona);
  }, [selectedPersona]);

  // Lista curada de conversas mais requisitadas
  const mostRequestedList = useMemo(() => {
    return MOST_REQUESTED_PERSONA_IDS
      .map(id => BIBLICAL_PERSONAS.find(p => p.id === id))
      .filter((p): p is BiblicalPersona => Boolean(p));
  }, []);

  // Lista dos Doze Discípulos de Jesus
  const twelveDisciplesList = useMemo(() => {
    return TWELVE_DISCIPLES_IDS
      .map(id => BIBLICAL_PERSONAS.find(p => p.id === id))
      .filter((p): p is BiblicalPersona => Boolean(p));
  }, []);

  // Lista dos Santos Profetas de Deus
  const prophetsList = useMemo(() => {
    return PROPHETS_PERSONA_IDS
      .map(id => BIBLICAL_PERSONAS.find(p => p.id === id))
      .filter((p): p is BiblicalPersona => Boolean(p));
  }, []);

  // Lista filtrada de personagens por arquétipo/papel bíblico ou era
  const filteredPersonas = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return BIBLICAL_PERSONAS.filter(p => {
      let matchCategory = true;
      if (filterMode === 'most_requested') {
        matchCategory = MOST_REQUESTED_PERSONA_IDS.includes(p.id);
      } else if (filterMode === 'prophets') {
        matchCategory = PROPHETS_PERSONA_IDS.includes(p.id);
      } else if (filterMode === 'disciples') {
        matchCategory = TWELVE_DISCIPLES_IDS.includes(p.id);
      } else if (filterMode === 'archetype') {
        matchCategory = selectedArchetype === 'all' || p.archetype === selectedArchetype;
      } else {
        matchCategory = selectedEra === 'all' || p.era === selectedEra;
      }

      const matchQuery = !q || 
        p.name.toLowerCase().includes(q) || 
        p.title.toLowerCase().includes(q) ||
        p.archetypeLabel.toLowerCase().includes(q) ||
        p.eraLabel.toLowerCase().includes(q) ||
        p.keyThemes.some(t => t.toLowerCase().includes(q));

      return matchCategory && matchQuery;
    });
  }, [filterMode, selectedArchetype, selectedEra, searchQuery]);

  const handleSelectPersona = (p: BiblicalPersona) => {
    setSelectedPersona(p);
    speechService.stop();
    setIsSpeakingId(null);

    const inquiry = personaAIService.getModernEraInquiry(p);
    setSuggestedReplies(inquiry.replies);

    let greeting = `A paz seja contigo. Eu sou ${p.name}, ${p.title} (${p.historicalPeriod}). O que gostarias de me perguntar sobre a minha caminhada nas Escrituras?`;
    if (p.id === 'jesus_cristo') {
      greeting = `A paz esteja convosco. Eu sou Jesus Cristo, o Filho de Deus e o Bom Pastor. Em que posso edificar o teu coração com as palavras que ouvi de meu Pai?`;
    }

    if (aiConfig.askAboutModernEra) {
      greeting += `\n\n💬 **E diz-me uma coisa sobre o vosso tempo moderno:**\n${inquiry.question}`;
    }

    setMessages([
      {
        id: `welcome_${p.id}_${Date.now()}`,
        sender: 'persona',
        text: greeting,
        scriptures: p.scriptureSources,
        timestamp: Date.now()
      }
    ]);

    setIsMobileGalleryOpen(false);

    // Em dispositivos móveis ou telas estreitas, rola suavemente até o painel de chat
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && chatPanelRef.current) {
      chatPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCreateDynamicPersona = () => {
    if (!searchQuery.trim()) return;
    const dynamicPersona = resolveBiblicalPersona(searchQuery.trim());
    setSelectedPersona(dynamicPersona);
    const inquiry = personaAIService.getModernEraInquiry(dynamicPersona);
    setSuggestedReplies(inquiry.replies);

    let dynGreeting = `A paz seja contigo. Sou ${dynamicPersona.name}, ${dynamicPersona.title} (${dynamicPersona.historicalPeriod}). Pergunta-me o que desejas saber sobre o relato sagrado das Escrituras.`;
    if (aiConfig.askAboutModernEra) {
      dynGreeting += `\n\n💬 **E diz-me uma coisa sobre o vosso tempo moderno:**\n${inquiry.question}`;
    }

    setMessages([
      {
        id: `welcome_dyn_${Date.now()}`,
        sender: 'persona',
        text: dynGreeting,
        scriptures: dynamicPersona.scriptureSources,
        timestamp: Date.now()
      }
    ]);
  };

  const handleSendMessage = (textToSend?: string, overrideMembers?: BiblicalPersona[]) => {
    const q = (textToSend || inputQuery).trim();
    if (!q) return;
    completeDailyMission('personaChat');

    const userMsg: DialogMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setSuggestedReplies([]);
    setIsGeneratingAI(true);

    // Mesa Redonda Bíblica ou Resolução a Duas Vozes
    if (isRoundtableActive || (overrideMembers && overrideMembers.length > 0)) {
      setTimeout(async () => {
        try {
          const sourceMembers = overrideMembers && overrideMembers.length > 0 ? overrideMembers : roundtableMembers;
          const activeMembers = sourceMembers.length > 0 ? sourceMembers : [selectedPersona];
          const priorTurns: { personaName: string; text: string }[] = [];

          for (let i = 0; i < activeMembers.length; i++) {
            const member = activeMembers[i];
            const localBase = generatePersonaResponse(member, q);
            const historyForAI = messages.map(m => ({ sender: m.sender, text: m.text }));

            const interactive = await personaAIService.generateInteractiveResponse(
              member,
              q,
              historyForAI,
              localBase.responseText,
              localBase.scriptureBasis,
              {
                participants: activeMembers,
                turnIndex: i,
                priorTurns: [...priorTurns]
              }
            );

            const personaMsg: DialogMessage = {
              id: `roundtable_${member.id}_${Date.now()}_${i}`,
              sender: 'persona',
              text: interactive.fullResponseWithQuestion,
              scriptures: interactive.scriptureBasis,
              timestamp: Date.now() + i * 30,
              personaId: member.id,
              personaName: member.name,
              avatarSymbol: member.avatarSymbol
            };

            priorTurns.push({ personaName: member.name, text: interactive.fullResponseWithQuestion });
            setMessages(prev => [...prev, personaMsg]);

            if (i < activeMembers.length - 1) {
              await new Promise(r => setTimeout(r, 450));
            }
          }
        } catch (err) {
          console.error('Erro na Mesa Redonda Bíblica:', err);
        } finally {
          setIsGeneratingAI(false);
        }
      }, 350);
      return;
    }

    // Modo Individual (Solo): Resposta com o Mentor Selecionado
    setTimeout(async () => {
      try {
        const localBase = generatePersonaResponse(selectedPersona, q);
        const historyForAI = messages.map(m => ({ sender: m.sender, text: m.text }));

        const interactive = await personaAIService.generateInteractiveResponse(
          selectedPersona,
          q,
          historyForAI,
          localBase.responseText,
          localBase.scriptureBasis
        );

        const personaMsgId = `persona_${Date.now()}`;
        const fullText = interactive.fullResponseWithQuestion;

        if (aiConfig.speedLevel === 'fast') {
          // Nível 3: Rápido / Instantâneo
          const personaMsg: DialogMessage = {
            id: personaMsgId,
            sender: 'persona',
            text: fullText,
            scriptures: interactive.scriptureBasis,
            timestamp: Date.now()
          };
          setMessages(prev => [...prev, personaMsg]);
        } else {
          // Níveis 1 e 2: Digitação Dinâmica em Tempo Real
          // 'slow' (Solene): 32ms por caractere
          // 'normal' (Natural): 14ms por 2 caracteres
          const stepDelay = aiConfig.speedLevel === 'slow' ? 32 : 14;
          const chunkSize = aiConfig.speedLevel === 'slow' ? 1 : 2;

          fullTextPendingRef.current = fullText;
          setStreamingMessageId(personaMsgId);
          setStreamedText('');

          let currentIndex = 0;
          if (streamingIntervalRef.current) clearInterval(streamingIntervalRef.current);

          streamingIntervalRef.current = setInterval(() => {
            currentIndex += chunkSize;
            if (currentIndex >= fullText.length) {
              clearInterval(streamingIntervalRef.current);
              streamingIntervalRef.current = null;
              setStreamingMessageId(null);
              setStreamedText('');
              const completeMsg: DialogMessage = {
                id: personaMsgId,
                sender: 'persona',
                text: fullText,
                scriptures: interactive.scriptureBasis,
                timestamp: Date.now()
              };
              setMessages(prev => [...prev, completeMsg]);
            } else {
              setStreamedText(fullText.slice(0, currentIndex));
            }
          }, stepDelay);
        }

        if (aiConfig.showQuickReplies) {
          setSuggestedReplies(interactive.suggestedUserReplies);
        }
      } catch (err) {
        console.error('Erro na resposta interativa da IA:', err);
      } finally {
        setIsGeneratingAI(false);
      }
    }, 350);
  };

  const handleSkipStreaming = () => {
    if (streamingIntervalRef.current && streamingMessageId) {
      clearInterval(streamingIntervalRef.current);
      streamingIntervalRef.current = null;
      const fullText = fullTextPendingRef.current;
      setStreamingMessageId(null);
      setStreamedText('');
      const completeMsg: DialogMessage = {
        id: streamingMessageId,
        sender: 'persona',
        text: fullText,
        scriptures: selectedPersona.scriptureSources,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, completeMsg]);
    }
  };

  const handleClearChat = () => {
    speechService.stop();
    setIsSpeakingId(null);
    clearPersonaConversation(selectedPersona.id);
    setMessages([]);
  };

  const handleSpeak = (id: string, text: string, speakerPersonaId?: string) => {
    if (isSpeakingId === id) {
      speechService.stop();
      setIsSpeakingId(null);
    } else {
      const personaToUse = speakerPersonaId 
        ? (resolveBiblicalPersona(speakerPersonaId) || selectedPersona) 
        : selectedPersona;
      const speedMultiplier = 
        aiConfig.speedLevel === 'slow' ? 0.85 :
        aiConfig.speedLevel === 'fast' ? 1.22 : 1.0;
      speechService.speakPersona(text, personaToUse, () => setIsSpeakingId(null), undefined, speedMultiplier);
      setIsSpeakingId(id);
    }
  };

  const handleTestVoice = () => {
    let testPhrase = `A paz seja contigo. Eu sou ${selectedPersona.name}, ${selectedPersona.title}. Esta é a minha voz personalizada nas Escrituras.`;
    if (selectedPersona.id === 'jesus_cristo') {
      testPhrase = `A paz esteja convosco. Eu sou Jesus Cristo, o Bom Pastor que dá a vida pelas ovelhas.`;
    }
    speechService.speakPersona(testPhrase, selectedPersona);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const archetypesList: Array<{ id: PersonaArchetype | 'all'; label: string; icon: string }> = [
    { id: 'all', label: 'Todos os Papéis', icon: '✨' },
    { id: 'filho_de_deus', label: 'Jesus Cristo', icon: '🕊️' },
    { id: 'anjo_celestial', label: 'Mensageiros Celestiais (Anjos)', icon: '✨' },
    { id: 'profeta', label: 'Profetas', icon: '🔥' },
    { id: 'rei', label: 'Reis & Líderes', icon: '👑' },
    { id: 'juiz', label: 'Juízes & Valentes', icon: '⚖️' },
    { id: 'mentor_patriarca', label: 'Patriarcas & Mentores', icon: '⛺' },
    { id: 'apostolo_missionario', label: 'Apóstolos', icon: '⛵' },
    { id: 'mulher_de_fe', label: 'Mulheres de Fé', icon: '🌸' },
    { id: 'advertencia_opositor', label: 'Advertências Bíblicas', icon: '⚠️' }
  ];

  const eras: Array<{ id: BiblicalEra | 'all'; label: string; icon: string }> = [
    { id: 'all', label: 'Todas as Eras', icon: '✨' },
    { id: 'messias', label: 'Jesus Cristo', icon: '🕊️' },
    { id: 'origens', label: 'Origens & Éden', icon: '🌿' },
    { id: 'patriarcas', label: 'Patriarcas', icon: '⛺' },
    { id: 'exodo', label: 'Êxodo & Deserto', icon: '🔥' },
    { id: 'juizes', label: 'Juízes', icon: '⚖️' },
    { id: 'monarquia', label: 'Monarquia', icon: '👑' },
    { id: 'profetas', label: 'Profetas', icon: '📜' },
    { id: 'exilio', label: 'Exílio & Retorno', icon: '🏛️' },
    { id: 'evangelhos', label: 'Dias do Messias', icon: '📖' },
    { id: 'apostolos', label: 'Expansão Apostólica', icon: '⛵' },
    { id: 'apocalipse', label: 'Apocalipse', icon: '👑' }
  ];

  // Perguntas existenciais de aconselhamento pastoral/mentoria
  const lifeGuidancePrompts = [
    { label: 'Como vencer a ansiedade e o medo?', query: 'Como vencer o medo, a ansiedade e a incerteza do amanhã?' },
    { label: 'Como suportar uma dor ou luto?', query: 'Estou passando por dor, sofrimento e perda, como suportar sem desfalecer?' },
    { label: 'Errei e pequei, como obter perdão?', query: 'Pequei e sinto o peso da culpa, há perdão verdadeiro para mim?' },
    { label: 'Como tomar decisões com sabedoria?', query: 'Preciso tomar uma decisão importante, como conhecer a vontade de Deus?' },
    { label: 'Como orar com sinceridade?', query: 'Como posso orar a Jeová de coração sincero e achegar-me a Ele?' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Diálogos Imersivos & Vozes Diferenciadas da Fé</span>
          </div>
          <h1 className="font-title text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Jesus Cristo & Figuras Bíblicas
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Meditação bíblica interativa com rigor exegético: converse com Jesus Cristo e com mais de {BIBLICAL_PERSONAS.length - 1} figuras e testemunhas das Escrituras Sagradas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setShowAIModal(true)}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/20 via-[#1E3E62] to-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-semibold hover:border-emerald-300 transition-all shadow-md hover:scale-[1.02] cursor-pointer"
            title="IA Ativa — Clique para alternar entre Groq Cloud e Google Gemini"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
            <Bot className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold text-white">IA Online Ativa:</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black tracking-wide ml-0.5 shadow-xs">
              {aiConfig.provider === 'groq' ? 'Groq Qwen 27B 🚀' : 'Gemini 2.0 ⚡'}
            </span>
          </button>
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Fidelidade Bíblica Rigorosa</span>
          </div>
          <button
            onClick={handleClearChat}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs hover:border-[#D4AF37] border border-transparent transition-all shadow-xs"
            title="Reiniciar conversa com esta persona"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Nova Conversa</span>
          </button>
        </div>
      </div>

      {/* SEÇÃO DESTACADA: LETREIRO CONTÍNUO DE TELEVISÃO (TV TICKER) */}
      <div className="bg-gradient-to-r from-[#0B192C] via-[#1E3E62] to-[#0B192C] border-2 border-[#D4AF37]/50 rounded-2xl p-3.5 sm:p-4 shadow-xl space-y-3 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex items-center space-x-2.5">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
            <div className="flex items-center space-x-2 flex-wrap">
              <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white font-mono text-[10px] font-black tracking-wider uppercase shadow-xs">
                TV AO VIVO
              </span>
              <h2 className="font-title text-sm sm:text-base md:text-lg font-bold text-white flex items-center space-x-2">
                <span>Letreiro das Personagens Bíblicas</span>
                <span className="text-[11px] font-normal text-[#D4AF37] px-2 py-0.5 rounded-full bg-[#0B192C] border border-[#D4AF37]/30">
                  {mostRequestedList.length} Destaques da Fé
                </span>
              </h2>
            </div>
          </div>

          {/* Controles do Letreiro de TV: Pausar/Rodar, Velocidade e Alternância de Modo */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {/* Botão Pausar / Rodar */}
            <button
              onClick={() => setIsTickerPaused(!isTickerPaused)}
              className={`px-2.5 py-1 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all border cursor-pointer ${
                isTickerPaused
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md ring-1 ring-amber-300'
                  : 'bg-[#0B192C] text-slate-200 border-slate-700 hover:border-[#D4AF37] hover:bg-[#1E3E62]'
              }`}
              title={isTickerPaused ? 'Retomar movimento do letreiro' : 'Pausar letreiro para clicar com calma'}
            >
              {isTickerPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-slate-950 fill-current" />
                  <span>Rodar</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-300 fill-current" />
                  <span>Pausar</span>
                </>
              )}
            </button>

            {/* Seletor de Velocidade do Letreiro (Velocidade Máxima Limitada a 0.5x) */}
            <div className="flex items-center bg-[#0B192C] border border-slate-700/80 rounded-xl p-0.5 text-[11px]">
              <button
                onClick={() => setTickerSpeed('slow')}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  tickerSpeed === 'slow' ? 'bg-[#1E3E62] text-[#D4AF37] font-bold shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
                title="Velocidade Muito Lenta (0.25x - 180s)"
              >
                0.25x
              </button>
              <button
                onClick={() => setTickerSpeed('normal')}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  tickerSpeed === 'normal' ? 'bg-[#1E3E62] text-[#D4AF37] font-bold shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
                title="Velocidade Suave de Leitura (0.4x - 115s)"
              >
                0.4x
              </button>
              <button
                onClick={() => setTickerSpeed('fast')}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  tickerSpeed === 'fast' ? 'bg-[#1E3E62] text-[#D4AF37] font-bold shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
                title="Velocidade Máxima (0.5x - 90s)"
              >
                0.5x
              </button>
            </div>

            {/* Alternador entre Letreiro Contínuo (TV) e Modo Grade Estática */}
            <button
              onClick={() => setTickerMode(tickerMode === 'tv' ? 'static' : 'tv')}
              className="px-2.5 py-1 rounded-xl bg-[#0B192C] text-slate-300 border border-slate-700/80 hover:border-[#D4AF37] text-xs flex items-center space-x-1 cursor-pointer"
              title="Alternar entre Letreiro Contínuo de TV e Grade Estática"
            >
              {tickerMode === 'tv' ? (
                <>
                  <Grid className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Ver Todos</span>
                </>
              ) : (
                <>
                  <Tv className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Modo TV</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <p className="flex items-center space-x-1.5">
            <span className="text-[#D4AF37] font-bold">💡 Dica de TV:</span>
            <span>O letreiro corre continuamente. Passa o rato ou toca por cima para pausar e clica em qualquer personagem ou módulo para abrir!</span>
          </p>
        </div>

        {/* MODO 1: LETREIRO CONTÍNUO DE TELEVISÃO (MARQUEE INFINITO E 100% CLICÁVEL: PERSONAGENS + MÓDULOS) */}
        {tickerMode === 'tv' ? (() => {
          const tickerModules: Array<{ id: string; label: string; icon: string; tab: string; context?: any }> = [
            { id: 'mod_explorer', label: 'Bíblia (66 Livros)', icon: '📖', tab: 'explorer' },
            { id: 'mod_tribunal', label: 'Tribunal Bíblico', icon: '⚖️', tab: 'lab', context: { subTab: 'tribunal' } },
            { id: 'mod_chronicle', label: 'Edição do Ano', icon: '🕰️', tab: 'lab', context: { subTab: 'chronicle' } },
            { id: 'mod_whatif', label: 'Simulador "E Se...?"', icon: '🧬', tab: 'lab', context: { subTab: 'whatif' } },
            { id: 'mod_journey', label: 'Jornadas Bíblicas', icon: '🧭', tab: 'lab', context: { subTab: 'journey' } },
            { id: 'mod_historians', label: 'Historiadores & Niceia', icon: '🏛️', tab: 'historians' },
            { id: 'mod_quizzes', label: 'Desafios Infinitos', icon: '♾️', tab: 'quizzes' },
            { id: 'mod_codex', label: 'O Codex Vivo', icon: '🌌', tab: 'codex' },
            { id: 'mod_atlas', label: 'Atlas & Mapas', icon: '🗺️', tab: 'atlas' },
            { id: 'mod_genealogy', label: 'Árvore Genealógica', icon: '🌿', tab: 'genealogy' },
            { id: 'mod_lexicon', label: 'Léxico Original', icon: '🔎', tab: 'lexicon' },
            { id: 'mod_prophecies', label: 'Profecias', icon: '🔮', tab: 'prophecies' },
            { id: 'mod_plans', label: 'Planos de Leitura', icon: '📚', tab: 'plans' },
            { id: 'mod_library', label: 'Minhas Notas', icon: '🔖', tab: 'library' },
            { id: 'mod_assistant', label: 'Especialista Bíblico', icon: '🤖', tab: 'tool_assistant' }
          ];

          type TickerEntry =
            | { kind: 'persona'; persona: BiblicalPersona }
            | { kind: 'module'; mod: (typeof tickerModules)[number] };

          const mixedItems: TickerEntry[] = [];
          let modCursor = 0;
          mostRequestedList.forEach((p, i) => {
            mixedItems.push({ kind: 'persona', persona: p });
            // A cada 4 personagens, intercala um módulo clicável da plataforma
            if ((i + 1) % 4 === 0 && tickerModules.length > 0) {
              mixedItems.push({ kind: 'module', mod: tickerModules[modCursor % tickerModules.length] });
              modCursor += 1;
            }
          });

          return (
          <div 
            className="relative overflow-hidden py-1 rounded-xl bg-[#07111E]/90 border border-[#D4AF37]/30 group"
          >
            {/* Gradientes de desvanecimento cinematográfico nas bordas laterais estilo TV */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#07111E] to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#07111E] to-transparent z-10" />

            <div
              className={`tv-ticker-track ${isTickerPaused ? 'tv-ticker-paused' : ''} flex items-center space-x-2.5 py-1 px-2`}
              style={{ '--ticker-duration': tickerDuration } as React.CSSProperties}
            >
              {/* Duplicamos a lista mista para gerar um looping contínuo suave estilo televisão */}
              {[...mixedItems, ...mixedItems].map((entry, idx) => {
                if (entry.kind === 'module') {
                  const m = entry.mod;
                  return (
                    <button
                      key={`${m.id}_ticker_${idx}`}
                      onClick={() => onNavigate?.(m.tab, m.context)}
                      className="whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 shrink-0 border cursor-pointer select-none active:scale-95 bg-gradient-to-r from-emerald-950/90 to-[#1E3E62]/90 text-emerald-200 border-emerald-500/50 hover:border-[#D4AF37] hover:text-[#D4AF37] hover:scale-105"
                      title={`Abrir módulo ${m.label}`}
                    >
                      <span className="text-base leading-none">{m.icon}</span>
                      <span className="tracking-wide">{m.label}</span>
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                        Módulo
                      </span>
                    </button>
                  );
                }

                const p = entry.persona;
                const isSelected = selectedPersona.id === p.id;
                return (
                  <button
                    key={`${p.id}_ticker_${idx}`}
                    onClick={() => handleSelectPersona(p)}
                    className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 shrink-0 border cursor-pointer select-none active:scale-95 ${
                      isSelected
                        ? 'bg-[#D4AF37] text-slate-950 border-white shadow-xl ring-2 ring-[#D4AF37] scale-105 font-bold z-20'
                        : 'bg-[#0B192C] text-white border-slate-700/90 hover:border-[#D4AF37] hover:bg-[#1E3E62] hover:text-[#D4AF37] hover:scale-105'
                    }`}
                    title={`Clique para iniciar conversa com ${p.name} (${p.title})`}
                  >
                    <span className="text-base leading-none">{p.avatarSymbol}</span>
                    <span className="tracking-wide">{p.name}</span>
                    {isSelected ? (
                      <span className="w-2 h-2 rounded-full bg-slate-950 animate-pulse ml-0.5"></span>
                    ) : (
                      <span className="text-[10px] text-slate-400 group-hover:text-amber-300/80 font-normal">
                        • {p.archetypeLabel.split('&')[0].trim()}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          );
        })() : (
          /* MODO 2: GRADE ESTÁTICA COM SCROLL HORIZONTAL */
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
            {mostRequestedList.map(p => {
              const isSelected = selectedPersona.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPersona(p)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 shrink-0 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37] text-slate-950 border-white shadow-lg scale-105 font-bold'
                      : 'bg-[#0B192C]/90 text-white border-slate-700/80 hover:border-[#D4AF37] hover:bg-[#1E3E62]'
                  }`}
                  title={`Clique para conversar com ${p.name}`}
                >
                  <span className="text-base">{p.avatarSymbol}</span>
                  <span>{p.name}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950"></span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Controles de Filtro: Mais Requisitadas, Os Doze Discípulos, Papel e Eras Históricas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-3 rounded-2xl shadow-xs">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl self-start">
          <button
            onClick={() => setFilterMode('most_requested')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all ${
              filterMode === 'most_requested'
                ? 'bg-[#1E3E62] text-[#D4AF37] shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Mais Requisitadas ({mostRequestedList.length})</span>
          </button>
          <button
            onClick={() => setFilterMode('prophets')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all ${
              filterMode === 'prophets'
                ? 'bg-[#1E3E62] text-[#D4AF37] shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Os Profetas ({prophetsList.length})</span>
          </button>
          <button
            onClick={() => setFilterMode('disciples')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-all ${
              filterMode === 'disciples'
                ? 'bg-[#1E3E62] text-[#D4AF37] shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Os Doze Discípulos ({twelveDisciplesList.length})</span>
          </button>
          <button
            onClick={() => setFilterMode('archetype')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              filterMode === 'archetype'
                ? 'bg-[#1E3E62] text-[#D4AF37] shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Por Papel (Mentor, Rei, Profeta...)
          </button>
          <button
            onClick={() => setFilterMode('era')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
              filterMode === 'era'
                ? 'bg-[#1E3E62] text-[#D4AF37] shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Por Era Cronológica
          </button>
        </div>

        {/* Chips de Seleção Subordinados quando em modo papel ou era */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-thin flex-1 sm:justify-end">
          {filterMode === 'archetype' && archetypesList.map(item => (
            <button
              key={item.id}
              onClick={() => setSelectedArchetype(item.id)}
              className={`whitespace-nowrap px-3 py-1 rounded-xl text-xs font-medium transition-all flex items-center space-x-1.5 shrink-0 ${
                selectedArchetype === item.id
                  ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/50 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          {filterMode === 'era' && eras.map(item => (
            <button
              key={item.id}
              onClick={() => setSelectedEra(item.id)}
              className={`whitespace-nowrap px-3 py-1 rounded-xl text-xs font-medium transition-all flex items-center space-x-1.5 shrink-0 ${
                selectedEra === item.id
                  ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/50 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          {filterMode === 'most_requested' && (
            <span className="text-[11px] text-[#D4AF37] font-semibold hidden sm:inline">
              Exibindo as {mostRequestedList.length} figuras mais solicitadas das Escrituras
            </span>
          )}
          {filterMode === 'prophets' && (
            <span className="text-[11px] text-[#D4AF37] font-semibold hidden sm:inline">
              Exibindo os {prophetsList.length} santos profetas inspirados de Deus
            </span>
          )}
          {filterMode === 'disciples' && (
            <span className="text-[11px] text-[#D4AF37] font-semibold hidden sm:inline">
              Exibindo os {twelveDisciplesList.length} apóstolos e discípulos de Jesus
            </span>
          )}
        </div>
      </div>

      {/* Seletor Compacto no Mobile para Alternar Personagem Sem Bloquear o Ecrã */}
      <div className="lg:hidden flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 shadow-sm mb-4">
        <div className="flex items-center space-x-2.5 min-w-0">
          <span className="text-2xl p-1.5 rounded-xl bg-amber-500/10 border border-[#D4AF37]/40 shrink-0">
            {selectedPersona.avatarSymbol}
          </span>
          <div className="min-w-0">
            <span className="text-[10px] text-slate-400 block font-mono uppercase">
              {selectedPersona.id === 'jesus_cristo'
                ? '✝️ O Filho de Deus em Foco:'
                : '📜 Figura Bíblica em Foco:'}
            </span>
            <h4 className="font-title text-sm font-bold text-slate-900 dark:text-white truncate">
              {selectedPersona.name} <span className="text-[11px] text-[#D4AF37] font-normal">({selectedPersona.archetypeLabel})</span>
            </h4>
          </div>
        </div>
        <button
          onClick={() => setIsMobileGalleryOpen(!isMobileGalleryOpen)}
          className="px-3 py-1.5 rounded-xl bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold flex items-center space-x-1.5 shrink-0 active:scale-95 transition-all shadow-xs cursor-pointer"
        >
          <Users className="w-3.5 h-3.5" />
          <span>{isMobileGalleryOpen ? 'Fechar Lista' : `Figuras (${BIBLICAL_PERSONAS.length})`}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Painel Esquerdo: Galeria e Busca de Personagens */}
        <div className={`${isMobileGalleryOpen ? 'flex' : 'hidden lg:flex'} lg:col-span-1 bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex-col h-[480px] lg:h-[750px] mb-4 lg:mb-0 animate-in fade-in`}>
          {/* Campo de Pesquisa em Tempo Real */}
          <div className="relative mb-3">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar (ex: Jesus, Davi, Moisés, Noé, Ester)..."
              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
            <span>Escrituras Sagradas ({filteredPersonas.length})</span>
            <span className="text-[#D4AF37] font-mono">
              {filterMode === 'archetype' 
                ? (selectedArchetype !== 'all' ? ARCHETYPE_METADATA[selectedArchetype]?.label : 'Todos')
                : (selectedEra !== 'all' ? ERA_METADATA[selectedEra]?.label : 'Todas')}
            </span>
          </div>

          {/* Lista Estruturada com Destaque para Jesus Cristo e Testemunhas Bíblicas */}
          <div className="overflow-y-auto flex-1 space-y-3 pr-1 scrollbar-thin">
            {filteredPersonas.length > 0 ? (
              (() => {
                const messianicSon = filteredPersonas.find(p => p.id === 'jesus_cristo');
                const humanWitnesses = filteredPersonas.filter(p => p.id !== 'jesus_cristo');

                return (
                  <>
                    {/* 1. SEÇÃO MESSIÂNICA: JESUS CRISTO */}
                    {messianicSon && (
                      <div className="space-y-1">
                        <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-1.5 bg-[#0B192C] rounded-lg border border-slate-700 shadow-xs">
                          <Crown className="w-3 h-3 text-amber-400" />
                          <span>O Filho de Deus & Rei Messiânico</span>
                        </div>
                        <button
                          onClick={() => handleSelectPersona(messianicSon)}
                          className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-start space-x-3 cursor-pointer ${
                            selectedPersona.id === messianicSon.id
                              ? 'bg-[#1E3E62] text-[#D4AF37] font-semibold border-2 border-[#D4AF37] shadow-md'
                              : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-[#1E3E62]/30 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700/60'
                          }`}
                        >
                          <span className="text-2xl shrink-0 p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/30">
                            {messianicSon.avatarSymbol}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="font-bold text-sm text-slate-900 dark:text-white shrink-0 font-title">
                                {messianicSon.name}
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-amber-700 dark:text-amber-300 font-mono font-semibold">
                                O Redentor
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              {messianicSon.title}
                            </p>
                          </div>
                        </button>
                      </div>
                    )}

                    {/* 3. SEÇÃO DOS SERVOS E TESTEMUNHAS HUMANAS */}
                    {humanWitnesses.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                          <span>Servos & Testemunhas Bíblicas ({humanWitnesses.length})</span>
                        </div>
                        {humanWitnesses.map((persona) => {
                          const isSelected = selectedPersona.id === persona.id;
                          return (
                            <button
                              key={persona.id}
                              onClick={() => handleSelectPersona(persona)}
                              className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-start space-x-3 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#1E3E62] text-[#D4AF37] font-semibold border border-[#D4AF37]/50 shadow-sm'
                                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 border border-transparent'
                              }`}
                            >
                              <span className="text-xl shrink-0 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                                {persona.avatarSymbol}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1.5">
                                  <span className="font-bold text-sm text-slate-900 dark:text-white shrink-0">
                                    {persona.name}
                                  </span>
                                  <span className="text-[10px] text-[#D4AF37] font-mono truncate text-right">
                                    {persona.archetypeLabel.split('&')[0].trim()}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                  {persona.title}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                );
              })()
            ) : (
              <div className="p-4 text-center space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Nenhum registro encontrado para "{searchQuery}".
                </p>
                <button
                  onClick={handleCreateDynamicPersona}
                  className="w-full py-2.5 px-3 rounded-xl bg-amber-500/10 border border-[#D4AF37] text-[#D4AF37] hover:bg-amber-500/20 text-xs font-semibold flex items-center justify-center space-x-2 transition-all shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Conversar com "{searchQuery}"</span>
                </button>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  A BIBLIA ON conecta-te instantaneamente com qualquer figura bíblica das Escrituras Sagradas como teu mentor.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Painel Central: Chat e Diálogo com Jesus Cristo e Figuras Bíblicas */}
        <div
          ref={chatPanelRef}
          className={`lg:col-span-3 bg-white dark:bg-[#0B192C] rounded-2xl p-3.5 sm:p-6 flex flex-col h-[750px] justify-between relative transition-all duration-500 ${
            contemplative.isPlaying && contemplative.isSereneVisual
              ? 'border-2 border-[#D4AF37]/80 shadow-[0_0_35px_rgba(212,175,55,0.18)] ring-1 ring-[#D4AF37]/30'
              : 'border border-slate-200 dark:border-slate-800 shadow-sm'
          }`}
        >
          {/* Cabeçalho Limpo & Minimalista da Personagem */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5 mb-2.5 flex items-center justify-between gap-3">
            {/* Identidade da Personagem */}
            <div className="flex items-center space-x-2.5 min-w-0 flex-1">
              <span className="text-2xl sm:text-3xl p-1.5 rounded-2xl bg-amber-500/10 border border-[#D4AF37]/40 shrink-0">
                {selectedPersona.avatarSymbol}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                    {selectedPersona.name}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#1E3E62] text-[#D4AF37] font-semibold shrink-0 hidden sm:inline">
                    {selectedPersona.archetypeLabel}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                  {selectedPersona.title}
                </p>
              </div>
            </div>

            {/* Barra de Ações Compacta & Sem Poluição Visual */}
            <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
              {/* Botão Ouvir História (Podcast do Personagem) */}
              <button
                onClick={() => {
                  const storyId = `story_${selectedPersona.id}`;
                  const storyText = `${selectedPersona.name}. ${selectedPersona.title}. Período histórico: ${selectedPersona.historicalPeriod}. ${selectedPersona.biographyContext} Temas principais: ${selectedPersona.keyThemes.join('. ')}.`;
                  handleSpeak(storyId, storyText);
                }}
                className={`px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border transition-all cursor-pointer ${
                  isSpeakingId === `story_${selectedPersona.id}`
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60 animate-pulse'
                    : 'border-transparent text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Ouvir a história e biografia desta personagem em estilo podcast"
              >
                {isSpeakingId === `story_${selectedPersona.id}` ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                )}
                <span className="text-[10px] font-mono hidden xl:inline">
                  {isSpeakingId === `story_${selectedPersona.id}` ? 'Parar' : 'História'}
                </span>
              </button>

              {/* Botão Teatro Bíblico Ao Vivo */}
              <button
                onClick={() => setShowTheaterModal(true)}
                className={`px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border transition-all cursor-pointer ${
                  activeTheaterScene
                    ? 'bg-amber-500/20 text-[#D4AF37] border-[#D4AF37]/60'
                    : 'border-transparent text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Teatro Bíblico Ao Vivo: Entre dentro de uma cena bíblica com as personagens"
              >
                <Film className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-mono hidden xl:inline">Teatro</span>
              </button>

              {/* Botão Contemporâneos Vivos */}
              <button
                onClick={() => setShowContemporariesModal(true)}
                className="px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border border-transparent text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                title={`Quem estava vivo na mesma época que ${selectedPersona.name}?`}
              >
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-mono hidden xl:inline">Época</span>
              </button>

              {/* Botão Resolução a Duas Vozes (Dúvidas Difíceis) */}
              <button
                onClick={() => setShowTwoVoicesModal(true)}
                className="px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border border-transparent text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                title="Resolução de Dúvidas Difíceis a Duas Vozes (Harmonia Bíblica)"
              >
                <HeartHandshake className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-mono hidden xl:inline">2 Vozes</span>
              </button>

              {/* Botão Teletransporte ao Local Bíblico (Onde esta personagem pisou) */}
              <button
                onClick={() => {
                  setTeleportPlace(personaPlaces[0]);
                  setShowTeleportModal(true);
                }}
                className="px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border border-transparent text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                title={`Ver no mapa os locais bíblicos onde ${selectedPersona.name} pisou`}
              >
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-mono hidden xl:inline">Onde Pisou</span>
              </button>

              {/* Botão Modo Contemplativo (Harpa de Davi & Sons Bíblicos) */}
              <button
                onClick={() => setShowContemplativePanel(prev => !prev)}
                className={`px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border transition-all cursor-pointer relative ${
                  contemplative.isPlaying
                    ? 'bg-amber-500/20 text-[#D4AF37] border-[#D4AF37] shadow-sm ring-1 ring-[#D4AF37]/40'
                    : showContemplativePanel
                      ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37]/50'
                      : 'bg-transparent text-slate-400 border-transparent hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Modo Contemplativo: Harpa de Davi e sons suaves de ambiente bíblico"
              >
                <Headphones className={`w-4 h-4 ${contemplative.isPlaying ? 'text-[#D4AF37] animate-pulse' : ''}`} />
                <span className="text-[10px] font-mono hidden xl:inline">
                  {contemplative.isPlaying ? 'Harpa' : 'Ambiente'}
                </span>
                {contemplative.isPlaying && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping absolute -top-0.5 -right-0.5" />
                )}
              </button>

              {/* Botão de Estado da IA */}
              <button
                onClick={() => setShowAIModal(true)}
                className={`px-2 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 border transition-all cursor-pointer ${
                  personaAIService.hasActiveAI()
                    ? 'bg-sky-500/15 text-sky-300 border-sky-500/40 hover:bg-sky-500/25'
                    : 'bg-amber-500/10 text-[#D4AF37] border-[#D4AF37]/40 hover:bg-amber-500/20'
                }`}
                title="Configurar Inteligência Artificial & Guardrails Doutrinais"
              >
                <Bot className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[10px] font-mono hidden md:inline">
                  {personaAIService.hasActiveAI() ? 'IA Ativa' : 'TNM Local'}
                </span>
              </button>

              {/* Botão de Voz e Ritmo */}
              <button
                onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                className={`p-2 rounded-xl transition-colors flex items-center space-x-1 cursor-pointer ${
                  showVoiceSettings 
                    ? 'bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40' 
                    : 'text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Configurações de Voz e Ritmo da Fala"
              >
                <Sliders className="w-4 h-4" />
              </button>

              {/* Botão Meus Favoritos / Caderno de Fé */}
              <button
                onClick={() => setShowFavoritesModal(true)}
                className={`p-2 rounded-xl transition-colors relative cursor-pointer ${
                  savedFavorites.length > 0
                    ? 'text-amber-400 hover:bg-amber-400/10'
                    : 'text-slate-400 hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={`Ver ensinamentos favoritados (${savedFavorites.length})`}
              >
                <Star className={`w-4 h-4 ${savedFavorites.length > 0 ? 'fill-amber-400' : ''}`} />
                {savedFavorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D4AF37] text-slate-950 text-[9px] font-bold flex items-center justify-center shadow-xs">
                    {savedFavorites.length}
                  </span>
                )}
              </button>

              {/* Botão Baixar / Imprimir Estudo */}
              <button
                onClick={handleExportStudy}
                disabled={messages.length === 0}
                className="p-2 rounded-xl text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                title="Descarregar ou imprimir registro do estudo bíblico (.txt)"
              >
                <Download className="w-4 h-4" />
              </button>

              {/* Botão Limpar Chat */}
              <button
                onClick={handleClearChat}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                title="Limpar mensagens desta conversa"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Botão Perfil & Informações Bíblicas */}
              <button
                onClick={() => setShowPersonaInfo(!showPersonaInfo)}
                className={`p-2 rounded-xl transition-colors cursor-pointer ${
                  showPersonaInfo
                    ? 'bg-[#1E3E62] text-[#D4AF37]'
                    : 'text-slate-400 hover:text-[#D4AF37] hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Ver perfil bíblico, biografia e escritas sagradas"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BARRA COMPACTA ATIVA DO MODO CONTEMPLATIVO (QUANDO O PAINEL ESTÁ FECHADO) */}
          {contemplative.isPlaying && !showContemplativePanel && (
            <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#1E3E62]/50 to-amber-500/10 border border-[#D4AF37]/40 flex items-center justify-between gap-2 text-xs animate-in fade-in">
              <div className="flex items-center space-x-2 min-w-0">
                <span className="text-base shrink-0">{activeSoundscape.icon}</span>
                <span className="font-semibold text-[#D4AF37] truncate">{activeSoundscape.name}</span>
                <span className="text-[10px] text-slate-400 hidden sm:inline font-mono">
                  {contemplative.isDucked ? '• Atenuada durante a voz' : `• ${activeSoundscape.scriptureRef}`}
                </span>
              </div>
              <div className="flex items-center space-x-1.5 shrink-0">
                <button
                  onClick={() => contemplativeAudioService.toggle()}
                  className="px-2 py-0.5 rounded-lg bg-[#0B192C] hover:bg-slate-800 text-amber-300 border border-[#D4AF37]/30 text-[11px] font-semibold flex items-center space-x-1 cursor-pointer"
                  title="Pausar som contemplativo"
                >
                  <Pause className="w-3 h-3 fill-current" />
                  <span>Pausar</span>
                </button>
                <button
                  onClick={() => setShowContemplativePanel(true)}
                  className="px-2 py-0.5 rounded-lg bg-[#1E3E62] hover:bg-[#274E78] text-white text-[11px] font-medium cursor-pointer"
                  title="Trocar trilha ou ajustar volume"
                >
                  Ajustar
                </button>
              </div>
            </div>
          )}

          {/* PAINEL COMPLETO DO MODO CONTEMPLATIVO (CAPACIDADE REVOLUCIONÁRIA 2) */}
          {showContemplativePanel && (
            <div className="mb-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#0B192C] via-[#172E4A] to-[#0B192C] border border-[#D4AF37]/60 shadow-xl space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center">
                    <Music className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="font-title text-xs sm:text-sm font-bold text-white flex items-center space-x-2">
                      <span>Modo Contemplativo</span>
                      {contemplative.isPlaying && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
                          {contemplative.isDucked ? 'Voz ativa (atenuado)' : 'A tocar'}
                        </span>
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Trilha suave 100% offline que diminui automaticamente quando a personagem fala.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => contemplativeAudioService.toggle()}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer shadow-md ${
                      contemplative.isPlaying
                        ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40'
                        : 'bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 hover:opacity-95'
                    }`}
                  >
                    {contemplative.isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Pausar</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Ouvir Agora</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setShowContemplativePanel(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                    title="Fechar painel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 4 Ambientes Bíblicos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {SOUNDSCAPE_PRESETS.map((preset) => {
                  const isSelected = contemplative.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => contemplativeAudioService.selectPreset(preset.id)}
                      className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer space-y-1 ${
                        isSelected && contemplative.isPlaying
                          ? 'bg-[#1E3E62] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]/50'
                          : isSelected
                            ? 'bg-slate-900/90 border-[#D4AF37]/60'
                            : 'bg-[#0B192C]/80 border-slate-700/70 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{preset.icon}</span>
                        <span className="text-[9px] font-mono text-[#D4AF37]/90">{preset.scriptureRef}</span>
                      </div>
                      <div className="text-xs font-bold text-white truncate">{preset.name}</div>
                      <p className="text-[10px] text-slate-400 leading-snug line-clamp-2">
                        {preset.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Volume & Ambiente Visual Sereno */}
              <div className="pt-2 border-t border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5 flex-1 max-w-xs">
                  <Volume2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-[11px] text-slate-300 font-medium shrink-0">Volume:</span>
                  <input
                    type="range"
                    min={0.05}
                    max={0.9}
                    step={0.05}
                    value={contemplative.volume}
                    onChange={(e) => contemplativeAudioService.setVolume(parseFloat(e.target.value))}
                    className="w-full accent-[#D4AF37] cursor-pointer"
                    aria-label="Volume do som contemplativo"
                  />
                  <span className="text-[10px] font-mono text-[#D4AF37] w-8 text-right">
                    {Math.round(contemplative.volume * 100)}%
                  </span>
                </div>

                <label className="inline-flex items-center space-x-2 text-[11px] text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={contemplative.isSereneVisual}
                    onChange={(e) => contemplativeAudioService.setSereneVisual(e.target.checked)}
                    className="rounded text-[#D4AF37] focus:ring-[#D4AF37] cursor-pointer"
                  />
                  <span>Luz dourada suave no chat durante a meditação</span>
                </label>
              </div>
            </div>
          )}

          {/* BARRA DA MESA REDONDA BÍBLICA (COMUNHÃO FRATERNAL ENTRE TESTEMUNHAS) */}
          {isRoundtableActive && (
            <div className="mb-3 p-3 rounded-2xl bg-gradient-to-r from-[#0B192C] via-[#1E3E62]/90 to-[#0B192C] border border-[#D4AF37]/50 shadow-md animate-in fade-in space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🏛️</span>
                  <div>
                    <h4 className="font-title text-xs sm:text-sm font-bold text-white flex items-center space-x-2">
                      <span>Mesa Redonda Bíblica</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-[#D4AF37] border border-[#D4AF37]/30 font-mono">
                        {roundtableMembers.length} Testemunhas Reunidas
                      </span>
                    </h4>
                    <p className="text-[10px] text-slate-300">
                      As testemunhas responderão juntas e em harmonia fraterna à tua dúvida.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => setShowRoundtableModal(true)}
                    className="px-2.5 py-1 rounded-xl bg-[#0B192C] hover:bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer shadow-xs"
                    title="Escolher grupos temáticos ou trocar participantes da mesa"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Temas & Grupos</span>
                  </button>
                </div>
              </div>

              {/* Chips dos Membros Participantes na Mesa */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-700/60">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mr-1">À mesa:</span>
                {roundtableMembers.map((member, mIdx) => (
                  <div
                    key={member.id}
                    className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-700 text-xs text-white shadow-xs"
                  >
                    <span className="text-sm">{member.avatarSymbol}</span>
                    <span className="font-semibold text-slate-200">{member.name}</span>
                    <span className="text-[9px] text-[#D4AF37] font-mono">#{mIdx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tarja Discreta para Jesus Cristo */}
          {selectedPersona.id === 'jesus_cristo' && (
            <div className="mb-2 px-3 py-1.5 rounded-xl bg-[#1E3E62]/30 border border-[#D4AF37]/30 text-amber-200 text-xs flex items-center justify-between shadow-xs animate-in fade-in">
              <div className="flex items-center space-x-2 truncate">
                <Crown className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="text-slate-300 text-[11px] truncate">
                  <strong className="text-[#D4AF37]">O Messias & Rei:</strong> Diálogo fiel aos ensinamentos de Cristo nos Evangelhos.
                </span>
              </div>
              <button 
                onClick={() => setShowPersonaInfo(true)}
                className="text-[10px] text-[#D4AF37] hover:underline shrink-0 ml-2 font-semibold cursor-pointer"
              >
                Saber mais
              </button>
            </div>
          )}

          {/* Drawer / Painel de Configurações Vocais Diferenciadas */}
          {showVoiceSettings && (
            <div className="absolute top-20 right-6 left-6 z-20 bg-white dark:bg-[#081220] border border-[#D4AF37]/50 rounded-2xl p-5 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Mic className="w-4 h-4 text-[#D4AF37]" />
                  <h4 className="font-title text-sm font-bold text-slate-900 dark:text-white">
                    Perfil Vocal Acústico: {selectedPersona.name}
                  </h4>
                </div>
                <button
                  onClick={() => setShowVoiceSettings(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Timbre & Modulação Ativa:</span>
                    <span className="font-bold text-sm text-[#D4AF37]">{acousticPreset.descriptor}</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Tom: <span className="font-mono text-slate-300">{acousticPreset.pitch}x</span> • Velocidade: <span className="font-mono text-slate-300">{acousticPreset.rate}x</span> • Gênero: <span className="font-mono text-slate-300">{acousticPreset.gender}</span>
                    </p>
                  </div>

                  <button
                    onClick={handleTestVoice}
                    className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#1E3E62]/80 transition-all font-semibold shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Testar Voz de {selectedPersona.name}</span>
                  </button>
                </div>

                {/* Seletor de voz nativa do dispositivo */}
                {availableVoices.length > 0 && (
                  <div>
                    <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                      Voz Sintetizada do Sistema (Disponíveis: {availableVoices.length}):
                    </label>
                    <select
                      value={selectedVoiceURI || speechService.getSelectedVoiceURI() || ''}
                      onChange={(e) => {
                        setSelectedVoiceURI(e.target.value);
                        speechService.setSelectedVoice(e.target.value);
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="">(Automático - Seleciona a melhor voz para {selectedPersona.name})</option>
                      {availableVoices.map(v => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Seletor de Ritmo & Velocidade de Resposta */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60">
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                    Ritmo da Fala & Resposta:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ speedLevel: 'slow' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                        aiConfig.speedLevel === 'slow'
                          ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37] shadow-xs font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span>🐢</span>
                      <span>Solene</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ speedLevel: 'normal' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                        aiConfig.speedLevel === 'normal'
                          ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37] shadow-xs font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span>⚡</span>
                      <span>Natural</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ speedLevel: 'fast' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 border transition-all cursor-pointer ${
                        aiConfig.speedLevel === 'fast'
                          ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37] shadow-xs font-bold'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span>🚀</span>
                      <span>Rápido</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Drawer / Card de Detalhes da Personagem */}
          {showPersonaInfo && (
            <div className="absolute top-20 right-6 left-6 z-20 bg-white dark:bg-[#081220] border border-[#D4AF37]/40 rounded-2xl p-5 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-2">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-[#D4AF37]" />
                  <h4 className="font-title text-sm font-bold text-slate-900 dark:text-white">
                    Perfil Bíblico: {selectedPersona.name} ({selectedPersona.archetypeLabel})
                  </h4>
                </div>
                <button
                  onClick={() => setShowPersonaInfo(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                <p className="leading-relaxed font-serif italic bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700/60">
                  "{selectedPersona.biographyContext}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <span className="font-semibold text-slate-400 block mb-1">Temas da Vida e Ministração:</span>
                    <div className="flex flex-wrap gap-1">
                      {selectedPersona.keyThemes.map((theme, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-400 block mb-1">Passagens Bíblicas de Base:</span>
                    <span className="font-mono text-[11px] text-[#D4AF37]">
                      {selectedPersona.scriptureSources.join('; ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Modal / Painel de Configurações da IA Híbrida & Perguntas do Nosso Tempo */}
          {showAIModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="w-full max-w-xl bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/60 rounded-3xl p-6 shadow-2xl space-y-5 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="p-2 rounded-xl bg-[#D4AF37] text-slate-950">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        Configuração da IA Híbrida & Diálogo do Século 21
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Interatividade bíblica bidirecional e modelo de raciocínio
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAIModal(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Seleção do Motor de IA */}
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] flex items-center space-x-1.5">
                    <Cpu className="w-4 h-4" />
                    <span>Modo de Operação da IA:</span>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Modo 1: Motor Local TNM */}
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ mode: 'hibrido' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                        aiConfig.mode === 'hibrido' || aiConfig.mode === 'offline_apenas'
                          ? 'bg-[#1E3E62] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs sm:text-sm text-[#D4AF37]">Híbrido / TNM Local</span>
                          {(aiConfig.mode === 'hibrido' || aiConfig.mode === 'offline_apenas') && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          100% offline e sem necessidade de chave de API. Respostas auditadas e exegéticas da Tradução do Novo Mundo.
                        </p>
                      </div>
                      <span className="mt-2 text-[10px] font-mono font-bold text-emerald-400">✓ Gratuito e offline</span>
                    </button>

                    {/* Modo 2: Google Gemini AI */}
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ mode: 'ia_online', provider: 'gemini' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                        aiConfig.mode === 'ia_online' && aiConfig.provider === 'gemini'
                          ? 'bg-[#1E3E62] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs sm:text-sm text-sky-400">Google Gemini AI</span>
                          {aiConfig.mode === 'ia_online' && aiConfig.provider === 'gemini' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Raciocínio teológico profundo e reflexão histórica detalhada via Gemini 1.5 Flash.
                        </p>
                      </div>
                      <span className="mt-2 text-[10px] font-mono font-bold text-sky-300">⚡ Google AI Studio</span>
                    </button>

                    {/* Modo 3: Groq Cloud AI */}
                    <button
                      type="button"
                      onClick={() => {
                        personaAIService.updateConfig({ mode: 'ia_online', provider: 'groq' });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                        aiConfig.mode === 'ia_online' && aiConfig.provider === 'groq'
                          ? 'bg-[#1E3E62] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-xs sm:text-sm text-amber-300">Groq Cloud (Llama 3.3)</span>
                          {aiConfig.mode === 'ia_online' && aiConfig.provider === 'groq' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Velocidade extrema de inferência (&lt; 1s) com Llama 3.3 70B da Meta na infraestrutura ultra-rápida Groq LPU.
                        </p>
                      </div>
                      <span className="mt-2 text-[10px] font-mono font-bold text-amber-300">🚀 Ultra-Rápido & Grátis</span>
                    </button>
                  </div>

                  {/* Campo de Chave de API Gemini (se Gemini selecionado) */}
                  {aiConfig.mode === 'ia_online' && aiConfig.provider === 'gemini' && (
                    <div className="p-3.5 rounded-2xl bg-sky-950/30 border border-sky-500/40 space-y-2 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1.5 text-xs font-semibold text-sky-300">
                          <Key className="w-3.5 h-3.5" />
                          <span>Chave de API Gemini (Google AI Studio):</span>
                        </div>
                        <a
                          href="https://aistudio.google.com/app/apikey"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-sky-400 hover:text-sky-300 underline font-medium"
                        >
                          Obter chave gratuita no Google AI Studio ↗
                        </a>
                      </div>
                      <input
                        type="password"
                        value={apiKeyInput}
                        onChange={(e) => {
                          setApiKeyInput(e.target.value);
                          personaAIService.updateConfig({ geminiApiKey: e.target.value });
                          setAiConfig(personaAIService.getConfig());
                        }}
                        placeholder="Ex: AIzaSy..."
                        className="w-full bg-[#081220] border border-sky-500/50 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                      <p className="text-[10px] text-slate-400">
                        A sua chave fica guardada unicamente no seu navegador (<code className="text-amber-300">localStorage</code>) ou pode ser definida no arquivo <code className="text-amber-300">.env</code> como <code className="text-sky-300">VITE_GEMINI_API_KEY</code>.
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-sky-500/20 text-[10px]">
                        <span className="text-sky-300 font-mono flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-[#D4AF37]" />
                          <span>Modelo Ativo: <strong>{aiModelLifecycleService.getActiveGeminiModel()}</strong></span>
                        </span>
                        <span className="text-emerald-400 flex items-center space-x-1 font-semibold">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Auto-sucessão em deprecação ativa</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Campo de Chave de API Groq (se Groq selecionado) */}
                  {aiConfig.mode === 'ia_online' && aiConfig.provider === 'groq' && (
                    <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/40 space-y-2 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1.5 text-xs font-semibold text-amber-300">
                          <Key className="w-3.5 h-3.5" />
                          <span>Chave de API Groq Cloud (Llama 3.3 70B):</span>
                        </div>
                        <a
                          href="https://console.groq.com/keys"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-amber-400 hover:text-amber-300 underline font-medium"
                        >
                          Obter chave gratuita no Groq Console ↗
                        </a>
                      </div>
                      <input
                        type="password"
                        value={groqKeyInput}
                        onChange={(e) => {
                          setGroqKeyInput(e.target.value);
                          personaAIService.updateConfig({ groqApiKey: e.target.value });
                          setAiConfig(personaAIService.getConfig());
                        }}
                        placeholder="Ex: gsk_..."
                        className="w-full bg-[#081220] border border-amber-500/50 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                      <p className="text-[10px] text-slate-400">
                        A sua chave Groq é armazenada localmente de forma privada no seu dispositivo ou no arquivo <code className="text-amber-300">.env</code> como <code className="text-amber-300">VITE_GROQ_API_KEY</code>.
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-amber-500/20 text-[10px]">
                        <span className="text-amber-300 font-mono flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-[#D4AF37]" />
                          <span>Modelo Ativo: <strong>{aiModelLifecycleService.getActiveGroqModel()}</strong></span>
                        </span>
                        <span className="text-emerald-400 flex items-center space-x-1 font-semibold">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Auto-sucessão em deprecação ativa</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Alternadores Interativos */}
                <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] block">
                    Interatividade do Século 21 & Chips:
                  </label>

                  {/* Toggle 1: Personagens nos perguntam sobre nosso tempo */}
                  <label className="flex items-start space-x-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <input
                      type="checkbox"
                      checked={aiConfig.askAboutModernEra}
                      onChange={(e) => {
                        personaAIService.updateConfig({ askAboutModernEra: e.target.checked });
                        setAiConfig(personaAIService.getConfig());
                      }}
                      className="mt-0.5 rounded text-[#D4AF37] focus:ring-[#D4AF37] w-4 h-4"
                    />
                    <div>
                      <span className="font-semibold text-xs text-slate-900 dark:text-white block">
                        Personagens bíblicos nos questionam sobre os tempos modernos
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed block mt-0.5">
                        Ao responder, a personagem bíblica indaga sobre dilemas do século 21 (como telas, pressa, desintegração moral ou secularismo) sob a ótica de sua vivência sagrada.
                      </span>
                    </div>
                  </label>
                </div>

                {/* Guardrails e Botão de Conclusão */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 text-[11px] text-emerald-400 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Guardrails TNM & Doutrinais Ativos</span>
                  </div>
                  <button
                    onClick={() => setShowAIModal(false)}
                    className="px-5 py-2 rounded-xl bg-[#D4AF37] text-slate-950 font-bold text-xs hover:bg-amber-400 transition-all shadow-md"
                  >
                    Salvar e Concluir
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Área de Mensagens com Scroll */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-3 scrollbar-thin">
            {messages.length === 0 && (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-3 animate-in fade-in">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-[#D4AF37]/30 flex items-center justify-center text-3xl shadow-sm">
                  {selectedPersona.avatarSymbol}
                </div>
                <div className="space-y-1">
                  <h4 className="font-title text-base font-bold text-slate-200">
                    Conversa limpa com {selectedPersona.name}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    {isCleanMode
                      ? 'Modo Chat Limpo ativado. O histórico e todas as distrações foram removidos para manter o foco total.'
                      : 'O histórico de mensagens foi apagado. Digite ou fale pelo microfone abaixo para conversar.'}
                  </p>
                </div>
                <div className="pt-2">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] bg-slate-800/90 text-amber-300 border border-[#D4AF37]/20 font-mono">
                    <span>✨ Pronto para conversar</span>
                  </span>
                </div>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} mb-2`}
              >
                {/* Cabeçalho da Mensagem da Personagem / Mesa Redonda */}
                {msg.sender === 'persona' && (
                  <div className="flex items-center space-x-2 mb-1.5 ml-1">
                    <span className="w-6 h-6 rounded-lg bg-amber-500/20 border border-[#D4AF37]/50 flex items-center justify-center text-sm shadow-xs shrink-0">
                      {msg.avatarSymbol || selectedPersona.avatarSymbol}
                    </span>
                    <span className="text-xs font-bold text-[#D4AF37] tracking-wide">
                      {msg.personaName || selectedPersona.name}
                    </span>
                    {msg.personaId && (
                      <span className="text-[10px] px-2 py-0.2 rounded-full bg-[#1E3E62] text-slate-300 font-mono">
                        {isRoundtableActive ? 'Mesa Redonda' : 'Testemunha da Fé'}
                      </span>
                    )}
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 ${
                    msg.sender === 'user'
                      ? 'bg-[#1E3E62] text-white border border-[#D4AF37]/30 shadow-md'
                      : 'bg-slate-50 dark:bg-slate-800/75 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/80 shadow-xs'
                  }`}
                >
                  <div className="font-serif text-sm sm:text-base leading-relaxed">
                    {renderFormattedMessage(msg.text, msg.sender === 'persona')}
                  </div>

                  {/* Rodapé da Mensagem da Personagem: Base Bíblica Clicável & Ações */}
                  {msg.sender === 'persona' && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                      {/* Capacidade 2: Versículos Clicáveis */}
                      {msg.scriptures && msg.scriptures.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider flex items-center space-x-1 mr-0.5">
                            <BookOpen className="w-3 h-3 text-[#D4AF37]" />
                            <span>Escrituras:</span>
                          </span>
                          {msg.scriptures.map((ref, rIdx) => (
                            <button
                              key={rIdx}
                              onClick={() => handleOpenVerse(ref)}
                              className="px-2 py-0.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/25 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-medium transition-all cursor-pointer inline-flex items-center space-x-1"
                              title={`Clique para ler o texto de ${ref} agora`}
                            >
                              <span>{ref}</span>
                              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div />
                      )}

                      {/* Controles: Ouvir | Partilhar WhatsApp | Favoritar | Copiar */}
                      <div className="flex items-center space-x-1 ml-auto shrink-0">
                        {/* 1. Ouvir com voz diferenciada da personagem específica */}
                        <button
                          onClick={() => handleSpeak(msg.id, msg.text, msg.personaId)}
                          className={`p-1.5 rounded-lg transition-colors flex items-center space-x-1 text-xs cursor-pointer ${
                            isSpeakingId === msg.id 
                              ? 'bg-rose-500/20 text-rose-400 animate-pulse' 
                              : 'text-slate-400 hover:text-[#D4AF37] hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                          title={msg.personaName ? `Ouvir com a voz personalizada de ${msg.personaName}` : `Ouvir com a voz personalizada de ${selectedPersona.name} (${acousticPreset.descriptor})`}
                        >
                          {isSpeakingId === msg.id ? (
                            <>
                              <VolumeX className="w-4 h-4 text-rose-400" />
                              <span className="text-[10px] font-mono text-rose-400">Parar</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-4 h-4" />
                              <span className="text-[10px] font-mono hidden sm:inline">Ouvir</span>
                            </>
                          )}
                        </button>

                        {/* 2. Capacidade Revolucionária 3: Gerador de Pergaminhos Sagrados */}
                        <button
                          onClick={() => handleOpenParchment(msg)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#D4AF37] hover:bg-amber-500/15 transition-colors flex items-center space-x-1 cursor-pointer"
                          title="Gerar Pergaminho Sagrado em imagem para WhatsApp ou download"
                        >
                          <ScrollText className="w-4 h-4 text-[#D4AF37]" />
                          <span className="text-[10px] font-mono hidden sm:inline text-[#D4AF37]">Pergaminho</span>
                        </button>

                        {/* 3. Capacidade 3: Partilhar no WhatsApp */}
                        <button
                          onClick={() => handleShareWhatsApp(msg.text, msg.scriptures)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors cursor-pointer"
                          title="Partilhar este conselho bíblico no WhatsApp"
                        >
                          <Share2 className="w-4 h-4 text-emerald-400" />
                        </button>

                        {/* 3. Capacidade 5: Guardar nos Favoritos */}
                        <button
                          onClick={() => handleToggleFavorite(msg)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isFavorite(msg.id)
                              ? 'text-amber-400 bg-amber-400/15'
                              : 'text-slate-400 hover:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                          title={isFavorite(msg.id) ? 'Remover dos favoritos' : 'Guardar nos meus favoritos'}
                        >
                          <Star className={`w-4 h-4 ${isFavorite(msg.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>

                        {/* 4. Copiar Texto */}
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                          title="Copiar texto"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Capacidade 4: Perguntar a Outra Personagem (Última Mensagem da Personagem) */}
                {msg.sender === 'persona' && idx === messages.length - 1 && !streamingMessageId && (
                  <div className="mt-2 pl-2 flex flex-wrap items-center gap-1.5 animate-in fade-in">
                    <span className="text-[10px] text-slate-400 flex items-center space-x-1 mr-1">
                      <RefreshCw className="w-3 h-3 text-[#D4AF37]" />
                      <span>Perguntar também a:</span>
                    </span>
                    {getCompanionPersonas(selectedPersona.id).map(comp => (
                      <button
                        key={comp.id}
                        onClick={() => handleSwitchToCompanion(comp)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800/90 hover:bg-[#1E3E62] text-slate-700 dark:text-slate-300 hover:text-[#D4AF37] border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37] text-[11px] font-medium transition-all cursor-pointer shadow-2xs"
                        title={`Ouvir a perspectiva de ${comp.name} sobre este tema`}
                      >
                        <span>{comp.avatarSymbol}</span>
                        <span>{comp.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {/* Mensagem em Digitação / Transmissão Dinâmica em Tempo Real */}
            {streamingMessageId && (
              <div className="flex flex-col items-start animate-in fade-in">
                <div className="max-w-2xl rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 border border-[#D4AF37]/50 shadow-md">
                  <div className="font-serif text-sm sm:text-base leading-relaxed">
                    {renderFormattedMessage(streamedText, true)}
                    <span className="inline-block w-2 h-4 bg-[#D4AF37] ml-1.5 animate-pulse align-middle" />
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center space-x-1.5 text-amber-300">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>{selectedPersona.name} está respondendo em tempo real...</span>
                    </span>
                    <button
                      onClick={handleSkipStreaming}
                      className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-[#D4AF37] text-[10px] font-mono transition-colors"
                      title="Pular animação e exibir resposta completa"
                    >
                      Ver Completo ⏩
                    </button>
                  </div>
                </div>
              </div>
            )}

            {isGeneratingAI && !streamingMessageId && (
              <div className="flex items-start space-x-2 my-2 animate-pulse">
                <div className="bg-[#1E3E62]/40 rounded-2xl px-4 py-3 border border-[#D4AF37]/40 flex items-center space-x-2.5 text-xs text-amber-200">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.4s]"></span>
                  <span className="font-serif italic text-slate-200 ml-1">
                    {selectedPersona.name} está ponderando as Escrituras e a vossa época...
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sugestões de Perguntas Apenas no Início da Conversa (Desaparecem ao Enviar Mensagem) */}
          {messages.length <= 1 && selectedPersona.sampleQuestions && selectedPersona.sampleQuestions.length > 0 && (
            <div className="mb-2 space-y-1.5 animate-in fade-in">
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider shrink-0 flex items-center space-x-1 mr-1">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                  <span>Sugestões:</span>
                </span>
                {selectedPersona.sampleQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q)}
                    className="whitespace-nowrap text-[11px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-[#1E3E62] text-slate-700 dark:text-slate-300 hover:text-[#D4AF37] border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37] transition-all cursor-pointer shrink-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sugestões Contextuais de Aprofundamento no Mesmo Tema + Indicador de Progresso */}
          {messages.length > 1 && aiConfig.showQuickReplies && suggestedReplies.length > 0 && !isGeneratingAI && (
            <div className="mb-2 space-y-1.5 animate-in fade-in">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                  <span>Aprofundar conversa</span>
                </span>
                <span className="text-[10px] font-medium text-slate-400">
                  {messages.filter(m => m.sender === 'user').length} {messages.filter(m => m.sender === 'user').length === 1 ? 'pergunta explorada' : 'perguntas exploradas'}
                </span>
              </div>
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                {suggestedReplies.map((reply, idx) => (
                  <button
                    key={`${idx}-${reply.slice(0, 16)}`}
                    onClick={() => handleSendMessage(reply)}
                    className="whitespace-nowrap text-[11px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-[#1E3E62] text-slate-700 dark:text-slate-200 hover:text-[#D4AF37] border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37] transition-all cursor-pointer shrink-0"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Alerta Discreto do Microfone */}
          {micNotice && (
            <div className="flex items-center justify-between text-xs px-3 py-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/50 text-amber-200 animate-in fade-in mb-2">
              <div className="flex items-center space-x-2 truncate">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
                <span className="truncate">{micNotice}</span>
              </div>
              {isListening && (
                <button
                  type="button"
                  onClick={handleToggleMic}
                  className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 font-medium text-[10px] shrink-0 ml-2 cursor-pointer"
                >
                  Concluir
                </button>
              )}
            </div>
          )}

          {/* Campo de Entrada de Mensagem Limpo & Confortável */}
          <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/90 p-1.5 sm:p-2 rounded-2xl border border-slate-200 dark:border-slate-700 focus-within:border-[#D4AF37] transition-all shadow-xs">
            {/* Botão de Microfone */}
            <button
              type="button"
              onClick={handleToggleMic}
              className={`p-2.5 rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                isListening
                  ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400/50 shadow-md'
                  : 'text-slate-400 hover:text-[#D4AF37] hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={isListening ? 'Parar gravação do microfone' : 'Falar pelo microfone'}
            >
              {isListening ? (
                <MicOff className="w-4 h-4 text-white" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={
                isListening
                  ? `🎙️ Ouvindo a sua voz... Fale agora...`
                  : `Escreva a sua pergunta para ${selectedPersona.name}...`
              }
              className="flex-1 bg-transparent px-2.5 py-1.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputQuery.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-500 disabled:opacity-30 disabled:cursor-not-allowed text-slate-950 font-bold transition-all shadow-sm hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              title="Enviar mensagem"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notificador de Ação Rápida */}
      {favoriteToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900/95 text-white border border-[#D4AF37]/50 shadow-xl text-xs font-medium flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-2">
          <span>{favoriteToast}</span>
        </div>
      )}

      {/* Modal / Visualizador de Versículo da Bíblia (Capacidade 2) */}
      {activeVersePreview && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="max-w-md w-full bg-white dark:bg-[#0B192C] border border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2 text-[#D4AF37]">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-title text-base font-bold text-slate-900 dark:text-white">
                  {activeVersePreview.reference}
                </h3>
              </div>
              <button
                onClick={() => setActiveVersePreview(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-500/90 block mb-1">
                Tradução do Novo Mundo (TNM)
              </span>
              <p className="font-serif text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-100 italic bg-amber-500/5 dark:bg-[#1E3E62]/20 p-4 rounded-2xl border border-[#D4AF37]/20">
                “{activeVersePreview.text}”
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => {
                  const target = activeVersePreview;
                  setActiveVersePreview(null);
                  if (onNavigate) {
                    onNavigate('explorer', { bookId: target.bookId || 'gen', chapter: target.chapter || 1 });
                  }
                }}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#1E3E62]/80 text-xs font-semibold transition-all cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Ler Capítulo no Explorador</span>
              </button>

              <button
                onClick={() => setActiveVersePreview(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Ensinamentos Favoritados / Caderno de Fé (Capacidade 5) */}
      {showFavoritesModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="max-w-xl w-full max-h-[85vh] bg-white dark:bg-[#0B192C] border border-[#D4AF37]/60 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2 text-amber-400">
                <Star className="w-5 h-5 fill-amber-400" />
                <h3 className="font-title text-base font-bold text-slate-900 dark:text-white">
                  Meu Caderno de Ensinamentos ({savedFavorites.length})
                </h3>
              </div>
              <button
                onClick={() => setShowFavoritesModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto py-3 space-y-3 flex-1 pr-1">
              {savedFavorites.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  <Star className="w-8 h-8 text-slate-600 mx-auto mb-2 opacity-50" />
                  <p className="font-medium text-sm text-slate-300">Ainda não guardou nenhum ensinamento</p>
                  <p className="text-slate-500 mt-1">Toque na estrelinha ⭐ de qualquer conselho bíblico para guardá-lo aqui.</p>
                </div>
              ) : (
                savedFavorites.map(fav => (
                  <div key={fav.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#D4AF37] flex items-center space-x-1.5">
                        <span>{fav.avatarSymbol}</span>
                        <span>{fav.personaName}</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(fav.savedAt).toLocaleDateString('pt-BR')}
                      </span>
                    </div>

                    <p className="font-serif text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed italic">
                      “{fav.text.replace(/\*\*/g, '').slice(0, 320)}{fav.text.length > 320 ? '...' : ''}”
                    </p>

                    {fav.scriptures && fav.scriptures.length > 0 && (
                      <div className="text-[10px] text-[#D4AF37] font-mono">
                        Base: {fav.scriptures.join('; ')}
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/50 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleShareWhatsApp(fav.text, fav.scriptures)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-medium transition-colors flex items-center space-x-1 cursor-pointer"
                          title="Partilhar no WhatsApp"
                        >
                          <Share2 className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </button>

                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(fav.text.replace(/\*\*/g, ''));
                            setFavoriteToast('Copiado para a área de transferência!');
                            setTimeout(() => setFavoriteToast(null), 2500);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 hover:text-white text-slate-400 text-[11px] font-medium transition-colors flex items-center space-x-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copiar</span>
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          const updated = savedFavorites.filter(f => f.id !== fav.id);
                          setSavedFavorites(updated);
                          try {
                            localStorage.setItem('biblia_on_saved_teachings', JSON.stringify(updated));
                          } catch {}
                        }}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 text-xs transition-colors cursor-pointer"
                        title="Remover este favorito"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end shrink-0">
              <button
                onClick={() => setShowFavoritesModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal da Mesa Redonda Bíblica (Capacidade Revolucionária 1) */}
      {showRoundtableModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="max-w-2xl w-full max-h-[90vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/30">🏛️</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>Mesa Redonda Bíblica</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1E3E62] text-[#D4AF37] font-mono">
                      Comunhão de Testemunhas
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Converse com 2 a 3 figuras sagradas simultaneamente. Cada uma complementará a reflexão com sua vivência.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowRoundtableModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conteúdo com Scroll */}
            <div className="overflow-y-auto space-y-5 flex-1 pr-1 scrollbar-thin">
              {/* Seção 1: Predefinições Temáticas em 1 Toque */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] flex items-center space-x-1.5 mb-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Predefinições Prontas (1 Toque para Ativar)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ROUNDTABLE_PRESETS.map(preset => {
                    const presetMembers = preset.memberIds.map(id => resolveBiblicalPersona(id)).filter(Boolean) as BiblicalPersona[];
                    const isCurrent = presetMembers.length === roundtableMembers.length &&
                      presetMembers.every(m => roundtableMembers.some(r => r.id === m.id));

                    return (
                      <button
                        key={preset.id}
                        onClick={() => handleSelectRoundtablePreset(preset)}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                          isCurrent
                            ? 'bg-[#1E3E62] border-[#D4AF37] shadow-md ring-2 ring-[#D4AF37]/40'
                            : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-[#1E3E62]/40 border-slate-200 dark:border-slate-700/80 hover:border-[#D4AF37]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xl">{preset.themeIcon}</span>
                          <span className="text-[10px] font-mono text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded-full">
                            {presetMembers.length} Testemunhas
                          </span>
                        </div>
                        <div>
                          <h5 className="font-title text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {preset.name}
                          </h5>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                            {preset.description}
                          </p>
                        </div>
                        <div className="flex items-center space-x-1.5 pt-1.5 border-t border-slate-200 dark:border-slate-700/50">
                          {presetMembers.map(m => (
                            <span key={m.id} className="text-xs bg-slate-900/80 px-2 py-0.5 rounded-lg border border-slate-700 text-slate-200 flex items-center space-x-1">
                              <span>{m.avatarSymbol}</span>
                              <span className="font-medium text-[10px]">{m.name}</span>
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seção 2: Personalizar os Participantes da Mesa */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] flex items-center space-x-1.5">
                    <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Personalizar Testemunhas à Mesa ({roundtableMembers.length}/4)</span>
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Toque para adicionar ou remover (entre 2 e 4)
                  </span>
                </div>

                {/* Lista Atual de Participantes */}
                <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-800">
                  {roundtableMembers.map((m, mIdx) => (
                    <div
                      key={m.id}
                      className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#1E3E62] border border-[#D4AF37]/50 text-white text-xs shadow-xs"
                    >
                      <span className="text-base">{m.avatarSymbol}</span>
                      <span className="font-bold">{m.name}</span>
                      <span className="text-[10px] text-[#D4AF37] font-mono">#{mIdx + 1}</span>
                      {roundtableMembers.length > 2 && (
                        <button
                          onClick={() => handleToggleRoundtableMember(m)}
                          className="p-0.5 rounded hover:bg-rose-500/30 text-rose-300 transition-colors ml-1 cursor-pointer"
                          title={`Remover ${m.name} da mesa`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Campo de Busca Rápida de Personagens */}
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={roundtableSearchTerm}
                    onChange={(e) => setRoundtableSearchTerm(e.target.value)}
                    placeholder="Pesquise entre as 106 personagens (ex: Moisés, Davi, Paulo, Maria, Ester, Rute)..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Grade Compacta de Personagens Bíblicas para Seleção */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                  {BIBLICAL_PERSONAS
                    .filter(p => !roundtableSearchTerm.trim() || 
                      p.name.toLowerCase().includes(roundtableSearchTerm.toLowerCase()) || 
                      p.title.toLowerCase().includes(roundtableSearchTerm.toLowerCase()))
                    .map(persona => {
                      const isSelected = roundtableMembers.some(m => m.id === persona.id);
                      return (
                        <button
                          key={persona.id}
                          onClick={() => handleToggleRoundtableMember(persona)}
                          className={`text-left p-2 rounded-xl text-xs transition-all flex items-center space-x-2 border cursor-pointer ${
                            isSelected
                              ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37] font-bold shadow-xs'
                              : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700/60'
                          }`}
                        >
                          <span className="text-base shrink-0">{persona.avatarSymbol}</span>
                          <span className="truncate flex-1">{persona.name}</span>
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          ) : (
                            <UserPlus className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Rodapé do Modal */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-400">
                A mesa atual conta com <strong>{roundtableMembers.length}</strong> testemunhas.
              </span>
              <button
                onClick={() => {
                  setIsRoundtableActive(true);
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('biblia_on_roundtable_active', 'true');
                  }
                  setShowRoundtableModal(false);
                }}
                className="px-5 py-2 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer"
              >
                Confirmar Mesa Redonda
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal do Gerador de Pergaminhos Sagrados (Capacidade Revolucionária 3) */}
      {parchmentTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="max-w-3xl w-full max-h-[92vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40">📜</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Gerador de Pergaminhos Sagrados
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Cartão em arte antiga de <strong>{parchmentTarget.personaName}</strong> pronto para descarregar ou partilhar no WhatsApp.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setParchmentTarget(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar gerador de pergaminho"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corpo: Pré-visualização + Opções */}
            <div className="overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-5 gap-4 pr-1 scrollbar-thin">
              {/* Pré-visualização do Pergaminho */}
              <div className="md:col-span-3 flex items-center justify-center bg-slate-100 dark:bg-slate-950/70 rounded-2xl p-3 border border-slate-200 dark:border-slate-800">
                {parchmentPreviewUrl && (
                  <img
                    src={parchmentPreviewUrl}
                    alt={`Pergaminho Sagrado de ${parchmentTarget.personaName}`}
                    className="max-h-[54vh] w-auto rounded-xl shadow-2xl border border-[#D4AF37]/40 object-contain"
                  />
                )}
              </div>

              {/* Controlos de Estilo */}
              <div className="md:col-span-2 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-2">
                      Estilo do Pergaminho
                    </label>
                    <div className="space-y-2">
                      {PARCHMENT_THEMES.map((theme) => {
                        const isSelected = parchmentThemeId === theme.id;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => setParchmentThemeId(theme.id)}
                            className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center space-x-2.5 cursor-pointer ${
                              isSelected
                                ? 'bg-[#1E3E62] border-[#D4AF37] text-white shadow-md'
                                : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#D4AF37]/50'
                            }`}
                          >
                            <span className="text-lg">{theme.icon}</span>
                            <span className="text-xs font-bold flex-1">{theme.name}</span>
                            {isSelected && <Check className="w-4 h-4 text-[#D4AF37]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="flex items-start space-x-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={parchmentIncludeQuestion}
                      onChange={(e) => setParchmentIncludeQuestion(e.target.checked)}
                      className="mt-0.5 rounded text-[#D4AF37] focus:ring-[#D4AF37]"
                    />
                    <span className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                      Incluir a pergunta reflexiva final no pergaminho
                    </span>
                  </label>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadParchment}
                    className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs hover:opacity-95 transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descarregar Imagem (.png)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareParchment}
                    className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Partilhar no WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Teletransporte ao Local Bíblico (Capacidade Revolucionária 4) */}
      {showTeleportModal && teleportPlace && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="max-w-5xl w-full max-h-[92vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40">🗺️</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>Teletransporte Bíblico — {selectedPersona.name}</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Lugares reais das Escrituras onde {selectedPersona.name} esteve ({selectedPersona.historicalPeriod}).
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTeleportModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar mapa de teletransporte"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chips dos Lugares da Personagem (Salto em 1 Toque) */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mr-1">
                Locais:
              </span>
              {personaPlaces.map((place) => {
                const isCurrent = teleportPlace.id === place.id;
                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setTeleportPlace(place)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#1E3E62] text-[#D4AF37] border-[#D4AF37] shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#D4AF37]'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{place.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Mapa Interativo + Ficha do Local */}
            <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 pr-1 scrollbar-thin">
              <div className="lg:col-span-2">
                <BiblicalMap selectedPlace={teleportPlace} onSelectPlace={setTeleportPlace} />
              </div>

              <div className="lg:col-span-1 bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3 h-fit">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-[#D4AF37] border border-[#D4AF37]/30">
                    {teleportPlace.region}
                  </span>
                  <h4 className="font-title text-lg font-bold text-slate-900 dark:text-white mt-2">
                    {teleportPlace.name}
                  </h4>
                  {teleportPlace.modernName && (
                    <p className="text-[11px] text-slate-400">
                      Nome atual: <strong>{teleportPlace.modernName}</strong>
                    </p>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {teleportPlace.description}
                </p>

                {teleportPlace.majorEvents && teleportPlace.majorEvents.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">
                      Acontecimentos Bíblicos
                    </span>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {teleportPlace.majorEvents.map((ev, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-[#D4AF37]">•</span>
                          <span>{ev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {teleportPlace.keyVerses && teleportPlace.keyVerses.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">
                      Ler na Bíblia
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {teleportPlace.keyVerses.map((ref, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleOpenVerse(ref)}
                          className="px-2 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-medium cursor-pointer"
                        >
                          {ref}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Resolução de Dúvidas Difíceis a Duas Vozes (Capacidade Revolucionária 5) */}
      {showTwoVoicesModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="max-w-2xl w-full max-h-[90vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40">🤝</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Resolução de Dúvidas Difíceis a Duas Vozes
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Duas testemunhas bíblicas respondem juntas para harmonizar passagens aparentemente difíceis.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTwoVoicesModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar janela a duas vozes"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 space-y-4 pr-1 scrollbar-thin">
              {/* Temas Prontos de Harmonia Bíblica */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">
                  Temas Prontos em 1 Toque
                </span>
                {twoVoicesTopics.map((topic) => {
                  const p1 = resolveBiblicalPersona(topic.pair[0]);
                  const p2 = resolveBiblicalPersona(topic.pair[1]);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleLaunchTwoVoices(topic.pair, topic.question)}
                      className="w-full text-left p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-[#1E3E62]/60 border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37] transition-all cursor-pointer space-y-1.5 group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-[#D4AF37] transition-colors">
                          {topic.title}
                        </span>
                        <span className="text-[10px] font-mono text-[#D4AF37] shrink-0">
                          {topic.refs}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {topic.question}
                      </p>
                      <div className="flex items-center space-x-2 pt-1 text-[11px] text-amber-300 font-semibold">
                        <span>{p1.avatarSymbol} {p1.name}</span>
                        <span className="text-slate-500">+</span>
                        <span>{p2.avatarSymbol} {p2.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Pergunta Personalizada a Duas Vozes */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">
                  Ou Faça a Sua Própria Pergunta Difícil
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={twoVoicesPair[0]}
                    onChange={(e) => setTwoVoicesPair([e.target.value, twoVoicesPair[1]])}
                    className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {BIBLICAL_PERSONAS.map(p => (
                      <option key={p.id} value={p.id}>{p.avatarSymbol} {p.name}</option>
                    ))}
                  </select>
                  <select
                    value={twoVoicesPair[1]}
                    onChange={(e) => setTwoVoicesPair([twoVoicesPair[0], e.target.value])}
                    className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {BIBLICAL_PERSONAS.map(p => (
                      <option key={p.id} value={p.id}>{p.avatarSymbol} {p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={twoVoicesCustomQuestion}
                    onChange={(e) => setTwoVoicesCustomQuestion(e.target.value)}
                    placeholder="Escreva a dúvida difícil para as duas testemunhas responderem..."
                    className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="button"
                    disabled={!twoVoicesCustomQuestion.trim()}
                    onClick={() => handleLaunchTwoVoices(twoVoicesPair, twoVoicesCustomQuestion)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-bold text-xs disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    Perguntar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Teatro Bíblico Ao Vivo (Diferencial 1) */}
      {showTheaterModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="max-w-3xl w-full max-h-[90vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40">🎬</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Teatro Bíblico Ao Vivo
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Escolha um momento histórico da Bíblia para entrar na cena e conversar com quem estava lá.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTheaterModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar teatro bíblico"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <label className="flex items-center space-x-2.5 p-3 rounded-xl bg-amber-500/10 border border-[#D4AF37]/30 cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={theaterWithAudio}
                onChange={(e) => setTheaterWithAudio(e.target.checked)}
                className="rounded text-[#D4AF37] focus:ring-[#D4AF37]"
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                Ligar automaticamente o som ambiente da cena (ondas, harpa ou brisa noturna)
              </span>
            </label>

            <div className="overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 pr-1 scrollbar-thin">
              {BIBLICAL_THEATER_SCENES.map((scene) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleStartTheaterScene(scene)}
                  className="text-left p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-[#1E3E62]/70 border border-slate-200 dark:border-slate-700 hover:border-[#D4AF37] transition-all cursor-pointer flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{scene.icon}</span>
                      <span className="text-[10px] font-mono text-[#D4AF37] bg-amber-500/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                        {scene.scriptureRef}
                      </span>
                    </div>
                    <h4 className="font-title font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#D4AF37] transition-colors">
                      {scene.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-300 leading-relaxed">
                      {scene.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 truncate">📍 {scene.location}</span>
                    <span className="font-bold text-[#D4AF37] shrink-0">Entrar →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Contemporâneos Vivos (Diferencial 3) */}
      {showContemporariesModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
          <div className="max-w-2xl w-full max-h-[88vh] bg-white dark:bg-[#0B192C] border-2 border-[#D4AF37]/70 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col animate-in zoom-in-95 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/40">🕰️</span>
                <div>
                  <h3 className="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Quem Estava Vivo na Época de {selectedPersona.name}?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Contemporâneos bíblicos que viveram durante {selectedPersona.historicalPeriod}.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowContemporariesModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Fechar contemporâneos"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 space-y-2.5 pr-1 scrollbar-thin">
              {contemporaries.map((item) => (
                <div
                  key={item.persona.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start space-x-3 min-w-0">
                    <span className="text-2xl p-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/30 shrink-0">
                      {item.persona.avatarSymbol}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-title font-bold text-sm text-slate-900 dark:text-white">
                        {item.persona.name}
                      </h4>
                      <p className="text-[11px] text-[#D4AF37] font-mono">
                        {item.persona.historicalPeriod}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {item.overlapReason}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setShowContemporariesModal(false);
                        handleSelectPersona(item.persona);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-600 text-slate-800 dark:text-white text-xs font-semibold cursor-pointer"
                    >
                      Conversar
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePairContemporary(item.persona)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 text-xs font-bold cursor-pointer shadow-xs"
                    >
                      Unir os Dois
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
