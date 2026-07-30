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
            const modalWindow = document.createElement('div');
            modalWindow.className = 'overlay';

            modalWindow.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close">X</span>
                    <div class="modal-character__details">
                        <img src="${character.img}" alt="${character.name}" class="modal-character-img">
                        <div class="modal-info">
                            <h2>${character.name}</h2>
                            <p>${character.description}</p>
                            <span>❤️ HP: <strong>${character.maxHP}</strong></span>
                            <div class="weapons-list">
                                ${character.arsenal.map(weapon => `
                                    <div class="weapon-item">
                                        ⚔️ ${weapon.name}: урон <strong>${weapon.damage}</strong> (💥крит урон <strong>${weapon.critDamage}</strong>); Дальность: <strong>${weapon.maxDistance}</strong>
                                    </div>
                                `).join('')}
                            </div>
                            <span>Зоны атаки: <strong>${character.attackZonesCount}</strong></span>
                            <span>Зоны защиты: <strong>${character.defenseZonesCount}</strong></span>
                        </div>
                    </div>
                    <button class="modal-btn-choose">Выбрать этого красавца</button>
                </div>
            `;

            document.body.appendChild(modalWindow);

            const modalClose = modalWindow.querySelector('.modal-close');
            modalClose.addEventListener('click', () => {
                modalWindow.remove();
            });

            modalWindow.addEventListener('click', (event) => {
                if (event.target === modalWindow) {
                    modalWindow.remove();
                }
            });

            const modalBtn = modalWindow.querySelector('.modal-btn-choose');
            modalBtn.addEventListener('click', () => {
                document.querySelectorAll('.character-card').forEach(card => card.classList.remove('active'));
                card.classList.add('active');

                gameState.player.characterId = character.id;

                modalWindow.remove();
            });
        });

        container.appendChild(card);
    });
};