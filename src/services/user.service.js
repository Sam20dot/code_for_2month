// here we are going to writes the codes for the user 
import jwt from 'jsonwebtoken'
import { User } from "../model/user.model.js";
import bcrypt from 'bcrypt'
 

// we start by creating the user 

export async function createUser({username,password,email,role}) {

    // we first hash the password 
    const hashedPassword= await bcrypt.hash(password,10)
    const user= new User({username, password:hashedPassword,email,role})
     await user.save();
     return user; 

 
    
}

// then now we can login by using the jwt for creating the token 
export async function Login({email, password}) {
    const user = await User.findOne({email})
    
    if (!user) {
        throw new Error(" invalid creadential")

    }
    const isPasswordCorrect=await bcrypt.compare(password, user.password)
    if (!isPasswordCorrect) {
        throw new Error(" invalid password !")

    }
    // then when all the infomations are correct we will creat the token 
    const token =jwt.sign({sub:user._id},"sampray",{expiresIn:'1h'})
    return {
        token, 
        name:user.username
    };
    
}