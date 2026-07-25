(function () {
  const data = window.ATTITUDE_CONTENT || ATTITUDE_CONTENT;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;"
    }[char]));
  }

  function whatsappHref(message) {
    const phone = data.brand?.whatsapp || "573012180533";
    return `https://wa.me/${phone}?text=${encodeURIComponent(message || "Hola, quiero información sobre Attitude Training House.")}`;
  }

  function setContentText() {
    $$('[data-content]').forEach((node) => {
      const path = node.dataset.content.split('.');
      let value = data;
      for (const key of path) value = value?.[key];
      if (value) node.textContent = value;
    });
  }

  function renderHeroPills() {
    const el = $('#heroPills');
    if (!el) return;
    el.innerHTML = data.heroPills.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  }

  function renderTicker() {
    const el = $('#serviceTicker');
    if (!el) return;
    const items = [...data.serviceTicker, ...data.serviceTicker];
    el.innerHTML = items.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  }

  function renderExperience() {
    const el = $('#experienceGrid');
    if (!el) return;
    el.innerHTML = data.experience.map((item, index) => `
      <article class="experience-card reveal delay-${index % 3}">
        <span>${escapeHtml(item.tag)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </article>
    `).join('');
  }

  function renderRoutes() {
    const el = $('#routeGrid');
    if (!el) return;
    el.innerHTML = data.routes.map((item, index) => `
      <a class="route-card reveal delay-${index % 3}" href="${escapeHtml(item.link)}">
        <span class="route-index">${String(index + 1).padStart(2, '0')}</span>
        <p class="route-need">${escapeHtml(item.need)}</p>
        <h3>${escapeHtml(item.solution)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </a>
    `).join('');
  }

  function renderServices() {
    const el = $('#serviceGrid');
    if (!el) return;
    el.innerHTML = data.services.map((item, index) => `
      <article class="service-card reveal delay-${index % 3}">
        <div class="service-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" /></div>
        <div class="service-copy">
          <p class="service-subtitle">${escapeHtml(item.subtitle)}</p>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
          <a class="text-link" href="${whatsappHref(item.message)}" target="_blank" rel="noreferrer">${escapeHtml(item.cta)} →</a>
        </div>
      </article>
    `).join('');
  }

  function renderMethod() {
    const el = $('#methodSteps');
    if (!el) return;
    el.innerHTML = data.method.map((item) => `
      <article class="method-step reveal">
        <span>${escapeHtml(item.number)}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </div>
      </article>
    `).join('');
  }

  function renderMountainPoints() {
    const el = $('#mountainPoints');
    if (!el) return;
    el.innerHTML = data.mountainPoints.map((item) => `<div class="mountain-point">${escapeHtml(item)}</div>`).join('');
  }

  function renderPrinciples() {
    const el = $('#principlesGrid');
    if (!el) return;
    el.innerHTML = data.principles.map((item, index) => `
      <article class="principle reveal delay-${index % 3}">
        <span>${String(index + 1).padStart(2, '0')}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </article>
    `).join('');
  }

  function renderShop() {
    const el = $('#shopGrid');
    if (!el) return;
    el.innerHTML = data.shop.map((item, index) => {
      const payButton = item.paymentLink
        ? `<a class="button button-dark" href="${escapeHtml(item.paymentLink)}" target="_blank" rel="noreferrer">Pagar ahora</a>`
        : `<a class="button button-dark" href="${whatsappHref(item.message)}" target="_blank" rel="noreferrer">Comprar por WhatsApp</a>`;
      return `
        <article class="shop-card reveal delay-${index % 3}">
          <div class="shop-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" /></div>
          <div class="shop-copy">
            <span>${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
            <strong>${escapeHtml(item.price)}</strong>
            <div class="shop-actions">${payButton}</div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAgenda() {
    const el = $('#agendaList');
    if (!el) return;
    el.innerHTML = data.agenda.map((item) => `
      <article class="agenda-item reveal">
        <span>${escapeHtml(item.date)}</span>
        <div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </div>
        <a href="${escapeHtml(item.link || '#contacto')}">Ver info →</a>
      </article>
    `).join('');
  }

  function renderJournal() {
    const el = $('#journalGrid');
    if (!el) return;
    el.innerHTML = data.journal.map((item, index) => `
      <article class="journal-card reveal delay-${index % 3}">
        <span>${escapeHtml(item.tag)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
        <a href="${escapeHtml(item.link || '#')}">Leer / ver más →</a>
      </article>
    `).join('');
  }

  function renderGallery() {
    const el = $('#galleryGrid');
    if (!el) return;
    el.innerHTML = data.gallery.map((item, index) => `
      <figure class="gallery-item reveal delay-${index % 3}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
        <figcaption>
          <span>${escapeHtml(item.type)}</span>
          <strong>${escapeHtml(item.title)}</strong>
          <p>${escapeHtml(item.text)}</p>
        </figcaption>
      </figure>
    `).join('');
  }

  function renderFaq() {
    const el = $('#faqList');
    if (!el) return;
    el.innerHTML = data.faq.map((item, index) => `
      <details class="faq-item reveal" ${index === 0 ? 'open' : ''}>
        <summary>${escapeHtml(item.question)}</summary>
        <p>${escapeHtml(item.answer)}</p>
      </details>
    `).join('');
  }

  function setupLinks() {
    $$('[data-whatsapp]').forEach((link) => {
      link.href = whatsappHref(link.dataset.whatsapp);
      link.target = '_blank';
      link.rel = 'noreferrer';
    });
    $$('[data-instagram]').forEach((link) => {
      link.href = data.brand.instagram || 'https://www.instagram.com/attitudetraininghouse/';
    });
  }

  function setupMenu() {
    const button = $('.menu-button');
    const nav = $('#navMenu');
    if (!button || !nav) return;
    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });
    $$('a', nav).forEach((link) => {
      link.addEventListener('click', () => {
        button.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  function setupScrollProgress() {
    const bar = $('#scrollProgress');
    if (!bar) return;
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const progress = total > 0 ? (doc.scrollTop / total) * 100 : 0;
      bar.style.width = `${progress}%`;
    };
    update();
    document.addEventListener('scroll', update, { passive: true });
  }

  function setupReveal() {
    const nodes = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
  }

  function init() {
    setContentText();
    renderHeroPills();
    renderTicker();
    renderExperience();
    renderRoutes();
    renderServices();
    renderMethod();
    renderMountainPoints();
    renderPrinciples();
    renderShop();
    renderAgenda();
    renderJournal();
    renderGallery();
    renderFaq();
    setupLinks();
    setupMenu();
    setupScrollProgress();
    setupReveal();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
