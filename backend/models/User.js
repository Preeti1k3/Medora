const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    bloodGroup: { type: String },
    emergencyContact: { type: String },
    medicalConditions: [{ type: String }],
    allergies: [{ type: String }],
    height: { type: Number },
    weight: { type: Number },
    address: { type: String },
    profilePicture: { type: String },
    notificationPreferences: {
      medicationReminders: { type: Boolean, default: true },
      appointmentReminders: { type: Boolean, default: true },
      emailNotifications: { type: Boolean, default: false },
      smsNotifications: { type: Boolean, default: false },
    },
    theme: { type: String, enum: ["light", "dark"], default: "light" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);