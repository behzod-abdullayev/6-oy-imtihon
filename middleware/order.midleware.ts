import type { NextFunction, Request, Response } from "express";
import { orderSchema } from "../validator/order.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export const orderMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const { error } = orderSchema.validate(req.body);
  if (error) {

    return next(CustomErrorHandler.BadRequest(error.message ));
  }
  next();
};