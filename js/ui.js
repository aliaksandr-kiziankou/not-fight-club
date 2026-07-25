import { renderRegistrationPage } from "./pages/registration.js";
import { renderHomePage } from "./pages/home.js";
import { initRound } from "./pages/battle.js";
import { gameState, saveState } from "./state.js";
import { renderSettingsPage } from "./pages/settings.js";
import { renderCharacterPage } from "./pages/character.js"


export function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.add('hidden'));

    const activeScreen = document.getElementById(screenId);
    if (activeScreen) activeScreen.classList.remove('hidden');

    /*const characterBtn = document.getElementById('character-settings-btn');

    if (characterBtn) {
        if (screenId === 'battle-screen') {
            characterBtn.disabled = true;
        } else {
            characterBtn.disabled = false;
        };
    };*/

    switch (screenId) {
        case 'registration-screen':
            renderRegistrationPage();
            gameState.currentScreen = 'registration-screen';
            saveState();
            break;
        case 'home-screen':
            renderHomePage();
            break;
        case 'characters-screen':
            renderCharacterPage();
            break;
        case 'settings-screen':
            renderSettingsPage();
            break;
        case 'battle-screen':
            initRound();
            break;
    };
};

export function initRulesBtn() {
    const rulesBtn = document.getElementById('rules-btn');

    if (!rulesBtn) return;

    rulesBtn.addEventListener('click', () => {
        if (document.getElementById('rules-modal')) return;

        const rulesModal = document.createElement('div');
        rulesModal.id = 'rules-modal';
        rulesModal.className = 'rules-modal';

        rulesModal.innerHTML = `
            <div class="rules-content">
                <h2>Правила игры</h2>
                <div class="rules-body">
                    <p>1. Раунд делится на две фазы: фазу боя и фазу передвижения.</p>
                    <p>2. В фазе боя выбирайте зоны атаки и защиты, наносите сопернику повреждения, и отбиваетесь.</p>
                    <p>3. Учитывайте дистанцию оружия.</p>
                    <p>4. В фазе движения сокращайте или увеличивайте расстояние с соперником.</p>
                    <p>Да начнутся мусорные бои</p>
                </div>
                <button id="close-rules-btn" class="btn-primary">ЯсноПонятно</button>
            </div>
        `;

        document.body.appendChild(rulesModal);

        const removeModal = () => {
            rulesModal.remove();
        };

        const closeRules = document.getElementById('close-rules-btn');
        if (closeRules) {
            closeRules.addEventListener('click', removeModal);
        };

        rulesModal.addEventListener('click', event => {
            if (event.target === rulesModal) {
                removeModal();
            };
        });
    });
};