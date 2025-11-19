// in the app we are going to import the different things 
import initDatabase from "./server/model/init.js";

import { postRauter } from "./server/routes/post.js";
import cors from 'cors'
import dotenv from "dotenv"
import express from "express"

dotenv.config()

await initDatabase()

export const app = express()
app.use(cors())

app.use(express.json())
postRauter(app)
