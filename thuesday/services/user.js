// +here we are going to writes the user service 
import bcrypt from "bcrypt"

// there should be no space there between 
import {User} from "../model/user.model.js"
// this iis the hashing module or packages which help us to incode the things 
export async function createUser({username,password}){
    const hashedPaword= await bcrypt.hash(password,10)

    // now we create new user 
    const user = new User({username,password:hashedPaword})
    return user.save()
}