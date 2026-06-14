// ===== INIT AOS =====
document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
            offset: 60
        });
    }

    initNavbar();
    initMobileMenu();
    initCharts();
    initChatTyping();
    initParallaxMockup();
});

// ===== NAVBAR scroll =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => {
        if (window.scrollY > 30) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', () => {
        links.classList.toggle('active');
    });
    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => links.classList.remove('active'));
    });
}

// ===== CHARTS =====
function initCharts() {
    if (typeof Chart === 'undefined') return;

    const baseGridColor = 'rgba(255,255,255,0.06)';
    const tickColor = '#a4a4c0';
    Chart.defaults.color = tickColor;
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Progress chart (line)
    const ctx1 = document.getElementById('progressChart');
    if (ctx1) {
        const gradient = ctx1.getContext('2d').createLinearGradient(0, 0, 0, 220);
        gradient.addColorStop(0, 'rgba(124,58,237,0.45)');
        gradient.addColorStop(1, 'rgba(124,58,237,0)');

        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'],
                datasets: [{
                    label: 'Progression',
                    data: [42, 51, 58, 65, 72, 84],
                    borderColor: '#7c3aed',
                    backgroundColor: gradient,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#22d3ee',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: baseGridColor }, ticks: { color: tickColor } },
                    y: { grid: { color: baseGridColor }, ticks: { color: tickColor } }
                }
            }
        });
    }

    // Discipline chart (radar)
    const ctx2 = document.getElementById('disciplineChart');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'radar',
            data: {
                labels: ['Maths', 'Physique', 'SVT', 'Français', 'Anglais', 'Histoire'],
                datasets: [{
                    label: 'Niveau',
                    data: [85, 72, 90, 65, 78, 70],
                    backgroundColor: 'rgba(34,211,238,0.2)',
                    borderColor: '#22d3ee',
                    borderWidth: 2,
                    pointBackgroundColor: '#7c3aed',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    r: {
                        angleLines: { color: baseGridColor },
                        grid: { color: baseGridColor },
                        pointLabels: { color: tickColor, font: { size: 11 } },
                        ticks: { display: false, stepSize: 20 },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                }
            }
        });
    }

    // Time chart (bar)
    const ctx3 = document.getElementById('timeChart');
    if (ctx3) {
        const grad = ctx3.getContext('2d').createLinearGradient(0, 0, 0, 220);
        grad.addColorStop(0, '#7c3aed');
        grad.addColorStop(1, '#22d3ee');

        new Chart(ctx3, {
            type: 'bar',
            data: {
                labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
                datasets: [{
                    label: 'Heures',
                    data: [3.2, 4.1, 2.8, 5, 3.6, 6.2, 3.4],
                    backgroundColor: grad,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: tickColor } },
                    y: { grid: { color: baseGridColor }, ticks: { color: tickColor } }
                }
            }
        });
    }
}

// ===== CHAT TYPING DEMO =====
function initChatTyping() {
    const typing = document.getElementById('typingBubble');
    const body = document.getElementById('chatBody');
    if (!typing || !body) return;

    setTimeout(() => {
        typing.classList.remove('typing');
        typing.innerHTML = `
            <strong>Quiz généré ✅</strong><br>
            1. Quelle est la dérivée de ln(x) ?<br>
            2. Calculer ln(e²)<br>
            3. Résoudre ln(x) = 3
        `;
        body.scrollTop = body.scrollHeight;
    }, 2800);
}

// ===== SUBTLE PARALLAX FOR MOCKUP =====
function initParallaxMockup() {
    const mockup = document.querySelector('.hero-mockup');
    if (!mockup) return;
    if (window.innerWidth < 980) return;

    mockup.addEventListener('mousemove', (e) => {
        const rect = mockup.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const main = mockup.querySelector('.mockup-main');
        const m1 = mockup.querySelector('.mockup-mini');
        const m2 = mockup.querySelector('.mockup-mini2');

        if (main) main.style.transform = `translateX(-50%) rotateY(${-8 + x*6}deg) rotateX(${6 - y*6}deg)`;
        if (m1)   m1.style.transform   = `rotateY(${8 + x*4}deg) rotateX(${-4 - y*4}deg) translate(${x*10}px, ${y*10}px)`;
        if (m2)   m2.style.transform   = `rotateY(${-12 + x*4}deg) rotateX(${4 - y*4}deg) translate(${x*-10}px, ${y*-10}px)`;
    });

    mockup.addEventListener('mouseleave', () => {
        const main = mockup.querySelector('.mockup-main');
        const m1 = mockup.querySelector('.mockup-mini');
        const m2 = mockup.querySelector('.mockup-mini2');
        if (main) main.style.transform = '';
        if (m1) m1.style.transform = '';
        if (m2) m2.style.transform = '';
    });
}
