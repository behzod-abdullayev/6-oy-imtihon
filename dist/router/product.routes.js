import { Router } from "express";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";
import { uploads } from "../utils/multer.js";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/pruduct.controller.js";
import { productMiddleware } from "../middleware/product.middleware.js";
const productRouter = Router();
productRouter.get("/get_all_products", getAllProducts);
productRouter.get("/get_one-product/:id", getOneProduct);
const adminRoles = ["admin", "seller", "superAdmin"];
productRouter.post("/add_product", checkAuth, checkRole(adminRoles), uploads.single("image"), productMiddleware, addProduct);
productRouter.put("/update_product/:id", checkAuth, checkRole(adminRoles), uploads.single("image"), productMiddleware, updateProduct);
productRouter.delete("/delete_product/:id", checkAuth, checkRole(adminRoles), deleteProduct);
export default productRouter;
//# sourceMappingURL=product.routes.js.map