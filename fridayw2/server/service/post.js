// here we are in the service function where we will writes the codes that will govern how the post w
// will be created and so on 
import { Post } from "../model/post.js";


// we start with the creation of the post 
export async function createPost({title,author,content}) {
    const post= await Post({title,author,content})
    return await post.save()
}

// the other service function is about the list all the user 
export async function listPosts(query={},{sortBy="createdAt",sortOrder=-1}){
    return await Post.find(query).sort({[sortBy]:sortOrder})

}


// then we are going on the parts of the user where we will list the user based on the 
// different things 
export  async function listAllPost({},option) {
    return await listPosts({},{option})

}
export  async function listPostByAuthor({author},{options}) {
    return await listPosts({author},{options})
}
// to get only one post 
export async function getPost(postId) {
    return await Post.findById(postId)

}

// then we are going to add the part of the updates the post 
export async function updatedPost(postId, {title,author,content}) {
    return await Post.findByIdAndUpdate(postId,{$set:{title,author,content}},{new:true})
}
// the last one is to delete the post 
export async function deletePost(postId) {
    return await Post.findByIdAndDelete(postId)
}
