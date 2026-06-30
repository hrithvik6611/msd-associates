// ===== LANGUAGE TOGGLE (persisted) =====
function setLang(lang){
  document.body.className = document.body.className.replace(/lang-\w+/, '').trim();
  document.body.classList.add('lang-' + lang);
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.lang-btn[data-lang="' + lang + '"]').forEach(b => b.classList.add('active'));
  try { localStorage.setItem('msd-lang', lang); } catch(e){}
}
(function initLang(){
  let saved = 'en';
  try { saved = localStorage.getItem('msd-lang') || 'en'; } catch(e){}
  document.addEventListener('DOMContentLoaded', () => setLang(saved));
})();

// ===== NAV SHRINK ON SCROLL =====
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav');
  if(nav){
    window.addEventListener('scroll', () => {
      nav.classList.toggle('shrink', window.scrollY > 40);
    }, { passive:true });
  }

  // ===== MOBILE MENU =====
  const burger = document.querySelector('.nav-burger');
  const panel = document.querySelector('.mobile-panel');
  if(burger && panel){
    burger.addEventListener('click', () => panel.classList.add('open'));
    panel.querySelectorAll('a, .mp-close').forEach(el => {
      el.addEventListener('click', () => panel.classList.remove('open'));
    });
  }

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window && counters.length){
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cio.observe(el));
  }
  function animateCounter(el){
    const target = el.getAttribute('data-count');
    const numMatch = target.match(/[\d.]+/);
    if(!numMatch){ el.textContent = target; return; }
    const num = parseFloat(numMatch[0]);
    const prefix = target.split(numMatch[0])[0];
    const suffix = target.split(numMatch[0])[1];
    const duration = 1100;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * num);
      el.textContent = prefix + current + suffix;
      if(progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });

  // ===== WHATSAPP FORM PREFILL =====
  const waForm = document.getElementById('wa-enquiry-form');
  if(waForm){
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wa-name').value.trim();
      const course = document.getElementById('wa-course').value;
      const message = document.getElementById('wa-message').value.trim();
      let text = `Hi, my name is ${name}. I'm interested in the ${course} at MSD Associates.`;
      if(message) text += ` ${message}`;
      const url = 'https://wa.me/919360386764?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }
});
