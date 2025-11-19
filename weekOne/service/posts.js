// this is the serve function of the post not the user 
import { Post } from "../model/post.mode.js";


// we start from to create Post
export async function createPost(title,author,content) {
    const post= await new Post({title,author,content})
    return await post.save();
}

// list the post according the user 
 async function listPost(query={},{sortBy="createdAt", sortOrder=-1}={}) {
    return await Post.find(query).sort({[sortBy]:sortOrder})
}


//list the post by author 
export async function listPostByAuthor(author,options) {
    return await listPost(author,options)
}

// updates the author 
export async function updatePost(userId,title,author,content) {
    return await Post.findByIdAndUpdate(userId,{$set:{title,author,content}},{new:true})
}
export async function listAllPost(options) {
    return await listPost({},options)
}
export async function deletePost(postId) {
    return await Post.findByIdAndDelete(postId)
}