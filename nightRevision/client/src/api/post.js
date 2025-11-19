// here we are going to render the informations from the bacakaeand 
export async function getPost(paramQuery) {
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?`+
        new URLSearchParams(paramQuery)
    )
    return await res.json()
}