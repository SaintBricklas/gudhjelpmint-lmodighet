const express = require('express');
const { userDashboard, adminDashboard } = require('../controllers/dashController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/user', authenticateToken, userDashboard);
router.get('/admin', authenticateToken, authorizeRole('admin'), adminDashboard);

module.exports = router;
