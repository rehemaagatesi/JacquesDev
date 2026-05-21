import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { Route } from './Routes/TradeRoute.js'
import { route } from './Routes/TraineeRoute.js'
import { routes } from './Routes/MarksRoute.js'


const app = express()
      app.use(express())
      app.use(express.json())

app.use('/api' , Route)
app.use('/api' , route)
app.use('/api', routes);


const MONGO = process.env.MONGO_URL
const PORT = process.env.PORT
mongoose.connect(MONGO)
try {
    
} catch (error) {
    console.log(error)
}

app.listen(PORT , ()=>{
    console.log("Server is Running")
})