import { app } from "./app.js";

import dotenv from 'dotenv'
dotenv.config({path:"../../.env"})

const port =process.env.PORT ||8000

app.listen(port,()=>{
    console.log(` the app is litening on the http://localhost:${port}`)
})