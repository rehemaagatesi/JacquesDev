import express from 'express'
import { report } from '../Controller/reportController.js'

const repRoute = express.Router()
      repRoute.get('/system-overview' , report)
      export default repRoute

      //http://locahost:1111/api/system-overview