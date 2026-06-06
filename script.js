document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // DOM Elements
  const header = document.getElementById('main-header');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-navigation');
  const navLinks = document.querySelectorAll('.nav-link');
  const ctaButtons = document.querySelectorAll('.trigger-cta');
  const modal = document.getElementById('cta-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const orderForm = document.getElementById('order-simulator-form');
  const successView = document.getElementById('success-view');
  const successCloseBtn = document.getElementById('success-close-btn');

  // Simulator inputs and displays
  const pickupCitySelect = document.getElementById('pickup-city');
  const deliveryCitySelect = document.getElementById('delivery-city');
  const deliveryTypeSelect = document.getElementById('delivery-type');
  const calculatedPriceDisplay = document.getElementById('calculated-price');
  const calculationDetailDisplay = document.getElementById('calculation-detail');

  // --- STICKY HEADER ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNavLink();
  });

  // --- MOBILE MENU TOGGLE ---
  mobileMenuToggle.addEventListener('click', () => {
    const isMenuOpen = navMenu.classList.toggle('active');

    // Toggle menu icon between burger and close
    const icon = mobileMenuToggle.querySelector('i');
    if (isMenuOpen) {
      icon.setAttribute('data-lucide', 'x');
    } else {
      icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = mobileMenuToggle.querySelector('i');
      icon.setAttribute('data-lucide', 'menu');
      lucide.createIcons();
    });
  });

  // --- ACTIVE SCROLL SPY ---
  const sections = document.querySelectorAll('section[id]');

  function highlightNavLink() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
      } else {
        document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
      }
    });
  }

  // --- MODAL HANDLING ---
  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable page scrolling while modal is open
    // Reset views
    orderForm.style.display = 'block';
    successView.style.display = 'none';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Enable page scrolling
  }

  ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Prefill delivery-type based on button clicked
      if (btn.id === 'cta-standard') {
        deliveryTypeSelect.value = 'standard';
      } else if (btn.id === 'cta-express' || btn.id === 'nav-cta-btn' || btn.id === 'hero-primary-cta') {
        deliveryTypeSelect.value = 'express';
      } else if (btn.id === 'cta-interurban') {
        deliveryTypeSelect.value = 'interurban';
      }

      // Run price calculation updates
      calculatePrice();
      openModal();
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // --- INTERACTIVE PRICE CALCULATOR ---
  function calculatePrice() {
    const pickup = pickupCitySelect.value;
    const delivery = deliveryCitySelect.value;
    let type = deliveryTypeSelect.value;

    let basePrice = 1500;
    let detailText = "Livraison le jour même à Abidjan.";

    // Auto-override type if interior cities selected
    if (pickup === 'Autre' || delivery === 'Autre') {
      type = 'interurban';
      deliveryTypeSelect.value = 'interurban';
    }

    if (type === 'standard') {
      basePrice = 1500;
      detailText = "Livraison standard le jour même à Abidjan.";
      // If cross-town delivery (different municipalities), add minor fee
      if (pickup !== delivery && pickup !== 'Autre' && delivery !== 'Autre') {
        basePrice += 500;
        detailText = "Livraison standard. Tarif inclut +500 FCFA pour trajet inter-communes.";
      }
    } else if (type === 'express') {
      basePrice = 3000;
      detailText = "Livraison prioritaire en moins de 2 heures.";
      // If cross-town delivery, add minor fee
      if (pickup !== delivery && pickup !== 'Autre' && delivery !== 'Autre') {
        basePrice += 500;
        detailText = "Livraison express. Tarif inclut +500 FCFA pour trajet inter-communes.";
      }
    } else if (type === 'interurban') {
      basePrice = 5000;
      detailText = "Livraison vers l'intérieur du pays sous 24h garanties.";
    }

    // Format price with spaces
    const formattedPrice = basePrice.toLocaleString('fr-FR') + ' FCFA';
    calculatedPriceDisplay.textContent = formattedPrice;
    calculationDetailDisplay.textContent = detailText;
  }

  // Bind inputs to price calculator
  pickupCitySelect.addEventListener('change', calculatePrice);
  deliveryCitySelect.addEventListener('change', calculatePrice);
  deliveryTypeSelect.addEventListener('change', calculatePrice);

  // --- FORM SUBMISSION & LEAD GEN SUCCESS ---
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const clientName = document.getElementById('client-name').value.trim();
    const clientPhone = document.getElementById('client-phone').value.trim();

    if (clientName && clientPhone) {
      // Show success info
      document.getElementById('success-client-name').textContent = clientName;
      document.getElementById('success-client-phone').textContent = clientPhone;

      // Swap views in modal
      orderForm.style.display = 'none';
      successView.style.display = 'block';

      // Reset form fields
      orderForm.reset();
    }
  });

  successCloseBtn.addEventListener('click', closeModal);

  // --- SCROLL ANIMATIONS (INTERSECTION OBSERVER) ---
  const scrollElements = document.querySelectorAll('.step-card, .pricing-card, .testimonial-card, .hero-content, .hero-image-container');

  // Add base reveal class to items
  scrollElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scrollElements.forEach(el => observer.observe(el));
});
