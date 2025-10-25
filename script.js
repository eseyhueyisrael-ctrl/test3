// script.js — reveal, smooth scroll, subtle parallax

(function () {
  const q = s => document.querySelector(s);
  const qAll = s => Array.from(document.querySelectorAll(s));

  // reveal header/hero/footer on load
  window.addEventListener('load', () => {
    requestAnimationFrame(()=> {
      q('.site-nav')?.classList.add('visible');
      q('.hero')?.classList.add('visible');
      q('.site-foot')?.classList.add('visible');
    });
  });

  // IntersectionObserver to reveal cards staggered
  const cards = qAll('.card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const idx = Number(el.dataset.index || 0);
          setTimeout(() => el.classList.add('visible'), idx * 120);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.22, rootMargin: '0px 0px -8% 0px' });
    cards.forEach(c => io.observe(c));
  } else {
    cards.forEach((c, i) => setTimeout(()=> c.classList.add('visible'), 180*i));
  }

  // subtle parallax (wide screens only)
  function setupParallax(){
    if (!window.matchMedia('(min-width:900px)').matches) return;
    let t;
    window.addEventListener('mousemove', (e) => {
      const px = (e.clientX / innerWidth - 0.5) * 6;
      const py = (e.clientY / innerHeight - 0.5) * 6;
      const tx = (px * -0.12).toFixed(2);
      const ty = (py * -0.12).toFixed(2);
      document.documentElement.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      clearTimeout(t);
      t = setTimeout(()=> document.documentElement.style.transform = '', 220);
    }, { passive:true });

    window.addEventListener('scroll', ()=> {
      const sc = Math.min(window.scrollY / 260, 1);
      const y = (sc * -8).toFixed(2);
      document.documentElement.style.setProperty('--bg-transform', `translate3d(0, ${y}px, 0)`);
    }, { passive:true });
  }
  setupParallax();

  // Smooth scroll helpers
  function smoothTo(selector, offset = -24){
    const el = document.querySelector(selector);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=> {
      e.preventDefault();
      smoothTo(a.getAttribute('href'));
    });
  });
  q('#btn-explore')?.addEventListener('click', ()=> smoothTo('#explore'));
})();
