// here we are going to create the apis for testing if the creation of the user 
// is reaching within the database and see if the api is worksing as expected her we gooooo@@@@@
import { json } from 'express';
import * as file from '../service/users.js'

// now let start 
export async function userRoutes(app) {
    app.post("/users",async (req,res)=>{
        // here we have to show the body of what we will send 
       try{
        const {name,password,email}=req.body;
        const post= await file.createUser(name,password,email)
        return res.json(post)
       }  catch(error) {
        
        return res.status(500).json(error.message)
       }
    })
    app.get("/users",async (req,res)=>{
        const {name,sortBy,sortOrder}=req.query
        const options= {sortBy,sortOrder}
        try {

             if (name) {
                return res.json(file.listUsersByName(name,options))
            }
            else {
                return res.json(file.listAllUsers(options))
            }

        }catch(error) {
           console.log(` the error in get the users ${error}`)

        }
    })
    app.get("/users/login",async (req,res)=>{
        const {email,password}=req.body;
        if (!email) {
            throw new Error("invalid email")

        }
        return res.json(file.loginUser(email,password))
    })
    app.put("/users/:id",async (req,res)=>{
        const id= req.params.id
        const {name,password,email}=req.body

        try {
            return res.json(file.updatesUser(id,name,password,email))
        }catch(error) {
            return res.json({error:" there is an error in updating the user "})
        }
        
    })
    app.delete("/users/:id",async (req,res)=>{
        const id= req.params.id

        const del=await file.deleteUser(id)
        return res.json(del)
    })
}