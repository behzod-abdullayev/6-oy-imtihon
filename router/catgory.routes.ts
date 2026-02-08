import { Router, type RequestHandler } from "express";
import {
  addCategory,
  deleteCategory,
  getAllCategories,
  getOneCategory,
  updateCategory,
} from "../controller/category.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";
import { uploads } from "../utils/multer.js";
import { ControllerMiddleware } from "../middleware/controller.middleware.js"; // Kategoriya middleware-ingiz

const categoryRouter = Router();

categoryRouter.get("/get_all_categories", getAllCategories as RequestHandler);
categoryRouter.get("/get_one_category/:id", getOneCategory as RequestHandler);

categoryRouter.post(
  "/create_category",
  checkAuth as RequestHandler,
  checkRole(["admin", "superAdmin"]) as RequestHandler,
  uploads.single("image"),
  ControllerMiddleware as RequestHandler,
  addCategory as RequestHandler,
);

categoryRouter.put(
  "/update_category/:id",
  checkAuth as RequestHandler,
  checkRole(["admin", "superAdmin"]) as RequestHandler,
  uploads.single("image"),
  ControllerMiddleware as RequestHandler,
  updateCategory as RequestHandler,
);

categoryRouter.delete(
  "/delete_category/:id",
  checkAuth as RequestHandler,
  checkRole(["admin", "superAdmin"]) as RequestHandler,
  deleteCategory as RequestHandler,
);

export default categoryRouter;
