// ========================================
// STICKY HEADER CON SOMBRA AL SCROLL
// ========================================

const header = document.querySelector('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }

    lastScroll = currentScroll;
});

// ========================================
// ANIMACIONES FADE-IN AL HACER SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

// Observar todas las secciones y tarjetas
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('.service-card, .portfolio-item, .testimonial');

    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    cards.forEach(card => {
        card.classList.add('fade-in');
        observer.observe(card);
    });
});

// ========================================
// VALIDACIÓN DEL FORMULARIO
// ========================================

const contactForm = document.querySelector('.contact-form');
const nombreInput = document.getElementById('nombre');
const correoInput = document.getElementById('correo');
const telefonoInput = document.getElementById('telefono');

// Función para mostrar error
function showError(input, message) {
    const formGroup = input.parentElement;
    let errorElement = formGroup.querySelector('.error-message');

    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        formGroup.appendChild(errorElement);
    }

    errorElement.textContent = message;
    input.classList.add('input-error');
}

// Función para limpiar error
function clearError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');

    if (errorElement) {
        errorElement.remove();
    }

    input.classList.remove('input-error');
}

// Validar nombre (mínimo 3 caracteres)
function validateName() {
    const name = nombreInput.value.trim();

    if (name.length === 0) {
        showError(nombreInput, 'El nombre es obligatorio');
        return false;
    }

    if (name.length < 3) {
        showError(nombreInput, 'El nombre debe tener al menos 3 caracteres');
        return false;
    }

    clearError(nombreInput);
    return true;
}

// Validar email
function validateEmail() {
    const email = correoInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.length === 0) {
        showError(correoInput, 'El correo electrónico es obligatorio');
        return false;
    }

    if (!emailRegex.test(email)) {
        showError(correoInput, 'Por favor ingrese un correo electrónico válido');
        return false;
    }

    clearError(correoInput);
    return true;
}

// Validar teléfono (solo números)
function validatePhone() {
    const phone = telefonoInput.value.trim();
    const phoneRegex = /^[0-9+\s()-]+$/;

    if (phone.length === 0) {
        showError(telefonoInput, 'El teléfono es obligatorio');
        return false;
    }

    if (!phoneRegex.test(phone)) {
        showError(telefonoInput, 'El teléfono solo debe contener números');
        return false;
    }

    if (phone.replace(/[^0-9]/g, '').length < 7) {
        showError(telefonoInput, 'El teléfono debe tener al menos 7 dígitos');
        return false;
    }

    clearError(telefonoInput);
    return true;
}

// Validación en tiempo real
nombreInput?.addEventListener('blur', validateName);
correoInput?.addEventListener('blur', validateEmail);
telefonoInput?.addEventListener('blur', validatePhone);

// Limpiar errores al escribir
nombreInput?.addEventListener('input', () => {
    if (nombreInput.classList.contains('input-error')) {
        clearError(nombreInput);
    }
});

correoInput?.addEventListener('input', () => {
    if (correoInput.classList.contains('input-error')) {
        clearError(correoInput);
    }
});

telefonoInput?.addEventListener('input', () => {
    if (telefonoInput.classList.contains('input-error')) {
        clearError(telefonoInput);
    }
});

// Validar formulario al enviar
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();

    if (isNameValid && isEmailValid && isPhoneValid) {
        // Aquí puedes agregar la lógica para enviar el formulario
        alert('¡Formulario enviado correctamente! Nos pondremos en contacto pronto.');
        contactForm.reset();
    } else {
        // Scroll al primer error
        const firstError = contactForm.querySelector('.input-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// ========================================
// SMOOTH SCROLL PARA ENLACES ANCLA
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ACORDE�N DE SERVICIOS
// ========================================

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const accordionContent = accordionItem.querySelector('.accordion-content');
        
        // Toggle clase active
        accordionItem.classList.toggle('active');

        // Ajustar max-height para animaci�n
        if (accordionItem.classList.contains('active')) {
            accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
        } else {
            accordionContent.style.maxHeight = null;
        }
    });
});

// Ajustar altura al redimensionar ventana
window.addEventListener('resize', () => {
    document.querySelectorAll('.accordion-item.active .accordion-content').forEach(content => {
        content.style.maxHeight = content.scrollHeight + 'px';
    });
});
