const url = "https://jsonplaceholder.typicode.com/posts/1";

export async function getPost() {
    try {
        const respornse = await fetch(url);
        const data = await respornse.json();
        console.log(data);
    } catch (error) {
        console.error("Something went wrong", error);
    }
}

getPost();
