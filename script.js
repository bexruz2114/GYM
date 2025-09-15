// PulseFit interactions: nav toggle, smooth-scroll, filter programs, testimonial slider, reservation handling, theme toggle

document.addEventListener('DOMContentLoaded', () => {
  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // NAV toggle for mobile
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.querySelector('.main-nav ul');
  navToggle.addEventListener('click', () => mainNav.classList.toggle('active'));

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (mainNav.classList.contains('active')) mainNav.classList.remove('active');
      }
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  const app = document.getElementById('app');
  themeToggle.addEventListener('click', () => {
    app.classList.toggle('theme-light');
  });

  // Program filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('#program-grid .program-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) card.style.display = '';
        else card.style.display = 'none';
      });
    });
  });

  // Testimonial slider
  const slides = document.querySelectorAll('.t-slide');
  let sIndex = 0;
  const prevT = document.getElementById('prev-t');
  const nextT = document.getElementById('next-t');
  function showSlide(i) {
    slides.forEach(sl => sl.classList.remove('active'));
    slides[i].classList.add('active');
  }
  if (slides.length) showSlide(sIndex);
  prevT.addEventListener('click', ()=>{ sIndex = (sIndex-1 + slides.length) % slides.length; showSlide(sIndex); });
  nextT.addEventListener('click', ()=>{ sIndex = (sIndex+1) % slides.length; showSlide(sIndex); });
  setInterval(()=>{ sIndex = (sIndex+1) % slides.length; showSlide(sIndex); }, 7000);

  // Reservation form
  const resForm = document.getElementById('reservation-form');
  const resStatus = document.getElementById('res-status');
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(resForm);
    const name = fd.get('name'), email = fd.get('email'), phone = fd.get('phone');
    if (!name || !email || !phone) {
      resStatus.textContent = 'Iltimos, ismingiz, email va telefonni to‘ldiring.';
      resStatus.style.color = '#ff6b6b';
      return;
    }
    resStatus.textContent = 'So‘rovingiz jo‘natilmoqda...';
    resStatus.style.color = 'var(--muted)';
    setTimeout(()=>{
      resStatus.textContent = `Rahmat, ${name.split(' ')[0]}! Tez orada bog'lanamiz.`;
      resStatus.style.color = '#9be7a9';
      resForm.reset();
    }, 1300);
  });

  // Select plan quick action
  window.selectPlan = function(plan){
    alert(`You selected the ${plan} plan. Our team will contact you shortly.`);
    // optionally scroll to reservation
    document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
  };

  // Subscribe form
  const subForm = document.getElementById('subscribe-form');
  subForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = subForm.querySelector('input[name="email"]').value;
    if (!email.includes('@')) { alert('Iltimos, to‘g‘ri email kiriting'); return; }
    alert(`Rahmat! ${email} bilan obuna bo'ldingiz.`);
    subForm.reset();
  });

  // Accessibility: close mobile menu with Esc
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape') {
      if (mainNav.classList.contains('active')) mainNav.classList.remove('active');
    }
  });

  // Optional: autoplay control for hero video respecting reduced motion
  const heroVideo = document.getElementById('hero-video');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.pause();
  }
});
