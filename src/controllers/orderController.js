const db = require("../config/db");

exports.createOrder = async (req, res) => {
  try {
    const {
      user_id,
      total_amount
    } = req.body;

    const [result] = await db.execute(
      `
      INSERT INTO orders(
      user_id,
      total_amount
      )
      VALUES(?,?)
      `,
      [user_id, total_amount]
    );

    res.status(201).json({
      orderId: result.insertId,
      message: "Order berhasil dibuat"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.getOrders = async (req, res) => {
  try {
    const [orders] = await db.execute(`
      SELECT
      o.*,
      u.name
      FROM orders o
      JOIN users u
      ON o.user_id = u.id
    `);

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.getOrderDetail =
async (req, res) => {
  try {
    const { id } = req.params;

    const [items] =
      await db.execute(
        `
        SELECT
        oi.*,
        p.name
        FROM order_items oi
        JOIN products p
        ON oi.product_id = p.id
        WHERE oi.order_id = ?
        `,
        [id]
      );

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};