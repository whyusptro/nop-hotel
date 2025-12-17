// Testimoni Carousel
const testimonials = document.querySelectorAll('.testimonial');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let currentIndex = 0;

function showTestimonial(index){
  testimonials.forEach((t,i) => t.classList.toggle('active', i === index));
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentIndex);
});

// Auto-slide setiap 5 detik
setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 5000);

// Animasi scroll cards
const cards = document.querySelectorAll('.fade-in');
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
cards.forEach(card => observer.observe(card));

// Smooth scroll menu
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({behavior: 'smooth', block: 'start'});
  });
});

// Parallax header
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  const offset = window.scrollY;
  header.style.backgroundPositionY = offset * 0.5 + "px";
});

// Navbar berubah background saat scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if(window.scrollY > 50){
    nav.style.background = 'rgba(11, 15, 20, 1)'; // solid saat scroll
  } else {
    nav.style.background = 'rgba(11, 15, 20, 0.9)'; // semi-transparan awal
  }
});

