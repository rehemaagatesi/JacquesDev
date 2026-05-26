import Marks from '../Models/Marks.js'

export const report = async(req , res)=>{
    try {
        const reportData = await Marks.find().populate({
            path:'Trade_Id',
            select:'TradeName Address'
        })
        .populate({
            path:'Trainee_Id',
            select:'FirstName LastName'
        })
        if(!reportData) {
            return res.status(404).json("No Data Found")
        }
        const result = reportData
            .filter(items => items.Trainee_Id && items.Trade_Id)
            .map(items=>({
                TradeName:items.Trade_Id.TradeName,
                Address:items.Trade_Id.Address,

                FirstName:items.Trainee_Id.FirstName,
                LN:items.Trainee_Id.LastName,

                ModuleName:items.ModuleName,
                Sum_Assess:items.Sum_Assess,
                Fom_Assess:items.Fom_Assess
            }))
        return res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching report', error: error.message })
    }
}