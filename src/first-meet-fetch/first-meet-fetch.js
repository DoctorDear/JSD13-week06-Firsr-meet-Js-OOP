const url = "https://jsonplaceholder.typicode.com/posts/1";

export async function getPost(){
    try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.error("Something went wrong", error);
    }
}

getPost();
