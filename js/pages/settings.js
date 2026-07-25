import { gameState, saveState } from "../state.js";
import { showScreen } from "../ui.js";

export function renderSettingsPage() {
    const nameInput = document.getElementById('player-name-settings');
    const saveBtn = document.getElementById('save-name-btn');

    if (!nameInput || !saveBtn) return;

    nameInput.value = gameState.player.name || '';

    saveBtn.onclick = () => {
        const newName = nameInput.value.trim();
        if (newName) {
            gameState.player.name = newName;
            saveState();
            alert(`Имя успешно изменено на: ${newName}`);

            if (typeof showScreen === 'function') {
                showScreen('home-screen');
            };
        };
    };
};