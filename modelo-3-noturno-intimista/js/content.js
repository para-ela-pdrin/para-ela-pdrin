/**
 * ============================================================================
 * MODELO 3 — NOTURNO & INTIMISTA
 * Arquivo central de personalização de textos, nomes, datas e fotos.
 *
 * COMO EDITAR:
 * 1. Substitua "[Nome Dela]" pelo nome da destinatária.
 * 2. Atualize "XX-XX-2026" com a data especial de vocês.
 * 3. Personalize as citações, parágrafos da declaração e legendas.
 * 4. Para usar fotos reais: crie a pasta "assets/images/" dentro de
 *    "modelo-3-noturno-intimista/" e informe o caminho relativo em `src`
 *    (ex.: "./assets/images/foto-1.jpg").
 * ============================================================================
 */

window.SITE_CONTENT = {
  meta: {
    pageTitle: "Para [Nome Dela] — Sob a Luz da Nossa História"
  },

  recipientName: "[Nome Dela]",
  senderName: "Pedro Henrique",
  specialDate: "XX-XX-2026",

  hero: {
    kicker: "De Pedro Henrique para [Nome Dela]",
    title: "Quando a noite silencia, é em você que tudo faz sentido",
    subtitle: "Um espaço reservado para dizer, sem pressa, o que o meu coração guarda desde o nosso começo.",
    dateLabel: "XX-XX-2026",
    ctaText: "Entrar na nossa história"
  },

  quotes: {
    kicker: "Fragmentos",
    title: "O que você desperta em mim",
    items: [
      {
        text: "Em um mundo cheio de ruído, você é a minha calma favorita.",
        tag: "Presença"
      },
      {
        text: "Cada detalhe seu transforma um dia comum em lembrança que eu não quero esquecer.",
        tag: "Admiração"
      },
      {
        text: "Não é sobre prometer perfeição; é sobre querer estar ao seu lado em cada capítulo.",
        tag: "Escolha"
      }
    ]
  },

  gallery: {
    kicker: "Cena a cena",
    title: "Retratos da nossa luz",
    hint: "Deslize para o lado para ver todos os momentos",
    photos: [
      {
        // Exemplo quando adicionar foto real: src: "./assets/images/foto-1.jpg",
        src: "",
        alt: "Retrato 1 de Pedro Henrique e [Nome Dela]",
        placeholderTitle: "Foto 1",
        placeholderHint: "Espaço reservado para foto",
        caption: "Onde o seu olhar encontra o meu",
        meta: "Cena 01"
      },
      {
        src: "",
        alt: "Retrato 2 juntos à noite",
        placeholderTitle: "Foto 2",
        placeholderHint: "Espaço reservado para foto",
        caption: "Entre luzes baixas e risos sinceros",
        meta: "Cena 02"
      },
      {
        src: "",
        alt: "Retrato 3 de um momento marcante",
        placeholderTitle: "Foto 3",
        placeholderHint: "Espaço reservado para foto",
        caption: "A nossa data eterna no calendário",
        meta: "XX-XX-2026"
      },
      {
        src: "",
        alt: "Retrato 4 do futuro juntos",
        placeholderTitle: "Foto 4",
        placeholderHint: "Espaço reservado para foto",
        caption: "Tudo o que ainda vamos viver lado a lado",
        meta: "Cena 04"
      }
    ]
  },

  declaration: {
    kicker: "Em palavras sinceras",
    title: "Para [Nome Dela]",
    paragraphs: [
      "[Nome Dela], existem encontros que mudam o ritmo da nossa respiração antes mesmo de a gente perceber. Com você foi assim: aos poucos, cada conversa ganhou profundidade, cada riso ficou mais verdadeiro e cada plano passou a ter o seu nome no meio.",
      "Eu gosto da forma como você é inteira no que sente, da beleza que existe tanto nos seus dias radiantes quanto nos momentos em que só precisamos de silêncio e companhia. Ao seu lado, eu descobri que amar também é descansar.",
      "Que esta página seja um lembrete permanente: independentemente do dia, da hora ou da distância, você tem em mim alguém que te admira, te escolhe e torce por você em tudo."
    ]
  },

  closing: {
    statement: "“Se me perguntassem qual é o lugar onde eu quero ficar, a resposta continuaria sendo ao seu lado.”",
    phrase: "Para sempre seu,",
    signature: "Pedro Henrique",
    date: "XX-XX-2026"
  }
};
