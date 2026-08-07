export default class Visitor {
    constructor(name) {
        this.name = name;
        this.locationIndex = 0; // เริ่มต้นอยู่ที่ Entrance (ช่องแรกสุด Index 0)
        this.symbol = "👱";
    }
    // [0, 1, 2, 3, 4]
    // ย้ายตำแหน่งไปทางซ้าย
    moveLeft() {
        if (this.locationIndex === 0) {
            return `${this.name} is already at the entrance.`;
        }
        this.locationIndex--;
        return `${this.name} walks to the left.`;
    }

    // ย้ายตำแหน่งไปทางขวา
    moveRight(maxIndex) {
        if (this.locationIndex === maxIndex) {
            return `${this.name} is already at the end of the zoo.`;
        }
        this.locationIndex++;
        return `${this.name} walks to the right.`;
    }
}
