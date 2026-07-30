import { CHARACTERS } from '../characters.js';
import { gameState, saveState } from '../state.js';

export function renderCharacterPage() {
    const container = document.getElementById('character-settings');

    if (!container) return;

    container.innerHTML = '';

    const isInBattle = gameState.battle.inProgress;

    const totalGames = gameState.player.wins + gameState.player.loses;
    const winRate = totalGames > 0 ? Math.round((gameState.player.wins / totalGames) * 100) : 0;

    const statsBlock = document.createElement('div');
    statsBlock.className = 'player-stats-block';

    const currentCharacter = CHARACTERS.find(character => character.id === gameState.player.characterId);

    statsBlock.innerHTML = `
        <h3>Статистика игрока ${gameState.player.name}</h3>
        <div class="stats-avatar">
            <img src="${currentCharacter.thumb}" alt="${currentCharacter.name} ${gameState.player.name}">
            <div class="stats-grid">
                <div class="stat-item">🏆 Побед: <strong>${gameState.player.wins}</strong></div>
                <div class="stat-item">💀 Поражений: <strong>${gameState.player.loses}</strong></div>
                <div class="stat-item">📊 Винрейт: <strong>${winRate}%</strong></div>
            </div>
        </div>
        ${isInBattle ? '<p class="battle-warning">⚠️ Идет бой! Выбор персонажей заблокирован до окончания сражения.</p>' : ''}
    `;

    container.appendChild(statsBlock);

    const charactersList = document.createElement('div');
    charactersList.className = 'player-change-list';

    if (isInBattle) {
        charactersList.innerHTML = `
            <h3>⚔️ Идёт бой!</h3>
            <p>Вы не можете сменить персонажа во время поединка. Зайдите попозже.</p>
        `;
    } else {
        
        const availableCharacters = CHARACTERS.filter(character => character.id !== gameState.player.characterId);

        const charactersTitle = document.createElement('h3');
        charactersTitle.textContent = 'Выберите нового бойца';
        container.appendChild(charactersTitle);

        availableCharacters.forEach(character => {
            const card = document.createElement('div');
            card.className = 'enemy-card';
            
            card.innerHTML = `
                <h3>${character.name}</h3>
                <img src="${character.thumb}" alt="${character.name}">
                <span>❤️ HP: <strong>${character.maxHP}</strong></span>
                <div class="weapons-list">
                    ${character.arsenal.map(weapon => `
                        <div class="weapon-item">
                        <span class="weapon text">⚔️ ${weapon.name}: урон <strong>${weapon.damage}</strong> (💥 <strong>${weapon.critDamage}</strong>); Дальность: <strong>${weapon.maxDistance}</strong></span>
                    </div>
                    `).join('')}
                </div>
                <span>Зоны атаки: <strong>${character.attackZonesCount}</strong></span>
                <span>Зоны защиты: <strong>${character.defenseZonesCount}</strong></span>
            `;

            card.addEventListener('click', () => {
                gameState.player.characterId = character.id;
                saveState();
                renderCharacterPage();
            });

            charactersList.appendChild(card);
        });

        container.appendChild(charactersList);
    };
};