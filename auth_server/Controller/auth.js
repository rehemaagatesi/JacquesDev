import User from "../Models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const register = async(req , res)=>{
    try {
        const {UserName , Email , Password} = req.body
        const UserExist = await User.findOne({Email})
            if(UserExist) {
                return res.status(400).json("user Already Exist!")
            }
            const hashed = await bcrypt.hash(Password , 10)
            const users  = new User({UserName , Email , Password:hashed})
              await users.save()
            res.status(201).json({status:true , message:"user registered successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const login = async(req , res) =>{
    try {
        const {Email , Password} = req.body
          const users = await User.findOne({Email})
            if (!users) {
                return res.status(400).json("user not found!")
            } 
        const isMatch = await bcrypt.compare(Password , users.Password)
             if(!isMatch) {
                return res.status(400).json("Password is Incorrect")
             }
        const token = jwt.sign({Email:users.Email},process.env.key,{expiresIn:'1h'})
                res.status(201).json({status:true , 
                    message:"user logged successfully", 
                    token: token, 
                    user: {UserName: users.UserName, Email: users.Email}})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}