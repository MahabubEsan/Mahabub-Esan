document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Drawer Toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  
  if (mobileNavToggle && mobileDrawer) {
    mobileNavToggle.addEventListener('click', () => {
      const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
      mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
      mobileNavToggle.classList.toggle('open');
      mobileDrawer.classList.toggle('open');
    });

    // Close mobile drawer when clicking a link inside it
    const drawerLinks = mobileDrawer.querySelectorAll('.nav-link, .btn');
    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        mobileNavToggle.classList.remove('open');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Active Link Highlighting based on pathname
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
  
  // Highlight Desktop Navigation Links
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Highlight Mobile Drawer Links
  const drawerNavLinks = document.querySelectorAll('.mobile-drawer .nav-link');
  drawerNavLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Scroll Reveal Observers
  const scrollElements = document.querySelectorAll('.scroll-reveal');
  
  const elementInViewport = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once it's revealed to prevent repeatedly firing animations
        observer.unobserve(entry.target);
      }
    });
  };

  const options = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(elementInViewport, options);

  scrollElements.forEach(element => {
    observer.observe(element);
  });
});
