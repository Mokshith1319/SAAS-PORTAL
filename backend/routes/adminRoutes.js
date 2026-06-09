const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { getPlans, createPlan, updatePlan, deletePlan, getAllUsers, getRevenue } = require('../controllers/adminController');

const router = express.Router();

router.use(protect, authorize('Admin'));

router.route('/plans')
  .get(getPlans)
  .post(createPlan);

router.route('/plans/:id')
  .put(updatePlan)
  .delete(deletePlan);

router.get('/users', getAllUsers);
router.get('/revenue', getRevenue);

module.exports = router;
