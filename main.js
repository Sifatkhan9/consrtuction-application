document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll behavior (shadow)
  const header = document.querySelector('.site-header');
  const SCROLL_OFFSET = 12;
  window.addEventListener('scroll', () => {
    if (!header) return;
    if (window.scrollY > SCROLL_OFFSET) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, { passive: true });

  // Smooth scroll for internal links (native scroll-behavior is set in CSS, but this improves offset)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 68);
        window.scrollTo({ top, behavior: 'smooth' });
        // close nav on mobile if open
        nav && nav.classList.remove('show');
      }
    });
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle && navToggle.addEventListener('click', () => {
    if (!nav) return;
    nav.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', nav.classList.contains('show'));
  });

  // Booking modal open/close
  const bookingModal = document.getElementById('bookingModal');
  const bookBtns = document.querySelectorAll('#bookBtn, #bookNow, #openBooking');
  const closeModalBtn = document.getElementById('closeModal');
  const cancelBooking = document.getElementById('cancelBooking');

  function openModal() { if (bookingModal) bookingModal.setAttribute('aria-hidden','false'); }
  function closeModal() { if (bookingModal) bookingModal.setAttribute('aria-hidden','true'); }

  bookBtns.forEach(b => b && b.addEventListener('click', openModal));
  closeModalBtn && closeModalBtn.addEventListener('click', closeModal);
  cancelBooking && cancelBooking.addEventListener('click', closeModal);
  bookingModal && bookingModal.addEventListener('click', (e) => { if (e.target === bookingModal) closeModal(); });

  // Simple form handling (client-side only)
  const contactForm = document.getElementById('contactForm');
  const bookingForm = document.getElementById('bookingForm');

  function showNote(el, msg, ok = true){
    if(!el) return;
    el.textContent = msg;
    el.style.color = ok ? '' : '#b91c1c';
  }

  contactForm && contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const note = document.getElementById('formNote');
    if(!name || !email){ showNote(note, 'Please provide name and a valid email.', false); return; }
    showNote(note, 'Sending message...');
    setTimeout(()=>{ contactForm.reset(); showNote(note, 'Thanks! Your message has been sent.'); }, 900);
  });

  bookingForm && bookingForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const bname = document.getElementById('bname').value.trim();
    const bemail = document.getElementById('bemail').value.trim();
    const note = document.getElementById('bookingNote');
    if(!bname || !bemail){ showNote(note, 'Please complete name and email.', false); return; }
    showNote(note, 'Submitting booking...');
    setTimeout(()=>{ bookingForm.reset(); showNote(note, 'Booking received! Our team will reach out.'); setTimeout(()=>{ closeModal(); },1200); }, 1100);
  });

  // Reveal on scroll with IntersectionObserver
  const revealEls = document.querySelectorAll('.fade-reveal, .card, .project, .hero-content, .stat');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => obs.observe(el));
  } else {
    // fallback: reveal immediately
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // keyboard: Esc to close modal / nav
  window.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape') {
      closeModal();
      nav && nav.classList.remove('show');
    }
  });
});
