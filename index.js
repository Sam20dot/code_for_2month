import { app } from "./app.js";

const port =8009;

app.listen(port,()=>{
    console.log(`the app is running at http://localhost:${port} ` )
    
})