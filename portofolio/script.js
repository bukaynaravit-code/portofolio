/* script.js
   Simple JS to enable:
   - mobile hamburger menu
   - intersection observer for reveal-on-scroll
   - parallax small effect on hero portrait
   - project modal open/close
   - update footer year
*/

document.addEventListener('DOMContentLoaded', () => {
  // header hamburger
  const hamburger = document.querySelector('.hamburger');
  const navList = document.querySelector('.nav-list');
  hamburger?.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    navList.style.display = navList.style.display === 'flex' ? '' : 'flex';
  });

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('active');
        // optionally unobserve to improve perf
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => io.observe(r));

  // small parallax for elements with [data-parallax]
  const parallaxEl = document.querySelector('[data-parallax]');
  if (parallaxEl) {
    window.addEventListener('mousemove', (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = (e.clientX - w / 2) / w;
      const y = (e.clientY - h / 2) / h;
      // subtle translate
      parallaxEl.style.transform = `translate3d(${x * 10}px, ${y * 10}px, 0)`;
    });
    // small reset on leave
    window.addEventListener('mouseleave', () => parallaxEl.style.transform = '');
  }

  // project modal
  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');

  function openModal(src, title, desc) {
    modalImg.src = src;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img')?.src || '';
      const title = card.getAttribute('data-title') || '';
      const desc = card.getAttribute('data-desc') || '';
      openModal(img, title, desc);
    });
    // keyboard accessible
    card.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        card.click();
      }
    });
  });

  // close via backdrop or button
  document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));

  // close on Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // update footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
