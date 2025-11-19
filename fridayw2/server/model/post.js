// this is the model of the post where we are going to make the model of the post with the following tags 
import mongoose from "mongoose"


const postSchema= new mongoose.Schema({
    title:{type:String,required:true,},
    author:String,
    content:String,

},{timestamps:true})

// then we build the model from the post we have been created
export const Post= mongoose.model("Post",postSchema) 