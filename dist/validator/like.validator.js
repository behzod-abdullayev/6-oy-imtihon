import Joi from "joi";
export const likeSchema = Joi.object({
    productId: Joi.number().integer().positive().required().messages({
        "number.base": "Mahsulot ID raqam bo'lishi kerak",
        "any.required": "Mahsulot ID kiritilishi shart",
    }),
});
//# sourceMappingURL=like.validator.js.map