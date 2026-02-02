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

  overlayTitle.textContent = card.dataset.title;
  overlayText.innerHTML = card.dataset.text;
  overlayImage.src = card.dataset.image;

  // 👇 Burası asıl olay
  overlayImage.style.height = card.dataset.imgHeight
    ? card.dataset.imgHeight + "px"
    : "220px"; // default

  currentIndex = index;
  overlay.classList.add('active');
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

});
