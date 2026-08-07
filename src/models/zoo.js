//🔴 Default Export: ฟังก์ชันสร้างแผนผังสวนสัตว์ zooPath โดยรับรายชื่อสัตว์เข้ามา
export default function createZooPath(animals) {
    return [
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
}
// 🔵 Named Export: ส่งออกชื่อสวนสัตว์เป็นค่าคงที่
export const zooName = "JS Terminal Zoo";
