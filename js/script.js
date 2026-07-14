(function () {
  "use strict";

  /* ---------- NAVBAR ---------- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    backToTop.classList.toggle("show", window.scrollY > 600);
  });

  navToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open);
  });
  mobileMenu.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.classList.remove("open");
    })
  );

  /* Active link highlight */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- LOGO MARQUEE (repeated brand strip) ---------- */
  const marqueeItem = `
    <div class="logo-marquee-item">
      <img src="assets/images/logo.png" alt="" loading="lazy">
      <span>OK Restaurant</span>
    </div>
    <div class="logo-marquee-item">
      <span>Aap OK Krein Buss!</span>
    </div>`;
  const marqueeHtml = marqueeItem.repeat(8);
  ["logoMarqueeTrack", "logoMarqueeTrack2"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = marqueeHtml;
  });

  /* ================================================================
     FEATURED DISHES
     ================================================================ */
  const featuredGrid = document.getElementById("featuredGrid");
  featuredGrid.innerHTML = FEATURED.map((d, i) => `
    <article class="dish-card reveal reveal-delay-${(i % 3) + 1}">
      <div class="dish-img">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <span class="dish-price-tag">${d.price}</span>
      </div>
      <div class="dish-body">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
      </div>
    </article>
  `).join("");

  /* ================================================================
     MENU — tabs + grid render
     ================================================================ */
  const menuTabsEl = document.getElementById("menuTabs");
  const menuGridEl = document.getElementById("menuGrid");

  menuTabsEl.innerHTML = `<button class="menu-tab active" data-cat="all" role="tab" aria-selected="true">All</button>` +
    MENU_CATEGORIES.map(c => `<button class="menu-tab" data-cat="${c.id}" role="tab" aria-selected="false">${c.label}</button>`).join("");

  function money(n) { return "Rs. " + n.toLocaleString("en-PK"); }

  function renderMenu(catId) {
    const items = catId === "all" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === catId);
    if (!items.length) {
      menuGridEl.innerHTML = `<p class="menu-empty">No items in this category yet.</p>`;
      return;
    }
    menuGridEl.innerHTML = items.map((item, idx) => {
      let priceHtml;
      if (item.large !== undefined) {
        // pizza-style sizing
        const parts = [`L ${item.large}`];
        if (item.medium !== undefined) parts.push(`M ${item.medium}`);
        if (item.small !== undefined) parts.push(`S ${item.small}`);
        priceHtml = `<span class="m-price">${parts.join(" &nbsp;/&nbsp; ")}</span>`;
      } else {
        priceHtml = `<span class="m-price">${money(item.full)}${item.half ? ` <span class="half">/ ${money(item.half)}</span>` : ""}</span>`;
      }
      return `
        <div class="menu-row">
          <span class="m-name"><span class="num">${String(idx + 1).padStart(2, "0")}</span>${item.name}</span>
          <span class="m-leader" aria-hidden="true"></span>
          ${priceHtml}
        </div>`;
    }).join("");
  }

  menuTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".menu-tab");
    if (!btn) return;
    menuTabsEl.querySelectorAll(".menu-tab").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderMenu(btn.dataset.cat);
  });

  renderMenu("all");

  /* ================================================================
     DEALS
     ================================================================ */
  const dealsGrid = document.getElementById("dealsGrid");
  dealsGrid.innerHTML = DEALS.map((d, i) => `
    <div class="deal-card reveal reveal-delay-${(i % 3) + 1}">
      <span class="deal-num">Deal ${d.id}</span>
      <p>${d.name}</p>
      <div class="deal-price">${money(d.price)} <span>/ combo</span></div>
    </div>
  `).join("");

  /* ================================================================
     GALLERY (placeholder photography)
     ================================================================ */
  const GALLERY = [
    { url: "assets/images/gallery/dining-hall.jpg", label: "Main Dining Hall" },
    { url: "assets/images/gallery/signature-platter.jpg", label: "Signature Platter" },
    { url: "assets/images/gallery/our-team.jpg", label: "Our Team" },
    { url: "assets/images/gallery/meeting-hall.jpg", label: "Meeting & Training Hall" },
    { url: "assets/images/gallery/happy-guests.jpg", label: "Happy Guests" },
    { url: "assets/images/gallery/private-dining.jpg", label: "Private Dining Event" },
  ];
  const galleryGrid = document.getElementById("galleryGrid");
  galleryGrid.innerHTML = GALLERY.map(g => `
    <div class="gallery-item">
      <img src="${g.url}" alt="${g.label} — placeholder photo" loading="lazy">
      <span class="g-label">${g.label}</span>
    </div>
  `).join("");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  galleryGrid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (!item) return;
    lightboxImg.src = item.querySelector("img").src;
    lightbox.classList.add("open");
  });
  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.classList.remove("open"); });

  /* ================================================================
     WHY CHOOSE US
     ================================================================ */
  const WHY = [
    { icon: `<path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/>`, title: "Premium Ingredients", text: "Fresh meat and produce sourced daily." },
    { icon: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>`, title: "Fast Service", text: "Kitchen tuned for quick tables and quicker deliveries." },
    { icon: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`, title: "Professional Chefs", text: "Karahi to pizza, each station run by specialists." },
    { icon: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`, title: "Family Friendly", text: "A dedicated hall for family sittings." },
    { icon: `<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>`, title: "Fresh, Always", text: "Cooked to order, not sitting on a warmer." },
    { icon: `<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>`, title: "Always Reachable", text: "Call, WhatsApp, or walk in — support placeholder." },
    { icon: `<rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>`, title: "Free Home Delivery", text: "No delivery charges anywhere in Jampur." },
    { icon: `<path d="M20 7h-9M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>`, title: "Luxury Environment", text: "Two halls — family and meeting/conference." },
  ].slice(0, 8);

  document.getElementById("whyGrid").innerHTML = WHY.map((w, i) => `
    <div class="why-card reveal reveal-delay-${(i % 4) + 1}">
      <div class="why-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${w.icon}</svg></div>
      <h3>${w.title}</h3>
      <p>${w.text}</p>
    </div>
  `).join("");

  /* ================================================================
     TESTIMONIALS (placeholder)
     ================================================================ */
  const TESTI = [
    { name: "Placeholder Guest", loc: "Jampur", text: "Testimonial placeholder — swap in a real customer quote about the karahi or the delivery speed.", avatar: "https://i.pravatar.cc/100?img=12" },
    { name: "Placeholder Guest", loc: "Dera Chungi", text: "Testimonial placeholder — swap in a real quote about the family hall or a birthday order.", avatar: "https://i.pravatar.cc/100?img=32" },
    { name: "Placeholder Guest", loc: "Jampur", text: "Testimonial placeholder — swap in a real quote about the BBQ or the pizza deals.", avatar: "https://i.pravatar.cc/100?img=47" },
  ];
  document.getElementById("testiGrid").innerHTML = TESTI.map((t, i) => `
    <div class="testi-card reveal reveal-delay-${i + 1}">
      <div class="testi-stars">★★★★★</div>
      <p>"${t.text}"</p>
      <div class="testi-person">
        <img src="${t.avatar}" alt="${t.name}">
        <div><div class="t-name">${t.name}</div><div class="t-loc">${t.loc}</div></div>
      </div>
    </div>
  `).join("");

  /* ================================================================
     INFO CARDS
     ================================================================ */
  const INFO = [
    { label: "Opening Hours", value: "Hours placeholder — update with real timings", icon: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>` },
    { label: "Address", value: "Opposite Shell Petroleum, Dera Chungi, Jampur", icon: `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>` },
    { label: "Parking", value: "Available on-site — placeholder detail", icon: `<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M7 6V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>` },
    { label: "Delivery", value: "Free home delivery across Jampur", icon: `<rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>` },
    { label: "Takeaway", value: "Walk-in takeaway available", icon: `<path d="M3 7h18l-1.5 12.5A2 2 0 0 1 17.5 21h-11a2 2 0 0 1-2-1.5L3 7z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>` },
    { label: "Dining Capacity", value: "Family hall + meeting/conference hall", icon: `<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>` },
    { label: "Cuisine", value: "Pakistani, BBQ, Chinese, Fast Food, Pizza", icon: `<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>` },
    { label: "Reservation Policy", value: "No charges on meeting-hall bookings", icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>` },
  ];
  document.getElementById("infoGrid").innerHTML = INFO.map(c => `
    <div class="info-card reveal">
      <div class="i-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${c.icon}</svg></div>
      <h4>${c.label}</h4>
      <p>${c.value}</p>
    </div>
  `).join("");

  /* ================================================================
     RESERVATION FORM (frontend only)
     ================================================================ */
  const reserveForm = document.getElementById("reserveForm");
  const formSuccess = document.getElementById("formSuccess");
  reserveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.classList.add("show");
    reserveForm.reset();
    formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* ---------- NEWSLETTER (frontend only) ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector("input");
    input.value = "";
    input.placeholder = "Subscribed! ✓";
  });

})();
