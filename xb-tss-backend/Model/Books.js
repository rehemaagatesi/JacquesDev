import mongoose from 'mongoose';

const BookSchema  = new mongoose.Schema({
   BookId:{
      type: String,
      required: true,
   },
     borrowerId:{
        type:String,
        required:true,
        ref:'Member'
     },
     supplierId:{
        type:String,
        required:true,
        ref:'Supplier'
     },
      publisher:{
        type:String,
        required:true,
     },
      bookType:{
        type:String,
        required:true,
     },
})
export default mongoose.model("Books" , BookSchema)