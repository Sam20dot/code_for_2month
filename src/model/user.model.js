// this is the user models and it will helps us to see this 
import mongoose, { Schema } from "mongoose";

const userSchema= new Schema({
    username :{type:String,required:true,unique:true},
    password: {type:String,required:true,unique:true},
    email : {type:String,required:true},
    role :{type:String,enum:["ADMIN","USER"]}


},{timestamps:true})

// then we emport this model and we will use it in the serivice functions 
export const User= mongoose.model('USER',userSchema)
