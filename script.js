document.addEventListener('DOMContentLoaded', function() {

    // --- CONFIGURACIÓN DE PARTICLES.JS ---
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 60, // Menos partículas para un look más limpio
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#50C878" // Nuevo color verde esmeralda/menta
            },
            "shape": {
                "type": "circle",
            },
            "opacity": {
                "value": 0.6,
                "random": true,
                "anim": {
                    "enable": true,
                    "speed": 0.8,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": true, // Animación sutil del tamaño
                    "speed": 3,
                    "size_min": 0.3,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": false, // Mantenemos las líneas deshabilitadas
            },
            "move": {
                "enable": true,
                "speed": 1.2,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "repulse"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "repulse": {
                    "distance": 80,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                }
            }
        },
        "retina_detect": true
    });

    // --- ANIMACIÓN DE SCROLL CON INTERSECTION OBSERVER ---
    // En lugar de una clase '.hidden' en cada sección, observamos los hijos del main
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Buscamos el contenedor con la clase .hidden dentro de la sección
                const innerContainer = entry.target.querySelector('.hidden');
                if (innerContainer) {
                    innerContainer.classList.add('visible');
                }

                const counterElement = entry.target.querySelector('#counter');
                if (counterElement && !counterElement.classList.contains('counted')) {
                    animateCounter(counterElement, 2, 1500);
                    counterElement.classList.add('counted');
                }
                observer.unobserve(entry.target); // Dejamos de observar el elemento una vez es visible
            }
        });
    }, {
        threshold: 0.15 // El elemento se considera visible al 15%
    });

    document.querySelectorAll('.content-section').forEach(section => observer.observe(section));

    // --- FUNCIÓN DE CONTADOR ANIMADO ---
    function animateCounter(element, target, duration) {
        let start = 0;
        const finalTarget = parseInt(target, 10);
        let startTime = null;

        function updateCounter(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const currentCount = Math.min(Math.floor(progress / duration * finalTarget), finalTarget);
            element.textContent = currentCount;

            if (progress < duration) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = finalTarget;
            }
        }
        requestAnimationFrame(updateCounter);
    }
   
    // --- BOTÓN DE SCROLL TO TOP ---
    const scrollTopBtn = document.getElementById('scrollTopBtn');
   
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    };
});