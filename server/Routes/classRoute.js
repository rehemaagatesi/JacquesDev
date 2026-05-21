import express from 'express'
import { Addclasses, deleteClass, getClasses, getClassesbyId, updateclass } from '../Controller/ClasseCount.js'

const routers = express.Router()
      routers.post('/addclass' , Addclasses)
      routers.get('/classes' , getClasses)
      routers.get('/class/:id' , getClassesbyId)
      routers.delete('/class/delete/:id' , deleteClass)
      routers.put('/classes/update/:id' , updateclass)
export default routers