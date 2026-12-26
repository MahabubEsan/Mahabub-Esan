document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Elevation
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 18) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Nav Drawer Toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileNavToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileNavToggle.setAttribute('aria-expanded', 'false');
      mobileNavToggle.classList.remove('open');
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    };

    mobileNavToggle.addEventListener('click', () => {
      const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      } else {
        mobileNavToggle.setAttribute('aria-expanded', 'true');
        mobileNavToggle.classList.add('open');
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });

    mobileDrawer.querySelectorAll('.nav-link, .btn').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  // 3. Active Link Highlighting (supports clean URLs and .html)
  const rawPath = window.location.pathname.replace(/\/+$/, '');
  const segment = rawPath.substring(rawPath.lastIndexOf('/') + 1) || 'index.html';
  const normalizedCurrent = segment.replace(/\.html$/i, '') || 'index';

  const applyActive = (selector) => {
    document.querySelectorAll(selector).forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#') || href.startsWith('http')) return;
      const cleanHref = href.replace(/^\.\.\//, '').replace(/^\//, '').replace(/\.html$/i, '') || 'index';
      if (cleanHref === normalizedCurrent || (rawPath.includes('/blog/') && cleanHref === 'blog')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  applyActive('.nav-links .nav-link');
  applyActive('.mobile-drawer .nav-link');

  // 4. Scroll Reveal Observer
  const scrollElements = document.querySelectorAll('.scroll-reveal');
  if ('IntersectionObserver' in window && scrollElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    scrollElements.forEach((el) => observer.observe(el));
  } else {
    scrollElements.forEach((el) => el.classList.add('active'));
  }
});
