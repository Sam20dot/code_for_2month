// here we are going to render the informations from the bacakaeand 
export async function getPost(paramQuery) {
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?`+
        new URLSearchParams(paramQuery)
    )
    return await res.json()
}

// now we are going to make the creating post functions that will be used to send the post in the backend 
export const createPost= async (post) =>{
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts`,{
        // here we put this objects for specifying that we need to sends the infomations and tell the backend that we are going to send the 
        // json data and then we purse them after posting them and recieve them as the json data as follow 
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(post)


    })
    return await res.json()
}