import { renderRegistrationPage } from "./pages/registration.js";
import { renderHomePage } from "./pages/home.js";

export function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.add('hidden'));

    const activeScreen = document.getElementById(screenId);
    if (activeScreen) activeScreen.classList.remove('hidden');

    switch (screenId) {
        case 'registration-screen':
            renderRegistrationPage();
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
            renderBattlePage();
            break;
    };
};