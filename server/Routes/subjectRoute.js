import express from 'express'
import { createSubject, deleteSubject, getSubject, getSubjectById, updateSubject } from '../Controller/SubjectCont.js'

const route = express.Router()
    route.post('/addsubject' , createSubject)
    route.get('/subjects' , getSubject)
    route.get('/subject/:id', getSubjectById)
    route.delete('/subject/delete/:id', deleteSubject)
    route.put('/subject/update/:id', updateSubject)

export default route