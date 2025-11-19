// here the post staffs 
import * as post from "../service/posts.js";

export async function postsRoutes(app) {
    app.get("/posts",async (req,res)=>{
        const {author, sortOrder,sortBy}=req.query
        const options= {sortBy,sortOrder}
        try {
            if (! author) {
                throw new Error(" enavlid staffs")
            }
            else if (author) {
                return res.json(post.listPostByAuthor(author,options))
            }
            else {
                return res.json (post.listAllPost(options))
            }
        }catch(error) {
            return res.status(404).json(" post not found ")
        }
    })
    app.post("/posts",async (req,res)=>{
        const {title, author,content}=req.body
        const posts= await post.createPost(title,author,content)
        return res.json(posts)
    })
    app.put("/posts/:id",async (req,res)=>{
        const id =req.params.id
        const {title,author,content}=req.body
        const posts= await post.updatePost(id,title,author,content) 
        return res.json(posts)
    })
    app.delete("/posts/:id",async (req,res)=>{
        const id= req.params.id;
        const del= await post.deletePost(id)
        return res.json(del)
    })
}