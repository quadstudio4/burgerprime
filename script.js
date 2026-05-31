document.addEventListener('DOMContentLoaded', () => {
    
    // Elementos da Interface
    const header = document.querySelector('.header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    /* ==========================================================================
       1. Sticky Header ao Rolá a página
       ========================================================================== */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    /* ==========================================================================
       2. Menu Hamburguer (Mobile)
       ========================================================================== */
    mobileToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        
        // Altera o ícone entre barras e "X" fechar
        const icon = mobileToggle.querySelector('i');
        if(navbar.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Fecha o menu móvel ao clicar em qualquer link de seção
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================================================
       3. Ativação de Link Ativo com base na rolagem (Scroll Spy)
       ========================================================================== */
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Verifica se a rolagem está dentro dos limites da seção ajustando um offset do menu superior
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });
});