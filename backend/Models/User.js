import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
      UserName:{
        type:String,
        required:true
      },
      userId:{
        type: String,
        required: true
      },
      Password:{
        type:String,
        required:true
      }
})

export default mongoose.model("User", UserSchema)