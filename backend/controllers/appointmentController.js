const Appointment = require("../models/Appointment");

const getAppointments = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    let query = { user: req.user.id };

    if (search) {
      query.doctorName = { $regex: search, $options: "i" };
    }
    if (status) {
      query.status = status;
    }

    const appointments = await Appointment.find(query)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Appointment.countDocuments(query);

    res.json({
      appointments,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, user: req.user.id });
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createAppointment = async (req, res) => {
  try {
    const { doctor, doctorName, date, time, location, purpose, notes } = req.body;
    if (!doctor || !doctorName || !date || !time) {
      return res.status(400).json({ message: "Doctor, date, and time are required" });
    }

    const appointment = await Appointment.create({
      user: req.user.id,
      doctor,
      doctorName,
      date,
      time,
      location,
      purpose,
      notes,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    res.json({ message: "Appointment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTodaysAppointments = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.find({
      user: req.user.id,
      date: { $gte: today, $lt: tomorrow },
    }).sort({ time: 1 });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAppointments, getAppointment, createAppointment,
  updateAppointment, deleteAppointment, getTodaysAppointments,
};