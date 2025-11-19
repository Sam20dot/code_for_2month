// here we are going to open the index and see if all the things are working 
import { app } from "./app.js";
import dotenv from "dotenv"

dotenv.config() 

const port= process.env.PORT || 8000

// then we are going to start the server according to the where it was 
app.listen(port, ()=>{
    console.log(` the server is running on http://localhost:${port}`)
})