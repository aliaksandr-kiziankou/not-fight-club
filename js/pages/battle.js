import { CHARACTERS } from "../characters.js";
import { gameState, saveState } from "../state.js";
import { showScreen } from "../ui.js";

const getPlayerTemplate = () => CHARACTERS.find(character => character.id === gameState.player.characterId);
const getEnemyTemplate = () => CHARACTERS.find(character => character.id === gameState.battle.enemyId);

const BODY_ZONES = [
    {id: 'head', name: 'Кабину'},
    {id: 'neck', name: 'Шею'},
    {id: 'torso', name: 'Тулово'},
    {id: 'belly', name: 'Пузо'},
    {id: 'legs', name: 'Ноги'},
];

export function initRound() {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();

    if (!player || !enemy) return;

    const roundMessage = `Раунд ${gameState.battle.round}`;
    const lastLog = gameState.battle.log ? gameState.battle.log[gameState.battle.log.length - 1] : null;

    if (lastLog !== roundMessage) {
        addLog(roundMessage);
    };

    renderLogs();

    if (gameState.battle.playerHP <= 0 || gameState.battle.enemyHP <= 0) return;

    const currentDistance = Math.abs(gameState.battle.enemyPosition - gameState.battle.playerPosition);
    const playerCanAttack = player.arsenal.some(weapon => weapon.maxDistance >= currentDistance);
    const enemyCanAttack = enemy.arsenal.some(weapon => weapon.maxDistance >= currentDistance);

    if (!playerCanAttack && !enemyCanAttack) {
        if (typeof addLog === 'function') {
            addLog(`⏳ Дистанция ${currentDistance}. Никто не достаёт до противника! Фаза атаки пропущена.`);
        };

        if (typeof switchPhase === 'function') {
            switchPhase('movement');

            renderMovementBlock();
            renderAvatars();
            return;
        };
    };

    renderBattlePage();
    switchPhase('combat');
};

export function renderBattlePage() {
    if (!gameState.battle.selectedAttackZones) {
        gameState.battle.selectedAttackZones = {};
    };

    if (!gameState.battle.selectedDefenseZones) {
        gameState.battle.selectedDefenseZones = [];
    };

    renderAvatars();
    renderMovementBlock();
    renderDefenseBlock();
    renderAttackBlock();

    if (typeof switchPhase === 'function') {
        switchPhase('combat');
    };

    /*if (typeof addLog === 'function') {
        addLog(`Раунд ${gameState.battle.round}`);
    };*/

    setupAttackBtn();
    checkCombatReady();
};

function setupAttackBtn() {
    const attackBtn = document.getElementById('attack-btn');
    if (attackBtn) {
        attackBtn.onclick = () => {
            handleAttack();

            if (gameState.battle.playerHP <= 0 || gameState.battle.enemyHP <= 0) {
                return;
            };

            if (typeof switchPhase === 'function') {
                switchPhase('movement');
            };
        };
    };
};

export function renderMovementBlock() {
    renderMap();

    const movementControlsContainer = document.getElementById('movement-btns');

    if (!movementControlsContainer) return;
    movementControlsContainer.innerHTML = '';

    const currentPosition = gameState.battle.playerPosition;

    const options = [
        {label: 'Назад', step: -1},
        {label: 'Стоять', step: 0},
        {label: 'Вперед', step: 1}
    ];

    options.forEach(option => {
        const targetPosition = currentPosition + option.step;
        const movementBtn = document.createElement('button');
        movementBtn.className = 'movement-btn';
        movementBtn.textContent = option.label;

        if (targetPosition < 0 || targetPosition > 4) {
            movementBtn.disabled = true;
        } else {
            movementBtn.addEventListener('click', () => {
                processMovementPhase(option.step);
            });
        };

        movementControlsContainer.appendChild(movementBtn);
    });
};

export function processMovementPhase(playerStep) {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();
    const currentPlayerPosition = gameState.battle.playerPosition;
    const currentEnemyPosition = gameState.battle.enemyPosition;

    let newPlayerPosition = gameState.battle.playerPosition + playerStep;
    let newEnemyPosition = getEnemyNewPosition();

    const fmt = {
        name: (text) => `<span class="log-name">${text}</span>`
    };

    if (newPlayerPosition === newEnemyPosition && playerStep !== 0) {
        newEnemyPosition = currentPlayerPosition;

        if (typeof addLog === 'function') {
            addLog(`🏃💥 Вы попытались занять одну клетку с противником! В результате потасовки вы заняли другую свободную соседнюю клетку.`);
        };

    } else if (newEnemyPosition === currentPlayerPosition && playerStep === 0) {
        newEnemyPosition = currentPlayerPosition;
        newPlayerPosition = currentEnemyPosition;

        /*if (typeof addLog === 'function') {
            addLog(`🔀 ${fmt.name(enemy.name)} проскочил сквозь вас! Вы поменялись местами.`);
        };*/
        
    } else if (typeof addLog === 'function') {
        const movementText = playerStep === 0
        ? `🏃 ${fmt.name(player.name + ' ' + gameState.player.name)} остался на месте`
        : `🏃 ${fmt.name(player.name + ' ' + gameState.player.name)} переместился на клетку ${newPlayerPosition}`;
        addLog(`${movementText}.`);
    };


    gameState.battle.playerPosition = newPlayerPosition;
    gameState.battle.enemyPosition = newEnemyPosition;

    gameState.battle.round++;
    /*gameState.battle.selectedAttackZones = {};
    gameState.battle.selectedDefenseZones = [];*/
    saveState();

    initRound();
};

function getEnemyNewPosition() {
    const enemy = getEnemyTemplate();
    const player = getPlayerTemplate();

    if (!enemy || !player) return gameState.battle.enemyPosition;

    const playerPosition = gameState.battle.playerPosition;
    const enemyPosition = gameState.battle.enemyPosition;
    const currentDistance = Math.abs(enemyPosition - playerPosition);

    const enemyMaxRange = Math.max(...enemy.arsenal.map(weapon => weapon.maxDistance));
    const playerMaxRange = Math.max(...player.arsenal.map(weapon => weapon.maxDistance));

    const fmt = {
        name: (text) => `<span class="log-name">${text}</span>`
    };

    let targetPosition = enemyPosition;

    const isRangedAdvantage = enemyMaxRange > playerMaxRange;
    const isInDangerZone = currentDistance <= playerMaxRange;

    if (isRangedAdvantage && isInDangerZone) {
        const stepAway = (playerPosition > enemyPosition) ? -1 : 1;
        const desiredPosition = enemyPosition + stepAway;

        if (desiredPosition >=0 && desiredPosition <=4) {
            targetPosition = desiredPosition;
            addLog(`🏃 ${fmt.name(enemy.name)} разорвал дистанцию и отступил на клетку ${targetPosition}`);
        } else if (currentDistance === 1) {
            const stepThrough = (playerPosition > enemyPosition) ? 1 : -1;
            targetPosition = enemyPosition + stepThrough;
            addLog(`🏃 ${fmt.name(enemy.name)} проскочил сквозь вас и занял клетку ${targetPosition}!`);
        };

    } else {
        if (currentDistance > enemyMaxRange) {
            const stepTowards = (playerPosition > enemyPosition) ? 1 : -1;
            targetPosition = enemyPosition + stepTowards;
            addLog(`🏃 ${fmt.name(enemy.name)} сократил дистанцию, переместившись на клетку ${targetPosition}`);
        };
    };

    if (targetPosition === enemyPosition) {
        addLog(`🏃 ${fmt.name(enemy.name)} остался на своей позиции.`);
        return enemyPosition;
    }

    return targetPosition;
};

function renderAvatars() {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();

    if (player) {
        document.getElementById('player-avatar').innerHTML = `<img src="${player.img}" alt="${player.name}">`;
    };

    if (enemy) {
        document.getElementById('enemy-avatar').innerHTML = `<img src="${enemy.img}" alt="${enemy.name}">`;
    };

    updateHpBars();
};

function updateHpBars() {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();

    if (player) {
        const playerHpPct = (gameState.battle.playerHP / player.maxHP) * 100;
        document.getElementById('player-hp-fill').style.width = `${playerHpPct}%`;
        document.getElementById('player-hp-text').textContent = `${gameState.battle.playerHP}/${player.maxHP} HP`;
    };

    if (enemy) {
        const enemyHpPct = (gameState.battle.enemyHP / enemy.maxHP) * 100;
        document.getElementById('enemy-hp-fill').style.width = `${enemyHpPct}%`;
        document.getElementById('enemy-hp-text').textContent = `${gameState.battle.enemyHP}/${enemy.maxHP} HP`;
    };
};

function renderMap() {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();
    const grid = document.getElementById('movement-grid');
    grid.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.dataset.index = i;

        if (player && i === gameState.battle.playerPosition) {
            cell.innerHTML = `<img src="${player.thumb}" alt="${player.name}">`;
        } else if (enemy && i === gameState.battle.enemyPosition) {
            cell.innerHTML = `<img src="${enemy.thumb}" alt="${enemy.name}">`;
        };

        grid.appendChild(cell);
    };
};

function renderDefenseBlock() {
    const player = getPlayerTemplate();
    const defenseZones = player.defenseZonesCount;

    if (!player || !defenseZones) return;

    if (!gameState.battle.selectedDefenseZones) {
        gameState.battle.selectedDefenseZones = [];
    };

    const defenseBlock = document.getElementById('defense-block-player');

    if (player.defenseZonesCount === 1) {
        defenseBlock.innerHTML = `Защищаем <br>1 зону`;
    } else {
        defenseBlock.innerHTML = `Защищаем <br>${player.defenseZonesCount} зоны`;
    }
    
    BODY_ZONES.forEach(zone => {
        const btn = document.createElement('button');
        btn.className = ('defense-btn');
        btn.textContent = zone.name;
        btn.dataset.zone = zone.id;

        if (gameState.battle.selectedDefenseZones.includes(zone.id)) {
            btn.classList.add('selected-red');
        };

        btn.addEventListener('click' , () => {
            if (!gameState.battle.selectedDefenseZones) {
                gameState.battle.selectedDefenseZones = [];
            };

            const index = gameState.battle.selectedDefenseZones.indexOf(zone.id);

            if (index > -1) {
                gameState.battle.selectedDefenseZones.splice(index, 1);
                btn.classList.remove('selected-red');
            } else if (gameState.battle.selectedDefenseZones.length < defenseZones) {
                gameState.battle.selectedDefenseZones.push(zone.id);
                btn.classList.add('selected-red');
            };

            checkCombatReady();
        });

        defenseBlock.appendChild(btn);
    });
};

function renderAttackBlock() {
    const player = getPlayerTemplate();
    const weaponsBlock = document.getElementById('battle-player-weapons');
    const attackZonesBlock = document.getElementById('battle-attack-zones');

    weaponsBlock.innerHTML = '';
    attackZonesBlock.innerHTML = '';

    if (!player || !player.arsenal) return;

    if (!gameState.battle.selectedAttackZones) {
        gameState.battle.selectedAttackZones = {};
    };

    const currentDistance = Math.abs(gameState.battle.enemyPosition - gameState.battle.playerPosition);

    player.arsenal.forEach(weapon => {
        const isOutOfRange = weapon.maxDistance < currentDistance;

        if (isOutOfRange && gameState.battle.selectedAttackZones[weapon.id]) {
            delete gameState.battle.selectedAttackZones[weapon.id]
        };
        
        const weaponInfo = document.createElement('div');
        weaponInfo.className = `weapon-info-item ${isOutOfRange ? 'out-of-range' : ''}`;
        const rangeStatus = isOutOfRange ? ' ❌' : ' 🎯';
        weaponInfo.innerHTML = `<span>⚔️ ${weapon.name}: урон <strong>${weapon.damage}</strong>; Дальность: <strong>${weapon.maxDistance}</strong></span>; ${rangeStatus}`;
        weaponsBlock.appendChild(weaponInfo);

        const zonesRow = document.createElement('div');
        zonesRow.className = 'weapon-zones-row';

        BODY_ZONES.forEach(zone => {
            const btnAttackZone = document.createElement('button');
            btnAttackZone.className = 'attack-zone-btn';
            btnAttackZone.textContent = zone.name;
            btnAttackZone.dataset.weaponId = weapon.id;
            btnAttackZone.dataset.zoneId = zone.id;

            if (isOutOfRange) {
                btnAttackZone.disabled = true;
                btnAttackZone.classList.add('disabled');
            } else {
                if (gameState.battle.selectedAttackZones[weapon.id] === zone.id) {
                    btnAttackZone.classList.add('selected-red');
                };

                btnAttackZone.addEventListener('click', () => {
                    const previousWeaponId = Object.keys(gameState.battle.selectedAttackZones).find(
                        weaponId => weaponId !== weapon.id && gameState.battle.selectedAttackZones[weaponId] === zone.id
                    );

                    if (previousWeaponId) {
                        delete gameState.battle.selectedAttackZones[previousWeaponId];
                    };
            
                    if (gameState.battle.selectedAttackZones[weapon.id] === zone.id) {
                        delete gameState.battle.selectedAttackZones[weapon.id]
                    } else {
                        gameState.battle.selectedAttackZones[weapon.id] = zone.id;
                    };

                    renderAttackBlock();
                    checkCombatReady();
                });
            };

            zonesRow.appendChild(btnAttackZone);
        });

        attackZonesBlock.appendChild(zonesRow);
    });
};

export function checkCombatReady() {
    const player = getPlayerTemplate();
    const attackBtn = document.getElementById('attack-btn');

    if (!attackBtn || !player) return;

    const defenseZonesRequired = player.defenseZonesCount;
    const isDefenseReady = gameState.battle.selectedDefenseZones.length === defenseZonesRequired;

    const currentDistance = Math.abs(gameState.battle.playerPosition - gameState.battle.enemyPosition);
    const availableWeapons = player.arsenal.filter(weapon => weapon.maxDistance >= currentDistance);
    const isAttackReady = availableWeapons.length > 0 ? availableWeapons.every(weapon => gameState.battle.selectedAttackZones[weapon.id]) : true;

    if (isDefenseReady && isAttackReady) {
        attackBtn.disabled = false;
        attackBtn.classList.add('active2');
    } else {
        attackBtn.disabled = true;
        attackBtn.classList.remove('active2');
    };
};

function handleAttack() {
    const player = getPlayerTemplate();
    const enemy = getEnemyTemplate();

    if (!player || !enemy) return;

    const fmt = {
        name: (text) => `<span class="log-name">${text}</span>`,
        weapon: (text) => `<span class="log-weapon">${text}</span>`,
        damage: (text) => `<span class="log-dmg-num">${text}</span>`,
        zone: (text) => `<span class="log-zone">${text}</span>`
    };

    const currentDistance = Math.abs(gameState.battle.playerPosition - gameState.battle.enemyPosition);
    const botDefenseZones = getRandomZones(BODY_ZONES, enemy.defenseZonesCount);

    const botAttacks = {};
    const botAvailableWeapons = enemy.arsenal.filter(weapon => weapon.maxDistance >= currentDistance);
    const botAvailableAttackZones = getRandomZones(BODY_ZONES, botAvailableWeapons.length);

    botAvailableWeapons.forEach((weapon, index) => {
        const randomZone = BODY_ZONES[Math.floor(Math.random() * BODY_ZONES.length)].id;
        botAttacks[weapon.id] = botAvailableAttackZones[index];
    });

    let totalPlayerDamage = 0;
    const playerAttacks = gameState.battle.selectedAttackZones;

    player.arsenal.forEach(weapon => {
        const targetZone = playerAttacks[weapon.id];

        if (targetZone && weapon.maxDistance >= currentDistance) {
            const zoneName = getZoneName(targetZone);
            const isCrit = Math.random() < 0.2;
            const isBlocked = botDefenseZones.includes(targetZone);

            if (isBlocked && isCrit) {
                const damage = weapon.critDamage;
                totalPlayerDamage += damage;

                if (typeof addLog === 'function') {
                    addLog(`⚔️ ${fmt.name(player.name + ' ' + gameState.player.name)} совершил 💥 КРИТИЧЕСКИЙ УДАР и ПРОБИЛ защиту ${fmt.name(enemy.name)}! Нанесено ${fmt.damage(damage)} урона в ${fmt.zone(zoneName)}!`);
                };
            } else if (isBlocked) {
                if (typeof addLog === 'function') {
                    addLog(`🛡️ ${fmt.name(enemy.name)} заблокировал удар от ${fmt.name(player.name + ' ' + gameState.player.name)} оружием ${fmt.weapon(weapon.name)} в ${fmt.zone(zoneName)}.`);
                };
            } else {
                const damage = isCrit ? weapon.critDamage : weapon.damage;
                totalPlayerDamage += damage;

                if (typeof addLog === 'function') {
                    const critText = isCrit ? ' совершив 💥 КРИТИЧЕСКИЙ УДАР' : '';
                    addLog(`⚔️ ${fmt.name(player.name + ' ' + gameState.player.name)} нанес ${fmt.damage(damage)} урона оружием ${fmt.weapon(weapon.name)} в ${fmt.zone(zoneName)}${critText} бойцу ${fmt.name(enemy.name)}!`);
                };
            };
        };
    });

    let totalBotDamage = 0;
    const playerDefenseZones = gameState.battle.selectedDefenseZones;

    enemy.arsenal.forEach(weapon => {
        const targetZone = botAttacks[weapon.id];

        if (targetZone && weapon.maxDistance >= currentDistance) {
            const zoneName = getZoneName(targetZone);
            const isCrit = Math.random() < 0.2;
            const isBlocked = playerDefenseZones.includes(targetZone);

            if (isBlocked && isCrit) {
                const damage = weapon.critDamage;
                totalPlayerDamage += damage;

                if (typeof addLog === 'function') {
                    addLog(`⚔️ ${fmt.name(enemy.name)} совершил 💥 КРИТИЧЕСКИЙ УДАР и ПРОБИЛ защиту ${fmt.name(player.name + ' ' + gameState.player.name)}! Нанесено ${fmt.damage(damage)} урона в ${fmt.zone(zoneName)}!`);
                };
            } else if (isBlocked) {
                if (typeof addLog === 'function') {
                    addLog(`🛡️ ${fmt.name(player.name + ' ' + gameState.player.name)} заблокировал удар бойца ${fmt.name(enemy.name)} оружием ${fmt.weapon(weapon.name)} в ${fmt.zone(zoneName)}.`);
                };
            } else {
                const damage = isCrit ? weapon.critDamage : weapon.damage;
                totalBotDamage += damage;

                if (typeof addLog === 'function') {
                    const critText = isCrit ? ' совершив 💥 КРИТИЧЕСКИЙ УДАР' : '';
                    addLog(`⚔️ ${fmt.name(enemy.name)} нанес ${fmt.name(player.name + ' ' + gameState.player.name)} ${fmt.damage(damage)} урона оружием ${fmt.weapon(weapon.name)} в ${fmt.zone(zoneName)}!${critText}`);
                };
            };
        };
    });

    gameState.battle.enemyHP = Math.max(0, gameState.battle.enemyHP - totalPlayerDamage);
    gameState.battle.playerHP = Math.max(0, gameState.battle.playerHP - totalBotDamage);

    updateHpBars();

    const playerDead = gameState.battle.playerHP <= 0;
    const enemyDead = gameState.battle.enemyHP <= 0;

    if (playerDead || enemyDead) {
        let result;

        if (playerDead && enemyDead) {
            if (typeof addLog === 'function') {
                addLog(`☠️ Обоюдный нокаут! Оба бойца рухнули на землю... Но вы успели нанести решающий удар первыми!`);
            }
            result = 'win';
        } else if (playerDead) {
            if (typeof addLog === 'function') {
                addLog(`💀 Вы повержены...`);
            };
            result = 'loose';
        } else {
            if (typeof addLog === 'function') {
                addLog(`🏆 Вы одержали чистую победу!`);
            };
            result = 'win';
        };

        finishBattle(result);
        return;
    };
};

function getRandomZones(zones, count) {
    const shuffled = [...zones].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map(zones => zones.id);
};

function getZoneName(zoneId) {
    return BODY_ZONES.find(zone => zone.id === zoneId)?.name || zoneId;
};

export function addLog(text) {
    if (!text) return;

    if (!gameState.battle.log) {
        gameState.battle.log = [];
    };

    gameState.battle.log.push(text);
    saveState();

    appendLogToDOM(text);
};

function appendLogToDOM(text) {
    const logContainer = document.getElementById('battle-log');
    if (!logContainer) return;

    if (text === undefined || text === null) return;

    const message = String(text);

    const logItem = document.createElement('div');
    logItem.className = 'log-item';

    if (message.includes('КРИТИЧЕСКИЙ')) {
        logItem.classList.add('log-crit');
    } else if (message.includes('заблокировал')) {
        logItem.classList.add('log-block');
    } else if (message.includes('нанес вам')) {
        logItem.classList.add('log-damage');
    } else if (message.includes('Раунд')) {
        logItem.classList.add('log-round');
    }

    logItem.innerHTML = message;
    logContainer.appendChild(logItem);
    logContainer.scrollTop = logContainer.scrollHeight;
};

export function renderLogs() {
    const logContainer = document.getElementById('battle-log');
    if (!logContainer) return;

    logContainer.innerHTML = '';

    if (gameState.battle.log && gameState.battle.log.length > 0) {
        gameState.battle.log.forEach(log => appendLogToDOM(log));
    };
};

export function switchPhase(phase) {
    gameState.battle.phase = phase;

    const movementBtns = document.getElementById('movement-btns');
    const attackBtn = document.getElementById('attack-btn');

    if (phase === 'combat') {
        if (movementBtns) movementBtns.style.display = 'none';
        if (attackBtn) attackBtn.style.display = 'block';
    } else if (phase === 'movement') {
        if (movementBtns) movementBtns.style.display = 'block';
        if (attackBtn) attackBtn.style.display = 'none';
    } else if (phase === 'gameover') {
        if (movementBtns) movementBtns.style.display = 'none';
        if (attackBtn) attackBtn.style.display = 'none';
    }

    saveState();
};

export function finishBattle(result) {
    switchPhase('gameover');

    const isWin = result === 'win';

    if (isWin) {
        gameState.player.wins += 1;
    } else {
        gameState.player.loses += 1;
    };



    const oldEndScreen = document.getElementById('end-screen');

    if (oldEndScreen) oldEndScreen.remove();

    const endScreen = document.createElement('div');
    endScreen.id = 'end-screen';
    endScreen.className = 'end-screen';

    endScreen.innerHTML = `
        <div class="end-screen-content ${result}">
            <h2>${isWin ? '🏆 ПОБЕДА!' : '💀 ПОРАЖЕНИЕ!'}</h2>
            <p>${isWin ? 'Вы успешно одолели противника!' : 'Ваш герой пал в бою...'}</p>
            <button id="restart-battle-btn" class="btn-primary">В главное меню</button>
        </div>
    `;

    document.body.appendChild(endScreen);

    document.getElementById('restart-battle-btn').onclick = () => {
        endScreen.remove();

        gameState.battle = {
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
        };

        saveState();

        if (typeof showScreen === 'function') {
            showScreen('home-screen');
        };
    };
};