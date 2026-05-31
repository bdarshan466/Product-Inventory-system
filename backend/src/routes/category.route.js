import express from "express";
import categoryController from "../controllers/category.controller.js";
import asyncHandler from "express-async-handler";
const router = express.Router();

router.route("/")
  .get(asyncHandler(categoryController.getCategories));

export default router;
