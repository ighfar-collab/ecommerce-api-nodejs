const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Order = sequelize.define("Order", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  total_amount: {
    type: DataTypes.DECIMAL(12,2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(
      "pending",
      "paid",
      "shipped",
      "completed",
      "cancelled"
    ),
    defaultValue: "pending"
  }
});

module.exports = Order;