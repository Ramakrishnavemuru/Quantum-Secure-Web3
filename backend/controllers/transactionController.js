const Transaction = require('../models/transactionModel');
exports.createTransaction = async (req, res) => {
  try {
    const { sender, receiver, amount } = req.body;
    const transaction = await Transaction.create({ sender, receiver, amount });
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
