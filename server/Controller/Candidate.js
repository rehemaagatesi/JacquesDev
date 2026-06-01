import Candidate from '../models/candidate.js'

export const Candidatecreate = async (req, res) => {
    try {
        const { CandidateNationalId, FirstName, LastName, DOB, Gender, ExamDate, PhoneNumber } = req.body
        const candidateExist = await Candidate.findOne({ CandidateNationalId })
        if (candidateExist) {
            return res.status(409).json({ message: "CandidateNationalId Exist" })
        }
        const CandidateImagePath = req.file ? `/uploads/${req.file.filename}` : ""
        const data = new Candidate({ CandidateNationalId, FirstName, LastName, DOB, Gender, ExamDate, PhoneNumber, CandidateImagePath })
        await data.save()
        return res.json(data)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server error" })
    }
}

export const updateCandidate = async (req, res) => {
    try {
        const { id } = req.params
        const updates = { ...req.body }
        if (req.file) {
            updates.CandidateImagePath = `/uploads/${req.file.filename}`
        }
        const updated = await Candidate.findByIdAndUpdate(id, updates, { new: true })
        if (!updated) {
            return res.status(404).json({ message: "Candidate not found" })
        }
        return res.json(updated)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server error" })
    }
}

export const deleteCandidate = async (req, res) => {
    try {
        const { id } = req.params
        const deleted = await Candidate.findByIdAndDelete(id)
        if (!deleted) {
            return res.status(404).json({ message: "Candidate not found" })
        }
        return res.json({ message: "Candidate deleted" })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server error" })
    }
}

export const getCandidates = async (req, res) => {
    try {
        const candData = await Candidate.find()
        if (!candData || candData.length === 0) {
            return res.json([])
        }
        return res.json(candData)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server error" })
    }
}
