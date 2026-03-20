const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema({

  jobTitle: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 50,
    trim: true
  },

  companyName: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 50,
    trim: true
  },

  startYear: {
    type: Number,
    required: true,
    min: 1980,
    max: new Date().getFullYear()
  },

  endYear: {
    type: String,
    default: "Present"
  }

});

const jobSeekerSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  firstName: {
    type: String,
    minlength: 2,
    maxlength: 25,
    trim: true
  },

  lastName: {
  type: String,
  minlength: 2,
  maxlength: 25,
  trim: true
  },

  location: {
    type: String,
    minlength: 2,
    maxlength: 50,
    trim: true,
  },

  bio: {
    type: String,
    minlength: 10,
    maxlength: 500,
    trim: true,
  },

  phone: {
    type: String,
    match: [/^\+?[0-9\s\-()]{10,15}$/, "Invalid phone number"],
  },


  skills: {
    type: [String],
    default: []
  },

  resume: {
    type: String,
    default: ""
  },

  experience: [experienceSchema]

}, { timestamps: true });

module.exports = mongoose.model("JobSeekerProfile", jobSeekerSchema);