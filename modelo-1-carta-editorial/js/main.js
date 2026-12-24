(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  };

  const createCameraPlaceholder = (title, hint) => {
    const box = document.createElement("div");
    box.className = "photo-placeholder";
    box.innerHTML = `
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
        <circle cx="12" cy="13" r="4"></circle>
      </svg>
    `;

    const titleEl = document.createElement("p");
    titleEl.className = "placeholder-title";
    titleEl.textContent = title || "Foto";

    const hintEl = document.createElement("p");
    hintEl.className = "placeholder-hint";
    hintEl.textContent = hint || "Espaço reservado para foto";

    box.appendChild(titleEl);
    box.appendChild(hintEl);
    return box;
  };

  // Preenche meta e envelope
  if (content.meta && content.meta.pageTitle) {
    document.title = content.meta.pageTitle;
  }

  setText("envelope-eyebrow", content.envelope.eyebrow);
  setText("envelope-recipient", content.envelope.title);
  setText("envelope-hint", content.envelope.hint);
  setText("envelope-date", content.specialDate);
  setText("open-letter-btn", content.envelope.buttonText);
  setText("envelope-sender", content.envelope.senderLabel);

  // Preenche cabeçalho e parágrafos da carta
  setText("topbar-label", content.header.topbarLabel);
  setText("letter-kicker", content.header.kicker);
  setText("letter-heading", content.header.title);
  setText("letter-subtitle", content.header.subtitle);
  setText("letter-date-line", content.header.dateLine);

  const paragraphsContainer = document.getElementById("letter-paragraphs");
  if (paragraphsContainer && Array.isArray(content.paragraphs)) {
    content.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      paragraphsContainer.appendChild(p);
    });
  }

  // Preenche linha do tempo
  setText("timeline-kicker", content.timeline.kicker);
  setText("timeline-heading", content.timeline.title);

  const timelineList = document.getElementById("timeline-list");
  if (timelineList && Array.isArray(content.timeline.items)) {
    content.timeline.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item";

      const dateSpan = document.createElement("span");
      dateSpan.className = "timeline-date";
      dateSpan.textContent = item.date;

      const titleEl = document.createElement("h4");
      titleEl.className = "timeline-title";
      titleEl.textContent = item.title;

      const descEl = document.createElement("p");
      descEl.className = "timeline-desc";
      descEl.textContent = item.description;

      li.appendChild(dateSpan);
      li.appendChild(titleEl);
      li.appendChild(descEl);
      timelineList.appendChild(li);
    });
  }

  // Preenche galeria de fotos com fallback autossuficiente
  setText("gallery-kicker", content.gallery.kicker);
  setText("gallery-heading", content.gallery.title);

  const photoGrid = document.getElementById("photo-grid");
  if (photoGrid && Array.isArray(content.gallery.photos)) {
    content.gallery.photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "photo-card";

      const frame = document.createElement("div");
      frame.className = "photo-frame";

      const fallbackTitle = photo.placeholderTitle || `Foto ${index + 1}`;
      const fallbackHint = photo.placeholderHint || "Espaço reservado para foto";

      if (photo.src && photo.src.trim() !== "") {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || fallbackTitle;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          frame.innerHTML = "";
          frame.appendChild(createCameraPlaceholder(fallbackTitle, fallbackHint));
        });
        frame.appendChild(img);
      } else {
        frame.appendChild(createCameraPlaceholder(fallbackTitle, fallbackHint));
      }

      const figcaption = document.createElement("figcaption");
      figcaption.className = "photo-caption";
      figcaption.textContent = photo.caption || "";

      figure.appendChild(frame);
      figure.appendChild(figcaption);
      photoGrid.appendChild(figure);
    });
  }

  // Preenche fechamento e assinatura
  setText("closing-message", content.closing.message);
  setText("signature-phrase", content.closing.phrase);
  setText("signature-name", content.closing.signature);
  setText("signature-date", content.closing.date);

  // Interação: Abrir e fechar carta
  const envelopeScreen = document.getElementById("envelope-screen");
  const letterView = document.getElementById("letter-view");
  const openBtn = document.getElementById("open-letter-btn");
  const closeBtn = document.getElementById("close-letter-btn");
  const backToTopBtn = document.getElementById("back-to-top-btn");
  const letterHeading = document.getElementById("letter-heading");

  let isOpening = false;

  const openLetter = () => {
    if (isOpening || !envelopeScreen || !letterView || !openBtn) return;
    isOpening = true;
    openBtn.disabled = true;
    openBtn.setAttribute("aria-expanded", "true");

    const showLetter = () => {
      envelopeScreen.hidden = true;
      envelopeScreen.classList.remove("is-leaving");
      document.body.classList.remove("is-sealed");
      letterView.hidden = false;
      isOpening = false;
      openBtn.disabled = false;
      window.scrollTo(0, 0);
      if (letterHeading) {
        letterHeading.focus({ preventScroll: true });
      }
    };

    if (prefersReducedMotion) {
      showLetter();
    } else {
      envelopeScreen.classList.add("is-leaving");
      window.setTimeout(showLetter, 360);
    }
  };

  const closeLetter = () => {
    if (!envelopeScreen || !letterView || !openBtn) return;
    isOpening = false;
    openBtn.disabled = false;
    envelopeScreen.classList.remove("is-leaving");
    letterView.hidden = true;
    envelopeScreen.hidden = false;
    document.body.classList.add("is-sealed");
    openBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    openBtn.focus();
  };

  if (openBtn) openBtn.addEventListener("click", openLetter);
  if (closeBtn) closeBtn.addEventListener("click", closeLetter);
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
