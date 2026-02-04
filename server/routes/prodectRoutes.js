// import ProductData from "../controllers/productController.js";
import express from "express";
import { createProduct } from "../controllers/productController.js";
import { getAll } from "../controllers/productController.js";
import { updateProdect } from "../controllers/productController.js"

import { deleteProdect } from "../controllers/productController.js"

const router = express.Router();

router.post("/create", createProduct);
router.get("/getall", getAll);
router.put("/update/:id", updateProdect);
router.delete("/delete/:id", deleteProdect);

export default router;