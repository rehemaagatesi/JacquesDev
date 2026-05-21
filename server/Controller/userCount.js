import User from "../Models/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const Sign_Up = async(req, res)=>{
    try {
        const {UserName , Email , Password} = req.body
        const UserExist = await User.findOne({Email});
            if(UserExist) {
                return res.status(400).json({status: false, message:"Email Already Exist"})
            }
            const hashpassword = await bcrypt.hash(Password,10)
               const users = new User({UserName,Email, Password:hashpassword})
               await users.save()
               
               // Generate JWT token
               const token = jwt.sign({id: users._id}, process.env.JWT_SECRET || 'your-secret-key', {expiresIn: '7d'})
               
               res.status(201).json({
                   status: true, 
                   message:"Account Created Successfully!",
                   user: {UserName: users.UserName, Email: users.Email, _id: users._id},
                   token: token
               })
    } catch (error) {
       res.status(500).json({status: false, message:error.message}) 
    }
}

export const Login = async(req , res)=>{
    try {
         const {Password , Email} = req.body
           const user = await User.findOne({Email})
            if(!user) {
                return res.status(400).json({status: false, message:"User not found!"})
            }
        const isMatch = await bcrypt.compare(Password, user.Password)
          if(!isMatch) {
            return res.status(400).json({status: false, message:"Invalid Password"})
          }
          
          // Generate JWT token
          const token = jwt.sign({id: user._id}, process.env.JWT_SECRET || 'your-secret-key', {expiresIn: '7d'})
          
          res.status(200).json({status: true,message:"Logged in Successfully!",user: {UserName: user.UserName, Email: user.Email, _id: user._id},token: token
          })
    } catch (error) {
        res.status(500).json({status: false, message:error.message})
    }
}