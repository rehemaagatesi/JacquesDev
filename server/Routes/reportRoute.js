import express from 'express'
import { report } from '../Controller/reportCount.js'

const reportRoute = express.Router()
      reportRoute.get('/report' , report)
export default reportRoute