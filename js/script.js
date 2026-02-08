/* ===== ANIMACIÓN DE CARDS AL SCROLL ===== */

const cards = document.querySelectorAll('.card');

const mostrarCards = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('card-visible');
                }, index * 150);
            }
        });
    },
    { threshold: 0.2 }
);

cards.forEach(card => mostrarCards.observe(card));

// HERO CAROUSEL AUTOMÁTICO
const slides = document.querySelectorAll('.hero-carousel .slide');
let currentSlide = 0;
const slideInterval = 5000; // 5 segundos

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, slideInterval);
