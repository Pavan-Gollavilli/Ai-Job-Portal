const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({

  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true
  },

  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  employerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  resume: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "Reviewed", "Accepted", "Rejected"],
    default: "Pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);