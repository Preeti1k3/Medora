const Doctor = require("../models/Doctor");

const getDoctors = async (req, res) => {
  try {
    const { search, specialization, page = 1, limit = 10 } = req.query;
    let query = { user: req.user.id };

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (specialization) {
      query.specialization = specialization;
    }

    const doctors = await Doctor.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Doctor.countDocuments(query);

    res.json({
      doctors,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ _id: req.params.id, user: req.user.id });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createDoctor = async (req, res) => {
  try {
    const { name, specialization, hospital, phone, email, address, notes } = req.body;
    if (!name || !specialization) {
      return res.status(400).json({ message: "Name and specialization are required" });
    }
    const doctor = await Doctor.create({
      user: req.user.id,
      name,
      specialization,
      hospital,
      phone,
      email,
      address,
      notes,
    });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDoctors, getDoctor, createDoctor, updateDoctor, deleteDoctor };