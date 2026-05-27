// js/script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- LÓGICA DO MENU MOBILE ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- LÓGICA DE PERSISTÊNCIA DO DARK MODE ---
    if (localStorage.getItem('darkMode') === 'true') {
        document.documentElement.classList.add('dark');
    }

    function registrarToggleDarkMode(idBotao) {
        const botao = document.getElementById(idBotao);
        if (!botao) return;
        botao.addEventListener('click', () => {
            const modificadoParaEscuro = document.documentElement.classList.toggle('dark');
            localStorage.setItem('darkMode', modificadoParaEscuro);
        });
    }
    registrarToggleDarkMode('dark-toggle');
    registrarToggleDarkMode('dark-toggle-mobile');

    // --- LÓGICA DE MOVIMENTAÇÃO DO CARROSSEL EM TAILWIND ---
    const track = document.getElementById('carousel-track');
    const btnEsquerda = document.getElementById('prev-slide');
    const btnDireita = document.getElementById('next-slide');
    let indiceAtual = 0;

    // Retorna dinamicamente quantos cartões estão visíveis na tela ativa
    function obterSlidesVisiveis() {
        if (window.innerWidth >= 1024) return 4; // LG / Desktop
        if (window.innerWidth >= 640) return 2;  // SM / Tablet
        return 1;                                // Mobile Puro
    }

    function renderizarCarrossel() {
        if (!track || track.children.length === 0) return;

        const totalItens = track.children.length;
        const visiveis = obterSlidesVisiveis();
        const limiteMaximo = totalItens - visiveis;

        // Força travas nos limites do array de elementos
        if (indiceAtual > limiteMaximo) indiceAtual = limiteMaximo;
        if (indiceAtual < 0) indiceAtual = 0;

        const larguraCard = track.children[0].getBoundingClientRect().width;
        const gapEntreCards = 24; // Equivalente aos 24px da classe 'gap-6' do Tailwind
        
        // Calcula o deslocamento horizontal exato em píxeis
        const deslocamentoTotal = (larguraCard + gapEntreCards) * indiceAtual;
        track.style.transform = `translateX(-${deslocamentoTotal}px)`;
    }

    if (btnDireita && btnEsquerda) {
        btnDireita.addEventListener('click', () => {
            const limiteMaximo = track.children.length - obterSlidesVisiveis();
            if (indiceAtual < limiteMaximo) {
                indiceAtual++;
                renderizarCarrossel();
            }
        });

        btnEsquerda.addEventListener('click', () => {
            if (indiceAtual > 0) {
                indiceAtual--;
                renderizarCarrossel();
            }
        });
    }

    // Otimização de Redimensionamento: Recalcula o carrossel quando a janela muda de tamanho
    window.addEventListener('resize', () => {
        setTimeout(renderizarCarrossel, 100);
    });

    // Renderização inicial preventiva
    setTimeout(renderizarCarrossel, 200);
});