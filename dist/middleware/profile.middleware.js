import fs from "fs";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import { changePasswordValidator, updateProfileValidator } from "../validator/profile.validator.js";
import { logger } from "../utils/logger.js";
export const ProfileCHangePasswordMiddleware = (req, res, next) => {
    try {
        if (req.body.data) {
            req.body = JSON.parse(req.body.data);
        }
        const { error } = changePasswordValidator.validate(req.body);
        if (error) {
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }
            return next(CustomErrorHandler.BadRequest(error.message));
        }
        next();
    }
    catch (error) {
        logger.error(error);
        return next(error);
    }
};
export const updateProfileMiddleware = (req, res, next) => {
    try {
        if (req.body.data) {
            req.body = JSON.parse(req.body.data);
        }
        const { error } = updateProfileValidator.validate(req.body);
        if (error) {
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }
            return next(CustomErrorHandler.BadRequest(error.message));
        }
        next();
    }
    catch (error) {
        logger.error(error);
        return next(error);
    }
};
//# sourceMappingURL=profile.middleware.js.map