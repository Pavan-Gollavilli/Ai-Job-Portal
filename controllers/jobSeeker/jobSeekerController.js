const JobSeekerProfile = require("../../models/JobSeekerProfile");

exports.getProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const profile = await JobSeekerProfile.findOne({ userId });

    if (!profile) {
      return res.status(200).json({
        success: true,
        message: "Profile not found",
        data: {}
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: profile
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const updatedProfile = await JobSeekerProfile.findOneAndUpdate(
      { userId },
      req.body,
      { new: true, upsert: true }
    );

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: updatedProfile._id,
        firstName: updatedProfile.firstName,
        lastName: updatedProfile.lastName,
        location: updatedProfile.location,
        bio: updatedProfile.bio,
        phone: updatedProfile.phone,
        skills: updatedProfile.skills,
        experience: updatedProfile.experience
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
