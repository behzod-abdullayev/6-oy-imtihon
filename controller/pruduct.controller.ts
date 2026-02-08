import type { NextFunction, Request, Response } from "express";
import { logger } from "../utils/logger.js";
import { Product } from "../model/product.model.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import type { CreateProductDto, UpdateProductDto } from "../dto/product.dto.js";
import fs from "fs";
import path from "path";
import { Op } from "sequelize";


export const getAllProducts = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const offset = (page - 1) * limit;


        const search = req.query.search ? String(req.query.search).trim() : "";
        const minPrice = req.query.minPrice ? Number(req.query.minPrice) : null;
        const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : null;
        const categoryId = req.query.categoryId ? Number(req.query.categoryId) : null;

        let whereClause: any = {};

        if (search) {
            whereClause[Op.or] = [
                { title: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (minPrice !== null || maxPrice !== null) {
            whereClause.price = {};
            if (minPrice !== null) whereClause.price[Op.gte] = minPrice; // >= minPrice
            if (maxPrice !== null) whereClause.price[Op.lte] = maxPrice; // <= maxPrice
        }

        if (categoryId) {
            whereClause.categoryId = categoryId;
        }

        const { count, rows: products } = await Product.findAndCountAll({
            where: whereClause,
            limit,
            offset,
            order: [['createdAt', 'DESC']],
            distinct: true
        });


        const totalPage = Math.ceil(count / limit) || 0;

        res.status(200).json({
            success: true,
            totalItems: count,
            totalPage,
            currentPage: page,
            next: page < totalPage ? page + 1 : null,
            prev: page > 1 ? page - 1 : null,
            data: products
        });

    } catch (error) {
        logger.error(error);
        next(error);
    }
};

export const getOneProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(Number(id));

        if (!product) {
            return next(CustomErrorHandler.NotFound("Bunday mahsulot topilmadi"));
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        logger.error(error);
        next(error);
    }
};


export const addProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            return next(CustomErrorHandler.BadRequest("Rasm yuklash majburiy"));
        }

        const { title, price, categoryId, quantity, description, ...attributes } = req.body;
        
        const imagePath = req.file.path.replace(/\\/g, "/");

        const newProduct = await Product.create({
            title,
            price,
            categoryId,
            quantity,
            description,
            image: imagePath,
            attributes: attributes 
        });

        res.status(201).json({
            success: true,
            message: "Mahsulot muvaffaqiyatli qo'shildi",
            data: newProduct
        });
    } catch (error) {
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        logger.error(error);
        next(error);
    }
};

export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(Number(id));

        if (!product) {
            if (req.file) fs.unlinkSync(req.file.path);
            return next(CustomErrorHandler.NotFound("Mahsulot topilmadi"));
        }

        const { title, price, categoryId, quantity, description, ...attributes } = req.body;

        const updateData: any = {};
        if (title) updateData.title = title;
        if (price) updateData.price = price;
        if (categoryId) updateData.categoryId = categoryId;
        if (quantity) updateData.quantity = quantity;
        if (description) updateData.description = description;

        if (Object.keys(attributes).length > 0) {
            updateData.attributes = attributes;
        }

        if (req.file) {
            if (product.image) {
                const oldImgPath = path.resolve(product.image);
                if (fs.existsSync(oldImgPath)) fs.unlinkSync(oldImgPath);
            }
            updateData.image = req.file.path.replace(/\\/g, "/");
        }

        await product.update(updateData);

        res.status(200).json({
            success: true,
            message: "Mahsulot muvaffaqiyatli yangilandi",
            data: product
        });
    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path);
        logger.error(error);
        next(error);
    }
};
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(Number(id));

        if (!product) {
            return next(CustomErrorHandler.NotFound("Mahsulot topilmadi"));
        }

        if (product.image) {
            const productImgPath = path.resolve(product.image);
            if (fs.existsSync(productImgPath)) {
                fs.unlinkSync(productImgPath);
            }
        }

        await product.destroy();

        res.status(200).json({
            success: true,
            message: "Mahsulot muvaffaqiyatli o'chirildi"
        });
    } catch (error) {
        logger.error(error);
        next(error);
    }
};