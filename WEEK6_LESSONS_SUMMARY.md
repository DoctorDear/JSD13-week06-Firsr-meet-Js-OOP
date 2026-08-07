# 📘 คู่มือสรุปบทเรียน: จาก OOP สู่การเชื่อมต่อ Fetch API ในระบบ Zoo (Week 6)

เอกสารฉบับนี้สรุปขั้นตอนการคิด การวางแผน การลงมือพัฒนา ทฤษฎีเรื่อง **API, Fetch, Async/Await** และเกร็ดการแก้ Bug ในโปรแกรม **Terminal Zoo** ร่วมกับ **Ninja API Animals** เพื่อเป็นวิทยาทานและการเรียนรู้ร่วมกัน

---

## 📌 1. ที่มาและความต้องการ (Background & Goals)

- **โจทย์เดิม**: มีระบบ Zoo ใน Terminal ที่เขียนด้วย **OOP (Object-Oriented Programming)** ใน JavaScript โดยมีคลาสสัตว์หลัก เช่น `Animal`, `Lion`, `Elephant`, `Visitor` และแผนผังสวนสัตว์ `zooPath`
- **เป้าหมายใหม่**:
  1. ดึงข้อมูลจริงบนอินเทอร์เน็ตผ่าน **Fetch API** จาก [API Ninjas Animals](https://api-ninjas.com/api/animals)
  2. ทำให้ระบบรองรับการ **เพิ่มสัตว์ใหม่แบบ Dynamic (API Auto-Fill)** โดยผู้ใช้พิมพ์แค่ชื่อสัตว์คำเดียว แล้วระบบจะดึงข้อมูลจริง เช่น ชื่อวิทยาศาสตร์ (`scientific_name`) และถิ่นที่อยู่ (`habitat`) มาเติมให้อัตโนมัติ โดยไม่ต้อง Hardcode เขียน Class สัตว์ใหม่ทีละตัว

---

## 🌐 2. เจาะลึกทฤษฎี: API, Fetch() และ Async/Await (Core Concepts)

### 📮 2.1 API คืออะไร? (Application Programming Interface)
* **เปรียบเสมือน**: "เด็กเสิร์ฟในร้านอาหาร" หรือ "บุรุษไปรษณีย์"
* **หน้าที่**: เป็นตัวกลางเชื่อมระหว่างโปรแกรมของเรา (Frontend/CLI) กับเซิร์ฟเวอร์ภายนอก (Ninja API)
* เวลาเราอยากได้ข้อมูลสัตว์ เราส่งชื่อสายพันธุ์ไปบอก API แล้ว API จะวิ่งไปหยิบข้อมูลจาก Database บน Cloud มาส่งคืนให้เราในรูปแบบข้อความ **JSON**

---

### 📡 2.2 `fetch()` และการทำงานของ HTTP Request
* **`fetch(url, options)`**: ฟังก์ชันมาตรฐานของ JavaScript สำหรับส่งคำร้องขอ (HTTP Request) ไปยัง URL บนอินเทอร์เน็ต
* **Header & API Key**: บาง API (รวมถึง Ninja API) ต้องมีการยืนยันตัวตนว่าผู้ใช้งานมีสิทธิ์ดึงข้อมูลไหม เราจึงต้องแนบ **`X-Api-Key`** ไปในส่วน `headers`:
```javascript
const res = await fetch("https://api.api-ninjas.com/v1/animals?name=panda", {
    headers: { "X-Api-Key": apiKey } // ส่งรหัสผ่านแนบไปกับ Header
});
```
* **`res.json()`**: แปลงข้อมูลที่ได้จากอินเทอร์เน็ต (ซึ่งส่งมาเป็นข้อความแบบ JSON) ให้กลายเป็น Object ใน JavaScript เพื่อให้เรานำไปใช้งานต่อได้ เช่น `info.taxonomy.scientific_name`

---

### ⏳ 2.3 Synchronous vs Asynchronous & Async/Await
* **Synchronous (ทำงานตามลำดับแบบต่อคิว)**:
  - โค้ดทำงานบรรทัดที่ 1 -> 2 -> 3 ตามลำดับ 
  - หากบรรทัดไหนใช้เวลานาน (เช่น การไปดึงข้อมูลจากอินเทอร์เน็ต) โปรแกรมจะ **"ค้าง" (Block)** จนกว่าบรรทัดนั้นจะทำเสร็จ
* **Asynchronous (ทำงานแบบไม่ต้องค้างรอ)**:
  - สั่งให้ไปดึงข้อมูลใน Background แล้วให้โปรแกรมทำงานจุดอื่นต่อไปได้เลย ไม่ต้องนั่งค้างรอ
* **`async` / `await` คืออะไร?**:
  - **`async`**: แปะไว้หน้าฟังก์ชัน เพื่อบอกว่าข้างในฟังก์ชันนี้จะมีงาน Asynchronous (งานที่ต้องรอ)
  - **`await`**: แปะไว้หน้าคำสั่งดึงข้อมูล (เช่น `fetch`) สั่งให้โปรแกรม "หยุดรอผลลัพธ์จากอินเทอร์เน็ต" เฉพาะในฟังก์ชันนี้ ก่อนจะทำบรรทัดถัดไป ทำให้เขียนโค้ด Asynchronous ได้ง่าย สบายตา อ่านง่ายเหมือนโค้ดปกติทั่วไป

---

## 🧭 3. กระบวนการวางแผนและออกแบบสถาปัตยกรรม (Design Principles)

### 💡 หลักการที่ 1: แยกหน้าที่ของไฟล์ (Separation of Concerns)
- **`src/first-meet-fetch/api.js`**: ทำหน้าที่เป็น **API Client** มีหน้าที่เดียวคือวิ่งไปดึงข้อมูลจาก Ninja API แล้วส่งข้อมูลกลับมา
- **`day-2-zoo.js`**: ทำหน้าที่เป็น **Main Controller & CLI App** จัดการ Input/Output จากผู้ใช้ และจัดการข้อมูลในสวนสัตว์

### 💡 หลักการที่ 2: เปลี่ยนจาก Hardcode เป็น Dynamic Auto-Fill
- **เดิม**: ต้องเขียน `class Tiger extends Animal`, `class Penguin extends Animal` ทุกครั้งที่อยากได้สัตว์ใหม่
- **ใหม่**: ใช้ **Class แม่ (`Animal`)** ตัวเดียว แล้วเมื่อผู้ใช้พิมพ์ชื่อสัตว์ เช่น `"panda"` ให้เอาคำว่า `"panda"` ไปดึงข้อมูลจาก API แล้วนำชื่อวิทยาศาสตร์ (`scientific_name`) และถิ่นที่อยู่ (`habitat`) มาเติมใส่ในวัตถุสัตว์นั้นทันที

---

## 🛠️ 4. สรุปโค้ดและวิธีพัฒนา (Step-by-Step Implementation)

### Step 1: สร้างฟังก์ชันดึงข้อมูลใน `src/first-meet-fetch/api.js`
```javascript
import "dotenv/config";

export async function fetchAnimalFromNinja(species) {
    try {
        const apiKey = process.env.NINJA_API_KEY;
        const responseData = await fetch(
            `https://api.api-ninjas.com/v1/animals?name=${species}`,
            {
                headers: { "X-Api-Key": apiKey },
            }
        );
        const animalsData = await responseData.json();
        return animalsData[0]; // คืนค่าสัตว์ตัวแรกที่พบจาก API
    } catch (error) {
        console.error("Fetch Error:", error.message);
        return null;
    }
}
```

---

### Step 2: อธิบายโค้ด `addAnimalFromApi()` ใน `day-2-zoo.js` แบบบรรทัดต่อบรรทัด (Line-by-Line Breakdown)

```javascript
137: async function addAnimalFromApi() {
```
> **`async`**: ประกาศฟังก์ชันแบบรอข้อมูล เพื่อให้ใช้ `await` ข้างในได้

```javascript
138:     rl.question(
139:         "\nEnter animal species to add (e.g., panda, cheetah, wolf): ",
140:         async (species) => {
```
> **`rl.question`**: หยุดรอรับข้อความที่ผู้ใช้พิมพ์ใน Terminal โดยเก็บค่าไว้ในตัวแปร `species`

```javascript
141:             console.log(`🔍 Searching for "${species}" data from Ninja API...`);
```
> แสดงข้อความแจ้งผู้ใช้ว่ากำลังค้นหาข้อมูลจาก Ninja API

```javascript
143:             const info = await fetchAnimalFromNinja(species.trimEnd());
```
> **`species.trimEnd()`**: ตัดช่องว่างท้ายข้อความออก  
> **`fetchAnimalFromNinja(...)`**: เรียกฟังก์ชัน API ให้ไปดึงข้อมูล และใช้ `await` หยุดรอผลลัพธ์เก็บใส่ `info`

```javascript
145:             if (!info) {
146:                 console.log(`❌ Animal not found.`);
147:                 askForCommand();
148:                 return;
149:             }
```
> เช็คว่าหาข้อมูลสัตว์ไม่พบใช่ไหม (`!info`) ถ้าไม่พบ ให้แจ้งเตือน เปิดเมนูถามใหม่ แล้วสั่ง `return;` ออกจากฟังก์ชันทันที

```javascript
152:             const newAnimal = new Animal(info.name, species, "🐾");
```
> **`new Animal(...)`**: สร้าง Object สัตว์ตัวใหม่จาก Class แม่ โดยใช้ชื่อที่ได้จาก API (`info.name`)

```javascript
153:             newAnimal.scientificName = info.taxonomy?.scientific_name;
154:             newAnimal.habitat = info.characteristics?.habitat;
```
> นำชื่อวิทยาศาสตร์และถิ่นที่อยู่ (`habitat`) ที่ได้จาก API แปะเพิ่มเข้าไปในตัวแปรของสัตว์ตัวนี้ (ใช้ `?.` กันโปรแกรมพัง)

```javascript
157:             animals.push(newAnimal);
```
> **`animals.push(...)`**: ยัดสัตว์ตัวใหม่เข้าไปต่อท้ายในอาร์เรย์รายการสัตว์ของสวนสัตว์

```javascript
158:             zooPath.splice(zooPath.length - 1, 0, {
159:                 symbol: "🐾",
160:                 name: `${info.name} enclosure`,
161:                 animal: newAnimal,
162:             });
```
> **`zooPath.splice(...)`**: แทรก Object กรงสัตว์ใหม่เข้าไปในแผนที่สวนสัตว์ก่อนถึงช่องสุดท้าย (Food Court)

```javascript
163:             console.log(
164:                 `🎉 Successfully added ${info.name} (${info.taxonomy?.scientific_name}) to the zoo!`,
165:             );
```
> แสดงข้อความแจ้งผู้ใช้ว่าเพิ่มสัตว์เข้าสวนสัตว์สำเร็จแล้ว

```javascript
166:             displayZoo();
167:             askForCommand();
```
> วาดแผนผังสวนสัตว์ใหม่ขึ้นหน้าจอ (`displayZoo`) แล้ววนกลับไปเปิดรับคำสั่งถัดไป (`askForCommand`)

---

### Step 3: อัปเดตการตรวจกรงสัตว์ `inspectLocation()` ใน `day-2-zoo.js`
```javascript
function inspectLocation() {
    const location = zooPath[visitor.locationIndex];
    console.log(`\nYou are at: ${location.name}`);

    if (location.animal) {
        console.log(`${location.animal.name} is a ${location.animal.species}`);

        // ถ้าเป็นสัตว์คลาสเดิมที่มี makeSound() ให้เรียกใช้
        if (typeof location.animal.makeSound === "function") {
            console.log(location.animal.makeSound());
        }

        // ถ้ามีข้อมูลจาก API ให้แสดงผลเพิ่มเติม
        if (location.animal.scientificName) {
            console.log(`   📖 Scientific Name: ${location.animal.scientificName}`);
        }
        if (location.animal.habitat) {
            console.log(`   🌿 Habitat: ${location.animal.habitat}`);
        }
    }
}
```

---

### Step 4: ปรับปรุงตารางสวนสัตว์ `showZooDirectory()` ใน `day-2-zoo.js`
```javascript
function showZooDirectory() {
    console.log("Zoo directory");

    const formattedAnimals = animals.map((a) => ({
        name: a.name,
        species: a.species,
        symbol: a.symbol,
        scientificName: a.scientificName || "N/A",
        habitat: a.habitat || "N/A", // ต้องใช้ตัวพิมพ์เล็ก a.habitat ให้ตรงกับที่บันทึก
    }));
    console.table(formattedAnimals);
    console.log("\n");
}
```

---

## 🐛 5. เกร็ดการแก้ Bug (Debugging Lessons Learned)

1. **เรื่อง Case Sensitivity (ตัวพิมพ์เล็ก-พิมพ์ใหญ่)**:
   - การบันทึกด้วย `a.habitat` (ตัวพิมพ์เล็ก) แต่อ่านค่าด้วย `a.Habitat` (ตัวพิมพ์ใหญ่) จะทำให้ JavaScript หาค่าไม่เจอและคืนค่าเป็น `undefined`
   - **บทเรียน**: ใน JavaScript ตัวอักษรพิมพ์เล็กและพิมพ์ใหญ่ถือเป็นคนละตัวแปรกันเสมอ (Case-sensitive)
2. **การเช็คเงื่อนไขให้ตรงตัวแปร**:
   - การเปลี่ยนจากการเก็บ `slogan` มาเป็น `habitat` ต้องอย่าลืมเปลี่ยนเงื่อนไขใน `if (location.animal.habitat)` ให้ตรงกัน ไม่เช่นนั้นโค้ดจะไม่ยอมทำงาน

---

## 🌟 6. ข้อคิดและ Key Takeaways (สำหรับนักพัฒนา)

1. **Keep It Simple (KISS Principle)**: เริ่มต้นจากโค้ดที่เรียบง่าย เข้าใจง่าย ไม่เขียนซับซ้อนเกินความจำเป็น
2. **Defensive Coding & Safety**: ใช้ `try...catch` และ **Optional Chaining (`?.`)** เสมอเมื่อทำงานกับ API ป้องกันโปรแกรมล่มเมื่อข้อมูลขาดหาย
3. **การแยกบทบาทของโค้ด (Modular Design)**: การแยกไฟล์ `api.js` กับ `day-2-zoo.js` ออกจากกัน ชะลอความสับสน ทำให้ทดสอบและอ่านโค้ดง่ายขึ้นมาก

---
*เอกสารนี้ถูกบันทึกไว้ในโปรเจกต์เพื่อเป็นวิทยาทานและการเรียนรู้ร่วมกัน* 🚀
