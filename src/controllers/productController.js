const db = require("../config/db");

exports.getProducts = async (req, res) => {
  try {
    const [products] = await db.execute(`
      SELECT
      p.*,
      c.name AS category_name
      FROM products p
      LEFT JOIN categories c
      ON p.category_id = c.id
    `);

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const [products] = await db.execute(
      "SELECT * FROM products WHERE id=?",
      [id]
    );

    if (products.length === 0) {
      return res.status(404).json({
        message: "Produk tidak ditemukan"
      });
    }

    res.json(products[0]);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.createProduct = async (
  req,
  res
) => {
  try {
    const {
      category_id,
      name,
      description,
      price,
      stock
    } = req.body;

    const image =
      req.file?.filename || null;

    await db.execute(
      `
      INSERT INTO products(
      category_id,
      name,
      description,
      price,
      stock,
      image
      )
      VALUES(?,?,?,?,?,?)
      `,
      [
        category_id,
        name,
        description,
        price,
        stock,
        image
      ]
    );

    res.status(201).json({
      message:
        "Produk berhasil ditambahkan"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      category_id,
      name,
      description,
      price,
      stock
    } = req.body;

    await db.execute(
      `
      UPDATE products
      SET
      category_id=?,
      name=?,
      description=?,
      price=?,
      stock=?
      WHERE id=?
      `,
      [
        category_id,
        name,
        description,
        price,
        stock,
        id
      ]
    );

    res.json({
      message: "Produk berhasil diupdate"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await db.execute(
      "DELETE FROM products WHERE id=?",
      [id]
    );

    res.json({
      message: "Produk berhasil dihapus"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};