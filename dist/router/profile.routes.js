import { Router } from "express";
import { changePassword, deleteAccount, getMe, updateProfile } from "../controller/profile.controller.js";
import { ProfileCHangePasswordMiddleware, updateProfileMiddleware } from "../middleware/profile.middleware.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { uploads } from "../utils/multer.js";
const profileRouter = Router();
profileRouter.get("/get_me", checkAuth, getMe);
profileRouter.put("/change_password", checkAuth, ProfileCHangePasswordMiddleware, changePassword);
profileRouter.put("/update_profile", checkAuth, uploads.single("image"), updateProfileMiddleware, updateProfile);
profileRouter.delete("/delete_profile", checkAuth, deleteAccount);
export default profileRouter;
//# sourceMappingURL=profile.routes.js.map