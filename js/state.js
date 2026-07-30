const savedBattle = JSON.parse(localStorage.getItem('battle_state'));

export const gameState = {
    player: {
        name: localStorage.getItem('player_name') || '',
        characterId: localStorage.getItem('player_character_id') || '',
        wins: parseInt(localStorage.getItem('player_wins')) || 0,
        loses: parseInt(localStorage.getItem('player_loses')) || 0,
    },
    currentScreen: '',
    battle: savedBattle || {
        inProgress: false,
        enemyId: null,
        playerHP: 0,
        enemyHP: 0,
        round: 1,
        phase: 'combat',
        playerPosition: 0,
        enemyPosition: 4,
        selectedDefenseZones: [],
        selectedAttackZones: {},
        selectedWeapon: null,
        selectedMove: null,
        log: []
    }
};

export function saveState() {
    localStorage.setItem('player_name', gameState.player.name);
    localStorage.setItem('player_character_id', gameState.player.characterId);
    localStorage.setItem('player_wins', gameState.player.wins);
    localStorage.setItem('player_loses', gameState.player.loses);
    localStorage.setItem('battle_state', JSON.stringify(gameState.battle));
};