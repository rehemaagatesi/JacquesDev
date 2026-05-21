import express from 'express'
import { Addteacher, deleteteacher, teacherList, teacherListById, updateTeacher } from '../Controller/teacherCont.js'

const router = express.Router()
      router.post('/addteacher' , Addteacher)
      router.get('/teachers' , teacherList)
      router.get('/teacher/:id', teacherListById)
      router.delete('/teacher/delete/:id', deleteteacher)
      router.put('/update/teacher/:id' , updateTeacher)
export default router