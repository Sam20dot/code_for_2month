// then here in the router we will use this pattern to make them accessible for anyone everywgere 
import * as file from "../service/post.js"

// here we will create the main router app that will takes the app 
export function postRauter(app) {
    app.get("/api/v1/post",async (req,res)=>{
        // we have first to specify the requrest query here for sorting in the field 
        const {author,sortBy,sortOrder}=req.query
        const options={sortBy,sortOrder}
        try {
            // here we will list all the post by using the either the author or the sort by or sort them as they are 
            if (author) {
                return res.json(await file.listPostByAuthor({author},options))

            }
            else {
                return res.json(await file.listAllPost({},options))
            }
    
        }catch(error) {
            console.error(error)
           return res.status(500).json({error:" there is an error "})
        }
    })
    app.post("/api/v1/post",async (req,res)=>{
        const {title,author,content} =req.body
        try {
            if(!title) {
            throw new Error("title required")
        }
        const post = await file.createPost({title,author,content})

        return res.json({post,message:" post has been created"},)
        }catch(error) {
            console.error(" there are an error",error)
        }
        
    })
    // then here we are going to put or updates the posts and its values 
   app.get("/api/post/:id",async (req,res)=>{
    const {id}=req.params
    try {
        if (!id) {
            return res.json('post not found ')
        }
        return res.json(await file.getPost(id))
    }catch(error) {
        return res.status(500).json(" bad request")
    }
   })
    app.put("/api/v1/post/:id",async (req,res)=>{
        const {id} = req.params
        const {title,author,content}=req.body
        try {
            if (!title) return res.json({message:" first put the title"})
            const updated= await file.updatedPost(id,{title,content,author})
        return res.json(updated)
        }catch(error) {
            console.error( error)
            return res.json(error ," has happened in the updating the post ")
        }

    })
    app.delete("/api/v1/post/:id",async (req,res)=>{
        const {id}=req.params
        const del= await file.deletePost(id)
        return res.json({message:' the post has been deleted',del})
    })

}