// let start with the user function for the service function we have fist to 
// has the password of the user so that we can store them in safe place 
import bcrypt from "bcrypt"
import { Users } from "../model/user.model.js"


// create user 
export async function createUser(name,password,email) {
    // fist has the password 
    const passwordP= await bcrypt.hash(password,10);
    // check if the imail exist 
    const exist= await Users.findOne({email})
    if (exist) {
        throw new Error(" email areald exist ")
    }
    const user= await new Users({name,password:passwordP,email})
    return await user.save()
}
// the next one for the login for the user e
export async function loginUser(email,password) {
    // fist checn if the email exist 
    const user= Users.findOne({email})
    if (!user) {
        throw new Error(" email doesnt not found you may first resigsetr")
    }
    //comapre the password
    const compareP= await bcrypt.compare(password,user.password)
    if (!compareP) {
        throw new Error(" invalid password")
    }
    return {
        name:user.name,
        
    }
}
// list all the user 
 async function listUsers(query={},{sortBy="createdAt",sortOrder=-1}={}){
    return await Users.find(query).sort({[sortBy]:sortOrder})
}
export async function listUsersByName(name,options) {
    return await listUsers({name},options)
}
export async function listAllUsers(options) {
    return await listUsers({},options)
}

// we are going to updates the user 
export async function updatesUser(userId,name,password,email) {
   
        const passwordH = await bcrypt.hash(password,10) 
        
    
    return await Users.findByIdAndUpdate(userId,{$set:{name,password:passwordH,email}},{new:true})
}


// her we are going to delete it 
export async function deleteUser(userId) {
    return await Users.findByIdAndDelete(userId)
}

// this is the end of the service functio of the user 