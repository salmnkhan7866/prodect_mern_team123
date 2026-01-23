
import express from "express";
import  createProduct  from "../controllers/productController.js";
import  { getAllProducts }  from "../controllers/productController.js";
import { updateProduct }  from "../controllers/productController.js";
import { deleteProduct }  from "../controllers/productController.js";
const router = express.Router();

router.post('/create', createProduct);
router.get('/getall', getAllProducts);
router.put('/update/:id', updateProduct);
router.delete('/delete/:id', deleteProduct);
 
export default router;