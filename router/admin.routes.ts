import { Router, type RequestHandler } from "express";
import { changeUserRole } from "../controller/admin.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { restrictTo, validateChangeRole } from "../middleware/admin.middleware.js";

const adminRouter = Router();

adminRouter.post(
  "/change_role",
  checkAuth as RequestHandler,
  restrictTo('admin', 'superAdmin') as RequestHandler,
  validateChangeRole as RequestHandler,
  changeUserRole as RequestHandler
);

export default adminRouter;