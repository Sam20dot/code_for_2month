// here we will import the schema becouse is the one we will use for make the model works 
// but becouse on the fronted we will seeing the error for the problems of sorting we have to pay attantion s
import { Post } from "../model/post.model.js";

// the first to create post 
export async function createPost(title,author,content) {
    const post= new Post({title,author,content})
    return await post.save()
}

// this is for listing the post where we have the problems we have to hsve the way for to make this better for the time 
async function listPost(query={},{sortBy='createdAt',sortOrder='descending'}={}) {
   const order=sortOrder === 'descending'? -1:1
    return await Post.find(query).sort({[sortBy]:order})
}

// the next one is for the list by author 
export async function listPostByAuthor(author,options) {
    return listPost({author},options)
}


// list all the files 
export async function listAllPosts({},options) {
    return await listPost({},options)
}

// the next one is to delete whaat is inside and and updates them 
export async function updatesPosts(postId,title,author,content) {
    
    return await Post.findByIdAndUpdate(postId,{$set:{title,author,content}},{new:true})
}

// the last one is to delete the file 
export async function deletePost(postId) {
    return await Post.findByIdAndDelete(postId)
}