import Trade from "../Models/Trade.js";

export const createTrade = async(req , res)=>{
    try {
        const {Trade_Id} = req.body;
        const TradeExist = await Trade.findOne({Trade_Id})
            if(TradeExist) {
                return res.status(400).json("Trade Already Exist")
            }
        const newTrade = new Trade(req.body)
        await newTrade.save();
        res.status(200).json(newTrade);
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const gettrade = async(req , res)=>{
    try {
        const TradeData = await Trade.find()
          if(!TradeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TradeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}
export const gettradeById = async(req , res)=>{
    try {
        const {id} = req.params
        const TradeData = await Trade.findById(id)
          if(!TradeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TradeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const update = async(req , res)=>{
    try {
        const {id} = req.params
        const TradeData = await Trade.findByIdAndUpdate(id, req.body,{new:true})
          if(!TradeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TradeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deleteTrade = async(req , res)=>{
    try {
        const {id} = req.params
        const TradeData = await Trade.findByIdAndDelete(id)
          if(!TradeData) {
            return res.status(404).json("No Data Found!")
          }
          res.status(201).json(TradeData)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}