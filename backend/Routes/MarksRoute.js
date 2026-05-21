import express from 'express'
import { createMarks, deleteMarks, getMarks, getMarksById, update } from '../Controller/Marks.js'

export const routes = express.Router()
             routes.post('/new-marks' , createMarks)
             routes.get('/marks' , getMarks)
             routes.get('/mark/:id' , getMarksById)
             routes.delete('/delete/marks' , deleteMarks)
             routes.put('/edit/marks' , update)