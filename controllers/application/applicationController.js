const Application = require("../../models/Application");
const Job = require("../../models/Job");
const JobSeekerProfile = require("../../models/JobSeekerProfile");

exports.applyJob = async (req, res) => {

  try {

    const jobId = req.params.jobId;
    const applicantId = req.user.id;

    // Find job
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    // Check resume uploaded
    const profile = await JobSeekerProfile.findOne({ userId: applicantId });

    if (!profile || !profile.resume) {
      return res.status(400).json({
        success: false,
        message: "Upload resume before applying"
      });
    }

    // Prevent duplicate apply
    const alreadyApplied = await Application.findOne({
      jobId,
      applicantId
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "Already applied for this job"
      });
    }

    // Create application
    const application = await Application.create({
      jobId,
      applicantId,
      employerId: job.employerId,
      resume: profile.resume
    });

    res.status(201).json({
      success: true,
      message: "Applied successfully",
      data: application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};

exports.getMyApplications = async (req, res) => {

  try {

    const applicantId = req.user.id;

    const applications = await Application.find({ applicantId })
      .populate("jobId");

    res.status(200).json({
      success: true,
      message: "Applications fetched successfully",
      data: applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};

exports.viewApplicants = async (req, res) => {

  try {

    const jobId = req.params.jobId;

    const applicants = await Application.find({ jobId })
    .populate("applicantId", "name email")
    .populate("jobId", "title");

    res.status(200).json({
      success: true,
      message: "Applicants fetched successfully",
      data: applicants
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};

exports.acceptApplicant = async (req, res) => {

  try {

    const applicationId = req.params.id;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    application.status = "Accepted";

    await application.save();

    res.status(200).json({
      success: true,
      message: "Applicant accepted successfully",
      data: application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};

exports.rejectApplicant = async (req, res) => {

  try {

    const applicationId = req.params.id;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    application.status = "Rejected";

    await application.save();

    res.status(200).json({
      success: true,
      message: "Applicant rejected successfully",
      data: application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};