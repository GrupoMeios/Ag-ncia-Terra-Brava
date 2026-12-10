export type TerrainCategory =
  | 'todos'
  | 'montanha'
  | 'deserto'
  | 'vulcoes'
  | 'arquipelagos';

export type DifficultyLevel = 'Moderado' | 'Desafiador' | 'Extremo';

export interface ExpeditionItineraryDay {
  dayRange: string;
  title: string;
  summary: string;
}

export interface Expedition {
  id: string;
  title: string;
  region: string;
  country: string;
  category: Exclude<TerrainCategory, 'todos'>;
  categoryLabel: string;
  difficulty: DifficultyLevel;
  durationDays: number;
  maxGroupSize: number;
  maxAltitudeMeters: number;
  coordinates: string;
  nextDeparture: string;
  priceBrl: number;
  featuredSpan?: boolean;
  imageUrl?: string;
  imageAlt: string;
  shortDescription: string;
  fullNarrative: string;
  highlights: string[];
  included: string[];
  elevationProfile: number[];
  itinerary: ExpeditionItineraryDay[];
}

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_patagonia_expedition_1796942384778.jpg',
  alt: 'Montanhistas em crista basáltica observando picos graníticos e fiordes glaciais na Patagônia ao entardecer',
};

export const CATEGORY_OPTIONS: { id: TerrainCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Territórios' },
  { id: 'montanha', label: 'Alta Montanha' },
  { id: 'deserto', label: 'Desertos & Cânions' },
  { id: 'vulcoes', label: 'Vulcões & Fendas' },
  { id: 'arquipelagos', label: 'Arquipélagos Remotos' },
];

export const DIFFICULTY_OPTIONS: { id: 'todas' | DifficultyLevel; label: string }[] = [
  { id: 'todas', label: 'Qualquer Nível' },
  { id: 'Moderado', label: 'Moderado' },
  { id: 'Desafiador', label: 'Desafiador' },
  { id: 'Extremo', label: 'Extremo' },
];

export const EXPEDITIONS: Expedition[] = [
  {
    id: 'socotra-dragoeiros',
    title: 'Ilha de Socotra & Platô Diksam',
    region: 'Mar da Arábia',
    country: 'Iêmen',
    category: 'arquipelagos',
    categoryLabel: 'Arquipélagos Remotos',
    difficulty: 'Desafiador',
    durationDays: 10,
    maxGroupSize: 10,
    maxAltitudeMeters: 1503,
    coordinates: '12°29′N 53°55′E',
    nextDeparture: 'Outubro 2026',
    priceBrl: 24900,
    featuredSpan: true,
    imageUrl: '/src/assets/images/dest_socotra_trees_1796942383747.jpg',
    imageAlt: 'Árvores Sangue-de-Dragão no platô calcário de Diksam em Socotra ao amanhecer',
    shortDescription:
      'Travessia a pé pelos bosques endêmicos de árvores sangue-de-dragão, dunas calcárias de Zahek e lagoas costeiras intocadas.',
    fullNarrative:
      'Isolada no Oceano Índico há milhões de anos, Socotra abriga mais de 700 espécies que não existem em nenhum outro ponto do planeta. Nossa rota combina acampamentos móveis sob cânions de calcário com travessias de 4x4 por dunas costeiras virgens e mergulho livre em enseadas desertas.',
    highlights: [
      'Caminhada ao amanhecer na floresta primária de Firmhin entre dragoeiros centenários',
      'Acampamento selvagem nas dunas brancas de Archer e falésias de Shuab',
      'Exploração de cavernas cársticas de Hoq com guias botânicos locais',
    ],
    included: [
      'Visto e permissões especiais de entrada emitidas antecipadamente',
      'Frota 4x4 exclusiva com motoristas socotris e chefe de expedição',
      'Equipamento completo de acampamento térmico e cozinha de campo',
      'Telefone satelital e seguro de evacuação médica internacional',
    ],
    elevationProfile: [20, 410, 880, 1503, 1120, 650, 120, 15, 340, 10],
    itinerary: [
      {
        dayRange: 'Dias 01–03',
        title: 'Hadibo, Cânion Ayhaft e Lagoa Detwah',
        summary: 'Recepção em pista regional, adaptação e travessia costeira até as piscinas naturais de Qalansiyah.',
      },
      {
        dayRange: 'Dias 04–07',
        title: 'Platô Diksam e Floresta de Firmhin',
        summary: 'Trekking em altitude média entre árvores endêmicas, rapel leve no cânion Dirhur e pernoite em tendas geodésicas.',
      },
      {
        dayRange: 'Dias 08–10',
        title: 'Caverna Hoq, Dunas de Arher e Retorno',
        summary: 'Subida matinal às dunas gigantes onde o deserto encontra o Mar da Arábia e retorno aéreo.',
      },
    ],
  },
  {
    id: 'aysen-campo-gelo',
    title: 'Aysén & Campo de Gelo Norte',
    region: 'Patagônia Austral',
    country: 'Chile',
    category: 'montanha',
    categoryLabel: 'Alta Montanha',
    difficulty: 'Extremo',
    durationDays: 12,
    maxGroupSize: 8,
    maxAltitudeMeters: 2150,
    coordinates: '46°40′S 73°56′W',
    nextDeparture: 'Novembro 2026',
    priceBrl: 28400,
    featuredSpan: false,
    imageUrl: '/src/assets/images/dest_aysen_glacier_1796942385838.jpg',
    imageAlt: 'Caiaque de expedição navegando diante de paredões de gelo azul e montanhas nevadas em Aysén',
    shortDescription:
      'Navegação em caiaque oceânico entre icebergs azuis e marcha técnica com grampons sobre o manto de gelo patagônico.',
    fullNarrative:
      'Longe das trilhas congestionadas do sul, a região de Aysén guarda vales glaciais onde rios de degelo encontram fiordes intocados. Alternamos remo técnico entre blocos de gelo azul cobalto com aproximações em rocha e gelo guiadas por instrutores certificados UIAGM.',
    highlights: [
      'Remada em caiaque duplo de expedição diante da frente ativa da Geleira Exploradores',
      'Travessia de geleira com cordada, piolet e grampons em grupo máximo de 8 pessoas',
      'Pernoites em refúgios de madeira nativa aquecidos a lenha na Carretera Austral',
    ],
    included: [
      'Caiaques de travessia, trajes secos e vestuário técnico de alta montanha',
      'Guias de geleira certificados e logística fluvial privada',
      'Alimentação quente de alta caloria preparada em campo',
      'Rastreamento contínuo por baliza Garmin inReach',
    ],
    elevationProfile: [15, 80, 420, 1180, 1890, 2150, 1450, 620, 40, 12],
    itinerary: [
      {
        dayRange: 'Dias 01–04',
        title: 'Vale do Rio Baker e Porto Tranquilo',
        summary: 'Chegada por Balmaceda, checagem de equipamentos secos e navegação de reconhecimento nos fiordes.',
      },
      {
        dayRange: 'Dias 05–08',
        title: 'Frente Glacial San Rafael & Exploradores',
        summary: 'Duas jornadas de caiaque entre icebergs e travessia guiada com grampons no gelo azul.',
      },
      {
        dayRange: 'Dias 09–12',
        title: 'Parque Nacional Cerro Castillo',
        summary: 'Trekking alpino até a lagoa glacial Las Horquetas e encerramento na Carretera Austral.',
      },
    ],
  },
  {
    id: 'danakil-erta-ale',
    title: 'Depressão de Danakil & Erta Ale',
    region: 'Triângulo de Afar',
    country: 'Etiópia',
    category: 'vulcoes',
    categoryLabel: 'Vulcões & Fendas',
    difficulty: 'Extremo',
    durationDays: 9,
    maxGroupSize: 10,
    maxAltitudeMeters: 613,
    coordinates: '13°36′N 40°40′E',
    nextDeparture: 'Janeiro 2027',
    priceBrl: 23200,
    featuredSpan: false,
    imageUrl: '/src/assets/images/dest_danakil_volcano_1796942384286.jpg',
    imageAlt: 'Terraços hidrotermais de enxofre e vapor vulcânico ao entardecer na Depressão de Danakil',
    shortDescription:
      'Subida noturna à cratera fumegante do vulcão Erta Ale e jornada pelos terraços sulfurosos de Dallol a 125 metros abaixo do mar.',
    fullNarrative:
      'Um dos ambientes geotérmicos mais radicais da crosta terrestre. Cruzamos planícies de sal trabalhadas por caravanas ancestrais Afar até alcançar a borda do vulcão em escudo Erta Ale e os campos minerais ácidos de Dallol ao nascer do sol.',
    highlights: [
      'Pernoite na borda da caldeira ativa do Erta Ale com ascensão sob estrelas',
      'Exploração geológica das fontes ácidas multicoloridas de Dallol ao amanhecer',
      'Encontro e escolta organizada com lideranças locais do povo Afar',
    ],
    included: [
      'Comboio de veículos 4x4 climatizados, mecânico de apoio e reserva de água',
      'Escolta local obrigatória, camelos de carga e cozinheiro de expedição',
      'Máscaras de proteção de gases vulcânicos e lanternas frontais técnicas',
      'Voos internos Adis Abeba – Semera – Adis Abeba',
    ],
    elevationProfile: [2350, 1200, 180, -125, -90, 613, 210, -110, 2350],
    itinerary: [
      {
        dayRange: 'Dias 01–03',
        title: 'Planalto de Tigray e Descida ao Rift',
        summary: 'Briefing geológico em Adis Abeba e descida gradual da escarpa até o deserto de Afar.',
      },
      {
        dayRange: 'Dias 04–06',
        title: 'Cratera Erta Ale e Lago Afdera',
        summary: 'Caminhada noturna sobre campos de lava basáltica até a borda da caldeira e banho no lago hipersalino.',
      },
      {
        dayRange: 'Dias 07–09',
        title: 'Dallol, Lago Assale e Retorno',
        summary: 'Inspeção matinal dos gêiseres de enxofre de Dallol e travessia final pela planície de sal.',
      },
    ],
  },
  {
    id: 'wadi-rum-rotas-beduinas',
    title: 'Wadi Rum & Rotas Beduínas',
    region: 'Deserto do Sul',
    country: 'Jordânia',
    category: 'deserto',
    categoryLabel: 'Desertos & Cânions',
    difficulty: 'Moderado',
    durationDays: 8,
    maxGroupSize: 12,
    maxAltitudeMeters: 1754,
    coordinates: '29°34′N 35°25′E',
    nextDeparture: 'Novembro 2026',
    priceBrl: 18600,
    featuredSpan: false,
    imageUrl: '/src/assets/images/dest_wadi_rum_1796942385205.jpg',
    imageAlt: 'Monólitos de arenito avermelhado e expedição cruzando dunas de Wadi Rum no fim da tarde',
    shortDescription:
      'Travessia por passagens de arenito vermelho, escalada clássica em vias beduínas e entrada em Petra pelas trilhas dos cânions dos fundos.',
    fullNarrative:
      'Esqueça as excursões de meio dia em jipe. Nossa expedição percorre a pé o coração silencioso de Wadi Rum ao lado de rastreadores beduínos da tribo Zalabia, culminando na ascensão do Jebel Um Adaami e no acesso a pé até Petra pela rota antiga de Wadi Sabra.',
    highlights: [
      'Ascensão guiada ao pico mais alto da Jordânia na fronteira sul do deserto',
      'Acesso a Petra por trilhas secundárias em cânions de arenito sem multidões',
      'Acampamento privado em tendas beduínas de lã negra sob céu sem poluição luminosa',
    ],
    included: [
      'Guias beduínos especialistas em navegação de deserto e escalada leve',
      'Veículos de apoio para bagagem e suprimento contínuo de água e refeições',
      'Ingressos integrais para áreas protegidas e trilhas de fundo em Petra',
      'Traslados privativos desde Amã com retorno pelo Mar Morto',
    ],
    elevationProfile: [820, 950, 1140, 1754, 1280, 990, 810, 410],
    itinerary: [
      {
        dayRange: 'Dias 01–03',
        title: 'Cânions de Barrah e Ponte Natural Burdah',
        summary: 'Primeiras travessias em areia compacta e passagem por arcos de arenito suspensos.',
      },
      {
        dayRange: 'Dias 04–06',
        title: 'Jebel Um Adaami e Deserto Branco',
        summary: 'Ataque matinal ao cume sul de 1.754m com vista para o Mar Vermelho e travessia sul-norte.',
      },
      {
        dayRange: 'Dias 07–08',
        title: 'Rota Oculta de Petra & Desfiladeiro Mujib',
        summary: 'Chegada ao Mosteiro de Petra pelo norte e retorno para Amã.',
      },
    ],
  },
  {
    id: 'raja-ampat-papua',
    title: 'Raja Ampat & Ilhas Wayag',
    region: 'Papua Ocidental',
    country: 'Indonésia',
    category: 'arquipelagos',
    categoryLabel: 'Arquipélagos Remotos',
    difficulty: 'Moderado',
    durationDays: 11,
    maxGroupSize: 10,
    maxAltitudeMeters: 420,
    coordinates: '0°13′N 130°01′E',
    nextDeparture: 'Fevereiro 2027',
    priceBrl: 31500,
    featuredSpan: false,
    imageUrl: '/src/assets/images/dest_raja_ampat_1796942385454.jpg',
    imageAlt: 'Ilhas cársticas cobertas de floresta tropical emergindo de lagoas turquesa em Raja Ampat',
    shortDescription:
      'Expedição em escuna tradicional Phinisi por atóis cársticos no epicentro da biodiversidade marinha e trilhas na selva primária.',
    fullNarrative:
      'No Triângulo de Coral, mais de 1.500 ilhas formam um labirinto de pináculos calcários e recifes intactos. Navegamos em embarcação fretada exclusivamente para o nosso grupo, alternando mergulho com snorkel/cilindro em correntes marinhas e caminhadas para observar aves-do-paraíso na floresta tropical.',
    highlights: [
      'Navegação exclusiva em escuna de madeira de 32 metros por Wayag e Misool',
      'Trilha matinal na selva da Ilha Waigeo para observação da ave-do-paraíso vermelha',
      'Sessões guiadas de apneia e mergulho em jardins de corais duros e mantas oceânicas',
    ],
    included: [
      'Fretamento integral da embarcação Phinisi com cabines privadas e tripulação completa',
      'Equipamento de mergulho, caiaques de bordo e instrutores certificados',
      'Permissões ambientais do Parque Marinho de Raja Ampat',
      'Voos internos Jacarta – Sorong – Jacarta com recepção privada',
    ],
    elevationProfile: [0, 85, 290, 420, 120, 0, 180, 0, 310, 0],
    itinerary: [
      {
        dayRange: 'Dias 01–04',
        title: 'Estreito de Dampier e Selva de Waigeo',
        summary: 'Embarque em Sorong, caminhada na mata primária ao alvorecer e primeiros mergulhos com mantas.',
      },
      {
        dayRange: 'Dias 05–08',
        title: 'Labirinto Cárstico de Wayag e Piaynemo',
        summary: 'Travessia equatorial, escalada aos mirantes de calcário e navegação em lagoas interiores.',
      },
      {
        dayRange: 'Dias 09–11',
        title: 'Recifes de Misool e Retorno a Sorong',
        summary: 'Exploração de cavernas marinhas submersas e desembarque final.',
      },
    ],
  },
  {
    id: 'cordilheira-huayhuash',
    title: 'Circuito Alpino Huayhuash',
    region: 'Andes Centrais',
    country: 'Peru',
    category: 'montanha',
    categoryLabel: 'Alta Montanha',
    difficulty: 'Extremo',
    durationDays: 10,
    maxGroupSize: 8,
    maxAltitudeMeters: 5020,
    coordinates: '10°16′S 76°54′W',
    nextDeparture: 'Junho 2027',
    priceBrl: 19800,
    featuredSpan: true,
    imageAlt: 'Mapa topográfico da Cordilheira Huayhuash com curvas de nível entre 3.800m e 5.020m',
    shortDescription:
      'Circuito completo de 130 km cruzando oito passos acima de 4.600 metros ao redor de faces verticais de gelo e lagoas turquesa.',
    fullNarrative:
      'Considerada uma das travessias alpinas mais exigentes e cênicas do mundo, a Cordilheira Huayhuash exige ritmo disciplinado de aclimatação. Nossa logística utiliza acampamentos base pré-montados, cavalos de carga e oxigenoterapia preventiva para garantir segurança contínua acima dos 4.500 metros.',
    highlights: [
      'Passagem por oito colos de alta montanha incluindo o Paso San Antonio (5.020 m)',
      'Vista frontal da face leste do Siula Grande e lagoas glaciais de Carhuacocha',
      'Aclimatação progressiva em Huaraz com monitoramento diário de oximetria',
    ],
    included: [
      'Guias de alta montanha peruanos e líder de expedição brasileiro',
      'Equipe de arrieiros, acampamento aquecido para refeições e oxigênio portátil',
      'Protocolo de aclimatização prévia na Cordilheira Branca',
      'Rastreamento satelital e seguro de resgate em alta montanha até 5.500 m',
    ],
    elevationProfile: [3050, 3820, 4150, 4700, 4630, 4850, 5020, 4750, 4300, 3050],
    itinerary: [
      {
        dayRange: 'Dias 01–02',
        title: 'Aclimatação em Huaraz e Lagoa Churup',
        summary: 'Caminhada progressiva até 4.450m e checagem médica de saturação antes do ingresso no maciço.',
      },
      {
        dayRange: 'Dias 03–06',
        title: 'Cacananpunta, Carhuacocha e Siula',
        summary: 'Início do circuito passando pelas três lagoas glaciais de Siula e o passo San Antonio.',
      },
      {
        dayRange: 'Dias 07–10',
        title: 'Cuyoc, Trapecio e Retorno via Llamac',
        summary: 'Travessia dos passos finais acima de 4.800m e descida pelo vale de Jahuacocha.',
      },
    ],
  },
];

export const METHODOLOGY_PILLARS = [
  {
    number: '01.',
    title: 'Curadoria de Rotas Inexploradas',
    description:
      'Desenhamos itinerários próprios a partir de reconhecimentos anuais em campo, evitando corredores comerciais e horários de pico turístico.',
  },
  {
    number: '02.',
    title: 'Logística de Campo & Segurança Satelital',
    description:
      'Cada grupo opera com comunicação Garmin inReach dupla, protocolos de evacuação médica até 5.500 metros e veículos ou embarcações redundantes.',
  },
  {
    number: '03.',
    title: 'Grupos Reduzidos & Guias Nativos',
    description:
      'Limitamos as saídas entre 8 e 12 viajantes acompanhados por um líder brasileiro e especialistas locais — beduínos, arrieiros andinos e barqueiros nativos.',
  },
  {
    number: '04.',
    title: 'Impacto Regenerativo Direto',
    description:
      'No mínimo 65% do valor operacional de terra permanece diretamente nas comunidades anfitriãs, financiando trilhas mantidas por associações locais.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Concluímos os 130 km do circuito Huayhuash com oito passos acima de 4.600 metros sem nenhum caso de mal de altitude. A aclimatação escalonada em Huaraz e a leitura constante de oximetria fizeram toda a diferença no desempenho do grupo.',
    author: 'Rafael Mendes Vasconcelos',
    role: 'Engenheiro Civil e Montanhista Amador · Belo Horizonte, MG',
    expedition: 'Circuito Alpino Huayhuash · Junho 2025',
  },
  {
    quote:
      'Viajar para Socotra exige uma coordenação logística que seria impossível por conta própria. Tendas limpas, cozinha fresca mesmo nos cânions isolados e guias que conhecem cada trilha de pedra transformaram dez dias no Índico na melhor viagem da minha vida.',
    author: 'Camila Ferreira Duarte',
    role: 'Diretora de Fotografia Documental · São Paulo, SP',
    expedition: 'Ilha de Socotra & Platô Diksam · Outubro 2025',
  },
];
