import Books from '../Model/Books.js'

export const report  = async(req ,res) =>{
    try {
const result = await Books.find()
  .populate({
    path: 'supplierId',
    select: 'name email phone address'
  })
  .populate({
    path: 'borrowerId',
    select: 'name type'
  })
//   .exec();

    const FinalReport = result.map(item =>({
        supplierName:item.supplierId?.name,
        email:item.supplierId?.email,
        phone:item.supplierId?.phone,
        address:item.supplierId?.address,

        borrowerName:item.borrowerId?.name,
        type:item.borrowerId?.type,

        publisher:item.publisher,
        bookType:item.bookType,

    }))
    res.status(200).json(FinalReport)
} catch (error) {
    res.status(500).json({errMsg:error.message})
}}