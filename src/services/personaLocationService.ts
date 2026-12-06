// src/services/personaLocationService.ts
// Mapeia cada personagem bíblica para os locais geográficos reais onde pisou nas Escrituras

import { PLACES_DATA, type ExtendedBiblicalPlace } from '../data/placesData';
import type { BiblicalEra, BiblicalPersona } from '../data/biblicalPersonasData';

const PERSONA_PLACES_MAP: Record<string, string[]> = {
  jesus_cristo: ['belem', 'nazare', 'rio_jordao', 'cafarnaum', 'mar_galileia', 'monte_oliveiras', 'jerusalem'],
  abraao: ['ur_dos_caldeus', 'hara', 'hebrom', 'jerusalem'],
  sara: ['ur_dos_caldeus', 'hara', 'hebrom'],
  lo: ['ur_dos_caldeus', 'hara', 'mar_morto'],
  melquisedeque: ['jerusalem'],
  isaque: ['hebrom', 'belem'],
  rebeca: ['hara', 'hebrom'],
  jaco: ['hebrom', 'hara', 'rio_jordao'],
  jose_egito: ['hebrom', 'alexandria'],
  moises: ['monte_sinai', 'rio_jordao'],
  arao: ['monte_sinai'],
  miria: ['monte_sinai'],
  josue: ['monte_sinai', 'rio_jordao', 'jerico'],
  raabe: ['jerico'],
  rute: ['belem'],
  boaz: ['belem'],
  davi: ['belem', 'hebrom', 'mar_morto', 'jerusalem'],
  salomao: ['jerusalem'],
  samuel: ['belem', 'jerusalem'],
  saul: ['mar_morto', 'jerusalem'],
  jonatas: ['jerusalem', 'mar_morto'],
  abigail: ['hebrom'],
  elias: ['monte_carmelo', 'monte_sinai', 'rio_jordao'],
  eliseu: ['rio_jordao', 'jerico', 'monte_carmelo', 'damasco'],
  naama_sirio: ['damasco', 'rio_jordao'],
  isaias: ['jerusalem'],
  jeremias: ['jerusalem', 'babilonia'],
  ezequiel: ['babilonia'],
  daniel: ['jerusalem', 'babilonia'],
  sadraque_mesaque_abednego: ['babilonia'],
  ciro_grande: ['babilonia'],
  ester: ['babilonia'],
  mardoqueu: ['babilonia'],
  neemias: ['babilonia', 'jerusalem'],
  esdras: ['babilonia', 'jerusalem'],
  jonas: ['ninive'],
  naum: ['ninive'],
  joao_batista: ['rio_jordao', 'mar_morto'],
  maria_mae_jesus: ['nazare', 'belem', 'jerusalem'],
  jose_nazare: ['nazare', 'belem', 'jerusalem'],
  pedro: ['cafarnaum', 'mar_galileia', 'jerusalem', 'antioquia_siria', 'roma'],
  andre_apostolo: ['cafarnaum', 'mar_galileia', 'jerusalem'],
  mateus_apostolo: ['cafarnaum', 'jerusalem'],
  joao_apostolo: ['cafarnaum', 'mar_galileia', 'jerusalem', 'efeso'],
  paulo: ['damasco', 'jerusalem', 'antioquia_siria', 'efeso', 'atenas', 'corinto', 'roma'],
  silas: ['jerusalem', 'antioquia_siria', 'corinto'],
  apolo_pregador: ['alexandria', 'efeso', 'corinto'],
  priscila_aquila: ['roma', 'corinto', 'efeso'],
  timoteo: ['antioquia_siria', 'efeso', 'corinto', 'roma'],
  barnabe: ['jerusalem', 'antioquia_siria'],
  estevao: ['jerusalem'],
  nicodemos: ['jerusalem'],
  zaqueu: ['jerico'],
  lazaro: ['monte_oliveiras', 'jerusalem'],
  marta: ['monte_oliveiras', 'jerusalem'],
  maria_betania: ['monte_oliveiras', 'jerusalem'],
  maria_madalena: ['mar_galileia', 'jerusalem']
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function mapEraToEpoch(era: BiblicalEra): ExtendedBiblicalPlace['epoch'] {
  switch (era) {
    case 'origens':
    case 'patriarcas':
      return 'patriarcas';
    case 'exodo':
    case 'juizes':
      return 'exodo';
    case 'monarquia':
    case 'profetas':
      return 'monarquia';
    case 'exilio':
      return 'exilio';
    case 'messias':
    case 'evangelhos':
      return 'evangelhos';
    case 'apostolos':
    case 'apocalipse':
      return 'apostolos';
  }
}

export function getPlacesForPersona(persona: BiblicalPersona): ExtendedBiblicalPlace[] {
  const result: ExtendedBiblicalPlace[] = [];
  const seenIds = new Set<string>();

  const addPlace = (place?: ExtendedBiblicalPlace) => {
    if (place && !seenIds.has(place.id)) {
      seenIds.add(place.id);
      result.push(place);
    }
  };

  // 1. Mapeamento direto curado
  const mappedIds = PERSONA_PLACES_MAP[persona.id] || [];
  mappedIds.forEach(id => addPlace(PLACES_DATA.find(p => p.id === id)));

  // 2. Correspondência por associatedCharacters em PLACES_DATA
  const normName = normalizeText(persona.name)
    .replace(/^(rei|rainha|profeta|apostolo|general)\s+/i, '')
    .split('(')[0]
    .trim();

  if (normName.length >= 3) {
    PLACES_DATA.forEach(place => {
      const hasMatch = place.associatedCharacters.some(charName => {
        const cNorm = normalizeText(charName);
        return cNorm.includes(normName) || normName.includes(cNorm);
      });
      if (hasMatch) addPlace(place);
    });
  }

  // 3. Fallback inteligente pela época bíblica
  if (result.length === 0) {
    const targetEpoch = mapEraToEpoch(persona.era);
    PLACES_DATA.filter(p => p.epoch === targetEpoch)
      .slice(0, 3)
      .forEach(addPlace);
  }

  if (result.length === 0) {
    addPlace(PLACES_DATA[0]);
  }

  return result;
}
