const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { getMyPlan, getBillingHistory, upgradePlan, downloadInvoice } = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.get('/plan', getMyPlan);
router.get('/history', getBillingHistory);
router.post('/upgrade', upgradePlan);
router.get('/invoice/:id/download', downloadInvoice);

module.exports = router;
