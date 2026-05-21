import Teacher from '../Models/Teacher.js'

export const Addteacher = async(req , res)=>{
    try {
        const {taecher_email} = req.body
        const teacherExist = await Teacher.findOne({taecher_email})
         if(teacherExist) {
            return res.status(400).json("Teacher Already Exist")
         }
         const teacherData = new Teacher(req.body)
             await teacherData.save()
             res.status(201).json(teacherData)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const teacherList = async(req , res)=>{
    try {
        const TeacherData = await Teacher.find()
        if(!TeacherData) {
            return res.status(400).json("No data Found!")
        }
        res.status(200).json(TeacherData)
    } catch (error) {
       res.status(500).json({msg:error.msg}) 
    }
}

export const teacherListById = async(req , res)=>{
    try {
        const {id} = req.params
        const TeacherData = await Teacher.findById(id)
        if(!TeacherData) {
            return res.status(400).json("No data Found!")
        }
        res.status(200).json(TeacherData)
    } catch (error) {
       res.status(500).json({msg:error.msg}) 
    }
}

export const deleteteacher = async(req , res)=>{
    try {
        const {id} =req.params
        const TeacherData = await Teacher.findById(id)
        if(!TeacherData) {
            return res.status(400).json("No data Found!")
        }
        res.status(200).json("deleted successfully!")
    } catch (error) {
       res.status(500).json(error) 
    }
}

export const updateTeacher = async(req , res)=>{
    try {
        const {id} = req.params
        const TeacherData = await Teacher.findByIdAndUpdate(id, req.body, {new:true})
        if(!TeacherData) {
            return res.status(400).json("No data Found!")
        }
        res.status(200).json(TeacherData)
    } catch (error) {
       res.status(500).json(error) 
    }
}