
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

const {
  getAllReports,
  getReportStats,
  updateReportStatus,
  deleteReport
} = require('../controllers/adminController');

// View all reports with optional status filter
router.get('/reports', protect, admin, getAllReports);

// View report statistics
router.get('/stats', protect, admin, getReportStats);

// Update report status
router.patch('/reports/:id/status', protect, admin, updateReportStatus);

// Delete report
router.delete('/reports/:id', protect, admin, deleteReport);

module.exports = router;
