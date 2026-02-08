import fs from "fs";
import { logger } from "../utils/logger.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import { productValidator } from "../validator/product .validator.js";
export const productMiddleware = (req, res, next) => {
    try {
        // 1. JSON ma'lumotlarni o'qib olish
        if (req.body.data) {
            try {
                req.body = JSON.parse(req.body.data);
            }
            catch (e) {
                if (req.file)
                    fs.unlinkSync(req.file.path);
                return next(CustomErrorHandler.BadRequest("Ma'lumotlar formati noto'g'ri (JSON kutilmoqda)"));
            }
        }
        if (req.file) {
            req.body.image = req.file.path.replace(/\\/g, "/");
        }
        let schema = productValidator;
        if (req.method === "PUT" || req.method === "PATCH") {
            schema = productValidator.fork(Object.keys(productValidator.describe().keys), (field) => field.optional());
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
//# sourceMappingURL=product.middleware.js.map