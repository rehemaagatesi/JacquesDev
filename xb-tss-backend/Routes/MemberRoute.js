import express from 'express'
import { CreateMember, deleteMember, getMember, getMemberId, UpdateMember } from "../Controller/Membercontroller.js";

const Route = express.Router()
      Route.post("/member" , CreateMember);
      Route.get('/member-list/' , getMember);
      Route.get('/borower-list/:id' , getMemberId)
      Route.put('/edit-borower/:id' , UpdateMember)
      Route.delete('/delete-member/:id' ,deleteMember )


      export default Route