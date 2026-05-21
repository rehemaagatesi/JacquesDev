import mongoose from 'mongoose';

const TraineeSchema = new mongoose.Schema({
    FirstName:{
        type: String,
        required: true
    },
    LastName:{
        type:String,
        required:true
    },
    Trainee_Id:{
        type: String,
        required:true
    },
    Gender:{
        type:String,
        required:true
    },
    Trade_Id:{
        type: mongoose.Type.objectId,
        ref: "Trade",
        required:true}
})

export default mongoose.model("Trainee" , TraineeSchema)