import Joi from "joi";
export const changeRoleSchema = Joi.object({
    userId: Joi.number().integer().required().messages({
        "any.required": "Foydalanuvchi ID-si kiritilishi shart",
        "number.base": "Foydalanuvchi ID-si raqam bo'lishi kerak"
    }),
    newRole: Joi.string().valid('user', 'seller', 'admin', 'superAdmin').required().messages({
        "any.only": "Noto'g'ri rol kiritildi. Faqat: user, seller, admin, superAdmin",
        "any.required": "Yangi rol kiritilishi shart"
    })
});
//# sourceMappingURL=admin.validator.js.map