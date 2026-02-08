import { logger } from "../utils/logger.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
const errorHandler = (err, req, res, next) => {
    let status = err.status || 500;
    let message = err.message || "Internal Server Error";
    let errors = err.errors || [];
    if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
        status = 400;
        message = err.errors
            .map((e) => {
            switch (e.path) {
                case "title":
                    return e.type === "unique violation"
                        ? "Bunday nomli kategoriya allaqachon mavjud!"
                        : "Kategoriya nomi majburiy!";
                case "image":
                    return "Rasm yuklash majburiy!";
                case "description":
                    return "Tavsif kiritilishi shart!";
                default:
                    return e.message;
            }
        })
            .join(", ");
    }
    logger.error({
        message: message,
        status: status,
        url: req.originalUrl,
        method: req.method,
        ip: req.ip,
        stack: err.stack,
    });
    if (err instanceof CustomErrorHandler) {
        return res.status(status).json({
            success: false,
            message: message,
            errors: errors,
        });
    }
    return res.status(status).json({
        success: false,
        message: message,
        ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
    });
};
export default errorHandler;
//# sourceMappingURL=error-handler.js.map