let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHelth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

const weapons = [
    {
        name: "stick",
        power: 5,
    },
    {
        name: "dagger",
        power: 30
    },
    {
        name: "claw hammer",
        power: 50
    },
    {
        name: "sword",
        power: 100
    }
];

const monsters = [
    {
        name: "slime",
        level: 2,
        health: 15
    },
    {
        name: "fanged beast",
        level: 8,
        health: 60
    },
    {
        name: "dragon",
        level: 20,
        health: 300
    }
];

const locations = [
    {
        name: "town square",
        "button text": ["Go to store", "Go to cave", "Fight dragon"],
        "button functions": [goStore, goCave, fightDragon],
        text: "You are in the town square. You see i sign that says \"store.\""
    },
    {
        name: "store",
        "button text": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
        "button functions": [buyHealth, buyWeapon, goTown],
        text: "You enter the store."

    },
    {
        name: "cave",
        "button text": ["Fight slime", "Fight fanged beast", "Go to town square"],
        "button functions": [fightSlime, fightBeast, goTown],
        text: "You enter the cave. you see some monsters."
    },
    {
        name: "fight",
        "button text": ["Attack", "Dodge", "Run"],
        "button functions": [attack, dodge, goTown],
        text: "You are fighting a monster."
    },
    {
        name: "killMonster",
        "button text": ["Go to town square", "Go to town square", "Go to town square"],
        "button functions": [goTown, goTown, goTown],
        text: "The monster screams 'Arg!' as it dies. You gain xp and find gold."
    },
    {
        name: "loose",
        "button text": ["REPLAY?", "REPLAY", "REPLAY"],
        "button functions": [restart, restart, restart],
        text: "You died!"

    },
    {
         name: "win",
        "button text": ["REPLAY?", "REPLAY", "REPLAY"],
        "button functions": [restart, restart, restart],
        text: "You deafeted the dragon! You win the game!"
    }

]

//initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

function update(location) {
    monsterStats.style.display = "none";
    button1.innerText = location["button text"][0];
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];
    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];
    text.innerText = location.text;
}

function goTown() {
    update(locations[0]);
}

function goStore() {
    update(locations[1]);
}

function goCave() {
    update(locations[2]);
}

function buyHealth() {
    if (gold >= 10) {
        gold -= 10;
        health += 10; 
        goldText.innerText = gold;
        healthText.innerText = health;

    } else {
        text.innerText = "you do not have enough gold to buy health.";
    }
    
}

function buyWeapon() {
    if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
        gold -= 30;
        currentWeapon++;
        goldText.innerText = gold;
        let newWeapon = weapons[currentWeapon].name;
        text.innerText = "You now have a " + newWeapon + ".";
        inventory.push(newWeapon);
        text.innerText += " In your inventory you have: " + inventory;
        } else {
        text.innerText = "you do not have enough gold to buy a weapon.";
            }
        } else{
            text.innerText = "You already have the most powerfull weapon!";
            button2.innerText = "Sell weapon for 15 gold";
            button2.onclick = sellWeapon;
        }
}

function sellWeapon() {
    if (inventory.length > 1) {
        gold+=15
        goldText.innerText = gold;
        inventory.shift();
        text.innerText = "You sold a " + weapons [currentWeapon].name + ".";
        text.innerText += "In your inventory you have: " + inventory + " .";
    } else{
        text.innerText = "Don't sell your only weapon!";
    }
}

function fightSlime() {
    fighting = 0;
    goFight();
}

function fightBeast() {
    fighting = 1;
    goFight();
}

function fightDragon() {
    fighting = 2;
    goFight();

}

function goFight() {
    update(locations[3]);   
    monsterHelth = monsters[fighting].health;
    monsterStats.style.display = "block";
    monsterNameText.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterHelth;
}

function attack() {
    text.innerText = "The " + monsters[fighting].name + " attacks.";
    text.innerText += "You attack it with your " + weapons[currentWeapon].name + ".";
    health -= monsters[fighting].level;
    monsterHelth -= weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;;
    monsterHelth.innerText = health;
    healthText.innerText = health;
    if (health <= 0) {
        loose();
        } else if (monsterHelth <= 0) {
            fighting === 2 ? winGame() : defaetMonster();
        }
        
}

function dodge() {
    text.innerText = "You dogded the attack from "+ monsters[fighting].name + ".";
}

function defaetMonster() {
    update(locations[4]);
    gold += Math.floor(monsters[fighting].level * 6.7);
    goldText.innerText = gold;
    xp += monsters[fighting].level;
    xpText.innerText = xp;
    
}

function loose() {   
    update(locations[5]);
}

function winGame() {
    update(locations[6]);
    
}

function restart() {
    xp = 0;
    health = 100;
    gold = 50;
    currentWeapon = 0;
    inventory = ["stick"];
    goldText.innerText = gold;
    healthText.innerText = health;
    xpText.innerText = xp;
    goTown();
}