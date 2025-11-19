// welcome where all the things are done with all the interagance of the app 
import dotenv from "dotenv";


import { app } from "./app.js";

// then here we have to use the ports from the .env 
const PORT= 8000|| process.env
app.listen(PORT,()=>{
    console.log(` the server is listing on the http://localhost:${PORT}`)
})