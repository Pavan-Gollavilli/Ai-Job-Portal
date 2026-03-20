const express = require("express");
const router = express.Router();

const {
  getCompanyProfile,
  updateCompanyProfile
} = require("../../controllers/employer/employerController");

const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");

router.get(
  "/company-profile",
  authMiddleware,
  roleMiddleware("employer"),
  getCompanyProfile
);

router.put(
  "/company-profile",
  authMiddleware,
  roleMiddleware("employer"),
  updateCompanyProfile
);

module.exports = router;
