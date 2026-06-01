import mongoose from "mongoose"

const CandidateSchema = new mongoose.Schema({
    CandidateNationalId:{
        type:String,
        required:true
    },
    FirstName:{
        type:String,
        required:true
    },
     LastName:{
        type:String,
        required:true
    },
      DOB:{
        type:Date,
        required:true
    },
      Gender:{
        type:String,
        required:true
    },
      ExamDate:{
        type:String,
        required:true
    },
      PhoneNumber:{
        type:Number,
        required:true
    },
      CandidateImagePath:{
        type:String,
        default:""
    },
})
 export default mongoose.model("Candidate" , CandidateSchema);
