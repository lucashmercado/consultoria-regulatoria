// ============================================
// NAVEGACIÓN MÓVIL
// ============================================

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Cerrar menú al hacer click en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ============================================
// HEADER SCROLL
// ============================================

const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ============================================
// FAQ ACCORDION
// ============================================

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Cerrar todos los FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Abrir el FAQ clickeado si no estaba activo
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});

// ============================================
// VALIDACIÓN DE FORMULARIOS
// ============================================

const forms = document.querySelectorAll('form');

forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const formGroups = form.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
      const input = group.querySelector('input, textarea, select');
      const errorElement = group.querySelector('.form-error');
      
      // Limpiar errores previos
      group.classList.remove('error');
      
      // Validar campo requerido
      if (input.hasAttribute('required') && !input.value.trim()) {
        group.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'Este campo es obligatorio';
        }
        isValid = false;
      }
      
      // Validar email
      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          group.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'Ingrese un email válido';
          }
          isValid = false;
        }
      }
      
      // Validar teléfono
      if (input.type === 'tel' && input.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(input.value) || input.value.length < 8) {
          group.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'Ingrese un teléfono válido';
          }
          isValid = false;
        }
      }
    });
    
    if (isValid) {
      // Aquí iría la lógica de envío del formulario
      showSuccessMessage(form);
      form.reset();
    }
  });
  
  // Limpiar errores al escribir
  const inputs = form.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      const formGroup = input.closest('.form-group');
      if (formGroup) {
        formGroup.classList.remove('error');
      }
    });
  });
});

function showSuccessMessage(form) {
  const successDiv = document.createElement('div');
  successDiv.className = 'form-success';
  successDiv.style.cssText = `
    background-color: var(--color-success);
    color: white;
    padding: var(--space-md);
    border-radius: var(--radius-md);
    margin-top: var(--space-md);
    text-align: center;
    animation: fadeIn 0.3s ease-out;
  `;
  successDiv.textContent = '¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.';
  
  form.appendChild(successDiv);
  
  setTimeout(() => {
    successDiv.remove();
  }, 5000);
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// ============================================
// ANIMACIONES AL SCROLL
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observar elementos que queremos animar
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.service-card, .process-step, .faq-item');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
});

// ============================================
// NAVEGACIÓN ACTIVA
// ============================================

function setActiveNavLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const linkPath = new URL(link.href).pathname;
    
    if (currentPath === linkPath || (currentPath === '/' && linkPath.includes('index.html'))) {
      link.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', setActiveNavLink);

// ============================================
// WHATSAPP CLICK TRACKING
// ============================================

const whatsappButton = document.querySelector('.whatsapp-float');
if (whatsappButton) {
  whatsappButton.addEventListener('click', () => {
    // Aquí se podría agregar tracking de analytics
    console.log('WhatsApp button clicked');
  });
}
