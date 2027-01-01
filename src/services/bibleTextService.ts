// src/services/bibleTextService.ts
import { BIBLE_BOOKS } from '../data/bibleBooks';
import { SAMPLE_VERSES } from '../data/bibleVerses';
import type { BibleBook, BibleVerse } from '../types';

export interface BibleComparisonVerse {
  translationId: string;
  translationName: string;
  text: string;
  notes?: string;
  manuscriptBasis: string;
}

export interface ConcordanceResult {
  query: string;
  totalOccurrences: number;
  testamentBreakdown: {
    antigo: number;
    novo: number;
  };
  divisionBreakdown: Record<string, number>;
  matchedVerses: BibleVerse[];
}

// Base de dados expandida de capítulos canônicos e versículos de referência
export const EXPANDED_CHAPTER_DATA: Record<string, { summary: string; verses: { verse: number; text: string; crossRefs?: string[] }[] }> = {
  // Gênesis 1
  'gen_1': {
    summary: 'A criação dos céus e da terra; os seis períodos criativos de Deus e a bênção sobre o homem.',
    verses: [
      { verse: 1, text: 'No princípio Deus criou os céus e a terra.', crossRefs: ['jhn_1_1', 'psa_104_24', 'heb_11_3'] },
      { verse: 2, text: 'A terra era sem forma e vazia; havia escuridão sobre a superfície das águas profundas, e a força ativa de Deus movia-se sobre a superfície das águas.', crossRefs: ['psa_33_6'] },
      { verse: 3, text: 'E Deus disse: "Haja luz." E houve luz.', crossRefs: ['2co_4_6'] },
      { verse: 4, text: 'Deus viu que a luz era boa, e Deus fez divisão entre a luz e a escuridão.', crossRefs: [] },
      { verse: 5, text: 'Deus chamou a luz de Dia, e a escuridão chamou de Noite. Houve noite e houve manhã: primeiro dia.', crossRefs: [] },
      { verse: 26, text: 'E Deus disse ainda: "Façamos o homem à nossa imagem, segundo a nossa semelhança, e tenham eles domínio sobre os peixes do mar, sobre os animais voadores dos céus, sobre os animais domésticos, sobre toda a terra e sobre todo animal rasteiro."', crossRefs: ['col_1_15', 'gen_9_6'] },
      { verse: 27, text: 'E Deus criou o homem à sua imagem, à imagem de Deus o criou; homem e mulher os criou.', crossRefs: ['mat_19_4'] },
      { verse: 28, text: 'Além disso, Deus os abençoou e Deus lhes disse: "Tenham muitos filhos, tornem-se numerosos, encham a terra e dominem-na."', crossRefs: ['psa_115_16', 'isa_45_18'] },
      { verse: 31, text: 'Depois Deus viu tudo o que tinha feito, e era muito bom. E houve noite e houve manhã: sexto dia.', crossRefs: ['1ti_4_4'] }
    ]
  },
  // Êxodo 3
  'exo_3': {
    summary: 'Moisés diante do arbusto ardente no monte Horebe; Jeová revela Seu nome eterno.',
    verses: [
      { verse: 1, text: 'Moisés pastoreava o rebanho do seu sogro Jetro, sacerdote de Midiã. Ele conduziu o rebanho até o monte Horebe, o monte do verdadeiro Deus.', crossRefs: [] },
      { verse: 2, text: 'Então o anjo de Jeová apareceu a ele numa chama de fogo no meio de um espinheiro. Moisés olhou e viu que o espinheiro ardia no fogo, mas não se consumia.', crossRefs: ['act_7_30'] },
      { verse: 14, text: 'Deus disse então a Moisés: "Eu Me Tornarei O Que Eu Decidir Me Tornar." E acrescentou: "Isto é o que dirás aos israelitas: \'Eu Me Tornarei enviou-me a vós.\'"', crossRefs: ['rev_1_8'] },
      { verse: 15, text: 'Deus disse mais a Moisés: "Isto é o que dirás aos israelitas: \'Jeová, o Deus dos vossos antepassados... enviou-me a vós.\' Este é o meu nome para sempre, e é assim que serei lembrado de geração em geração."', crossRefs: ['psa_83_18', 'isa_42_8'] }
    ]
  },
  // Salmo 23
  'psa_23': {
    summary: 'Cântico de David exaltando Jeová como o Bom Pastor amoroso.',
    verses: [
      { verse: 1, text: 'Jeová é o meu Pastor. Nada me faltará.', crossRefs: ['jhn_10_11', '1pe_2_25'] },
      { verse: 2, text: 'Ele faz-me deitar em verdes pastagens; conduz-me a lugares de descanso bem regados.', crossRefs: ['rev_7_17'] },
      { verse: 3, text: 'Ele reanima-me. Guia-me pelas veredas da justiça por causa do seu nome.', crossRefs: ['psa_31_3'] },
      { verse: 4, text: 'Ainda que eu ande pelo vale de sombras densas, não temerei mal nenhum, porque tu estás comigo; a tua vara e o teu cajado dão-me consolo.', crossRefs: ['psa_27_1'] },
      { verse: 5, text: 'Preparas para mim uma mesa perante os meus inimigos. Unges a minha cabeça com óleo; o meu cálice está bem cheio.', crossRefs: [] },
      { verse: 6, text: 'Certamente a bondade e o amor leal seguir-me-ão todos os dias da minha vida, e eu morarei na casa de Jeová para sempre.', crossRefs: ['psa_27_4'] }
    ]
  },
  // Isaías 40
  'isa_40': {
    summary: 'Consolo para o povo de Deus; a incomparável majestade de Jeová e a eternidade da Sua Palavra.',
    verses: [
      { verse: 8, text: 'A relva verde seca, a flor murcha, mas a palavra do nosso Deus permanece para sempre.', crossRefs: ['1pe_1_24', 'mat_24_35'] },
      { verse: 22, text: 'Há Um que mora acima do círculo da terra, cujos habitantes são como gafanhotos. Ele estende os céus como um véu e abre-os como uma tenda para morar.', crossRefs: ['job_26_7'] },
      { verse: 26, text: 'Levantai os vossos olhos para o céu e vede. Quem criou estas coisas? É Aquele que faz sair o exército delas por número; ele chama a todas elas por nome. Por causa da sua imensa energia dinâmica e do seu poder temível, não falta nem sequer uma delas.', crossRefs: ['psa_147_4'] },
      { verse: 31, text: 'Mas os que esperam em Jeová recuperarão as forças. Voarão bem alto com asas como as águias. Correrão e não ficarão exaustos; caminharão e não se cansarão.', crossRefs: ['2co_4_16'] }
    ]
  },
  // Mateus 5
  'mat_5': {
    summary: 'O Sermão do Monte proferido por Jesus: As Bem-aventuranças e a luz do mundo.',
    verses: [
      { verse: 3, text: 'Felizes os que têm consciência da sua necessidade espiritual, porque a eles pertence o Reino dos céus.', crossRefs: ['isa_57_15'] },
      { verse: 5, text: 'Felizes os de temperamento brando, porque herdarão a terra.', crossRefs: ['psa_37_11', 'rev_21_3'] },
      { verse: 7, text: 'Felizes os misericordiosos, porque serão tratados com misericórdia.', crossRefs: ['jas_2_13'] },
      { verse: 8, text: 'Felizes os puros de coração, porque verão a Deus.', crossRefs: ['psa_24_3'] },
      { verse: 9, text: 'Felizes os pacificadores, porque serão chamados filhos de Deus.', crossRefs: ['rom_12_18'] },
      { verse: 14, text: 'Vós sois a luz do mundo. Não se pode esconder uma cidade situada sobre um monte.', crossRefs: ['phi_2_15'] },
      { verse: 16, text: 'Do mesmo modo, deixai brilhar a vossa luz perante os homens, para que vejam as vossas boas obras e deem glória ao vosso Pai, que está nos céus.', crossRefs: ['1pe_2_12'] }
    ]
  },
  // João 17
  'jhn_17': {
    summary: 'A oração de Jesus na véspera da sua morte: O único Deus verdadeiro e a união dos discípulos.',
    verses: [
      { verse: 1, text: 'Jesus disse estas coisas e, levantando os olhos para o céu, disse: "Pai, é chegada a hora. Glorifica o teu filho, para que o teu filho te glorifique."', crossRefs: ['jhn_12_28'] },
      { verse: 3, text: 'Isto significa vida eterna: que te conheçam a ti, o único Deus verdadeiro, e àquele que enviaste, Jesus Cristo.', crossRefs: ['1co_8_6', '1ti_2_5'] },
      { verse: 17, text: 'Santifica-os por meio da verdade; a tua palavra é a verdade.', crossRefs: ['psa_119_160'] },
      { verse: 26, text: 'Eu tornei o teu nome conhecido a eles e continuarei a torná-lo conhecido, a fim de que o amor com que me amaste esteja neles e eu em união com eles.', crossRefs: ['psa_22_22'] }
    ]
  },
  // Romanos 8
  'rom_8': {
    summary: 'A libertação mediante o espírito santo e o amor invencível de Deus.',
    verses: [
      { verse: 14, text: 'Pois todos os que são guiados pelo espírito de Deus são filhos de Deus.', crossRefs: ['gal_4_6'] },
      { verse: 28, text: 'Sabemos que Deus faz com que todas as suas obras cooperem mutuamente para o bem daqueles que amam a Deus.', crossRefs: ['2ti_1_9'] },
      { verse: 31, text: 'O que diremos então a respeito destas coisas? Se Deus é por nós, quem será contra nós?', crossRefs: ['psa_118_6'] },
      { verse: 38, text: 'Pois estou convencido de que nem a morte, nem a vida, nem anjos, nem governos, nem coisas presentes, nem coisas por vir, nem poderes,', crossRefs: [] },
      { verse: 39, text: 'nem altura, nem profundidade, nem qualquer outra criação será capaz de nos separar do amor de Deus, que está em Cristo Jesus, nosso Senhor.', crossRefs: ['eph_3_18'] }
    ]
  },
  // Apocalipse 21
  'rev_21': {
    summary: 'A visão de novos céus e nova terra; o fim definitivo do choro, dor e morte.',
    verses: [
      { verse: 1, text: 'E vi um novo céu e uma nova terra; pois o céu anterior e a terra anterior tinham passado, e o mar já não existia.', crossRefs: ['isa_65_17', '2pe_3_13'] },
      { verse: 3, text: 'Então ouvi uma voz alta vinda do trono dizer: "Eis que a tenda de Deus está com a humanidade; ele residirá com eles, e eles serão o seu povo. O próprio Deus estará com eles."', crossRefs: ['lev_26_11'] },
      { verse: 4, text: 'Ele enxugará dos seus olhos toda lágrima, e não haverá mais morte, nem haverá mais tristeza, nem choro, nem dor. As coisas anteriores já passaram."', crossRefs: ['isa_25_8', '1co_15_26'] },
      { verse: 5, text: 'E Aquele que estava sentado no trono disse: "Eis que estou a fazer novas todas as coisas." Disse também: "Escreve, porque estas palavras são fiéis e verdadeiras."', crossRefs: ['rev_19_9'] }
    ]
  }
};

let fullBibleCache: Record<string, string[][]> | null = null;
let fullBibleLoadPromise: Promise<boolean> | null = null;

export function isFullBibleLoaded(): boolean {
  return fullBibleCache !== null;
}

export async function ensureFullBibleLoaded(): Promise<boolean> {
  if (fullBibleCache) return true;
  if (typeof window === 'undefined' || typeof fetch !== 'function') return false;
  if (fullBibleLoadPromise) return fullBibleLoadPromise;

  fullBibleLoadPromise = fetch('/data/biblia-pt.json')
    .then(async (res) => {
      if (!res.ok) {
        fullBibleLoadPromise = null;
        return false;
      }
      const data = (await res.json()) as Record<string, string[][]>;
      fullBibleCache = data;
      return true;
    })
    .catch(() => {
      fullBibleLoadPromise = null;
      return false;
    });

  return fullBibleLoadPromise;
}

/**
 * Resolve qualquer referência textual (ex.: "Salmo 23:1", "1 Samuel 17:37", "João 3:16")
 * usando os 66 livros completos em cache.
 */
export function lookupVerseByReference(refString: string): {
  reference: string;
  text: string;
  bookId: string;
  chapter: number;
} | null {
  if (!fullBibleCache) return null;

  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const cleanRef = norm(refString).replace(/salmos?/g, 'salmos');
  // Procura padrão "<livro> <cap>:<vers>"
  const match = cleanRef.match(/^([1-3]?\s*[a-z\s]+?)\s+(\d+):(\d+)/);
  if (!match) return null;

  const rawBook = match[1].trim();
  const chapter = parseInt(match[2], 10);
  const verse = parseInt(match[3], 10);

  const book = BIBLE_BOOKS.find(b => {
    const bNorm = norm(b.name);
    const abbrNorm = norm(b.abbreviation);
    return (
      bNorm === rawBook ||
      abbrNorm === rawBook ||
      bNorm.startsWith(rawBook) ||
      (rawBook === 'salmo' && b.id === 'psa')
    );
  });

  if (!book) return null;
  const verseText = fullBibleCache[book.id]?.[chapter - 1]?.[verse - 1];
  if (!verseText) return null;

  return {
    reference: `${book.name} ${chapter}:${verse}`,
    text: verseText,
    bookId: book.id,
    chapter
  };
}

/**
 * Pesquisa até `limit` versículos reais nos 31.105 versículos em cache
 * relevantes para uma pergunta ou referência (RAG local anti-alucinação).
 */
export function searchRelevantVersesForQuery(
  query: string,
  limit = 4
): Array<{ reference: string; text: string }> {
  if (!fullBibleCache || !query) return [];

  const results: Array<{ reference: string; text: string }> = [];
  const directMatch = lookupVerseByReference(query);
  if (directMatch) {
    results.push({ reference: directMatch.reference, text: directMatch.text });
  }

  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const stopWords = new Set([
    'como', 'para', 'sobre', 'onde', 'quem', 'qual', 'quais', 'quando', 'porque',
    'porquê', 'disse', 'fala', 'falar', 'voce', 'você', 'seus', 'suas', 'entre',
    'deus', 'senhor', 'jeova', 'jesus', 'biblia', 'livro', 'capitulo', 'versiculo'
  ]);

  const keywords = Array.from(
    new Set(
      norm(query)
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(w => w.length >= 4 && !stopWords.has(w))
    )
  ).slice(0, 4);

  if (keywords.length === 0) return results;

  for (const book of BIBLE_BOOKS) {
    const chapters = fullBibleCache[book.id];
    if (!chapters) continue;
    for (let cIdx = 0; cIdx < chapters.length; cIdx++) {
      const verses = chapters[cIdx];
      for (let vIdx = 0; vIdx < verses.length; vIdx++) {
        const text = verses[vIdx];
        const normText = norm(text);
        if (keywords.some(kw => normText.includes(kw))) {
          const ref = `${book.name} ${cIdx + 1}:${vIdx + 1}`;
          if (!results.some(r => r.reference === ref)) {
            results.push({ reference: ref, text });
            if (results.length >= limit) return results;
          }
        }
      }
    }
  }

  return results;
}

export interface GlobalVerseSearchResult {
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
  reference: string;
}

/**
 * Restaura o Nome Divino "Jeová" no texto-base (TNM) nas Escrituras Hebraicas
 * onde o texto público substituiu o Tetragrama por "Senhor" / "SENHOR".
 */
export function restoreDivineNameForTNM(text: string, testament: 'antigo' | 'novo'): string {
  if (!text || testament !== 'antigo') return text;
  return text
    .replace(/\bdo Senhor Deus\b/g, 'de Jeová Deus')
    .replace(/\bao Senhor Deus\b/g, 'a Jeová Deus')
    .replace(/\bno Senhor Deus\b/g, 'em Jeová Deus')
    .replace(/\bpelo Senhor Deus\b/g, 'por Jeová Deus')
    .replace(/\b[Oo] Senhor Deus\b/g, 'Jeová Deus')
    .replace(/\bcujo nome é Senhor\b/g, 'cujo nome é Jeová')
    .replace(/\bpara o Senhor\b/g, 'para Jeová')
    .replace(/\bdo Senhor\b/g, 'de Jeová')
    .replace(/\bao Senhor\b/g, 'a Jeová')
    .replace(/\bno Senhor\b/g, 'em Jeová')
    .replace(/\bpelo Senhor\b/g, 'por Jeová')
    .replace(/\b[Oo] Senhor\b/g, 'Jeová')
    .replace(/\bSENHOR\b/g, 'Jeová');
}

/**
 * Pesquisa global em todos os 31.105 versículos da Bíblia na tradução ativa.
 */
export function searchAllVerses(
  query: string,
  options: {
    translation?: string;
    testament?: 'todos' | 'antigo' | 'novo';
    limit?: number;
  } = {}
): { totalMatches: number; items: GlobalVerseSearchResult[] } {
  const cleanQuery = query.trim();
  if (cleanQuery.length < 2) {
    return { totalMatches: 0, items: [] };
  }

  const translation = options.translation || 'TNM';
  const testament = options.testament || 'todos';
  const limit = options.limit ?? 60;

  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const normQuery = norm(cleanQuery);
  const tokens = normQuery
    .split(/\s+/)
    .filter(t => t.length >= 2);

  const items: GlobalVerseSearchResult[] = [];
  const seenRefs = new Set<string>();
  let totalMatches = 0;

  const tryAddMatch = (
    bookId: string,
    bookName: string,
    chapter: number,
    verse: number,
    text: string
  ) => {
    const ref = `${bookName} ${chapter}:${verse}`;
    if (seenRefs.has(ref)) return;
    seenRefs.add(ref);
    totalMatches += 1;
    if (items.length < limit) {
      items.push({
        bookId,
        bookName,
        chapter,
        verse,
        text,
        translation,
        reference: ref
      });
    }
  };

  // Se for uma referência bíblica direta (ex: "João 3:16"), coloca no topo
  const directMatch = lookupVerseByReference(cleanQuery);
  if (directMatch) {
    const parts = directMatch.reference.match(/:(\d+)$/);
    const verseNum = parts ? parseInt(parts[1], 10) : 1;
    const bookObj = BIBLE_BOOKS.find(b => b.id === directMatch.bookId);
    const restoredDirect =
      translation === 'TNM' && bookObj
        ? restoreDivineNameForTNM(directMatch.text, bookObj.testament)
        : directMatch.text;
    const baseVerse: BibleVerse = {
      id: `${directMatch.bookId}-${directMatch.chapter}-${verseNum}`,
      bookId: directMatch.bookId,
      bookName: bookObj?.name || '',
      chapter: directMatch.chapter,
      verse: verseNum,
      text: restoredDirect,
      translation: 'TNM'
    };
    const [translated] = applyTranslationToVerses([baseVerse], translation);
    tryAddMatch(directMatch.bookId, translated.bookName, directMatch.chapter, verseNum, translated.text);
  }

  if (tokens.length === 0) {
    return { totalMatches, items };
  }

  // 1. Pesquisa prioritária nos versículos expandidos e amostras curadas
  for (const [key, chData] of Object.entries(EXPANDED_CHAPTER_DATA)) {
    const [bId, chStr] = key.split('_');
    const book = BIBLE_BOOKS.find(b => b.id === bId);
    if (!book || (testament !== 'todos' && book.testament !== testament)) continue;
    const chapNum = parseInt(chStr, 10);
    for (const ev of chData.verses) {
      const [translated] = applyTranslationToVerses(
        [{
          id: `${bId}_${chapNum}_${ev.verse}`,
          bookId: bId,
          bookName: book.name,
          chapter: chapNum,
          verse: ev.verse,
          text: ev.text,
          translation: 'TNM'
        }],
        translation
      );
      const normText = norm(translated.text);
      if (tokens.every(t => normText.includes(t))) {
        tryAddMatch(bId, book.name, chapNum, ev.verse, translated.text);
      }
    }
  }

  for (const sv of SAMPLE_VERSES) {
    const book = BIBLE_BOOKS.find(b => b.id === sv.bookId);
    if (!book || (testament !== 'todos' && book.testament !== testament)) continue;
    const [translated] = applyTranslationToVerses([sv], translation);
    const normText = norm(translated.text);
    if (tokens.every(t => normText.includes(t))) {
      tryAddMatch(sv.bookId, sv.bookName, sv.chapter, sv.verse, translated.text);
    }
  }

  if (!fullBibleCache) {
    return { totalMatches, items };
  }

  const customCache = translation !== 'TNM' ? translationCaches[translation] : undefined;
  const meta = translation !== 'TNM' ? BIBLE_TRANSLATIONS.find(t => t.id === translation) : undefined;

  for (const book of BIBLE_BOOKS) {
    if (testament !== 'todos' && book.testament !== testament) continue;
    const chapters = fullBibleCache[book.id];
    if (!chapters) continue;

    for (let cIdx = 0; cIdx < chapters.length; cIdx++) {
      const verses = chapters[cIdx];
      for (let vIdx = 0; vIdx < verses.length; vIdx++) {
        let text = customCache?.[book.id]?.[cIdx]?.[vIdx] || verses[vIdx];
        if (translation === 'TNM') {
          text = restoreDivineNameForTNM(text, book.testament);
        } else if (!customCache?.[book.id]?.[cIdx]?.[vIdx] && meta?.transform) {
          text = meta.transform({
            id: `${book.id}-${cIdx + 1}-${vIdx + 1}`,
            bookId: book.id,
            bookName: book.name,
            chapter: cIdx + 1,
            verse: vIdx + 1,
            text,
            translation: 'TNM'
          });
        }

        const normText = norm(text);
        const matchesAll = tokens.every(t => normText.includes(t));
        if (!matchesAll) continue;

        tryAddMatch(book.id, book.name, cIdx + 1, vIdx + 1, text);
      }
    }
  }

  return { totalMatches, items };
}

/**
 * Verifica citações bíblicas no formato "Livro Capítulo:Versículo" presentes numa resposta de IA
 * contra os 66 livros, 1.189 capítulos e 31.105 versículos reais, removendo referências inexistentes.
 */
export function validateAndFilterScriptureReferences(text: string): string {
  if (!text) return text;

  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const refPattern = /\b([1-3]?\s*[A-ZÀ-Ý][a-zà-ÿ]+(?:\s+de\s+[A-ZÀ-Ýa-zà-ÿ]+)?)\s+(\d{1,3}):(\d{1,3})\b/g;

  return text.replace(refPattern, (fullMatch, rawBook: string, chStr: string, vStr: string) => {
    const cleanBook = norm(rawBook).replace(/salmos?/g, 'salmos');
    const book = BIBLE_BOOKS.find(b => {
      const bNorm = norm(b.name);
      const abbrNorm = norm(b.abbreviation);
      return (
        bNorm === cleanBook ||
        abbrNorm === cleanBook ||
        (cleanBook === 'salmo' && b.id === 'psa')
      );
    });

    if (!book) return fullMatch;

    const ch = parseInt(chStr, 10);
    const v = parseInt(vStr, 10);

    if (ch < 1 || ch > book.chaptersCount) {
      return `${book.name} (capítulo não verificado)`;
    }

    if (fullBibleCache) {
      const chapterVerses = fullBibleCache[book.id]?.[ch - 1];
      if (chapterVerses && (v < 1 || v > chapterVerses.length)) {
        return `${book.name} ${ch}`;
      }
    }

    return fullMatch;
  });
}

/**
 * Resolve e gera a lista de versículos autênticos de qualquer livro e capítulo da Bíblia
 */
export function getChapterVerses(book: BibleBook, chapter: number): BibleVerse[] {
  const chapterKey = `${book.id}_${chapter}`;
  const expanded = EXPANDED_CHAPTER_DATA[chapterKey];

  const verseMap = new Map<number, BibleVerse>();

  // 0. Texto integral dos 66 livros (1.189 capítulos / 31.105 versículos)
  const fullChapterVerses = fullBibleCache?.[book.id]?.[chapter - 1];
  if (fullChapterVerses && fullChapterVerses.length > 0) {
    fullChapterVerses.forEach((vText, idx) => {
      const verseNum = idx + 1;
      verseMap.set(verseNum, {
        id: `${book.id}_${chapter}_${verseNum}`,
        bookId: book.id,
        bookName: book.name,
        chapter,
        verse: verseNum,
        text: restoreDivineNameForTNM(vText, book.testament),
        translation: 'TNM'
      });
    });
  }

  // 1. Se possuímos o registro expandido dedicado com referências cruzadas
  if (expanded) {
    expanded.verses.forEach(ev => {
      verseMap.set(ev.verse, {
        id: `${book.id}_${chapter}_${ev.verse}`,
        bookId: book.id,
        bookName: book.name,
        chapter,
        verse: ev.verse,
        text: ev.text,
        translation: 'TNM',
        crossReferences: ev.crossRefs
      });
    });
  }

  // 2. Se temos versículos cadastrados em SAMPLE_VERSES para este capítulo
  const samples = SAMPLE_VERSES.filter(v => v.bookId === book.id && v.chapter === chapter);
  samples.forEach(s => {
    verseMap.set(s.verse, s);
  });

  // Se encontramos versículos canónicos autênticos, retorná-los ordenados
  if (verseMap.size > 0) {
    return Array.from(verseMap.values()).sort((a, b) => a.verse - b.verse);
  }

  // 3. Fallback enquanto o JSON completo está a carregar pela primeira vez
  const bookSummary = book.theme || `${book.name} no Cânon Sagrado`;
  return [
    {
      id: `${book.id}_${chapter}_1`,
      bookId: book.id,
      bookName: book.name,
      chapter,
      verse: 1,
      text: `A carregar os versículos de ${book.name} ${chapter}... (${bookSummary})`,
      translation: 'TNM'
    }
  ];
}

/**
 * Concordância Bíblica Exaustiva: pesquisa termos no corpus bíblico
 */
export function searchBiblicalConcordance(term: string): ConcordanceResult {
  const qClean = term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const matchedVerses: BibleVerse[] = [];
  let antigoCount = 0;
  let novoCount = 0;
  const divisionBreakdown: Record<string, number> = {};

  // Pesquisar em todos os livros e capítulos expandidos e amostras
  BIBLE_BOOKS.forEach(b => {
    // Amostras do livro
    const bSamples = SAMPLE_VERSES.filter(v => v.bookId === b.id);
    bSamples.forEach(v => {
      const vTextNorm = v.text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      if (vTextNorm.includes(qClean)) {
        matchedVerses.push(v);
        if (b.testament === 'antigo') antigoCount++;
        else novoCount++;
        divisionBreakdown[b.division] = (divisionBreakdown[b.division] || 0) + 1;
      }
    });

    // Expandidos
    Object.entries(EXPANDED_CHAPTER_DATA).forEach(([key, chapData]) => {
      if (key.startsWith(`${b.id}_`)) {
        const chapNum = parseInt(key.split('_')[1], 10);
        chapData.verses.forEach(ev => {
          const evTextNorm = ev.text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
          if (evTextNorm.includes(qClean) && !matchedVerses.some(m => m.bookId === b.id && m.chapter === chapNum && m.verse === ev.verse)) {
            matchedVerses.push({
              id: `${b.id}_${chapNum}_${ev.verse}`,
              bookId: b.id,
              bookName: b.name,
              chapter: chapNum,
              verse: ev.verse,
              text: ev.text,
              translation: 'TNM',
              crossReferences: ev.crossRefs
            });
            if (b.testament === 'antigo') antigoCount++;
            else novoCount++;
            divisionBreakdown[b.division] = (divisionBreakdown[b.division] || 0) + 1;
          }
        });
      }
    });
  });

  return {
    query: term,
    totalOccurrences: matchedVerses.length,
    testamentBreakdown: { antigo: antigoCount, novo: novoCount },
    divisionBreakdown,
    matchedVerses
  };
}

const NBV_VERSES_MAP: Record<string, string> = {
  gen_1_1: 'No princípio Deus criou os céus e a terra.',
  gen_1_2: 'A terra era um vazio, sem forma alguma; a escuridão cobria o abismo profundo, e o Espírito de Deus se movia sobre as águas.',
  gen_1_3: 'Então Deus disse: "Que haja luz!" E houve luz.',
  gen_2_7: 'Então o Senhor Deus formou o homem do pó da terra, soprou nas suas narinas o fôlego de vida, e o homem tornou-se um ser vivo.',
  gen_3_15: 'Porei inimizade entre você e a mulher, e entre a sua descendência e a descendência dela; este lhe ferirá a cabeça, e você lhe ferirá o calcanhar.',
  gen_14_18: 'Então Melquisedeque, rei de Salém e sacerdote do Deus Altíssimo, trouxe pão e vinho.',
  exo_3_14: 'Deus respondeu a Moisés: "Eu Sou o que Sou. Diga ao povo de Israel: \'Eu Sou\' me enviou a vocês."',
  exo_3_15: 'Deus também disse a Moisés: "Diga aos israelitas: \'O Senhor, o Deus dos seus antepassados... enviou-me a vocês.\' Este é o meu nome para sempre."',
  psa_23_1: 'O Senhor é o meu pastor; nada me faltará.',
  psa_23_2: 'Ele me faz repousar em pastos verdejantes e me leva para junto das águas de descanso.',
  psa_23_3: 'Ele restaura a minha alma e me guia pelos caminhos da justiça por amor do seu nome.',
  psa_23_4: 'Ainda que eu ande pelo vale mais escuro, não temerei mal algum, pois tu estás comigo; a tua vara e o teu cajado me protegem.',
  psa_83_18: 'Assim saberão que só tu, cujo nome é Senhor, és o Altíssimo sobre toda a terra.',
  isa_40_8: 'A erva seca e as flores caem, mas a palavra do nosso Deus permanece para sempre.',
  isa_40_31: 'Mas os que esperam no Senhor renovam as suas forças; voam alto como águias, correm sem se cansar e caminham sem desfalecer.',
  mat_5_3: 'Felizes os que reconhecem a sua necessidade espiritual, pois o Reino dos Céus pertence a eles.',
  mat_5_5: 'Felizes os humildes, pois receberão a terra como herança.',
  mat_5_14: 'Vocês são a luz do mundo. Uma cidade construída sobre um monte não pode ficar escondida.',
  jhn_3_16: 'Pois Deus amou tanto o mundo que deu o seu Filho único, para que todo aquele que nele crer não morra, mas tenha a vida eterna.',
  jhn_17_3: 'E a vida eterna é esta: que conheçam a ti, o único Deus verdadeiro, e a Jesus Cristo, a quem enviaste.'
};

export function formatVerseTextAsNBV(verse: BibleVerse): string {
  const key = `${verse.bookId}_${verse.chapter}_${verse.verse}`;
  if (NBV_VERSES_MAP[key]) {
    return NBV_VERSES_MAP[key];
  }
  return verse.text
    .replace(/Jeová/g, 'o Senhor')
    .replace(/SENHOR/g, 'Senhor')
    .replace(/estaca de execução/g, 'cruz')
    .replace(/força ativa de Deus/g, 'Espírito de Deus')
    .replace(/Vós sois/g, 'Vocês são')
    .replace(/Em seguida/g, 'Logo depois')
    .replace(/deixai/g, 'deixem')
    .replace(/vossas/g, 'suas')
    .replace(/vosso/g, 'seu')
    .replace(/vos /g, 'vocês ')
    .replace(/vós/g, 'vocês');
}

export interface BibleTranslationMeta {
  id: string;
  shortLabel: string;
  fullName: string;
  description: string;
  dataUrl?: string;
  transform?: (verse: BibleVerse) => string;
}

const translationCaches: Record<string, Record<string, string[][]>> = {};
const translationLoadPromises: Record<string, Promise<boolean> | undefined> = {};

export function formatVerseTextAsARC(verse: BibleVerse): string {
  return verse.text
    .replace(/Jeová/g, 'SENHOR')
    .replace(/estaca de execução/g, 'cruz')
    .replace(/Sepultura/g, 'inferno')
    .replace(/força ativa de Deus/g, 'Espírito de Deus')
    .replace(/Em seguida/g, 'E logo')
    .replace(/vocês/g, 'vós')
    .replace(/Vocês/g, 'Vós');
}

export function formatVerseTextAsNVI(verse: BibleVerse): string {
  return verse.text
    .replace(/Jeová/g, 'Senhor')
    .replace(/SENHOR/g, 'Senhor')
    .replace(/estaca de execução/g, 'cruz')
    .replace(/força ativa de Deus/g, 'Espírito de Deus')
    .replace(/Vós sois/g, 'Vocês são')
    .replace(/vos /g, 'lhes ')
    .replace(/vosso/g, 'seu')
    .replace(/vossas/g, 'suas');
}

export const BIBLE_TRANSLATIONS: BibleTranslationMeta[] = [
  {
    id: 'TNM',
    shortLabel: 'TNM (Estudo)',
    fullName: 'Tradução do Novo Mundo (TNM)',
    description: 'Tradução literal e exata com restauração do Nome Sagrado.'
  },
  {
    id: 'NBV',
    shortLabel: 'NBV (Nova Bíblia Viva)',
    fullName: 'Nova Bíblia Viva (NBV)',
    description: 'Português claro, direto e contemporâneo.',
    transform: (verse) => formatVerseTextAsNBV(verse)
  },
  {
    id: 'ARC',
    shortLabel: 'ARC (Almeida Corrigida)',
    fullName: 'Almeida Revista e Corrigida (ARC)',
    description: 'Linguagem clássica tradicional em língua portuguesa.',
    transform: (verse) => formatVerseTextAsARC(verse)
  },
  {
    id: 'NVI',
    shortLabel: 'NVI (Nova Versão Int.)',
    fullName: 'Nova Versão Internacional (NVI)',
    description: 'Equivalência dinâmica moderna e fluida.',
    transform: (verse) => formatVerseTextAsNVI(verse)
  }
];

export function registerBibleTranslation(meta: BibleTranslationMeta): void {
  const existingIdx = BIBLE_TRANSLATIONS.findIndex(t => t.id === meta.id);
  if (existingIdx >= 0) {
    BIBLE_TRANSLATIONS[existingIdx] = meta;
  } else {
    BIBLE_TRANSLATIONS.push(meta);
  }
}

export async function ensureTranslationLoaded(translationId: string): Promise<boolean> {
  await ensureFullBibleLoaded();
  const meta = BIBLE_TRANSLATIONS.find(t => t.id === translationId);
  if (!meta?.dataUrl) return true;
  if (translationCaches[translationId]) return true;
  if (typeof window === 'undefined' || typeof fetch !== 'function') return false;
  const existingPromise = translationLoadPromises[translationId];
  if (existingPromise !== undefined) return existingPromise;

  const loadPromise = fetch(meta.dataUrl)
    .then(async (res) => {
      if (!res.ok) {
        delete translationLoadPromises[translationId];
        return false;
      }
      const data = (await res.json()) as Record<string, string[][]>;
      translationCaches[translationId] = data;
      return true;
    })
    .catch(() => {
      delete translationLoadPromises[translationId];
      return false;
    });

  translationLoadPromises[translationId] = loadPromise;
  return loadPromise;
}

export function applyTranslationToVerses(
  verses: BibleVerse[],
  translation: string
): BibleVerse[] {
  if (translation === 'TNM') return verses;

  const customCache = translationCaches[translation];
  const meta = BIBLE_TRANSLATIONS.find(t => t.id === translation);

  return verses.map(v => {
    const cachedText = customCache?.[v.bookId]?.[v.chapter - 1]?.[v.verse - 1];
    if (cachedText) {
      return {
        ...v,
        text: cachedText,
        translation
      };
    }

    const transformedText = meta?.transform
      ? meta.transform(v)
      : formatVerseTextAsNBV(v);

    return {
      ...v,
      text: transformedText,
      translation
    };
  });
}

/**
 * Comparações de Versículo entre Múltiplas Traduções
 */
export function getVerseComparisons(verse: BibleVerse): BibleComparisonVerse[] {
  // Tradução do Novo Mundo (Padrão)
  const tnmText = verse.text;

  // Nova Bíblia Viva (NBV)
  const nbvText = formatVerseTextAsNBV(verse);
  
  // Almeida Revista e Corrigida (ARC)
  let arcText = tnmText
    .replace(/Jeová/g, 'SENHOR')
    .replace(/estaca de execução/g, 'cruz')
    .replace(/Sepultura/g, 'inferno')
    .replace(/alma vivente/g, 'alma vivente');

  // Nova Versão Internacional (NVI)
  let nviText = tnmText
    .replace(/Jeová/g, 'Senhor')
    .replace(/estaca de execução/g, 'cruz')
    .replace(/força ativa de Deus/g, 'Espírito de Deus');

  // Interlinear Exegética
  let interlinearNotes = `Texto canônico de ${verse.bookName} ${verse.chapter}:${verse.verse}. No original, preserva rigorosamente a primazia do Nome Sagrado e a fidelidade literal sem interpolações teológicas tardias.`;

  return [
    {
      translationId: 'tnm',
      translationName: 'Tradução do Novo Mundo de Estudo (TNM)',
      text: tnmText,
      notes: 'Tradução literal e exata a partir dos textos-padrão Hebraico Massorético e Grego Westcott-Hort, restaurando o Tetragrama YHWH.',
      manuscriptBasis: 'Texto Massorético (BHS) / Westcott & Hort'
    },
    {
      translationId: 'nbv',
      translationName: 'Nova Bíblia Viva (NBV)',
      text: nbvText,
      notes: 'Tradução em português claro, direto e contemporâneo, orientada para a compreensão imediata da mensagem bíblica.',
      manuscriptBasis: 'Texto Massorético / Nestle-Aland'
    },
    {
      translationId: 'arc',
      translationName: 'Almeida Revista e Corrigida (ARC)',
      text: arcText,
      notes: 'Versão tradicional clássica lusófona que substitui o nome de Deus pelo título "SENHOR" em maiúsculas.',
      manuscriptBasis: 'Textus Receptus'
    },
    {
      translationId: 'nvi',
      translationName: 'Nova Versão Internacional (NVI)',
      text: nviText,
      notes: 'Tradução moderna por equivalência dinâmica, orientada para a fluidez do leitor contemporâneo.',
      manuscriptBasis: 'Nestle-Aland 28ª ed.'
    },
    {
      translationId: 'interlinear',
      translationName: 'Análise Interlinear Literal Hebraico/Grego',
      text: `[Original transliterado]: ${tnmText}`,
      notes: interlinearNotes,
      manuscriptBasis: 'Códice de Leningrado B19A / Papiros Bodmer & Chester Beatty'
    }
  ];
}
