
const mongoose = require('mongoose');
const WasteReport = require('../models/WasteReport');

const wasteTypes = ['Household', 'Plastic', 'Construction', 'Other'];
const fields = ['area', 'landmark', 'description', 'wasteType'];

function validateReportInput(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'A report object is required' };
  }
  const keys = Object.keys(body);
  if (keys.some((key) => !fields.includes(key))) {
    return { error: 'Only area, landmark, description, and wasteType can be changed' };
  }
  const selectedFields = partial ? fields.filter((field) => Object.hasOwn(body, field)) : fields;
  if (selectedFields.length === 0) return { error: 'Provide at least one report field to update' };
  if (!partial && selectedFields.some((field) => !Object.hasOwn(body, field))) {
    return { error: 'Area, landmark, description, and waste type are required' };
  }

  const values = {};
  const limits = { area: 120, landmark: 160, description: 1000, wasteType: 30 };
  for (const field of selectedFields) {
    if (typeof body[field] !== 'string') return { error: `${field} must be text` };
    values[field] = body[field].trim();
    if (!values[field]) return { error: `${field} cannot be empty` };
    if (values[field].length > limits[field]) return { error: `${field} is too long` };
  }
  if (values.area && values.area.length < 2) return { error: 'Area must be at least 2 characters' };
  if (values.landmark && values.landmark.length < 2) return { error: 'Landmark must be at least 2 characters' };
  if (values.description && values.description.length < 10) {
    return { error: 'Description must be at least 10 characters' };
  }
  if (values.wasteType && !wasteTypes.includes(values.wasteType)) {
    return { error: 'Select a valid waste type' };
  }
  return { values };
}

function validateId(id) {
  return mongoose.isValidObjectId(id);
}

async function createReport(req, res, next) {
  try {
    const parsed = validateReportInput(req.body);
    if (parsed.error) return res.status(400).json({ message: parsed.error });
    const report = await WasteReport.create({
      ...parsed.values,
      reportedBy: req.user.id
    });
    return res.status(201).json({
      message: 'Waste report submitted successfully',
      report
    });
  } catch (error) {
    return next(error);
  }
}

async function getMyReports(req, res, next) {
  try {
    const reports = await WasteReport.find({ reportedBy: req.user.id }).sort({ date: -1 });
    return res.json(reports);
  } catch (error) {
    return next(error);
  }
}

async function updateMyReport(req, res, next) {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ message: 'Invalid report identifier' });
    const parsed = validateReportInput(req.body, true);
    if (parsed.error) return res.status(400).json({ message: parsed.error });

    const report = await WasteReport.findOneAndUpdate(
      { _id: req.params.id, reportedBy: req.user.id, status: 'Reported' },
      { $set: parsed.values },
      { new: true, runValidators: true }
    );
    if (!report) {
      const ownedReport = await WasteReport.findOne({ _id: req.params.id, reportedBy: req.user.id }).select('status');
      if (!ownedReport) return res.status(404).json({ message: 'Report not found' });
      return res.status(403).json({ message: 'Only Reported status reports can be edited' });
    }

    return res.json({
      message: 'Report updated successfully',
      report
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteMyReport(req, res, next) {
  try {
    if (!validateId(req.params.id)) return res.status(400).json({ message: 'Invalid report identifier' });
    const report = await WasteReport.findOneAndDelete({
      _id: req.params.id,
      reportedBy: req.user.id,
      status: 'Reported'
    });
    if (!report) {
      const ownedReport = await WasteReport.exists({ _id: req.params.id, reportedBy: req.user.id });
      if (!ownedReport) return res.status(404).json({ message: 'Report not found' });
      return res.status(403).json({ message: 'Only Reported status reports can be deleted' });
    }
    return res.json({ message: 'Report deleted successfully' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createReport,
  getMyReports,
  updateMyReport,
  deleteMyReport
};
