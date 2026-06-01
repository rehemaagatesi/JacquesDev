import mongoose from 'mongoose';

const GradeSchema = new mongoose.Schema({
    CandidateId:{
       type: mongoose.Schema.Types.ObjectId,
       ref: 'Candidate',
       required: true
    },
    LicenseExamCategory:{
       type:String,
       required:true 
    },
     ObtainedMarks:{
       type:String,
       required:true 
    }
})

export default mongoose.model("Grade" , GradeSchema)
