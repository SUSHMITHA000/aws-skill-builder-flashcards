const KEY = "aws_skill_builder_mastered_ids_v1";
const THEME_KEY = "aws_skill_builder_theme";
const $ = id => document.getElementById(id);

const load = (k, fb) => { try { const v = localStorage.getItem(k); return v === null ? fb : v; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

function loadMastered() {
  try { const a = JSON.parse(load(KEY, "[]")); return new Set(Array.isArray(a) ? a : []); }
  catch { return new Set(); }
}

let deck = [...FLASHCARDS_DATA];
let mastered = loadMastered();
let moduleSel = "ALL", hideMastered = false, idx = 0, flipped = false, resetPending = false, resetTimer, toastTimer;

const card = $("card");

const persist = () => save(KEY, JSON.stringify([...mastered]));
const moduleCards = () => moduleSel === "ALL" ? deck : deck.filter(c => c.module === moduleSel);
const visible = () => hideMastered ? moduleCards().filter(c => !mastered.has(c.id)) : moduleCards();

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

function populateModules() {
  const mods = [...new Set(FLASHCARDS_DATA.map(c => c.module))];
  const sel = $("moduleSelect");
  sel.innerHTML = `<option value="ALL">All modules (${FLASHCARDS_DATA.length})</option>` +
    mods.map(m => `<option>${m} (${FLASHCARDS_DATA.filter(c => c.module === m).length})</option>`).join("");
  // option values must equal module names
  [...sel.options].slice(1).forEach((o, i) => o.value = mods[i]);
}

function render(animate) {
  const mc = moduleCards(), list = visible();
  const done = mc.filter(c => mastered.has(c.id)).length;
  $("stats").textContent = `✓ ${done} / ${mc.length} mastered`;

  const empty = list.length === 0;
  $("empty").hidden = !empty;
  $("stage").hidden = empty;
  $("nav").hidden = empty;
  if (empty) { $("counter").textContent = "0 cards"; $("bar").style.width = "100%"; return; }

  idx = Math.max(0, Math.min(idx, list.length - 1));
  const c = list[idx];
  card.classList.toggle("flipped", flipped);
  $("badge").textContent = c.module;
  $("backModule").textContent = c.module;
  $("front").textContent = c.front;
  $("back").textContent = c.back;
  $("counter").textContent = `Card ${idx + 1} of ${list.length}`;
  $("bar").style.width = `${((idx + 1) / list.length) * 100}%`;
  $("prevBtn").disabled = idx === 0;
  $("nextBtn").disabled = idx === list.length - 1;

  const on = mastered.has(c.id);
  $("masterBtn").classList.toggle("on", on);
  $("masterBtn").setAttribute("aria-pressed", on);
  $("masterIcon").textContent = on ? "✓" : "○";
  $("masterText").textContent = on ? "Mastered" : "Mark mastered";

  if (animate) { card.classList.remove("enter"); void card.offsetWidth; card.classList.add("enter"); }
}

const flip = () => { flipped = !flipped; card.classList.toggle("flipped", flipped); };
function go(d) {
  const n = idx + d;
  if (n < 0 || n >= visible().length) return;
  idx = n; flipped = false; render(true);
}
function toggleMastered() {
  const list = visible(); if (!list.length) return;
  const id = list[idx].id;
  if (mastered.has(id)) { mastered.delete(id); toast("Removed from mastered"); }
  else { mastered.add(id); toast("Marked as mastered"); }
  persist();
  if (hideMastered) flipped = false;
  render(hideMastered);
}
function shuffle() {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  idx = 0; flipped = false; render(true); toast("Deck shuffled");
}
function setHide(v) { hideMastered = v; $("hideToggle").checked = v; idx = 0; flipped = false; render(true); }

function resetClick() {
  const b = $("resetBtn");
  if (!resetPending) {
    resetPending = true; b.classList.add("confirm"); b.textContent = "Confirm reset?";
    resetTimer = setTimeout(cancelReset, 3000);
    return;
  }
  cancelReset();
  mastered.clear(); persist(); setHide(false); toast("Progress cleared");
}
function cancelReset() {
  clearTimeout(resetTimer); resetPending = false;
  const b = $("resetBtn"); b.classList.remove("confirm"); b.textContent = "↺";
}

function setTheme(t) { document.documentElement.dataset.theme = t; save(THEME_KEY, t); }
setTheme(load(THEME_KEY, matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

// Events
card.addEventListener("click", flip);
card.addEventListener("keydown", e => { if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); flip(); } });
$("prevBtn").onclick = () => go(-1);
$("nextBtn").onclick = () => go(1);
$("masterBtn").onclick = toggleMastered;
$("shuffleBtn").onclick = shuffle;
$("resetBtn").onclick = resetClick;
$("showAllBtn").onclick = () => setHide(false);
$("hideToggle").onchange = e => setHide(e.target.checked);
$("themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("moduleSelect").onchange = e => { moduleSel = e.target.value; idx = 0; flipped = false; render(true); };

document.addEventListener("keydown", e => {
  if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName) || e.target === card || e.target.tagName === "BUTTON") {
    if (e.target !== card || e.code !== "Space") { if (!["ArrowLeft","ArrowRight"].includes(e.code)) return; }
  }
  if (e.code === "Space" && e.target !== card) { e.preventDefault(); flip(); }
  else if (e.code === "ArrowRight") { e.preventDefault(); go(1); }
  else if (e.code === "ArrowLeft") { e.preventDefault(); go(-1); }
  else if (e.key.toLowerCase() === "m") toggleMastered();
  else if (e.key.toLowerCase() === "s") shuffle();
});

// Swipe
let sx = 0;
$("stage").addEventListener("touchstart", e => sx = e.changedTouches[0].screenX, { passive: true });
$("stage").addEventListener("touchend", e => {
  const d = e.changedTouches[0].screenX - sx;
  if (Math.abs(d) > 60) go(d < 0 ? 1 : -1);
}, { passive: true });

populateModules();
render(true);