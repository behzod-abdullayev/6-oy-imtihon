import jwt from "jsonwebtoken";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import { Profile } from "../model/profile.model.js";
export const checkAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(CustomErrorHandler.UnAuthorized("Tizimga kirilmagan"));
        }
        const token = authHeader.split(" ")[1];
        if (!token) {
            return next(CustomErrorHandler.UnAuthorized("Token topilmadi"));
        }
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        const user = await Profile.findByPk(decoded.id);
        if (!user) {
            return next(CustomErrorHandler.UnAuthorized("Foydalanuvchi topilmadi"));
        }
        req.user = user;
        next();
    }
    catch (error) {
        if (error.name === "TokenExpiredError") {
            return next(CustomErrorHandler.UnAuthorized("Token muddati o'tgan"));
        }
        return next(CustomErrorHandler.UnAuthorized("Token yaroqsiz"));
    }
};
//# sourceMappingURL=check.auth.middleware.js.map