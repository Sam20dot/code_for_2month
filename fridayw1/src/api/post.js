// this is the trainging on how to rend the infromations from the backend to the 
// frontend a
export default async function getPost(paramsQury) {
    // here we are going to render the informations using the fetch 
    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?` +
        new URLSearchParams(paramsQury)
    )
    // here the codes or the infrmations we have recieved must be transformed into the json file 
    return await res.json()
}

// we are going on creating post we have to have data 
export default async function createPost(posts) {
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts`,{
        method:'POST',
        headers:{"content-type":"application/json"},
        body:JSON.stringify(posts)
    })
    return res.jon()

}