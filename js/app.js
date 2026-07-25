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

    const btnHome = document.getElementById('home-btn');
    btnHome.onclick = () => {
        showScreen('home-screen');
    };

    const btnCharacterSettings = document.getElementById('character-settings-btn');
    btnCharacterSettings.onclick = () => {
        showScreen('characters-screen');
    };

    const btnSettings = document.getElementById('settings-btn');
    btnSettings.onclick = () => {
        showScreen('settings-screen');
    };

    const navigation = document.querySelector('.navigation');

    if (gameState.currentScreen === 'registration-screen') {
        navigation.classList.add('hidden');
    };

    const registrationForm = document.getElementById('registration-form');
    const inputName = document.getElementById('player-name');

    if (registrationForm && inputName) {
        registrationForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const playerName = inputName.value.trim();

            if (playerName) {
                gameState.player.name = playerName;
                gameState.currentScreen = 'home-screen';
                saveState();

                showScreen('home-screen');
            } else {
                inputName.focus();
            };

            navigation.classList.remove('hidden');
        });
    };

    initRulesBtn();
});