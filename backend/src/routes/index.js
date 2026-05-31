import express from "express"; 
const routes = express.Router();
import productRoute from "./product.route.js";
import categoryRoute from "./category.route.js";


routes.use("/product", productRoute);
routes.use("/category", categoryRoute);

export default routes;