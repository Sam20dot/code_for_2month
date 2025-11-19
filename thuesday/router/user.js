// this is for the user routes where the user must login 

import {createUser} from "../services/user.js"


export function userRautes(app) {
  app.post("/user",async (req,res)=>{
    try {
      const user= await createUser(req.body)
      return res.status(201).json({username:user.username})
    }catch(error) {
      
      console.log(error)
    } 
  })
}