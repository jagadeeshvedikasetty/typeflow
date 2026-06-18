/* ============================================
   TypeFlow — Application Logic
   ============================================ */

// --- Text Content Library ---
const TEXT_LIBRARY = {
    words: [
        "the quick brown fox jumps over the lazy dog near the calm river bank while birds sing beautiful melodies in the morning light",
        "she sells sea shells by the sea shore and watches the waves crash gently against the rocky coast during warm summer evenings",
        "practice makes perfect when you dedicate time every day to improving your skills and pushing beyond your comfort zone",
        "technology continues to evolve rapidly changing the way we work communicate and interact with the world around us",
        "mountain peaks covered in fresh snow glisten under the bright winter sun creating a breathtaking panoramic view",
        "creativity flows when the mind is free from distractions and focused on exploring new ideas without judgment",
        "coffee shops provide a cozy atmosphere perfect for reading writing or having meaningful conversations with friends",
        "the ancient library held thousands of books each containing worlds waiting to be discovered by curious minds",
        "gentle breezes carry the sweet fragrance of blooming flowers across meadows painted in vibrant spring colors",
        "musicians practice scales and chords for hours developing the muscle memory needed to perform complex pieces effortlessly",
        "the midnight sky reveals countless stars each one a distant sun possibly hosting planets with unknown wonders",
        "great software requires careful planning thorough testing and a deep understanding of the people who will use it"
    ],
    sentences: [
        "The art of programming lies not just in making things work, but in making them elegant and maintainable. Every line of code tells a story about the developer's intent and the problem being solved.",
        "In the depths of the ocean, bioluminescent creatures create their own light, transforming the darkness into a spectacular underwater display that rivals any fireworks show on the surface.",
        "The best ideas often come when you least expect them, during a quiet walk through the park, while taking a shower, or in those precious moments just before falling asleep at night.",
        "Modern architecture blends form and function seamlessly, creating buildings that are not only visually stunning but also sustainable and responsive to the needs of their inhabitants.",
        "Learning a new language opens doors to different cultures and perspectives, allowing you to connect with people across the globe and understand the rich tapestry of human experience.",
        "The rhythm of the rain against the window creates a natural symphony, each drop adding its own unique note to the ever-changing melody that lulls the world into peaceful contemplation.",
        "Innovation thrives at the intersection of diverse disciplines, where unexpected connections spark creative solutions to problems that seemed impossible to solve through conventional approaches.",
        "The journey of a thousand miles begins with a single step, but it is sustained by determination, resilience, and the unwavering belief that the destination is worth every challenge along the way."
    ],
    paragraphs: [
        "Software development is a craft that requires both technical expertise and creative thinking. The best developers are those who can balance the precision of engineering with the artistry of design. They write code that not only functions correctly but is also readable, maintainable, and elegant. Every variable name, every function structure, and every architectural decision reflects a deep understanding of both the problem domain and the tools at hand.",
        "The natural world is filled with patterns that have inspired mathematicians and scientists for centuries. From the spiral of a nautilus shell to the branching of trees, from the hexagonal cells of a honeycomb to the fractal geometry of coastlines, nature demonstrates an inherent mathematical beauty. These patterns are not merely aesthetic curiosities but fundamental principles that govern growth, efficiency, and survival across all scales of life.",
        "In the age of information, the ability to think critically and evaluate sources has become more important than ever. We are bombarded with data from countless channels, each competing for our attention and trust. The challenge is not finding information but discerning what is reliable, relevant, and truly valuable. This skill requires practice, patience, and a healthy dose of skepticism combined with genuine intellectual curiosity.",
        "Music has the remarkable ability to transcend language and cultural barriers, connecting people through shared emotional experiences. A melody can evoke memories long forgotten, a rhythm can energize a weary body, and harmonies can bring tears to the eyes of listeners who may not even understand the words being sung. This universal language of sound has been part of human civilization since our earliest ancestors first raised their voices in song."
    ],
    code: [
        "function fibonacci(n) { if (n <= 1) return n; return fibonacci(n - 1) + fibonacci(n - 2); } console.log(fibonacci(10));",
        "const multiply = (a, b) => a * b; const add = (a, b) => a + b; const result = add(multiply(3, 4), multiply(5, 6));",
        "class Stack { constructor() { this.items = []; } push(item) { this.items.push(item); } pop() { return this.items.pop(); } }",
        "const users = data.filter(u => u.active).map(u => u.name).sort((a, b) => a.localeCompare(b)).join(\", \");",
        "async function fetchData(url) { try { const res = await fetch(url); const data = await res.json(); return data; } catch (err) { console.error(err); } }",
        "for (let i = 0; i < matrix.length; i++) { for (let j = 0; j < matrix[i].length; j++) { sum += matrix[i][j]; } }",
        "const debounce = (fn, ms) => { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); }; };",
        "document.querySelectorAll(\".btn\").forEach(btn => btn.addEventListener(\"click\", (e) => handleClick(e.target.dataset.id)));"
    ]
};

// --- App State ---
const state = {
    mode: 'words',
    duration: 30,
    timer: null,
    timeLeft: 30,
    started: false,
    finished: false,
    currentText: '',
    charIndex: 0,
    correctChars: 0,
    incorrectChars: 0,
    totalTyped: 0,
    startTime: null,
    wpmHistory: [],
    lastWpmUpdate: null
};

// --- DOM References ---
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
    html: document.documentElement,
    themeToggle: $('#theme-toggle'),
    textDisplay: $('#text-display'),
    typingInput: $('#typing-input'),
    wpmValue: $('#wpm-value'),
    accuracyValue: $('#accuracy-value'),
    timeValue: $('#time-value'),
    charsValue: $('#chars-value'),
    btnRestart: $('#btn-restart'),
    btnNew: $('#btn-new'),
    typingArea: $('#typing-area'),
    settingsBar: $('#settings-bar'),
    statsDashboard: $('#stats-dashboard'),
    actionButtons: $('#action-buttons'),
    resultsPanel: $('#results-panel'),
    resultWpm: $('#result-wpm'),
    resultAccuracy: $('#result-accuracy'),
    resultCorrect: $('#result-correct'),
    resultErrors: $('#result-errors'),
    resultRawWpm: $('#result-raw-wpm'),
    resultTotalChars: $('#result-total-chars'),
    resultConsistency: $('#result-consistency'),
    resultsBadge: $('#results-badge'),
    accuracyRing: $('#accuracy-ring'),
    btnRestartResult: $('#btn-restart-result'),
    btnNewResult: $('#btn-new-result')
};

// --- Theme Management ---
function initTheme() {
    const saved = localStorage.getItem('typeflow-theme');
    if (saved) {
        dom.html.setAttribute('data-theme', saved);
    }
}

function toggleTheme() {
    const current = dom.html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    dom.html.setAttribute('data-theme', next);
    localStorage.setItem('typeflow-theme', next);
}

// --- Text Generation ---
function getRandomText() {
    const texts = TEXT_LIBRARY[state.mode];
    const idx = Math.floor(Math.random() * texts.length);
    return texts[idx];
}

function renderText() {
    const text = state.currentText;
    let html = '';
    for (let i = 0; i < text.length; i++) {
        const char = text[i] === ' ' ? '&nbsp;' : escapeHtml(text[i]);
        const classes = ['char'];
        if (i === state.charIndex) classes.push('current');
        html += `<span class="${classes.join(' ')}" data-index="${i}">${char}</span>`;
    }
    dom.textDisplay.innerHTML = html;
}

function escapeHtml(str) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return str.replace(/[&<>"']/g, c => map[c]);
}

function updateCharDisplay() {
    const chars = dom.textDisplay.querySelectorAll('.char');
    chars.forEach((el, i) => {
        el.classList.remove('current', 'correct', 'incorrect');
        if (i < state.charIndex) {
            // Already typed
            if (el.dataset.typed === 'correct') {
                el.classList.add('correct');
            } else {
                el.classList.add('incorrect');
            }
        } else if (i === state.charIndex) {
            el.classList.add('current');
        }
    });

    // Scroll the current character into view
    const currentChar = dom.textDisplay.querySelector('.char.current');
    if (currentChar) {
        const wrapper = dom.textDisplay.parentElement;
        const charTop = currentChar.offsetTop;
        const wrapperHeight = wrapper.clientHeight;
        const scrollTarget = charTop - wrapperHeight / 3;
        if (scrollTarget > 0) {
            wrapper.scrollTo({ top: scrollTarget, behavior: 'smooth' });
        }
    }
}

// --- Timer ---
function startTimer() {
    state.startTime = Date.now();
    state.lastWpmUpdate = Date.now();
    state.timer = setInterval(() => {
        const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
        state.timeLeft = Math.max(0, state.duration - elapsed);
        dom.timeValue.textContent = state.timeLeft;

        // Update WPM in real-time
        updateLiveStats();

        // Record WPM for consistency calculation
        if (Date.now() - state.lastWpmUpdate >= 1000) {
            const currentWpm = calculateWPM();
            if (currentWpm > 0) state.wpmHistory.push(currentWpm);
            state.lastWpmUpdate = Date.now();
        }

        if (state.timeLeft <= 0) {
            finishTest();
        }
    }, 100);
}

function calculateWPM() {
    if (!state.startTime) return 0;
    const elapsedMin = (Date.now() - state.startTime) / 60000;
    if (elapsedMin === 0) return 0;
    const wpm = Math.round((state.correctChars / 5) / elapsedMin);
    return Math.max(0, wpm);
}

function calculateRawWPM() {
    if (!state.startTime) return 0;
    const elapsedMin = (Date.now() - state.startTime) / 60000;
    if (elapsedMin === 0) return 0;
    return Math.round((state.totalTyped / 5) / elapsedMin);
}

function calculateAccuracy() {
    if (state.totalTyped === 0) return 100;
    return Math.round((state.correctChars / state.totalTyped) * 100);
}

function updateLiveStats() {
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();

    // Animate number changes
    animateNumber(dom.wpmValue, wpm);
    animateNumber(dom.accuracyValue, accuracy);
    dom.charsValue.textContent = state.totalTyped;
}

function animateNumber(el, target) {
    const current = parseInt(el.textContent) || 0;
    if (current === target) return;
    el.textContent = target;
    el.style.transform = 'scale(1.15)';
    el.style.color = 'var(--accent)';
    setTimeout(() => {
        el.style.transform = 'scale(1)';
        el.style.color = '';
    }, 150);
}

// --- Input Handling ---
function handleInput(e) {
    if (state.finished) return;

    if (!state.started) {
        state.started = true;
        startTimer();
    }

    const inputValue = dom.typingInput.value;
    const chars = dom.textDisplay.querySelectorAll('.char');

    // Process each character
    if (inputValue.length > 0) {
        const lastChar = inputValue[inputValue.length - 1];
        const expectedChar = state.currentText[state.charIndex];

        if (state.charIndex < state.currentText.length) {
            state.totalTyped++;

            if (lastChar === expectedChar) {
                chars[state.charIndex].dataset.typed = 'correct';
                state.correctChars++;
            } else {
                chars[state.charIndex].dataset.typed = 'incorrect';
                state.incorrectChars++;
            }

            state.charIndex++;
            dom.typingInput.value = '';

            updateCharDisplay();

            // Check if text is complete
            if (state.charIndex >= state.currentText.length) {
                finishTest();
            }
        }
    }
}

function handleKeydown(e) {
    // Tab + Enter to restart
    if (e.key === 'Tab') {
        e.preventDefault();
        dom.btnRestart.focus();
        return;
    }

    if (e.key === 'Escape') {
        resetTest();
        return;
    }

    // Backspace handling
    if (e.key === 'Backspace') {
        e.preventDefault();
        if (state.charIndex > 0) {
            state.charIndex--;
            const chars = dom.textDisplay.querySelectorAll('.char');
            const charEl = chars[state.charIndex];
            if (charEl.dataset.typed === 'correct') {
                state.correctChars--;
            } else {
                state.incorrectChars--;
            }
            state.totalTyped--;
            charEl.dataset.typed = '';
            updateCharDisplay();
        }
    }
}

// --- Test Lifecycle ---
function resetTest() {
    clearInterval(state.timer);
    state.started = false;
    state.finished = false;
    state.charIndex = 0;
    state.correctChars = 0;
    state.incorrectChars = 0;
    state.totalTyped = 0;
    state.startTime = null;
    state.timeLeft = state.duration;
    state.wpmHistory = [];
    state.lastWpmUpdate = null;

    dom.wpmValue.textContent = '0';
    dom.accuracyValue.textContent = '100';
    dom.timeValue.textContent = state.duration;
    dom.charsValue.textContent = '0';
    dom.typingInput.value = '';
    dom.typingInput.disabled = false;

    // Show typing area, hide results
    dom.typingArea.classList.remove('hidden');
    dom.settingsBar.classList.remove('hidden');
    dom.actionButtons.classList.remove('hidden');
    dom.resultsPanel.classList.add('hidden');

    renderText();
    dom.typingInput.focus();

    // Reset scroll
    dom.textDisplay.parentElement.scrollTo({ top: 0 });
}

function newText() {
    state.currentText = getRandomText();
    resetTest();
}

function finishTest() {
    clearInterval(state.timer);
    state.finished = true;
    dom.typingInput.disabled = true;

    const finalWpm = calculateWPM();
    const finalRawWpm = calculateRawWPM();
    const finalAccuracy = calculateAccuracy();

    // Calculate consistency
    let consistency = 100;
    if (state.wpmHistory.length > 1) {
        const mean = state.wpmHistory.reduce((a, b) => a + b, 0) / state.wpmHistory.length;
        const variance = state.wpmHistory.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / state.wpmHistory.length;
        const stdDev = Math.sqrt(variance);
        consistency = Math.max(0, Math.round(100 - (stdDev / Math.max(mean, 1)) * 100));
    }

    // Determine badge
    let badge = 'Keep Practicing';
    if (finalWpm >= 100) badge = '🔥 Legendary';
    else if (finalWpm >= 80) badge = '⚡ Outstanding';
    else if (finalWpm >= 60) badge = '🌟 Excellent';
    else if (finalWpm >= 40) badge = '👍 Great Job';
    else if (finalWpm >= 25) badge = '💪 Good Start';

    // Update results
    dom.resultWpm.textContent = finalWpm;
    dom.resultAccuracy.textContent = finalAccuracy;
    dom.resultCorrect.textContent = state.correctChars;
    dom.resultErrors.textContent = state.incorrectChars;
    dom.resultRawWpm.textContent = finalRawWpm;
    dom.resultTotalChars.textContent = state.totalTyped;
    dom.resultConsistency.textContent = consistency + '%';
    dom.resultsBadge.textContent = badge;

    // Animate accuracy ring
    const circumference = 2 * Math.PI * 42;
    const offset = circumference - (finalAccuracy / 100) * circumference;
    dom.accuracyRing.style.strokeDasharray = circumference;
    dom.accuracyRing.style.strokeDashoffset = circumference;
    requestAnimationFrame(() => {
        dom.accuracyRing.style.strokeDashoffset = offset;
    });

    // Show results, hide typing
    dom.typingArea.classList.add('hidden');
    dom.settingsBar.classList.add('hidden');
    dom.actionButtons.classList.add('hidden');
    dom.resultsPanel.classList.remove('hidden');
}

// --- Mode & Duration Selection ---
function setMode(mode) {
    state.mode = mode;
    $$('#mode-selector .pill').forEach(p => p.classList.toggle('active', p.dataset.mode === mode));
    newText();
}

function setDuration(duration) {
    state.duration = parseInt(duration);
    state.timeLeft = state.duration;
    $$('#duration-selector .pill').forEach(p => p.classList.toggle('active', p.dataset.duration === duration));
    dom.timeValue.textContent = state.duration;
    if (!state.started) {
        // No need to reset, just update display
    }
}

// --- Event Listeners ---
function initEvents() {
    // Theme toggle
    dom.themeToggle.addEventListener('click', toggleTheme);

    // Typing input
    dom.typingInput.addEventListener('input', handleInput);
    dom.typingInput.addEventListener('keydown', handleKeydown);

    // Mode selector
    $$('#mode-selector .pill').forEach(btn => {
        btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Duration selector
    $$('#duration-selector .pill').forEach(btn => {
        btn.addEventListener('click', () => setDuration(btn.dataset.duration));
    });

    // Action buttons
    dom.btnRestart.addEventListener('click', resetTest);
    dom.btnNew.addEventListener('click', newText);
    dom.btnRestartResult.addEventListener('click', resetTest);
    dom.btnNewResult.addEventListener('click', newText);

    // Click on typing area focuses input
    dom.typingArea.addEventListener('click', () => {
        if (!state.finished) dom.typingInput.focus();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Focus input on any printable key if not focused
        if (!state.finished && e.key.length === 1 && document.activeElement !== dom.typingInput) {
            dom.typingInput.focus();
        }

        // Enter on restart button
        if (e.key === 'Enter' && document.activeElement === dom.btnRestart) {
            resetTest();
        }
    });

    // Prevent paste
    dom.typingInput.addEventListener('paste', (e) => e.preventDefault());
}

// --- Initialization ---
function init() {
    initTheme();
    state.currentText = getRandomText();
    state.timeLeft = state.duration;
    dom.timeValue.textContent = state.duration;
    renderText();
    initEvents();

    // Auto-focus input
    setTimeout(() => dom.typingInput.focus(), 100);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
