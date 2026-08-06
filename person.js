// สร้าง class สำหรับ object ของ Person
// ชื่อ, อายุ

class Person {
  // constructor(parameter)
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // method
  introduce() {
    console.log(`${this.name} คือชะตาที่ไม่อาจเลี่ยงได้`);
  }
}

// สร้าง instance ใหม่สำหรับ Thanos
const Thanos = new Person("Thanos", 1000);
const Loki = new Person(`Loki`, 1050);

// เรียกใช้ method ของ instance
Thanos.introduce();
Loki.introduce();

// console.log(Thanos);
// console.log(Loki);

// const Leo = {
//     name: "Zimba",
//     species: "Lion"
// }

// console.log(Leo);
