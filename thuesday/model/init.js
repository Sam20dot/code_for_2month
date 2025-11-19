// here we are going to start the database 
import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()

export async function initDatabase() {
    const DATABASE_URL=process.env.DATABASE_URL

    // here we need to meke the events that will listen on the database and tell use 
 // if the database is on 
 mongoose.connection.on("open",()=>{
    console.log("database has been connected")
 })

 mongoose.connection.on("disconnected",()=>{
    console.log(" the database has been disconnected")
 })
 mongoose.connection.on("error",(error)=>{
    console.log(` the error has been happened within the database connection ${error}`)
 })
 const connection =mongoose.connect(DATABASE_URL)
 return connection 
}