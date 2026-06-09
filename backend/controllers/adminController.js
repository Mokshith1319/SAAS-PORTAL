const Plan = require('../models/Plan');
const User = require('../models/User');
const Subscription = require('../models/Subscription');

exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPlan = async (req, res) => {
  try {
    const plan = await Plan.create(req.body);
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePlan = async (req, res) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate('subscription').select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRevenue = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ status: 'active' }).populate('plan');
    const totalMonthly = subscriptions.reduce((acc, sub) => {
      if (!sub.plan) return acc;
      return acc + (sub.plan.billingCycle === 'monthly' ? sub.plan.price : sub.plan.price / 12);
    }, 0);
    res.json({ mrr: totalMonthly, totalActiveSubscriptions: subscriptions.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
