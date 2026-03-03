import { Router } from "express";
import {
  getProduct,
  createProduct,
  updateProduct,
  getAllProducts,
  deleteProduct,
} from "../controllers/productController.js";
const router = Router();

router.get("/product/:id", getProduct);
router.get("/product", getAllProducts);
router.post("/product", createProduct);
router.put("/product/:id", updateProduct);
router.delete("/product/:id", deleteProduct);

export { router };
