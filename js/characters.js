export const CHARACTERS = [
    {
        id: 'hobo',
        name: 'Бомж с пакетом',
        img: 'assets/characters/main/hobo-paket.png',
        thumb: 'assets/characters/thumb/hobo-thumb.png',
        maxHP: 120,
        attackZonesCount: 2,
        defenseZonesCount: 1,
        description: 'У данного персонажа 2 зоны атаки (удар зловонным пакетом и удар ногой в дырявом ботинке). Но только 1 зона для защиты. Всё потому что одна рука занята "смердельным" оружием. Критический урон в виде удара твёрдым содержимым пакета (видимо с этой стороны оказались стеклянные бутылки).',

        arsenal: [
            {
                id: 'bag',
                name: 'Вонючий пакет',
                minDistance: 1,
                maxDistance: 2,
                damage: 10,
                critDamage: 18,
            },
            {
                id: 'shoe',
                name: 'Дырявый ботинок',
                minDistance: 1,
                maxDistance: 1,
                damage: 20,
                critDamage: 30,
            }
        ]
    },
    {
        id: 'litrovich',
        name: 'Литрович',
        img: 'assets/characters/main/litrovich.png',
        thumb: 'assets/characters/thumb/litrovich-thumb.png',
        maxHP: 160,
        attackZonesCount: 1,
        defenseZonesCount: 2,
        description: 'Литрович (Петрович на самом деле) просто шёл со смены, чего вы к ниму прикопались? Это вы зря конечно, ему задерживают получку и он очень злой. Дерется бутылкой, которая в любой момент может разбиться и стать "розочкой" с неплохим таким крит дамагом. Опасен только в ближем бою.',

        arsenal: [
            {
                id: 'bottle',
                name: 'Бутылка',
                minDistance: 1,
                maxDistance: 1,
                damage: 15,
                critDamage: 30,
            }
        ]
    },
    {
        id: 'mag',
        name: 'Бездомный Заклинатель',
        img: 'assets/characters/main/mag.png',
        thumb: 'assets/characters/thumb/mag-thumb.png',
        maxHP: 110,
        attackZonesCount: 1,
        defenseZonesCount: 3,
        description: 'Добро пожаловать в его мусорное царство, извольте получить в кабину свежей порцией уличной магии. Со старта может пулять в противника заклинаниями, но довольно слаб здоровьем.',

        arsenal: [
            {
                id: 'stick',
                name: 'Посох Бедности',
                minDistance: 1,
                maxDistance: 4,
                damage: 15,
                critDamage: 22,
            }
        ]
    },
    {
        id: 'drug-dilla',
        name: 'Слепой Аптекарь',
        img: 'assets/characters/main/drug-dilla.png',
        thumb: 'assets/characters/thumb/drug-dilla-thumb.png',
        maxHP: 120,
        attackZonesCount: 2,
        defenseZonesCount: 2,
        description: 'Как-то раз перепутал баночки и закапал себе глаза боярышником. Собственно кроме "бояры" у него никогда ничего и не было, на что он рассчитывал? С тех пор сдиким воем метает склянки во всех, кто попадётся ему на пути. Иногда среди всех его фунфырей попадаются наполненные особой гадостью внутри, который наносят очень сильный дамаг противнику.',

        arsenal: [
            {
                id: 'bottles',
                name: 'Фунфырики',
                minDistance: 1,
                maxDistance: 4,
                damage: 10,
                critDamage: 30,
            },
            /*{
                id: '',
                name: 'Банка с серной кислотой',
                minDistance: 1,
                maxDistance: 1,
                damage: 30,
            }*/
        ]
    },
    {
        id: 'gas-tank',
        name: 'Газовый Гигант',
        img: 'assets/characters/main/tank.png',
        thumb: 'assets/characters/thumb/tank-thumb.png',
        maxHP: 180,
        attackZonesCount: 2,
        defenseZonesCount: 2,
        description: 'Ну тут всё понятно... К сожалению это не планета, хотя по размерам и не скажешь. Огромное скопление удушливого газа, которое будет старться подобраться к вам как можно ближе, ведь при расстоянии 1 его запах наносит противнику 8 единиц урона и спасу от него нет. Так что советую соблюдать дистанцию, как в 2020...',

        arsenal: [
            {
                id: 'fist',
                name: 'Кулак Бессилия',
                minDistance: 1,
                maxDistance: 1,
                damage: 12,
                critDamage: 20,
            },
            {
                id: 'dust',
                name: 'Отравляющие Газы',
                minDistance: 1,
                maxDistance: 1,
                damage: 8,
                critDamage: 14,
            }
        ]
    },
    {
        id: 'assassin',
        name: 'Борис Бритва',
        img: 'assets/characters/main/assassin.png',
        thumb: 'assets/characters/thumb/assassin-thumb.png',
        maxHP: 140,
        attackZonesCount: 2,
        defenseZonesCount: 1,
        description: 'Пожалуй самый кровожадный, суровый и хренпопадёшный персонаж. Орудует жравой бритвой на ура и увиливает от ударов так, короче хрен попадёшь, это же Борис Бритва.',

        arsenal: [
            {
                id: 'blade',
                name: 'Ржавая Бритва',
                minDistance: 1,
                maxDistance: 1,
                damage: 25,
                critDamage: 35,
            },
            {
                id: 'fist',
                name: 'Ржавый Удар',
                minDistance: 1,
                maxDistance: 1,
                damage: 15,
                critDamage: 20
            }
        ]
    },
];