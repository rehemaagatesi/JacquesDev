import express from 'express'
import { Login, Sign_Up } from '../Controller/userCount.js'

const Route = express.Router()
    Route.post('/sign-up' , Sign_Up)
    Route.post('/login' , Login)

export default Route