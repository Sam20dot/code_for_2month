// this we are going to create the model of the user 
// here the username must be unique and required the same as password 
// must be required 
import mongoose, { Schema } from "mongoose";

const userSchema= new Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true}
})
export const User= mongoose.model("User",userSchema)