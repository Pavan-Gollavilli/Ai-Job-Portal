const express = require("express");
const { 
  scoreResume, 
  recommendJobs, 
  skillGapAnalysis, 
  atsScore 
} = require("../../controllers/aiController");

const router = express.Router();

router.post("/resume-score", scoreResume);
router.post("/recommend-jobs", recommendJobs);
router.post("/skill-gap", skillGapAnalysis);
router.post("/ats-score", atsScore);

module.exports = router;
