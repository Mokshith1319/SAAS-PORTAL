const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { getTeam, getUsage } = require('../controllers/managerController');

const router = express.Router();

router.use(protect, authorize('Manager', 'Admin')); // Admin can also view manager stuff if needed

router.get('/team', getTeam);
router.get('/usage', getUsage);

module.exports = router;
