// script.js - SolarGuard
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll para enlaces internos
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#" || targetId === "") return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Marcar link activo según scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function updateActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 120;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // Formulario demo
    const demoForm = document.getElementById('demoForm');
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre')?.value.trim();
            const empresa = document.getElementById('empresa')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const messageDiv = document.getElementById('formMessage');

            if (!nombre || !empresa || !email) {
                messageDiv.innerHTML = '<div class="alert alert-danger">⚠️ Completa todos los campos requeridos.</div>';
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                messageDiv.innerHTML = '<div class="alert alert-danger">📧 Ingresa un correo válido.</div>';
                return;
            }

            messageDiv.innerHTML = '<div class="alert alert-success">✅ ¡Gracias! Un asesor te contactará en 24 horas.</div>';
            demoForm.reset();
            setTimeout(() => {
                messageDiv.innerHTML = '';
            }, 5000);
        });
    }
});