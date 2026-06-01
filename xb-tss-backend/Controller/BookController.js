import Books from "../Model/Books.js";

export const AddBook = async(req , res) =>{
    try {
        const newBooks = new Books(req.body)
        await newBooks.save()
        res.status(201).json("Added Successfully!")
    } catch (error) {
        console.log({errorMessage:error.message})
        res.status(500).json({error: error.message})
    }
}

export const getBooks = async(req , res) =>{
    try {
        const bookData = await Books.find()
        if(!bookData) {
            return res.status(404).json({msg:"Not Found!"})
        }
        res.status(201).json(bookData)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

export const getBookById = async(req , res) =>{
    try {
        const { id } = req.params;
        const bookData = await Books.findById(id)
        if(!bookData) {
            return res.status(404).json({msg:"Book Not Found!"})
        }
        res.status(201).json(bookData)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}
export const UpdateBook = async(req , res) =>{
    try {
        const { id } = req.params;
        const UpdatedData = await Books.findByIdAndUpdate(id, req.body,{new: true})
        if(!UpdatedData) {
            return res.status(404).json({msg:"Book Not Found!"})
        }
        res.status(201).json(UpdatedData)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

export const DeleteBook = async(req , res) =>{
    try {
        const { id } = req.params;
        const DeletedData = await Books.findByIdAndDelete(id)
        if(!DeletedData) {
            return res.status(404).json({msg:"Book Not Found!"})
        }
        res.status(201).json({msg:"Book Delete Successfuly!"})

    } catch (error) {
        res.status(500).json({error: error.message})
    }
}
