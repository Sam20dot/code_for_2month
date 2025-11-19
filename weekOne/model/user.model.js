// this is the user schema 
import mongoose from "mongoose";

const userSchema= mongoose.Schema( {
    name:{type:String,required:true},
    password:{type:String,required:true},
    email:{type:String,required:true,unique:true}

}, {timestamps:true})
export const Users= mongoose.model("Users",userSchema)