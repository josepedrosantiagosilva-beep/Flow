const cards = document.querySelectorAll('.problems-card');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => observer.observe(card));

const features = document.querySelectorAll('.feature');

const observe = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.25
});

features.forEach(el => observer.observe(el));

const plans = document.querySelectorAll('.plan');

const observerPlans = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.25
});

plans.forEach(plan => observerPlans.observe(plan));


document.addEventListener("DOMContentLoaded", () => {
    // Seleciona todos os elementos que devem ser animados
    const observerElements = document.querySelectorAll('.animate-me');

    // Configurações do Observador
    const options = {
        root: null, // Usa a janela do navegador como referência
        threshold: 0.15, // Dispara quando 15% do elemento estiver visível
        rootMargin: "0px 0px -50px 0px" // Margem para a animação não brotar colada na borda
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe que inicia a animação
                entry.target.classList.add('show');
                
                // Se quiser que a animação aconteça apenas UMA vez, 
                // descomente a linha abaixo:
                // observer.unobserve(entry.target);
            } else {
                // Se quiser que a animação resete ao subir o scroll, 
                // mantenha a linha abaixo:
                entry.target.classList.remove('show');
            }
        });
    }, options);

    // Ativa o observador para cada elemento
    observerElements.forEach(el => observer.observe(el));
});


document.addEventListener("DOMContentLoaded", () => {
    
    /* --- 1. ANIMAÇÃO DE ENTRADA (SCROLL) --- */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else {
                entry.target.classList.remove('show');
            }
        });
    }, observerOptions);

    // Aplica a observação em tudo que tem a classe animate-me
    document.querySelectorAll('.animate-me').forEach(el => scrollObserver.observe(el));


    /* --- 2. LÓGICA DO FAQ (CLIQUE PARA ABRIR) --- */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(button => {
        button.addEventListener('click', () => {
            const currentItem = button.parentElement; // faq-item
            const isOpen = currentItem.classList.contains('active');

            // FECHAR TODOS OS OUTROS (Opcional: remove se quiser deixar vários abertos)
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // SE NÃO ESTAVA ABERTO, ABRE O ATUAL
            if (!isOpen) {
                currentItem.classList.add('active');
            }
        });
    });
});