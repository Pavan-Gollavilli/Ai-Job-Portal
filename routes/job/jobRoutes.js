const express = require("express");
const router = express.Router();

const { postJob, getAllJobs, getMyJobs, deleteJob, updateJob, getSingleJob } = require("../../controllers/job/jobController");

const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");

router.post(
  "/post-job",
  authMiddleware,
  roleMiddleware("employer"),
  postJob
);

router.get(
  "/",
  authMiddleware,
  getAllJobs
);

router.get(
  "/my-jobs",
  authMiddleware,
  roleMiddleware("employer"),
  getMyJobs
);

router.delete(
  "/delete-job/:id",
  authMiddleware,
  roleMiddleware("employer"),
  deleteJob
);

router.put(
  "/update-job/:id",
  authMiddleware,
  roleMiddleware("employer"),
  updateJob
);

router.get(
  "/:id",
  authMiddleware,
  getSingleJob
);

module.exports = router;
