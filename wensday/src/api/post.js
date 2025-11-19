// this is the part of the website which links the backend and the frontend as here we are going to 
// thjis now i want to make this 

export const  getPosts=async (queryParams)=>{
    const res=await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts?`+
        new URLSearchParams(queryParams)
    )
   return await res.json()
}