import type { NextFunction, Request, Response } from "express";
import CustomErrorHandler from "../utils/custom-error-handler.js";

export const checkRole = (role: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = (req as any).user;

      if (!user || !role.includes(user.role)) {
        return next(
          CustomErrorHandler.UnAuthorized("Sizda ushbu amalni bajarish uchun ruxsat yo'q")
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
