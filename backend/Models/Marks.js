import mongoose from 'mongoose';

const MarksSchema = new mongoose.Schema({
    ModuleName:{
        type:String,
        required:true
    },
    Sum_Assess:{
        type:String,
        required:true
    },
    Fom_Assess:{
        type:String,
        required:true
    },
    Trade_Id:{
      type:mongoose.Type.ObjectId,
      ref:"Trade",
      required:true
    },
    Trainee_Id:{
        type:mongoose.Type.ObjectId,
        ref:"Trainee",
        required:true
    }
})

export default mongoose.model("Marks", MarksSchema)