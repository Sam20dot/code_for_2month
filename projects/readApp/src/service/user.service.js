// here we are going to make the systems for the user for login and logout 

import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { User } from "../model/user.model.js"

export async function createUser({username,email,password,role}) {
    // here we are going to create the user 
    const user= await User.findOne({email}) 
    if (!user) {
        throw new Error(" the invalid creadential")
    }
    const hashPassword= await bcrypt.hash(password,10)
    const users=await User({username,email,password,role})
    return users.save()


}