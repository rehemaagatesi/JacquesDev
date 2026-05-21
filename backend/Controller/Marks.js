import Marks from "../Models/Marks.js";

export const createMarks = async(req , res)=>{
    try {
        const newMarks = new Marks(req.body)
        await newMarks.save();
        res.status(200).json(newMarks);
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getMarks = async(req , res)=>{
    try {
        const MarksData = await Marks.find()
          if(!MarksData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(MarksData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
export const getMarksById = async(req , res)=>{
    try {
        const {id} = req.params
        const MarksData = await Marks.findById(id)
          if(!MarksData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(MarksData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const update = async(req , res)=>{
    try {
        const {id} = req.params
        const MarksData = await Marks.findByIdAndUpdate(id, req.body,{new:true})
          if(!MarksData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(MarksData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deleteMarks = async(req , res)=>{
    try {
        const {id} = req.params
        const MarksData = await Marks.findByIdAndDelete(id)
          if(!MarksData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(MarksData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}