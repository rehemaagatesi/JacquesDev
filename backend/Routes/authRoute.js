import express from 'express'
import { login, register  , getUser} from '../Controller/auth.js'


const auth = express.Router()
      auth.post('/sign-up' , register)
      auth.post('/Login' , login)
      auth.get('/user', getUser)
export default auth