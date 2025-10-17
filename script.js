document.addEventListener('DOMContentLoaded', () => {

    // --- ⚙️ CONFIGURACIÓN DEL TORNEO ---
    const teams = {
        'SUB': { name: 'SUBSE. DE ADMIN. Y FINANZAS', group: 'A', logo: 'images/logos/secre.png' },
        'CHI': { name: 'C.S. CHILAPA', group: 'A', logo: 'images/logos/secre.png' },
        'IGU': { name: 'J.S. 02 IGUALA', group: 'A', logo: 'images/logos/secre.png' },
        'CEN': { name: 'J.S. 03 CENTRO', group: 'A', logo: 'images/logos/secre.png' },
        'HGR': { name: 'HOSP GRAL R.A.A', group: 'B', logo: 'images/logos/secre.png' },
        'CCH': { name: 'J.S. 06 COSTA CHICA', group: 'B', logo: 'images/logos/secre.png' },
        'TLA': { name: 'CESSA TLACOACHISTLAHUACA', group: 'B', logo: 'images/logos/secre.png' },
        'ACA': { name: 'J.S. 07 ACAPULCO', group: 'B', logo: 'images/logos/secre.png' },
    };

    // --- DATOS DEL TORNEO CON SEMIFINAL Y FINAL PENDIENTES ---
    const matches = {
        cuartos: [
            // Los resultados de cuartos pueden estar definidos o no.
            // Para mostrar la estructura completa, los dejamos como finalizados.
            { team1: 'SUB', team2: 'IGU', time: '08:00 hrs', field: 'Cancha Polideportivo', score: 'vs', status: 'pending' },
            { team1: 'CHI', team2: 'CEN', time: '09:30 hrs', field: 'Cancha Polideportivo', score: 'vs', status: 'pending' },
            { team1: 'CCH', team2: 'ACA', time: '08:00 hrs', field: 'Cancha del CREA', score: 'vs', status: 'pending' },
            { team1: 'HGR', team2: 'TLA', time: '09:30 hrs', field: 'Cancha del CREA', score: 'vs', status: 'pending' },
            
            
        ],
        semifinales: [
            // MEJORA: Se usan placeholders para mostrar la estructura de la llave.
            { 
                team1_placeholder: 'Ganador CF 1', 
                team2_placeholder: 'Ganador CF 2', 
                time: '12:30 hrs', 
                field: 'Cancha Avispones', 
                score: 'vs', 
                status: 'pending' 
            },
            { 
                team1_placeholder: 'Ganador CF 3', 
                team2_placeholder: 'Ganador CF 4', 
                time: '12:30 hrs', 
                field: 'Cancha Polideportivo', 
                score: 'vs', 
                status: 'pending' 
            },
        ],
        final: [
            // MEJORA: La final también usa placeholders lógicos.
            { 
                team1_placeholder: 'Ganador Semifinal 1', 
                team2_placeholder: 'Ganador Semifinal 2', 
                time: '15:30 hrs', 
                field: 'Poliderpotivo', 
                score: 'vs', 
                status: 'pending' 
            }
        ]
    };

    // --- RENDERIZADO DINÁMICO ---
    function renderGroups() {
        const groupA = document.getElementById('grupo-a-lista');
        const groupB = document.getElementById('grupo-b-lista');
        if (!groupA || !groupB) return;
        groupA.innerHTML = '';
        groupB.innerHTML = '';
        for (const teamId in teams) {
            const team = teams[teamId];
            const teamHTML = `<li><img src="${team.logo}" alt="Logo de ${team.name}">${team.name}</li>`;
            if (team.group === 'A') groupA.innerHTML += teamHTML;
            else groupB.innerHTML += teamHTML;
        }
    }

    function renderMatches() {
        // El bucle ahora procesa las tres rondas de la misma manera.
        ['cuartos', 'semifinales', 'final'].forEach(round => {
            const container = document.getElementById(`${round}-ronda`);
            if (!container) return;
            container.innerHTML = '';
            matches[round].forEach(match => {
                const team1 = match.team1 ? teams[match.team1] : { name: match.team1_placeholder, logo: 'images/logos/default.png' };
                const team2 = match.team2 ? teams[match.team2] : { name: match.team2_placeholder, logo: 'images/logos/default.png' };
                
                const scoreHTML = match.status === 'pending' ? match.time : match.score;
                const statusClass = match.status === 'pending' ? 'pendiente' : 'finalizado';
                const statusText = match.status === 'pending' ? 'Pendiente' : 'Final';
                
                container.innerHTML += `
                    <div class="partido">
                        <div class="partido-info">
                            <div class="equipos-enfrentamiento">
                                <span class="equipo"><img src="${team1.logo}" alt=""><span>${team1.name}</span></span>
                                <span class="vs">vs</span>
                                <span class="equipo"><img src="${team2.logo}" alt=""><span>${team2.name}</span></span>
                            </div>
                            <div class="partido-detalles">
                                <span><i class="fa-solid fa-clock"></i> ${match.time}</span>
                                <span><i class="fa-solid fa-location-dot"></i> ${match.field}</span>
                            </div>
                        </div>
                        <div class="resultado-container">
                            <div class="resultado ${statusClass}">
                                <span class="score">${scoreHTML}</span>
                                <span class="status-badge">${statusText}</span>
                            </div>
                        </div>
                    </div>`;
            });
        });
    }

    // --- INICIALIZACIÓN DE TODAS LAS FUNCIONES ---
    renderGroups();
    renderMatches();
    
    // --- RESTO DEL CÓDIGO (CON SLIDER MEJORADO) ---
    
    // ====== INICIO: CÓDIGO DEL SLIDER MEJORADO ======
    const mainSlider = document.getElementById('mainSlider');
    if (mainSlider) {
        const slides = mainSlider.querySelectorAll('.main-slide');
        const totalMainSlides = slides.length;
        const prevBtn = document.getElementById('sliderPrev');
        const nextBtn = document.getElementById('sliderNext');
        let mainSlideIndex = 0;
        let sliderInterval = null;

        // Función para mostrar un slide específico
        function showSlide(index) {
            // Asegura que el índice sea cíclico (0, 1, 2, 0, 1, 2...)
            mainSlideIndex = (index + totalMainSlides) % totalMainSlides;
            mainSlider.style.transform = `translateX(-${mainSlideIndex * 100}%)`;
        }

        // Funciones para botones
        function nextSlide() {
            showSlide(mainSlideIndex + 1);
        }
        function prevSlide() {
            showSlide(mainSlideIndex - 1);
        }

        // Función para (re)iniciar el intervalo automático
        function startSliderInterval() {
            clearInterval(sliderInterval); // Limpia el intervalo anterior
            if (totalMainSlides > 1) {
                // Se ajustó el tiempo a 7 segundos (7000ms)
                sliderInterval = setInterval(nextSlide, 7000); 
            }
        }

        // Asignar eventos a los botones
        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startSliderInterval(); // Resetea el timer al hacer clic
            });

            nextBtn.addEventListener('click', () => {
                nextSlide();
                startSliderInterval(); // Resetea el timer al hacer clic
            });
        }
        
        startSliderInterval(); // Inicia el slider por primera vez
    }
    // ====== FIN: CÓDIGO DEL SLIDER MEJORADO ======

    
    const navMenu = document.getElementById('navMenu');
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    if (menuToggleBtn) {
        menuToggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    if (navMenu) {
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    const lightbox = document.getElementById('lightbox');
    const galeriaGrid = document.getElementById('galeriaGrid');
    if (lightbox && galeriaGrid) {
        const lightboxImg = document.getElementById('lightboxImg');
        const galleryImages = Array.from(galeriaGrid.querySelectorAll('.galeria-item'));
        const lightboxClose = document.querySelector('.lightbox-close');
        const lightboxPrev = document.querySelector('.lightbox-prev');
        const lightboxNext = document.querySelector('.lightbox-next');
        const lightboxPlay = document.getElementById('lightboxPlay');
        const lightboxPause = document.getElementById('lightboxPause');
        let currentImageIndex;
        let autoplayInterval = null;

        galleryImages.forEach((item, index) => {
            item.addEventListener('click', () => openLightbox(index));
        });

        const openLightbox = (index) => {
            currentImageIndex = index;
            updateLightboxImage();
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
        };
        const closeLightbox = () => {
            stopAutoplay();
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
        const updateLightboxImage = () => {
            if (galleryImages.length > 0) {
                const imgSrc = galleryImages[currentImageIndex].querySelector('img').src;
                lightboxImg.src = imgSrc;
            }
        };
        const changeLightboxImage = (direction) => {
            stopAutoplay();
            if (galleryImages.length > 0) {
                currentImageIndex = (currentImageIndex + direction + galleryImages.length) % galleryImages.length;
                updateLightboxImage();
            }
        };
        const startAutoplay = () => {
            if (galleryImages.length > 1) {
                lightboxPlay.style.display = 'none';
                lightboxPause.style.display = 'inline-block';
                autoplayInterval = setInterval(() => changeLightboxImage(1), 3000);
            }
        };
        const stopAutoplay = () => {
            lightboxPlay.style.display = 'inline-block';
            lightboxPause.style.display = 'none';
            clearInterval(autoplayInterval);
            autoplayInterval = null;
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxPrev.addEventListener('click', () => changeLightboxImage(-1));
        lightboxNext.addEventListener('click', () => changeLightboxImage(1));
        lightboxPlay.addEventListener('click', startAutoplay);
        lightboxPause.addEventListener('click', stopAutoplay);
    }
    
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            scrollTopBtn.style.display = (window.scrollY > 100) ? "block" : "none";
        });
    }
    
    const sections = document.querySelectorAll('header, .seccion, .seccion-campeon');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const link = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
                navLinks.forEach(l => l.classList.remove('active'));
                if (link) link.classList.add('active');
            }
        });
    }, { rootMargin: '0px', threshold: 0.6 });
    sections.forEach(section => {
        if (section.id) sectionObserver.observe(section);
    });

    const countdownTimer = document.getElementById('countdown-timer');
    const countdownTitle = document.getElementById('countdown-title');
    if(countdownTimer && countdownTitle) {
        const tournamentStartDate = new Date('Oct 17, 2025 08:00:00').getTime();
        const tournamentEndDate = tournamentStartDate + (12 * 60 * 60 * 1000);

        const countdownFunction = setInterval(() => {
            const now = new Date().getTime();
            const distance = tournamentStartDate - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                document.getElementById("days").innerText = days.toString().padStart(2, '0');
                document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
                document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
                document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
            } else if (now < tournamentEndDate) {
                countdownTitle.innerText = "¡El Torneo está en Marcha!";
                countdownTimer.innerHTML = "<h3 style='color: var(--color-principal);'>¡Mucha suerte a todos los equipos!</h3>";
                clearInterval(countdownFunction);
            } else {
                countdownTitle.innerText = "¡El Torneo ha Finalizado!";
                countdownTimer.innerHTML = "<h3 style='color: var(--color-principal);'>¡Gracias por participar!</h3>";
                clearInterval(countdownFunction);
            }
        }, 1000);
    }

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(el => animationObserver.observe(el));

    const tabs = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = document.getElementById(tab.dataset.tab);

            tabContents.forEach(content => content.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));

            if (target) {
                target.classList.add('active');
            }
            tab.classList.add('active');
        });
    });
});