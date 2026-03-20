const Job = require("../../models/Job");
const Application = require("../../models/Application");

exports.postJob = async (req, res) => {

  try {
    const {
      title,
      companyName,
      jobType,
      location,
      salaryMin,
      salaryMax,
      experienceRequired,
      skillsRequired,
      description
    } = req.body;

    const employerId = req.user.id;

    const job = await Job.create({
      employerId,
      title,
      companyName,
      jobType,
      location,
      salaryMin,
      salaryMax,
      experienceRequired,
      skillsRequired,
      description
    });

    res.status(201).json({
      success: true,
      message: "Job posted successfully",
      data: job
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};

exports.getAllJobs = async (req, res) => {

  try {

    const userId = req.user?.id;

    const jobs = await Job.find({ status: "Active" })
      .sort({ createdAt: -1 })
      .lean();

    // Fetch applicant count for all jobs
    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicantCount = await Application.countDocuments({ jobId: job._id });
        return { ...job, applicantCount };
      })
    );

    if (userId) {
      const jobsWithApplicationStatus = await Promise.all(
        jobsWithCounts.map(async (job) => {
          const hasApplied = await Application.exists({ jobId: job._id, applicantId: userId });
          return { ...job, hasApplied: !!hasApplied };
        })
      );

      return res.status(200).json({
        success: true,
        message: "Jobs fetched successfully",
        data: jobsWithApplicationStatus
      });
    }

    res.status(200).json({
      success: true,
      message: "Jobs fetched successfully",
      data: jobsWithCounts
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getMyJobs = async (req, res) => {

  try {

    const employerId = req.user.id;

    const jobs = await Job.find({ employerId })
      .sort({ createdAt: -1 })
      .lean();

    const jobsWithApplicants = await Promise.all(
      jobs.map(async (job) => {
        const applicantCount = await Application.countDocuments({ jobId: job._id });
        return { ...job, applicantCount };
      })
    );

    res.status(200).json({
      success: true,
      message: "My jobs fetched successfully",
      data: jobsWithApplicants
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.deleteJob = async (req, res) => {

  try {

    const jobId = req.params.id;
    const employerId = req.user.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    // Check ownership
    if (job.employerId.toString() !== employerId) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this job"
      });
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateJob = async (req, res) => {

  try {

    const jobId = req.params.id;
    const employerId = req.user.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    // Check ownership
    if (job.employerId.toString() !== employerId) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this job"
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      jobId,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: updatedJob
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getSingleJob = async (req, res) => {

  try {

    const jobId = req.params.id;

    const job = await Job.findById(jobId).lean();

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const applicantCount = await Application.countDocuments({ jobId: job._id });

    res.status(200).json({
      success: true,
      message: "Job fetched successfully",
      data: { ...job, applicantCount }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
