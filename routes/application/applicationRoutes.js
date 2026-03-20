const express = require("express");
const router = express.Router();

const { applyJob, getMyApplications, viewApplicants, acceptApplicant, rejectApplicant } = require("../../controllers/application/applicationController");

const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");

router.post(
  "/apply/:jobId",
  authMiddleware,
  roleMiddleware("jobSeeker"),
  applyJob
);

router.get(
  "/my-applications",
  authMiddleware,
  roleMiddleware("jobSeeker"),
  getMyApplications
);

router.get(
  "/job-applicants/:jobId",
  authMiddleware,
  roleMiddleware("employer"),
  viewApplicants
);

router.put(
  "/accept/:id",
  authMiddleware,
  roleMiddleware("employer"),
  acceptApplicant
);

router.put(
  "/reject/:id",
  authMiddleware,
  roleMiddleware("employer"),
  rejectApplicant
);

module.exports = router;
