
const WasteReport = require('../models/WasteReport');
const mongoose = require('mongoose');

const statuses = ['Reported', 'In Progress', 'Collected'];

async function getAllReports(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) {
      if (!statuses.includes(req.query.status)) return res.status(400).json({ message: 'Invalid status filter' });
      filter.status = req.query.status;
    }
    const reports = await WasteReport.find(filter)
      .populate('reportedBy', 'name email')
      .sort({ date: -1 });
    return res.json(reports);
  } catch (error) {
    return next(error);
  }
}

async function getReportStats(req, res, next) {
  try {
    const counts = await WasteReport.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    const stats = { total: 0, reported: 0, inProgress: 0, collected: 0 };
    const countKey = { Reported: 'reported', 'In Progress': 'inProgress', Collected: 'collected' };
    for (const item of counts) {
      stats[countKey[item._id]] = item.count;
      stats.total += item.count;
    }
    return res.json({
      total: stats.total,
      reported: stats.reported,
      inProgress: stats.inProgress,
      collected: stats.collected
    });
  } catch (error) {
    return next(error);
  }
}

async function updateReportStatus(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid report identifier' });
    }
    const status = req.body?.status;
    if (!statuses.includes(status)) return res.status(400).json({ message: 'Invalid report status' });
    const previousStatus = { 'In Progress': 'Reported', Collected: 'In Progress' }[status];
    if (!previousStatus) return res.status(400).json({ message: 'Status must advance one step at a time' });

    const report = await WasteReport.findOneAndUpdate(
      { _id: req.params.id, status: previousStatus },
      { $set: { status } },
      { new: true, runValidators: true }
    ).populate('reportedBy', 'name email');
    if (!report) {
      const exists = await WasteReport.exists({ _id: req.params.id });
      if (!exists) return res.status(404).json({ message: 'Report not found' });
      return res.status(409).json({ message: 'Status can only advance from Reported to In Progress to Collected' });
    }
    return res.json({
      message: 'Report status updated successfully',
      report
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteReport(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid report identifier' });
    }
    const report = await WasteReport.findByIdAndDelete(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    return res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAllReports,
  getReportStats,
  updateReportStatus,
  deleteReport
};
