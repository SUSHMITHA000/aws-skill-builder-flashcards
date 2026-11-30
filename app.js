// Storage Key for LocalStorage Persistence
const STORAGE_KEY = "aws_skill_builder_mastered_ids_v1";

// Load saved mastery state safely
function loadMasteredIds() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                return new Set(parsed);
            }
        }
    } catch (err) {
        console.warn("Unable to read localStorage:", err);
    }
    return new Set();
}

// Persist mastery state safely
function saveMasteredIds(set) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch (err) {
        console.warn("Unable to save to localStorage:", err);
    }
}

// Application State
let deck = [...FLASHCARDS_DATA];
let masteredIds = loadMasteredIds();
let selectedModule = "ALL";
let hideMastered = false;
let currentIndex = 0;
let isFlipped = false;
let resetConfirmPending = false;
let resetConfirmTimeout = null;

// DOM Elements
const moduleSelectEl = document.getElementById('moduleSelect');
const flashcardEl = document.getElementById('flashcard');
const cardStageEl = document.getElementById('cardStage');
const emptyStateEl = document.getElementById('emptyState');
const navigationControlsEl = document.getElementById('navigationControls');
const frontModuleBadgeEl = document.getElementById('frontModuleBadge');
const backModuleLabelEl = document.getElementById('backModuleLabel');
const frontTextEl = document.getElementById('frontText');
const backTextEl = document.getElementById('backText');
const cardCounterEl = document.getElementById('cardCounter');
const masteredStatsEl = document.getElementById('masteredStats');
const progressBarEl = document.getElementById('progressBar');
const prevBtnEl = document.getElementById('prevBtn');
const nextBtnEl = document.getElementById('nextBtn');
const masterBtnEl = document.getElementById('masterBtn');
const masterBtnTextEl = document.getElementById('masterBtnText');
const masterIconEl = document.getElementById('masterIcon');
const filterBtnEl = document.getElementById('filterBtn');
const filterTextEl = document.getElementById('filterText');
const filterDotEl = document.getElementById('filterDot');
const resetBtnEl = document.getElementById('resetBtn');
const resetBtnTextEl = document.getElementById('resetBtnText');
const toastEl = document.getElementById('toast');
const backVisualEl = document.getElementById('backVisual');

// Populate Module Dropdown with Module Groups + Numbered Concepts
function populateModuleDropdown() {
    const uniqueModules = [...new Set(FLASHCARDS_DATA.map(c => c.module))];
    moduleSelectEl.innerHTML = `<option value="ALL">All Modules (${FLASHCARDS_DATA.length} cards)</option>`;

    uniqueModules.forEach(mod => {
        const modCards = FLASHCARDS_DATA.filter(c => c.module === mod);
        const group = document.createElement('optgroup');
        group.label = mod;

        // Option 1: Study the entire Module
        const allInModOption = document.createElement('option');
        allInModOption.value = `MOD::${mod}`;
        allInModOption.textContent = `${mod} — All (${modCards.length})`;
        group.appendChild(allInModOption);

        // Option 2+: Each Concept inside this Module
        const sections = [...new Set(modCards.map(c => c.section).filter(Boolean))];
        sections.forEach(sec => {
            const secCount = modCards.filter(c => c.section === sec).length;
            const secOption = document.createElement('option');
            secOption.value = `SEC::${mod}::${sec}`;
            secOption.textContent = `   ${sec} (${secCount})`;
            group.appendChild(secOption);
        });

        moduleSelectEl.appendChild(group);
    });

    moduleSelectEl.value = selectedModule;
}

// Get cards matching the active Module or Subsection selection
function getModuleCards() {
    if (selectedModule === "ALL") {
        return deck;
    }
    if (selectedModule.startsWith("MOD::")) {
        const modName = selectedModule.slice(5);
        return deck.filter(card => card.module === modName);
    }
    if (selectedModule.startsWith("SEC::")) {
        const [, modName, secName] = selectedModule.split("::");
        return deck.filter(card => card.module === modName && card.section === secName);
    }
    return deck.filter(card => card.module === selectedModule);
}
// Get visible cards after applying both Module and Hide Mastered filters
function getVisibleCards() {
    const moduleCards = getModuleCards();
    if (hideMastered) {
        return moduleCards.filter(card => !masteredIds.has(card.id));
    }
    return moduleCards;
}

// Show subtle toast message
let toastTimeout;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.add('opacity-0');
    }, 2200);
}

// Render UI based on current state
function render(animate = false) {
    const moduleCards = getModuleCards();
    const visibleCards = getVisibleCards();
    const moduleTotal = moduleCards.length;
    const moduleMasteredCount = moduleCards.filter(c => masteredIds.has(c.id)).length;

    // Update Mastered Stats for active module selection
    masteredStatsEl.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        ${moduleMasteredCount} / ${moduleTotal} Mastered
    `;

    // Update Filter Toggle Button Appearance
    if (hideMastered) {
        filterTextEl.textContent = `Hide Mastered (On)`;
        filterBtnEl.classList.add('bg-teal-900/50', 'text-teal-200', 'border-teal-400');
        filterBtnEl.classList.remove('bg-[#161E2D]', 'text-slate-200', 'border-slate-600');
        filterDotEl.classList.add('bg-amber-400');
        filterDotEl.classList.remove('bg-teal-400');
    } else {
        filterTextEl.textContent = `Show All Cards`;
        filterBtnEl.classList.remove('bg-teal-900/50', 'text-teal-200', 'border-teal-400');
        filterBtnEl.classList.add('bg-[#161E2D]', 'text-slate-200', 'border-slate-600');
        filterDotEl.classList.remove('bg-amber-400');
        filterDotEl.classList.add('bg-teal-400');
    }

    // Handle Empty State if all cards in active module are mastered & hidden
    if (visibleCards.length === 0) {
        cardStageEl.classList.add('hidden');
        navigationControlsEl.classList.add('hidden');
        emptyStateEl.classList.remove('hidden');
        cardCounterEl.textContent = `0 of 0 cards`;
        progressBarEl.style.width = `100%`;
        return;
    } else {
        cardStageEl.classList.remove('hidden');
        navigationControlsEl.classList.remove('hidden');
        emptyStateEl.classList.add('hidden');
    }

    // Clamp currentIndex safely
    if (currentIndex >= visibleCards.length) {
        currentIndex = visibleCards.length - 1;
    }
    if (currentIndex < 0) {
        currentIndex = 0;
    }

    const currentCard = visibleCards[currentIndex];

    // Sync flip visual state
    flashcardEl.classList.toggle('is-flipped', isFlipped);

    // Populate Card Content
    frontModuleBadgeEl.textContent = currentCard.module;
    backModuleLabelEl.textContent = currentCard.module;
    frontTextEl.textContent = currentCard.front;
    backTextEl.textContent = currentCard.back;
    backVisualEl.innerHTML = currentCard.visual || "";

    // Update Progress Bar & Counter
    cardCounterEl.textContent = `Card ${currentIndex + 1} of ${visibleCards.length}`;
    const progressPercent = ((currentIndex + 1) / visibleCards.length) * 100;
    progressBarEl.style.width = `${progressPercent}%`;

    // Update Prev/Next Button States
    prevBtnEl.disabled = currentIndex === 0;
    nextBtnEl.disabled = currentIndex === visibleCards.length - 1;

    // Update Mastered Toggle Button Appearance
    const isMastered = masteredIds.has(currentCard.id);
    if (isMastered) {
        masterBtnEl.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        masterBtnEl.classList.add('bg-teal-50', 'text-teal-800', 'border-teal-400');
        masterIconEl.classList.remove('text-slate-400');
        masterIconEl.classList.add('text-teal-600');
        masterBtnTextEl.textContent = 'Mastered ✓';
    } else {
        masterBtnEl.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        masterBtnEl.classList.remove('bg-teal-50', 'text-teal-800', 'border-teal-400');
        masterIconEl.classList.add('text-slate-400');
        masterIconEl.classList.remove('text-teal-600');
        masterBtnTextEl.textContent = 'Mark as Mastered';
    }

    // Optional smooth entrance animation on card change
    if (animate) {
        cardStageEl.classList.remove('animate-card-enter');
        void cardStageEl.offsetWidth; // trigger reflow
        cardStageEl.classList.add('animate-card-enter');
    }
}

// Actions
function changeModule(newModule) {
    selectedModule = newModule;
    currentIndex = 0;
    isFlipped = false;
    render(true);
}

function flipCard() {
    isFlipped = !isFlipped;
    flashcardEl.classList.toggle('is-flipped', isFlipped);
}

function nextCard() {
    const visibleCards = getVisibleCards();
    if (currentIndex < visibleCards.length - 1) {
        isFlipped = false;
        currentIndex++;
        render(true);
    }
}

function prevCard() {
    if (currentIndex > 0) {
        isFlipped = false;
        currentIndex--;
        render(true);
    }
}

function toggleMastered() {
    const visibleCards = getVisibleCards();
    if (visibleCards.length === 0) return;

    const currentCard = visibleCards[currentIndex];
    if (masteredIds.has(currentCard.id)) {
        masteredIds.delete(currentCard.id);
        saveMasteredIds(masteredIds);
        showToast('Removed from mastered');
        render(false);
    } else {
        masteredIds.add(currentCard.id);
        saveMasteredIds(masteredIds);
        showToast('Marked as mastered!');
        if (hideMastered) {
            isFlipped = false;
            render(true);
        } else {
            render(false);
        }
    }
}

function toggleFilter() {
    hideMastered = !hideMastered;
    currentIndex = 0;
    isFlipped = false;
    render(true);
}

function shuffleDeck() {
    // Fisher-Yates shuffle on the underlying deck
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    currentIndex = 0;
    isFlipped = false;
    render(true);
    showToast('Deck shuffled!');
}

// Two-click confirmation for Reset Progress (avoids browser confirm() popups)
function handleResetClick() {
    if (!resetConfirmPending) {
        resetConfirmPending = true;
        resetBtnTextEl.textContent = "Confirm Reset?";
        resetBtnEl.classList.add('bg-rose-950', 'border-rose-500', 'text-rose-200');
        clearTimeout(resetConfirmTimeout);
        resetConfirmTimeout = setTimeout(() => {
            resetConfirmPending = false;
            resetBtnTextEl.textContent = "Reset Progress";
            resetBtnEl.classList.remove('bg-rose-950', 'border-rose-500', 'text-rose-200');
        }, 3000);
    } else {
        clearTimeout(resetConfirmTimeout);
        resetConfirmPending = false;
        resetBtnTextEl.textContent = "Reset Progress";
        resetBtnEl.classList.remove('bg-rose-950', 'border-rose-500', 'text-rose-200');
        resetProgressNow();
    }
}

function resetProgressNow() {
    masteredIds.clear();
    saveMasteredIds(masteredIds);
    hideMastered = false;
    currentIndex = 0;
    isFlipped = false;
    render(true);
    showToast('Mastery progress cleared');
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

    if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        nextCard();
    } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        prevCard();
    } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleMastered();
    }
});

// Touch Swipe Support for Mobile
let touchStartX = 0;
let touchEndX = 0;

cardStageEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

cardStageEl.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeDistance = touchEndX - touchStartX;
    if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance < 0) {
            nextCard();
        } else {
            prevCard();
        }
    }
}, { passive: true });

// Initialize App
populateModuleDropdown();
render();