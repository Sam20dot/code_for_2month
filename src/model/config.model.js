import mongoose from "mongoose";


// here we are going to create the function which opens database 
export  async function initDatabase() {
    const DATABASE_URL='mongodb://localhost:27017/';

    mongoose.connection.on("open",()=>{
        console.log(" dabasebe has been connected ")
    })
    mongoose.connection.on("disconnected",()=>{
        console.log(" the database has been disconnected ")

    })
    mongoose.connection.on("error",(error)=>{
        console.log(" the error happened is :",error)
    })

    const connection= mongoose.connect(DATABASE_URL)
    return connection;
}