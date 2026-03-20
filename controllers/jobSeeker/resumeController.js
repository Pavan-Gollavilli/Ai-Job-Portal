const JobSeekerProfile = require("../../models/JobSeekerProfile");

exports.uploadResume = async (req, res) => {

  try {

    const userId = req.user.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    const updatedProfile = await JobSeekerProfile.findOneAndUpdate(
      { userId },
      { resume: req.file.path },
      { new: true, upsert: true, runValidators: false }
    );

    
    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully",
      data: {
        id: updatedProfile._id,
        resume: updatedProfile.resume
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

};