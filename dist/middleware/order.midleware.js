import { orderSchema } from "../validator/order.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
export const orderMiddleware = (req, res, next) => {
    const { error } = orderSchema.validate(req.body);
    if (error) {
        return next(CustomErrorHandler.BadRequest(error.message));
    }
    next();
};
//# sourceMappingURL=order.midleware.js.map