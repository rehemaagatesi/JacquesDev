import express from 'express'
import { report } from '../Controller/report.js'

export const repoRoute = express.Router()
        repoRoute.get('/report' , report)

        //http://localhost:8000/api/report
        export default repoRoute