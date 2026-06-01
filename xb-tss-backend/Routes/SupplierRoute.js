import { deleteSupplier, getSupplier, getSupplierViaId, SupplierRegist, UpdateSupplier } from "../Controller/SupplierController.js";

import express from 'express'

const route = express.Router()
      route.post('/supplier-register' , SupplierRegist)
      route.get('/suppliers-list' , getSupplier)
      route.get('/supplier-list/:id', getSupplierViaId)
      route.put('/update/suplier/:id' , UpdateSupplier)
      route.delete('/delete/supplier/:id' , deleteSupplier)

export default route;