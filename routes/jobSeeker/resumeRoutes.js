const express = require("express");
const router = express.Router();

const { uploadResume } = require("../../controllers/jobSeeker/resumeController");

const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.post(
  "/upload",
  authMiddleware,
  roleMiddleware("jobSeeker"),
  upload.single("resume"),
  uploadResume
);

module.exports = router;
