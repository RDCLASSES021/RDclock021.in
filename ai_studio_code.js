const themes = [ { name: "Sunset Orange", id: "sunset-orange", gradient: "linear-gradient(-45deg, #f7b733, #fc4a1a)" }, { name: "Deep Space", id: "deep-space", gradient: "linear-gradient(-45deg, #0f2027, #2c5364)" }, { name: "Minty Fresh", id: "minty-fresh", gradient: "linear-gradient(-45deg, #76b852, #d4ecb5)" }, { name: "Royal Purple", id: "royal-purple", gradient: "linear-gradient(-45deg, #8a2387, #e94057, #f27121)" }, { name: "Oceanic Blue", id: "oceanic-blue", gradient: "linear-gradient(-45deg, #00c6ff, #0072ff)" }, { name: "Lush Forest", id: "lush-forest", gradient: "linear-gradient(-45deg, #134e5e, #71b280)" }, { name: "Hot Pink", id: "hot-pink", gradient: "linear-gradient(-45deg, #ff416c, #ff4b2b)" }, { name: "Graphite", id: "graphite", gradient: "linear-gradient(-45deg, #232526, #414345)" }, { name: "Sunrise", id: "sunrise", gradient: "linear-gradient(-45deg, #ff5f6d, #ffc371)" }, { name: "Crimson Red", id: "crimson-red", gradient: "linear-gradient(-45deg, #642b73, #c6426e)" } ];
const timeElement = document.getElementById('clock-time'), dayElement = document.getElementById('clock-day');
const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function formatTime(num) { return num < 10 ? '0' + num : num; }
function updateClock() { const now = new Date(); timeElement.textContent = `${formatTime(now.getHours())}:${formatTime(now.getMinutes())}:${formatTime(now.getSeconds())}`; dayElement.textContent = `${daysOfWeek[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`; }
setInterval(updateClock, 1000); updateClock();
const overlay = document.getElementById('overlay');
const panels = { settings: { btn: document.getElementById('openSettingsBtn'), panel: document.getElementById('settingsPanel'), closeBtn: document.getElementById('closeSettingsBtn') } };
function showPanel(panelName) { panels[panelName].panel.classList.add('show'); overlay.classList.add('show'); }
function hideAllPanels() { Object.values(panels).forEach(p => p.panel.classList.remove('show')); overlay.classList.remove('show'); }
Object.keys(panels).forEach(name => { panels[name].btn.addEventListener('click', () => showPanel(name)); panels[name].closeBtn.addEventListener('click', hideAllPanels); });
overlay.addEventListener('click', hideAllPanels);
const themeGrid = document.getElementById('themeGrid');
function applyTheme(themeId) { document.body.dataset.theme = themeId; localStorage.setItem('clockTheme', themeId); document.querySelectorAll('.theme-swatch').forEach(swatch => swatch.classList.toggle('active', swatch.dataset.theme === themeId)); }
themes.forEach(theme => { const swatch = document.createElement('div'); swatch.className = 'theme-swatch'; swatch.dataset.theme = theme.id; swatch.innerHTML = `<div class="swatch-preview" style="background: ${theme.gradient};"></div><span>${theme.name}</span>`; swatch.addEventListener('click', () => applyTheme(theme.id)); themeGrid.appendChild(swatch); });
applyTheme(localStorage.getItem('clockTheme') || 'sunset-orange');
const fullscreenBtn = document.getElementById('fullscreenBtn');
function toggleFullscreen() { if (!document.fullscreenElement) { document.documentElement.requestFullscreen().catch(err => console.error(err)); } else { if (document.exitFullscreen) document.exitFullscreen(); } }
function updateFullscreenButton() { document.body.classList.toggle('is-fullscreen', !!document.fullscreenElement); }
fullscreenBtn.addEventListener('click', toggleFullscreen); document.addEventListener('fullscreenchange', updateFullscreenButton);
const greetingToggle = document.getElementById('greetingToggle');
const GREETING_STORAGE_KEY = 'clockGreetingVisible';
function applyGreetingVisibility(isVisible) { document.body.classList.toggle('greeting-hidden', !isVisible); }
function loadGreetingSetting() { const savedState = localStorage.getItem(GREETING_STORAGE_KEY); const shouldBeVisible = savedState === null ? true : savedState === 'true'; greetingToggle.checked = shouldBeVisible; applyGreetingVisibility(shouldBeVisible); }
greetingToggle.addEventListener('change', () => { const isVisible = greetingToggle.checked; applyGreetingVisibility(isVisible); localStorage.setItem(GREETING_STORAGE_KEY, isVisible); });
loadGreetingSetting();

// --- Human-like Eye Movement ---
const pupils = document.querySelectorAll('.pupil');
function movePupils() {
    const x = (Math.random() * 4) - 2; const y = (Math.random() * 6) - 3;
    pupils.forEach(pupil => { pupil.style.transform = `translate(${x}px, ${y}px)`; });
    const randomDelay = Math.random() * 2000 + 1000;
    setTimeout(movePupils, randomDelay);
}
movePupils();

// --- Smiley Controls Logic ---
const smileyContainer = document.querySelector('.smiley-container');

// Size Control
const smileySizeSlider = document.getElementById('smileySizeSlider');
const SMILEY_SIZE_KEY = 'clockSmileySize';
function applySmileySize(size) { smileyContainer.style.transform = `translateY(-50%) scale(${size})`; }
function loadSmileySize() {
    const savedSize = localStorage.getItem(SMILEY_SIZE_KEY) || 1;
    smileySizeSlider.value = savedSize;
    applySmileySize(savedSize);
}
smileySizeSlider.addEventListener('input', () => {
    const newSize = smileySizeSlider.value;
    applySmileySize(newSize);
    localStorage.setItem(SMILEY_SIZE_KEY, newSize);
});

// Horizontal Position Control
const smileyPositionSlider = document.getElementById('smileyPositionSlider');
const SMILEY_POSITION_KEY = 'clockSmileyPosition';
function applySmileyPosition(position) { smileyContainer.style.setProperty('--smiley-left-position', `${position}vw`); }
function loadSmileyPosition() {
    const savedPosition = localStorage.getItem(SMILEY_POSITION_KEY) || 5;
    smileyPositionSlider.value = savedPosition;
    applySmileyPosition(savedPosition);
}
smileyPositionSlider.addEventListener('input', () => {
    const newPosition = smileyPositionSlider.value;
    applySmileyPosition(newPosition);
    localStorage.setItem(SMILEY_POSITION_KEY, newPosition);
});

// Vertical Position Control
const smileyVerticalPositionSlider = document.getElementById('smileyVerticalPositionSlider');
const smileyUpBtn = document.getElementById('smileyUpBtn');
const smileyDownBtn = document.getElementById('smileyDownBtn');
const SMILEY_VERTICAL_POSITION_KEY = 'clockSmileyVerticalPosition';

function applySmileyVerticalPosition(position) { smileyContainer.style.setProperty('--smiley-top-position', `${position}%`); }

function loadSmileyVerticalPosition() {
    const savedPosition = localStorage.getItem(SMILEY_VERTICAL_POSITION_KEY) || 50;
    smileyVerticalPositionSlider.value = savedPosition;
    applySmileyVerticalPosition(savedPosition);
}

function adjustVerticalPosition(amount) {
    let currentValue = parseFloat(smileyVerticalPositionSlider.value);
    let newValue = currentValue + amount;
    if (newValue < 0) newValue = 0;
    if (newValue > 100) newValue = 100;
    
    smileyVerticalPositionSlider.value = newValue;
    applySmileyVerticalPosition(newValue);
    localStorage.setItem(SMILEY_VERTICAL_POSITION_KEY, newValue);
}

smileyVerticalPositionSlider.addEventListener('input', () => {
    const newPosition = smileyVerticalPositionSlider.value;
    applySmileyVerticalPosition(newPosition);
    localStorage.setItem(SMILEY_VERTICAL_POSITION_KEY, newPosition);
});

smileyUpBtn.addEventListener('click', () => adjustVerticalPosition(-1));
smileyDownBtn.addEventListener('click', () => adjustVerticalPosition(1));

// Load all smiley settings on start
loadSmileySize();
loadSmileyPosition();
loadSmileyVerticalPosition();