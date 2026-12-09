/**
 * Portuguese (Portugal) content — the source language of the site.
 * All other languages are typed against this object, so a missing key breaks the build.
 * Tone: premium, trustworthy, formal "você". Never "tu / teu / tua".
 */

export const pt = {
  langName: "Português",
  langShort: "PT",
  htmlLang: "pt-PT",

  nav: {
    home: "Início",
    about: "Sobre nós",
    tours: "Passeios",
    fleet: "Frota",
    gallery: "Galeria",
    reviews: "Avaliações",
    booking: "Reservas",
    contact: "Contactos",
    bookNow: "Reservar agora",
    menu: "Menu",
    close: "Fechar",
    language: "Idioma",
  },

  common: {
    bookNow: "Reservar agora",
    bookTour: "Reservar Passeio Privado",
    discoverTours: "Descobrir os Passeios",
    discover: "Descobrir este passeio",
    readMore: "Saber mais",
    backHome: "Voltar ao início",
    skipToContent: "Saltar para o conteúdo",
    whatsapp: "Falar com o Pedro no WhatsApp",
    phone: "Telefone",
    email: "Email",
    address: "Ponto de encontro",
    hours: "Horário",
    hoursValue: "Todos os dias, das 08h00 às 18h00",
    from: "desde",
    duration: "Duração",
    capacity: "Capacidade",
    languages: "Idiomas",
    price: "Preço",
    seeOnMap: "Ver localização no mapa",
    placeholderPhoto: "Imagem provisória",
    allLanguages: "Português, Inglês, Espanhol e Francês",
  },

  labels: {
    landing: "Lisbon Premium Private Tours",
    certifiedGuide: "Guia local certificado",
    privateTours: "Passeios privados",
    electricTukTuk: "TukTuk elétrico",
    upToSix: "Até 6 passageiros",
    rnaat: "RNAAT 67/2026",
    reviewsNote: "Dados indicados pelo operador",
    googleReviews: "Ver avaliações no Google",
  },

  badges: [
    "Guia local certificado",
    "RNAAT 67/2026",
    "Passeios privados",
    "TukTuk elétrico",
    "Até 6 passageiros",
  ],

  seo: {
    home: {
      title: "Tuk Tuk Lisboa | Passeios Privados com Guia Local Certificado",
      description:
        "Passeios privados de TukTuk em Lisboa com o Pedro, guia local certificado (RNAAT 67/2026). Alfama, Mouraria e Graça a partir de 150 €, até 6 passageiros, TukTuk elétrico.",
    },
    about: {
      title: "Sobre Nós | Pedro Azevedo Lemos, Guia Local em Lisboa",
      description:
        "Conheça o Pedro Azevedo Lemos, guia local certificado em Lisboa. A história, a filosofia e a certificação por trás da Tuktukpedrolisbon.",
    },
    tours: {
      title: "Passeios de Tuk Tuk em Lisboa | Alfama, Mouraria e Graça",
      description:
        "Passeios privados de TukTuk em Lisboa: Alfama, Mouraria e Graça, experiências personalizadas e experiências especiais sob consulta. Reserve com o Pedro.",
    },
    tourAlfama: {
      title: "Passeio Alfama, Mouraria e Graça | Tuk Tuk Privado 1h30",
      description:
        "Passeio privado de TukTuk por Alfama, Mouraria e Graça, com miradouros e paragens para fotografias. 1h30, 150 €, até 6 passageiros, guia certificado.",
    },
    tourCustom: {
      title: "Passeios Personalizados em Lisboa | TukTuk Privado",
      description:
        "Desenhe o seu passeio privado de TukTuk em Lisboa: duração, locais, idioma e data à sua escolha. Pedido de experiência personalizada com o Pedro.",
    },
    tourSpecial: {
      title: "Experiências Especiais | TukTuk Privado em Lisboa",
      description:
        "Experiências românticas, gastronómicas, eventos e serviços para hotéis, agências e passageiros de cruzeiros. TukTuk privado em Lisboa, sob consulta.",
    },
    fleet: {
      title: "A Nossa Frota | TukTuk Factory Limo Elétrico",
      description:
        "TukTuk Factory Limo 100% elétrico, até 6 passageiros, com proteção contra chuva e vento e revisões trimestrais. Conforto para conhecer Lisboa.",
    },
    gallery: {
      title: "Galeria | Lisboa Histórica e Passeios de TukTuk",
      description:
        "Fotografias do TukTuk, do guia Pedro, de Alfama, Mouraria, Graça e dos miradouros de Lisboa. Veja a experiência antes de reservar.",
    },
    reviews: {
      title: "Avaliações | Tuktukpedrolisbon Lisboa",
      description:
        "Avaliações de clientes da Tuktukpedrolisbon em Lisboa. Classificação indicada pelo operador e ligação direta às avaliações originais no Google.",
    },
    booking: {
      title: "Reservas | Pedido de Passeio Privado de TukTuk em Lisboa",
      description:
        "Peça a sua reserva de passeio privado de TukTuk em Lisboa. Indique data, hora, passageiros e idioma. O Pedro confirma a disponibilidade e o pagamento.",
    },
    contact: {
      title: "Contactos | Tuktukpedrolisbon, Rua do Comércio 39",
      description:
        "Contacte a Tuktukpedrolisbon: telefone, WhatsApp, email e Instagram. Ponto de encontro na Rua do Comércio, 39, 1100-150 Lisboa.",
    },
    terms: {
      title: "Termos e Condições | Tuktukpedrolisbon",
      description:
        "Termos e condições de reserva dos passeios privados de TukTuk em Lisboa: antecedência, cancelamentos, mau tempo e pagamentos.",
    },
    privacy: {
      title: "Política de Privacidade | Tuktukpedrolisbon",
      description:
        "Como a Tuktukpedrolisbon recolhe, utiliza e protege os dados pessoais dos clientes que pedem reservas e contactos.",
    },
    cookies: {
      title: "Política de Cookies | Tuktukpedrolisbon",
      description:
        "Que cookies utiliza o site da Tuktukpedrolisbon e como pode gerir o seu consentimento a qualquer momento.",
    },
  },

  home: {
    hero: {
      kicker: "Tuktukpedrolisbon · Lisboa",
      title: "Lisbon Premium Private Tours",
      subtitle: "Conheça e sinta Lisboa através dos olhos de um guia local certificado.",
      subtitleAlt: "Conheça e sinta Lisboa através dos olhos de um guia local certificado.",
      imageAlt: "Vista sobre os telhados de Alfama e o rio Tejo, em Lisboa",
      scrollHint: "Explore",
    },
    marquee: ["Alfama", "Mouraria", "Graça", "Miradouros", "Passeios privados", "Guia local certificado"],
    experience: {
      kicker: "A experiência",
      title: "Lisboa a um ritmo só seu.",
      body: [
        "Ruas estreitas, colinas, vistas sobre o Tejo e histórias que só quem vive a cidade sabe contar. A bordo de um TukTuk elétrico, protegido da chuva e do vento, descobre os bairros históricos com conforto, sem pressa e sem grupos.",
        "Cada passeio é privado: apenas você, os seus e um guia local certificado. O percurso adapta-se ao seu ritmo, às suas paragens e ao que mais lhe interessa ver.",
      ],
      points: [
        { title: "Privado", text: "O TukTuk é só para o seu grupo, até 6 passageiros." },
        { title: "Confortável", text: "Veículo elétrico com proteção contra chuva e vento." },
        { title: "Pessoal", text: "Um guia que conhece a cidade e adapta o percurso a você." },
      ],
      imageAlt: "Miradouro de Lisboa ao entardecer com os telhados da cidade",
    },
    featured: {
      kicker: "Passeio em destaque",
      title: "Alfama, Mouraria & Graça",
      body: "O coração antigo de Lisboa: três bairros históricos, miradouros e paragens para fotografias, num passeio privado conduzido pelo Pedro.",
      price: "150",
      currency: "€",
      priceNote: "valor total do passeio privado",
      facts: [
        { term: "Duração", value: "1h30" },
        { term: "Capacidade", value: "Até 6 passageiros" },
        { term: "Idiomas", value: "Português, Inglês, Espanhol e Francês" },
        { term: "Partida e chegada", value: "Rua do Comércio, 39, Lisboa" },
      ],
      imageAlt: "Alfama, Mouraria e Graça — bairros históricos de Lisboa",
    },
    why: {
      kicker: "Porque escolher",
      title: "Porque escolher a Tuktukpedrolisbon?",
      items: [
        {
          title: "Passeios privados e personalizados",
          text: "O percurso é definido consigo. Sem grupos, sem horários rígidos, sem pressa.",
        },
        {
          title: "Guia local certificado",
          text: "Pedro Azevedo Lemos, com certificação profissional de animação turística e RNAAT 67/2026.",
        },
        {
          title: "Veículo elétrico confortável",
          text: "TukTuk Factory Limo elétrico, com proteção contra chuva e vento e revisões trimestrais.",
        },
        {
          title: "Experiência autêntica em Lisboa",
          text: "Bairros históricos, miradouros e histórias contadas por quem vive a cidade.",
        },
      ],
    },
    guide: {
      kicker: "Conheça o seu guia",
      title: "Pedro Azevedo Lemos",
      body: [
        "Olá, sou o Pedro. Guia local certificado, mostro Lisboa como a vivo: com calma, proximidade e atenção a cada detalhe. Falo português, inglês, espanhol e francês — escolha o idioma e eu trato do resto.",
        "Cresci nesta cidade e conheço as suas ruas, os seus miradouros e as histórias que não vêm nos guias. O meu objetivo é simples: que saia do passeio a sentir que conheceu Lisboa de verdade.",
      ],
      langsLabel: "Idiomas",
      imageAlt: "Pedro Azevedo Lemos, guia local certificado em Lisboa",
      cta: "Conhecer o Pedro",
    },
    reviews: {
      kicker: "Avaliações",
      title: "A confiança de quem já viajou connosco.",
      body: "A qualidade de um passeio privado mede-se pela experiência de quem o vive. Estas são as avaliações publicadas no perfil de Google da Tuktukpedrolisbon.",
      note: "Classificação e número de avaliações indicados pelo operador, com base no perfil de Google Business Profile. Consulte as avaliações originais na fonte.",
      cta: "Ver avaliações no Google",
    },
    gallery: {
      kicker: "Galeria",
      title: "Momentos de Lisboa",
      body: "O TukTuk, o guia, os bairros históricos e os miradouros. Uma amostra do que vai encontrar pelo caminho.",
      cta: "Ver galeria completa",
    },
    finalCta: {
      title: "Pronto para descobrir a Lisboa autêntica?",
      body: "Reserve o seu passeio privado com o Pedro e conheça a cidade através dos olhos de um guia local certificado.",
      cta: "Reservar Passeio Privado",
      secondary: "Falar no WhatsApp",
    },
  },

  about: {
    hero: {
      kicker: "Sobre nós",
      title: "Lisboa não é apenas uma cidade para visitar. É uma cidade para sentir.",
      intro:
        "A Tuktukpedrolisbon nasceu de uma ideia simples: mostrar Lisboa como ela é vivida, e não apenas como é visitada.",
      imageAlt: "Rua histórica de Lisboa com o elétrico amarelo",
    },
    story: {
      title: "O Pedro e a cidade",
      body: [
        "Pedro Azevedo Lemos cresceu em Lisboa e passou anos a percorrer a cidade a pé, de elétrico e nas suas colinas. O que começou por ser hábito tornou-se conhecimento: as ruas que sobem para os miradouros, as horas em que a luz é melhor, os sítios onde as histórias se contam melhor.",
        "Depois veio a certificação profissional de animação turística e, com ela, a vontade de transformar esse conhecimento em experiências privadas. Hoje conduz um TukTuk Factory Limo elétrico e recebe visitantes de todo o mundo — em português, inglês, espanhol e francês.",
        "A filosofia mantém-se a mesma desde o primeiro dia: poucos passeios por dia, atenção total a cada grupo e a liberdade de mudar o percurso quando algo desperta mais interesse.",
      ],
    },
    certification: {
      title: "Certificação e identificação da atividade",
      body: "A atividade é desenvolvida por profissional certificado, com identificação legal do operador. Estes dados constam do rodapé de todas as páginas e estão disponíveis para consulta.",
      items: [
        { term: "Responsável", value: "Pedro Azevedo Lemos" },
        { term: "RNAAT", value: "67/2026" },
        { term: "Certificação", value: "Certificado Profissional de Animação Turística" },
        { term: "Frota", value: "1 veículo — TukTuk Factory Limo elétrico" },
        { term: "Horário", value: "Todos os dias, das 08h00 às 18h00" },
      ],
    },
    values: {
      title: "O que valorizamos",
      items: [
        { title: "Exclusividade", text: "Passeios privados, sem grupos e sem partilha com outros visitantes." },
        { title: "Confiança", text: "Profissional certificado e atividade devidamente identificada." },
        { title: "Autenticidade", text: "Conhecimento local e proximidade com a cidade real." },
        { title: "Conforto", text: "Veículo elétrico com proteção contra chuva e vento." },
        { title: "Flexibilidade", text: "Experiências adaptadas às preferências de cada grupo." },
      ],
    },
    cta: {
      title: "Vamos conhecer Lisboa juntos?",
      body: "Veja os passeios disponíveis ou reserve diretamente o seu passeio privado.",
      cta: "Ver passeios",
    },
  },

  tours: {
    index: {
      kicker: "Passeios e experiências",
      title: "Três formas de conhecer Lisboa.",
      intro:
        "Um passeio clássico pelos bairros históricos, uma experiência desenhada por você ou um serviço especial sob consulta. Todos privados, todos com guia local certificado.",
      cardCta: "Consultar detalhes",
      fromLabel: "A partir de",
      onRequest: "Sob consulta",
    },
    alfama: {
      kicker: "Passeio 1",
      title: "Alfama, Mouraria & Graça",
      intro:
        "O coração antigo de Lisboa em 1h30: os bairros mais antigos, miradouros sobre o Tejo e paragens para fotografias, num TukTuk privado conduzido pelo Pedro.",
      price: "150",
      currency: "€",
      priceNote:
        "Valor total do passeio privado. Confirmado no momento do pedido de reserva, antes de qualquer pagamento.",
      overview: {
        title: "O que vai sentir",
        body: [
          "Alfama é o bairro mais antigo da cidade: ruas estreitas, roupa estendida, fado que sai das janelas. A Mouraria, logo ao lado, é onde Lisboa mistura origens e sotaques. A Graça sobe até aos miradouros, onde a cidade se vê de cima e o Tejo aparece ao fundo.",
          "O percurso é feito ao seu ritmo. Há tempo para parar, fotografar, fazer uma pergunta ou simplesmente ficar a olhar. O Pedro adapta as paragens ao que mais lhe interessar.",
        ],
      },
      itinerary: {
        title: "Percurso",
        stops: [
          { name: "Alfama", text: "O bairro mais antigo de Lisboa, entre a Sé e o rio." },
          { name: "Mouraria", text: "Ruas de origem mourisca, hoje o bairro mais multicultural da cidade." },
          { name: "Graça", text: "Colinas, miradouros e a vista sobre o castelo e o Tejo." },
          { name: "Miradouros", text: "Paragens para fotografias nos pontos altos da cidade." },
        ],
        note: "O itinerário exato é combinado no início do passeio e pode variar conforme o trânsito, o tempo e as preferências do grupo.",
      },
      included: {
        title: "Incluído",
        items: [
          "Visita guiada por guia local certificado.",
          "Passeio privado no TukTuk, até 6 passageiros.",
          "Paragens para fotografias nos miradouros.",
          "Combustível e seguro do veículo.",
        ],
      },
      notIncluded: {
        title: "Não incluído",
        items: ["Despesas pessoais.", "Entradas em monumentos ou museus.", "Consumos em cafés e restaurantes."],
      },
      facts: [
        { term: "Duração", value: "1h30" },
        { term: "Preço", value: "150 €" },
        { term: "Capacidade", value: "Até 6 passageiros" },
        { term: "Idiomas", value: "Português, Inglês, Espanhol e Francês" },
        { term: "Partida", value: "Rua do Comércio, 39, Lisboa" },
        { term: "Disponibilidade", value: "Todos os dias, das 08h00 às 18h00" },
      ],
      cta: "Reservar este passeio",
      imageAlt: "Telhados e cúpula do Panteão Nacional vistos de Alfama",
    },
    custom: {
      kicker: "Passeio 2",
      title: "Passeios personalizados",
      intro:
        "Se tem uma ideia própria de Lisboa, construímos o passeio à sua medida. Duração, locais, ritmo e idioma definidos por você.",
      points: [
        { title: "Duração à escolha", text: "De uma hora a um dia inteiro, conforme o que quer ver." },
        { title: "Locais à escolha", text: "Bairros históricos, miradouros, museus ou pontos fora do circuito." },
        { title: "Grupo privado", text: "Até 6 passageiros, com o TukTuk só para o seu grupo." },
      ],
      formTitle: "Pedir uma experiência personalizada",
      formIntro:
        "Preencha os campos abaixo. O Pedro responde com uma proposta de percurso, disponibilidade e valor.",
      cta: "Solicitar uma experiência personalizada",
      imageAlt: "Vista panorâmica sobre os bairros históricos de Lisboa",
    },
    special: {
      kicker: "Passeio 3",
      title: "Experiências especiais",
      intro:
        "Serviços adicionais preparados à medida, disponíveis sob consulta. Cada pedido é analisado individualmente com o Pedro.",
      items: [
        { title: "Experiências românticas", text: "Passeios a dois, ao entardecer, com um percurso pensado para a ocasião." },
        { title: "Experiências gastronómicas", text: "Combinação do passeio com paragens para provar sabores de Lisboa." },
        { title: "Eventos especiais", text: "Aniversários, pedidos de casamento e ocasiões que merecem um percurso próprio." },
        { title: "Hotéis e agências", text: "Serviço para parceiros, com horários e condições acordados caso a caso." },
        { title: "Passageiros de cruzeiros", text: "Passeios ajustados à escala do navio e ao tempo disponível em terra." },
      ],
      note: "Preços e condições das experiências especiais são apresentados apenas após consulta. Nenhum valor é indicado antecipadamente sem confirmação do operador.",
      cta: "Consultar disponibilidade",
      imageAlt: "Miradouro em Lisboa ao pôr do sol",
    },
  },

  fleet: {
    hero: {
      kicker: "A nossa frota",
      title: "Um TukTuk Factory Limo, 100% elétrico.",
      intro:
        "Um único veículo, cuidado ao detalhe e preparado para o conforto de seis passageiros. É assim que percorremos as colinas de Lisboa.",
      imageAlt: "TukTuk Factory Limo elétrico em Lisboa",
    },
    specs: {
      title: "Características",
      items: [
        { term: "Modelo", value: "TukTuk Factory Limo" },
        { term: "Motorização", value: "Elétrica" },
        { term: "Capacidade máxima", value: "6 passageiros" },
        { term: "Proteção", value: "Chuva e vento" },
        { term: "Manutenção", value: "Revisões trimestrais" },
        { term: "Quantidade", value: "1 veículo" },
      ],
    },
    comfort: {
      kicker: "Conforto",
      title: "Pensado para as ruas de Lisboa.",
      body: [
        "As ruas de Alfama são estreitas, as colinas da Graça são íngremes e o vento junto ao Tejo faz-se sentir. O TukTuk Factory Limo resolve isso: passa onde um autocarro não passa e protege do tempo sem fechar o grupo numa caixa.",
        "A motorização elétrica torna o percurso silencioso e sem emissões locais — consegue ouvir a cidade e as histórias ao mesmo tempo.",
      ],
      items: [
        { title: "Silencioso", text: "Motor elétrico, sem ruído de motor a combustão." },
        { title: "Protegido", text: "Cobertura e laterais contra chuva e vento." },
        { title: "Próximo", text: "Passa em ruas estreitas onde veículos maiores não entram." },
      ],
      imageAlt: "Interior do TukTuk Factory Limo, com lugares para seis passageiros",
    },
    maintenance: {
      title: "Manutenção e segurança",
      body: "O veículo é sujeito a revisões trimestrais e verificação regular antes de cada passeio. Não são apresentadas certificações de segurança ou de acessibilidade além das que se encontram documentadas pelo fabricante.",
      note: "Informação sobre características técnicas e certificações sujeita a confirmação documental.",
    },
    cta: {
      title: "Quer conhecer o TukTuk ao vivo?",
      body: "Reserve um passeio e veja o veículo no ponto de encontro, na Rua do Comércio, 39.",
      cta: "Reservar passeio",
    },
  },

  gallery: {
    hero: {
      kicker: "Galeria",
      title: "A experiência, em imagens.",
      intro:
        "O TukTuk, o guia, os bairros históricos e os miradouros. Todas as fotografias têm descrição para leitores de ecrã e motores de pesquisa.",
    },
    categories: [
      {
        id: "tuktuk",
        label: "O nosso TukTuk",
        items: [
          { alt: "TukTuk Factory Limo elétrico estacionado em Lisboa", kind: "wide" },
          { alt: "Detalhe da frente do TukTuk elétrico", kind: "tall" },
        ],
      },
      {
        id: "guide",
        label: "O nosso guia",
        items: [
          { alt: "Pedro Azevedo Lemos, guia local certificado", kind: "tall" },
          { alt: "Pedro a conduzir o TukTuk numa rua de Lisboa", kind: "wide" },
        ],
      },
      {
        id: "lisbon",
        label: "Lisboa histórica",
        items: [
          { alt: "Telhados de Alfama e cúpula do Panteão Nacional", kind: "wide" },
          { alt: "Rua estreita da Mouraria com roupa estendida", kind: "tall" },
          { alt: "Elétrico amarelo numa rua histórica de Lisboa", kind: "wide" },
        ],
      },
      {
        id: "views",
        label: "Miradouros",
        items: [
          { alt: "Miradouro da Graça sobre o castelo de São Jorge", kind: "wide" },
          { alt: "Pôr do sol sobre o rio Tejo visto de um miradouro", kind: "wide" },
        ],
      },
      {
        id: "guests",
        label: "Experiências e passageiros",
        items: [
          { alt: "Passageiros no TukTuk durante um passeio privado", kind: "wide" },
          { alt: "Grupo a fotografar num miradouro de Lisboa", kind: "tall" },
        ],
      },
    ],
    videoTitle: "Vídeos",
    videoBody: "Espaço reservado para vídeos promocionais do TukTuk e dos passeios.",
    note: "Imagens provisórias. Serão substituídas pelas fotografias reais do TukTuk, do Pedro e dos passeios.",
    cta: "Reservar passeio",
  },

  reviews: {
    hero: {
      kicker: "Avaliações",
      title: "O que dizem quem já viajou.",
      intro:
        "A Tuktukpedrolisbon reúne avaliações no perfil de Google Business Profile. Os dados abaixo são os indicados pelo operador e ligam diretamente à fonte original.",
    },
    panel: {
      ratingLabel: "Classificação indicada",
      countLabel: "Avaliações indicadas",
      platformLabel: "Plataforma",
      platformValue: "Google Business Profile",
      cta: "Consultar avaliações originais",
    },
    policy: {
      title: "Transparência nas avaliações",
      body: [
        "Não publicamos testemunhos inventados nem transcrevemos avaliações sem autorização. A classificação apresentada é a indicada pelo operador, com base no perfil de Google, e não constitui uma integração automática em tempo real.",
        "Se pretende ler ou verificar as avaliações, utilize a ligação direta para o perfil oficial. Quando existir uma integração autorizada com a plataforma, esta página será atualizada com os dados verificados.",
      ],
    },
    cta: {
      title: "Quer fazer parte das próximas avaliações?",
      body: "Reserve o seu passeio privado e partilhe a sua experiência.",
      cta: "Reservar passeio",
    },
  },

  booking: {
    hero: {
      kicker: "Reservas",
      title: "Peça o seu passeio privado.",
      intro:
        "Preencha o pedido e o Pedro responde com a disponibilidade e as instruções de pagamento. O pedido não é uma confirmação automática de reserva.",
    },
    form: {
      title: "Pedido de reserva",
      intro: "Leva menos de dois minutos. Os campos com * são obrigatórios.",
      successTitle: "Pedido preparado",
      successBody:
        "Abrimos o WhatsApp com o resumo do seu pedido para enviar ao Pedro. Se a janela não abrir, use os botões abaixo para enviar por WhatsApp ou email.",
      submit: "Enviar pedido de reserva",
      sending: "A preparar o pedido…",
      orWrite: "Ou contacte diretamente",
    },
    conditions: {
      title: "Condições de reserva",
      items: [
        { title: "Antecedência", text: "Recomenda-se o pedido com pelo menos 48 horas de antecedência." },
        {
          title: "Cancelamento",
          text: "Devolução integral até 48 horas antes do passeio. Depois desse prazo, o valor não é reembolsável.",
        },
        {
          title: "Mau tempo",
          text: "Em condições meteorológicas extremas o passeio pode ser cancelado, com proposta de alteração de data.",
        },
        { title: "Pagamento", text: "Pagamento antecipado do valor total, após confirmação de disponibilidade." },
      ],
    },
    payment: {
      title: "Métodos de pagamento aceites",
      items: ["Numerário", "MB WAY", "Cartões Multibanco, Visa e Mastercard", "Link de pagamento Stripe"],
      note: "O pagamento é combinado diretamente com o Pedro depois da confirmação de disponibilidade.",
    },
    children: {
      title: "Crianças",
      body: "Existem condições especiais para crianças dos 3 aos 10 anos. O valor ou desconto aplicável será confirmado no momento do pedido de reserva.",
    },
    images: "As imagens do passeio serão adicionadas antes da publicação.",
  },

  contact: {
    hero: {
      kicker: "Contactos",
      title: "Falamos hoje mesmo.",
      intro:
        "Telefone, WhatsApp, email ou Instagram. Para reservas, o formulário de reserva é o caminho mais rápido.",
    },
    cards: {
      phoneTitle: "Telefone",
      whatsappTitle: "WhatsApp",
      whatsappText: "Resposta habitual em poucas horas, dentro do horário de atividade.",
      emailTitle: "Email",
      instagramTitle: "Instagram",
      addressTitle: "Ponto de encontro",
      hoursTitle: "Horário de atividade",
    },
    map: {
      title: "Onde nos encontra",
      body: "O ponto de encontro é na Rua do Comércio, 39, junto ao Terreiro do Paço. Chegue alguns minutos antes da hora combinada.",
      cta: "Ver localização no mapa",
    },
    form: {
      title: "Enviar mensagem",
      intro: "Para pedidos de reserva, utilize o formulário de reservas.",
      submit: "Enviar mensagem",
      successTitle: "Mensagem preparada",
      successBody: "Abrimos o WhatsApp com a sua mensagem. Se a janela não abrir, use os botões abaixo.",
    },
    cta: {
      title: "Prefere reservar diretamente?",
      body: "O formulário de reserva reúne todos os dados de que o Pedro precisa.",
      cta: "Ir para reservas",
    },
  },

  forms: {
    fields: {
      tour: "Passeio",
      tourPlaceholder: "Selecione o passeio",
      date: "Data pretendida",
      time: "Hora pretendida",
      passengers: "Número de passageiros",
      language: "Idioma pretendido",
      name: "Nome",
      email: "Email",
      phone: "Telefone",
      pickup: "Pretende recolha no hotel?",
      pickupPlaceholder: "Selecione uma opção",
      pickupYes: "Sim",
      pickupNo: "Não",
      pickupLocation: "Local de recolha",
      pickupLocationHint: "Indique o hotel ou a morada, quando aplicável.",
      notes: "Observações adicionais",
      notesPlaceholder: "Preferências, ocasião, mobilidade reduzida, crianças…",
      duration: "Duração pretendida",
      places: "Locais que gostaria de conhecer",
      message: "Mensagem",
      messagePlaceholder: "Como podemos ajudar?",
      subject: "Assunto",
    },
    validation: {
      required: "Campo obrigatório.",
      name: "Indique o seu nome (mínimo 2 caracteres).",
      email: "Indique um email válido.",
      phone: "Indique um telefone válido (mínimo 9 dígitos).",
      date: "Indique uma data válida.",
      datePast: "A data deve ser hoje ou futura.",
      time: "Indique uma hora entre as 08h00 e as 18h00.",
      passengers: "Indique entre 1 e 6 passageiros.",
      tour: "Selecione um passeio.",
      pickupLocation: "Indique o local de recolha.",
      message: "Escreva uma mensagem com pelo menos 10 caracteres.",
      spam: "Não foi possível validar o formulário. Tente novamente.",
    },
    options: {
      languages: ["Português", "Inglês", "Espanhol", "Francês"],
      tours: [
        { value: "alfama", label: "Alfama, Mouraria & Graça — 1h30 · 150 €" },
        { value: "custom", label: "Passeio personalizado — sob consulta" },
        { value: "special", label: "Experiência especial — sob consulta" },
      ],
    },
    whatsapp: {
      bookingHeader: "Novo pedido de reserva — Tuktukpedrolisbon",
      customHeader: "Novo pedido de experiência personalizada — Tuktukpedrolisbon",
      contactHeader: "Nova mensagem do site — Tuktukpedrolisbon",
      fallbackWhatsapp: "Enviar por WhatsApp",
      fallbackEmail: "Enviar por email",
    },
  },

  footer: {
    tagline: "Passeios privados de TukTuk em Lisboa com guia local certificado.",
    navTitle: "Navegação",
    legalTitle: "Informação legal",
    contactTitle: "Contacto",
    socialTitle: "Redes sociais",
    legal: {
      terms: "Termos e Condições",
      privacy: "Política de Privacidade",
      cookies: "Política de Cookies",
      complaints: "Livro de Reclamações Eletrónico",
      complaintsUrl: "https://www.livroreclamacoes.pt/",
    },
    rights: "Todos os direitos reservados.",
    note: "Certificado Profissional de Animação Turística.",
  },

  cookies: {
    title: "Utilizamos cookies",
    body: "Usamos apenas cookies necessários ao funcionamento do site. Com o seu consentimento, podemos também usar cookies de medição para melhorar a experiência.",
    accept: "Aceitar",
    reject: "Recusar",
    more: "Saber mais",
    link: "Política de Cookies",
  },

  legal: {
    updated: "Última atualização",
    reviewNote:
      "Texto-base, sujeito a validação jurídica e confirmação pelo operador antes da publicação definitiva.",
    terms: {
      kicker: "Informação legal",
      title: "Termos e Condições",
      sections: [
        {
          heading: "1. Identificação do operador",
          paragraphs: [
            "Este site é operado por Tuktukpedrolisbon — Lisbon Premium Private Tours, com o responsável Pedro Azevedo Lemos, RNAAT 67/2026, ponto de encontro na Rua do Comércio, 39, 1100-150 Lisboa.",
          ],
        },
        {
          heading: "2. Objeto",
          paragraphs: [
            "A Tuktukpedrolisbon presta serviços de passeios privados de TukTuk em Lisboa, com guia local certificado, nas condições descritas nas páginas dos passeios e no momento do pedido de reserva.",
          ],
        },
        {
          heading: "3. Pedidos de reserva",
          paragraphs: [
            "O envio do formulário constitui um pedido de reserva e não uma confirmação automática. A reserva considera-se confirmada apenas após resposta do operador, com indicação de disponibilidade e instruções de pagamento.",
          ],
        },
        {
          heading: "4. Preços e pagamentos",
          paragraphs: [
            "Os preços são apresentados em euros. O pagamento é antecipado, após confirmação de disponibilidade, e pode ser efetuado em numerário, MB WAY, cartões Multibanco, Visa ou Mastercard, ou por link de pagamento Stripe.",
          ],
        },
        {
          heading: "5. Cancelamentos e alterações",
          paragraphs: [
            "Recomenda-se a reserva com pelo menos 48 horas de antecedência. O cancelamento com devolução integral é possível até 48 horas antes do passeio. Após esse prazo, o valor não é reembolsável.",
            "Em condições meteorológicas extremas, o passeio pode ser cancelado pelo operador, sendo proposta uma alteração de data ou a devolução do valor pago.",
          ],
        },
        {
          heading: "6. Crianças",
          paragraphs: [
            "Existem condições especiais para crianças dos 3 aos 10 anos. O valor aplicável é confirmado no momento do pedido de reserva.",
          ],
        },
        {
          heading: "7. Responsabilidade",
          paragraphs: [
            "O operador compromete-se a prestar o serviço com diligência e a cumprir a legislação aplicável à atividade de animação turística. O cliente compromete-se a fornecer informação correta no pedido e a respeitar as indicações de segurança durante o passeio.",
          ],
        },
        {
          heading: "8. Reclamações",
          paragraphs: [
            "Para apresentar reclamação, o cliente pode recorrer ao Livro de Reclamações Eletrónico, disponível em livroreclamacoes.pt, ou contactar diretamente o operador.",
          ],
        },
      ],
    },
    privacy: {
      kicker: "Informação legal",
      title: "Política de Privacidade",
      sections: [
        {
          heading: "1. Responsável pelo tratamento",
          paragraphs: [
            "Os dados pessoais recolhidos através deste site são tratados por Tuktukpedrolisbon, representada por Pedro Azevedo Lemos, contactável em pedroazevedolemos@gmail.com.",
          ],
        },
        {
          heading: "2. Dados recolhidos",
          paragraphs: [
            "Recolhemos apenas os dados necessários para responder a pedidos de reserva e de contacto: nome, email, telefone, data e hora pretendidas, número de passageiros, idioma, local de recolha e observações que o cliente decida partilhar.",
          ],
        },
        {
          heading: "3. Finalidade e fundamento",
          paragraphs: [
            "Os dados são utilizados para responder ao pedido, confirmar disponibilidade, gerir a reserva e cumprir obrigações legais. O tratamento baseia-se na execução do serviço solicitado e no consentimento do titular.",
          ],
        },
        {
          heading: "4. Conservação",
          paragraphs: [
            "Os dados são conservados apenas durante o período necessário às finalidades descritas e aos prazos legais aplicáveis, sendo depois eliminados.",
          ],
        },
        {
          heading: "5. Partilha com terceiros",
          paragraphs: [
            "Os dados não são vendidos nem partilhados para fins de marketing. Podem ser transmitidos a prestadores estritamente necessários à execução do serviço, como meios de pagamento, sempre com garantias de confidencialidade.",
          ],
        },
        {
          heading: "6. Direitos do titular",
          paragraphs: [
            "O titular pode solicitar acesso, retificação, eliminação, limitação ou portabilidade dos seus dados, bem como opor-se ao tratamento, através do email indicado. Pode ainda apresentar reclamação à Comissão Nacional de Proteção de Dados.",
          ],
        },
      ],
    },
    cookiesPage: {
      kicker: "Informação legal",
      title: "Política de Cookies",
      sections: [
        {
          heading: "1. O que são cookies",
          paragraphs: [
            "Cookies são pequenos ficheiros guardados no dispositivo do visitante que permitem reconhecer preferências e melhorar a experiência de navegação.",
          ],
        },
        {
          heading: "2. Cookies utilizados",
          paragraphs: [
            "Este site utiliza cookies estritamente necessários ao seu funcionamento, como a memorização do idioma e do consentimento de cookies. Com o consentimento do visitante, podem ser utilizados cookies de medição de audiência.",
          ],
        },
        {
          heading: "3. Gestão do consentimento",
          paragraphs: [
            "O visitante pode aceitar ou recusar cookies não essenciais no aviso apresentado no primeiro acesso, e pode alterar a sua escolha em qualquer momento através das definições do navegador.",
          ],
        },
        {
          heading: "4. Cookies de terceiros",
          paragraphs: [
            "Quando existirem conteúdos incorporados, como mapas, esses serviços podem definir cookies próprios, sujeitos às políticas dos respetivos fornecedores.",
          ],
        },
      ],
    },
  },

  notFound: {
    title: "Página não encontrada",
    body: "A página que procura não existe ou foi movida.",
    cta: "Voltar ao início",
  },

  error: {
    title: "Não foi possível carregar a página",
    body: "Ocorreu um erro inesperado. Tente atualizar a página ou voltar ao início.",
    retry: "Tentar novamente",
    cta: "Voltar ao início",
  },
};

export type Content = typeof pt;
