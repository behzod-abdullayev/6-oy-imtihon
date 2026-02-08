import type { NextFunction, Request, Response } from "express";
import { changeRoleSchema } from "../validator/admin.validator.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export const validateChangeRole = (req: Request, res: Response, next: NextFunction) => {
  const { error } = changeRoleSchema.validate(req.body);
  if (error) return next(CustomErrorHandler.BadRequest(error.message));
  next();
};

// Rolni tekshirish middleware
export const restrictTo = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = (req as any).user?.role;
    if (!roles.includes(userRole)) {
      return next(CustomErrorHandler.forbidden("Sizda ushbu amalni bajarish uchun ruxsat yo'q"));
    }
    next();
  };
};