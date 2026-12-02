const Patient = require('../models/Patient');

const createPatient = async (req, res) => {
  try {
    const {
      patientId,
      patientName,
      age,
      gender,
      contactNumber,
      assignedDoctor,
      department,
      admissionDate,
      dischargeDate,
      status,
      diagnosis
    } = req.body;

    const patient = await Patient.create({
      patientId,
      patientName,
      age,
      gender,
      contactNumber,
      assignedDoctor,
      department,
      admissionDate,
      dischargeDate,
      status,
      diagnosis,
      createdBy: req.user.id
    });

    res.status(201).json(patient);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Patient ID already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllPatients = async (req, res) => {
  try {
    const { status, assignedDoctor, search } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (assignedDoctor) {
      filter.assignedDoctor = assignedDoctor;
    }

    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ patientName: regex }, { patientId: regex }];
    }

    const patients = await Patient.find(filter).sort({ createdAt: -1 });
    res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json(patient);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json(patient);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Patient ID already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json({ message: 'Patient record deleted successfully' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createPatient,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient
};
