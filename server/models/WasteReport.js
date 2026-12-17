const mongoose = require('mongoose');

const wasteReportSchema = new mongoose.Schema({
  area: {
    type: String,
    required: [true, 'Area is required'],
    trim: true,
    minlength: [2, 'Area must be at least 2 characters'],
    maxlength: [120, 'Area cannot exceed 120 characters']
  },
  landmark: {
    type: String,
    required: [true, 'Landmark is required'],
    trim: true,
    minlength: [2, 'Landmark must be at least 2 characters'],
    maxlength: [160, 'Landmark cannot exceed 160 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  wasteType: {
    type: String,
    enum: ['Household', 'Plastic', 'Construction', 'Other'],
    required: [true, 'Waste type is required']
  },
  status: {
    type: String,
    enum: ['Reported', 'In Progress', 'Collected'],
    default: 'Reported'
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    immutable: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

wasteReportSchema.index({ reportedBy: 1, date: -1 });
wasteReportSchema.index({ status: 1, date: -1 });

module.exports = mongoose.model('WasteReport', wasteReportSchema);