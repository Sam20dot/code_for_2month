// here we are going to include all the thing 
import express, { application } from 'express';
import cors from "cors";
import { postsRoutes } from './router/post.js';
import { userRoutes } from './router/users.js';
import { initDatabase } from './model/init.js';
import dotenv from "dotenv";

dotenv.config({path:"../../env"})
    
await initDatabase();
export const app= express();
app.use(express.json())
userRoutes(app);
postsRoutes(app)
