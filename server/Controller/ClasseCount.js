import Classes from '../Models/Classes.js'

export const Addclasses = async(req , res)=>{
    try {
        const {Class_id} = req.body
        const classExist = await Classes.findOne({Class_id})
          if(classExist) {
            return res.status(400).json("class Already Exist with id")
          }
          const classes = new Classes(req.body)
             await classes.save()
             res.status(201).json(classes)
    } catch (error) {
       res.status(500).json({message:error.message}) 
    }
}

export const getClasses = async(req , res)=>{
    try {
        const ClassesData = await Classes.find()
           if(!ClassesData) {
            return res.status(400).json("No Data Found!")
           }
           res.status(201).json(ClassesData)
    } catch (error) {
        res.status(500).json({message:error.message}) 
    }
}

export const getClassesbyId = async(req , res)=>{
    try {
        const {id} = req.params
        const ClassesData = await Classes.findById(id)
           if(!ClassesData) {
            return res.status(400).json("No Data Found!")
           }
           res.status(201).json(ClassesData)
    } catch (error) {
        res.status(500).json({message:error.message}) 
    }
}

export const deleteClass = async(req , res)=>{
    try {
        const {id} = req.params
        const ClassesData = await Classes.findByIdAndDelete(id)
           if(!ClassesData) {
            return res.status(400).json("No Data Found!")
           }
           res.status(201).json("deleted success")
    } catch (error) {
        res.status(500).json({message:error.message}) 
    }
}

export const updateclass = async(req , res)=>{
    try {
        const {id} = req.params
        const ClassesData = await Classes.findByIdAndUpdate(id,req.body,{new:true})
           if(!ClassesData) {
            return res.status(400).json("No Data Found!")
           }
           res.status(201).json(ClassesData)
    } catch (error) {
        res.status(500).json({message:error.message}) 
    }
}