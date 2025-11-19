//here we are going to use the the exprss and other things as follow:
import express from "express"
import { initDatabase } from "./model/init.js"
import { postRoutes } from "./router/post.js"
import { userRautes } from "./router/user.js"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config({path:"../../.env"})

// we first connect the database and then again we add the other soon 
 initDatabase()
export const app= express();


// use of mildware 
app.use(express.json())
app.use(cors())

// and then other we are going to use the router for the post 
postRoutes(app)
userRautes(app)
