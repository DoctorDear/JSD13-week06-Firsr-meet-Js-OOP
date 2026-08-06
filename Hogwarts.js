// สร้าง Class สำหรับ Object ของ Person
// ชื่อ, บ้าน, blood type

class Person {
  constructor(name, house, bloodType) {
    this.name = name;
    this.house = house;
    this.bloodType = bloodType;
  }

  introduce() {
    console.log(`ฉันชื่อ ${this.name} อยู่บ้าน ${this.house}`);
  }
}

// สร้าง sub class สำหรับ object ของ student
class Student extends Person {
  constructor(name, house, bloodType, year, Guardian) {
    super(name, house, bloodType);
    this.year = year;
    this.Guardian = Guardian;
  }

  spell() {
    console.log(`${this.name} ร่ายคาถา เอกซ์เปกโต พาโตรนุม`);
  }
}

// สร้าง instance ใหม่
const Harry = new Student("Harry", "Gryffindor", "Mixed", 1, "Deer");
const Ron = new Student("Ron", "Gryffindor", "Mixed", 1);

Harry.introduce();
Harry.spell();
console.log(Harry);

Ron.introduce();
Ron.spell();
console.log(Ron);
