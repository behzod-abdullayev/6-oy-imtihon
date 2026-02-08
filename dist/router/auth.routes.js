import { forgotPassword, login, logout, register, resendOtp, resetPassword, verify } from "../controller/auth.controller.js";
import { Router } from "express";
const authRouter = Router();
authRouter.post("/register", register);
authRouter.post("/verify", verify);
authRouter.post("/login", login);
authRouter.post("/forgot_password", forgotPassword);
authRouter.post("/reset_password", resetPassword);
authRouter.post("/resend_otp", resendOtp);
authRouter.post("/logout", logout);
export default authRouter;
//# sourceMappingURL=auth.routes.js.map