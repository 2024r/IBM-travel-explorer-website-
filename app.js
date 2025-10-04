// Travel Explorer Pro JavaScript

// Application data
const appData = {
  "companyInfo": {
    "name": "Travel Explorer Pro",
    "tagline": "Discover the World, Create Memories",
    "description": "Your trusted travel partner for unforgettable journeys across India and the world",
    "yearsOfExperience": "10+",
    "happyCustomers": "5000+",
    "destinationsCovered": "50+",
    "phone": "+91-9876543210",
    "email": "info@travelexplorerpro.com"
  },
  "services": [
    {
      "title": "Best Price Guarantee",
      "description": "Competitive pricing that fits your budget with best deals in the market",
      "icon": "💰"
    },
    {
      "title": "Easy EMI Options", 
      "description": "Flexible payment plans with easy installments and multiple payment options",
      "icon": "💳"
    },
    {
      "title": "24/7 Support",
      "description": "Round-the-clock assistance and customer support during your entire journey",
      "icon": "📞"
    },
    {
      "title": "Customized Packages",
      "description": "Tailor-made travel experiences designed according to your preferences",
      "icon": "✈️"
    },
    {
      "title": "Professional Guides",
      "description": "Experienced local guides with deep knowledge of destinations and culture",
      "icon": "👨‍🏫"
    },
    {
      "title": "Complete Travel Solutions",
      "description": "End-to-end services including flights, hotels, transfers and visa assistance",
      "icon": "🎯"
    }
  ],
  "indianDestinations": [
    {
      "id": 1,
      "name": "Himachal Pradesh",
      "places": "Shimla, Manali, Dharamshala",
      "duration": "5D/4N",
      "price": "₹12,999",
      "description": "Experience the beauty of hill stations with snow-capped mountains and adventure activities",
      "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "rating": 4.8,
      "bestTime": "March to June, Sept to Nov"
    },
    {
      "id": 2,
      "name": "Kashmir", 
      "places": "Srinagar, Gulmarg, Pahalgam",
      "duration": "6D/5N",
      "price": "₹18,999",
      "description": "Paradise on Earth with beautiful valleys, houseboats, and pristine lakes",
      "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
      "rating": 4.9,
      "bestTime": "April to October"
    },
    {
      "id": 3,
      "name": "Kerala",
      "places": "Kochi, Munnar, Alleppey", 
      "duration": "5D/4N",
      "price": "₹15,999",
      "description": "God's Own Country with backwaters, spice gardens, and Ayurvedic treatments",
      "image": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
      "rating": 4.7,
      "bestTime": "October to March"
    },
    {
      "id": 4,
      "name": "Rajasthan",
      "places": "Jaipur, Udaipur, Jodhpur",
      "duration": "7D/6N", 
      "price": "₹19,999",
      "description": "Royal heritage with majestic palaces, forts, and vibrant culture",
      "image": "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
      "rating": 4.6,
      "bestTime": "October to March"
    },
    {
      "id": 5,
      "name": "Goa",
      "places": "Beaches, Churches, Markets",
      "duration": "4D/3N",
      "price": "₹8,999", 
      "description": "Tropical paradise with beautiful beaches, Portuguese heritage, and nightlife",
      "image": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
      "rating": 4.5,
      "bestTime": "November to February"
    },
    {
      "id": 6,
      "name": "Leh Ladakh",
      "places": "Leh, Nubra Valley, Pangong Lake",
      "duration": "8D/7N",
      "price": "₹24,999",
      "description": "High altitude desert with Buddhist monasteries and breathtaking landscapes",
      "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      "rating": 4.9,
      "bestTime": "June to September"
    }
  ],
  "internationalDestinations": [
    {
      "id": 7,
      "name": "Thailand",
      "places": "Bangkok, Phuket, Pattaya",
      "duration": "5D/4N",
      "price": "₹35,999",
      "description": "Land of smiles with temples, beaches, and amazing street food",
      "image": "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
      "rating": 4.7,
      "bestTime": "November to April"
    },
    {
      "id": 8,
      "name": "Dubai",
      "places": "Burj Khalifa, Desert Safari, Shopping",
      "duration": "4D/3N", 
      "price": "₹28,999",
      "description": "Modern metropolis with luxury shopping, stunning architecture, and desert adventures",
      "image": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      "rating": 4.6,
      "bestTime": "November to March"
    },
    {
      "id": 9,
      "name": "Singapore",
      "places": "Marina Bay, Gardens, Universal Studios",
      "duration": "4D/3N",
      "price": "₹32,999", 
      "description": "Garden city with futuristic architecture, diverse culture, and world-class attractions",
      "image": "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
      "rating": 4.8,
      "bestTime": "February to April"
    },
    {
      "id": 10,
      "name": "Maldives",
      "places": "Water Villas, Diving, Resorts",
      "duration": "5D/4N",
      "price": "₹45,999",
      "description": "Tropical paradise with overwater bungalows and pristine coral reefs",
      "image": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
      "rating": 4.9,
      "bestTime": "November to April"
    },
    {
      "id": 11,
      "name": "Europe",
      "places": "Paris, Switzerland, Italy",
      "duration": "10D/9N",
      "price": "₹89,999",
      "description": "Grand European tour with historic cities, stunning landscapes, and rich culture",
      "image": "https://images.unsplash.com/photo-1473951574080-01fe45ec8643?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZXVyb3BlfGVufDB8fDB8fHww",
      "rating": 4.8,
      "bestTime": "April to September"
    },
    {
      "id": 12,
      "name": "Bali",
      "places": "Temples, Rice Terraces, Beaches",
      "duration": "6D/5N",
      "price": "₹38,999",
      "description": "Island of the Gods with Hindu temples, lush landscapes, and spiritual experiences",
      "image": "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800&q=80",
      "rating": 4.7,
      "bestTime": "April to October"
    }
  ],
  "testimonials": [
    {
      "name": "Priya & Rajesh",
      "location": "Mumbai",
      "rating": 5,
      "text": "Amazing experience with Travel Explorer Pro! Our Kashmir honeymoon was perfectly organized. The houseboats, Dal Lake, and Gulmarg were breathtaking. Highly recommended!",
      "package": "Kashmir Honeymoon Package"
    },
    {
      "name": "Amit Kumar", 
      "location": "Delhi",
      "rating": 5,
      "text": "Excellent service for our family trip to Kerala. The backwater cruise and Munnar tea gardens were highlights. Professional guides and seamless arrangements.",
      "package": "Kerala Family Package"
    },
    {
      "name": "Sarah Johnson",
      "location": "London, UK", 
      "rating": 4,
      "text": "Great Thailand experience! Bangkok temples, Phuket beaches, and local food tours were amazing. The team handled everything professionally from visa to hotels.",
      "package": "Thailand Adventure Package"
    },
    {
      "name": "Rohit & Kavya",
      "location": "Bangalore",
      "rating": 5,
      "text": "Our Rajasthan tour was like living in a fairy tale. Udaipur palaces, Jaipur forts, and desert safari in Jodhpur - everything was perfectly planned!",
      "package": "Royal Rajasthan Tour"
    }
  ]
};

// Global variables
let currentModal = null;
let navMenu = null;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  populateHeroDestinations();
  populateServices();
  populateDestinations();
  populateTestimonials();
  initializeModal();
  initializeForms();
  setMinDate();
  showWelcomeMessage();
});

// Navigation functionality
function initializeNavigation() {
  navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navMenu.classList.remove('show-menu');
      
      // Update active link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Smooth scroll to section
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('show-menu')) {
      if (!navMenu.contains(e.target) && !document.getElementById('nav-toggle').contains(e.target)) {
        navMenu.classList.remove('show-menu');
      }
    }
  });

  // Header scroll effect
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
      header.style.background = 'rgba(255, 255, 255, 0.98)';
      header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.background = 'rgba(255, 255, 255, 0.95)';
      header.style.boxShadow = 'var(--shadow-sm)';
    }
  });
}

// Populate hero destinations dropdown
function populateHeroDestinations() {
  const heroDestination = document.getElementById('hero-destination');
  if (!heroDestination) return;

  // Add Indian destinations
  appData.indianDestinations.forEach(destination => {
    const option = document.createElement('option');
    option.value = destination.name;
    option.textContent = `${destination.name} - ${destination.price}`;
    heroDestination.appendChild(option);
  });

  // Add international destinations
  appData.internationalDestinations.forEach(destination => {
    const option = document.createElement('option');
    option.value = destination.name;
    option.textContent = `${destination.name} - ${destination.price}`;
    heroDestination.appendChild(option);
  });
}

// Populate services section
function populateServices() {
  const servicesGrid = document.getElementById('services-grid');
  if (!servicesGrid) return;

  servicesGrid.innerHTML = appData.services.map(service => `
    <div class="service__card">
      <span class="service__icon">${service.icon}</span>
      <h3 class="service__title">${service.title}</h3>
      <p class="service__description">${service.description}</p>
    </div>
  `).join('');
}

// Populate destinations sections
function populateDestinations() {
  // Indian destinations
  const indianGrid = document.getElementById('indian-destinations-grid');
  if (indianGrid) {
    indianGrid.innerHTML = appData.indianDestinations.map(destination => `
      <div class="destination__card" onclick="openDestinationModal(${destination.id}, 'indian')">
        <img src="${destination.image}" alt="${destination.name}" class="destination__image">
        <div class="destination__content">
          <div class="destination__header">
            <h3 class="destination__name">${destination.name}</h3>
            <div class="destination__price">Starting ${destination.price}</div>
          </div>
          <p class="destination__places">📍 ${destination.places}</p>
          <span class="destination__duration">${destination.duration}</span>
          <p class="destination__description">${destination.description}</p>
          <div class="destination__footer">
            <div class="destination__rating">
              <span class="rating-stars">⭐⭐⭐⭐⭐</span>
              <span class="rating-value">${destination.rating}</span>
            </div>
          </div>
          <div class="destination__best-time">
            <strong>Best Time:</strong> ${destination.bestTime}
          </div>
        </div>
      </div>
    `).join('');
  }

  // International destinations
  const internationalGrid = document.getElementById('international-destinations-grid');
  if (internationalGrid) {
    internationalGrid.innerHTML = appData.internationalDestinations.map(destination => `
      <div class="destination__card" onclick="openDestinationModal(${destination.id}, 'international')">
        <img src="${destination.image}" alt="${destination.name}" class="destination__image">
        <div class="destination__content">
          <div class="destination__header">
            <h3 class="destination__name">${destination.name}</h3>
            <div class="destination__price">Starting ${destination.price}</div>
          </div>
          <p class="destination__places">📍 ${destination.places}</p>
          <span class="destination__duration">${destination.duration}</span>
          <p class="destination__description">${destination.description}</p>
          <div class="destination__footer">
            <div class="destination__rating">
              <span class="rating-stars">⭐⭐⭐⭐⭐</span>
              <span class="rating-value">${destination.rating}</span>
            </div>
          </div>
          <div class="destination__best-time">
            <strong>Best Time:</strong> ${destination.bestTime}
          </div>
        </div>
      </div>
    `).join('');
  }
}

// Populate testimonials section
function populateTestimonials() {
  const testimonialsGrid = document.getElementById('testimonials-grid');
  if (!testimonialsGrid) return;

  testimonialsGrid.innerHTML = appData.testimonials.map((testimonial, index) => {
    const avatar = testimonial.name.split(' ').map(n => n[0]).join('');
    const stars = '⭐'.repeat(testimonial.rating);
    
    return `
      <div class="testimonial__card">
        <div class="testimonial__header">
          <div class="testimonial__avatar">${avatar}</div>
          <div class="testimonial__info">
            <h4>${testimonial.name}</h4>
            <p class="testimonial__location">${testimonial.location}</p>
          </div>
        </div>
        <div class="testimonial__rating">${stars}</div>
        <p class="testimonial__text">"${testimonial.text}"</p>
        <div class="testimonial__package">Package: ${testimonial.package}</div>
      </div>
    `;
  }).join('');
}

// Modal functionality
function initializeModal() {
  const modal = document.getElementById('destination-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');

  if (modalClose) {
    modalClose.addEventListener('click', closeDestinationModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeDestinationModal);
  }

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && currentModal) {
      closeDestinationModal();
    }
  });
}

// Open destination modal
function openDestinationModal(destinationId, type) {
  const destinations = type === 'indian' ? appData.indianDestinations : appData.internationalDestinations;
  const destination = destinations.find(d => d.id === destinationId);
  
  if (!destination) return;

  const modal = document.getElementById('destination-modal');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalPrice = document.getElementById('modal-price');
  const modalRating = document.getElementById('modal-rating');
  const modalDescription = document.getElementById('modal-description');
  const modalDuration = document.getElementById('modal-duration');
  const modalBestTime = document.getElementById('modal-best-time');
  const modalPlaces = document.getElementById('modal-places');

  // Populate modal content
  if (modalImage) modalImage.src = destination.image;
  if (modalTitle) modalTitle.textContent = destination.name;
  if (modalLocation) modalLocation.textContent = destination.places;
  if (modalPrice) modalPrice.textContent = `Starting from ${destination.price}`;
  if (modalRating) modalRating.textContent = destination.rating;
  if (modalDescription) modalDescription.textContent = destination.description;
  if (modalDuration) modalDuration.textContent = destination.duration;
  if (modalBestTime) modalBestTime.textContent = destination.bestTime;
  if (modalPlaces) modalPlaces.textContent = destination.places;

  // Show modal
  modal.classList.remove('hidden');
  currentModal = modal;
  document.body.style.overflow = 'hidden';
}

// Close destination modal
function closeDestinationModal() {
  const modal = document.getElementById('destination-modal');
  if (modal) {
    modal.classList.add('hidden');
    currentModal = null;
    document.body.style.overflow = 'auto';
  }
}

// Form handling
function initializeForms() {
  // Hero search form
  const searchPackagesBtn = document.getElementById('search-packages');
  if (searchPackagesBtn) {
    searchPackagesBtn.addEventListener('click', handlePackageSearch);
  }

  // Contact form
  const inquiryForm = document.getElementById('inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', handleInquirySubmit);
  }
}

// Handle package search
function handlePackageSearch() {
  const destination = document.getElementById('hero-destination').value;
  const date = document.getElementById('hero-date').value;
  const travelers = document.getElementById('hero-travelers').value;

  if (!destination) {
    showNotification('Please select a destination', 'warning');
    return;
  }

  if (!date) {
    showNotification('Please select a travel date', 'warning');
    return;
  }

  if (!travelers) {
    showNotification('Please select number of travelers', 'warning');
    return;
  }

  // Simulate search and scroll to destinations
  showNotification(`Searching packages for ${destination}...`, 'success');
  setTimeout(() => {
    document.getElementById('destinations').scrollIntoView({
      behavior: 'smooth'
    });
    showNotification(`Found great packages for ${destination}! Check them out below.`, 'success');
  }, 1000);
}

// Handle inquiry form submission
function handleInquirySubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const btnText = submitBtn.querySelector('.btn-text');
  
  // Show loading state
  btnText.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  // Simulate form submission
  setTimeout(() => {
    showNotification('Thank you for your inquiry! We will contact you within 2 hours.', 'success');
    e.target.reset();
    btnText.textContent = 'Send Inquiry';
    submitBtn.disabled = false;
  }, 2000);
}

// Set minimum date to today
function setMinDate() {
  const today = new Date().toISOString().split('T')[0];
  const heroDate = document.getElementById('hero-date');
  if (heroDate) {
    heroDate.min = today;
  }
}

// Booking functionality
function bookNow() {
  closeDestinationModal();
  showNotification('Redirecting to booking form...', 'success');
  setTimeout(() => {
    document.getElementById('contact').scrollIntoView({
      behavior: 'smooth'
    });
  }, 1000);
}

// Quote functionality
function getQuote() {
  closeDestinationModal();
  showNotification('Preparing customized quote...', 'success');
  setTimeout(() => {
    document.getElementById('contact').scrollIntoView({
      behavior: 'smooth'
    });
  }, 1000);
}

// Notification system
function showNotification(message, type = 'success') {
  const container = document.getElementById('notification-container');
  if (!container) return;

  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button class="notification__close" onclick="this.parentElement.remove()">×</button>
  `;

  // Add notification styles
  notification.style.cssText = `
    background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    margin-bottom: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transform: translateX(400px);
    transition: transform 0.3s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 400px;
  `;

  container.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentElement) {
          notification.remove();
        }
      }, 300);
    }
  }, 5000);

  // Close button styling
  const closeBtn = notification.querySelector('.notification__close');
  if (closeBtn) {
    closeBtn.style.cssText = `
      background: none;
      border: none;
      color: white;
      font-size: 18px;
      cursor: pointer;
      padding: 0 0 0 10px;
    `;
  }
}

// Welcome message
function showWelcomeMessage() {
  setTimeout(() => {
    showNotification('Welcome to Travel Explorer Pro! ✈️ Discover amazing destinations with us.', 'success');
  }, 2000);
}

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
  if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
});

// Enhanced form interactions
document.addEventListener('DOMContentLoaded', function() {
  const formControls = document.querySelectorAll('.form-control');
  
  formControls.forEach(control => {
    control.addEventListener('focus', function() {
      this.style.transform = 'scale(1.02)';
      this.style.transition = 'transform 0.2s ease';
    });
    
    control.addEventListener('blur', function() {
      this.style.transform = 'scale(1)';
    });
  });
});

// Button ripple effect
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
    const button = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
    
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    // Add ripple keyframes if not already added
    if (!document.querySelector('#ripple-styles')) {
      const style = document.createElement('style');
      style.id = 'ripple-styles';
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    if (button.style.position !== 'absolute' && button.style.position !== 'relative') {
      button.style.position = 'relative';
    }
    button.style.overflow = 'hidden';
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    }, 600);
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all destination cards and service cards
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    const cards = document.querySelectorAll('.destination__card, .service__card, .testimonial__card');
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }, 500);
});

// Make functions available globally
window.openDestinationModal = openDestinationModal;
window.closeDestinationModal = closeDestinationModal;
window.bookNow = bookNow;
window.getQuote = getQuote;