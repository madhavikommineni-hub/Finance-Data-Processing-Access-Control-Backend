const Record = require("../models/Record");

exports.createRecord = async (req, res) => {
  try {
    const record = new Record({ ...req.body, createdBy: req.user.id });
    await record.save();
    res.json({ success: true, data: record });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let filter = { createdBy: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const records = await Record.find(filter);
    res.json({ success: true, data: records });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
exports.updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record || record.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not allowed",
      });
    }

    Object.assign(record, req.body);
    await record.save();

    res.json({ success: true, data: record });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
exports.recentActivity = async (req, res) => {
  try {
    const records = await Record.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 })
      .limit(5);

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.monthlyTrends = async (req, res) => {
  try {
    const data = await Record.aggregate([
      { $match: { createdBy: req.user._id } },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" },
        },
      },
      { $sort: { "_id": 1 } },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record || record.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not allowed",
      });
    }

    await record.deleteOne();

    res.json({ success: true, message: "Record deleted" });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
exports.categoryTotals = async (req, res) => {
  try {
    const data = await Record.aggregate([
      { $match: { createdBy: req.user._id } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" },
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};