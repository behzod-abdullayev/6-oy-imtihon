import { changeRoleSchema } from "../validator/admin.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const validateChangeRole = (req, res, next) => {
    const { error } = changeRoleSchema.validate(req.body);
    if (error)
        return next(CustomErrorHandler.BadRequest(error.message));
    next();
};
// Rolni tekshirish middleware
export const restrictTo = (...roles) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        if (!roles.includes(userRole)) {
            return next(CustomErrorHandler.forbidden("Sizda ushbu amalni bajarish uchun ruxsat yo'q"));
        }
        next();
    };
};
//# sourceMappingURL=admin.middleware.js.map