const express = require("express");
const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const upload =
require("../middleware/upload");

const productController =
require("../controllers/productController");

router.get(
  "/",
  productController.getProducts
);

router.get(
  "/:id",
  productController.getProductById
);

router.post(
  "/",
  auth,
  admin,
  upload.single("image"),
  productController.createProduct
);

router.put(
  "/:id",
  auth,
  admin,
  upload.single("image"),
  productController.updateProduct
);

router.delete(
  "/:id",
  auth,
  admin,
  productController.deleteProduct
);

module.exports = router;