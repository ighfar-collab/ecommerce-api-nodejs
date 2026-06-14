const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Payment = sequelize.define("Payment", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  payment_method: {
    type: DataTypes.STRING
  },
  transaction_id: {
    type: DataTypes.STRING
  },
  amount: {
    type: DataTypes.DECIMAL(12,2)
  },
  status: {
    type: DataTypes.ENUM(
      "pending",
      "success",
      "failed"
    ),
    defaultValue: "pending"
  }
});

module.exports = Payment;