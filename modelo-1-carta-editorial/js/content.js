/**
 * ============================================================================
 * MODELO 1 — CARTA EDITORIAL CLÁSSICA
 * Arquivo central de personalização de textos, nomes, datas e fotos.
 *
 * COMO EDITAR:
 * 1. Substitua "[Nome Dela]" pelo nome da destinatária.
 * 2. Atualize "XX-XX-2026" com a data especial de vocês.
 * 3. Edite os parágrafos da carta, linha do tempo e mensagem final.
 * 4. Para usar fotos reais: crie a pasta "assets/images/" dentro de
 *    "modelo-1-carta-editorial/" e coloque o caminho relativo em `src`
 *    (ex.: "./assets/images/foto-1.jpg").
 * ============================================================================
 */

window.SITE_CONTENT = {
  meta: {
    pageTitle: "Para [Nome Dela] — Uma Carta de Pedro Henrique"
  },

  recipientName: "[Nome Dela]",
  senderName: "Pedro Henrique",
  specialDate: "XX-XX-2026",

  envelope: {
    eyebrow: "Edição Especial • Só Para Você",
    title: "Para [Nome Dela]",
    hint: "Guardei nestas páginas o que o tempo e o coração não deixam passar em branco.",
    buttonText: "Abrir carta",
    senderLabel: "Com carinho, Pedro Henrique"
  },

  header: {
    topbarLabel: "Para [Nome Dela]",
    kicker: "Carta Aberta",
    title: "Meu lugar favorito no mundo tem o seu nome",
    subtitle: "Algumas palavras escritas com calma para lembrar você do quanto transforma os meus dias.",
    dateLine: "Escrito para marcar o dia XX-XX-2026"
  },

  paragraphs: [
    "[Nome Dela], às vezes eu paro por alguns segundos no meio da correria do dia e percebo o quanto tudo ficou mais leve desde que você entrou na minha história. Não é sobre grandes gestos ensaiados, mas sobre a paz que existe quando a gente conversa sobre qualquer coisa e o tempo simplesmente desaparece.",
    "Eu admiro o seu jeito de enxergar os detalhes, a força silenciosa que você carrega e esse sorriso capaz de desmontar qualquer cansaço meu. Estar com você me faz querer ser alguém ainda melhor, mais presente e mais atento a tudo o que construímos juntos.",
    "Se eu pudesse escolher de novo, em qualquer dia e em qualquer lugar, eu continuaria escolhendo caminhar ao seu lado. Obrigado por ser abrigo, riso fácil e a melhor parte dos meus planos para o futuro."
  ],

  timeline: {
    kicker: "Capítulos",
    title: "Nossa Linha do Tempo",
    items: [
      {
        date: "O começo",
        title: "Quando nossos caminhos se cruzaram",
        description: "O instante em que uma conversa despretensiosa começou a mudar a minha rotina."
      },
      {
        date: "XX-XX-2026",
        title: "A nossa data especial",
        description: "Um marco guardado com carinho no calendário e na memória, celebrando o que somos juntos."
      },
      {
        date: "Hoje e sempre",
        title: "Os capítulos que ainda vamos viver",
        description: "Novas viagens, cafés demorados, conquistas e histórias que eu quero dividir com você."
      }
    ]
  },

  gallery: {
    kicker: "Retratos",
    title: "Memórias que eu guardo",
    photos: [
      {
        // Exemplo quando adicionar foto real: src: "./assets/images/foto-1.jpg",
        src: "",
        alt: "Momento especial de Pedro Henrique e [Nome Dela]",
        placeholderTitle: "Foto 1",
        placeholderHint: "Espaço reservado para foto",
        caption: "Um registro nosso para lembrar sempre desse sorriso."
      },
      {
        src: "",
        alt: "Lembrança especial juntos",
        placeholderTitle: "Foto 2",
        placeholderHint: "Espaço reservado para foto",
        caption: "Onde a conversa fluiu e o tempo parou."
      },
      {
        src: "",
        alt: "Passeio inesquecível",
        placeholderTitle: "Foto 3",
        placeholderHint: "Espaço reservado para foto",
        caption: "Um dos meus dias favoritos ao seu lado."
      },
      {
        src: "",
        alt: "Detalhes de nós dois",
        placeholderTitle: "Foto 4",
        placeholderHint: "Espaço reservado para foto",
        caption: "Que nunca faltem motivos para novos retratos."
      }
    ]
  },

  closing: {
    message: "Obrigado por fazer da vida um lugar muito mais bonito de se viver, [Nome Dela].",
    phrase: "Com todo o meu amor,",
    signature: "Pedro Henrique",
    date: "XX-XX-2026"
  }
};
