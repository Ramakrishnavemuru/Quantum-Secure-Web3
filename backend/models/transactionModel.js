const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Transaction = sequelize.define('Transaction', {
  sender: { type: DataTypes.STRING, allowNull: false },
  receiver: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
});
module.exports = Transaction;