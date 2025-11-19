import express from 'express'
import cors from 'cors'
import { initDatabase } from './src/model/config.model.js'

import { userRaouter } from './src/routers/user.routers.js'

await initDatabase();

export const app= express();
app.use(cors())
app.use(express.json())

userRaouter(app);
