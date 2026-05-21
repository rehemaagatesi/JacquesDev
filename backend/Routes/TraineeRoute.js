import express from 'express'
import { createTrainee, deleteTrainee, getTrainee, getTraineeById, update } from '../Controller/TraineeCount.js'

export const route = express.Router()
             route.post('/addtrainee' , createTrainee)
             route.get('/traineees' , getTrainee)
             route.get('/trainee/:id', getTraineeById)
             route.delete('/delete/trainee/:id' , deleteTrainee)
             route.put('/edit/trainee/:id' , update)