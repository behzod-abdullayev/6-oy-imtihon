import { likeSchema } from "../validator/like.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const likeMiddleware = (req, res, next) => {
    const { error } = likeSchema.validate(req.body);
    if (error) {
        return next(CustomErrorHandler.BadRequest(error.message));
    }
    next();
};
//# sourceMappingURL=like.middleware.js.map