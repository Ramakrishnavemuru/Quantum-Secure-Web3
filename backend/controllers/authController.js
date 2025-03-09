const User = require('../models/userModel');
exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.create({ username, password });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};