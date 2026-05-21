import Classes from "../Models/Classes.js";

export const report = async(req ,res)=>{
    try {
        const AllData = await Classes.find().populate({
            path: 'Subject_Id',
            select: 'Subject_name Period_Numbers_Per_Day'
        }).populate({
            path: 'taecher_id',
            select: 'taecher_name taecher_email taecher_gender'
        })
        
        if (!AllData || AllData.length === 0) {
            return res.status(404).json({ message: 'No data found' })
        }
        const reportData = AllData.map(items => ({
            SubName: items.Subject_Id?.Subject_name,
            P_P_D: items.Subject_Id?.Period_Numbers_Per_Day,
            T_Name: items.taecher_id?.taecher_name,
            T_Email: items.taecher_id?.taecher_email,
            T_Gender: items.taecher_id?.taecher_gender ,
            C_Name: items.Class_Name,
            S_Number: items.Students_Number,
        }))
        res.status(200).json(reportData)
    } catch (error) {
        console.error('Report Error:', error)
        res.status(500).json({ message: 'Error fetching report', error: error.message })
    }
}