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

  const createNightPlaceholder = (title, hint) => {
    const box = document.createElement("div");
    box.className = "slide-placeholder";
    box.innerHTML = `
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

  setText("hero-kicker", content.hero.kicker);
  setText("hero-title", content.hero.title);
  setText("hero-subtitle", content.hero.subtitle);
  setText("hero-date", content.hero.dateLabel);
  setText("hero-cta", content.hero.ctaText);

  // Citações
  setText("quotes-kicker", content.quotes.kicker);
  setText("quotes-heading", content.quotes.title);

  const quotesGrid = document.getElementById("quotes-grid");
  if (quotesGrid && Array.isArray(content.quotes.items)) {
    content.quotes.items.forEach((quote) => {
      const card = document.createElement("blockquote");
      card.className = "quote-card";

      const mark = document.createElement("span");
      mark.className = "quote-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "“";

      const p = document.createElement("p");
      p.className = "quote-text";
      p.textContent = quote.text;

      const tag = document.createElement("footer");
      tag.className = "quote-tag";
      tag.textContent = quote.tag;

      card.appendChild(mark);
      card.appendChild(p);
      card.appendChild(tag);
      quotesGrid.appendChild(card);
    });
  }

  // Galeria Horizontal
  setText("gallery-kicker", content.gallery.kicker);
  setText("gallery-heading", content.gallery.title);
  setText("gallery-hint", content.gallery.hint);

  const track = document.getElementById("gallery-track");
  const dotsWrap = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  const slides = [];
  const dots = [];

  if (track && Array.isArray(content.gallery.photos)) {
    content.gallery.photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "slide-card";

      const media = document.createElement("div");
      media.className = "slide-media";

      const fallbackTitle = photo.placeholderTitle || `Foto ${index + 1}`;
      const fallbackHint = photo.placeholderHint || "Espaço reservado para foto";

      if (photo.src && photo.src.trim() !== "") {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || fallbackTitle;
        img.loading = "lazy";
        img.addEventListener("error", () => {
          media.innerHTML = "";
          media.appendChild(createNightPlaceholder(fallbackTitle, fallbackHint));
        });
        media.appendChild(img);
      } else {
        media.appendChild(createNightPlaceholder(fallbackTitle, fallbackHint));
      }

      const figcaption = document.createElement("figcaption");
      figcaption.className = "slide-caption";

      const captionText = document.createElement("p");
      captionText.className = "slide-caption-text";
      captionText.textContent = photo.caption || "";

      const captionMeta = document.createElement("span");
      captionMeta.className = "slide-caption-meta";
      captionMeta.textContent = photo.meta || "";

      figcaption.appendChild(captionText);
      figcaption.appendChild(captionMeta);

      figure.appendChild(media);
      figure.appendChild(figcaption);
      track.appendChild(figure);
      slides.push(figure);

      if (dotsWrap) {
        const dotBtn = document.createElement("button");
        dotBtn.type = "button";
        dotBtn.className = "dot-btn" + (index === 0 ? " is-active" : "");
        dotBtn.setAttribute("aria-label", `Ir para foto ${index + 1}`);
        dotBtn.addEventListener("click", () => {
          figure.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            inline: "center",
            block: "nearest"
          });
        });
        dotsWrap.appendChild(dotBtn);
        dots.push(dotBtn);
      }
    });
  }

  let activeSlide = 0;

  const updateActiveDot = (index) => {
    activeSlide = index;
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });
  };

  if (track && slides.length > 0) {
    let scrollTimer = null;
    track.addEventListener("scroll", () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let minDistance = Infinity;

        slides.forEach((slide, i) => {
          const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
          const dist = Math.abs(trackCenter - slideCenter);
          if (dist < minDistance) {
            minDistance = dist;
            closestIndex = i;
          }
        });
        updateActiveDot(closestIndex);
      }, 60);
    }, { passive: true });

    const goToSlide = (targetIndex) => {
      const clamped = (targetIndex + slides.length) % slides.length;
      slides[clamped].scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest"
      });
      updateActiveDot(clamped);
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToSlide(activeSlide - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToSlide(activeSlide + 1));
    }
  }

  // Declaração
  setText("declaration-kicker", content.declaration.kicker);
  setText("declaration-heading", content.declaration.title);

  const bodyWrap = document.getElementById("declaration-body");
  if (bodyWrap && Array.isArray(content.declaration.paragraphs)) {
    content.declaration.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyWrap.appendChild(p);
    });
  }

  // Fechamento
  setText("closing-statement", content.closing.statement);
  setText("closing-phrase", content.closing.phrase);
  setText("closing-signature", content.closing.signature);
  setText("closing-date", content.closing.date);

  // Revelação suave ao rolar a página
  const revealTargets = document.querySelectorAll(".reveal-on-scroll");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }
})();
