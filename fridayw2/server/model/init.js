import mongoose from "mongoose";


export default async  function initDatabase() {
    const database_url=process.env.DATABASE_URL

    mongoose.connection.on("open",()=>{
        console.log(" the database has been connected successfuly ")
    })
    mongoose.connection.on("disconnected",()=>{
        console.log(" database has been disconnected ")
    })
    mongoose.connection.on("error",()=>{
        console.log(" there is an error in the connecting to the datavase ",error)

    })
    const connection = await mongoose.connect(database_url)
}