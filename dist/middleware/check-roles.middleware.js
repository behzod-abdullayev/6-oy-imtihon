import CustomErrorHandler from "../utils/custom-error-handler.js";
export const checkRole = (role) => {
    return (req, res, next) => {
        try {
            const user = req.user;
            if (!user || !role.includes(user.role)) {
                return next(CustomErrorHandler.UnAuthorized("Sizda ushbu amalni bajarish uchun ruxsat yo'q"));
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
//# sourceMappingURL=check-roles.middleware.js.map