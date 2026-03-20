const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  companyName: {
    type: String,
    minlength: 2,
    maxlength: 100,
    trim: true
  },

  companyDescription: {
    type: String,
    minlength: 10,
    maxlength: 500,
    trim: true,
  },

  companyLocation: {
    type: String,
    minlength: 2,
    maxlength: 100,
    trim: true,
  },

  website: {
    type: String,
    match: [/^https?:\/\/.+/, "Please enter a valid URL"],
  }

}, { timestamps: true });

module.exports = mongoose.model("EmployerProfile", employerSchema);