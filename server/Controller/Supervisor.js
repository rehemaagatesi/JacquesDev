import Supervisor from '../models/supervisor.js';

export const registerSupervisor = async (req, res) => {
  try {
    const { SupervisorId, Email } = req.body;
    const existingSupervisor = await Supervisor.findOne({ $or: [{ SupervisorId }, { Email }] });
    if (existingSupervisor) {
      return res.status(409).json({ message: 'Supervisor already exists' });
    }

    const supervisorData = { ...req.body };
    if (req.file) {
      supervisorData.SupervisorImage = `/uploads/${req.file.filename}`;
    }

    const newSupervisor = new Supervisor(supervisorData);
    await newSupervisor.save();
    res.status(201).json(newSupervisor);
  } catch (error) {
    console.error('Error registering supervisor:', error);
    res.status(500).json({ message: error.message });
  }
}

export const getAllSupervisors = async (req, res) => {
  try {
    const supervisors = await Supervisor.find().populate('CandidateId');
    res.json(supervisors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSupervisorById = async (req, res) => {
  try {
    const { id } = req.params;
    const supervisorData = await Supervisor.findById(id).populate('CandidateId');
    if (!supervisorData) {
      return res.status(404).json({ message: 'Supervisor not found' });
    }
    res.json(supervisorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSupervisor = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    if (req.file) {
      updates.SupervisorImage = `/uploads/${req.file.filename}`;
    }

    const updatedSupervisor = await Supervisor.findByIdAndUpdate(id, updates, { new: true }).populate('CandidateId');
    if (!updatedSupervisor) {
      return res.status(404).json({ message: 'Supervisor not found' });
    }
    res.json(updatedSupervisor);
  } catch (error) {
    console.error('Error updating supervisor:', error);
    res.status(500).json({ message: error.message });
  }
};

export const deleteSupervisor = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedSupervisor = await Supervisor.findByIdAndDelete(id);
    if (!deletedSupervisor) {
      return res.status(404).json({ message: 'Supervisor not found' });
    }
    res.json({ message: 'Supervisor deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}