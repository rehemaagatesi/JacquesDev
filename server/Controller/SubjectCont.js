import Subject from "../Models/Subject.js";

export const createSubject = async (req,res)=>{
    try {
        const {Subject_Id} = req.body
        const Exist = await Subject.findOne({Subject_Id})
           if(Exist) {
            return res.status(400).json({message:"Subject already exist"})
           }
        const subject = new Subject(req.body);
        await subject.save();
        res.status(201).json(subject);
    } catch (error) {
       res.status(500).json(error)
    }
}

export const getSubject = async(req ,res) =>{
    try {
        const subject = await Subject.find();
            if(!subject){
                return res.status(400).json("Subject not found!")
            }
            res.status(201).json(subject)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const getSubjectById = async(req ,res) =>{
    try {
        const {id} = req.params
        const subject = await Subject.findById(id);
            if(!subject){
                return res.status(400).json("Subject not found!")
            }
            res.status(201).json(subject)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const deleteSubject = async(req ,res) =>{
    try {
        const {id} = req.params
        const subject = await Subject.findByIdAndDelete(id);
            if(!subject){
                return res.status(400).json("Subject not found!")
            }
            res.status(201).json("deleted!")
    } catch (error) {
        res.status(500).json(error)
    }
}

export const updateSubject = async(req ,res) =>{
    try {
        const {id} = req.params
        const subject = await Subject.findByIdAndUpdate(id, req.body,{new:true});
            if(!subject){
                return res.status(400).json("Subject not found!")
            }
            res.status(201).json("updated")
    } catch (error) {
        res.status(500).json(error)
    }
}