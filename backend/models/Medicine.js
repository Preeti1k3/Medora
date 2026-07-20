const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    frequency: {
      type: String,
      enum: ["Once daily", "Twice daily", "Thrice daily", "As needed"],
      required: true,
    },
    morning: { type: Boolean, default: false },
    afternoon: { type: Boolean, default: false },
    evening: { type: Boolean, default: false },
    night: { type: Boolean, default: false },
    beforeFood: { type: Boolean, default: true },
    afterFood: { type: Boolean, default: false },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    instructions: { type: String },
    colorTag: { type: String, default: "#8b5cf6" },
    status: {
      type: String,
      enum: ["Active", "Completed", "Expired"],
      default: "Active",
    },
    notes: { type: String },
    takenCount: { type: Number, default: 0 },
    missedCount: { type: Number, default: 0 },
    totalDoses: { type: Number, default: 0 },
    logs: [
      {
        date: { type: String },
        morning: { type: Boolean, default: false },
        afternoon: { type: Boolean, default: false },
        evening: { type: Boolean, default: false },
        night: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", medicineSchema);