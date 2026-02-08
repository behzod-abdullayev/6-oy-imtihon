import type { RequestHandler } from "express"

import {Router} from "express"
import { changePassword, deleteAccount, getMe, updateProfile } from "../controller/profile.controller.js"
import { ProfileCHangePasswordMiddleware, updateProfileMiddleware } from "../middleware/profile.middleware.js"
import { checkAuth } from "../middleware/check.auth.middleware.js"
import { uploads } from "../utils/multer.js"

const profileRouter = Router()

profileRouter.get("/get_me", checkAuth, getMe as RequestHandler)
profileRouter.put("/change_password", checkAuth, ProfileCHangePasswordMiddleware, changePassword as RequestHandler )
profileRouter.put("/update_profile", checkAuth, uploads.single("image"), updateProfileMiddleware, updateProfile as RequestHandler )
profileRouter.delete("/delete_profile", checkAuth, deleteAccount as RequestHandler )

export default profileRouter