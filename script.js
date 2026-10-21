// interaktivitas (animasi, klik tombol, dll)
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const faders = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

faders.forEach(el => observer.observe(el));

// INTRO PAGE
const intro = document.getElementById('intro');
const startBtn = document.getElementById('startBtn');
const starsBox = document.getElementById('introStars');

// bintang acak
for (let i = 0; i < 40; i++) {
  const star = document.createElement('span');
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 3 + 's';
  starsBox.appendChild(star);
}

// kunci scroll selama intro tampil
document.body.style.overflow = 'hidden';

function enterSite() {
  intro.classList.add('hide');
  document.body.style.overflow = '';
  window.scrollTo(0, 0);
}

startBtn.addEventListener('click', enterSite);