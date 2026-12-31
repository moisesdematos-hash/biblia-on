// scripts/verifyQuality.ts
import assert from 'node:assert/strict';
import { BIBLICAL_PERSONAS, generatePersonaResponse } from '../src/data/biblicalPersonasData';
import {
  enforceChronologicalPostValidation,
  detectFutureAnachronismInQuery
} from '../src/services/historicalFidelityGuard';
import {
  validateAndFilterScriptureReferences,
  BIBLE_TRANSLATIONS,
  applyTranslationToVerses
} from '../src/services/bibleTextService';

console.log('Iniciando testes de qualidade BIBLIA ON...');

// 1. Verificar remoção de Satanás
assert.equal(
  BIBLICAL_PERSONAS.some(p => p.id === 'satanas_opositor'),
  false,
  'satanas_opositor não deve estar presente em BIBLICAL_PERSONAS'
);

// 2. Verificar que personagens do Antigo Testamento não mencionam século XXI, resgate ou Escrituras Gregas
const moises = BIBLICAL_PERSONAS.find(p => p.id === 'moises');
assert.ok(moises, 'Persona Moisés deve existir');

const dirtyOT =
  'Eu guiei Israel pelo deserto. No século XXI vocês usam internet. O resgate está em Mateus 20:28.';
const cleanedOT = enforceChronologicalPostValidation(dirtyOT, moises);
assert.ok(cleanedOT.includes('deserto'), 'Deve manter frase válida da época');
assert.ok(!/século XXI|internet/i.test(cleanedOT), 'Deve remover menções ao século XXI');
assert.ok(!/resgate|Mateus/i.test(cleanedOT), 'Deve remover resgate e Escrituras Gregas no AT');

// 3. Faraó perguntado sobre resgate deve disparar alerta anti-anacronismo
const farao = BIBLICAL_PERSONAS.find(p => p.id === 'farao_exodo');
assert.ok(farao, 'Persona Faraó deve existir');
const faraoCheck = detectFutureAnachronismInQuery(farao, 'O que pensas do resgate?');
assert.equal(faraoCheck.isAnachronistic, true, 'Faraó não pode falar do resgate');

// 4. Jesus pode falar do resgate, mas não do século XXI
const jesus = BIBLICAL_PERSONAS.find(p => p.id === 'jesus_cristo');
assert.ok(jesus, 'Persona Jesus deve existir');
const jesusText = 'Dei a minha vida em resgate por muitos. A internet traz distrações.';
const cleanedJesus = enforceChronologicalPostValidation(jesusText, jesus);
assert.ok(cleanedJesus.includes('resgate'), 'Jesus pode ensinar sobre o resgate');
assert.ok(!/internet/i.test(cleanedJesus), 'Nenhuma personagem deve mencionar internet');

// 5. Validador de citações bíblicas reais
const validatedRefs = validateAndFilterScriptureReferences(
  'Leia Salmo 23:1 e também Mateus 29:4 para conferir.'
);
assert.ok(validatedRefs.includes('Salmo 23:1'), 'Deve preservar referência válida Salmo 23:1');
assert.ok(!validatedRefs.includes('Mateus 29:4'), 'Deve remover capítulo inexistente Mateus 29:4');

// 6. Traduções extensíveis
assert.ok(BIBLE_TRANSLATIONS.some(t => t.id === 'TNM'), 'TNM deve estar registada');
assert.ok(BIBLE_TRANSLATIONS.some(t => t.id === 'NBV'), 'NBV deve estar registada');
assert.ok(BIBLE_TRANSLATIONS.some(t => t.id === 'ARC'), 'ARC deve estar registada');
assert.ok(BIBLE_TRANSLATIONS.some(t => t.id === 'NVI'), 'NVI deve estar registada');

const sample = [
  {
    id: 'exo_3_15',
    bookId: 'exo',
    bookName: 'Êxodo',
    chapter: 3,
    verse: 15,
    text: 'Jeová enviou-me a vós.',
    translation: 'TNM'
  }
];
const nbv = applyTranslationToVerses(sample, 'NBV');
assert.equal(nbv[0].translation, 'NBV');
assert.ok(!nbv[0].text.includes('Jeová'), 'NBV deve adaptar o texto automaticamente');

// 7. Respostas bíblicas de Jesus (religião verdadeira por pistas & madeiro pela Lei Mosaica)
const jesusRel = generatePersonaResponse(jesus, 'Qual é a religião verdadeira?');
assert.ok(jesusRel.responseText.includes('Isaías 2:2-4'), 'Jesus deve dar Isaías 2:2-4 como pista');
assert.ok(jesusRel.responseText.includes('Mateus 24:14'), 'Jesus deve citar Mateus 24:14');
assert.ok(jesusRel.responseText.includes('Mateus 24:45'), 'Jesus deve citar Mateus 24:45');
assert.ok(jesusRel.responseText.includes('João 11:51, 52'), 'Jesus deve citar João 11:51, 52');
assert.ok(jesusRel.responseText.includes('Atos 15:17'), 'Jesus deve citar Atos 15:17');
assert.ok(jesusRel.responseText.includes('Malaquias 4:1-5'), 'Jesus deve citar Malaquias 4:1-5');
assert.ok(jesusRel.responseText.includes('Maligno'), 'Jesus deve alertar sobre o Maligno');

const jesusMadeiro = generatePersonaResponse(jesus, 'Morreste numa cruz ou num madeiro?');
assert.ok(jesusMadeiro.responseText.includes('madeiro'), 'Jesus deve afirmar morte num madeiro');
assert.ok(jesusMadeiro.responseText.includes('Lei Mosaica'), 'Jesus deve citar a Lei Mosaica');

// 8. Menção exclusiva à Palavra de Deus (sem citar livros auxiliares ou URLs)
const withExternalRef =
  'Segundo a Palavra de Deus, Jeová prometeu vida eterna no Salmo 37:29. Veja mais no Estudo Perspicaz das Escrituras ou em jw.org.';
const cleanedExternal = enforceChronologicalPostValidation(withExternalRef, jesus);
assert.ok(cleanedExternal.includes('Salmo 37:29'), 'Deve manter a citação da Palavra de Deus');
assert.ok(!/Estudo Perspicaz|jw\.org/i.test(cleanedExternal), 'Não deve mencionar livros auxiliares ou sites');

console.log('✓ Todos os 8 blocos de testes passaram com sucesso!');
