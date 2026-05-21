import mongoose from "mongoose";

const ClassShema = new mongoose.Schema({
     Class_id:{
       type:String,
       required:true,
     },
    Class_Name:{
        type:String,
        required: true,
    },
    Students_Number:{
        type:Number,
        required: true,
    },
    taecher_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Teacher",
        required: true,
    },
    Subject_Id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Subject",
        required: true,
    },
})
export default mongoose.model("Classes" , ClassShema)