import { Router } from "express";
import { addCategory, deleteCategory, getAllCategories, getOneCategory, updateCategory, } from "../controller/category.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";
import { uploads } from "../utils/multer.js";
import { ControllerMiddleware } from "../middleware/controller.middleware.js"; // Kategoriya middleware-ingiz
const categoryRouter = Router();
categoryRouter.get("/get_all_categories", getAllCategories);
categoryRouter.get("/get_one_category/:id", getOneCategory);
categoryRouter.post("/create_category", checkAuth, checkRole(["admin", "superAdmin"]), uploads.single("image"), ControllerMiddleware, addCategory);
categoryRouter.put("/update_category/:id", checkAuth, checkRole(["admin", "superAdmin"]), uploads.single("image"), ControllerMiddleware, updateCategory);
categoryRouter.delete("/delete_category/:id", checkAuth, checkRole(["admin", "superAdmin"]), deleteCategory);
export default categoryRouter;
//# sourceMappingURL=catgory.routes.js.map