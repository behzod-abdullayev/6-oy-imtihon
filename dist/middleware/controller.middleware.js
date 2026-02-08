import { logger } from "../utils/logger.js";
import { categoryValidator } from "../validator/category.validator.js";
import fs from "fs";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const ControllerMiddleware = (req, res, next) => {
    try {
        if (req.body.data) {
            req.body = JSON.parse(req.body.data);
        }
        if (req.file) {
            req.body.image = req.file.path.replace(/\\/g, "/");
        }
        let schema = categoryValidator;
        if (req.method === "PUT" || req.method === "PATCH") {
            schema = categoryValidator.fork(Object.keys(categoryValidator.describe().keys), (field) => field.optional());
        }
        const { error } = schema.validate(req.body);
        if (error) {
            if (req.file && fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }
            return next(CustomErrorHandler.BadRequest(error.message));
        }
        next();
    }
    catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        logger.error(error);
        next(error);
    }
};
//# sourceMappingURL=controller.middleware.js.map