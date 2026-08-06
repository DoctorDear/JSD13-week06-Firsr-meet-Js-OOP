class Animal {
    constructor(name, species, symbol) {
        this.name = name;
        this.species = species;
        this.symbol = symbol;
    }
}

class Lion extends Animal {
    constructor(name) {
        super(name, "lion", "🦁");
    }
    makeSound() {
        return `${this.name} roars!`;
    }
}

class Elephant extends Animal {
    constructor(name) {
        super(name, "elephant", "🐘");
    }
    makeSound() {
        return `${this.name} trumpets!`;
    }
}

class Bird extends Animal {
    constructor(name) {
        super(name, "hornbill", "🦜");
    }
    makeSound() {
        return `${this.name} squawks!`;
    }
}

class Bear extends Animal {
    constructor(name) {
        super(name, "bear", "🐻");
    }
    makeSound() {
        return `${this.name} growls!`;
    }
}

class Visitor {
    constructor(name) {
        this.name = name;
        this.locationIndex = 3; // เริ่มต้นอยู่ที่ Entrance (ช่องแรกสุด Index 0)
        this.symbol = "👱";
    }

    // ย้ายตำแหน่งไปทางซ้าย
    moveLeft() {
        if (this.locationIndex === 0) {
            return `${this.name} is already at the entrance.`;
        }
        this.locationIndex--;
        return;
    }

    // ย้ายตำแหน่งไปทางขวา
    moveRight() {
        if (this.locationIndex === zooPath.length - 1) {
            return `is already at the end of the zoo.`;
        }
        this.locationIndex++;
        return `${this.name} walks to the right.`;
    }
}

const animals = [
    new Lion("Simbar"),
    new Elephant("Ella"),
    new Bird("Zazu"),
    new Bear("Baloo"),
];

const visitor = new Visitor("Neeti");

console.log("Zoo directory");
console.table(animals);
console.log("\n");

const zooPath = [
    {
        symbol: "🚪",
        name: "Entrance",
        description:
            "The main entrance to the zoo. The morning visitors are arriving.",
    },
    {
        symbol: animals[0].symbol,
        name: "Lion enclosure",
        animal: animals[0],
    },
    {
        symbol: "🌳",
        name: "Garden",
        description: "A quiet garden with large trees and shaded benches.",
    },
    {
        symbol: animals[1].symbol,
        name: "Elephant enclosure",
        animal: animals[1],
    },
    {
        symbol: animals[2].symbol,
        name: "Aviary",
        animal: animals[2],
    },
    {
        symbol: animals[3].symbol,
        name: "Bear habitat",
        animal: animals[3],
    },
    {
        symbol: "🍽️",
        name: "Food court",
        description: "The food court smells like popcorn and fresh fruit.",
    },
];

// ทำแถวโชว์สถานที่ สัตว์
const row1 = zooPath.map((location) => location.symbol).join(" — ");
console.log(row1);

// สร้างช่องว่างตามจำนวน items ใน map แล้วแทนด้วย emoji
// const pathwayRow = zooPath.map(() => "⬜");
// // pathwayRow[0] = "🧑";
// pathwayRow[visitor.locationIndex] = visitor.symbol;

// console.log(pathwayRow.join(" — "));

const pathwayRow = zooPath
    .map((item, index) =>
        index === visitor.locationIndex ? visitor.symbol : "⬜",
    )
    .join(" — ");
console.log(pathwayRow);
