const STORAGE_KEY = "aws_flashcards_mastered_v1";

let masteredIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let activeCards = [...FLASHCARDS_DATA];
let currentIndex = 0;

// DOM Elements
const moduleFilter = document.getElementById("moduleFilter");
const hideMasteredToggle = document.getElementById("hideMasteredToggle");
const shuffleBtn = document.getElementById("shuffleBtn");
const flashcard = document.getElementById("flashcard");
const cardModuleTag = document.getElementById("cardModuleTag");
const cardFrontText = document.getElementById("cardFrontText");
const cardBackText = document.getElementById("cardBackText");
const cardCounter = document.getElementById("cardCounter");
const masteredCounter = document.getElementById("masteredCounter");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const masterBtn = document.getElementById("masterBtn");

function init() {
  populateModules();
  applyFilters();
  bindEvents();
}

function populateModules() {
  const modules = [...new Set(FLASHCARDS_DATA.map((card) => card.module))];
  modules.forEach((mod) => {
    const option = document.createElement("option");
    option.value = mod;
    option.textContent = mod;
    moduleFilter.appendChild(option);
  });
}

function applyFilters() {
  const selectedModule = moduleFilter.value;
  const hideMastered = hideMasteredToggle.checked;

  activeCards = FLASHCARDS_DATA.filter((card) => {
    const matchesModule = selectedModule === "ALL" || card.module === selectedModule;
    const matchesMastery = !hideMastered || !masteredIds.has(card.id);
    return matchesModule && matchesMastery;
  });

  currentIndex = 0;
  renderCard();
}

function renderCard() {
  flashcard.classList.remove("flipped");
  updateStats();

  if (activeCards.length === 0) {
    cardModuleTag.textContent = "Complete!";
    cardFrontText.textContent = "🎉 You've mastered all cards in this view!";
    cardBackText.textContent = "Uncheck 'Hide Mastered' or choose another module.";
    cardCounter.textContent = "Card 0 of 0";
    masterBtn.disabled = true;
    return;
  }

  masterBtn.disabled = false;
  const card = activeCards[currentIndex];
  cardModuleTag.textContent = card.module;
  cardFrontText.textContent = card.front;
  cardBackText.textContent = card.back;
  cardCounter.textContent = `Card ${currentIndex + 1} of ${activeCards.length}`;

  const isMastered = masteredIds.has(card.id);
  masterBtn.classList.toggle("active", isMastered);
  masterBtn.textContent = isMastered ? "✓ Mastered" : "✓ Mark Mastered";
}

function updateStats() {
  const selectedModule = moduleFilter.value;
  const scopeCards =
    selectedModule === "ALL"
      ? FLASHCARDS_DATA
      : FLASHCARDS_DATA.filter((c) => c.module === selectedModule);

  const masteredInScope = scopeCards.filter((c) => masteredIds.has(c.id)).length;
  masteredCounter.textContent = `Mastered: ${masteredInScope} / ${scopeCards.length}`;

  const pct = scopeCards.length ? (masteredInScope / scopeCards.length) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}

function toggleMastered() {
  if (!activeCards.length) return;
  const card = activeCards[currentIndex];

  if (masteredIds.has(card.id)) {
    masteredIds.delete(card.id);
  } else {
    masteredIds.add(card.id);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredIds]));

  if (hideMasteredToggle.checked) {
    applyFilters();
  } else {
    renderCard();
  }
}

function shuffleCards() {
  for (let i = activeCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [activeCards[i], activeCards[j]] = [activeCards[j], activeCards[i]];
  }
  currentIndex = 0;
  renderCard();
}

function bindEvents() {
  flashcard.addEventListener("click", () => flashcard.classList.toggle("flipped"));
  moduleFilter.addEventListener("change", applyFilters);
  hideMasteredToggle.addEventListener("change", applyFilters);
  shuffleBtn.addEventListener("click", shuffleCards);
  masterBtn.addEventListener("click", toggleMastered);

  prevBtn.addEventListener("click", () => {
    if (!activeCards.length) return;
    currentIndex = (currentIndex - 1 + activeCards.length) % activeCards.length;
    renderCard();
  });

  nextBtn.addEventListener("click", () => {
    if (!activeCards.length) return;
    currentIndex = (currentIndex + 1) % activeCards.length;
    renderCard();
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      flashcard.classList.toggle("flipped");
    } else if (e.code === "ArrowRight") {
      nextBtn.click();
    } else if (e.code === "ArrowLeft") {
      prevBtn.click();
    }
  });
}

init();