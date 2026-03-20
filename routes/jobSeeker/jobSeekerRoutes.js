const express = require("express");
const router = express.Router();

const { getProfile, updateProfile } = require("../../controllers/jobSeeker/jobSeekerController");

const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");

router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("jobSeeker"),
  getProfile
);

router.put(
  "/profile",
  authMiddleware,
  roleMiddleware("jobSeeker"),
  updateProfile
);

module.exports = router;
