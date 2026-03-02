export const dayEvents = [
  {
    id: "adamastor",
    canto: 5,
    description: "O Gigante Adamastor levanta-se das águas! Uma tempestade colossal ameaça afundar as naus.",
    actions: [
      { id: "fight_monster", label: "Enfrentar o Gigante", effect: { health: -15, glory: 20, description: "Com palavras de coragem, desafias o monstro. As ondas recuam perante a tua bravura, mas o corpo ressente-se da fúria dos elementos." } },
      { id: "maneuver", label: "Manobrar por entre Escolhos", effect: { energy: -20, inspiration: 10, description: "A tua perícia náutica evita o pior. O navio range mas segue caminho, embora o esforço te tenha deixado exausto." } }
    ]
  },
  {
    id: "baco_tempest",
    canto: 6,
    description: "Baco, irado, convoca os deuses marinhos para criar uma borrasca terrível.",
    actions: [
      { id: "pray_venus", label: "Suplicar a Vénus", effect: { inspiration: 15, glory: 5, description: "A deusa do amor acalma os ventos. Sentes a paz regressar ao coração e a musa volta a sussurrar versos de esperança." } },
      { id: "hold_helm", label: "Segurar o Leme", effect: { energy: -25, health: -5, description: "Lutas contra a força da natureza. Manténs o rumo, mas a madeira e a pele sofrem com o embate das águas salgadas." } }
    ]
  },
  {
    id: "malindi_palace",
    canto: 3,
    description: "No palácio de Melinde, deves provar que és um embaixador digno perante o Rei.",
    actions: [
      { id: "recite_history", label: "Recitar História de Portugal", effect: { glory: 25, inspiration: 15, description: "O Rei ouve maravilhado as origens da tua nação. A glória de Portugal ecoa no Oriente através das tuas palavras." } },
      { id: "show_maps", label: "Explicar Rotas Marítimas", effect: { energy: -10, glory: 10, description: "A ciência portuguesa impressiona a corte estrangeira. O conhecimento abre caminhos que a espada nem sempre alcança." } }
    ]
  },
  {
    id: "concilio_olimpo",
    canto: 1,
    description: "No Olimpo, os deuses debatem o destino dos Portugueses. Sentis a pressão das forças divinas sobre a vossa jornada.",
    actions: [
      { id: "defend_honor", label: "Defender a Honra Lusa", effect: { glory: 15, health: -5, description: "Vénus e Marte apoiam-te, mas a ira de Baco deixa marcas no teu espírito e vigor." } },
      { id: "observe_stars", label: "Observar os Astros", effect: { inspiration: 20, energy: -10, description: "Compreendes a vontade dos deuses nos céus. A mente expande-se com novos versos, mas o corpo pede descanso." } }
    ]
  },
  {
    id: "mombaca_trap",
    canto: 2,
    description: "Em Mombaça, Baco prepara uma cilada. Mouros armados aguardam um passo em falso.",
    actions: [
      { id: "detect_ambush", label: "Detectar a Emboscada", effect: { energy: -15, inspiration: 10, description: "Percebes o perigo a tempo! Escapas à morte certa, mas a tensão consome as tuas forças." } },
      { id: "retreat_sea", label: "Recuar para o Mar", effect: { health: -10, glory: -5, description: "Fugis sob fogo inimigo. O orgulho e o corpo saem feridos desta retirada apressada." } }
    ]
  },
  {
    id: "restelo_old_man",
    canto: 4,
    description: "Nas praias de Belém, um velho de aspeto venerando grita profecias de desgraça contra a vossa ambição.",
    actions: [
      { id: "ignore_warning", label: "Ignorar o Aviso", effect: { energy: -10, glory: 15, description: "Segues em frente rumo ao desconhecido. A ambição de glória empurra as naus, ignorando o peso do passado." } },
      { id: "ponder_words", label: "Refletir nas Palavras", effect: { inspiration: 25, glory: -10, description: "O peso das verdades do velho inspira versos amargos. Ganhas sabedoria à custa da certeza do triunfo." } }
    ]
  },
  {
    id: "calecut_arrival",
    canto: 7,
    description: "As terras de Malabar surgem no horizonte. Calecute espera por vós, com todas as suas riquezas e perigos.",
    actions: [
      { id: "diplomatic_envoy", label: "Enviar Monçaide", effect: { energy: -5, glory: 15, description: "O intérprete mouro abre portas ao Samorim. A diplomacia poupa o sangue e eleva o nome do Rei." } },
      { id: "armed_landing", label: "Desembarque Armado", effect: { health: -15, glory: 10, description: "A força garante o respeito imediato, mas os conflitos iniciais cobram o seu preço em vidas e vigor." } }
    ]
  },
  {
    id: "catual_intrigues",
    canto: 8,
    description: "O Catual de Calecute, subornado pelos mouros, tenta travar a vossa missão com intrigas e falsidades.",
    actions: [
      { id: "explain_banners", label: "Explicar as Bandeiras", effect: { glory: 20, inspiration: 15, description: "Narras a história dos teus antepassados. O Catual recua perante a grandeza da vossa linhagem." } },
      { id: "bribe_official", label: "Subornar com Presentes", effect: { energy: -20, glory: -10, description: "Garantis a passagem, mas o custo em recursos e honra é elevado para um cavaleiro." } }
    ]
  },
  {
    id: "love_island",
    canto: 9,
    description: "Vénus preparou uma ilha paradisíaca para o vosso descanso. Ninfas e banquetes aguardam os heróis.",
    actions: [
      { id: "revel_nymphs", label: "Celebrar com as Ninfas", effect: { health: 20, energy: 20, description: "O descanso nos braços do amor restaura o corpo e a alma. Estais prontos para o regresso." } },
      { id: "write_immortality", label: "Escrever a Imortalidade", effect: { inspiration: 30, glory: 20, description: "A beleza da ilha transborda em poesia. O teu nome ficará gravado na pedra do tempo." } }
    ]
  },
  {
    id: "world_machine",
    canto: 10,
    description: "Tétis leva-te ao topo da montanha e revela a Máquina do Mundo. O destino do Império está diante dos teus olhos.",
    actions: [
      { id: "contemplate_cosmos", label: "Contemplar o Cosmos", effect: { inspiration: 50, energy: -20, description: "Vês o motor do universo. A compreensão absoluta exaure a mente, mas eleva-te acima dos mortais." } },
      { id: "accept_fate", label: "Aceitar o Destino", effect: { glory: 40, health: 10, description: "Abraças a tua missão. O regresso a casa será feito com a certeza do dever cumprido." } }
    ]
  }
];

export const cantos: Record<number, { correct: string, hint: string, options: string[], text: string, summary: string }> = {
  1: {
    correct: "O Concílio dos Deuses no Olimpo decide o destino dos navegadores.",
    hint: "Os deuses reúnem-se para decidir se os Portugueses devem chegar à Índia.",
    options: [
      "O Concílio dos Deuses no Olimpo decide o destino dos navegadores.",
      "Vasco da Gama narra a história de Portugal ao Rei de Melinde.",
      "Vénus e Baco lutam pelo destino dos navegadores no Olimpo.",
      "O Gigante Adamastor profetiza desgraças no Cabo das Tormentas."
    ],
    summary: "O poema inicia-se com a celebração dos heróis portugueses. No Olimpo, os deuses reúnem-se: Baco opõe-se aos portugueses, enquanto Vénus e Marte os defendem.",
    text: "As armas e os barões assinalados, / Que da ocidental praia Lusitana, / Por mares nunca de antes navegados, / Passaram ainda além da Taprobana..."
  },
  2: {
    correct: "A chegada a Mombaça e a cilada armada por Baco.",
    hint: "Baco disfarça-se de cristão para atrair os portugueses para uma armadilha.",
    options: [
      "A chegada a Mombaça e a cilada armada por Baco.",
      "A Batalha de Aljubarrota narrada com fervor por Vasco.",
      "A chegada à Índia e o encontro com o Samorim de Calecute.",
      "O desembarque em Melinde para reparação das naus."
    ],
    summary: "A armada chega a Mombaça. Baco prepara uma armadilha, mas Vénus impede os navios de entrar no porto, salvando a frota.",
    text: "Já neste tempo o lúcido Planeta, / Que a terceira morada vai regendo, / O curso costumado tinha meta, / As sete irmãs no céu resplandecendo..."
  },
  3: {
    correct: "Vasco da Gama narra as origens de Portugal e o episódio de Inês de Castro.",
    hint: "Conta-se a triste história daquela que depois de morta foi rainha.",
    options: [
      "Vasco da Gama narra as origens de Portugal e o episódio de Inês de Castro.",
      "O Velho do Restelo pragueja contra a ambição humana.",
      "A tempestade provocada por Baco nas profundezas de Neptuno.",
      "A coroação de D. Afonso Henriques em Guimarães."
    ],
    summary: "Vasco da Gama narra a história de Portugal ao Rei de Melinde, incluindo o trágico episódio de Inês de Castro.",
    text: "Agora tu, Calíope, me ensina / O que de Vasco o Rei saber desejava, / Enquanto a frota, em praia peregrina, / As âncoras no fundo segurava..."
  },
  4: {
    correct: "O sonho de D. Manuel I e a despedida em Belém com o Velho do Restelo.",
    hint: "O rei sonha com os rios Ganges e Indo, e um velho avisa sobre a ambição.",
    options: [
      "O sonho de D. Manuel I e a despedida em Belém com o Velho do Restelo.",
      "A chegada triunfal a Calecute após meses no mar.",
      "O encontro com o Monarca de Melinde e o pedido de amizade.",
      "A revolta dos marinheiros durante a calmaria equatorial."
    ],
    summary: "D. Manuel I sonha com o Oriente. Na partida de Belém, o Velho do Restelo avisa sobre os perigos da cobiça e da glória.",
    text: "Depois que o Rei de Melinde houve ouvido / O que de Vasco o mui prudente Gama / Com tal cuidado e estilo lhe foi dito, / Que em todo o mundo espalha a clara fama..."
  },
  5: {
    correct: "A aparição do Gigante Adamastor no Cabo das Tormentas.",
    hint: "Um monstro colossal surge para amaldiçoar os que cruzam o sul da África.",
    options: [
      "A aparição do Gigante Adamastor no Cabo das Tormentas.",
      "O episódio da Ilha dos Amores preparada por Vénus.",
      "A narração das vitórias de D. João II no norte de África.",
      "A reparação das naus após o escorbuto na costa oriental."
    ],
    summary: "Vasco da Gama narra o encontro com o Gigante Adamastor, que personifica os perigos do mar e a fúria da natureza.",
    text: "Assim contando ia o magnânimo Gama, / Quando a luz do sol já se escondia, / E a noite, que de sono o mundo trama, / As estrelas no céu já descobria..."
  },
  6: {
    correct: "A tempestade convocada por Baco e a intervenção das Nereidas.",
    hint: "Os ventos furiosos ameaçam a frota enquanto os marinheiros contam histórias.",
    options: [
      "A tempestade convocada por Baco e a intervenção das Nereidas.",
      "O desembarque em Calecute e a primeira embaixada ao Samorim.",
      "A descrição das riquezas do reino de Bisnaga.",
      "O sacrifício de Paulo da Gama para salvar o seu irmão."
    ],
    summary: "Baco convoca uma tempestade terrível. Vénus e as ninfas intervêm para acalmar os ventos e salvar os navegadores.",
    text: "Não menos o Rei de Melinde desejava / Ouvir o que o Gama lhe contava, / Que o Gama de lhe contar se deleitava, / Enquanto a frota o mar navegava..."
  },
  7: {
    correct: "A chegada à Índia e a descrição de Calecute.",
    hint: "Finalmente se avistam as terras de Malabar e se conhece o Samorim.",
    options: [
      "A chegada à Índia e a descrição de Calecute.",
      "A partida da Ilha dos Amores rumo a Lisboa.",
      "O regresso heróico passando pelo Cabo da Boa Esperança.",
      "A profecia de Tétis sobre os futuros vice-reis."
    ],
    summary: "Chegada a Calecute. Camões exalta Portugal e descreve o encontro com o Samorim através de Monçaide.",
    text: "Já se viam chegados à desejada / Terra de Calecut, onde a esperança / De ver a longa viagem terminada / Dava a todos descanso e segurança..."
  },
  8: {
    correct: "As intrigas do Catual e a explicação das bandeiras portuguesas.",
    hint: "Paulo da Gama explica as figuras históricas nas bandeiras ao Catual.",
    options: [
      "As intrigas do Catual e a explicação das bandeiras portuguesas.",
      "O combate contra os mouros no porto de Calecute.",
      "O banquete na Ilha dos Amores com as ninfas.",
      "A morte de Camões em Lisboa num hospital pobre."
    ],
    summary: "Paulo da Gama explica a história de Portugal ao Catual. Baco continua a tramar contra a frota em sonhos.",
    text: "Enquanto Paulo ao Catual dizia / Os feitos dos heróis que ali pintados / Com tanta arte e engenho ele via, / Ficavam todos de espanto arrebatados..."
  },
  9: {
    correct: "A recompensa de Vénus: A Ilha dos Amores.",
    hint: "Uma ilha paradisíaca é preparada para o descanso e glória dos heróis.",
    options: [
      "A recompensa de Vénus: A Ilha dos Amores.",
      "O julgamento de Baco perante Júpiter e a sua punição.",
      "A tempestade final no Mar Arábico antes do regresso.",
      "O encontro com o Preste João nas terras da Abissínia."
    ],
    summary: "Vénus prepara a Ilha dos Amores para premiar os navegadores. É uma alegoria da glória reservada aos heróis.",
    text: "Desta arte, os Portugueses, já de volta, / Levavam de Calecut a desejada / Carga de especiaria, em paz solta, / Com a armada no mar já preparada..."
  },
  10: {
    correct: "A profecia de Tétis e a Máquina do Mundo.",
    hint: "A ninfa mostra o funcionamento do universo e profetiza o futuro do Império.",
    options: [
      "A profecia de Tétis e a Máquina do Mundo.",
      "A chegada a Lisboa e a dedicação da obra a D. Sebastião.",
      "A batalha de Alcácer Quibir e o fim da dinastia de Avis.",
      "O naufrágio de Camões no rio Mecom salvando o poema."
    ],
    summary: "Tétis revela a Máquina do Mundo e o futuro domínio português no Oriente. O poema termina com o regresso a Lisboa.",
    text: "Tétis, que com o Gama ali estava, / Enquanto a ninfas e heróis o banquete / Com tanta pompa e honra se celebrava, / Os segredos do mundo lhe promete..."
  }
};

export const epicEvents = [
  {
    description: "Uma frota inimiga bloqueia o caminho!",
    enemyHealth: 50,
    enemyName: "Frota de Baco"
  }
];
