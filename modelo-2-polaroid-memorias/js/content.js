/**
 * ============================================================================
 * MODELO 2 — POLAROID & MEMÓRIAS
 * Arquivo central de personalização de textos, nomes, datas e fotos.
 *
 * COMO EDITAR:
 * 1. Substitua "[Nome Dela]" pelo nome da destinatária.
 * 2. Atualize "XX-XX-2026" com a data especial de vocês (formato DD-MM-YYYY
 *    ou DD/MM/YYYY — se colocar uma data válida, o contador calcula os dias
 *    automaticamente!).
 * 3. Edite as legendas das Polaroids, os parágrafos e a mensagem surpresa.
 * 4. Para usar fotos reais: crie a pasta "assets/images/" dentro de
 *    "modelo-2-polaroid-memorias/" e informe o caminho relativo em `src`
 *    (ex.: "./assets/images/foto-1.jpg").
 * ============================================================================
 */

window.SITE_CONTENT = {
  meta: {
    pageTitle: "Para [Nome Dela] — Polaroid & Memórias"
  },

  recipientName: "[Nome Dela]",
  senderName: "Pedro Henrique",
  specialDate: "XX-XX-2026",

  hero: {
    badge: "Álbum Afetivo • Pedro Henrique",
    title: "Oi, [Nome Dela]!",
    subtitle: "Reuni alguns pedacinhos do que a gente viveu e do que eu sinto por você em um só lugar.",
    ctaText: "Ver nossas memórias"
  },

  counter: {
    label: "Nossa data especial",
    // Texto exibido enquanto a data estiver como "XX-XX-2026":
    placeholderValue: "Desde XX-XX-2026",
    placeholderNote: "Cada sorriso ao seu lado vale por mil dias.",
    // Texto complementar quando a data real (DD-MM-AAAA) for preenchida:
    activeNotePrefix: "Contando memórias desde"
  },

  gallery: {
    kicker: "Mural de lembranças",
    title: "Nossas Polaroids",
    subtitle: "Cinco momentos que moram no meu lugar favorito da memória.",
    photos: [
      {
        // Exemplo quando adicionar foto real: src: "./assets/images/foto-1.jpg",
        src: "",
        alt: "Foto 1 de Pedro Henrique e [Nome Dela]",
        placeholderTitle: "Foto 1",
        placeholderHint: "Espaço reservado para foto",
        caption: "O sorriso que ilumina o meu dia",
        dateLabel: "Memória #01"
      },
      {
        src: "",
        alt: "Foto 2 de um passeio especial",
        placeholderTitle: "Foto 2",
        placeholderHint: "Espaço reservado para foto",
        caption: "Aquele passeio sem pressa",
        dateLabel: "Memória #02"
      },
      {
        src: "",
        alt: "Foto 3 de um instante espontâneo",
        placeholderTitle: "Foto 3",
        placeholderHint: "Espaço reservado para foto",
        caption: "Risada boa e conversa infinita",
        dateLabel: "XX-XX-2026"
      },
      {
        src: "",
        alt: "Foto 4 de vocês dois juntos",
        placeholderTitle: "Foto 4",
        placeholderHint: "Espaço reservado para foto",
        caption: "Meu abraço preferido",
        dateLabel: "Memória #04"
      },
      {
        src: "",
        alt: "Foto 5 celebrando o amor",
        placeholderTitle: "Foto 5",
        placeholderHint: "Espaço reservado para foto",
        caption: "Só o começo da nossa coleção",
        dateLabel: "Para sempre"
      }
    ]
  },

  declaration: {
    title: "Um bilhete para [Nome Dela]",
    paragraphs: [
      "Tem pessoas que passam pela nossa vida e deixam uma lembrança boa. E tem você, [Nome Dela], que virou o próprio motivo de os meus dias terem mais cor, mais calma e mais sentido.",
      "Eu adoro o jeito como a gente consegue transformar momentos simples em memórias gigantes — seja numa conversa tarde da noite, numa música que toca por acaso ou só por estarmos perto um do outro.",
      "Obrigado por ser exatamente quem você é. Eu guardo cada momento nosso como se fosse uma Polaroid: com carinho, brilho nos olhos e vontade de tirar muitas outras."
    ],
    closingPhrase: "Com carinho,",
    signature: "Pedro Henrique",
    date: "XX-XX-2026"
  },

  surprise: {
    buttonText: "Clique aqui para uma surpresa",
    buttonOpenedText: "Enviar mais corações ♥",
    title: "Surpresa, [Nome Dela]!",
    message: "Se eu pudesse resumir em uma frase o que eu quero para nós dois: que a vida nos dê mil motivos para continuar colecionando fotos, risadas e planos juntos.",
    footer: "Você é a minha melhor escolha, hoje e sempre. — Pedro Henrique"
  },

  footerText: "Feito com carinho por Pedro Henrique • XX-XX-2026"
};
