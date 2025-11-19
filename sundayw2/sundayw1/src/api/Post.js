// here we are going for rendering the post from the backend this is like the 
//servce function 

export async function getPost(queryParams) {
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?`+
        new URLSearchParams(queryParams)
    )
    return res.json()
}