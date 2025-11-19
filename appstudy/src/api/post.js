
// this is one is for helping us to fetch the infromations from the api and and from the backend 
export const getPosts= async (queryParams)=> {
    const res= await fetch("http://localhost:3000/api/v1/posts?"+
       new URLSearchParams(queryParams)
    )
    return res.json()
}