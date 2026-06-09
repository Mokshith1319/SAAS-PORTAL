const User = require('../models/User');

exports.getTeam = async (req, res) => {
  try {
    const teamMembers = await User.find({ teamId: req.user._id }).populate({
      path: 'subscription',
      populate: { path: 'plan' }
    }).select('-password');
    res.json(teamMembers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsage = async (req, res) => {
  try {
    // Mock usage data
    const teamMembers = await User.find({ teamId: req.user._id });
    const usageData = teamMembers.map(member => ({
      name: member.name,
      apiCalls: Math.floor(Math.random() * 10000),
      storageUsedGb: Math.floor(Math.random() * 50)
    }));
    res.json(usageData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
