const db = require("../config/db");

exports.addToCart = async (
  req,
  res
) => {
  try {
    const userId = req.user.id;

    const {
      product_id,
      quantity
    } = req.body;

    let [cart] = await db.execute(
      "SELECT * FROM carts WHERE user_id=?",
      [userId]
    );

    let cartId;

    if (cart.length === 0) {
      const [result] =
        await db.execute(
          `
          INSERT INTO carts(user_id)
          VALUES(?)
          `,
          [userId]
        );

      cartId = result.insertId;
    } else {
      cartId = cart[0].id;
    }

    await db.execute(
      `
      INSERT INTO cart_items(
      cart_id,
      product_id,
      quantity
      )
      VALUES(?,?,?)
      `,
      [
        cartId,
        product_id,
        quantity
      ]
    );

    res.json({
      message:
        "Produk masuk keranjang"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};