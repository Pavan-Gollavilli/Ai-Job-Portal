const EmployerProfile = require("../../models/EmployerProfile");

exports.getCompanyProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const profile = await EmployerProfile.findOne({ userId });

    if (!profile) {
      return res.status(200).json({
        success: true,
        message: "Profile not found",
        data: {}
      });
    }

    res.status(200).json({
      success: true,
      message: "Company profile fetched successfully",
      data: profile
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateCompanyProfile = async (req, res) => {

  try {

    const userId = req.user.id;

    const updatedProfile = await EmployerProfile.findOneAndUpdate(
      { userId },
      req.body,
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Company profile updated successfully",
      data: updatedProfile
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
