const express = require("express");
const router = express.Router();
const {
  getMedicines,
  getMedicine,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  logMedicineDose,
  takeDose,
  missDose,
  getTodaysMedicines,
} = require("../controllers/medicineController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/today", getTodaysMedicines);
router.get("/", getMedicines);
router.get("/:id", getMedicine);
router.post("/", createMedicine);
router.put("/:id", updateMedicine);
router.delete("/:id", deleteMedicine);
router.post("/:id/log", logMedicineDose);
router.post("/:id/take", takeDose);
router.post("/:id/miss", missDose);

module.exports = router;