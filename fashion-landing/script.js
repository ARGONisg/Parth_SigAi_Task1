document.addEventListener('DOMContentLoaded', () => {
  const navToggleButton = document.getElementById('navToggle');
  const navMenu = document.getElementById('nav-menu');
  const newsletterForm = document.getElementById('newsletterForm');
  const formHint = document.getElementById('formHint');
  const joinBtn = document.getElementById('joinBtn');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  if (navToggleButton && navMenu) {
    navToggleButton.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggleButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Reveal on scroll
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  revealElements.forEach(el => observer.observe(el));

  // Newsletter signup
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      formHint.textContent = '';
      const email = (newsletterForm.elements.namedItem('email')?.value || '').trim();

      if (!isValidEmail(email)) {
        setHint('Enter a valid email address.');
        return;
      }

      setLoading(true);
      try {
        // Simulate network request
        await sleep(800);
        setHint('You\'re on the list. Welcome to the glow.');
        showToast('Thanks for joining Velvet Nova ✦');
        newsletterForm.reset();
      } catch (err) {
        setHint('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    });
  }

  // Add to cart mock
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const product = button.getAttribute('data-product') || 'Item';
      showToast(`${product} added to bag`);
      button.classList.add('added');
      setTimeout(() => button.classList.remove('added'), 1000);
    });
  });

  // Lookbook pause/resume on click
  document.querySelectorAll('.look img').forEach(img => {
    img.addEventListener('click', () => {
      const isPaused = img.style.animationPlayState === 'paused';
      img.style.animationPlayState = isPaused ? 'running' : 'paused';
      if (!isPaused) {
        // simple flash freeze effect
        img.style.filter = 'saturate(1.25) contrast(1.15)';
        setTimeout(() => img.style.filter = '', 300);
      }
    });
  });

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setHint(message) {
    if (!formHint) return;
    formHint.textContent = message;
  }

  function setLoading(isLoading) {
    if (!joinBtn) return;
    joinBtn.disabled = isLoading;
    joinBtn.style.opacity = isLoading ? '0.7' : '1';
    joinBtn.textContent = isLoading ? 'Joining…' : 'Join';
  }

  function sleep(ms) {
    return new Promise(res => setTimeout(res, ms));
  }

  let toastHideTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastHideTimer) clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  }
});