const Medicine = require("../models/Medicine");

const getMedicines = async (req, res) => {
  try {
    const { search, status, sort, page = 1, limit = 10 } = req.query;
    let query = { user: req.user.id };

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (status) {
      query.status = status;
    }

    let sortOption = { createdAt: -1 };
    if (sort === "name") sortOption = { name: 1 };
    if (sort === "startDate") sortOption = { startDate: -1 };
    if (sort === "endDate") sortOption = { endDate: -1 };

    const medicines = await Medicine.find(query)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Medicine.countDocuments(query);

    res.json({
      medicines,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user.id });
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMedicine = async (req, res) => {
  try {
    const {
      name, dosage, frequency, morning, afternoon, evening, night,
      beforeFood, afterFood, startDate, endDate, instructions,
      colorTag, status, notes,
    } = req.body;

    if (!name || !dosage || !frequency || !startDate) {
      return res.status(400).json({ message: "Name, dosage, frequency, and start date are required" });
    }

    const medicine = await Medicine.create({
      user: req.user.id,
      name, dosage, frequency,
      morning: morning || false,
      afternoon: afternoon || false,
      evening: evening || false,
      night: night || false,
      beforeFood: beforeFood !== undefined ? beforeFood : true,
      afterFood: afterFood || false,
      startDate, endDate, instructions,
      colorTag: colorTag || "#8b5cf6",
      status: status || "Active",
      notes,
    });

    res.status(201).json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }
    res.json({ message: "Medicine deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logMedicineDose = async (req, res) => {
  try {
    const { time } = req.body; // "morning", "afternoon", "evening", "night"
    const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user.id });
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    const today = new Date().toISOString().split("T")[0];
    let log = medicine.logs.find((l) => l.date === today);

    if (log) {
      log[time] = true;
    } else {
      medicine.logs.push({ date: today, [time]: true });
    }

    await medicine.save();
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const takeDose = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user.id });
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    medicine.takenCount = (medicine.takenCount || 0) + 1;

    const today = new Date().toISOString().split("T")[0];
    let log = medicine.logs.find((l) => l.date === today);

    if (log) {
      log.morning = true;
    } else {
      medicine.logs.push({ date: today, morning: true });
    }

    await medicine.save();
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const missDose = async (req, res) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user.id });
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    medicine.missedCount = (medicine.missedCount || 0) + 1;

    await medicine.save();
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTodaysMedicines = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];
    const medicines = await Medicine.find({
      user: req.user.id,
      status: "Active",
      startDate: { $lte: new Date(today) },
      $or: [
        { endDate: { $gte: new Date(today) } },
        { endDate: null },
      ],
    });

    const todayLogs = medicines.map((med) => {
      const log = med.logs.find((l) => l.date === today);
      return {
        ...med.toObject(),
        todayLog: log || { date: today, morning: false, afternoon: false, evening: false, night: false },
      };
    });

    res.json(todayLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMedicines, getMedicine, createMedicine, updateMedicine,
  deleteMedicine, logMedicineDose, takeDose, missDose, getTodaysMedicines,
};
