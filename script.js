/* =========================================================
   Crochet World — Interactive Script (EN / বাংলা + Slideshow)
   ========================================================= */

const TRANSLATIONS = {
  en: {
    brandName: "Crochet World",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "Our Story",
    aboutEyebrow: "Made by Hand, Made at Home",
    aboutTitle: "Crafted with warmth by Mom",
    aboutText:
      "Every stitch at Crochet World is carefully crocheted by hand using soft, cozy yarn. You can even customize the color, size, and some designs—made with patience and love to brighten your home or become a thoughtful gift.",
    feat1: "100% Handmade",
    feat2: "Soft Quality Yarn",
    featCustom: "Custom Color, Size & Design",
    feat3: "Order via WhatsApp",
    productsEyebrow: "Collection",
    productsTitle: "Our Handmade Products",
    productsSubtitle:
      'Tap "Buy Now" on any item to send us the product ID directly on WhatsApp.',
    buyNow: "Buy Now",
    currencyPrefix: "৳",
    footerCopy: "© 2026 Crochet World. Handmade with love.",
    categories: {
      all: "All",
      bags: "Bags",
      decor: "Home Decor",
      gifts: "Gifts",
      wearables: "Wearables",
    },
  },
  bn: {
    brandName: "ক্রোশেট ওয়ার্ল্ড",
    navHome: "হোম",
    navProducts: "পণ্যসমূহ",
    navAbout: "আমাদের গল্প",
    aboutEyebrow: "হাতে তৈরি, ঘরে তৈরি",
    aboutTitle: "মায়ের ভালোবাসায় বোনা",
    aboutText:
      "ক্রোশেট ওয়ার্ল্ডের প্রতিটি পণ্য নরম ও আরামদায়ক সুতা দিয়ে যত্নসহকারে হাতে বোনা হয়। আপনার পছন্দমতো রঙ, সাইজ এবং কিছু ডিজাইনও কাস্টমাইজ করে নিতে পারবেন—ঘরের সাজ বা প্রিয়জনের উপহারের জন্য চমৎকার।",
    feat1: "১০০% হাতে তৈরি",
    feat2: "নরম ও মানসম্মত সুতা",
    featCustom: "কাস্টম রঙ, সাইজ ও ডিজাইন",
    feat3: "হোয়াটসঅ্যাপে অর্ডার",
    productsEyebrow: "কালেকশন",
    productsTitle: "আমাদের হাতে তৈরি পণ্য",
    productsSubtitle:
      "যেকোনো পণ্যের 'কিনুন' বাটনে ক্লিক করলে পণ্যের আইডি সহ হোয়াটসঅ্যাপ খুলে যাবে।",
    buyNow: "কিনুন",
    currencyPrefix: "৳",
    footerCopy: "© ২০২৬ ক্রোশেট ওয়ার্ল্ড। ভালোবাসায় হাতে তৈরি।",
    categories: {
      all: "সবগুলো",
      bags: "ব্যাগ",
      decor: "হোম ডেকর",
      gifts: "উপহার",
      wearables: "পোশাক ও স্কার্ফ",
    },
  },
};

let currentLang = localStorage.getItem("crochet_lang") || "en";
let currentCategory = "all";
let currentSlide = 0;
let slideTimer = null;

function buildWhatsAppLink(productId) {
  const message =
    currentLang === "bn"
      ? `আমি এটি কিনতে চাই - "${productId}"`
      : `I would like to buy - "${productId}"`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatPrice(amount) {
  const formatted =
    currentLang === "bn"
      ? amount.toLocaleString("bn-BD")
      : amount.toLocaleString("en-US");
  return `${TRANSLATIONS[currentLang].currencyPrefix}${formatted}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  document.body.classList.toggle("lang-bn", currentLang === "bn");

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });
}

/* ---------- Hero Slideshow ---------- */
function renderHeroSlides() {
  const slidesEl = document.getElementById("heroSlides");
  const dotsEl = document.getElementById("heroDots");

  slidesEl.innerHTML = HERO_SLIDES.map(
    (slide, i) => `
      <div class="hero-slide ${i === currentSlide ? "active" : ""}">
        <img class="hero-slide-bg" src="${slide.image}" alt="${slide.title[currentLang]}" />
        <div class="hero-overlay"></div>
        <div class="container">
          <div class="hero-content">
            <span class="hero-badge">${slide.badge[currentLang]}</span>
            <h1>${slide.title[currentLang]}</h1>
            <p>${slide.subtitle[currentLang]}</p>
            <a href="${slide.target}" class="btn btn-primary">${slide.cta[currentLang]}</a>
          </div>
        </div>
      </div>
    `
  ).join("");

  dotsEl.innerHTML = HERO_SLIDES.map(
    (_, i) => `
      <button
        type="button"
        class="hero-dot ${i === currentSlide ? "active" : ""}"
        data-slide="${i}"
        aria-label="Go to slide ${i + 1}"
      ></button>
    `
  ).join("");

  dotsEl.querySelectorAll(".hero-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.slide));
    });
  });
}

function goToSlide(index) {
  const total = HERO_SLIDES.length;
  currentSlide = (index + total) % total;

  document.querySelectorAll(".hero-slide").forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });
  document.querySelectorAll(".hero-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  restartAutoSlide();
}

function restartAutoSlide() {
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
}

/* ---------- Category Filters ---------- */
function renderCategories() {
  const container = document.getElementById("categoryFilters");
  const categories = TRANSLATIONS[currentLang].categories;

  container.innerHTML = Object.entries(categories)
    .map(
      ([key, label]) => `
        <button
          type="button"
          class="filter-btn ${key === currentCategory ? "active" : ""}"
          data-category="${key}"
        >
          ${label}
        </button>
      `
    )
    .join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

/* ---------- Product Grid ---------- */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const buyLabel = TRANSLATIONS[currentLang].buyNow;

  const filtered =
    currentCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === currentCategory);

  grid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card" data-id="${product.id}">
          <div class="product-image-wrap" data-open-modal="${product.id}">
            <img src="${product.image}" alt="${product.name[currentLang]}" loading="lazy" />
            ${
              product.tag
                ? `<span class="product-tag">${product.tag[currentLang]}</span>`
                : ""
            }
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-id-badge">${product.id}</span>
            </div>
            <h3 class="product-title" data-open-modal="${product.id}">
              ${product.name[currentLang]}
            </h3>
            <p class="product-desc">${product.description[currentLang]}</p>
            <div class="product-footer">
              <span class="product-price">${formatPrice(product.price)}</span>
              <a
                class="btn btn-whatsapp"
                href="${buildWhatsAppLink(product.id)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${buyLabel}
              </a>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  grid.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.openModal));
  });
}

/* ---------- Quick-View Modal ---------- */
function openModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("productModal");
  const modalImg = document.getElementById("modalImage");
  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  modalImg.src = gallery[0];
  modalImg.alt = product.name[currentLang];
  document.getElementById("modalId").textContent = product.id;
  document.getElementById("modalTitle").textContent = product.name[currentLang];
  document.getElementById("modalPrice").textContent = formatPrice(product.price);
  document.getElementById("modalDesc").textContent =
    product.description[currentLang];
  document.getElementById("modalBuyBtn").href = buildWhatsAppLink(product.id);

  // Build thumbnail switcher inside modal image wrapper
  const imageWrap = modal.querySelector(".modal-image-wrap");
  const oldThumbs = imageWrap.querySelector(".modal-thumbs");
  if (oldThumbs) oldThumbs.remove();

  if (gallery.length > 1) {
    const thumbs = document.createElement("div");
    thumbs.className = "modal-thumbs";
    gallery.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `modal-thumb ${i === 0 ? "active" : ""}`;
      btn.innerHTML = `<img src="${src}" alt="${product.name[currentLang]} view ${i + 1}" />`;
      btn.addEventListener("click", () => {
        modalImg.src = src;
        thumbs
          .querySelectorAll(".modal-thumb")
          .forEach((t, idx) => t.classList.toggle("active", idx === i));
      });
      thumbs.appendChild(btn);
    });
    imageWrap.appendChild(thumbs);
  }

  modal.hidden = false;
}

function closeModal() {
  document.getElementById("productModal").hidden = true;
}

/* ---------- Init ---------- */
function renderAll() {
  applyStaticTranslations();
  renderHeroSlides();
  renderCategories();
  renderProducts();
}

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  restartAutoSlide();

  document.getElementById("heroPrev").addEventListener("click", () => {
    goToSlide(currentSlide - 1);
  });
  document.getElementById("heroNext").addEventListener("click", () => {
    goToSlide(currentSlide + 1);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = btn.dataset.lang;
      localStorage.setItem("crochet_lang", currentLang);
      renderAll();
    });
  });

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target.id === "productModal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
