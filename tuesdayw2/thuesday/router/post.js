// here we are going to specify the url and the api where the poeple or other service may sends thier coades 
//over our apis to reach in our backend 
import * as postl from "../services/posts.js"

// here that are enough and here we are going to specify the routes is the function that will takes 
// the app and returns its all http verbs
 export async function postRoutes(app) {
    app.get("/posts",async (req,res)=>{
        // here we have to specify the sorting and what will be used to query 
        const {author,sortBy,sortOrder}=req.query
        

        const options= {sortBy,sortOrder}

        // then here we are going to use try to cough the error
        try {
            if (author) {
                const posts= await postl.listPostByAuthor(author,options)
            return res.json(posts)
            }
            else {
                return res.json(await postl.listAllPosts({},options))
            }
        }catch(error) {

           console.log(` there is an error ${error}`)
        }
    })
    app.post("/posts",async (req,res)=>{
        const {title,author,content}=req.body

        try {
            
            
         const post = await postl.createPost(title,author,content)
         return res.json(post)
        
        }catch(error){
           console.log(" in posting there is an error",error)
        }
    })
    app.put("/posts/:id",async (req,res)=>{
        try {
             const {id}=req.params
        const {title,author,content}=req.body

        const updatePost= await postl.updatesPosts(id,title,author,content)
        return res.json(updatePost)
        }catch(error) {
            console.log(error," this is what happen in  updating ")
        }
       
    
    })
    app.delete("/posts/:id",async (req,res)=>{
        const {id}=req.params
        const del= await postl.deletePost(id)
        return res.json(" the post has been deleted successfly",del)
    })
 }

