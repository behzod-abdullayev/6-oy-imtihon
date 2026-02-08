import { Router, type RequestHandler } from "express";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";
import { uploads } from "../utils/multer.js";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/pruduct.controller.js";
import { productMiddleware } from "../middleware/product.middleware.js";

const productRouter = Router();

productRouter.get("/get_all_products", getAllProducts as RequestHandler); 
productRouter.get("/get_one-product/:id", getOneProduct as RequestHandler);

const adminRoles = ["admin", "seller", "superAdmin"];

productRouter.post(
  "/add_product",
  checkAuth as RequestHandler,
  checkRole(adminRoles) as RequestHandler,
  uploads.single("image"),
  productMiddleware as RequestHandler,
  addProduct as RequestHandler
);
productRouter.put(
  "/update_product/:id",
  checkAuth as RequestHandler,
  checkRole(adminRoles) as RequestHandler,
  uploads.single("image"),
  productMiddleware as RequestHandler,
  updateProduct as RequestHandler
);

productRouter.delete(
  "/delete_product/:id",
  checkAuth as RequestHandler,
  checkRole(adminRoles) as RequestHandler,
  deleteProduct as RequestHandler
);

export default productRouter;