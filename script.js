// Alterado para 'load' para garantir que as imagens já tenham largura real antes do cálculo
window.addEventListener('load', () => {
    
    // ==========================================================================
    // MENU RESPONSIVO MOBILE
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Fecha o menu dinamicamente ao clicar em qualquer item de navegação
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) icon.classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    // ==========================================================================
    // LÓGICA DO CARROSSEL DE ALTA PERFORMANCE (CORRIGIDO)
    // ==========================================================================
    const track = document.getElementById('carouselTrack');
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    
    // Proteção preventiva caso os elementos sumam do HTML
    if (!track || !nextButton || !prevButton) return;

    const slides = Array.from(track.children);
    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoPlayTimer;

    // Calcula quantos slides devem aparecer com base na largura da janela
    function getSlidesPerView() {
        const width = window.innerWidth;
        if (width > 992) return 3; // Desktop
        if (width > 768) return 2; // Tablet
        return 1;                  // Mobile
    }

    // Move o carrossel baseado no índice atual
    function moveCarousel() {
        const slidesPerView = getSlidesPerView();
        const maxIndex = slides.length - slidesPerView;
        
        // Proteção de limites
        if (currentIndex > maxIndex) currentIndex = 0;
        if (currentIndex < 0) currentIndex = maxIndex;

        // Agora que o site deu 'load', a largura nunca será 0
        const slideWidth = slides[0].getBoundingClientRect().width;
        const amountToMove = currentIndex * slideWidth;
        
        track.style.transform = `translateX(-${amountToMove}px)`;
    }

    // Controladores de Eventos dos Botões
    nextButton.addEventListener('click', () => {
        currentIndex++;
        moveCarousel();
        resetAutoPlay();
    });

    prevButton.addEventListener('click', () => {
        currentIndex--;
        moveCarousel();
        resetAutoPlay();
    });

    // Rotação Automática (4 segundos)
    function startAutoPlay() {
        autoPlayTimer = setInterval(() => {
            currentIndex++;
            moveCarousel();
        }, 4000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }

    // Evento de Resize (Reajusta o alinhamento das imagens)
    window.addEventListener('resize', () => {
        clearTimeout(window.resizeTimer);
        window.resizeTimer = setTimeout(() => {
            moveCarousel();
        }, 100);
    });

    // Inicialização segura do Carrossel
    moveCarousel();
    startAutoPlay();
});