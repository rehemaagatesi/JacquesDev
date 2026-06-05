import StockOut from '../Models/StockOut.js'
import StockIn from '../Models/StockIn.js'

export const report = async (req, res) => {
    try {
        // stockOut.stockInId is stored as a STRING (not a Mongo _id), so populate is unreliable.
        // Build the report via a manual lookup in StockIn.
        const stockOuts = await StockOut.find().sort({ stockoudate: -1 })

        if (!stockOuts || stockOuts.length === 0) {
            return res.status(404).json('No Data Found')
        }

        const result = await Promise.all(
            stockOuts.map(async (out) => {
                const stockIn = await StockIn.findOne({ stockInId: out.stockInId })

                if (!stockIn) return null

                return {
                    itemname: stockIn.itemname,
                    Quantityin: stockIn.Quantityin,
                    Quantityout: out.Quantityout,
                    stockoudate: out.stockoudate,
                    stockinDate: stockIn.stockinDate,
                }
            })
        )

        const filtered = result.filter(Boolean)

        return res.status(200).json(filtered)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching report', error: error.message })
    }
}


