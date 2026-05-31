import express from "express";
import productValidator from "../validation/product.validation.js";
import productController from "../controllers/product.controller.js";
import validate from "../middleware/validate.js";
import asyncHandler from "express-async-handler";
const router = express.Router(); 


router.route('/')
    .post(validate(productValidator.createProduct),asyncHandler(productController.createProduct))
    .get(validate(productValidator.getProducts), asyncHandler(productController.getProducts));

router.route('/:id')
    .delete(validate(productValidator.deleteProduct), asyncHandler(productController.deleteProduct));


export default router;