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
    hintEl.textContent = hint || "Imagem indisponível";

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

  const heroPhotoMedia = document.getElementById("hero-photo-media");
  if (heroPhotoMedia) {
    if (content.hero.featuredImage && content.hero.featuredImage.trim() !== "") {
      const heroImg = document.createElement("img");
      heroImg.src = content.hero.featuredImage;
      heroImg.alt = content.hero.featuredImageAlt || "Julia e Pedro";
      heroImg.loading = "eager";
      heroImg.decoding = "async";
      heroImg.addEventListener("error", () => {
        heroPhotoMedia.innerHTML = "";
        heroPhotoMedia.appendChild(createNightPlaceholder("Julia & Pedro", "Imagem indisponível"));
      });
      heroPhotoMedia.appendChild(heroImg);
    } else {
      heroPhotoMedia.appendChild(createNightPlaceholder("Julia & Pedro", "Imagem indisponível"));
    }
  }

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

      card.appendChild(mark);
      card.appendChild(p);

      if (quote.tag && quote.tag.trim() !== "") {
        const tag = document.createElement("footer");
        tag.className = "quote-tag";
        tag.textContent = quote.tag;
        card.appendChild(tag);
      }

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
      const fallbackHint = photo.placeholderHint || "Imagem indisponível";

      if (photo.src && photo.src.trim() !== "") {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || fallbackTitle;
        img.loading = "lazy";
        img.decoding = "async";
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

      figcaption.appendChild(captionText);

      if (photo.meta && photo.meta.trim() !== "") {
        const captionMeta = document.createElement("span");
        captionMeta.className = "slide-caption-meta";
        captionMeta.textContent = photo.meta;
        figcaption.appendChild(captionMeta);
      }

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
    content.declaration.paragraphs.forEach((item) => {
      const p = document.createElement("p");
      const isObj = item && typeof item === "object";
      const text = isObj ? item.text : item;
      const isHighlighted = Boolean(isObj && item.highlight);

      if (isHighlighted) {
        p.className = "declaration-highlight";
        const strong = document.createElement("strong");
        strong.textContent = text || "";
        p.appendChild(strong);
      } else {
        p.textContent = typeof text === "string" ? text : "";
      }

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

  // Corações sutis flutuando ao fundo (16 elementos fixos em loop CSS)
  const heartsLayer = document.getElementById("floating-hearts");
  if (heartsLayer && !prefersReducedMotion) {
    const heartConfigs = [
      { left: 6, size: 12, color: "#E2B4A6", opacity: 0.14, duration: 18, delay: -4, drift: 18 },
      { left: 12, size: 16, color: "#B84A6A", opacity: 0.18, duration: 22, delay: -14, drift: -20 },
      { left: 19, size: 11, color: "#E2B4A6", opacity: 0.12, duration: 16, delay: -9, drift: 14 },
      { left: 26, size: 19, color: "#B84A6A", opacity: 0.16, duration: 24, delay: -19, drift: -16 },
      { left: 33, size: 14, color: "#E2B4A6", opacity: 0.2, duration: 19, delay: -2, drift: 22 },
      { left: 40, size: 12, color: "#B84A6A", opacity: 0.15, duration: 21, delay: -11, drift: -12 },
      { left: 47, size: 21, color: "#E2B4A6", opacity: 0.13, duration: 25, delay: -16, drift: 16 },
      { left: 53, size: 13, color: "#B84A6A", opacity: 0.22, duration: 17, delay: -6, drift: -18 },
      { left: 60, size: 15, color: "#E2B4A6", opacity: 0.17, duration: 20, delay: -13, drift: 14 },
      { left: 67, size: 11, color: "#B84A6A", opacity: 0.14, duration: 15, delay: -3, drift: -15 },
      { left: 73, size: 18, color: "#E2B4A6", opacity: 0.19, duration: 23, delay: -18, drift: 20 },
      { left: 79, size: 13, color: "#B84A6A", opacity: 0.16, duration: 18, delay: -8, drift: -14 },
      { left: 85, size: 16, color: "#E2B4A6", opacity: 0.21, duration: 21, delay: -15, drift: 12 },
      { left: 90, size: 12, color: "#B84A6A", opacity: 0.15, duration: 17, delay: -5, drift: -16 },
      { left: 94, size: 14, color: "#E2B4A6", opacity: 0.13, duration: 24, delay: -21, drift: -12 },
      { left: 22, size: 15, color: "#E2B4A6", opacity: 0.12, duration: 26, delay: -22, drift: 16 }
    ];

    const fragment = document.createDocumentFragment();
    heartConfigs.forEach((cfg) => {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.style.left = `${cfg.left}%`;
      span.style.width = `${cfg.size}px`;
      span.style.height = `${cfg.size}px`;
      span.style.color = cfg.color;
      span.style.setProperty("--heart-opacity", String(cfg.opacity));
      span.style.setProperty("--heart-duration", `${cfg.duration}s`);
      span.style.setProperty("--heart-delay", `${cfg.delay}s`);
      span.style.setProperty("--heart-drift", `${cfg.drift}px`);
      span.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      fragment.appendChild(span);
    });
    heartsLayer.appendChild(fragment);
  }
})();
