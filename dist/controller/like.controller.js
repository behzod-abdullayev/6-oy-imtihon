import { Like, Product } from "../model/main.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
Like.sync({ force: false });
export const toggleLike = async (req, res, next) => {
    try {
        const { productId } = req.body;
        const userId = Number(req.user?.id);
        if (isNaN(userId))
            return next(CustomErrorHandler.UnAuthorized("Foydalanuvchi aniqlanmadi"));
        const product = await Product.findByPk(productId);
        if (!product)
            return next(CustomErrorHandler.NotFound("Mahsulot topilmadi"));
        const existingLike = await Like.findOne({ where: { userId, productId } });
        if (existingLike) {
            await existingLike.destroy();
            return res.status(200).json({ success: true, message: "Saqlanganlardan olib tashlandi" });
        }
        await Like.create({ userId, productId });
        res.status(201).json({ success: true, message: "Saqlanganlarga qo'shildi" });
    }
    catch (error) {
        next(error);
    }
};
export const getMyLikes = async (req, res, next) => {
    try {
        const userId = Number(req.user?.id);
        if (isNaN(userId))
            return next(CustomErrorHandler.UnAuthorized("Auth error"));
        const likes = await Like.findAll({
            where: { userId },
            include: [
                {
                    model: Product,
                    attributes: ['id', 'title', 'price', 'image'],
                    required: true
                }
            ]
        });
        res.status(200).json({ success: true, data: likes });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=like.controller.js.map