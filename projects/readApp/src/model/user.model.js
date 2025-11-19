// here we are going  form "mongoose"
import mongoose from "mongoose"

const userSchema= mongoose.Schema({
    username:{type:String,required:true,unique:true},
     email:{type:String,required:true,unique:true},
     password:String,
   
    role:{type:String ,enum:["USER","ADMIN"]}
},{timestamps:true})

export const User= mongoose.model("User",userSchema)