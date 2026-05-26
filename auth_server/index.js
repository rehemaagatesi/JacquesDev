import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import auth from './Routes/authRoute.js'



const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT
const MONGO = process.env.MONGO_URL


app.use('/auth/api' , auth)

mongoose.connect(MONGO)
    .then(() => {
        console.log("MongoDB connected successfully!")
        app.listen(PORT , ()=>{
            console.log("server is running on port", PORT)
        })
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error)  
    })