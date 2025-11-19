// this  is the schematics of the post schematics 
import mongoose from "mongoose"


const postSchema=mongoose.Schema({
    title:{type:String,required:true},
    author:{type:mongoose.Types.ObjectId,ref:"Users"},
    content:String
},{timestamps:true})

export const Post= mongoose.model("Post",postSchema)