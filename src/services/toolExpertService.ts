// src/services/toolExpertService.ts
import { aiModelLifecycleService } from './aiModelLifecycleService';
import { personaAIService } from './personaAIService';
import { ensureFullBibleLoaded, searchRelevantVersesForQuery } from './bibleTextService';
import type { ActiveTab } from '../components/layout/Navbar';

export interface ToolAction {
  label: string;
  tab: ActiveTab;
  context?: any;
  description?: string;
  icon?: string;
}

export interface ToolExpertResponse {
  answer: string;
  actions: ToolAction[];
  suggestedFollowUps?: string[];
  source: 'offline_knowledge' | 'groq' | 'gemini';
}

interface FeatureTopic {
  keywords: string[];
  title: string;
  answer: string;
  actions: ToolAction[];
  suggestedFollowUps: string[];
}

const FEATURE_KNOWLEDGE_BASE: FeatureTopic[] = [
  // 1. PERSONAGENS BÍBLICOS & LETREIRO TV
  {
    keywords: ['personagem', 'personagens', 'conversar', 'mentor', 'jesus', 'davi', 'moisés', 'abraão', 'letreiro', 'tv', 'ticker', 'voz', 'falar', 'avatar', 'pilatos', 'herodes', 'césar', 'cesar', 'caifás', 'caifas', 'balaão', 'balaao', 'nabote', 'mefibosete', 'onésimo', 'onesimo', 'barzilai', 'bartimeu', 'resgate', 'anacronismo', 'profetas', 'patriarcas', 'reis'],
    title: 'Diálogo com Personagens Bíblicos & Blindagem Cronológica',
    answer: `O módulo **Jesus & Figuras Bíblicas** permite conversar individualmente com **197 figuras sagradas e históricas** (incluindo +50 novos patriarcas, reis, juízes e profetas, além de Jesus Cristo, Pôncio Pilatos, Herodes, César Augusto, Tibério César, Caifás, Balaão, Nabote, Mefibosete, Barzilai, Bartimeu e Onésimo).\n\n**Recursos Principais:**\n• **Fidelidade Cronológica Estrita (Anti-Anacronismo):** Personagens anteriores a Jesus (incluindo Patriarcas, Moisés, Faraó, Reis e Profetas) só falam sobre o seu próprio presente, o seu passado e profecias reveladas na sua época — nunca falam do resgate nem de ensinos futuros do Novo Testamento.\n• **Letreiro de TV Contínuo:** Corre estilo telejornal e pausa ao passar o rato.\n• **Voz Personalizada & Microfone:** Perguntas por voz e leitura em voz alta.`,
    actions: [
      { label: 'Jesus & Figuras Bíblicas', tab: 'personas', icon: 'MessageSquare', description: 'Abrir o chat de diálogos e o letreiro de TV' },
      { label: 'Ver Enciclopédia Biográfica', tab: 'characters', icon: 'Users', description: 'Consultar fichas históricas de todos os personagens' }
    ],
    suggestedFollowUps: [
      'Quais novas personagens foram adicionadas (César, Pilatos, Caifás)?',
      'Como funciona a proteção cronológica contra anacronismos?',
      'Como funciona a pausa ao passar o rato no letreiro?'
    ]
  },

  // 2. LETREIRO DE TELEVISÃO
  {
    keywords: ['letreiro', 'televisão', 'correr', 'ticker', 'tv', 'rodapé', 'pausar', 'velocidade'],
    title: 'Letreiro Contínuo de TV das Personagens',
    answer: `O letreiro superior na área de personagens é um **Letreiro Contínuo de Notícias de TV (Broadcast Ticker)**:\n\n• **Movimento Contínuo:** Desloca-se da direita para a esquerda em loop infinito.\n• **Pausa Inteligente (Hover):** Ao aproximar o ponteiro do rato de qualquer botão, ele congela imediatamente para que você clique sem precisar persegui-lo.\n• **Botão Pausar/Rodar:** Permite fixar o letreiro a qualquer instante.\n• **Modo Grade / Ver Todos:** Alterna entre a esteira em movimento e a lista estática horizontal.\n• **Todas as personagens são 100% clicáveis**, abrindo a conversa na hora.`,
    actions: [
      { label: 'Ir para o Letreiro de TV', tab: 'personas', icon: 'Tv', description: 'Experimentar o letreiro contínuo de personagens' }
    ],
    suggestedFollowUps: [
      'Como ajustar a velocidade do letreiro?',
      'Quantas personagens aparecem no letreiro?'
    ]
  },

  // 3. IA, GEMINI, GROQ & AUTO-ATUALIZAÇÃO
  {
    keywords: ['ia', 'ai', 'chave', 'api', 'gemini', 'groq', 'byok', 'descontinuada', 'descontinuado', 'atualizar', 'modelo', 'llama', 'grátis', 'inteligência artificial'],
    title: 'Configuração de IA (BYOK) e Auto-Atualização de Modelos',
    answer: `O BIBLIA ON opera no modelo **BYOK (Bring Your Own Key)**, sendo 100% seguro, gratuito e open-source:\n\n• **Google Gemini:** Aceita chaves gratuitas do Google AI Studio.\n• **Groq Cloud:** Inferência ultra-rápida (< 1s) com o modelo Llama 3.3 70B da Meta.\n• **Mecanismo de Auto-Atualização em Descontinuação:** Quando o Google ou a Groq aposentam um modelo (erro 404/410/decommissioned), o BIBLIA ON detecta automaticamente a deprecação, promove para o modelo sucessor imediato, grava a preferência no navegador e reexecuta a sua pergunta sem falhas nem telas de erro!\n• **Privacidade Total:** A sua chave fica guardada exclusivamente no seu navegador (localStorage) ou no arquivo local .env.`,
    actions: [
      { label: 'Configurar Chaves de IA', tab: 'personas', icon: 'Key', description: 'Abrir modal de IA para gerir chaves Gemini e Groq' },
      { label: 'Ver Métricas no Painel Admin', tab: 'admin', icon: 'ShieldCheck', description: 'Inspecionar status da IA e modelos ativos' }
    ],
    suggestedFollowUps: [
      'Como obter uma chave gratuita da Groq?',
      'Como obter uma chave gratuita do Google AI Studio?',
      'O que acontece quando um modelo é descontinuado?'
    ]
  },

  // 4. MICROFONE E VOZ
  {
    keywords: ['microfone', 'mic', 'falar', 'ouvir', 'áudio', 'som', 'voz', 'fala', 'reconhecimento', 'escutar'],
    title: 'Microfone e Síntese de Voz (Text-to-Speech)',
    answer: `O BIBLIA ON dispõe de suporte completo a voz em português:\n\n• **Microfone (Speech Recognition):** Presente no Diálogo com Personagens e no Chat Investigador. Clique no ícone do microfone, autorize o navegador e faça a sua pergunta falando naturalmente. O texto é transcrito em tempo real.\n• **Leitura em Voz Alta (Speech Synthesis):** Clique no botão 'Ouvir' nas respostas para escutar a resposta com modulação acústica personalizada para cada arquétipo bíblico (Solene, Profético, Patriarcal, etc.).\n• **Controlo de Velocidade:** Pode selecionar a velocidade de leitura e da digitação animada entre Solene, Natural e Rápido.`,
    actions: [
      { label: 'Testar Microfone com Personagens', tab: 'personas', icon: 'Mic', description: 'Fazer uma pergunta por voz a Jeová ou Jesus' },
      { label: 'Ir para o Motor Investigador', tab: 'chat', icon: 'Brain', description: 'Perguntar por voz sobre qualquer texto bíblico' }
    ],
    suggestedFollowUps: [
      'Qual navegador tem melhor suporte a microfone?',
      'Posso parar a voz no meio da leitura?'
    ]
  },

  // 5. LEITOR BÍBLICO E EXPLORADOR (66 LIVROS + TRADUÇÕES AUTOMÁTICAS)
  {
    keywords: ['ler', 'leitor', 'bíblia', 'biblia', 'capítulo', 'versículo', 'livro', 'gênesis', 'apocalipse', 'tnm', 'nbv', 'arc', 'nvi', 'tradução', 'traducao', 'versão', 'versao', 'explorador', 'fonte', 'coluna'],
    title: 'Bíblia Completa (66 Livros) & Troca Automática de Versões',
    answer: `A aba **Bíblia (66 Livros)** disponibiliza todos os **66 livros, 1.189 capítulos e 31.105 versículos** completos offline e online:\n\n• **Troca Automática de Versões:** O seletor alterna automaticamente o texto do capítulo entre **TNM (Estudo)**, **NBV (Nova Bíblia Viva)**, **ARC (Almeida Corrigida)** e **NVI**, estando preparado para carregar automaticamente qualquer versão futura adicionada.\n• **Colunas Independentes:** A lista dos 66 livros à esquerda fica fixa ao rolar e cada coluna rola de forma independente.\n• **Estudo Completo:** Áudio com velocidade ajustável, concordância exaustiva, notas, favoritos, marcações por cores e comparador de traduções.`,
    actions: [
      { label: 'Abrir Bíblia (66 Livros)', tab: 'explorer', icon: 'BookOpen', description: 'Ler e alternar versões nos 66 livros da Bíblia' }
    ],
    suggestedFollowUps: [
      'Quais versões da Bíblia posso alternar na leitura?',
      'Como abrir a Concordância Exaustiva?',
      'Como marcar um versículo favorito?'
    ]
  },

  // 5B. HISTORIADORES & CONCÍLIO DE NICEIA (325 EC)
  {
    keywords: ['historiador', 'historiadores', 'josefo', 'flávio', 'heródoto', 'herodoto', 'tácito', 'tacito', 'fílon', 'filon', 'eusébio', 'eusebio', 'niceia', 'concílio', 'concilio', 'constantino', 'ário', 'ario', 'atanásio', 'atanasio', 'alexandre', 'obras'],
    title: 'Historiadores Antigos (Josefo) & Concílio de Niceia (325 EC)',
    answer: `A aba **Historiadores (Josefo)** reúne testemunhas históricas extrabíblicas e o dossiê do Concílio de Niceia:\n\n• **Conversar com 5 Historiadores:** Flávio Josefo, Heródoto, Cornélio Tácito, Fílon de Alexandria e Eusébio de Cesareia, com rolagem independente e **Obras Principais clicáveis** (com resumo, relevância bíblica e botão para perguntar diretamente sobre a obra).\n• **Concílio de Niceia (325 EC):** Sub-aba exclusiva com Contexto, Protagonistas, Decisões (*homoousios*, Páscoa, 20 Cânones), Factos vs Mitos e **Diálogo Interativo** com Constantino I, Ário, Atanásio, Alexandre e Eusébio.`,
    actions: [
      { label: 'Abrir Historiadores & Niceia', tab: 'historians', icon: 'Landmark', description: 'Conversar com Josefo e explorar o Concílio de Niceia' }
    ],
    suggestedFollowUps: [
      'Com quais historiadores posso conversar?',
      'O que posso explorar na aba Concílio de Niceia?',
      'As obras de Flávio Josefo são clicáveis?'
    ]
  },

  // 5C. DESAFIOS INFINITOS, QUIZ DIFÍCIL & GERADOR DE NOVOS JOGOS
  {
    keywords: ['quiz', 'quizzes', 'jogo', 'jogos', 'desafio', 'desafios', 'infinito', 'infinitos', 'difícil', 'dificil', 'gerar', 'sequência', 'sequencia', 'ordem', 'arcade'],
    title: 'Desafios Infinitos, Quiz Difícil & Gerador de Novos Jogos',
    answer: `A aba **Desafios Infinitos** reúne quizzes sem repetição e jogos bíblicos dinâmicos:\n\n• **Desafios Infinitos Sem Repetição:** Gera perguntas inéditas continuamente a partir dos 66 livros, 115+ personagens, 23 locais e 31.105 versículos — sem nunca repetir questões já respondidas.\n• **Seletor de Dificuldade:** Escolha entre **🎲 Misto**, **📖 Normal** e **🔥 Difícil (Avançado)** (exegese, hebraico/grego, profecias, capítulo exato e cronologia).\n• **✨ Gerar Novo Jogo:** Botão que cria na hora partidas inéditas de 5 rondas em 5 mecânicas (Lacuna Sagrada, Duelo Cronológico, Verdadeiro ou Falso, Sequência Canónica e Expedição).\n• **Salão de 14 Jogos:** Inclui o novo jogo **Sequência dos Livros da Bíblia**, Super Quiz da Velocidade, Quem Sou Eu?, Construtor de Versículos e mais.`,
    actions: [
      { label: 'Abrir Desafios Infinitos', tab: 'quizzes', icon: 'Infinity', description: 'Jogar quiz sem repetição, modo difícil ou gerar novo jogo' }
    ],
    suggestedFollowUps: [
      'Como ativar o Quiz Difícil sem repetição?',
      'O que faz o botão Gerar Novo Jogo?',
      'Onde está o jogo Sequência dos Livros da Bíblia?'
    ]
  },

  // 6. MOTOR DE INVESTIGAÇÃO BÍBLICA (AIChat)
  {
    keywords: ['pesquisa', 'investigação', 'motor', 'pergunta', 'responder', 'doutrina', 'perguntar', 'dúvida', 'trindade', 'alma', 'inferno', 'morte'],
    title: 'Motor de Investigação Bíblica sobre as Escrituras',
    answer: `O **Motor de Investigação Bíblica** foi construído para responder com exatidão a qualquer dúvida das Escrituras:\n\n• **Guardrails TNM Rígidos:** Respostas alinhadas aos fatos bíblicos — Jeová é o Deus Supremo; Jesus Cristo é o Filho Primogênito e Salvador; a alma humana é mortal (Ezequiel 18:4); a morte é um estado inconsciente semelhante ao sono (Eclesiastes 9:5,10); a esperança para os justos é a ressurreição no Paraíso na Terra; e Jesus morreu numa estaca de execução/madeiro.\n• **Citações Bíblicas Precisas:** Toda resposta apresenta os livros, capítulos e versículos de apoio.\n• **Filtro de Dúvidas Complexas:** Tópicos sobre o Reino de Deus, sinais dos últimos dias, profecias de Daniel e Apocalipse.`,
    actions: [
      { label: 'Abrir Motor de Investigação', tab: 'chat', icon: 'Brain', description: 'Fazer qualquer pergunta sobre o texto sagrado' }
    ],
    suggestedFollowUps: [
      'O que a Bíblia ensina sobre a condição dos mortos?',
      'Qual a diferença entre a alma e o espírito segundo a Bíblia?'
    ]
  },

  // 7. O CODEX VIVO & HIPERGRAFO DA HARMONIA
  {
    keywords: ['codex', 'vivo', 'hipergrafo', 'harmonia', 'manuscrito', 'manuscritos', 'mar morto', 'alepo', 'leningrado', 'sinaítico', 'vaticano', 'chave de ouro'],
    title: 'O Codex Vivo & Hipergrafo da Harmonia Bíblica',
    answer: `O **Codex Vivo** é a joia de erudição bíblica da plataforma:\n\n• **Hipergrafo da Harmonia:** Mapeamento interativo de mais de 63.000 conexões textuais entre o Antigo e o Novo Testamento.\n• **Manuscritos Antigos em Alta Resolução:** Exame de códices reais, incluindo o Grande Rolo de Isaías do Mar Morto (1QIsaᵃ), o Códice de Alepo (século X), o Códice de Leningrado (1008 d.C.), o Códice Vaticano (século IV) e o Códice Sinaítico.\n• **Fidelidade Textual:** Demonstra como o texto sagrado foi preservado milagrosamente sem adulterações fundamentais através dos séculos.`,
    actions: [
      { label: 'Abrir O Codex Vivo 👑', tab: 'codex', icon: 'Sparkles', description: 'Explorar manuscritos antigos e o hipergrafo' }
    ],
    suggestedFollowUps: [
      'Quais manuscritos antigos estão catalogados?',
      'O que provam os Rolos do Mar Morto sobre a Bíblia?'
    ]
  },

  // 8. PAINEL ADMIN & MÉTRICAS
  {
    keywords: ['admin', 'painel', 'métrica', 'métricas', 'contador', 'visitas', 'quantos', 'utilizadores', 'usuários', 'auditor', 'auditoria', 'logs', 'desempenho', 'administrador', 'pwa status'],
    title: 'Painel Admin, Contador Global & Auditoria em Tempo Real',
    answer: `O **Painel Admin** (acessível clicando **5 vezes no logótipo** do BIBLIA ON) reúne telemetria, contador global de acessos e auditoria:\n\n• **Contador Global de Acessos:** Mostra **Visitas Totais** e **Visitas Hoje (Global)** contabilizadas em todos os dispositivos e países, além do botão **Atualizar** em tempo real.\n• **Métricas Locais:** Sessões ativas, capítulos lidos, diálogos bíblicos e distribuição de dispositivos.\n• **Auditor de Conformidade:** Verifica continuamente os guardrails doutrinais (TNM, Cânon de 66 livros e proteção anti-anacronismo).\n• **Monitorização de PWA e Cache:** Status do Service Worker, IndexedDB e backups.`,
    actions: [
      { label: 'Abrir Painel Admin Completo', tab: 'admin', icon: 'ShieldCheck', description: 'Consultar contador global, métricas e auditoria' }
    ],
    suggestedFollowUps: [
      'O que mede o Auditor de Conformidade Doutrinária?',
      'Como ver o histórico de atualizações de IA?'
    ]
  },

  // 9. PWA E FUNCIONAMENTO OFFLINE
  {
    keywords: ['offline', 'pwa', 'instalar', 'celular', 'telemóvel', 'computador', 'sem internet', 'rede', 'service worker', 'cache', 'indexeddb'],
    title: 'Sistema PWA e Funcionamento 100% Offline',
    answer: `O BIBLIA ON foi desenhado com arquitetura **Offline-First** via Progressive Web App (PWA):\n\n• **Instalação Direta:** Pode ser instalado no telemóvel (Android / iOS) ou no computador (Chrome / Edge) como um aplicativo nativo.\n• **Sem Dependência de Internet:** Uma vez aberto, os 66 livros da Bíblia, os 197 personagens, a enciclopédia, o Laboratório Vivo, os mapas, o dicionário e o motor de respostas locais continuam 100% funcionais no meio do mar, no deserto ou em modo de voo.\n• **IndexedDB Seguro:** Todo o histórico de mensagens, notas e preferências é armazenado localmente no dispositivo do usuário com total privacidade.`,
    actions: [
      { label: 'Ver Status Offline no Admin', tab: 'admin', icon: 'Download', description: 'Conferir status do Service Worker e do cache' }
    ],
    suggestedFollowUps: [
      'Como instalar o BIBLIA ON no meu telemóvel?',
      'O que funciona se eu estiver sem internet?'
    ]
  },

  // 10. RECURSOS ADICIONAIS: ÁRVORE GENEALÓGICA, MAPAS, CRONOLOGIA, LÉXICO
  {
    keywords: ['recursos', 'genealogia', 'árvore', 'léxico', 'grego', 'hebraico', 'mapas', 'atlas', 'cronologia', 'profecias', 'tutor', 'quiz', 'comparador'],
    title: 'Recursos Avançados e Ferramentas Auxiliares',
    answer: `O BIBLIA ON dispõe de um ecossistema completo de ferramentas auxiliares:\n\n• **Árvore Genealógica:** Linhagem messiânica de Adão a Jesus Cristo.\n• **Léxico Original:** Definições em Hebraico, Aramaico e Grego Koiné com números Strong.\n• **Atlas & Linha do Tempo:** Mapas dos tempos bíblicos, rota do Êxodo e cronologia histórica de 4026 a.C. até 100 d.C.\n• **Comparador de Traduções:** Compare versículos lado a lado.\n• **Laboratório de Profecias:** Mapeamento de profecias messiânicas e cumprimentos históricos.\n• **Professor Adaptativo & Tutor:** Ensino pedagógico em 3 níveis e exercícios adaptativos.\n• **Quizzes:** Testes bíblicos gamificados para autoavaliação.`,
    actions: [
      { label: 'Ver Árvore Genealógica', tab: 'genealogy', icon: 'GitBranch' },
      { label: 'Abrir Atlas Bíblico', tab: 'atlas', icon: 'MapPin' },
      { label: 'Consultar Léxico Grego/Hebraico', tab: 'lexicon', icon: 'Languages' },
      { label: 'Comparar Traduções', tab: 'compare', icon: 'Columns' }
    ],
    suggestedFollowUps: [
      'Como usar a Árvore Genealógica?',
      'Como comparar duas versões bíblicas?'
    ]
  },

  // 11. LABORATÓRIO VIVO (TRIBUNAL, EDIÇÃO DO ANO, SIMULADOR E SE, JORNADAS)
  {
    keywords: ['laboratório', 'laboratorio', 'tribunal', 'julgamento', 'veredicto', 'edição do ano', 'edicao do ano', 'simulador', 'e se', 'jornada', 'jornadas', 'rota', 'êxodo', 'impensável', 'impensavel'],
    title: 'Laboratório Vivo: Tribunal, Edição do Ano, "E Se...?" & Jornadas',
    answer: `O **Laboratório Vivo** reúne 4 experiências interativas exclusivas:\n\n• **⚖️ Tribunal Bíblico Interativo:** Interrogue testemunhas frente a frente (Jesus diante de Pilatos e Caifás, Nabote vs. Acabe, Salomão, Paulo diante de Agripa), examine as leis da época e dê o seu veredicto.\n• **🕰️ Edição Histórica do Ano:** Escolha um ano (1000 a.C., 740 a.C., 607 a.C., 539 a.C., 33 d.C., 56 d.C.) e veja governantes, profetas vivos, livros escritos e manchetes em sincronia.\n• **🧬 Simulador "E Se...?":** Teste decisões alternativas (Roboão, Jonas, Acaz, Zedequias, Ester) e compare com o registo bíblico real.\n• **🧭 Jornadas Bíblicas:** Percorra passo a passo as rotas do Êxodo, de Davi, de Paulo e da semana final de Jesus com leitura bíblica direta e entrevista dos protagonistas.`,
    actions: [
      { label: 'Abrir Laboratório Vivo', tab: 'lab', icon: 'Scale', description: 'Explorar Tribunal, Edição do Ano, Simulador E Se e Jornadas' }
    ],
    suggestedFollowUps: [
      'Quais julgamentos posso explorar no Tribunal Bíblico?',
      'Como funcionam as Jornadas Bíblicas passo a passo?'
    ]
  },

  // 12. OFENSIVA DIÁRIA, ÁUDIO CONTÍNUO & CARTÕES WHATSAPP 1-CLIQUE
  {
    keywords: ['ofensiva', 'streak', 'missão', 'missao', 'diária', 'diaria', 'áudio contínuo', 'audio continuo', 'podcast', 'história', 'whatsapp', 'status', 'cartão', 'cartao', 'partilhar', 'compartilhar'],
    title: 'Ofensiva Diária, Áudio Contínuo & Cartões WhatsApp (1 Clique)',
    answer: `Recursos criados para tornar o estudo bíblico diário mais envolvente:\n\n• **🔥 Ofensiva Diária & Missão de Hoje (3 min):** Na página inicial, complete diariamente a leitura sugerida, 1 pergunta no Quiz e a conversa com o Personagem do Dia para manter o seu contador de dias seguidos.\n• **🎧 Áudio Contínuo & História Narrada:** Na Bíblia (66 Livros), ative **🎧 Contínuo** para avançar automaticamente para o capítulo seguinte ao terminar; nos personagens, clique em **História** para ouvir a biografia narrada.\n• **📲 Cartões WhatsApp / Status (1 Clique):** Gere imagens artísticas de versículos e partilhe diretamente para o WhatsApp ou Status com 1 clique.`,
    actions: [
      { label: 'Ver Missão de Hoje no Início', tab: 'home', icon: 'Sparkles' },
      { label: 'Ouvir Bíblia em Modo Contínuo', tab: 'explorer', icon: 'BookOpen' }
    ],
    suggestedFollowUps: [
      'Como funciona a Ofensiva Diária (Streak)?',
      'Como ativar o Áudio Contínuo na Bíblia?'
    ]
  },

  // =========================================================================
  // DOMÍNIO BÍBLICO PROFUNDO (HARMÓNICO COM AS ESCRITURAS — SÓ A PALAVRA DE DEUS)
  // =========================================================================

  // 13. JEOVÁ DEUS, NOME SAGRADO & PROPÓSITO PARA A TERRA
  {
    keywords: ['jeová', 'jeova', 'nome de deus', 'yhwh', 'javé', 'criador', 'propósito', 'proposito', 'paraíso', 'paraiso', 'terra'],
    title: 'O Nome de Deus (Jeová) e o Seu Propósito Para a Terra',
    answer: `A Palavra de Deus revela claramente quem é o Criador e qual é o Seu propósito original:\n\n• **O Nome Pessoal de Deus:** O Criador tem um nome distinto — **Jeová** (YHWH) — que aparece cerca de 7.000 vezes nos manuscritos originais das Escrituras Hebraicas (**Salmos 83:18; Êxodo 3:15; Isaías 42:8**).\n• **Propósito Eterno Para a Terra:** Deus não criou a terra em vão, mas formou-a para ser habitada para sempre por humanos justos em paz (**Isaías 45:18; Salmos 37:10-11, 29; Mateus 5:5**).\n• **Qualidades Principais:** Jeová é um Deus de amor, justiça, sabedoria e poder, que ouve orações sinceras e deseja que O conheçamos pessoalmente (**1 João 4:8; Salmos 65:2**).`,
    actions: [
      { label: 'Ler Salmos 83 e 37 na Bíblia', tab: 'explorer', context: { bookId: 'psa', chapter: 37 }, icon: 'BookOpen' },
      { label: 'Conversar com Jesus Cristo', tab: 'personas', context: { personaId: 'jesus_cristo' }, icon: 'MessageSquare' }
    ],
    suggestedFollowUps: [
      'Qual é a relação entre Jeová e Jesus Cristo segundo a Bíblia?',
      'O que a Bíblia ensina sobre o Reino de Deus e o futuro da terra?'
    ]
  },

  // 14. JESUS CRISTO, FILHO PRIMOGÉNITO, RESGATE & MADEIRO (SEM TRINDADE)
  {
    keywords: ['trindade', 'filho de deus', 'primogênito', 'primogenito', 'madeiro', 'cruz', 'stauros', 'resgate', 'mediador', 'pai é maior'],
    title: 'Jesus Cristo: Filho Primogénito, Resgate e Morte num Madeiro',
    answer: `As Escrituras ensinam com clareza a verdadeira identidade e obra de Cristo:\n\n• **Filho Primogénito, Não Parte de uma Trindade:** Jesus é "o primogénito de toda a criação" e "a Testemunha Fiel e Verdadeira" de Deus (**Colossenses 1:15; Apocalipse 1:5; 3:14**). Ele próprio declarou: *"O Pai é maior do que eu"* e que conhecer o único Deus verdadeiro (o Pai) e a quem Ele enviou significa vida eterna (**João 14:28; 17:3; 1 Coríntios 11:3; 15:27-28**).\n• **O Resgate Perfeito:** Como homem perfeito, Jesus deu a sua vida como resgate correspondente pelo que Adão perdeu (**Mateus 20:28; 1 Timóteo 2:5-6**).\n• **Morte num Madeiro (Estaca):** O texto grego usa *staurós* e *xýlon* (madeiro/estaca vertical simples), em harmonia com a Lei Mosaica sobre quem era pendurado num madeiro (**Deuteronômio 21:22-23; Gálatas 3:13; Atos 5:30; 1 Pedro 2:24**), sem origem pagã em cruzes de duas hastes.`,
    actions: [
      { label: 'Perguntar a Jesus Cristo', tab: 'personas', context: { personaId: 'jesus_cristo' }, icon: 'MessageSquare' },
      { label: 'Ver Concílio de Niceia (325 EC)', tab: 'historians', icon: 'Landmark' }
    ],
    suggestedFollowUps: [
      'Como identificar quem segue a Cristo nos últimos dias (Isaías 2:2-4)?',
      'O que aconteceu no Concílio de Niceia em 325 EC?'
    ]
  },

  // 15. REINO DE DEUS, ÚLTIMOS DIAS & IDENTIFICAÇÃO DA ADORAÇÃO VERDADEIRA
  {
    keywords: ['reino de deus', 'últimos dias', 'ultimos dias', 'religião verdadeira', 'religiao verdadeira', 'isaías 2', 'isaias 2', 'mateus 24', 'armagedom', 'guerra', 'pregação', 'pregacao'],
    title: 'O Reino de Deus, os Últimos Dias e os Sinais da Adoração Pura',
    answer: `A Palavra de Deus fornece pistas claras sobre o Reino e como identificar os verdadeiros seguidores de Cristo:\n\n• **Um Governo Real:** O Reino de Deus esmiuçará todos os governos humanos e permanecerá para sempre (**Daniel 2:44; Mateus 6:9-10**).\n• **Pistas nos Últimos Dias:**\n  1. **Paz e Recusa da Guerra:** Um povo instruído por Jeová transforma espadas em relhas de arado e não aprende mais a guerrear (**Isaías 2:2-4**).\n  2. **Pregação Mundial:** As boas novas do Reino são pregadas em toda a terra habitada antes de vir o fim (**Mateus 24:14**).\n  3. **Amor Genuíno e Alimento Espiritual no Tempo Certo:** Distinguem-se pelo amor entre si e pela provisão fiel da Palavra de Deus (**João 13:35; Mateus 24:45; Atos 15:17; Malaquias 4:1-5**).`,
    actions: [
      { label: 'Ler Isaías 2 e Mateus 24', tab: 'explorer', context: { bookId: 'isa', chapter: 2 }, icon: 'BookOpen' },
      { label: 'Laboratório de Profecias', tab: 'prophecies', icon: 'Sparkles' }
    ],
    suggestedFollowUps: [
      'O que diz o livro de Apocalipse sobre Babilónia a Grande e o Novo Mundo?',
      'Qual é o estado dos mortos segundo a Bíblia?'
    ]
  },

  // 16. ALMA, MORTE, SEOL/HADES & RESSURREIÇÃO
  {
    keywords: ['alma', 'morte', 'mortos', 'inferno', 'seol', 'hades', 'geena', 'ressurreição', 'ressurreicao', 'imortal', 'espírito', 'espirito'],
    title: 'O Que a Bíblia Ensina Sobre a Alma, a Morte e a Ressurreição',
    answer: `A Bíblia responde diretamente sobre o que acontece na morte sem contradições:\n\n• **A Alma é Mortal:** O termo hebraico *néfesh* e o grego *psykhé* designam a própria pessoa ou vida — *"a alma que pecar, essa morrerá"* (**Ezequiel 18:4; Gênesis 2:7**).\n• **Estado dos Mortos:** Os mortos estão inconscientes, como num sono profundo, sem consciência, dor nem pensamento (**Eclesiastes 9:5, 10; Salmos 146:4; João 11:11-14**). *Seol* e *Hades* significam a sepultura comum da humanidade, não um lugar de tormento eterno.\n• **Esperança Segura:** Haverá uma ressurreição tanto de justos como de injustos (**João 5:28-29; Atos 24:15; Apocalipse 21:3-4**).`,
    actions: [
      { label: 'Conversar com Lázaro de Betânia', tab: 'personas', context: { personaId: 'lazaro_betania' }, icon: 'MessageSquare' },
      { label: 'Ler Eclesiastes 9 e João 11', tab: 'explorer', context: { bookId: 'ecc', chapter: 9 }, icon: 'BookOpen' }
    ],
    suggestedFollowUps: [
      'O que significa "a morte não existirá mais" em Apocalipse 21:4?',
      'Qual é a diferença entre Hades e Geena nas Escrituras?'
    ]
  },

  // 17. APOCALIPSE (REVELAÇÃO): SELOS, GRANDE MULTIDÃO, BABILÓNIA A GRANDE, MILÉNIO
  {
    keywords: ['apocalipse', 'revelação', 'revelacao', 'babilónia', 'babilonia', 'grande multidão', 'grande multidao', '144.000', '144000', 'fera', 'cavaleiros', 'milênio', 'milenio', 'novo mundo'],
    title: 'Visões de Apocalipse (Revelação) Explicadas Pela Própria Bíblia',
    answer: `O livro de Apocalipse foi dado por Deus a Jesus Cristo em sinais simbólicos cuja chave está nas próprias Escrituras (**Apocalipse 1:1, 5**):\n\n• **Guerra nos Céus e os Cavaleiros:** Cristo entronizado expulsa Satanás e os seus demónios para a vizinhança da terra, explicando as aflições dos últimos dias (**Apocalipse 12:7-12; 6:1-8**).\n• **Os 144.000 e a Grande Multidão:** Um rebanho pequeno reina com Cristo nos céus (**Apocalipse 14:1-4; Lucas 12:32**), enquanto uma *"grande multidão, que nenhum homem podia contar"*, de todas as nações, sobrevive à grande tribulação para viver em adoração pura (**Apocalipse 7:9-17**).\n• **Babilónia a Grande:** O império mundial da religião falsa, embriagado com o sangue dos santos e distinto dos poderes políticos; Deus ordena: *"Saí dela, povo meu"* (**Apocalipse 17:1-18; 18:4**).\n• **Reinado Milenar & Paraíso:** Cristo remove toda a oposição, prende Satanás e enxuga toda lágrima — *"a morte não existirá mais"* (**Apocalipse 20:1-6; 21:1-5**).`,
    actions: [
      { label: 'Ler Apocalipse na Bíblia', tab: 'explorer', context: { bookId: 'rev', chapter: 21 }, icon: 'BookOpen' },
      { label: 'Conversar com Apóstolo João', tab: 'personas', context: { personaId: 'joao_apostolo' }, icon: 'MessageSquare' }
    ],
    suggestedFollowUps: [
      'Quem é Babilónia a Grande em Apocalipse 17 e 18?',
      'O que promete Apocalipse 21:3-5 para a humanidade?'
    ]
  },

  // 18. HISTÓRIA DAS RELIGIÕES, IDOLATRIA & ORIGEM DE TRADIÇÕES
  {
    keywords: ['religiões', 'religioes', 'pagã', 'paga', 'paganismo', 'idolatria', 'imagens', 'babilônia antiga', 'apostasia', 'história da igreja', 'origem'],
    title: 'A Busca de Deus na História vs. A Adoração Pura Bíblica',
    answer: `A história antiga confirma o que as Escrituras advertiram sobre o afastamento da adoração pura:\n\n• **Origem Antiga dos Mitos:** Após Babel, conceitos como tríades de deuses, culto à fertilidade, astrologia e a imortalidade inerente da alma espalharam-se das religiões babilónicas e egípcias para a Grécia e Roma — contrastando com a adoração exclusiva ao único Criador (**Gênesis 11:1-9; Deuteronômio 6:4; Isaías 47:12-15**).\n• **Afastamento Pós-Apostólico:** Os apóstolos avisaram que após a sua partida surgiriam homens a falar coisas deturpadas para atrair discípulos (**Atos 20:29-30; 2 Tessalonicenses 2:3-7**), culminando em fusões com filosofia grega e política imperial como em Niceia (325 EC).\n• **Retorno às Escrituras:** Jesus ensinou que os verdadeiros adoradores adoram o Pai *"em espírito e verdade"*, sem imagens nem tradições humanas que invalidem a Palavra de Deus (**João 4:23-24; Marcos 7:7-9; Êxodo 20:4-5**).`,
    actions: [
      { label: 'Explorar Concílio de Niceia (325 EC)', tab: 'historians', icon: 'Landmark' },
      { label: 'Consultar Historiadores Antigos', tab: 'historians', icon: 'BookOpen' }
    ],
    suggestedFollowUps: [
      'O que Jesus disse sobre adorar "em espírito e verdade"?',
      'Como o Concílio de Niceia afetou a doutrina cristã?'
    ]
  }
];

class ToolExpertService {
  /**
   * Responde dúvidas sobre as funcionalidades da ferramenta
   */
  public async answerQuestion(query: string): Promise<ToolExpertResponse> {
    const cleanQuery = query.toLowerCase().trim();

    // Garante acesso aos 66 livros da Bíblia para citar versículos reais
    await ensureFullBibleLoaded().catch(() => false);
    const relevantVerses = searchRelevantVersesForQuery(query, 4);

    // 1. Tenta resposta especializada com base de conhecimento local instantânea (ferramenta + domínio bíblico)
    const match = this.findBestLocalMatch(cleanQuery);

    const versesBlock =
      relevantVerses.length > 0
        ? `\n\n**Textos Bíblicos Relacionados (Palavra de Deus):**\n${relevantVerses
            .map(v => `• **${v.reference}:** "${v.text}"`)
            .join('\n')}`
        : '';

    const combinedContext = `${match ? match.answer : ''}${versesBlock}`.trim();

    // Se estiver online, prioriza resposta inteligente via IA Online (Groq / Gemini)
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

    if (isOnline) {
      try {
        const onlineResult = await this.callOnlineToolExpert(query, combinedContext);
        if (onlineResult && onlineResult.answer) {
          return {
            answer: onlineResult.answer,
            actions: match ? match.actions : this.getDefaultActions(),
            suggestedFollowUps: match ? match.suggestedFollowUps : this.getDefaultFollowUps(),
            source: onlineResult.source
          };
        }
      } catch (err) {
        console.warn('[ToolExpert] Fallback para base local após erro de rede:', err);
      }
    }

    if (match) {
      return {
        answer: `${match.answer}${versesBlock}`,
        actions: match.actions,
        suggestedFollowUps: match.suggestedFollowUps,
        source: 'offline_knowledge'
      };
    }

    if (relevantVerses.length > 0) {
      return {
        answer: `Com base diretamente na **Palavra de Deus (66 Livros)**, eis passagens que respondem à sua pesquisa:${versesBlock}\n\nPosso aprofundar qualquer um destes textos ou abrir o capítulo completo na Bíblia.`,
        actions: this.getDefaultActions(),
        suggestedFollowUps: this.getDefaultFollowUps(),
        source: 'offline_knowledge'
      };
    }

    // Resposta padrão caso nenhuma palavra-chave case e IA offline
    return {
      answer: `Sou o **Guia Especialista do BIBLIA ON**, atualizado com toda a composição atual da plataforma!\n\n**Áreas que posso explicar detalhadamente:**\n• **Bíblia (66 Livros):** Todos os 1.189 capítulos e 31.105 versículos com troca automática entre **TNM, NBV, ARC e NVI**, coluna esquerda fixa e rolagem independente;\n• **Jesus & Figuras Bíblicas:** Diálogo individual com **197 personagens** (incluindo a nova expansão de +50 patriarcas, reis, juízes e profetas, além de César Augusto, Tibério, Pilatos, Herodes, Caifás, Balaão, Nabote, Mefibosete, Barzilai, Bartimeu e Onésimo) com proteção cronológica estrita;\n• **Historiadores & Niceia (325 EC):** Conversa com Josefo, Heródoto, Tácito, Fílon e Eusébio, obras clicáveis e sala de diálogo com todos os protagonistas do Concílio de Niceia;\n• **Laboratório Vivo (Novo!):** **Tribunal Bíblico Interativo** (interrogatório e veredicto), **Edição Histórica do Ano** (sincronia de reis, profetas e livros), **Simulador "E Se...?"** e **Jornadas Bíblicas** (rotas passo a passo);\n• **Ofensiva Diária, Áudio Contínuo & Cartões WhatsApp:** Missão diária de 3 minutos, leitura contínua entre capítulos, história narrada dos personagens e partilha em 1 clique;\n• **Desafios Infinitos & Jogos:** Quiz sem repetição (Misto, Normal e 🔥 Difícil), botão **✨ Gerar Novo Jogo** e 14 jogos no salão (incluindo Sequência dos Livros da Bíblia);\n• **Contador Ao Vivo & Painel Admin:** Contador em tempo real de leitores online agora e leitores diferentes, PWA offline e chaves de IA.`,
      actions: this.getDefaultActions(),
      suggestedFollowUps: [
        'Como funciona o Laboratório Vivo (Tribunal, Edição do Ano, E Se e Jornadas)?',
        'Como funciona a Ofensiva Diária, o Áudio Contínuo e os Cartões WhatsApp?',
        'Como conversar com Josefo e os protagonistas de Niceia?',
        'Como funciona o Quiz Difícil e o botão Gerar Novo Jogo?'
      ],
      source: 'offline_knowledge'
    };
  }

  private findBestLocalMatch(query: string): FeatureTopic | null {
    let bestTopic: FeatureTopic | null = null;
    let maxScore = 0;

    for (const topic of FEATURE_KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of topic.keywords) {
        if (query.includes(kw)) {
          score += kw.length > 4 ? 3 : 1;
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestTopic = topic;
      }
    }

    return maxScore >= 2 ? bestTopic : null;
  }

  private async callOnlineToolExpert(userPrompt: string, baseContext: string): Promise<{ answer: string; source: 'groq' | 'gemini' } | null> {
    const groqKey = personaAIService.getEffectiveApiKey('groq');
    const geminiKey = personaAIService.getEffectiveApiKey('gemini');

    const systemPrompt = `Você é o "Especialista do BIBLIA ON", um assistente com profundo domínio das Escrituras Sagradas (66 Livros), lexicografia hebraica/grega, história das religiões, cronologia bíblica e profecias (incluindo Apocalipse/Revelação), além de guia completo da plataforma BIBLIA ON.
Responda diretamente à pergunta ou comentário do usuário:
"${userPrompt}"

PRINCÍPIOS DE DOMÍNIO BÍBLICO E HARMONIA ESCRITURÍSTICA (SIGA RIGOROSAMENTE):
1. A SUA ÚNICA AUTORIDADE CITADA É A PALAVRA DE DEUS (a Bíblia Sagrada, os 66 livros canónicos). Nunca mencione nomes de livros ou publicações modernas de apoio por título — cite apenas a Bíblia e os factos históricos reconhecidos.
2. Mantenha total harmonia com estes fundamentos bíblicos:
   - Deus tem um nome pessoal, Jeová (Salmos 83:18; Êxodo 3:15), e formou a terra para ser habitada para sempre em justiça (Isaías 45:18; Salmos 37:10-11, 29).
   - Jesus Cristo é o Filho Primogénito de Deus e Testemunha Fiel e Verdadeira (Colossenses 1:15; Apocalipse 1:5; 3:14; João 14:28 — "O Pai é maior do que eu"), não faz parte de uma trindade pós-apostólica, deu a vida como resgate correspondente (Mateus 20:28) e morreu num madeiro/estaca segundo a Lei Mosaica (Deuteronômio 21:22-23; Gálatas 3:13; Atos 5:30), nunca numa cruz pagã.
   - A alma (*néfesh*/*psykhé*) é mortal (Ezequiel 18:4); os mortos estão inconscientes como num sono (Eclesiastes 9:5, 10; João 11:11-14); *Seol*/*Hades* é a sepultura comum, e a esperança segura é a ressurreição (João 5:28-29; Atos 24:15).
   - O Reino de Deus é um governo real (Daniel 2:44; Mateus 6:9-10). Nos últimos dias, os verdadeiros seguidores distinguem-se por transformar armas em instrumentos de paz e não fazer guerra (Isaías 2:2-4), pela pregação mundial das boas novas (Mateus 24:14, 45) e pelo amor verdadeiro (João 13:35).
   - Em Apocalipse/Revelação, compare Escritura com Escritura: os 144.000 reinam com Cristo, a grande multidão sobrevive à tribulação (Apocalipse 7:9-17), Babilónia a Grande simboliza o império mundial da religião falsa (Apocalipse 17–18), e Deus eliminará a morte e o sofrimento (Apocalipse 21:3-5).
   - Na história das religiões, tradições como imagens, tríades e a imortalidade inerente da alma têm raízes antigas extrabíblicas e desvios pós-apostólicos (como Niceia em 325 EC), distintos da adoração "em espírito e verdade" (João 4:23-24).
3. Cite sempre referências bíblicas precisas (Livro Capítulo:Versículo) ao responder dúvidas doutrinais, históricas ou proféticas.

COMPOSIÇÃO ATUAL DO BIBLIA ON (use sempre estes dados atualizados quando a pergunta for sobre a plataforma):
- Bíblia (66 Livros): 66 livros completos, 1.189 capítulos e 31.105 versículos offline/online, com troca automática e extensível de traduções (TNM, NBV, ARC, NVI), coluna esquerda fixa e rolagem independente.
- Jesus & Figuras Bíblicas: 197 personagens (incluindo +50 novos patriarcas, reis, juízes e profetas, além de Jesus Cristo, Pôncio Pilatos, Herodes, César Augusto, Tibério César, Caifás, Simão de Cirene, Bartimeu, Onésimo, Balaão, Nabote, Mefibosete e Barzilai), com Letreiro de TV e regra estrita anti-anacronismo (personagens anteriores a Jesus nunca falam do resgate nem de ensinos futuros; sem aba Mesa Redonda).
- Historiadores (Josefo) & Concílio de Niceia (325 EC): Conversa com Flávio Josefo, Heródoto, Cornélio Tácito, Fílon de Alexandria e Eusébio de Cesareia, obras principais clicáveis com resumo, e sub-aba do Concílio de Niceia (325 EC) com diálogo interativo com Constantino I, Ário, Atanásio, Alexandre e Eusébio.
- Laboratório Vivo: 1) Tribunal Bíblico Interativo (interrogar testemunhas e dar veredicto), 2) Edição Histórica do Ano (sincronia de reis, profetas vivos e livros bíblicos por ano), 3) Simulador "E Se...?" (decisões alternativas comparadas com o registo bíblico real), 4) Jornadas Bíblicas (rotas reais do Êxodo, Davi, Paulo e Jesus passo a passo com leitura direta e entrevista).
- Ofensiva Diária, Áudio Contínuo & Cartões 1-Clique: Missão diária (leitura + quiz + personagem do dia) com streak, modo áudio contínuo entre capítulos na Bíblia, narração da história do personagem e partilha de cartão no WhatsApp/Status em 1 clique.
- Desafios Infinitos & Salão de Jogos: Quiz infinito sem repetição (modos Misto, Normal e 🔥 Difícil), botão ✨ Gerar Novo Jogo (5 mecânicas procedurais) e 14 jogos no salão (incluindo Sequência dos Livros da Bíblia).
- O Codex Vivo: Hipergrafo da Harmonia (63.000+ conexões) e manuscritos antigos.
- Contador Ao Vivo & Painel Admin (5 cliques no logo): Contador em tempo real de pessoas online agora e leitores diferentes, auditoria TNM, status PWA offline e configuração de chaves Gemini/Groq (BYOK).

DIRETRIZES DE RESPOSTA:
1. Se a pergunta for sobre funcionalidades ou atalhos da ferramenta, explique detalhadamente onde encontrar e como usar no BIBLIA ON.
2. Se a pergunta for lúdica, reflexiva ou criativa, responda em primeira pessoa com bom humor, sabedoria e inteligência, relacionando com os recursos reais da plataforma.
3. Mantenha um tom caloroso, educado e estruturado (use negrito e listas quando apropriado).
${baseContext ? `\nContexto auxiliar da ferramenta:\n${baseContext}` : ''}`;

    // 1. Prioridade máxima: Groq Cloud (Llama 3.3 70B)
    if (groqKey && groqKey.startsWith('gsk_')) {
      try {
        let activeModel = aiModelLifecycleService.getActiveGroqModel();
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${groqKey}`
          },
          signal: AbortSignal.timeout(15000),
          body: JSON.stringify({
            model: activeModel,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            temperature: 0.3,
            max_tokens: 1800
          })
        });

        if (res.ok) {
          const data = await res.json();
          const content = data.choices?.[0]?.message?.content;
          if (content) {
            return { answer: content, source: 'groq' };
          }
        } else {
          const errText = await res.text();
          console.warn('[ToolExpert] Groq status:', res.status, errText);
          if (aiModelLifecycleService.isDeprecationError(res.status, errText)) {
            const upgraded = await aiModelLifecycleService.upgradeGroqModel(activeModel, 'Modelo Groq descontinuado', groqKey);
            if (upgraded) {
              const retryRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${groqKey}`
                },
                body: JSON.stringify({
                  model: upgraded,
                  messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: userPrompt }
                  ],
                  temperature: 0.3,
                  max_tokens: 1800
                })
              });
              if (retryRes.ok) {
                const retryData = await retryRes.json();
                const retryContent = retryData.choices?.[0]?.message?.content;
                if (retryContent) return { answer: retryContent, source: 'groq' };
              }
            }
          }
        }
      } catch (err) {
        console.warn('[ToolExpert] Erro na conexão com Groq:', err);
      }
    }

    // 2. Fallback: Google Gemini
    if (geminiKey && geminiKey.length > 10) {
      try {
        let activeModel = aiModelLifecycleService.getActiveGeminiModel();
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${geminiKey}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemPrompt}\n\nPergunta do usuário: ${userPrompt}` }]
              }
            ],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 800
            }
          })
        });

        if (res.ok) {
          const data = await res.json();
          const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (content) return { answer: content, source: 'gemini' };
        } else {
          console.warn('[ToolExpert] Gemini status:', res.status);
        }
      } catch (err) {
        console.warn('[ToolExpert] Erro na conexão com Gemini:', err);
      }
    }

    return null;
  }

  private getDefaultActions(): ToolAction[] {
    return [
      { label: 'Laboratório Vivo', tab: 'lab', icon: 'Scale' },
      { label: 'Jesus & Figuras (197)', tab: 'personas', icon: 'MessageSquare' },
      { label: 'Bíblia (66 Livros)', tab: 'explorer', icon: 'BookOpen' },
      { label: 'Historiadores & Niceia', tab: 'historians', icon: 'Landmark' },
      { label: 'Desafios Infinitos', tab: 'quizzes', icon: 'Infinity' }
    ];
  }

  private getDefaultFollowUps(): string[] {
    return [
      'O que posso fazer no Laboratório Vivo (Tribunal, Edição do Ano, E Se, Jornadas)?',
      'Como funciona a Ofensiva Diária, o Áudio Contínuo e os Cartões WhatsApp?',
      'Como conversar com Josefo e os protagonistas de Niceia?',
      'Como alternar versões na Bíblia (TNM, NBV, ARC, NVI)?'
    ];
  }
}

export const toolExpertService = new ToolExpertService();
