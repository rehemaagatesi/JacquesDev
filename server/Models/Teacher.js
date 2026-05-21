import mongoose from "mongoose";

export const teacherSchema = new mongoose.Schema({
    taecher_id:{
        type:String,
        required:true
    },
    taecher_name:{
        type:String,
        required:true
    },
    taecher_email:{
        type:String,
        required:true
    },
    taecher_gender:{
        type:String,
        required:true
    },
    Subject_Id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Subject",
        required:true
    }
})
export default mongoose.model("Teacher" ,teacherSchema)