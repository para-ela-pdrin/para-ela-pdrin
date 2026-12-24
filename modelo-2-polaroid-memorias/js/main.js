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

  // Tenta calcular dias caso a data XX-XX-2026 tenha sido substituída por DD-MM-YYYY
  const parseBrazilianDate = (str) => {
    if (!str || typeof str !== "string") return null;
    const match = str.trim().match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
    if (!match) return null;
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  };

  const createPolaroidPlaceholder = (title, hint) => {
    const box = document.createElement("div");
    box.className = "polaroid-placeholder";
    box.innerHTML = `
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

  // Meta e Hero
  if (content.meta && content.meta.pageTitle) {
    document.title = content.meta.pageTitle;
  }

  setText("hero-badge", content.hero.badge);
  setText("hero-title", content.hero.title);
  setText("hero-subtitle", content.hero.subtitle);
  setText("hero-cta", content.hero.ctaText);

  // Contador / Destaque de data
  setText("counter-label", content.counter.label);
  const parsedDate = parseBrazilianDate(content.specialDate);
  if (parsedDate) {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diffDays = Math.floor((startOfToday - parsedDate) / (1000 * 60 * 60 * 24));
    if (diffDays >= 0) {
      const labelDia = diffDays === 1 ? "1 dia juntos" : `${diffDays} dias juntos`;
      setText("counter-value", labelDia);
    } else {
      const remaining = Math.abs(diffDays);
      setText("counter-value", `Faltam ${remaining} ${remaining === 1 ? "dia" : "dias"}`);
    }
    setText("counter-note", `${content.counter.activeNotePrefix} ${content.specialDate}`);
  } else {
    setText("counter-value", content.counter.placeholderValue);
    setText("counter-note", content.counter.placeholderNote);
  }

  // Galeria Polaroid
  setText("gallery-kicker", content.gallery.kicker);
  setText("gallery-title", content.gallery.title);
  setText("gallery-subtitle", content.gallery.subtitle);

  const grid = document.getElementById("polaroid-grid");
  if (grid && Array.isArray(content.gallery.photos)) {
    content.gallery.photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "polaroid-card";

      const tape = document.createElement("div");
      tape.className = "polaroid-tape";
      tape.setAttribute("aria-hidden", "true");

      const photoBox = document.createElement("div");
      photoBox.className = "polaroid-photo";

      const fallbackTitle = photo.placeholderTitle || `Foto ${index + 1}`;
      const fallbackHint = photo.placeholderHint || "Espaço reservado para foto";

      if (photo.src && photo.src.trim() !== "") {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || fallbackTitle;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          photoBox.innerHTML = "";
          photoBox.appendChild(createPolaroidPlaceholder(fallbackTitle, fallbackHint));
        });
        photoBox.appendChild(img);
      } else {
        photoBox.appendChild(createPolaroidPlaceholder(fallbackTitle, fallbackHint));
      }

      const figcaption = document.createElement("figcaption");
      figcaption.className = "polaroid-caption";

      const captionTitle = document.createElement("span");
      captionTitle.className = "polaroid-caption-title";
      captionTitle.textContent = photo.caption || "";
      figcaption.appendChild(captionTitle);

      if (photo.dateLabel) {
        const captionDate = document.createElement("span");
        captionDate.className = "polaroid-caption-date";
        captionDate.textContent = photo.dateLabel;
        figcaption.appendChild(captionDate);
      }

      figure.appendChild(tape);
      figure.appendChild(photoBox);
      figure.appendChild(figcaption);
      grid.appendChild(figure);
    });
  }

  // Bloco de declaração
  setText("declaration-title", content.declaration.title);
  const noteBody = document.getElementById("declaration-paragraphs");
  if (noteBody && Array.isArray(content.declaration.paragraphs)) {
    content.declaration.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      noteBody.appendChild(p);
    });
  }
  setText("declaration-closing", content.declaration.closingPhrase);
  setText("declaration-signature", content.declaration.signature);
  setText("declaration-date", content.declaration.date);

  // Surpresa Interativa
  const surpriseBtn = document.getElementById("surprise-btn");
  const surpriseCard = document.getElementById("surprise-card");
  const celebrationLayer = document.getElementById("celebration-layer");

  setText("surprise-btn", content.surprise.buttonText);
  setText("surprise-title", content.surprise.title);
  setText("surprise-message", content.surprise.message);
  setText("surprise-footer", content.surprise.footer);
  setText("site-footer-text", content.footerText);

  const launchCelebration = () => {
    if (prefersReducedMotion || !celebrationLayer) return;

    const heartSymbols = ["♥", "♡", "❤"];
    const confettiColors = ["#D94872", "#F28BA8", "#FAD6C8", "#E6B89C", "#BA345B"];

    // Limpa excesso se usuário clicar várias vezes
    if (celebrationLayer.childElementCount > 90) {
      celebrationLayer.innerHTML = "";
    }

    for (let i = 0; i < 16; i++) {
      const heart = document.createElement("span");
      heart.className = "particle";
      heart.textContent = heartSymbols[i % heartSymbols.length];
      heart.style.left = `${8 + Math.random() * 84}%`;
      heart.style.color = confettiColors[i % confettiColors.length];
      heart.style.setProperty("--duration", `${2.5 + Math.random() * 1.4}s`);
      heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
      heart.style.setProperty("--spin", `${(Math.random() - 0.5) * 40}deg`);
      celebrationLayer.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove(), { once: true });
    }

    for (let i = 0; i < 20; i++) {
      const dot = document.createElement("span");
      dot.className = "confetti-dot";
      dot.style.left = `${5 + Math.random() * 90}%`;
      dot.style.backgroundColor = confettiColors[i % confettiColors.length];
      dot.style.setProperty("--duration", `${2.2 + Math.random() * 1.3}s`);
      dot.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
      dot.style.setProperty("--spin", `${180 + Math.random() * 360}deg`);
      celebrationLayer.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
    }
  };

  if (surpriseBtn && surpriseCard) {
    surpriseBtn.addEventListener("click", () => {
      const isHidden = surpriseCard.hidden;
      if (isHidden) {
        surpriseCard.hidden = false;
        surpriseBtn.setAttribute("aria-expanded", "true");
        surpriseBtn.textContent = content.surprise.buttonOpenedText;
      }
      launchCelebration();
    });
  }
})();
