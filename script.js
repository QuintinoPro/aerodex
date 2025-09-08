// Aerodex Landing Page - JavaScript
// Funcionalidades interativas e elementos de conversão

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initScrollEffects();
    initFAQ();
    initSocialProofPopup();
    initEconomyCounter();
    initFormHandling();
    initStickyCTA();
    initAnimations();
});

// Efeitos de scroll suave
function initScrollEffects() {
    // Smooth scroll para links internos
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

    // Animação de elementos ao entrar na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    document.querySelectorAll('.step').forEach(el => {
        observer.observe(el);
    });
}

// Funcionalidade do FAQ
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Fechar outros itens
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle do item atual
            item.classList.toggle('active');
        });
    });
}

// Popup de prova social dinâmica
function initSocialProofPopup() {
    const popup = document.getElementById('socialProofPopup');
    const names = ['João de SP', 'Maria de RJ', 'Carlos de BH', 'Ana de DF', 'Pedro de SC'];
    const savings = ['38%', '42%', '35%', '45%', '40%'];
    
    let currentIndex = 0;
    
    function showPopup() {
        if (popup) {
            const nameEl = popup.querySelector('.popup-name');
            const actionEl = popup.querySelector('.popup-action');
            
            if (nameEl && actionEl) {
                nameEl.textContent = names[currentIndex];
                actionEl.textContent = `economizou ${savings[currentIndex]} em sua passagem`;
                
                popup.style.display = 'block';
                
                // Auto-hide após 5 segundos
                setTimeout(() => {
                    popup.style.display = 'none';
                    currentIndex = (currentIndex + 1) % names.length;
                }, 5000);
            }
        }
    }
    
    // Mostrar popup após 3 segundos
    setTimeout(showPopup, 3000);
    
    // Mostrar popup a cada 15 segundos
    setInterval(showPopup, 15000);
}

// Contador de economia em tempo real
function initEconomyCounter() {
    const counter = document.getElementById('economyCounter');
    const savingsEl = document.getElementById('totalSavings');
    
    if (counter && savingsEl) {
        let currentSavings = 2547892;
        const baseIncrement = 127; // Incremento base por segundo
        
        function updateCounter() {
            // Incremento aleatório para simular transações reais
            const randomIncrement = Math.floor(Math.random() * 50) + baseIncrement;
            currentSavings += randomIncrement;
            
            // Formatar número com separadores
            const formattedSavings = currentSavings.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
                minimumFractionDigits: 0
            });
            
            savingsEl.textContent = formattedSavings;
        }
        
        // Atualizar a cada segundo
        setInterval(updateCounter, 1000);
        
        // Mostrar contador após 2 segundos
        setTimeout(() => {
            counter.style.display = 'block';
        }, 2000);
    }
}

// Manipulação de formulários
function initFormHandling() {
    const leadForm = document.getElementById('leadForm');
    
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coletar dados do formulário
            const formData = new FormData(leadForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                whatsapp: formData.get('whatsapp'),
                timestamp: new Date().toISOString(),
                source: 'landing_page'
            };
            
            // Validar dados
            if (!data.name || !data.email || !data.whatsapp) {
                showNotification('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showNotification('Por favor, insira um e-mail válido.', 'error');
                return;
            }
            
            if (!isValidWhatsApp(data.whatsapp)) {
                showNotification('Por favor, insira um WhatsApp válido com DDD.', 'error');
                return;
            }
            
            // Simular envio (aqui você integraria com sua API)
            showNotification('Enviando...', 'info');
            
            // Simular delay de envio
            setTimeout(() => {
                // Aqui você faria a chamada real para sua API
                console.log('Lead capturado:', data);
                
                // Simular sucesso
                showNotification('Obrigado! Entraremos em contato em breve.', 'success');
                leadForm.reset();
                
                // Redirecionar para página de agradecimento ou WhatsApp
                setTimeout(() => {
                    const whatsappMessage = encodeURIComponent(
                        `Olá! Me interessei pela Aerodex e gostaria de saber mais sobre as passagens com desconto.`
                    );
                    window.open(`https://wa.me/55${data.whatsapp.replace(/\D/g, '')}?text=${whatsappMessage}`, '_blank');
                }, 2000);
                
            }, 1500);
        });
    }
}

// CTA Sticky para mobile
function initStickyCTA() {
    const stickyCTA = document.querySelector('.sticky-cta-mobile');
    
    if (stickyCTA) {
        // Mostrar/ocultar baseado no scroll
        window.addEventListener('scroll', () => {
            const heroHeight = document.querySelector('.hero').offsetHeight;
            const scrollY = window.scrollY;
            
            if (scrollY > heroHeight * 0.5) {
                stickyCTA.style.display = 'block';
            } else {
                stickyCTA.style.display = 'none';
            }
        });
    }
}

// Animações e efeitos visuais
function initAnimations() {
    // Animação de digitação no título
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Iniciar animação após 1 segundo
        setTimeout(typeWriter, 1000);
    }
    
    // Animação de números nos stats
    animateNumbers();
    
    // Parallax suave no hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Animar números nos stats
function animateNumbers() {
    const numberElements = document.querySelectorAll('.stat-number, .proof-stat .stat-number');
    
    const animateNumber = (element, target) => {
        const start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Formatar número baseado no target
            if (target >= 1000000) {
                element.textContent = (current / 1000000).toFixed(1) + 'M+';
            } else if (target >= 1000) {
                element.textContent = (current / 1000).toFixed(0) + 'k+';
            } else {
                element.textContent = Math.floor(current).toLocaleString('pt-BR');
            }
        }, 16);
    };
    
    // Observar quando os números entram na viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                
                // Extrair número do texto
                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                if (number) {
                    animateNumber(element, number);
                }
                
                observer.unobserve(element);
            }
        });
    });
    
    numberElements.forEach(el => observer.observe(el));
}

// Funções utilitárias
function scrollToSearch() {
    const searchSection = document.querySelector('.hero');
    if (searchSection) {
        searchSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToContact() {
    const contactSection = document.querySelector('.final-cta');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    faqItem.classList.toggle('active');
}

function closeSocialProof() {
    const popup = document.getElementById('socialProofPopup');
    if (popup) {
        popup.style.display = 'none';
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidWhatsApp(whatsapp) {
    const whatsappRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/;
    return whatsappRegex.test(whatsapp.replace(/\D/g, ''));
}

function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Adicionar ao DOM
    document.body.appendChild(notification);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Adicionar estilos CSS para animações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .notification {
        font-family: var(--font-primary);
    }
`;
document.head.appendChild(style);

// Função para formatar WhatsApp
function formatWhatsApp(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 2) {
        input.value = value;
    } else if (value.length <= 6) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length <= 10) {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
    } else {
        input.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
    }
}

// Aplicar formatação automática ao campo WhatsApp
document.addEventListener('DOMContentLoaded', function() {
    const whatsappInput = document.getElementById('whatsapp');
    if (whatsappInput) {
        whatsappInput.addEventListener('input', function() {
            formatWhatsApp(this);
        });
    }
});

// Analytics e tracking (exemplo)
function trackEvent(eventName, properties = {}) {
    // Aqui você integraria com Google Analytics, Mixpanel, etc.
    console.log('Event tracked:', eventName, properties);
    
    // Exemplo de tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, properties);
    }
}

// Tracking de eventos importantes
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary')) {
        trackEvent('cta_click', {
            button_text: e.target.textContent.trim(),
            button_location: e.target.closest('section')?.className || 'unknown'
        });
    }
    
    if (e.target.matches('.faq-question')) {
        trackEvent('faq_open', {
            question: e.target.querySelector('h3')?.textContent || 'unknown'
        });
    }
});

// Tracking de scroll depth
let maxScroll = 0;
window.addEventListener('scroll', function() {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    
    if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        
        // Track milestones de scroll
        if (maxScroll >= 25 && maxScroll < 50) {
            trackEvent('scroll_25_percent');
        } else if (maxScroll >= 50 && maxScroll < 75) {
            trackEvent('scroll_50_percent');
        } else if (maxScroll >= 75 && maxScroll < 90) {
            trackEvent('scroll_75_percent');
        } else if (maxScroll >= 90) {
            trackEvent('scroll_90_percent');
        }
    }
});

// Performance monitoring
window.addEventListener('load', function() {
    // Medir tempo de carregamento
    const loadTime = performance.now();
    trackEvent('page_load_time', {
        load_time_ms: Math.round(loadTime)
    });
});

// Detectar dispositivo e viewport
function getDeviceInfo() {
    return {
        userAgent: navigator.userAgent,
        viewport: {
            width: window.innerWidth,
            height: window.innerHeight
        },
        screen: {
            width: screen.width,
            height: screen.height
        },
        isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    };
}

// Enviar informações do dispositivo no carregamento
trackEvent('page_view', getDeviceInfo());
