// src/services/contemporariesService.ts
// Mapeia contemporâneos bíblicos vivos na mesma época histórica ("Quem Estava Vivo ao Mesmo Tempo?")

import {
  BIBLICAL_PERSONAS,
  resolveBiblicalPersona,
  type BiblicalPersona
} from '../data/biblicalPersonasData';

export interface ContemporaryMatch {
  persona: BiblicalPersona;
  overlapReason: string;
}

const CURATED_CONTEMPORARIES: Record<string, Array<{ id: string; reason: string }>> = {
  jesus_cristo: [
    { id: 'joao_batista', reason: 'Primo de Jesus e precursor que o batizou no rio Jordão (c. 29 d.C.).' },
    { id: 'maria_mae_jesus', reason: 'Sua mãe fiel que o acompanhou desde Belém até à estaca.' },
    { id: 'pedro', reason: 'Apóstolo que caminhou com Jesus pela Galileia e Judeia.' },
    { id: 'joao_apostolo', reason: 'O discípulo amado que esteve ao lado de Jesus durante todo o ministério.' },
    { id: 'zaqueu', reason: 'Cobrador de impostos em Jericó que recebeu Jesus em sua casa.' },
    { id: 'nicodemos', reason: 'Membro do Sinédrio que procurou Jesus de noite para aprender.' }
  ],
  abraao: [
    { id: 'sara', reason: 'Sua esposa e companheira de jornada desde Ur até Canaã.' },
    { id: 'lo', reason: 'Seu sobrinho que peregrinou consigo e viveu em Sodoma.' },
    { id: 'melquisedeque', reason: 'Rei-sacerdote de Salém que abençoou Abraão com pão e vinho.' },
    { id: 'isaque', reason: 'Seu filho da promessa que cresceu consigo em Berseba e no Moriá.' },
    { id: 'sem', reason: 'Filho de Noé que ainda era vivo durante grande parte da vida de Abraão.' }
  ],
  noe: [
    { id: 'matusalem', reason: 'Seu avô, o homem mais longevo da Bíblia, que morreu no ano do Dilúvio.' },
    { id: 'sem', reason: 'Seu filho fiel que entrou consigo na arca e preservou a adoração pura.' },
    { id: 'enoque', reason: 'Seu bisavô, cujo exemplo de andar com Deus inspirou a sua geração.' }
  ],
  moises: [
    { id: 'arao', reason: 'Seu irmão mais velho e primeiro sumo sacerdote de Israel.' },
    { id: 'miria', reason: 'Sua irmã profetisa que vigiou o cesto no Nilo e celebrou no Mar Vermelho.' },
    { id: 'josue', reason: 'Seu ajudante fiel desde a juventude até às planícies de Moabe.' },
    { id: 'calebe', reason: 'Um dos dois espias fiéis que confiaram em Deus no deserto.' }
  ],
  davi: [
    { id: 'jonatas', reason: 'Seu amigo inseparável e filho do rei Saul.' },
    { id: 'saul', reason: 'O primeiro rei de Israel, a quem Davi serviu e respeitou.' },
    { id: 'samuel', reason: 'O profeta que ungiu Davi em Belém ainda jovem.' },
    { id: 'abigail', reason: 'Mulher sensata do Carmelo que impediu Davi de derramar sangue e tornou-se sua esposa.' },
    { id: 'nata_profeta', reason: 'Profeta fiel que aconselhou Davi no palácio em Jerusalém.' },
    { id: 'salomao', reason: 'Seu filho que lhe sucedeu no trono e construiu o templo.' }
  ],
  daniel: [
    { id: 'sadraque_mesaque_abednego', reason: 'Seus três amigos leais levados consigo para a corte de Babilónia.' },
    { id: 'jeremias', reason: 'Profetizou em Jerusalém e no Egito enquanto Daniel já estava exilado em Babilónia.' },
    { id: 'ezequiel', reason: 'Profeta contemporâneo entre os exilados junto ao rio Quebar.' },
    { id: 'ciro_grande', reason: 'Rei persa que conquistou Babilónia e leu as profecias nos dias de Daniel.' }
  ],
  ester: [
    { id: 'mardoqueu', reason: 'Seu primo e tutor que a orientou em Susã e descobriu a conspiração contra o rei.' },
    { id: 'esdras', reason: 'Escriba fiel que serviu durante a mesma época do Império Persa.' },
    { id: 'neemias', reason: 'Copeiro real na corte persa em Susã no século V a.C.' }
  ],
  paulo: [
    { id: 'pedro', reason: 'Apóstolo contemporâneo com quem Paulo trabalhou em Jerusalém e Antioquia.' },
    { id: 'barnabe', reason: 'Companheiro da primeira grande viagem missionária.' },
    { id: 'silas', reason: 'Companheiro de prisão e cânticos em Filipos.' },
    { id: 'timoteo', reason: 'Seu jovem discípulo e colaborador nas congregações.' },
    { id: 'apolo_pregador', reason: 'Orador eloquente de Alexandria que trabalhou em Éfeso e Corinto na mesma época.' },
    { id: 'priscila_aquila', reason: 'Casal fabricante de tendas que hospedou e apoiou Paulo em Corinto e Éfeso.' }
  ],
  pedro: [
    { id: 'jesus_cristo', reason: 'Seu Mestre e Senhor durante três anos e meio de ministério.' },
    { id: 'joao_apostolo', reason: 'Companheiro de pesca na Galileia e no ministério em Jerusalém.' },
    { id: 'andre_apostolo', reason: 'Seu irmão que o levou até Jesus pela primeira vez.' },
    { id: 'paulo', reason: 'Apóstolo às nações que atuou na mesma época no primeiro século.' }
  ]
};

export function getContemporariesForPersona(persona: BiblicalPersona): ContemporaryMatch[] {
  const results: ContemporaryMatch[] = [];
  const seen = new Set<string>([persona.id]);

  // 1. Curadoria histórica detalhada
  const curated = CURATED_CONTEMPORARIES[persona.id] || [];
  curated.forEach(item => {
    if (seen.has(item.id)) return;
    const found = BIBLICAL_PERSONAS.find(p => p.id === item.id) || resolveBiblicalPersona(item.id);
    if (found && !seen.has(found.id)) {
      seen.add(found.id);
      results.push({
        persona: found,
        overlapReason: item.reason
      });
    }
  });

  // 2. Complementa com outras personagens da mesma Era Bíblica
  BIBLICAL_PERSONAS.forEach(other => {
    if (seen.has(other.id)) return;
    if (other.era === persona.era) {
      seen.add(other.id);
      results.push({
        persona: other,
        overlapReason: `Viveu no mesmo período histórico (${other.eraLabel} • ${other.historicalPeriod}).`
      });
    }
  });

  // 3. Se a lista ainda for pequena (ex.: eras próximas como evangelhos/messias ou exilio/profetas)
  if (results.length < 3) {
    const relatedEras: Record<string, string[]> = {
      messias: ['evangelhos', 'apostolos'],
      evangelhos: ['messias', 'apostolos'],
      apostolos: ['evangelhos', 'apocalipse'],
      apocalipse: ['apostolos', 'evangelhos'],
      monarquia: ['profetas'],
      profetas: ['monarquia', 'exilio'],
      exilio: ['profetas'],
      origens: ['patriarcas'],
      patriarcas: ['origens'],
      exodo: ['juizes'],
      juizes: ['exodo']
    };
    const neighbors = relatedEras[persona.era] || [];
    BIBLICAL_PERSONAS.forEach(other => {
      if (seen.has(other.id) || results.length >= 6) return;
      if (neighbors.includes(other.era)) {
        seen.add(other.id);
        results.push({
          persona: other,
          overlapReason: `Contemporâneo ou da geração imediata (${other.eraLabel} • ${other.historicalPeriod}).`
        });
      }
    });
  }

  return results.slice(0, 6);
}
