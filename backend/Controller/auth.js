import User from "../Models/User.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const register = async(req , res)=>{
    try {
        const {UserName ,  Password, userId} = req.body
        const UserExist = await User.findOne({UserName})
            if(UserExist) {
                return res.status(400).json("user Already Exist!")
            }
            const hashed = await bcrypt.hash(Password , 10)
            const users  = new User({ UserName, userId, Password: hashed })
            await users.save()
            res.status(201).json({status:true , message:"user registered successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const login = async(req , res) =>{
    try {
        const {UserName, Password} = req.body
          const users = await User.findOne({UserName})
            if (!users) {
                return res.status(400).json("user not found!")
            } 
        const isMatch = await bcrypt.compare(Password , users.Password)
             if(!isMatch) {
                return res.status(400).json("Password is Incorrect")
             }
        const token = jwt.sign({UserName:users.UserName},process.env.key,{expiresIn:'1h'})
                res.status(201).json({status:true , 
                    message:"user logged successfully", 
                    token: token, 
                    user: {UserName: users.UserName}})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getUser = async(req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.key);
        const user = await User.findOne({ UserName: decoded.UserName });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ status: true, data: { UserName: user.UserName, userId: user.userId } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};