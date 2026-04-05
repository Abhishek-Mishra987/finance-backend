const express = require("express");
const router = express.Router();

const { getSummary } = require("../controllers/dashboardController");

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.get("/", auth, allowRoles("analyst", "admin"), getSummary);

module.exports = router;