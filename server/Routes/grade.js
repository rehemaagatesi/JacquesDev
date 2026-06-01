import express from 'express'
import { createGrade, deleteGrade, getGradeById, getGrades, updateGrade } from '../Controller/Grade.js'

const route = express.Router()

route.post('/grades', createGrade)
route.get('/grades', getGrades)
route.get('/grade/:id', getGradeById)
route.put('/grade/:id', updateGrade)
route.delete('/grade/:id', deleteGrade)

export default route
