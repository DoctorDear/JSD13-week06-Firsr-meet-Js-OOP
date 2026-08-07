export default class Animal {
    constructor(name, species, symbol) {
        this.name = name;
        this.species = species;
        this.symbol = symbol;
    }
}

export class Lion extends Animal {
    constructor(name) {
        super(name, "lion", "🦁");
    }
    makeSound() {
        return `${this.name} roars!`;
    }
}

export class Elephant extends Animal {
    constructor(name) {
        super(name, "elephant", "🐘");
    }
    makeSound() {
        return `${this.name} trumpets!`;
    }
}

export class Bird extends Animal {
    constructor(name) {
        super(name, "hornbill", "🐦");
    }
    makeSound() {
        return `${this.name} squawks!`;
    }
}

export class Bear extends Animal {
    constructor(name) {
        super(name, "bear", "🐻");
    }
    makeSound() {
        return `${this.name} growls!`;
    }
}
