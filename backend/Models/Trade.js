import mongoose from 'mongoose';

const TradeSchema = new mongoose.Schema({
    Trade_Id:{
        type: String,
        required: true
    },
    TradeName:{
        type: String,
        required:true
    }
})

export default mongoose.model("Trade", TradeSchema)