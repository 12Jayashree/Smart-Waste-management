
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
  createReport,
  getMyReports,
  updateMyReport,
  deleteMyReport
} = require('../controllers/wasteReportController');

// Submit a waste report
router.post('/', protect, createReport);

// View logged-in user's reports
router.get('/my-reports', protect, getMyReports);

// Edit user's own report
router.patch('/:id', protect, updateMyReport);

// Delete user's own report
router.delete('/:id', protect, deleteMyReport);

module.exports = router;
