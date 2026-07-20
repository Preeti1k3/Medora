const express = require("express");
const router = express.Router();
const {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getTodaysAppointments,
} = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/today", getTodaysAppointments);
router.get("/", getAppointments);
router.get("/:id", getAppointment);
router.post("/", createAppointment);
router.put("/:id", updateAppointment);
router.delete("/:id", deleteAppointment);

module.exports = router;