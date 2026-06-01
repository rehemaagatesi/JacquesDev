import mongoose from 'mongoose'

const SupplierSchema = new mongoose.Schema({
    supplierId:{type: String, required:true},
    name:{type: String, required: true},
    email:{type: String, required: true, unique: true},
    phone:{type: String, required: true , unique: true},
    address:{type: String, required: true},
})
export default mongoose.model("Supplier" , SupplierSchema)