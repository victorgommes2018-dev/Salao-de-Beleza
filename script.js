// Lógica do Wizard de Agendamento
let currentStep = 1;
const totalSteps = 4;

const updateWizard = () => {
    // Atualizar Barra de Progresso
    document.querySelectorAll('.step').forEach(step => {
        const stepNum = parseInt(step.dataset.step);
        if (stepNum <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });

    // Atualizar Conteúdo
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.remove('active');
    });
    const stepEl = document.getElementById(`step${currentStep}`);
    if (stepEl) stepEl.classList.add('active');

    // Atualizar Botões
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const finishBtn = document.getElementById('finishBtn');

    if (prevBtn) prevBtn.style.display = currentStep === 1 ? 'none' : 'block';
    
    if (currentStep === totalSteps) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (finishBtn) finishBtn.style.display = 'block';
        showSummary();
    } else {
        if (nextBtn) nextBtn.style.display = 'block';
        if (finishBtn) finishBtn.style.display = 'none';
    }
};

const showSummary = () => {
    const service = document.querySelector('input[name="service"]:checked')?.value || 'Não selecionado';
    const prof = document.querySelector('input[name="professional"]:checked')?.value || 'Não selecionado';
    const date = document.getElementById('booking-date').value || 'Não selecionada';
    const time = document.querySelector('input[name="time"]:checked')?.value || 'Não selecionada';

    const summaryBox = document.getElementById('booking-summary');
    if (summaryBox) {
        summaryBox.innerHTML = `
            <div class="summary-item"><span>Serviço:</span> <span>${service}</span></div>
            <div class="summary-item"><span>Profissional:</span> <span>${prof}</span></div>
            <div class="summary-item"><span>Data:</span> <span>${date}</span></div>
            <div class="summary-item"><span>Horário:</span> <span>${time}</span></div>
        `;
    }
};

// --- LOGICA DO MODAL DE AGENDAMENTO ---
const agendamentoModal = document.getElementById('agendamento');
const closeWizard = document.querySelector('.close-wizard');
const serviceCards = document.querySelectorAll('.clickable-card');
const navAgendarBtns = document.querySelectorAll('.btn-nav, a[href="#contato"].btn-nav');

const openModal = (category = null) => {
    if (!agendamentoModal) return;
    agendamentoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Filtrar opções de serviço pela categoria
    const allOptions = document.querySelectorAll('.option-card[data-category]');
    if (category) {
        allOptions.forEach(opt => {
            if (opt.getAttribute('data-category') === category) {
                opt.style.display = 'block';
            } else {
                opt.style.display = 'none';
            }
        });
    } else {
        allOptions.forEach(opt => opt.style.display = 'block');
    }

    currentStep = 1;
    updateWizard();
};

const closeModal = () => {
    if (!agendamentoModal) return;
    agendamentoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    // Limpar seleção ao fechar
    document.querySelectorAll('input[name="service"]').forEach(i => i.checked = false);
};

// Abrir ao clicar nos cards
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        const service = card.getAttribute('data-service');
        openModal(service);
    });
});

// Abrir ao clicar no botão do nav
navAgendarBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    });
});

// Fechar modal
if (closeWizard) closeWizard.addEventListener('click', closeModal);

// Fechar ao clicar fora do wizard
if (agendamentoModal) {
    agendamentoModal.addEventListener('click', (e) => {
        if (e.target === agendamentoModal) closeModal();
    });
}

// --- CONTROLES DO WIZARD ---
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const finishBtn = document.getElementById('finishBtn');

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentStep === 1 && !document.querySelector('input[name="service"]:checked')) {
            alert('Por favor, selecione um serviço.'); return;
        }
        if (currentStep === 2 && !document.querySelector('input[name="professional"]:checked')) {
            alert('Por favor, escolha uma profissional.'); return;
        }
        if (currentStep === 3) {
            if (!document.getElementById('booking-date').value || !document.querySelector('input[name="time"]:checked')) {
                alert('Por favor, selecione data e hora.'); return;
            }
        }

        if (currentStep < totalSteps) {
            currentStep++;
            updateWizard();
        }
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateWizard();
        }
    });
}

if (finishBtn) {
    finishBtn.addEventListener('click', () => {
        const service = document.querySelector('input[name="service"]:checked').value;
        const prof = document.querySelector('input[name="professional"]:checked').value;
        const date = document.getElementById('booking-date').value;
        const time = document.querySelector('input[name="time"]:checked').value;

        const message = `Olá, gostaria de agendar um serviço premium na Aurora:\n\n*Serviço:* ${service}\n*Profissional:* ${prof}\n*Data:* ${date}\n*Hora:* ${time}\n\nVim pelo site!`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/5585999999999?text=${encodedMessage}`, '_blank');
    });
}

// Intercepta o scroll para animações
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-up').forEach(el => {
    observer.observe(el);
});

// Efeito de mudar o header ao rolar
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.padding = '15px 0';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.padding = '20px 0';
    }
});

// Suavização do scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#agendamento' || (this.classList.contains('btn-nav') && href === '#contato')) return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Menu Mobile
const menuMobile = document.querySelector('.menu-mobile');
const navLinks = document.querySelector('.nav-links');

if (menuMobile) {
    menuMobile.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'black';
        navLinks.style.padding = '20px';
    });
}
