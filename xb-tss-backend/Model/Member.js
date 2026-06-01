import mongoose, { Schema } from 'mongoose'

const MemberSchema = new mongoose.Schema({
    BorowerId:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    type:{
        type:String,
        required:true},
    email:{
        type:String, 
        unique:true,
        required:true},
    phone:{type:Number,required:true}
})
export default  mongoose.model("Member", MemberSchema)