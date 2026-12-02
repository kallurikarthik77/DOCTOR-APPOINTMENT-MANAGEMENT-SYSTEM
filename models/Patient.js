const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
  {
    patientId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    patientName: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true,
      min: 0
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true
    },
    assignedDoctor: {
      type: String,
      required: true,
      trim: true
    },
    department: {
      type: String,
      required: true,
      trim: true
    },
    admissionDate: {
      type: Date,
      required: true
    },
    dischargeDate: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['Admitted', 'Discharged', 'Appointment Scheduled'],
      default: 'Admitted'
    },
    diagnosis: {
      type: String,
      required: true,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
