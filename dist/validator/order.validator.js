import Joi from "joi";
export const orderSchema = Joi.object({
    productId: Joi.number().integer().positive().required().messages({
        "number.base": "Mahsulot ID raqam bo'lishi kerak",
        "number.integer": "Mahsulot ID butun son bo'lishi kerak",
        "number.positive": "Mahsulot ID noto'g'ri",
        "any.required": "Mahsulot ID-si (productId) kiritilishi shart",
    }),
    quantity: Joi.number().integer().min(1).required().messages({
        "number.base": "Mahsulot miqdori raqam bo'lishi kerak",
        "number.min": "Kamida 1 ta mahsulot buyurtma qilishingiz kerak",
        "any.required": "Mahsulot miqdori (quantity) kiritilishi shart",
    }),
    address: Joi.string().min(10).max(500).trim().required().messages({
        "string.empty": "Yetkazib berish manzili bo'sh bo'lmasligi kerak",
        "string.min": "Manzil juda qisqa (kamida 10 ta belgi kiriting)",
        "string.max": "Manzil juda uzun",
        "any.required": "Yetkazib berish manzili kiritilishi shart",
    }),
    phoneNumber: Joi.string()
        .pattern(/^\+998[389][012345789]\d{7}$/)
        .optional()
        .messages({
        "string.pattern.base": "Telefon raqami noto'g'ri formatda (+998XXXXXXXXX)",
    }),
});
//# sourceMappingURL=order.validator.js.map