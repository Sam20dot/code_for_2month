// this is the starting of the 
import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()
export async function initDatabase () {
    const database_url=process.env.DATABASE_URL
    mongoose.connection.on("open",()=>{
        console.log(" database has been connected successfully ")

    })
    mongoose.connection.on("error",(error)=>{
        console.error("we have error to connect to the database",error)

    })
    mongoose.connection.on("disconnected",()=>{
        console.log("database has been disconnected")
    })
    const connection=mongoose.connect(database_url)
}