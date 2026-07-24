import { gameState, saveState } from './state.js';
import { renderRegistrationPage } from './pages/registration.js';
import { showScreen, initRulesBtn } from './ui.js';
import { renderSettingsPage } from './pages/settings.js';

window.addEventListener('DOMContentLoaded', () => {
    if (!gameState.player.name) {
        showScreen('registration-screen');
    } else {
        showScreen('home-screen');
    };

    const btnSettings = document.getElementById('settings-btn');
    btnSettings.onclick = () => {
        showScreen('settings-screen');
        renderSettingsPage();
    };

    const registrationForm = document.getElementById('registration-form');
    const inputName = document.getElementById('player-name');

    if (registrationForm && inputName) {
        registrationForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const playerName = inputName.value.trim();

            if (playerName) {
                gameState.player.name = playerName;
                saveState();

                showScreen('home-screen');
            } else {
                inputName.focus();
            };
        });
    };

    initRulesBtn();
});