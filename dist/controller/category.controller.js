import { logger } from "../utils/logger.js";
import { Category } from "../model/category.model.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import { Product } from "../model/product.model.js";
import fs from "fs";
import path from "path";
export const getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    }
    catch (error) {
        logger.error(error);
        next(error);
    }
};
export const getOneCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await Category.findByPk(id);
        if (!category) {
            return next(CustomErrorHandler.NotFound("bundan nomli categorya mavjud emas"));
        }
        const products = await Product.findAll({
            where: { categoryId: id },
            attributes: ["title", "image"],
        });
        res.status(200).json({
            success: true,
            category: category,
            products: products,
        });
    }
    catch (error) {
        logger.error(error);
        next(error);
    }
};
export const addCategory = async (req, res, next) => {
    try {
        if (!req.file) {
            return next(CustomErrorHandler.BadRequest("Rasm yuklash majburiy!"));
        }
        const { title, description, ...attributes } = req.body;
        const imagePath = req.file.path.replace(/\\/g, "/");
        const newCategory = await Category.create({
            title,
            image: imagePath,
            description,
            attributes
        });
        res.status(201).json({
            success: true,
            message: "Kategoriya muvaffaqiyatli qo'shildi",
            data: newCategory,
        });
    }
    catch (error) {
        logger.error(error);
        next(error);
    }
};
export const updateCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const category = await Category.findByPk(Number(id));
        if (!category) {
            if (req.file)
                fs.unlinkSync(req.file.path);
            return next(CustomErrorHandler.NotFound("Kategoriya topilmadi"));
        }
        const { title, description } = req.body;
        const updateData = {};
        if (title)
            updateData.title = title;
        if (description)
            updateData.description = description;
        if (req.file) {
            if (category.image) {
                const oldImgPath = path.join(process.cwd(), category.image);
                if (fs.existsSync(oldImgPath)) {
                    fs.unlinkSync(oldImgPath);
                }
            }
            updateData.image = `uploads/${req.file.filename}`;
        }
        await category.update(updateData);
        res.status(200).json({
            success: true,
            message: "Kategoriya muvaffaqiyatli yangilandi",
            data: category,
        });
    }
    catch (error) {
        if (req.file)
            fs.unlinkSync(req.file.path);
        logger.error(error);
        next(error);
    }
};
export const deleteCategory = async (req, res, next) => {
    try {
        const { id } = req.params;
        const categoryId = Number(id);
        const category = await Category.findByPk(categoryId);
        if (!category) {
            return next(CustomErrorHandler.NotFound("Kategoriya topilmadi"));
        }
        const products = await Product.findAll({ where: { categoryId } });
        for (const product of products) {
            if (product.image) {
                const productImgPath = path.join(process.cwd(), product.image);
                if (fs.existsSync(productImgPath)) {
                    fs.unlinkSync(productImgPath);
                }
            }
        }
        await Product.destroy({ where: { categoryId } });
        if (category.image) {
            const categoryImgPath = path.join(process.cwd(), category.image);
            if (fs.existsSync(categoryImgPath)) {
                fs.unlinkSync(categoryImgPath);
            }
        }
        await category.destroy();
        res.status(200).json({
            success: true,
            message: "Kategoriya va unga tegishli mahsulotlar muvaffaqiyatli o'chirildi",
        });
    }
    catch (error) {
        logger.error(error);
        next(error);
    }
};
//# sourceMappingURL=category.controller.js.map