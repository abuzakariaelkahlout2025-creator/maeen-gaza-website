(() => {
  const content = window.MAEEN_CONTENT;
  const initiativeGrid = document.querySelector("#initiative-grid");
  const activityGrid = document.querySelector("#activity-grid");
  const galleryGrid = document.querySelector("#gallery-grid");

  initiativeGrid.innerHTML = content.initiatives.map((item) => `
    <article class="initiative-card">
      <a class="initiative-image" href="#projects" data-project="${item.id}" aria-label="عرض ${item.title}">
        <img src="${item.image}" alt="${item.imageAlt}" loading="lazy" />
        <span class="card-number">${item.icon}</span>
        <span class="image-open" aria-hidden="true">↙</span>
      </a>
      <div class="initiative-copy"><small>${item.category}</small><h3>${item.title}</h3><p>${item.description}</p><a href="#projects" class="card-link" data-project="${item.id}">تفاصيل المبادرة <span aria-hidden="true">←</span></a></div>
    </article>
  `).join("");

  activityGrid.innerHTML = content.activities.map((item) => `
    <article class="activity-card">
      <div class="activity-image"><img src="${item.image}" alt="${item.imageAlt}" loading="lazy" /><span class="demo-stamp">مثال استعراضي</span></div>
      <div class="activity-copy"><small>${item.date}</small><h3>${item.title}</h3><p>${item.excerpt}</p><a href="#contact" class="card-link">أضف نشاطاً معتمداً <span aria-hidden="true">←</span></a></div>
    </article>
  `).join("");

  const renderGallery = (filter = "all") => {
    const items = content.gallery.filter((item) => filter === "all" || item.category === filter);
    galleryGrid.innerHTML = items.map((item) => `
      <button class="gallery-item" type="button" data-image="${item.image}" data-alt="${item.alt}" data-title="${item.title}">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" />
        <span class="gallery-overlay"><strong>${item.title}</strong><i aria-hidden="true">↗</i></span>
        <span class="demo-stamp">استعراضية</span>
      </button>
    `).join("");
  };
  renderGallery();

  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".filter-chip.is-active")?.classList.remove("is-active");
      button.classList.add("is-active");
      renderGallery(button.dataset.filter);
    });
  });

  const details = document.querySelector("#projects");
  document.querySelectorAll("[data-project]").forEach((link) => {
    link.addEventListener("click", () => {
      const item = content.initiatives.find((initiative) => initiative.id === link.dataset.project);
      if (!item) return;
      details.innerHTML = `<article class="project-detail"><img src="${item.image}" alt="${item.imageAlt}" /><div><span class="eyebrow"><i></i> تفاصيل تعريفية — نموذج تجريبي</span><h3>${item.title}</h3><p>${item.description} أضف نطاق العمل والفئة المستفيدة والتحديثات بعد اعتمادها رسمياً.</p><a class="text-link" href="#contact">للاستفسارات <span aria-hidden="true">←</span></a></div><button class="detail-close" type="button" aria-label="إغلاق التفاصيل">×</button></article>`;
      details.scrollIntoView({ behavior: "smooth", block: "nearest" });
      details.querySelector(".detail-close").addEventListener("click", () => { details.innerHTML = ""; });
    });
  });

  const imageDialog = document.querySelector(".image-dialog");
  const dialogImage = imageDialog.querySelector("img");
  const dialogCaption = imageDialog.querySelector("p");
  galleryGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-item");
    if (!button) return;
    dialogImage.src = button.dataset.image;
    dialogImage.alt = button.dataset.alt;
    dialogCaption.textContent = `${button.dataset.title} — صورة استعراضية`;
    imageDialog.showModal();
  });
  imageDialog.querySelector(".dialog-close").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("click", (event) => {
    if (event.target === imageDialog) imageDialog.close();
  });
  imageDialog.addEventListener("close", () => { dialogImage.src = ""; });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }));

  document.querySelectorAll(".demo-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = form.querySelector(".form-message");
      message.textContent = "هذا نموذج استعراضي ولا تُرسل البيانات. يرجى عدم إدخال معلومات شخصية.";
      form.reset();
    });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .about-copy, .initiative-card, .activity-card, .report-panel, .contact-card").forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
})();
