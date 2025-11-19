import  * as sa from "../services/user.service.js"


export function userRaouter (app ) {
    // we start with post 
    app.post ("/api/user",async(req,res)=>{
        try {
              const {username,password,email,role}=req.body
        const user=await sa.createUser({username,password,email,role})
        return res.status(201).json(user)
        }catch(error) {
            return res.json({error:" there is an error ",error})
        }
      
    } )
    app.post ("/api/login",async (req,res)=>{
        try {
            const token = await sa.Login(req.body) 
            return res.status(200).send(token)
        
        }catch(error) {
            return res.status(400).send({error:" you have entered the wrong infomations "})
            
        }
        
    })

   
}