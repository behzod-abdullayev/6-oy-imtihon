import Joi from "joi";
export const productValidator = Joi.object({
    title: Joi.string().trim().min(2).max(100).required().messages({
        "string.min": "title kamida 2 ta belgidan iborat bolishi kerak",
        "any.required": "title kiritilishi shart",
        "string.max": "title maksimal 100 ta belgidan iborat bo'lishi mumkin",
    }),
    price: Joi.number().positive().required(),
    categoryId: Joi.number().integer().min(1).required(),
    quantity: Joi.number().min(0).required(),
    description: Joi.string().trim().min(2).max(1000).required(),
    image: Joi.string().trim().optional().max(255).messages({
        "string.empty": "image bo'lishi shart",
    }),
    attributes: Joi.object().unknown(true).optional()
}).unknown(true);
export const productQueryValidator = Joi.object({
    page: Joi.number().integer().min(1).optional(),
    limit: Joi.number().integer().min(1).optional(),
    search: Joi.string().trim().allow('').optional(),
    minPrice: Joi.number().min(0).optional(),
    maxPrice: Joi.number().min(0).optional(),
    categoryId: Joi.number().integer().min(1).optional(),
}).unknown(true);
//# sourceMappingURL=product%20.validator.js.map