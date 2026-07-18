import { gameState } from '../state.js';
import { showScreen } from '../ui.js';
import { CHARACTERS } from '../characters.js';

export function renderHomePage() {
    const homeScreen = document.getElementById('home-screen');
    const versusMenu = document.getElementById('versus-menu');
    const title = document.querySelector('.home-title');
    const fightBtn = document.getElementById('fight-btn');

    if (gameState.battle.inProgress) {
        title.textContent = 'ДОДЕРИТЕС!';
        versusMenu.innerHTML = '';
        fightBtn.textContent = 'Ладно, додерус';

        fightBtn.onclick = () => {
            showScreen('battle-screen')
        };
    } else {
        title.textContent = 'Выберите своего противника';
        fightBtn.textContent = 'В бой!';
        fightBtn.disabled = true;

        const playerCharacter = CHARACTERS.find(character => character.id === gameState.player.characterId);
        const enemyCharacters = CHARACTERS.filter(character => character.id !== playerCharacter.id);

        renderVersusMenu(versusMenu, playerCharacter, enemyCharacters, gameState, fightBtn);
    };
};

function renderVersusMenu(container, player, enemies, gameState, fightBtn) {
    container.innerHTML = '';

    const playerSide = document.createElement('div');
    playerSide.className = 'player-side';
    playerSide.innerHTML = `
        <h3>${player.name} ${gameState.player.name}</h3>
        <img src="${player.thumb}" alt="${player.name}">
        <span>❤️ HP: <strong>${player.maxHP}</strong></span>
        <div class="weapons-list">
            ${player.arsenal.map(weapon => `
                <div class="weapon-item">
                    <span class="weapon text"> ⚔️ ${weapon.name}: урон <strong>${weapon.damage}</strong>; Дальность: <strong>${weapon.maxDistance}</strong></span>
                </div>
            `).join('')}
        </div>
        <span>Зоны атаки: <strong>${player.attackZonesCount}</strong></span>
        <span>Зоны защиты: <strong>${player.defenseZonesCount}</strong></span>
    `;

    const divider = document.createElement('div');
    divider.className = 'home-divider';
    divider.textContent = 'VS';

    const enemySide = document.createElement('div');
    enemySide.className = 'enemy-side';

    enemies.forEach(enemy => {
        const enemyCard = document.createElement('div');
        enemyCard.className = 'enemy-card';
        enemyCard.innerHTML = `
            <h3>${enemy.name}</h3>
            <img src="${enemy.thumb}" alt="${enemy.name}">
            <span>❤️ HP: <strong>${enemy.maxHP}</strong></span>
            <div class="weapons-list">
                ${enemy.arsenal.map(weapon => `
                    <div class="weapon-item">
                    <span class="weapon text">⚔️ ${weapon.name}: урон <strong>${weapon.damage}</strong>; Дальность: <strong>${weapon.maxDistance}</strong></span>
                </div>
                `).join('')}
            </div>
            <span>Зоны атаки: <strong>${enemy.attackZonesCount}</strong></span>
            <span>Зоны защиты: <strong>${enemy.defenseZonesCount}</strong></span>
        `;

        enemyCard.addEventListener('click', () => {
            enemySide.querySelectorAll('.enemy-card').forEach(card => card.classList.remove('active'));
            enemyCard.classList.add('active');

            gameState.enemy = {
                characterId: enemy.id,
                currentHP: enemy.maxHP
            };

            fightBtn.disabled = false;
        });

        enemySide.appendChild(enemyCard);
    });

    container.appendChild(playerSide);
    container.appendChild(divider);
    container.appendChild(enemySide);

    fightBtn.onclick = () => {
        if (!gameState.enemy?.characterId) return;

        gameState.battle.inProgress = true;
        localStorage.setItem('battle_in_progress', 'true');
        localStorage.setItem('current_battle', JSON.stringify({
            playerChoice: gameState.player.characterId,
            enemyChoice: gameState.enemy.characterId,
            status: 'in_progress'
        }));

        showScreen('battle-screen')
    };
};