const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.carousel-button.next');
const prevButton = document.querySelector('.carousel-button.prev');
const navContainer = document.querySelector('.carousel-nav');

let currentIndex = 0;

// Build indicator dots dynamically
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('carousel-indicator');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  navContainer.appendChild(dot);
});

const dots = Array.from(navContainer.children);

function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex))
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
    pauseThenResume()
}

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
  pauseThenResume()
});

prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
  pauseThenResume()
});

let autoplayInterval;

function startAutoplay() {
clearAutoplay();
  autoplayInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  }, 4000);
}

function pauseThenResume() {
clearAutoplay();
  autoplayInterval = setTimeout(() => {
    startAutoplay(); 
  }, 6000);
}

function clearAutoplay() {
  clearInterval(autoplayInterval);
  clearTimeout(autoplayInterval);
}
updateCarousel()
startAutoplay();

function copyEmail() {
  const email = "managesandul@gmail.com";
  const tooltip = document.getElementById('copy-tooltip');

  navigator.clipboard.writeText(email).then(() => {
    tooltip.textContent = "Copied!";
    tooltip.classList.add('show');

    setTimeout(() => {
      tooltip.classList.remove('show');
      setTimeout(() => {
        tooltip.textContent = "Copy email";
      }, 200);
    }, 1500);
  }).catch(() => {
    tooltip.textContent = "Failed to copy";
    tooltip.classList.add('show');
    setTimeout(() => tooltip.classList.remove('show'), 1500);
  });
}

const modal = document.getElementById('video-modal');
const iframe = document.getElementById('demo-iframe');
const closeBtn = document.getElementById('close-modal');

document.querySelectorAll('.extra-btns[data-video]').forEach(btn => {
    btn.addEventListener('click', () => {
        iframe.src = btn.dataset.video + '?autoplay=1';
        modal.classList.add('open');
    });
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

function closeModal() {
    modal.classList.remove('open');
    iframe.src = '';
}