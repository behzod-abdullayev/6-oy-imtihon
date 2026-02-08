import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import CustomErrorHandler from "../utils/custom-error-handler.js";
import { Profile } from "../model/profile.model.js";

export const checkAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(CustomErrorHandler.UnAuthorized("Tizimga kirilmagan"));
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(CustomErrorHandler.UnAuthorized("Token topilmadi"));
    }

    const decoded: any = jwt.verify(token, process.env.SECRET_KEY as string);

    const user = await Profile.findByPk(decoded.id);
    if (!user) {
      return next(CustomErrorHandler.UnAuthorized("Foydalanuvchi topilmadi"));
    }

    (req as any).user = user;
    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return next(CustomErrorHandler.UnAuthorized("Token muddati o'tgan"));
    }
    return next(CustomErrorHandler.UnAuthorized("Token yaroqsiz"));
  }
};