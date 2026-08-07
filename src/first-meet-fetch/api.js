// 🌐 src/first-meet-fetch/api.js
import "dotenv/config";

export async function fetchAnimalFromNinja(species) {
    try {
        const apiKey = process.env.NINJA_API_KEY;
        const responseData = await fetch(
            `https://api.api-ninjas.com/v1/animals?name=${species}`,
            {
                headers: { "X-Api-Key": apiKey },
            },
        );
        const animalsData = await responseData.json();
        // return animalsData[0]; // คืนค่าข้อมูลสัตว์ตัวแรกที่เจอ
        return animalsData[0];
    } catch (error) {
        console.error("Fetch Error:", error.message);
        return null;
    }
}

// const data = await fetchAnimalFromNinja("cheetah");
// console.log(data);
