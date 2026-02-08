import { Router } from "express";
import { changeUserRole } from "../controller/admin.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { restrictTo, validateChangeRole } from "../middleware/admin.middleware.js";
const adminRouter = Router();
adminRouter.post("/change_role", checkAuth, restrictTo('admin', 'superAdmin'), validateChangeRole, changeUserRole);
export default adminRouter;
//# sourceMappingURL=admin.routes.js.map