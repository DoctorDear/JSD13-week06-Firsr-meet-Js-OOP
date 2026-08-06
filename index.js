// สร้าง class
// the Class template/blueprint/prototype (Encapsulation)
class Animal {
    // property
    constructor(name, species){
        this.name = name;
        this.species = species;
        this.hunger = 50;
    }

    makeSound(){
        console.log(`${this.name} make a sound ...`)
    }

    eat() {
        this.hunger = this.hunger - 10;
        console.log(`${this.name} the ${this.species} ate. Hunger level is now ${this.hunger}.`);
    }
}

//Object Instance
const leo = new Animal("Leo", "Lion") // leo คือ Instance

// console.log(leo)
// console.log(leo.hunger)
// leo.eat();
// console.log(leo.hunger)

// specialized classes (Inheritance )
class Mammal extends Animal {
    constructor(name, species, furColor) {
        super(name, species);
        this.furColor = furColor;
    }

    groom() {
        console.log(`${this. name} is brushing their ${this. furColor} fur.` ) ;
    }
}

class Birds extends Animal {
    constructor(name, species, wingspan) {
        super(name, species);
        this.wingspan = wingspan;
    }

    // this is an example of Polymorphism; overide the parent's method
    makeSound() {
        console.log(`${this.name} chirps: Tweet! Tweet!`);
    }
}

const zazu = new Birds("Zazu", "Hornbill", "2 feet");
const baloo = new Mammal("Baloo", "Bear", "Brown");

// =================== 📖 นิทานในสวนสัตว์ด้วย Code ===================

console.log("\n--- 🦁 เรื่องราวของ Leo ---");
console.log(`Leo ตื่นนอนขึ้นมา มีความหิวระดับ: ${leo.hunger}`);

console.log("\n--- 🐻 เรื่องราวของ Baloo ---");
console.log(`Baloo เป็นหมีขนสี ${baloo.furColor}`);
console.log("Baloo รู้สึกคันตัว เลยแปรงขนตัวเอง:");
baloo.groom();
console.log("Baloo หิวข้าวเหมือนกัน เลยกินอาหาร:");
baloo.eat();
console.log(`Baloo กินเสร็จแล้ว! (ความหิวเหลือ: ${baloo.hunger})`);

console.log("\n--- 🐦 เรื่องราวของ Zazu ---");
console.log(`Zazu เป็นนกสายพันธุ์ ${zazu.species} ปีกกว้าง ${zazu.wingspan}`);
console.log("Zazu ส่งเสียงร้องทักทาย (Polymorphism):");
zazu.makeSound();

console.log("\nLeo ส่งเสียงคำรามตอบกลับ (Animal Sound):");
leo.makeSound();

console.log(baloo.hunger)