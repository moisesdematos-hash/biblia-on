// src/services/infiniteQuizService.ts
// Motor de Desafios Bíblicos Infinitos Sem Repetição
// Combina questões curadas, 105 personagens, 66 livros, 23 locais e 31.105 versículos reais.

import { QUIZ_QUESTIONS } from '../data/quizzesData';
import { BIBLICAL_PERSONAS } from '../data/biblicalPersonasData';
import { BIBLE_BOOKS } from '../data/bibleBooks';
import { PLACES_DATA } from '../data/placesData';
import { ensureFullBibleLoaded, getChapterVerses, isFullBibleLoaded } from './bibleTextService';

export type QuizDifficulty = 'misto' | 'normal' | 'dificil';

export interface InfiniteQuizQuestion {
  id: string;
  categoryLabel: string;
  difficulty?: 'normal' | 'dificil';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  scriptureRef: string;
}

const SEEN_STORAGE_KEY = 'biblia_on_infinite_quiz_seen_v1';
const STATS_STORAGE_KEY = 'biblia_on_infinite_quiz_stats_v1';

export interface InfiniteQuizStats {
  totalAnswered: number;
  totalCorrect: number;
  bestStreak: number;
  currentStreak: number;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinct<T>(pool: T[], count: number, exclude: (item: T) => boolean): T[] {
  const candidates = shuffleArray(pool.filter(item => !exclude(item)));
  return candidates.slice(0, count);
}

export function loadSeenQuestionIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export function saveSeenQuestionIds(seen: Set<string>): void {
  if (typeof window === 'undefined') return;
  try {
    // Mantém até 15.000 IDs registados sem exceder o limite do localStorage
    const arr = Array.from(seen).slice(-15000);
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(arr));
  } catch {}
}

export function clearSeenQuestionHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SEEN_STORAGE_KEY);
  } catch {}
}

export function loadInfiniteQuizStats(): InfiniteQuizStats {
  if (typeof window === 'undefined') {
    return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
  }
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
    return JSON.parse(raw);
  } catch {
    return { totalAnswered: 0, totalCorrect: 0, bestStreak: 0, currentStreak: 0 };
  }
}

export function saveInfiniteQuizStats(stats: InfiniteQuizStats): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {}
}

function maskNameInText(text: string, name: string): string {
  const firstWord = name.split('(')[0].trim().split(' ')[0];
  let masked = text.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___');
  if (firstWord.length >= 3) {
    masked = masked.replace(new RegExp(`\\b${firstWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi'), '___');
  }
  return masked;
}

function buildCuratedQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = QUIZ_QUESTIONS.filter(q => !seen.has(`curated_${q.id}`));
  if (unseen.length === 0) return null;
  const pick = unseen[Math.floor(Math.random() * unseen.length)];
  return {
    id: `curated_${pick.id}`,
    categoryLabel: '📜 Conhecimento Bíblico',
    question: pick.question,
    options: pick.options,
    correctIndex: pick.correctOptionIndex,
    explanation: pick.explanation,
    scriptureRef: pick.scriptureReference
  };
}

function buildPersonaQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = BIBLICAL_PERSONAS.filter(p => !seen.has(`persona_${p.id}`));
  if (unseen.length === 0) return null;

  const target = unseen[Math.floor(Math.random() * unseen.length)];
  const distractors = pickDistinct(
    BIBLICAL_PERSONAS,
    3,
    p => p.id === target.id || p.name === target.name
  );
  if (distractors.length < 3) return null;

  const optionsRaw = shuffleArray([target.name, ...distractors.map(d => d.name)]);
  const correctIndex = optionsRaw.indexOf(target.name);
  const maskedTitle = maskNameInText(target.title, target.name);
  const maskedBio = maskNameInText(target.biographyContext, target.name).slice(0, 180);

  return {
    id: `persona_${target.id}`,
    categoryLabel: '👤 Personagens Bíblicas',
    question: `Quem é esta figura bíblica (${target.eraLabel}) descrita como "${maskedTitle}"?\n\nPista: ${maskedBio}...`,
    options: optionsRaw,
    correctIndex,
    explanation: `${target.name} — ${target.title} (${target.historicalPeriod}).`,
    scriptureRef: target.scriptureSources[0] || 'Cânon Bíblico'
  };
}

function buildBookQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const candidates: InfiniteQuizQuestion[] = [];

  for (const book of BIBLE_BOOKS) {
    const chId = `book_chapters_${book.id}`;
    if (!seen.has(chId) && book.chaptersCount > 1) {
      const wrongCounts = shuffleArray(
        Array.from(
          new Set(
            BIBLE_BOOKS.filter(b => b.chaptersCount !== book.chaptersCount).map(b => b.chaptersCount)
          )
        )
      ).slice(0, 3);
      if (wrongCounts.length === 3) {
        const opts = shuffleArray([
          `${book.chaptersCount} capítulos`,
          ...wrongCounts.map(c => `${c} capítulos`)
        ]);
        candidates.push({
          id: chId,
          categoryLabel: '📖 Os 66 Livros',
          question: `Quantos capítulos tem o livro bíblico de ${book.name}?`,
          options: opts,
          correctIndex: opts.indexOf(`${book.chaptersCount} capítulos`),
          explanation: `O livro de ${book.name} (${book.testament === 'antigo' ? 'Antigo Testamento' : 'Novo Testamento'}) possui exatamente ${book.chaptersCount} capítulos.`,
          scriptureRef: `${book.name} 1–${book.chaptersCount}`
        });
      }
    }

    const authId = `book_author_${book.id}`;
    const bookAuthor = book.author;
    if (!seen.has(authId) && bookAuthor && !bookAuthor.includes('outros')) {
      const otherAuthors = shuffleArray(
        Array.from(
          new Set(
            BIBLE_BOOKS
              .map(b => b.author)
              .filter((a): a is string => typeof a === 'string' && a.length > 0 && a !== bookAuthor && !a.includes('outros'))
          )
        )
      ).slice(0, 3);
      if (otherAuthors.length === 3) {
        const opts = shuffleArray([bookAuthor, ...otherAuthors]);
        candidates.push({
          id: authId,
          categoryLabel: '✍️ Autoria Bíblica',
          question: `Quem foi usado por Deus para escrever o livro de ${book.name} (${book.writtenPeriod})?`,
          options: opts,
          correctIndex: opts.indexOf(bookAuthor),
          explanation: `${book.name} foi escrito por ${bookAuthor} por volta de ${book.writtenPeriod}.`,
          scriptureRef: `${book.name} 1:1`
        });
      }
    }
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildPlaceQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = PLACES_DATA.filter(
    p => p.majorEvents && p.majorEvents.length > 0 && !seen.has(`place_${p.id}`)
  );
  if (unseen.length === 0) return null;

  const target = unseen[Math.floor(Math.random() * unseen.length)];
  const distractors = pickDistinct(PLACES_DATA, 3, p => p.id === target.id);
  if (distractors.length < 3) return null;

  const event = target.majorEvents[0];
  const opts = shuffleArray([target.name, ...distractors.map(d => d.name)]);

  return {
    id: `place_${target.id}`,
    categoryLabel: '🗺️ Geografia Bíblica',
    question: `Em que lugar bíblico aconteceu este marco histórico: "${event}"?`,
    options: opts,
    correctIndex: opts.indexOf(target.name),
    explanation: `${target.name} (${target.region}): ${target.description}`,
    scriptureRef: target.keyVerses[0] || target.name
  };
}

function buildVerseQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  if (!isFullBibleLoaded()) return null;

  for (let attempt = 0; attempt < 25; attempt++) {
    const book = BIBLE_BOOKS[Math.floor(Math.random() * BIBLE_BOOKS.length)];
    const chapter = 1 + Math.floor(Math.random() * book.chaptersCount);
    const verses = getChapterVerses(book, chapter);
    if (!verses || verses.length === 0) continue;

    const suitable = verses.filter(
      v => v.text.length >= 45 && v.text.length <= 185 && !seen.has(`verse_${v.id}`)
    );
    if (suitable.length === 0) continue;

    const chosen = suitable[Math.floor(Math.random() * suitable.length)];
    const wrongBooks = pickDistinct(BIBLE_BOOKS, 3, b => b.id === book.id);
    if (wrongBooks.length < 3) continue;

    const opts = shuffleArray([book.name, ...wrongBooks.map(b => b.name)]);
    return {
      id: `verse_${chosen.id}`,
      categoryLabel: '💎 Descubra o Livro',
      question: `Em que livro da Bíblia está registado este versículo?\n\n“${chosen.text}”`,
      options: opts,
      correctIndex: opts.indexOf(book.name),
      explanation: `Esta passagem encontra-se em ${book.name} ${chapter}:${chosen.verse}.`,
      scriptureRef: `${book.name} ${chapter}:${chosen.verse}`
    };
  }

  return null;
}

const HARD_CURATED_QUESTIONS: Omit<InfiniteQuizQuestion, 'difficulty'>[] = [
  {
    id: 'hard_cur_1',
    categoryLabel: '🔥 Exegese & Hebraico',
    question: 'Qual é o significado principal do termo hebraico "hésed", frequentemente traduzido na Bíblia por "amor leal" ou "benignidade"?',
    options: [
      'Amor motivado por lealdade, pacto e fidelidade duradoura',
      'Temor reverente diante de sinais sobrenaturais',
      'Justiça retributiva aplicada pelos juízes de Israel',
      'Sabedoria prática transmitida pelos anciãos'
    ],
    correctIndex: 0,
    explanation: '"Hésed" descreve um amor que se apega fielmente a alguém por compromisso e lealdade, sendo uma das qualidades centrais de Jeová (Êxodo 34:6).',
    scriptureRef: 'Êxodo 34:6'
  },
  {
    id: 'hard_cur_2',
    categoryLabel: '🔥 Profecia & Cronologia',
    question: 'Na profecia das "70 semanas" de Daniel 9, quantas semanas de anos (483 anos) decorreriam desde a ordem para restaurar Jerusalém até ao aparecimento do Messias?',
    options: ['69 semanas (7 + 62 semanas)', '70 semanas completas', '62 semanas apenas', '7 semanas de jubileu'],
    correctIndex: 0,
    explanation: 'Daniel 9:25 especifica "7 semanas e também 62 semanas" (69 semanas = 483 anos), ligando 455 AEC a 29 EC, quando Jesus foi ungido.',
    scriptureRef: 'Daniel 9:25'
  },
  {
    id: 'hard_cur_3',
    categoryLabel: '🔥 Juízes Pouco Conhecidos',
    question: 'Que juiz de Israel feriu 600 filisteus com uma aguilhada de bois e salvou Israel?',
    options: ['Sangar, filho de Anate', 'Tola, filho de Puá', 'Jair, o gileadita', 'Ibzã de Belém'],
    correctIndex: 0,
    explanation: 'Juízes 3:31 regista brevemente o feito de Sangar, filho de Anate, antes do relato de Débora e Baraque.',
    scriptureRef: 'Juízes 3:31'
  },
  {
    id: 'hard_cur_4',
    categoryLabel: '🔥 Cânone Bíblico',
    question: 'Quais são os únicos cinco livros da Bíblia que possuem exatamente apenas 1 capítulo?',
    options: [
      'Obadias, Filemon, 2 João, 3 João e Judas',
      'Ageu, Obadias, Filemon, Tito e Judas',
      'Naum, Sofonias, Filemon, 2 João e Judas',
      'Joel, Obadias, 2 Pedro, 3 João e Judas'
    ],
    correctIndex: 0,
    explanation: 'Obadias (AT) e Filemon, 2 João, 3 João e Judas (NT) são os cinco livros bíblicos de capítulo único.',
    scriptureRef: 'Obadias 1; Judas 1'
  },
  {
    id: 'hard_cur_5',
    categoryLabel: '🔥 Profetas & Reis',
    question: 'Que profeta de Siló rasgou a sua capa nova em 12 pedaços e entregou 10 a Jeroboão para simbolizar a divisão do reino?',
    options: ['Aías', 'Semaías', 'Micaías', 'Ido'],
    correctIndex: 0,
    explanation: 'Aías, o silonita, anunciou a Jeroboão que ele reinaria sobre dez tribos após Salomão (1 Reis 11:29-31).',
    scriptureRef: '1 Reis 11:29-31'
  },
  {
    id: 'hard_cur_6',
    categoryLabel: '🔥 Grego Bíblico',
    question: 'No grego koiné do Novo Testamento, o que significa literalmente a palavra "parousía" (frequentemente traduzida por "presença")?',
    options: [
      'Estar ao lado / presença contínua após a chegada',
      'Uma aparição relâmpago instantânea e visível',
      'O som da última trombeta no céu',
      'A ressurreição imediata de toda a humanidade'
    ],
    correctIndex: 0,
    explanation: '"Parousía" (de pará + ousía) significa literalmente "estar ao lado" ou "presença", contrastando com uma simples vinda pontual (érkhomai).',
    scriptureRef: 'Mateus 24:3'
  },
  {
    id: 'hard_cur_7',
    categoryLabel: '🔥 Companheiros de Paulo',
    question: 'Quem era o escravo fugitivo de Colossos por quem Paulo intercedeu numa carta pessoal dirigida ao seu amo?',
    options: ['Onésimo', 'Epafras', 'Tíquico', 'Arquipo'],
    correctIndex: 0,
    explanation: 'Na carta a Filemon, Paulo pede que Onésimo, agora convertido, seja recebido de volta "não mais como escravo, mas como irmão amado".',
    scriptureRef: 'Filemon 10-16'
  },
  {
    id: 'hard_cur_8',
    categoryLabel: '🔥 História de Davi',
    question: 'Que idoso abastado de Rogelim (Gileade) levou mantimentos a Davi e aos seus homens em Maanaim durante a rebelião de Absalão?',
    options: ['Barzilai', 'Quimeã', 'Ziba', 'Husai'],
    correctIndex: 0,
    explanation: 'Barzilai, com 80 anos, sustentou Davi em Maanaim e recusou ir morar em Jerusalém por causa da sua idade avançada (2 Samuel 19:31-38).',
    scriptureRef: '2 Samuel 17:27-29'
  },
  {
    id: 'hard_cur_9',
    categoryLabel: '🔥 Profecia de Apocalipse',
    question: 'Em Apocalipse 11 e 12, que dois períodos equivalentes simbolizam exatamente três anos e meio proféticos?',
    options: [
      '42 meses e 1.260 dias',
      '70 semanas e 2.300 tardes e manhãs',
      '40 dias e 490 anos',
      '24 anciãos e 1.000 anos'
    ],
    correctIndex: 0,
    explanation: 'Apocalipse 11:2-3 e 12:6, 14 equiparam "42 meses", "1.260 dias" e "um tempo, tempos e metade de um tempo" (3 anos e meio de 360 dias).',
    scriptureRef: 'Apocalipse 11:2-3'
  },
  {
    id: 'hard_cur_10',
    categoryLabel: '🔥 Cânone & Salmos',
    question: 'Em quantos "livros" ou coleções internas está tradicionalmente dividido o livro dos Salmos (1–150)?',
    options: ['5 livros', '3 livros', '7 livros', '12 livros'],
    correctIndex: 0,
    explanation: 'Os Salmos dividem-se em 5 livros (1–41, 42–72, 73–89, 90–106, 107–150), cada um terminando com uma expressão de louvor (doxologia).',
    scriptureRef: 'Salmo 41:13; 72:19'
  },
  {
    id: 'hard_cur_11',
    categoryLabel: '🔥 Hebraico & Conceitos',
    question: 'O que designam os termos equivalentes "Seol" (hebraico) e "Hades" (grego) nas Escrituras?',
    options: [
      'A sepultura comum da humanidade, sem consciência ou atividade',
      'Um lugar literal de tormento eterno com fogo',
      'O terceiro céu onde habitam os querubins',
      'O abismo reservado exclusivamente aos anjos caídos'
    ],
    correctIndex: 0,
    explanation: 'Eclesiastes 9:10 mostra que no Seol não há trabalho, planeamento, conhecimento nem sabedoria; em Atos 2:27, 31, "Hades" traduz "Seol" (Salmo 16:10).',
    scriptureRef: 'Eclesiastes 9:10; Atos 2:27'
  },
  {
    id: 'hard_cur_12',
    categoryLabel: '🔥 Curiosidades Canónicas',
    question: 'Qual é o único livro da Bíblia em que o nome ou título "Deus" nunca aparece explicitamente no texto?',
    options: ['Ester', 'Rute', 'Cântico de Salomão', 'Eclesiastes'],
    correctIndex: 0,
    explanation: 'Embora a providência divina seja evidente em toda a narrativa, o livro de Ester não menciona explicitamente "Deus" nem "Jeová".',
    scriptureRef: 'Ester 4:14'
  },
  {
    id: 'hard_cur_13',
    categoryLabel: '🔥 Cronologia dos Reis',
    question: 'Por quantos anos exatos reinou cada um dos três primeiros reis de Israel unido (Saul, Davi e Salomão)?',
    options: ['40 anos cada um', '33 anos cada um', '50, 40 e 30 anos', '20, 40 e 40 anos'],
    correctIndex: 0,
    explanation: 'Saul (Atos 13:21), Davi (1 Reis 2:11) e Salomão (1 Reis 11:42) reinaram exatamente 40 anos cada um antes da divisão em 997 AEC.',
    scriptureRef: '1 Reis 2:11; 11:42'
  },
  {
    id: 'hard_cur_14',
    categoryLabel: '🔥 Profetas Menores',
    question: 'Qual profeta menor começou o seu ministério proclamando a queda iminente de Nínive, cerca de um século após Jonas?',
    options: ['Naum', 'Habacuque', 'Sofonias', 'Miqueias'],
    correctIndex: 0,
    explanation: 'Naum pronunciou a "declaração contra Nínive", descrevendo com vívidos detalhes a destruição da capital assíria que ocorreu em 632 AEC.',
    scriptureRef: 'Naum 1:1; 2:6-8'
  },
  {
    id: 'hard_cur_15',
    categoryLabel: '🔥 Epístolas Paulinas',
    question: 'Quem foi o cristão fiel natural de Colossos que lutava constantemente em oração pelos irmãos de Colossos, Laodiceia e Hierápolis?',
    options: ['Epafras', 'Epafrodito', 'Trófimo', 'Aristárquio'],
    correctIndex: 0,
    explanation: 'Em Colossenses 4:12-13, Paulo elogia Epafras pelo seu zelo ardente pelas congregações de Colossos, Laodiceia e Hierápolis.',
    scriptureRef: 'Colossenses 4:12-13'
  },
  {
    id: 'hard_cur_16',
    categoryLabel: '🔥 Casa de Saul',
    question: 'Como se chamava o filho coxo de Jonatã com quem Davi demonstrou amor leal, permitindo-lhe comer sempre à mesa real?',
    options: ['Mefibosete', 'Is-Bosete', 'Abner', 'Meribe-Baal (filho de Saul)'],
    correctIndex: 0,
    explanation: 'Davi procurou alguém da casa de Saul por amor a Jonatã e honrou Mefibosete, devolvendo-lhe as terras de Saul (2 Samuel 9:6-7).',
    scriptureRef: '2 Samuel 9:6-7'
  },
  {
    id: 'hard_cur_17',
    categoryLabel: '🔥 Grego & Cruz/Estaca',
    question: 'Qual é o significado primário do substantivo grego clássico e koiné "staurós", usado nos Evangelhos para o instrumento da morte de Jesus?',
    options: [
      'Um poste ou estaca vertical de madeira',
      'Um altar de pedra em forma de T',
      'Uma dupla viga ornamentada de bronze',
      'Um patíbulo de cordas utilizado em Roma'
    ],
    correctIndex: 0,
    explanation: 'Léxicos gregos clássicos definem "staurós" primariamente como um poste ou estaca vertical (Liddell & Scott; Vine).',
    scriptureRef: 'Atos 5:30; Gálatas 3:13'
  },
  {
    id: 'hard_cur_18',
    categoryLabel: '🔥 Reconstrução Pós-Exílio',
    question: 'Quais dois profetas encorajaram diretamente Zorobabel e o sumo sacerdote Josué a retomar a reconstrução do templo em 520 AEC?',
    options: [
      'Ageu e Zacarias',
      'Esdras e Neemias',
      'Malaquias e Joel',
      'Jeremias e Ezequiel'
    ],
    correctIndex: 0,
    explanation: 'Esdras 5:1-2 regista que os profetas Ageu e Zacarias profetizaram aos judeus em Jerusalém, reanimando a obra do templo.',
    scriptureRef: 'Esdras 5:1-2'
  }
];

const HARD_BOOK_IDS = new Set([
  'levitico',
  'numeros',
  'deuteronomio',
  '1-cronicas',
  '2-cronicas',
  'jo',
  'ezequiel',
  'oseias',
  'amos',
  'miqueias',
  'naum',
  'habacuque',
  'sofonias',
  'ageu',
  'zacarias',
  'malaquias',
  'hebreus',
  'apocalipse'
]);

function buildHardCuratedQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = HARD_CURATED_QUESTIONS.filter(q => !seen.has(q.id));
  if (unseen.length === 0) return null;
  const picked = unseen[Math.floor(Math.random() * unseen.length)];
  return { ...picked, difficulty: 'dificil' };
}

function buildHardVerseQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  if (!isFullBibleLoaded()) return null;

  const hardBooks = BIBLE_BOOKS.filter(b => HARD_BOOK_IDS.has(b.id) && b.chaptersCount >= 4);
  if (hardBooks.length === 0) return null;

  for (let attempt = 0; attempt < 25; attempt++) {
    const book = hardBooks[Math.floor(Math.random() * hardBooks.length)];
    const chapter = 1 + Math.floor(Math.random() * book.chaptersCount);
    const verses = getChapterVerses(book, chapter);
    if (!verses || verses.length === 0) continue;

    const suitable = verses.filter(
      v => v.text.length >= 45 && v.text.length <= 185 && !seen.has(`hard_verse_${v.id}`)
    );
    if (suitable.length === 0) continue;

    const chosen = suitable[Math.floor(Math.random() * suitable.length)];

    // Modo 1 (50%): Descobrir o CAPÍTULO exato dentro do mesmo livro!
    if (Math.random() < 0.5) {
      const wrongChapters = new Set<number>();
      let tries = 0;
      while (wrongChapters.size < 3 && tries < 40) {
        tries++;
        const c = 1 + Math.floor(Math.random() * book.chaptersCount);
        if (c !== chapter) wrongChapters.add(c);
      }
      if (wrongChapters.size === 3) {
        const correctLabel = `${book.name}, capítulo ${chapter}`;
        const opts = shuffleArray([
          correctLabel,
          ...Array.from(wrongChapters).map(c => `${book.name}, capítulo ${c}`)
        ]);
        return {
          id: `hard_verse_${chosen.id}`,
          categoryLabel: '🔥 Capítulo Exato',
          difficulty: 'dificil',
          question: `Em que capítulo exato de ${book.name} se encontra este versículo?\n\n“${chosen.text}”`,
          options: opts,
          correctIndex: opts.indexOf(correctLabel),
          explanation: `Este texto está registado em ${book.name} ${chapter}:${chosen.verse}.`,
          scriptureRef: `${book.name} ${chapter}:${chosen.verse}`
        };
      }
    }

    // Modo 2: Descobrir o livro entre livros proféticos/históricos mais difíceis do mesmo Testamento
    const sameTestamentPool = BIBLE_BOOKS.filter(
      b => b.id !== book.id && b.testament === book.testament
    );
    const wrongBooks = pickDistinct(sameTestamentPool, 3, () => false);
    if (wrongBooks.length < 3) continue;

    const opts = shuffleArray([book.name, ...wrongBooks.map(b => b.name)]);
    return {
      id: `hard_verse_${chosen.id}`,
      categoryLabel: '🔥 Versículo Avançado',
      difficulty: 'dificil',
      question: `A que livro do ${book.testament === 'antigo' ? 'Antigo' : 'Novo'} Testamento pertence este versículo?\n\n“${chosen.text}”`,
      options: opts,
      correctIndex: opts.indexOf(book.name),
      explanation: `Este versículo encontra-se em ${book.name} ${chapter}:${chosen.verse}.`,
      scriptureRef: `${book.name} ${chapter}:${chosen.verse}`
    };
  }

  return null;
}

function buildHardBookPeriodQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const candidates: InfiniteQuizQuestion[] = [];

  for (const book of BIBLE_BOOKS) {
    const periodId = `hard_book_period_${book.id}`;
    const bookPeriod = book.writtenPeriod;
    if (!seen.has(periodId) && bookPeriod) {
      const otherPeriods = shuffleArray(
        Array.from(
          new Set(
            BIBLE_BOOKS
              .map(b => b.writtenPeriod)
              .filter((p): p is string => Boolean(p) && p !== bookPeriod)
          )
        )
      ).slice(0, 3);

      if (otherPeriods.length === 3) {
        const opts = shuffleArray([bookPeriod, ...otherPeriods]);
        candidates.push({
          id: periodId,
          categoryLabel: '🔥 Cronologia Canónica',
          difficulty: 'dificil',
          question: `Em que período aproximado foi escrito o livro bíblico de ${book.name}?`,
          options: opts,
          correctIndex: opts.indexOf(bookPeriod),
          explanation: `${book.name} foi escrito por ${book.author} por volta de ${bookPeriod}.`,
          scriptureRef: `${book.name} 1:1`
        });
      }
    }

    const orderId = `hard_book_order_${book.id}`;
    if (!seen.has(orderId)) {
      const nearbyWrong = pickDistinct(
        BIBLE_BOOKS.filter(b => b.id !== book.id && Math.abs(b.order - book.order) <= 8),
        3,
        () => false
      );
      if (nearbyWrong.length === 3) {
        const opts = shuffleArray([book.name, ...nearbyWrong.map(b => b.name)]);
        candidates.push({
          id: orderId,
          categoryLabel: '🔥 Ordem dos 66 Livros',
          difficulty: 'dificil',
          question: `Qual destes livros ocupa exatamente a posição nº ${book.order} na ordem canónica da Bíblia?`,
          options: opts,
          correctIndex: opts.indexOf(book.name),
          explanation: `${book.name} é o ${book.order}º livro da Bíblia (${book.division}, com ${book.chaptersCount} capítulos).`,
          scriptureRef: `${book.name} (${book.order}º livro)`
        });
      }
    }
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function buildHardPersonaPeriodQuestion(seen: Set<string>): InfiniteQuizQuestion | null {
  const unseen = BIBLICAL_PERSONAS.filter(
    p => p.historicalPeriod && !seen.has(`hard_persona_period_${p.id}`)
  );
  if (unseen.length === 0) return null;

  const target = unseen[Math.floor(Math.random() * unseen.length)];
  const otherPeriods = shuffleArray(
    Array.from(
      new Set(
        BIBLICAL_PERSONAS.filter(
          p => p.historicalPeriod && p.historicalPeriod !== target.historicalPeriod
        ).map(p => p.historicalPeriod)
      )
    )
  ).slice(0, 3);
  if (otherPeriods.length < 3) return null;

  const opts = shuffleArray([target.historicalPeriod, ...otherPeriods]);
  return {
    id: `hard_persona_period_${target.id}`,
    categoryLabel: '🔥 Época & Contexto',
    difficulty: 'dificil',
    question: `Em que período histórico aproximado viveu ${target.name} (${target.title})?`,
    options: opts,
    correctIndex: opts.indexOf(target.historicalPeriod),
    explanation: `${target.name} atuou em ${target.historicalPeriod} (${target.eraLabel}).`,
    scriptureRef: target.scriptureSources[0] || target.name
  };
}

/**
 * Gera a próxima pergunta garantidamente inédita (nunca repetida na sessão nem nas anteriores).
 */
export async function generateNextUnseenQuestion(
  seen: Set<string>,
  difficulty: QuizDifficulty = 'misto'
): Promise<InfiniteQuizQuestion | null> {
  await ensureFullBibleLoaded();

  const normalGenerators = [
    () => buildVerseQuestion(seen),
    () => buildPersonaQuestion(seen),
    () => buildBookQuestion(seen),
    () => buildCuratedQuestion(seen),
    () => buildPlaceQuestion(seen)
  ];

  const hardGenerators = [
    () => buildHardCuratedQuestion(seen),
    () => buildHardVerseQuestion(seen),
    () => buildHardBookPeriodQuestion(seen),
    () => buildHardPersonaPeriodQuestion(seen)
  ];

  const pool =
    difficulty === 'dificil'
      ? hardGenerators
      : difficulty === 'normal'
        ? normalGenerators
        : [...hardGenerators, ...normalGenerators];

  for (const gen of shuffleArray(pool)) {
    const q = gen();
    if (q && !seen.has(q.id)) {
      return q;
    }
  }

  // Fallback direto no gerador de versículos (milhares de questões possíveis)
  for (let i = 0; i < 6; i++) {
    const q =
      difficulty === 'dificil' ? buildHardVerseQuestion(seen) : buildVerseQuestion(seen);
    if (q && !seen.has(q.id)) return q;
  }

  return null;
}
