document.body.classList.add("has-js");

function interfaceIcon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  const spritePath = document.baseURI.includes("/site/") ? "../assets/interface-icons.svg" : "assets/interface-icons.svg";
  svg.classList.add("ui-icon");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  use.setAttribute("href", `${spritePath}#${name}`);
  svg.append(use);
  return svg;
}

document.querySelectorAll(".nav-links > .nav-link").forEach((link) => {
  const icons = { "index.html": "home", "about.html": "about", "contact.html": "mail" };
  const icon = icons[link.getAttribute("href")];
  if (icon) link.prepend(interfaceIcon(icon));
});
document.querySelectorAll(".mega-trigger").forEach((trigger) => trigger.prepend(interfaceIcon("services")));
document.querySelectorAll(".service-card").forEach((card) => {
  const icon = card.classList.contains("service-web") ? "web"
    : card.classList.contains("service-research") ? "file"
      : card.classList.contains("service-publication") ? "edit" : "chart";
  const symbol = card.querySelector(".service-symbol");
  if (symbol) symbol.replaceChildren(interfaceIcon(icon));
});
const benefitIcons = {
  "Expert team": "users", "Clear process": "plan", "Dedicated support": "support",
  "Fair, clear pricing": "check", "Reliable delivery": "launch",
  "Quality assured": "shield", "Your success matters": "check"
};
document.querySelectorAll(".benefit-card").forEach((card) => {
  const heading = card.querySelector("h3");
  const icon = heading && benefitIcons[heading.textContent.trim()];
  if (!icon || card.querySelector(".benefit-icon")) return;
  const holder = document.createElement("span");
  holder.className = "benefit-icon";
  holder.setAttribute("aria-hidden", "true");
  holder.append(interfaceIcon(icon));
  card.prepend(holder);
});
document.querySelectorAll(".contact-method").forEach((link) => {
  const holder = link.querySelector(".contact-method-icon");
  if (holder) holder.replaceChildren(interfaceIcon(link.getAttribute("href").startsWith("tel:") ? "phone" : "mail"));
});
document.querySelectorAll(".section-heading .eyebrow-mark, .about-intro .eyebrow-mark, .home-cta .eyebrow-mark, .service-detail .eyebrow-mark, .contact-copy .eyebrow-mark").forEach((mark) => {
  const section = mark.closest("section");
  const icon = section && section.classList.contains("services-section") ? "services"
    : section && section.classList.contains("detail-offerings") ? "web"
      : section && section.classList.contains("home-cta") ? "mail"
        : section && section.classList.contains("process-section") ? "plan"
          : section && section.classList.contains("about-intro") ? "about"
            : section && section.classList.contains("service-detail") ? "web"
              : section && section.classList.contains("contact-section") ? "mail" : "shield";
  mark.classList.add("icon-mark");
  mark.replaceChildren(interfaceIcon(icon));
});
const websiteServiceIcons = {
  "website-development-business-websites": "web",
  "website-development-ecommerce-stores": "store",
  "website-development-portfolio-websites": "portfolio",
  "website-development-landing-pages": "layers",
  "website-development-care-maintenance": "settings",
  "website-development-responsive-design": "responsive"
};
document.querySelectorAll(".detail-card").forEach((card) => {
  const icon = websiteServiceIcons[card.id]
    || (card.id.startsWith("research-assistance-") ? "file"
      : card.id.startsWith("publication-support-") ? "edit"
        : card.id.startsWith("data-analysis-") ? "chart" : null);
  const heading = card.querySelector("h3");
  if (icon && heading) heading.prepend(interfaceIcon(icon));
});
document.querySelectorAll(".feature-list span").forEach((item) => item.prepend(interfaceIcon("check")));
document.querySelectorAll(".service-info-grid article h3").forEach((heading, index) => {
  heading.prepend(interfaceIcon(["plan", "web", "launch"][Math.min(index, 2)]));
});
document.querySelectorAll(".footer-contact a[href^='tel:'], .footer-contact a[href^='mailto:']").forEach((link) => {
  if (!link.closest(".social-links") && !link.querySelector(".ui-icon")) link.prepend(interfaceIcon(link.getAttribute("href").startsWith("tel:") ? "phone" : "mail"));
});

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const megaItem = document.querySelector(".has-mega");
const megaTrigger = document.querySelector(".mega-trigger");
const scrollTopButton = document.querySelector(".scroll-top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const websiteHeroVideo = document.querySelector(".website-hero-video");
if (websiteHeroVideo) {
  const videoMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  function updateWebsiteHeroVideo() {
    if (videoMotionPreference.matches) {
      websiteHeroVideo.pause();
      return;
    }
    if (!websiteHeroVideo.src) websiteHeroVideo.src = websiteHeroVideo.dataset.src;
    websiteHeroVideo.play().catch((error) => console.warn("Background video could not play:", error.message));
  }
  videoMotionPreference.addEventListener("change", updateWebsiteHeroVideo);
  updateWebsiteHeroVideo();
}

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  navLinks.classList.remove("is-open");
  if (megaItem) megaItem.classList.remove("menu-visible");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  if (megaTrigger) megaTrigger.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
      return;
    }
    navLinks.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    document.body.classList.add("menu-open");
  });
}

if (megaTrigger && megaItem) {
  const setMegaOpen = (open) => {
    megaTrigger.setAttribute("aria-expanded", String(open));
    megaItem.classList.toggle("menu-visible", open);
  };

  megaTrigger.addEventListener("click", () => {
    const isOpen = megaTrigger.getAttribute("aria-expanded") === "true";
    setMegaOpen(!isOpen);
  });

  megaItem.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 901px)").matches) setMegaOpen(true);
  });
  megaItem.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !megaItem.contains(document.activeElement)) setMegaOpen(false);
  });
  megaItem.addEventListener("focusout", (event) => {
    if (!megaItem.contains(event.relatedTarget)) setMegaOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (!megaItem.contains(event.target)) setMegaOpen(false);
  });
}

if (navLinks) {
  navLinks.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (document.querySelector(".enquiry-dialog[open]")) return;
  const mobileMenuWasOpen = menuToggle && menuToggle.getAttribute("aria-expanded") === "true";
  const megaMenuWasOpen = megaTrigger && megaTrigger.getAttribute("aria-expanded") === "true";
  closeMenu();
  if (mobileMenuWasOpen) menuToggle.focus();
  else if (megaMenuWasOpen) megaTrigger.focus();
});

const setScrollState = () => {
  const scrolled = window.scrollY > 24;
  if (header) header.classList.toggle("is-scrolled", scrolled);
  if (scrollTopButton) scrollTopButton.classList.toggle("is-visible", window.scrollY > 550);
};
window.addEventListener("scroll", setScrollState, { passive: true });
setScrollState();

if (scrollTopButton) {
  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll(
  ".offering-carousel, .service-categories-heading, .service-info .section-heading, .service-info-grid article, .service-info-note, .footer-panel"
).forEach((element) => element.classList.add("reveal"));
const revealElements = document.querySelectorAll(".reveal");
document.querySelectorAll(".benefit-grid, .service-info-grid, .process-track, .footer-main, .premium-services-grid").forEach((group) => {
  [...group.children].filter((element) => element.classList.contains("reveal")).forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 90}ms`);
  });
});
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -25px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
}

const parallaxPreference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
document.querySelectorAll(".service-card, .benefit-card, .service-info-grid article, .contact-form, .footer-panel, .premium-service-card").forEach((surface) => {
  let frame = null;
  const reset = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    surface.classList.remove("has-spotlight");
    surface.style.removeProperty("--spot-x");
    surface.style.removeProperty("--spot-y");
  };
  surface.addEventListener("pointermove", (event) => {
    if (!parallaxPreference.matches || event.pointerType !== "mouse" || frame !== null) return;
    const { clientX, clientY } = event;
    frame = requestAnimationFrame(() => {
      const bounds = surface.getBoundingClientRect();
      surface.style.setProperty("--spot-x", `${clientX - bounds.left}px`);
      surface.style.setProperty("--spot-y", `${clientY - bounds.top}px`);
      surface.classList.add("has-spotlight");
      frame = null;
    });
  });
  surface.addEventListener("pointerleave", reset);
  parallaxPreference.addEventListener("change", reset);
});

document.querySelectorAll(".button-primary").forEach((button) => {
  let frame = null;
  const reset = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    button.style.removeProperty("--magnet-x");
    button.style.removeProperty("--magnet-y");
  };
  button.addEventListener("pointermove", (event) => {
    if (!parallaxPreference.matches || event.pointerType !== "mouse" || frame !== null) return;
    const { clientX, clientY } = event;
    frame = requestAnimationFrame(() => {
      const bounds = button.getBoundingClientRect();
      button.style.setProperty("--magnet-x", `${Math.max(-5, Math.min(5, (clientX - bounds.left - bounds.width / 2) * .06))}px`);
      button.style.setProperty("--magnet-y", `${Math.max(-3, Math.min(3, (clientY - bounds.top - bounds.height / 2) * .06))}px`);
      frame = null;
    });
  });
  button.addEventListener("pointerleave", reset);
  button.addEventListener("pointerdown", reset);
  button.addEventListener("blur", reset);
  parallaxPreference.addEventListener("change", reset);
});

document.querySelectorAll(".service-image, .service-detail-image, .detail-card-image, .contact-visual").forEach((container) => {
  const image = container.querySelector("img");
  if (!image) return;
  let frame = null;
  container.addEventListener("pointermove", (event) => {
    if (!parallaxPreference.matches || event.pointerType !== "mouse" || frame !== null) return;
    const { clientX, clientY } = event;
    frame = requestAnimationFrame(() => {
      const bounds = container.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        image.style.setProperty("--pointer-x", `${((clientX - bounds.left) / bounds.width - .5) * 6}px`);
        image.style.setProperty("--pointer-y", `${((clientY - bounds.top) / bounds.height - .5) * 6}px`);
      }
      frame = null;
    });
  });
  const reset = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    image.style.removeProperty("--pointer-x");
    image.style.removeProperty("--pointer-y");
  };
  container.addEventListener("pointerleave", reset);
  parallaxPreference.addEventListener("change", reset);
});

const processTrack = document.querySelector(".process-track");
if (processTrack && "IntersectionObserver" in window) {
  const processObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      processTrack.classList.add("is-visible");
      processObserver.disconnect();
    }
  }, { threshold: 0.25 });
  processObserver.observe(processTrack);
} else if (processTrack) {
  processTrack.classList.add("is-visible");
}

const statNumbers = document.querySelectorAll(".stat-number");
const animateCounter = (element) => {
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  if (reducedMotion) {
    element.textContent = `${target}${suffix}`;
    return;
  }
  const duration = 1050;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (statNumbers.length && "IntersectionObserver" in window) {
  const statObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  statNumbers.forEach((number) => statObserver.observe(number));
} else {
  statNumbers.forEach(animateCounter);
}

const perspectiveTabs = [...document.querySelectorAll(".perspective-tab")];
const perspectivePanels = [...document.querySelectorAll(".perspective-panel")];
function activatePerspective(tab) {
  perspectiveTabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-selected", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });
  perspectivePanels.forEach((panel) => {
    const active = panel.id === tab.getAttribute("aria-controls");
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
}
perspectiveTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activatePerspective(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0
      : event.key === "End" ? perspectiveTabs.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : -1) + perspectiveTabs.length) % perspectiveTabs.length;
    perspectiveTabs[nextIndex].focus();
    activatePerspective(perspectiveTabs[nextIndex]);
  });
});

const slides = [...document.querySelectorAll(".expect-slide")];
const slideDots = [...document.querySelectorAll(".expect-dot")];
let activeSlide = 0;
function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle("is-current", i === activeSlide);
    slide.setAttribute("aria-hidden", String(i !== activeSlide));
  });
  slideDots.forEach((dot, i) => {
    const selected = i === activeSlide;
    dot.classList.toggle("is-current", selected);
    dot.setAttribute("aria-pressed", String(selected));
  });
}
const expectPrevious = document.querySelector(".expect-prev");
const expectNext = document.querySelector(".expect-next");
if (slides.length) {
  if (expectPrevious) expectPrevious.addEventListener("click", () => showSlide(activeSlide - 1));
  if (expectNext) expectNext.addEventListener("click", () => showSlide(activeSlide + 1));
  slideDots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
  showSlide(0);
}

const testimonials = [...document.querySelectorAll(".testimonial")];
const testimonialDots = [...document.querySelectorAll(".testimonial-dot")];
let activeTestimonial = 0;
let testimonialTimer = null;
function showTestimonial(index) {
  activeTestimonial = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((item, i) => {
    item.classList.toggle("is-current", i === activeTestimonial);
    item.setAttribute("aria-hidden", String(i !== activeTestimonial));
  });
  testimonialDots.forEach((dot, i) => {
    const selected = i === activeTestimonial;
    dot.classList.toggle("is-current", selected);
    dot.setAttribute("aria-pressed", String(selected));
  });
}
function stopTestimonialAutoplay() {
  if (testimonialTimer) clearInterval(testimonialTimer);
  testimonialTimer = null;
}
function startTestimonialAutoplay() {
  if (reducedMotion || !testimonials.length) return;
  stopTestimonialAutoplay();
  testimonialTimer = setInterval(() => showTestimonial(activeTestimonial + 1), 5500);
}
const testimonialShell = document.querySelector(".testimonials-shell");
const testimonialPrevious = document.querySelector(".testimonials-prev");
const testimonialNext = document.querySelector(".testimonials-next");
if (testimonials.length) {
  if (testimonialPrevious) testimonialPrevious.addEventListener("click", () => { showTestimonial(activeTestimonial - 1); startTestimonialAutoplay(); });
  if (testimonialNext) testimonialNext.addEventListener("click", () => { showTestimonial(activeTestimonial + 1); startTestimonialAutoplay(); });
  testimonialDots.forEach((dot, index) => dot.addEventListener("click", () => { showTestimonial(index); startTestimonialAutoplay(); }));
  if (testimonialShell) {
    testimonialShell.addEventListener("mouseenter", stopTestimonialAutoplay);
    testimonialShell.addEventListener("mouseleave", startTestimonialAutoplay);
  }
  showTestimonial(0);
  startTestimonialAutoplay();
}

const offeringCarousel = document.querySelector(".offering-carousel");
if (offeringCarousel) {
  const track = offeringCarousel.querySelector(".offering-track");
  const cards = [...offeringCarousel.querySelectorAll(".offering-slide")]
    .filter((card) => getComputedStyle(card).display !== "none");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (track && cards.length > 1) {
    const firstClone = cards[0].cloneNode(true);
    firstClone.setAttribute("aria-hidden", "true");
    firstClone.inert = true;
    const cloneImage = firstClone.querySelector("img");
    if (cloneImage) cloneImage.loading = "eager";
    track.append(firstClone);
    const positions = [...cards, firstClone];
    let timer = null;
    let scrollTimer = null;
    let hovered = false;
    let focused = false;
    let interacting = false;

    function stopRotation() {
      if (timer !== null) clearInterval(timer);
      timer = null;
    }

    function updateRotation() {
      stopRotation();
      if (!motionPreference.matches && !hovered && !focused && !interacting && !document.hidden) {
        timer = setInterval(moveOffering, 2000);
      }
    }

    function moveOffering() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 0) return;
      if (track.scrollLeft >= maxScroll - 2) resetLoop();
      const left = track.getBoundingClientRect().left;
      const target = positions.map((card) => track.scrollLeft + card.getBoundingClientRect().left - left)
        .find((position) => position > track.scrollLeft + 2);
      if (target === undefined) return;
      track.scrollTo({ left: Math.max(0, Math.min(target, maxScroll)), behavior: motionPreference.matches ? "auto" : "smooth" });
    }

    function resetLoop() {
      if (track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) {
        track.scrollTo({ left: 0, behavior: "instant" });
      }
    }

    track.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(resetLoop, 200);
    }, { passive: true });
    offeringCarousel.addEventListener("mouseenter", () => { hovered = true; updateRotation(); });
    offeringCarousel.addEventListener("mouseleave", () => { hovered = false; updateRotation(); });
    offeringCarousel.addEventListener("focusin", () => { focused = true; updateRotation(); });
    offeringCarousel.addEventListener("focusout", (event) => {
      focused = offeringCarousel.contains(event.relatedTarget);
      updateRotation();
    });
    track.addEventListener("pointerdown", () => { interacting = true; updateRotation(); });
    window.addEventListener("pointerup", () => { if (interacting) { interacting = false; updateRotation(); } });
    window.addEventListener("pointercancel", () => { if (interacting) { interacting = false; updateRotation(); } });
    document.addEventListener("visibilitychange", updateRotation);
    motionPreference.addEventListener("change", updateRotation);
    updateRotation();
  }
}

document.querySelectorAll(".detail-offerings").forEach((section) => {
  const carousel = section.querySelector(".detail-carousel");
  const details = section.querySelector(".detail-card-grid");
  const cards = [...section.querySelectorAll(".detail-card")];
  const controls = section.querySelector(".detail-controls");
  const previous = section.querySelector(".detail-previous");
  const next = section.querySelector(".detail-next");
  const images = cards.map((card) => card.querySelector(".detail-card-image"));
  if (!carousel || !details || cards.length < 2 || images.some((image) => !image) || !controls || !previous || !next) return;

  const imageArea = document.createElement("div");
  const imageTrack = document.createElement("div");
  imageArea.className = "detail-image-area";
  imageTrack.className = "detail-image-track";
  imageTrack.id = "service-images";
  imageTrack.tabIndex = 0;
  imageTrack.setAttribute("role", "region");
  imageTrack.setAttribute("aria-label", "Service images; scroll horizontally to explore");
  imageArea.append(imageTrack, controls);
  carousel.insertBefore(imageArea, details);
  images.forEach((image) => imageTrack.append(image));
  cards.forEach((card) => card.classList.remove("reveal"));
  details.removeAttribute("tabindex");
  details.removeAttribute("role");
  details.removeAttribute("aria-label");
  details.setAttribute("aria-live", "polite");
  previous.setAttribute("aria-controls", "service-images");
  next.setAttribute("aria-controls", "service-images");
  carousel.classList.add("is-enhanced");
  controls.hidden = false;

  let activeIndex = 0;
  let scrollTimer;
  let autoAdvanceTimer = null;
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;

  function showCard(index, moveImage = true, smooth = false) {
    const previousIndex = activeIndex;
    activeIndex = Math.max(0, Math.min(index, cards.length - 1));
    cards.forEach((card, i) => { card.hidden = i !== activeIndex; });
    if (activeIndex !== previousIndex && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards[activeIndex].animate(
        [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 400, easing: "cubic-bezier(.22, 1, .36, 1)" }
      );
    }
    previous.disabled = activeIndex === 0;
    next.disabled = activeIndex === cards.length - 1;
    if (moveImage) {
      imageTrack.scrollTo({ left: activeIndex * imageTrack.clientWidth, behavior: smooth && !motionPreference.matches ? "smooth" : "instant" });
    }
  }

  function updateAutoAdvance() {
    if (autoAdvanceTimer !== null) clearInterval(autoAdvanceTimer);
    autoAdvanceTimer = null;
    if (!motionPreference.matches && !paused && !document.hidden) {
      autoAdvanceTimer = setInterval(() => {
        showCard((activeIndex + 1) % cards.length, true, true);
      }, 2000);
    }
  }

  function showHash(scrollToCarousel) {
    const index = cards.findIndex((card) => `#${card.id}` === window.location.hash);
    if (index < 0) return false;
    showCard(index);
    if (scrollToCarousel) carousel.scrollIntoView({ block: "start", behavior: motionPreference.matches ? "auto" : "smooth" });
    return true;
  }

  previous.addEventListener("click", () => {
    showCard(activeIndex - 1, true, true);
    updateAutoAdvance();
  });
  next.addEventListener("click", () => {
    showCard(activeIndex + 1, true, true);
    updateAutoAdvance();
  });
  carousel.addEventListener("mouseenter", () => { paused = true; updateAutoAdvance(); });
  carousel.addEventListener("mouseleave", () => { paused = false; updateAutoAdvance(); });
  carousel.addEventListener("focusin", () => { paused = true; updateAutoAdvance(); });
  carousel.addEventListener("focusout", (event) => {
    paused = carousel.contains(event.relatedTarget);
    updateAutoAdvance();
  });
  imageTrack.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      if (imageTrack.clientWidth) showCard(Math.round(imageTrack.scrollLeft / imageTrack.clientWidth), false);
    }, 150);
  }, { passive: true });
  window.addEventListener("resize", () => showCard(activeIndex));
  window.addEventListener("hashchange", () => showHash(true));
  document.addEventListener("visibilitychange", updateAutoAdvance);
  motionPreference.addEventListener("change", updateAutoAdvance);
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (link && link.origin === window.location.origin && link.pathname === window.location.pathname
        && link.hash && link.hash === window.location.hash && cards.some((card) => `#${card.id}` === link.hash)) {
      event.preventDefault();
      showHash(true);
    }
  });
  if (!showHash(false)) showCard(0);
  updateAutoAdvance();
});

const callbackDialog = document.querySelector(".callback-dialog");
if (callbackDialog) {
  const form = document.querySelector("#callback-form");
  const feedback = form.querySelector(".callback-feedback");
  const button = form.querySelector('button[type="submit"]');
  const entry = callbackDialog.querySelector(".callback-entry");
  const success = callbackDialog.querySelector(".callback-success");
  const successTitle = callbackDialog.querySelector("#callback-success-title");
  document.querySelector(".callback-open").addEventListener("click", () => {
    if (!success.hidden) {
      success.hidden = true;
      entry.hidden = false;
      callbackDialog.setAttribute("aria-labelledby", "callback-title");
      callbackDialog.setAttribute("aria-describedby", "callback-description");
      feedback.textContent = "";
    }
    callbackDialog.showModal();
  });
  callbackDialog.querySelector(".callback-close").addEventListener("click", () => callbackDialog.close());
  callbackDialog.querySelector(".callback-done").addEventListener("click", () => callbackDialog.close());
  callbackDialog.addEventListener("click", (event) => {
    if (event.target !== callbackDialog) return;
    const rect = callbackDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) callbackDialog.close();
  });
  callbackDialog.showModal();
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    button.disabled = true;
    feedback.textContent = "Sending your message...";
    feedback.classList.remove("is-error");
    try {
      const response = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!(response.headers.get("content-type") || "").includes("application/json")) throw new Error("The service returned an unexpected response.");
      const result = await response.json();
      if (!response.ok) {
        const messages = Array.isArray(result.errors) ? result.errors.map((error) => error.message).filter((message) => typeof message === "string") : [];
        throw new Error(messages.join(" ") || "Your message could not be sent.");
      }
      if (result.ok !== true) throw new Error("The service did not confirm your message.");
      form.reset();
      feedback.textContent = "";
      entry.hidden = true;
      success.hidden = false;
      callbackDialog.setAttribute("aria-labelledby", "callback-success-title");
      callbackDialog.setAttribute("aria-describedby", "callback-success-description");
      if (callbackDialog.open) successTitle.focus();
    } catch (error) {
      feedback.classList.add("is-error");
      feedback.textContent = error instanceof TypeError ? "Unable to reach the service. Please try again or contact us directly." : `${error.message} Please try again or contact us directly.`;
    } finally {
      button.disabled = false;
    }
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const requestedService = new URLSearchParams(window.location.search).get("service");
  const serviceSelect = contactForm.querySelector('select[name="service"]');
  if (requestedService && serviceSelect) {
    const matchingOption = [...serviceSelect.options].find((option) => !option.disabled && !option.hidden && option.value === requestedService);
    if (matchingOption) serviceSelect.value = matchingOption.value;
  }
  const phone = contactForm.querySelector('input[name="phone"]');
  const phoneWidget = typeof window.intlTelInput === "function"
    ? window.intlTelInput(phone, { initialCountry: "in", separateDialCode: true, allowedNumberTypes: null, placeholderNumberPolicy: "OFF", containerClass: "enquiry-phone-widget" })
    : null;
  phone.addEventListener("input", () => phone.setCustomValidity(""));
  phone.addEventListener("countrychange", () => phone.setCustomValidity(""));
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    if (phoneWidget && phone.value.trim() && !phoneWidget.isValidNumber()) {
      phone.setCustomValidity("Please enter a valid phone number for the selected country.");
      phone.reportValidity();
      return;
    }
    const data = new FormData(contactForm);
    if (phoneWidget && phone.value.trim()) data.set("phone", phoneWidget.getNumber());
    const get = (name) => (data.get(name) || "").trim();
    const channel = event.submitter && event.submitter.value === "whatsapp" ? "whatsapp" : "email";
    const service = get("service");
    const message = [
      "Hello Think Pixel Tech Solution,",
      "",
      `I would like to enquire about ${service}.`,
      "",
      "Project details:",
      get("message"),
      `Preferred timeline: ${get("timeline") || "Not provided"}`,
      "",
      "Contact details:",
      `Name: ${get("name")}`,
      ...(channel === "whatsapp" ? [`Email: ${get("email")}`] : [`Phone: ${get("phone") || "Not provided"}`]),
      ...(get("location") ? [`Location: ${get("location")}`] : []),
      "",
      "Please let me know the next steps. Thank you."
    ].join("\n");
    const feedback = contactForm.querySelector(".form-feedback");
    feedback.textContent = "Your draft will open in your chosen app. Send it there and attach your file manually if needed.";
    if (channel === "whatsapp") {
      const link = document.createElement("a");
      link.href = `https://wa.me/918870914028?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
    } else {
      window.location.href = `mailto:thinkpixeltechsolution@gmail.com?subject=${encodeURIComponent(`Website enquiry: ${service}`)}&body=${encodeURIComponent(message)}`;
    }
  });
}
