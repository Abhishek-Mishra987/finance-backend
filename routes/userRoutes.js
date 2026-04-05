const express = require("express");
const router = express.Router();
const {
  createUser,
  loginUser,
  getUsers,
} = require("../controllers/userController");

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.post("/register", createUser);
router.post("/login", loginUser);

router.get("/", auth, allowRoles("admin"), getUsers);

module.exports = router;