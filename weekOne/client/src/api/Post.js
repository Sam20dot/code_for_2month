
// this is the for getting all the post and it can list them based on the fliter 
// this takses the post parmater and return all the post and it can takes that to help us searchh 
export const getPost=async (queryParams) =>{
    const res= await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?`+
        URLSearchParams(queryParams)
    )
    return res.json()
}