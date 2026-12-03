// --- СМЕНА ТЕМЫ ---
const themeBtn = document.getElementById('themeBtn');
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeBtn.innerText = '☀️';
}

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        themeBtn.innerText = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeBtn.innerText = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// --- МОДАЛЬНОЕ ОКНО СКАЧИВАНИЯ ---
const downloadBtn = document.getElementById('downloadBtn');
const downloadModal = document.getElementById('downloadModal');
const closeModalBtn = document.getElementById('closeModalBtn');

if (downloadBtn && downloadModal && closeModalBtn) {
    downloadBtn.addEventListener('click', () => {
        downloadModal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        downloadModal.classList.remove('active');
        document.getElementById('not-available-msg').classList.remove('show');
    });

    downloadModal.addEventListener('click', (e) => {
        if (e.target === downloadModal) {
            downloadModal.classList.remove('active');
            document.getElementById('not-available-msg').classList.remove('show');
        }
    });
}

function showNotAvailable() {
    const msgElement = document.getElementById('not-available-msg');
    if (msgElement) {
        msgElement.classList.add('show');
        setTimeout(() => {
            msgElement.classList.remove('show');
        }, 2500);
    }
}

// --- МОДАЛЬНОЕ ОКНО "ПОДРОБНЕЕ ОБ ИГРАХ" ---
const detailsBtn = document.getElementById('detailsBtn');
const detailsModal = document.getElementById('detailsModal');
const closeDetailsBtn = document.getElementById('closeDetailsBtn');

if (detailsBtn && detailsModal && closeDetailsBtn) {
    detailsBtn.addEventListener('click', () => {
        detailsModal.classList.add('active');
    });

    closeDetailsBtn.addEventListener('click', () => {
        detailsModal.classList.remove('active');
    });

    detailsModal.addEventListener('click', (e) => {
        if (e.target === detailsModal) {
            detailsModal.classList.remove('active');
        }
    });
}

// --- ЛОГИКА FAQ (АККОРДЕОН) ---
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const parent = question.parentElement;
        parent.classList.toggle('active');
        
        const answer = parent.querySelector('.faq-answer');
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// --- СНЕГ ---
function createSnowflake() {
    const container = document.getElementById('snow-container');
    if (!container) return; // Если контейнера нет, ничего не делаем

    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    const symbols = ['❅', '❆', '❄', '•', '*'];
    snowflake.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    
    const size = Math.random() * 20 + 10;
    snowflake.style.fontSize = `${size}px`;
    snowflake.style.left = `${Math.random() * 100}vw`;
    
    const duration = Math.random() * 5 + 3;
    snowflake.style.animationDuration = `${duration}s`;
    snowflake.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(snowflake);
    setTimeout(() => { snowflake.remove(); }, duration * 1000);
}
setInterval(createSnowflake, 200);