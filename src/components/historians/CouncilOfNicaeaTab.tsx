// src/components/historians/CouncilOfNicaeaTab.tsx
import React, { useState } from 'react';
import {
  Landmark,
  Users,
  Scale,
  BookOpen,
  Calendar,
  AlertCircle,
  CheckCircle2,
  ScrollText
} from 'lucide-react';

interface NicaeaSection {
  id: 'contexto' | 'protagonistas' | 'decisoes' | 'mitos';
  label: string;
}

const SECTIONS: NicaeaSection[] = [
  { id: 'contexto', label: '1. Contexto (325 EC)' },
  { id: 'protagonistas', label: '2. Protagonistas' },
  { id: 'decisoes', label: '3. Decisões do Concílio' },
  { id: 'mitos', label: '4. Factos vs Mitos' }
];

export const CouncilOfNicaeaTab: React.FC<{
  onAskEusebio?: (question: string) => void;
}> = ({ onAskEusebio }) => {
  const [activeSection, setActiveSection] = useState<NicaeaSection['id']>('contexto');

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
          O Primeiro Concílio de Niceia foi uma assembleia de cerca de 250 a 318 bispos convocada e presidida pelo imperador romano Constantino I para resolver a controvérsia entre Ário e Alexandre de Alexandria sobre a relação entre Deus Pai e Jesus Cristo, além de uniformizar a data da Páscoa e regras disciplinares da igreja imperial.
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

      {/* Conteúdo por Secção */}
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
              A maioria esmagadora veio das províncias orientais (Egito, Síria, Palestina, Ásia Menor). Do Ocidente vieram pouquíssimos representantes, incluindo Ósio de Córdoba (conselheiro de Constantino) e dois presbíteros enviados pelo bispo Silvestre de Roma.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <ScrollText className="w-4 h-4" />
              <span>O Papel de Constantino</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Embora ainda não fosse batizado em 325 EC (só seria batizado no leito de morte em 337 EC), Constantino abriu os debates, interveio ativamente e transformou as decisões do concílio em lei imperial, impondo o exílio a quem se recusasse a assinar.
            </p>
          </div>
        </div>
      )}

      {activeSection === 'protagonistas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: 'Constantino I (Imperador)',
              role: 'Convocador e Árbitro Político',
              summary:
                'Não era teólogo, mas desejava unidade administrativa no império. Sugeriu ou endossou a inclusão da palavra grega "homoousios" ("da mesma substância") para encerrar a divisão.',
              badge: 'Poder Imperial'
            },
            {
              name: 'Ário de Alexandria',
              role: 'Presbítero (~256–336 EC)',
              summary:
                'Argumentava que só o Pai é eterno e sem princípio, e que o Filho foi criado por Deus antes dos tempos ("houve um tempo em que Ele não existia"). Foi condenado e exilado após o concílio.',
              badge: 'Posição Subordinacionista'
            },
            {
              name: 'Alexandre & Atanásio de Alexandria',
              role: 'Líderes Antiarianos',
              summary:
                'Defenderam que o Filho é eternamente gerado pelo Pai e partilha da mesma natureza divina. Atanásio tornou-se o maior defensor do credo niceno nas décadas seguintes.',
              badge: 'Partido Niceno'
            },
            {
              name: 'Eusébio de Cesareia',
              role: 'Historiador & Bispo',
              summary:
                'Apresentou um credo batismal tradicional da Palestina tentando conciliar os lados. Embora hesitasse quanto ao termo não bíblico "homoousios", acabou por assinar por pressão imperial e registou os eventos em carta e na "Vida de Constantino".',
              badge: 'Testemunha Histórica'
            }
          ].map(p => (
            <div
              key={p.name}
              className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title font-bold text-base text-slate-900 dark:text-white">
                  {p.name}
                </h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#1E3E62] text-[#D4AF37] border border-[#D4AF37]/30">
                  {p.badge}
                </span>
              </div>
              <div className="text-xs font-semibold text-[#D4AF37]">{p.role}</div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {p.summary}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeSection === 'decisoes' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex items-center space-x-2 text-[#D4AF37] font-bold text-sm">
              <Scale className="w-4 h-4" />
              <span>Principais Resoluções de 325 EC</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  <strong>O Credo Niceno e o termo "Homoousios":</strong> Introduziu na fórmula oficial uma palavra filosófica grega ausente das Escrituras — <em>homoousios</em> ("consubstancial / da mesma substância"). A doutrina completa da Trindade (incluindo o Espírito Santo como terceira pessoa coigual) só seria formalizada mais tarde, no Concílio de Constantinopla em 381 EC.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  <strong>Separação da Páscoa Judaica (14 de Nisã):</strong> Decidiu-se que a celebração da Páscoa eclesiástica não seguiria mais o cálculo judaico de 14 de Nisã (praticado pelos "quartodecimanos" da Ásia Menor), fixando-a sempre num domingo após o equinócio da primavera.
                </span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  <strong>20 Cânones Disciplinares:</strong> Estabeleceram hierarquias regionais (reconhecendo a preeminência de Roma, Alexandria e Antioquia) e regras sobre ordenação e disciplina do clero.
                </span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {activeSection === 'mitos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-rose-500/30 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Mito: "A Bíblia foi escolhida ou censurada em Niceia"</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Facto Histórico:</strong> Nenhuma ata, lista de cânones nem historiador antigo (como Eusébio ou Atanásio) regista qualquer votação sobre o cânon bíblico em Niceia. Os 4 Evangelhos, Atos e as cartas paulinas já circulavam e eram citados como Escritura desde o século II (ex.: Fragmento Muratoriano, Irineu, Orígenes).
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B192C] border border-emerald-500/30 p-5 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <BookOpen className="w-4 h-4" />
              <span>Facto: A Política Imperial entrou na Teologia</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              O verdadeiro marco de Niceia foi a fusão entre o poder imperial romano e a definição de ortodoxia religiosa: pela primeira vez, um imperador não batizado convocou bispos e exilou dissidentes por decreto estatal, inaugurando uma nova era pós-apostólica.
            </p>
          </div>
        </div>
      )}

      {/* Atalho para conversar com Eusébio sobre Niceia */}
      {onAskEusebio && (
        <div className="rounded-2xl bg-[#1E3E62]/30 border border-[#D4AF37]/40 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-slate-200">
            Queres ouvir o testemunho direto de quem esteve lá em 325 EC?
          </div>
          <button
            type="button"
            onClick={() =>
              onAskEusebio('Como foi a tua participação no Concílio de Niceia em 325 EC?')
            }
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer hover:opacity-95"
          >
            Conversar com Eusébio sobre Niceia
          </button>
        </div>
      )}
    </div>
  );
};
