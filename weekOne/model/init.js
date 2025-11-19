// this is the init function that is going to sttart the database 
import mongoose from "mongoose";


export async function initDatabase() {
    const DATABASE_URL='mongodb://localhost:27017/week1surtaday';
    // listen
    mongoose.connection.on("open",()=>{
        console.log(" the database is now well connected")

    })
    mongoose.connection.on("disconnected",()=>{
        console.log(" the database has been disconnected")

    })
    mongoose.connection.on("error",(error)=>{
        console.log("there is an error in the connecting to the databasaea ",error)
    })
    const connection =mongoose.connect(DATABASE_URL)
}