import Trainee from "../Models/Trainee.js";

export const createTrainee = async(req , res)=>{
    try {
        const {Trainee_Id} = req.body;
        const TraineeExist = await Trainee.findOne({Trainee_Id})
            if(TraineeExist) {
                return res.status(400).json("Trainee Already Exist")
            }
        const newTrainee = new Trainee(req.body)
        await newTrainee.save();
        res.status(200).json(newTrainee);
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getTrainee = async(req , res)=>{
    try {
        const TraineeData = await Trainee.find()
          if(!TraineeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TraineeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
export const getTraineeById = async(req , res)=>{
    try {
        const {id} = req.params
        const TraineeData = await Trainee.findById(id)
          if(!TraineeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TraineeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const update = async(req , res)=>{
    try {
        const {id} = req.params
        const TraineeData = await Trainee.findByIdAndUpdate(id, req.body,{new:true})
          if(!TraineeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TraineeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deleteTrainee = async(req , res)=>{
    try {
        const {id} = req.params
        const TraineeData = await Trainee.findByIdAndDelete(id)
          if(!TraineeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TraineeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}