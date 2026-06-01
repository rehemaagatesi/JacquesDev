import Grade from '../models/grade.js'

export const createGrade = async (req, res) => {
  try {
    const { CandidateId, LicenseExamCategory, ObtainedMarks, Decision } = req.body
    const data = new Grade({ CandidateId, LicenseExamCategory, ObtainedMarks, Decision })
    await data.save()
    return res.json(data)
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'Server error' })
  }
}

export const getGrades = async (req, res) => {
  try {
    const grades = await Grade.find().populate('CandidateId')
    if (!grades || grades.length === 0) {
      return res.json([])
    }
    return res.json(grades)
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'Server error' })
  }
}

export const getGradeById = async (req, res) => {
  try {
    const { id } = req.params
    const grade = await Grade.findById(id).populate('CandidateId')
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' })
    }
    return res.json(grade)
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'Server error' })
  }
}

export const updateGrade = async (req, res) => {
  try {
    const { id } = req.params
    const updates = { ...req.body }
    const updated = await Grade.findByIdAndUpdate(id, updates, { new: true }).populate('CandidateId')
    if (!updated) {
      return res.status(404).json({ message: 'Grade not found' })
    }
    return res.json(updated)
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'Server error' })
  }
}

export const deleteGrade = async (req, res) => {
  try {
    const { id } = req.params
    const deleted = await Grade.findByIdAndDelete(id)
    if (!deleted) {
      return res.status(404).json({ message: 'Grade not found' })
    }
    return res.json({ message: 'Grade deleted' })
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: 'Server error' })
  }
}
