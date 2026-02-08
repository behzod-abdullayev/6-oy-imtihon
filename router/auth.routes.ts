import type { RequestHandler } from "express"
import { forgotPassword, login, logout, register, resendOtp, resetPassword, verify } from "../controller/auth.controller.js"

import {Router} from "express"

const authRouter = Router()

authRouter.post("/register", register as RequestHandler)
authRouter.post("/verify", verify as RequestHandler )
authRouter.post("/login", login as RequestHandler )
authRouter.post("/forgot_password", forgotPassword as RequestHandler )
authRouter.post("/reset_password", resetPassword as RequestHandler )
authRouter.post("/resend_otp", resendOtp as RequestHandler )
authRouter.post("/logout", logout as RequestHandler )

export default authRouter