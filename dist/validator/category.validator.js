import Joi from "joi";
export const categoryValidator = Joi.object({
    title: Joi.string().trim().min(2).max(50).required().messages({
        "string.min": "kategorya nomi kamida 2 ta harfdan iborat bolishi kerak",
        "string.empty": "kategorya nomi bo'sh bolishi mumkin emas",
        "any.required": "kategorya nomini kiritish shart",
    }),
    image: Joi.string().trim().required().max(255).messages({
        "string.empty": "image bo'lishi shart",
    }),
    description: Joi.string().trim().min(2).max(1000).required().messages({
        "string.min": "description kamida 2 ta belgidan iborat bo'lishi kerak",
        "string.max": "description maksimal 1000 ta belgidan iborat bo'lishi kerak",
    }),
    attributes: Joi.object().unknown(true).optional(),
}).unknown(true);
//# sourceMappingURL=category.validator.js.map