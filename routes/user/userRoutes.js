const express = require("express");
const router = express.Router();

const {
  getCurrentUser,
  updateUser
} = require("../../controllers/user/userController");

const authMiddleware = require("../../middleware/authMiddleware");

router.get(
  "/me",
  authMiddleware,
  getCurrentUser
);

router.put(
  "/update",
  authMiddleware,
  updateUser
);

module.exports = router;
