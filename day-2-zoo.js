import { createInterface } from "node:readline";
// 📥 Import โมดูลต่างๆ เข้ามาใช้งาน
import Visitor from "./src/models/visitor.js";
import Animal, { Lion, Elephant, Bird, Bear } from "./src/models/animal.js";
import createZooPath, { zooName } from "./src/models/zoo.js";
import { fetchAnimalFromNinja } from "./src/first-meet-fetch/api.js";

// 🚀 สร้างวัตถุและข้อมูล (State)
const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
});

const visitor = new Visitor("Neeti");

const animals = [
    new Lion("Simbar"),
    new Elephant("Ella"),
    new Bird("Zazu"),
    new Bear("Baloo"),
];

const zooPath = createZooPath(animals);

// 🛠️ ฟังก์ชันช่วยเหลือ (Helper Functions)
function showZooDirectory() {
    console.log("Zoo directory");

    const formattedAnimals = animals.map((a) => ({
        name: a.name,
        species: a.species,
        symbol: a.symbol,
        scientificName: a.scientificName || "N/A",
        habitat: a.habitat || "N/A",
    }));
    console.table(formattedAnimals);
    console.log("\n");
}

function displayZoo() {
    console.log("");
    const bannerRow = [`=== ${zooName} ===`];
    const placesRow = zooPath.map((location) => location.symbol).join(" — ");
    const pathwayRow = zooPath
        .map((item, index) =>
            index === visitor.locationIndex ? visitor.symbol : "⬜",
        )
        .join(" — ");
    console.log(bannerRow.join(""));
    console.log(placesRow);
    console.log(pathwayRow);
    console.log("─".repeat(40));
}

function inspectLocation() {
    const location = zooPath[visitor.locationIndex];
    console.log("\n----------------------------------------");
    console.log(`\nYou are at: ${location.name}`);
    if (location.description) {
        console.log(location.description);
    }
    if (location.animal) {
        console.log(`${location.animal.name} is a ${location.animal.species}`);
        // console.log(location.animal.makeSound());

        // ถ้าเป็นสัตว์คลาสเดิมที่มี makeSound() ให้ส่งเสียงร้อง
        if (typeof location.animal.makeSound === "function") {
            console.log(location.animal.makeSound());
        }

        // 📖 ถ้ามีข้อมูลจาก API ให้แสดงผลเพิ่ม!
        if (location.animal.scientificName) {
            console.log(
                `📖 Scientific Name: ${location.animal.scientificName}`,
            );
        }
        if (location.animal.habitat) {
            console.log(`🌿 Habitat: ${location.animal.habitat}`);
        }
    }
}

function prepareAnimalFood() {
    return new Promise((resolve) => {
        console.log("\nThe zookeeper is preparing the animal feed...");
        setTimeout(() => {
            console.log("The animal feed is ready.");
            resolve();
        }, 2000);
    });
}

function handleCommand(command) {
    switch (command) {
        case "l":
            console.log(visitor.moveLeft());
            break;
        case "r":
            console.log(visitor.moveRight(zooPath.length - 1));
            break;
        case "i":
            inspectLocation();
            break;
        case "d":
            showZooDirectory();
            break;
        case "a":
            addAnimalFromApi();
            break;
        default:
            console.log("Please enter l, r, i, d, or q");
            break;
    }
}

function askForCommand() {
    rl.question(
        "\n[l] Left | [r] Right | [i] Inspect | [a] Add Animal | [d] Directory | [q] Quit\n> ",
        (answer) => {
            const command = answer.trim().toLowerCase();
            if (command === "q") {
                console.log("\nThank you for visiting the JS Terminal Zoo.");
                rl.close();
                return;
            }
            if (command === "a") {
                addAnimalFromApi();
                return;
            }
            handleCommand(command);
            displayZoo();
            askForCommand();
        },
    );
}

async function addAnimalFromApi() {
    rl.question(
        "\nEnter animal species to add (e.g., panda, cheetah, wolf): ",
        async (species) => {
            console.log(`🔍 Searching for "${species}" data from Ninja API...`);
            // ดึง data จาก api
            const info = await fetchAnimalFromNinja(species.trimEnd());

            if (!info) {
                console.log(`❌ Animal not found.`);
                askForCommand();
                return;
            }

            // ให้ API เติมข้อมูลให้เองอัตโนมัติ!
            const newAnimal = new Animal(info.name, species, "🐾");
            newAnimal.scientificName = info.taxonomy?.scientific_name;
            newAnimal.habitat = info.characteristics?.habitat;

            // ใส่ animal เข้า zoo
            animals.push(newAnimal);
            zooPath.splice(zooPath.length - 1, 0, {
                symbol: "🐾",
                name: `${info.name} enclosure`,
                animal: newAnimal,
            });
            console.log(
                `🎉 Successfully added ${info.name} (${info.taxonomy?.scientific_name}) to the zoo!`,
            );
            displayZoo();
            askForCommand();
        },
    );
}

// 🎯 เริ่มต้นรันโปรแกรม
console.log(`Welcome to the ${zooName} Explorer.`);
showZooDirectory();
displayZoo();
inspectLocation();
await prepareAnimalFood();
askForCommand();
