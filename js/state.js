export const gameState = {
    player: {
        name: localStorage.getItem('player_name') || '',
        characterId: localStorage.getItem('player_character_id') || '',
        wins: parseInt(localStorage.getItem('player_wins')) || 0,
        loses: parseInt(localStorage.getItem('player_loses')) || 0,
    },
    currentScreen: 'registration',
    battle: {
        inProgress: localStorage.getItem('battle_in_progress') === 'true',
    }
};

export function saveState() {
    localStorage.setItem('player_name', gameState.player.name);
    localStorage.setItem('player_character_id', gameState.player.characterId);
    localStorage.setItem('player_wins', gameState.player.wins);
    localStorage.setItem('player_loses', gameState.player.loses);
};