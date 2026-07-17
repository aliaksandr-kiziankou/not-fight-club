import { CHARACTERS } from '../characters.js';
import { gameState } from '../state.js';

export function renderRegistrationPage() {
    const container = document.getElementById('char-selection-list');
    container.innerHTML = '';

    let selectedId = gameState.player.characterId || CHARACTERS[0].id;
    gameState.player.characterId = selectedId;
    
    CHARACTERS.forEach(character => {
        const card = document.createElement('div');
        card.className = `character-card ${character.id === selectedId ? 'active' : ''}`;
        card.dataset.id = character.id;

        card.innerHTML = `
            <img src="${character.img}" alt="${character.name}" class="character-img">
            <h3>${character.name}</h3>
            <div class="character-preview-stats">
                <span>❤️ HP: <strong>${character.maxHP}</strong></span>
                <div class="weapons-list">
                    ${character.arsenal.map(weapon => `
                        <div class="weapon-item">
                            ⚔️ ${weapon.name}: <strong>${weapon.damage}</strong>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            document.querySelectorAll('.character-card').forEach(card => card.classList.remove('active'));
            card.classList.add('active');

            gameState.player.characterId = character.id;
        });

        container.appendChild(card);
    });
};