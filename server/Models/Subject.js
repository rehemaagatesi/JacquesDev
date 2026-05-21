import mongoose from "mongoose";

const UserSchem = new mongoose.Schema({
    Subject_Id:{
        type: String,
        required: true,
        unique: true 
    },
    Subject_name:{
        type: String,
        required: true,
    },
    day:{
        type: String,
        required: true,
    },
    Date:{
        type: Date,
        required: true,
        unique: true ,
        default: Date.now 
    },
    Period_Numbers_Per_Day:{
        type: Number,
        required: true
    }
})
export default mongoose.model("Subject", UserSchem)