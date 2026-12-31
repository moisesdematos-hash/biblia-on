// src/services/historicalFidelityGuard.ts
// Camada de Blindagem Histórica: Anti-Anacronismo, "Só o que Está Escrito" (1 Coríntios 4:6) e Âncora Canónica TNM

import {
  BIBLICAL_PERSONAS,
  type BiblicalEra,
  type BiblicalPersona
} from '../data/biblicalPersonasData';
import { CHARACTERS_DATA } from '../data/charactersData';
import { SAMPLE_VERSES } from '../data/bibleVerses';
import {
  lookupVerseByReference,
  searchRelevantVersesForQuery
} from './bibleTextService';

export const ERA_CHRONOLOGY_ORDER: Record<BiblicalEra, number> = {
  origens: 1,
  patriarcas: 2,
  exodo: 3,
  juizes: 4,
  monarquia: 5,
  profetas: 6,
  exilio: 7,
  evangelhos: 8,
  messias: 8,
  apostolos: 9,
  apocalipse: 10
};

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const GREEK_SCRIPTURE_BOOKS_REGEX =
  /\b(mateus|marcos|lucas|jo[ãa]o|atos|romanos|[12]\s*cor[íi]ntios|g[áa]latas|ef[ée]sios|filipenses|colossenses|[12]\s*tessalonicenses|[12]\s*tim[óo]teo|tito|filemon|hebreus|tiago|[12]\s*pedro|[123]\s*jo[ãa]o|judas|apocalipse)\b/i;

function isGreekScriptureRef(ref: string): boolean {
  return GREEK_SCRIPTURE_BOOKS_REGEX.test(ref);
}

/**
 * Extrai factos canónicos reais (CHARACTERS_DATA + SAMPLE_VERSES TNM)
 * para ancorar a resposta da IA no texto bíblico verdadeiro.
 */
export function buildCanonicalAnchor(
  persona: BiblicalPersona,
  userQuery?: string
): string {
  const personaOrder = ERA_CHRONOLOGY_ORDER[persona.era] ?? 5;
  const isOldTestament =
    persona.id !== 'jesus_cristo' &&
    persona.archetype !== 'anjo_celestial' &&
    personaOrder < 8;

  const normPersonaName = normalizeForMatch(persona.name);
  const charMatch = CHARACTERS_DATA.find(
    c =>
      c.id === persona.id ||
      normalizeForMatch(c.name) === normPersonaName ||
      normPersonaName.includes(normalizeForMatch(c.name))
  );

  const lines: string[] = [
    `ÂNCORA CANÓNICA VERIFICADA PARA ${persona.name.toUpperCase()}:`,
    `- Época Histórica Real: ${persona.historicalPeriod} (${persona.eraLabel}).`,
    `- Passagens-Chave: ${persona.scriptureSources.join('; ')}.`
  ];

  if (charMatch) {
    if (charMatch.location) {
      lines.push(`- Locais Bíblicos Reais: ${charMatch.location}.`);
    }
    const familyParts: string[] = [];
    if (charMatch.family?.father) familyParts.push(`Pai: ${charMatch.family.father}`);
    if (charMatch.family?.mother) familyParts.push(`Mãe: ${charMatch.family.mother}`);
    if (charMatch.family?.spouse?.length) familyParts.push(`Cônjuge(s): ${charMatch.family.spouse.join(', ')}`);
    if (charMatch.family?.children?.length) familyParts.push(`Filhos: ${charMatch.family.children.join(', ')}`);
    if (familyParts.length > 0) {
      lines.push(`- Família Registada: ${familyParts.join(' | ')}.`);
    }
    if (charMatch.events && charMatch.events.length > 0) {
      lines.push(`- Factos Bíblicos Registados:`);
      charMatch.events.slice(0, 5).forEach(ev => lines.push(`  • ${ev}`));
    }
  }

  // Anexa textos literais da Tradução do Novo Mundo disponíveis localmente
  const rawRefs = [
    ...persona.scriptureSources,
    ...(charMatch?.keyVerses || [])
  ];
  const allRefs = isOldTestament ? rawRefs.filter(r => !isGreekScriptureRef(r)) : rawRefs;
  const matchedVerses = SAMPLE_VERSES.filter(v => {
    if (isOldTestament && isGreekScriptureRef(v.bookName)) return false;
    const bookNorm = normalizeForMatch(v.bookName);
    return allRefs.some(ref => {
      const refNorm = normalizeForMatch(ref);
      return refNorm.includes(bookNorm) && refNorm.includes(`${v.chapter}:`);
    });
  }).slice(0, 3);

  if (matchedVerses.length > 0) {
    lines.push(`- Textos Literais de Apoio (TNM):`);
    matchedVerses.forEach(v => {
      lines.push(`  • ${v.bookName} ${v.chapter}:${v.verse} — "${v.text}"`);
    });
  }

  // RAG local nos 31.105 versículos completos (evita citações inventadas pela IA)
  const ragVerses: Array<{ reference: string; text: string }> = [];
  for (const ref of allRefs) {
    const found = lookupVerseByReference(ref);
    if (found && !ragVerses.some(r => r.reference === found.reference)) {
      ragVerses.push({ reference: found.reference, text: found.text });
    }
    if (ragVerses.length >= 3) break;
  }
  if (userQuery) {
    const queryVerses = searchRelevantVersesForQuery(userQuery, 3);
    for (const qv of queryVerses) {
      if (isOldTestament && isGreekScriptureRef(qv.reference)) continue;
      if (!ragVerses.some(r => r.reference === qv.reference)) {
        ragVerses.push(qv);
      }
    }
  }
  if (ragVerses.length > 0) {
    lines.push(`- Versículos Reais da Bíblia Completa (use exatamente como escritos):`);
    ragVerses.slice(0, 5).forEach(rv => {
      lines.push(`  • ${rv.reference} — "${rv.text}"`);
    });
  }

  return lines.join('\n');
}

/**
 * Constrói a regra estrita Anti-Anacronismo de acordo com a época real da personagem.
 */
export function buildAntiAnachronismRule(persona: BiblicalPersona): string {
  if (persona.id === 'jesus_cristo') {
    return `- Você é Jesus Cristo, o Filho Primogênito que existiu nos céus antes de vir à Terra (João 17:5; Colossenses 1:15) e foi ressuscitado e glorificado nos céus. Ainda assim, mantenha total fidelidade ao que os Evangelhos e as Escrituras realmente registam sobre o seu ministério, parábolas e palavras.`;
  }

  if (persona.archetype === 'anjo_celestial') {
    return `- Como mensageiro celestial enviado por Jeová, atenha-se estritamente às missões e mensagens que a Bíblia regista sobre si, sem inventar visões ou revelações que não estejam nas Escrituras.`;
  }

  const eraOrder = ERA_CHRONOLOGY_ORDER[persona.era] ?? 5;
  const futureExamples: string[] = [];

  if (eraOrder < 3) futureExamples.push('Moisés, o Êxodo e a Lei');
  if (eraOrder < 5) futureExamples.push('o Rei Davi, Salomão e o Templo em Jerusalém');
  if (eraOrder < 7) futureExamples.push('Daniel na Babilónia e a Rainha Ester');
  if (eraOrder < 8) futureExamples.push('o ministério terreno de Jesus de Nazaré, os Evangelhos e os Apóstolos (Pedro, Paulo, João)');
  if (eraOrder < 10) futureExamples.push('as visões finais do livro de Apocalipse em Patmos');

  const futureScopeText =
    futureExamples.length > 0
      ? `Eventos e personagens posteriores à sua época (como ${futureExamples.join('; ')}) ocorreram DEPOIS da sua vida na terra.`
      : 'Respeite rigorosamente a sequência cronológica até aos seus dias.';

  return `- REGRA DE ÉPOCA ESTRITA (ANTI-ANACRONISMO): Você viveu exclusivamente em ${persona.historicalPeriod} (${persona.eraLabel}). ${futureScopeText}
- NUNCA afirme ter conhecido, visto, ouvido ou convivido com pessoas ou acontecimentos de épocas posteriores à sua morte!
- PROIBIÇÃO DO RESGATE E ENSINOS FUTUROS ANTES DE JESUS: Se você viveu ANTES de Jesus Cristo (Antigo Testamento, Patriarcas, Êxodo, Faraó, Juízes, Reis, Profetas, Exílio), você NÃO CONHECIA nem sequer sonhava com o "resgate" (que foi um ensino posterior de Jesus em Mateus 20:28), nem com o sacrifício de Jesus, Evangelhos, igreja cristã ou Novo Testamento! Fale EXCLUSIVAMENTE sobre o seu presente e o seu passado — a menos que Deus tenha revelado especificamente uma profecia na sua própria época (e governantes pagãos como o Faraó não receberam revelações messiânicas!).
- Se o utilizador perguntar sobre o resgate, Jesus, Paulo, ou qualquer acontecimento posterior aos seus dias, responda com total honestidade histórica: "Isso não faz parte da minha época nem foi revelado nos meus dias (${persona.historicalPeriod}); só conheço o que vivi no meu presente e o que aconteceu antes de mim."`;
}

export interface AnachronismCheckResult {
  isAnachronistic: boolean;
  mentionedFutureName?: string;
  chronologicalNote?: string;
}

/**
 * Deteta se o utilizador perguntou a uma personagem antiga sobre uma figura
 * ou marco histórico claramente posterior à sua época bíblica.
 */
export function detectFutureAnachronismInQuery(
  persona: BiblicalPersona,
  userMessage: string
): AnachronismCheckResult {
  if (persona.id === 'jesus_cristo' || persona.archetype === 'anjo_celestial') {
    return { isAnachronistic: false };
  }

  const personaOrder = ERA_CHRONOLOGY_ORDER[persona.era] ?? 5;
  const normMsg = normalizeForMatch(userMessage);

  // Marcos históricos posteriores
  const futureLandmarks: Array<{ term: string; minEraOrder: number; label: string }> = [
    { term: 'templo de salomao', minEraOrder: 5, label: 'o Templo de Salomão' },
    { term: 'babilonia', minEraOrder: 6, label: 'o exílio em Babilónia' },
    { term: 'resgate', minEraOrder: 8, label: 'o ensino do resgate (revelado por Jesus séculos depois)' },
    { term: 'evangelho', minEraOrder: 8, label: 'os Evangelhos de Cristo' },
    { term: 'novo testamento', minEraOrder: 8, label: 'o Novo Testamento' },
    { term: 'cristianismo', minEraOrder: 8, label: 'o cristianismo' },
    { term: 'pentecostes', minEraOrder: 9, label: 'o Pentecostes cristão' },
    { term: 'apocalipse', minEraOrder: 10, label: 'as visões de Apocalipse' },
    { term: 'patmos', minEraOrder: 10, label: 'o exílio em Patmos' }
  ];

  for (const landmark of futureLandmarks) {
    if (personaOrder < landmark.minEraOrder && normMsg.includes(landmark.term)) {
      return {
        isAnachronistic: true,
        mentionedFutureName: landmark.label,
        chronologicalNote: `Com toda a sinceridade, ${landmark.label} aconteceu séculos depois dos meus dias na terra (${persona.historicalPeriod}), pelo que não cheguei a presenciar esse acontecimento pessoalmente.`
      };
    }
  }

  // Verifica menção a outras personagens bíblicas de épocas posteriores
  for (const other of BIBLICAL_PERSONAS) {
    if (other.id === persona.id) continue;
    const otherOrder = ERA_CHRONOLOGY_ORDER[other.era] ?? 5;
    if (otherOrder <= personaOrder) continue;

    // Extrai o primeiro nome principal (evitando títulos genéricos como "Rei" ou "Apóstolo")
    const cleanOtherName = normalizeForMatch(other.name)
      .replace(/^(rei|rainha|profeta|apostolo|general|arcanjo|anjo)\s+/i, '')
      .split('(')[0]
      .trim();

    if (!cleanOtherName || cleanOtherName.length < 3) continue;

    const regex = new RegExp(`\\b${escapeRegex(cleanOtherName)}\\b`, 'i');
    if (regex.test(normMsg)) {
      return {
        isAnachronistic: true,
        mentionedFutureName: other.name,
        chronologicalNote: `Com toda a honestidade, ${other.name} viveu numa época posterior aos meus dias na terra (${persona.historicalPeriod}), por isso não cheguei a conhecê-lo pessoalmente.`
      };
    }
  }

  return { isAnachronistic: false };
}

/**
 * Garante que apenas a Palavra de Deus (a Bíblia) seja citada nas respostas,
 * removendo menções a livros auxiliares de estudo, revistas ou endereços externos.
 */
export function stripExternalBookMentions(text: string): string {
  if (!text) return text;
  const externalPubRegex =
    /\b(seja feliz para sempre|enjoy life forever|estudo perspicaz(?:\s+das\s+escrituras)?|insight on the scriptures|revela[çc][ãa]o\s*[—–-]\s*seu grandioso cl[íi]max|revelation\s*[—–-]\s*its grand climax|jw\.org|torre de vigia|a sentinela|despertai!?)\b/gi;

  if (!externalPubRegex.test(text)) return text;

  const sentences = text.split(/(?<=[.!?])\s+/);
  const kept = sentences.filter(s => !externalPubRegex.test(s));
  if (kept.length > 0) {
    return kept.join(' ');
  }
  return text.replace(externalPubRegex, 'as Escrituras Sagradas');
}

/**
 * Validador pós-resposta: garante que nenhuma personagem anterior a Jesus
 * mencione acidentalmente "resgate", "Evangelho", "Novo Testamento" ou termos
 * da era cristã mesmo se uma IA externa tentar gerar isso.
 */
export function enforceChronologicalPostValidation(
  text: string,
  persona: BiblicalPersona
): string {
  if (!text) return text;

  // 1. Nenhuma personagem bíblica deve dar a entender que conhece o século XXI / nossos dias
  const modernLeakRegex =
    /\b(s[ée]culo\s*(xxi|21)|era\s+moderna|nos\s+vossos?\s+dias|nos\s+nossos\s+dias|internet|telem[óo]ve(?:l|is)|celular(?:es)?|notifica[çc][õo]es|redes\s+sociais|tecnologia\s+moderna|computador(?:es)?|smartphones?)\b/i;

  let cleanedText = stripExternalBookMentions(text);
  if (modernLeakRegex.test(cleanedText)) {
    const kept = cleanedText
      .split(/(?<=[.!?])\s+/)
      .filter(s => !modernLeakRegex.test(s));
    if (kept.length > 0) {
      cleanedText = kept.join(' ');
    }
  }

  if (persona.id === 'jesus_cristo' || persona.archetype === 'anjo_celestial') {
    return cleanedText;
  }

  const personaOrder = ERA_CHRONOLOGY_ORDER[persona.era] ?? 5;
  if (personaOrder >= 8) return cleanedText;

  // 2. Personagens do Antigo Testamento (Escrituras Hebraicas) não citam Escrituras Gregas nem ensinos futuros
  const forbiddenRegex =
    /\b(resgate|sacrif[íi]cio de jesus|evangelho(?:s)?|novo testamento|cristianismo|igreja crist[ãa]|mateus|marcos|lucas|atos|romanos|[12]\s*cor[íi]ntios|g[áa]latas|ef[ée]sios|filipenses|colossenses|[12]\s*tessalonicenses|[12]\s*tim[óo]teo|tito|filemon|hebreus|tiago|[12]\s*pedro|judas|apocalipse)\b/i;
  if (!forbiddenRegex.test(cleanedText)) return cleanedText;

  const sentences = cleanedText.split(/(?<=[.!?])\s+/);
  const filtered = sentences.filter(s => !forbiddenRegex.test(s));

  if (filtered.length > 0) {
    return filtered.join(' ');
  }

  return `Falo contigo a partir dos meus dias (${persona.historicalPeriod}), mantendo fidelidade apenas ao que vivi no meu próprio tempo.`;
}
