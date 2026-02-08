import type { NextFunction, Request, Response } from "express";
import { Order } from "../model/order.model.js";
import { Product } from "../model/product.model.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import type { CreateOrderDto } from "../dto/order.dto.js";


Order.sync({force: false})

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;
    const filter = (userRole === 'admin' || userRole === 'superAdmin') ? {} : { userId };

    const orders = await Order.findAll({
      where: filter,
      include: [{ model: Product, attributes: ['name', 'price', 'image'] }],
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

export const getOneOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    const order = await Order.findByPk(Number(id), { include: [Product] });
    if (!order) return next(CustomErrorHandler.NotFound("Buyurtma topilmadi"));
    
    if (order.userId !== userId && !['admin', 'superAdmin'].includes(userRole)) {
       return next(CustomErrorHandler.forbidden("Sizda bu ma'lumotni ko'rish huquqi yo'q"));
    }
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { productId, quantity, address }: CreateOrderDto = req.body;
    const userId = (req as any).user.id;

    const product = await Product.findByPk(productId);
    if (!product) return next(CustomErrorHandler.NotFound("Mahsulot topilmadi"));

    if (product.quantity < quantity) {
      return next(CustomErrorHandler.BadRequest("Omborda yetarli mahsulot yo'q"));
    }

    const totalPrice = product.price * quantity;
    const newOrder = await Order.create({ userId, productId, quantity, totalPrice, address });

    await product.update({ quantity: product.quantity - quantity });

    res.status(201).json({ success: true, message: "Buyurtma qabul qilindi", data: newOrder });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByPk(Number(id));
    if (!order) return next(CustomErrorHandler.NotFound("Buyurtma topilmadi"));

    if (order.status !== 'cancelled' && status === 'cancelled') {
      const product = await Product.findByPk(order.productId);
      if (product) await product.update({ quantity: product.quantity + order.quantity });
    }

    await order.update({ status });
    res.status(200).json({ success: true, message: "Holat yangilandi", data: order });
  } catch (error) {
    next(error);
  }
};