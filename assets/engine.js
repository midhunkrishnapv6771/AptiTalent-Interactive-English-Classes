/* ============================================================
   AptiTalent Speaking Lab — Engine JS
   Consumes 100% PURE curriculum JSON data.
   Handles classroom timer, audio/visual alerts, dynamic binding,
   WCAG accessible interactions, and Anti-Spam Academic XP.
   ============================================================ */

let currentXP = 0;
const MAX_LESSON_XP = 150;
const awardedElements = new WeakSet();

function addXP(amount, message, element = null) {
    if (amount <= 0) return;
    
    // Anti-Spam Check: If an element is passed, award XP only ONCE per element
    if (element) {
        if (awardedElements.has(element)) return;
        awardedElements.add(element);
    }

    currentXP = Math.min(MAX_LESSON_XP, currentXP + amount);
    
    const xpVal = document.getElementById('xpVal');
    const xpPill = document.getElementById('xpPill');
    if (xpVal) xpVal.textContent = currentXP;
    if (xpPill) {
        xpPill.classList.remove('bounce');
        void xpPill.offsetWidth;
        xpPill.classList.add('bounce');
    }
    
    if (message) {
        showToast(`+${amount} XP · ${message}`);
    }
}

function showToast(text) {
    const existing = document.querySelector('.xp-toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'xp-toast';
    toast.textContent = text;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 1800);
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.classData) {
        initEngine(window.classData);
    } else {
        const pathParts = window.location.pathname.split('/');
        const fileName = pathParts[pathParts.length - 1] || 'class1.html';
        const classNum = fileName.match(/\d+/) ? fileName.match(/\d+/)[0] : '1';
        fetch(`../data/class${classNum}.json`)
            .catch(() => fetch(`data/class${classNum}.json`))
            .then(res => res.json())
            .then(data => initEngine(data))
            .catch(err => console.warn('JSON load notice:', err));
    }
});

function initEngine(data) {
    initTargetVocabulary(data);
    initDynamicSectionContainers(data);
    initTopicRandomizer(data);
    initAccordions();
    initTimer(data);
    initRapidFire(data);
    initScrollAndProgress();
}

/* Helper to render accessible toggle chips with Anti-Spam XP */
function renderChips(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container || !items || !items.length) return;
    container.innerHTML = '';
    items.forEach(text => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn';
        btn.textContent = text;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => {
            const isUsed = btn.classList.toggle('used');
            btn.setAttribute('aria-pressed', isUsed ? 'true' : 'false');
            if (isUsed) {
                addXP(5, 'Practiced!', btn);
            }
        });
        container.appendChild(btn);
    });
}

/* Helper to render clue tile checklists with dynamic counter */
function renderClueTiles(gridId, items, counterId) {
    const grid = document.getElementById(gridId);
    const counter = document.getElementById(counterId);
    if (!grid || !items || !items.length) return;

    grid.innerHTML = '';
    let foundCount = 0;

    const updateCounter = () => {
        if (counter) counter.textContent = `${foundCount} of ${items.length} completed`;
    };

    const emojiList = ["⏰", "🍳", "🏫", "⚽", "📚", "📖", "😴", "🏊", "📘", "🎒", "🎨", "📐", "🔢", "📅", "🏆"];

    items.forEach((cText, i) => {
        const emoji = emojiList[i % emojiList.length];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clue-tile-btn';
        btn.setAttribute('aria-pressed', 'false');
        btn.innerHTML = `
            <div class="checkbox" aria-hidden="true">✓</div>
            <span>${emoji} ${cText}</span>
        `;
        btn.addEventListener('click', () => {
            const isFound = btn.classList.toggle('found');
            btn.setAttribute('aria-pressed', isFound ? 'true' : 'false');
            foundCount += isFound ? 1 : -1;
            updateCounter();

            if (isFound) {
                if (foundCount === items.length) {
                    addXP(30, 'All Items Completed! 🏆', btn);
                } else {
                    addXP(10, 'Item Checked!', btn);
                }
            }
        });
        grid.appendChild(btn);
    });

    updateCounter();
}

/* ============================================================
   TARGET VOCABULARY CHIPS (ALL CLASSES 1–8)
   ============================================================ */
function initTargetVocabulary(data) {
    if (data.skillsBeingRevised) {
        renderChips('vocabSkills', data.skillsBeingRevised);
    }
    if (!data.targetVocabulary) return;
    const vocab = data.targetVocabulary;
    renderChips('vocabFamily', vocab.immediateFamily);
    renderChips('vocabSchool', vocab.schoolObjects);
    renderChips('vocabColours', vocab.colours);
    renderChips('vocabShapes', vocab.shapes);
    renderChips('vocabNumbers', vocab.numbers);
    renderChips('vocabAge', vocab.ageAndTime);
    renderChips('vocabNumberWords', vocab.numberWords);
    renderChips('vocabTime', vocab.time);
    renderChips('vocabTimeExpr', vocab.timeExpressions);
    renderChips('vocabActivities', vocab.dailyActivities);
    renderChips('vocabDescribing', vocab.describingWords);
    renderChips('vocabPosition', vocab.positionWords);
    renderChips('vocabVerbs', vocab.usefulVerbs);
    renderChips('vocabAction', vocab.actionWords);
}

/* ============================================================
   UNIFIED DYNAMIC SECTION BINDING (ALL CLASSES 1–8)
   ============================================================ */
function initDynamicSectionContainers(data) {
    if (!data || !data.sections) return;

    data.sections.forEach(sec => {
        // Section 1
        if (sec.questionBank) renderChips('questionBank', sec.questionBank);
        if (sec.allowedQuestions) renderChips('allowedQuestions', sec.allowedQuestions);
        if (sec.categories) renderClueTiles('categoriesSec1', sec.categories, 'foundCounter1');
        if (sec.speakingFormula) renderChips('formulaSec1', sec.speakingFormula);
        if (sec.bingoClues) renderClueTiles('bingoGridSec1', sec.bingoClues, 'foundCounter1');
        if (sec.challengeSheet) renderClueTiles('timeGridSec1', sec.challengeSheet, 'foundCounter1');

        // Section 2
        if (sec.suggestedQuestions) renderChips('questionsSec2', sec.suggestedQuestions);
        if (sec.sentenceStarters) renderChips('startersSec2', sec.sentenceStarters);
        
        const clues = sec.missionCardClues || sec.missionClues;
        if (clues && document.getElementById('clueGrid')) {
            renderClueTiles('clueGrid', clues, 'foundCounter');
        }

        // Section 3
        if (sec.promptCard) {
            const pItems = Array.isArray(sec.promptCard) ? sec.promptCard : (sec.promptCard.prompts || []);
            renderChips('promptWheel', pItems);
            renderChips('starPrompts', pItems);
            renderChips('promptsSec3', pItems);
        }

        // Section 4
        if (sec.speakingChecklist) {
            renderChips('portraitChecklist', sec.speakingChecklist);
            renderChips('checklistSec4', sec.speakingChecklist);
        }
        if (sec.exampleQuestions) renderChips('questionsSec4', sec.exampleQuestions);
        if (sec.allowedQuestions) renderChips('questionsSec4', sec.allowedQuestions);
        if (sec.activityChoices) renderChips('choicesSec4', sec.activityChoices);

        // Section 5
        if (sec.missions) renderClueTiles('missionsSec5', sec.missions, 'foundCounter5');
        if (sec.presentationGuide) renderChips('guideSec5', sec.presentationGuide);
        if (sec.speakingFrame) renderChips('frameSec5', sec.speakingFrame);

        // Section 6
        if (sec.missions && !document.getElementById('missionsSec5')) {
            renderClueTiles('missionsSec6', sec.missions, 'foundCounter6');
        }
    });
}

/* ============================================================
   TOPIC RANDOMIZER (Section 3)
   ============================================================ */
function initTopicRandomizer(data) {
    const display = document.getElementById('topicDisplay');
    const spinBtn = document.getElementById('spinBtn');
    if (!display || !spinBtn || !data.sections) return;

    const sec3 = data.sections.find(s => s.sectionNumber === 3);
    const topics = (sec3 && sec3.topicExamples) ? sec3.topicExamples : [];

    spinBtn.addEventListener('click', () => {
        if (!topics.length) return;
        const pick = topics[Math.floor(Math.random() * topics.length)];
        display.textContent = pick;
    });
}

/* ============================================================
   ACCORDION REVEALS (Accessible ARIA Toggles Only)
   ============================================================ */
function initAccordions() {
    document.querySelectorAll('.reveal-btn').forEach(btn => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        if (!panel) return;

        btn.setAttribute('aria-expanded', 'false');

        btn.addEventListener('click', () => {
            const isOpen = panel.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    });
}

/* ============================================================
   DYNAMIC CLASSROOM TIMER (20s / 60s Configurable)
   ============================================================ */
function initTimer(data) {
    const ringFg = document.getElementById('ringFg');
    const timerNum = document.getElementById('timerNum');
    const timerBtn = document.getElementById('timerBtn');
    const alertBanner = document.getElementById('alertBanner');
    if (!timerBtn || !timerNum) return;

    const sec1 = data && data.sections ? data.sections.find(s => s.sectionNumber === 1) : null;
    const initialDuration = (sec1 && sec1.timerSeconds) ? sec1.timerSeconds : 20;

    const CIRC = 188.5;
    let timeLeft = initialDuration;
    let timerInterval = null;
    let running = false;

    function playCompletionSound() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 1.2);
        } catch (e) {
            console.log('Audio synthesis notice');
        }
    }

    function updateRing() {
        if (ringFg) {
            const offset = CIRC * (1 - timeLeft / initialDuration);
            ringFg.style.strokeDashoffset = offset;
        }
        timerNum.textContent = timeLeft;
    }

    function tick() {
        timeLeft--;
        updateRing();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            running = false;
            timerBtn.textContent = `▶ Start ${initialDuration}s Timer`;

            playCompletionSound();
            addXP(10, `Time's Up! Present Your Answer!`, timerBtn);

            if (alertBanner) {
                alertBanner.classList.add('active');
                setTimeout(() => alertBanner.classList.remove('active'), 4000);
            }

            timeLeft = initialDuration;
            updateRing();
        }
    }

    timerBtn.textContent = `▶ Start ${initialDuration}s Timer`;

    timerBtn.addEventListener('click', () => {
        if (running) {
            clearInterval(timerInterval);
            running = false;
            timerBtn.textContent = `▶ Start ${initialDuration}s Timer`;
        } else {
            running = true;
            timerBtn.textContent = '⏸ Pause Timer';
            timerInterval = setInterval(tick, 1000);
        }
    });

    updateRing();
}

/* ============================================================
   RAPID FIRE FLASHCARDS (Completion State at 8/8)
   ============================================================ */
function initRapidFire(data) {
    const flashCard = document.getElementById('flashCard');
    const flashText = document.getElementById('flashText');
    const flashProgress = document.getElementById('flashProgress');
    const prevBtn = document.getElementById('flashPrev');
    const nextBtn = document.getElementById('flashNext');
    const shuffleBtn = document.getElementById('flashShuffle');
    if (!flashCard || !flashText || !data.sections) return;

    const sec6 = data.sections.find(s => s.sectionNumber === 6);
    const questions = (sec6 && sec6.questions) ? sec6.questions : [];

    let order = questions.map((_, i) => i);
    let index = 0;

    function renderDots() {
        if (!flashProgress) return;
        flashProgress.innerHTML = '';
        order.forEach((_, i) => {
            const dot = document.createElement('span');
            if (i < index) dot.classList.add('done');
            if (i === index) dot.classList.add('current');
            flashProgress.appendChild(dot);
        });
    }

    function showQuestion() {
        if (!questions.length) return;
        
        if (index >= order.length) {
            flashText.innerHTML = '🎉 <br><strong>Rapid Fire Complete!</strong><br><span style="font-size:0.9rem; color: var(--gold-bright);">Click Shuffle to practice again!</span>';
            if (nextBtn) nextBtn.disabled = true;
            return;
        }

        if (nextBtn) nextBtn.disabled = false;
        flashText.textContent = questions[order[index]];
        renderDots();
    }

    function advanceCard() {
        if (index < order.length) {
            index++;
            showQuestion();
        }
    }

    flashCard.addEventListener('click', advanceCard);
    flashCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            advanceCard();
        }
    });

    if (nextBtn) {
        nextBtn.addEventListener('click', advanceCard);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (index > 0) {
                index--;
                showQuestion();
            }
        });
    }

    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
            for (let i = order.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [order[i], order[j]] = [order[j], order[i]];
            }
            index = 0;
            showQuestion();
        });
    }

    showQuestion();
}

/* ============================================================
   SCROLL & PROGRESS BAR
   ============================================================ */
function initScrollAndProgress() {
    const cards = document.querySelectorAll('.card, .lab-section, .vocab-panel');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
    }, { threshold: 0.15 });

    cards.forEach(c => io.observe(c));

    const dotLinks = document.querySelectorAll('.dot-link');
    const progressFill = document.getElementById('progressFill');
    const progressPct = document.getElementById('progressPct');

    function onScroll() {
        if (!cards.length) return;
        let currentId = cards[0].id;
        cards.forEach(c => {
            if (window.scrollY + 140 >= c.offsetTop) currentId = c.id;
        });

        dotLinks.forEach(d => d.classList.toggle('active', d.dataset.sec === currentId));

        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - doc.clientHeight;
        const pct = scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 0;

        if (progressFill) progressFill.style.width = pct + '%';
        if (progressPct) progressPct.textContent = pct + '%';
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}
