import Supplier from "../Model/Supplier.js"

export const SupplierRegist = async(req , res) =>{
    try {
        const {email} = req.body;
        const SupplierExist = await Supplier.findOne({email})
        if(SupplierExist) {
            return res.status(400).json("Supplier Already Exist!")
        }
         const newSupplier = new Supplier(req.body);
        const savedData  = await newSupplier.save()
        res.status(201).json(savedData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}

export const getSupplier = async(req , res) =>{
    try {
        const SupplioerData = await Supplier.find()
        if(!SupplioerData) {
            return res.status(404).json({message:"No Data Found!"})
        }
        res.status(201).json(SupplioerData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}

export const getSupplierViaId = async(req , res) =>{
    try {
        const { id } = req.params;
        const SupplioerData = await Supplier.findById(id)
        if(!SupplioerData) {
            return res.status(404).json({Message:"Supplier Not Found!"})
        }
        res.status(201).json(SupplioerData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}

export const UpdateSupplier = async(req , res) =>{
    try {
        const { id } = req.params;
        const SupplioerData = await Supplier.findByIdAndUpdate(id, req.body,{new: true})
        if(!SupplioerData) {
            return res.status(404).json({Message:"Supplier Not Found!"})
        }
        res.status(201).json(SupplioerData)
    } catch (error) {
        res.status(500).json({errorMessage:error.message})
    }
}

export const deleteSupplier = async(req , res) =>{
    try {
        const {id} = req.params
        const deletedSupplier = await Supplier.findByIdAndDelete(id)
        if(!deletedSupplier) {
            return res.status(404).json({message:"Borower Not Found!"})
        }
        return res.status(201).json("Supplier Deleted !")
    } catch (error) {
       return res.status(404).json(error) 
    }
}