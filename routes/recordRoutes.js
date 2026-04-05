const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const auth = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.get("/", auth, allowRoles("viewer", "analyst", "admin"), getRecords);

router.post("/", auth, allowRoles("admin"), createRecord);

router.put("/:id", auth, allowRoles("admin"), updateRecord);

router.delete("/:id", auth, allowRoles("admin"), deleteRecord);

module.exports = router;