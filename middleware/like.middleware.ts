import type { NextFunction, Request, Response } from "express";
import { likeSchema } from "../validator/like.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export const likeMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const { error } = likeSchema.validate(req.body);
  if (error) {
    return next(CustomErrorHandler.BadRequest(error.message));
  }
  next();
};