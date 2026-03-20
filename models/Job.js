const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 100,
    trim: true
  },

  companyName: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
    trim: true
  },

  jobType: {
    type: String,
    enum: ["Full Time", "Part Time", "Remote", "Internship"],
    required: true
  },

  location: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
    trim: true
  },

  salaryMin: {
    type: Number,
    required: true,
    min: 0
  },

  salaryMax: {
    type: Number,
    required: true,
    min: 0
  },

  experienceRequired: {
    type: Number,
    required: true,
    min: 0,
    max: 50
  },

  skillsRequired: {
    type: [String],
    default: []
  },

  description: {
    type: String,
    required: true,
    minlength: 20,
    maxlength: 2000,
    trim: true
  },

  status: {
    type: String,
    enum: ["Active", "Closed"],
    default: "Active"
  }

}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);