import express from 'express'
import { login, register } from '../Controller/auth.js'


const auth = express.Router()
      auth.post('/sign-up' , register)
      auth.post('/Login' , login)

export default auth