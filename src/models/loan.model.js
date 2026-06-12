const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./user.model");

const Loan = sequelize.define(
  "Loan",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },

    purpose: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        "PENDING",
        "APPROVED",
        "REJECTED"
      ),
      defaultValue: "PENDING",
    },
  },
  {
    tableName: "loans",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
  }
);

User.hasMany(Loan, {
  foreignKey: "user_id",
});

Loan.belongsTo(User, {
  foreignKey: "user_id",
});

module.exports = Loan;