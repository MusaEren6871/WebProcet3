document.addEventListener("DOMContentLoaded", () => {

  const cards = [...document.querySelectorAll('.service-card')];
  const overlay = document.getElementById('overlay');
  const overlayTitle = document.getElementById('overlayTitle');
  const overlayText = document.getElementById('overlayText');
  const overlayImage = document.getElementById('overlayImage');
  const closeBtn = document.getElementById('closeBtn');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');

  if (!cards.length || !overlay || !closeBtn) {
    console.error("Gerekli elementler bulunamadı");
    return;
  }

  let currentIndex = 0;

  function openModal(index) {
    const card = cards[index];

    const titleKey = card.dataset.i18nTitle;
    const textKey  = card.dataset.i18nText;

    overlayTitle.innerHTML = translations[titleKey] || "";
    overlayText.innerHTML  = translations[textKey] || "";
    overlayImage.src = card.dataset.image;

    overlayImage.style.height = card.dataset.imgHeight
      ? card.dataset.imgHeight + "px"
      : "220px";

    currentIndex = index;
    overlay.classList.add("active");
  }

  cards.forEach((card, index) => {
    card.addEventListener('click', () => openModal(index));
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    openModal(currentIndex);
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    openModal(currentIndex);
  });

  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('active');
  });

  let currentLang = "tr";
  let translations = {};

  async function loadLanguage(lang) {
    const res = await fetch(`lang/${lang}.json`);
    translations = await res.json();

    // Normal metinler
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[key]) {
        el.innerHTML = translations[key];
      }
    });

    // Dil & yön
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Active button
    document.querySelectorAll(".lang-switch button").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    currentLang = lang;
  }

  // buton click
  document.querySelectorAll(".lang-switch button").forEach(btn => {
    btn.addEventListener("click", () => {
      loadLanguage(btn.dataset.lang);
    });
  });

  // ilk yükleme
  loadLanguage("tr");


});
