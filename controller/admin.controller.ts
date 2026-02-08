import type { NextFunction, Request, Response } from "express";
import { Profile } from "../model/main.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import type { ChangeRoleDto } from "../dto/admin.dto.js";



export const changeUserRole = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, newRole }: ChangeRoleDto = req.body;
    const currentAdminRole = (req as any).user.role;

    const userToUpdate = await Profile.findByPk(userId);
    if (!userToUpdate) return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));

    if (currentAdminRole === 'superAdmin') {
      userToUpdate.role = newRole;
      await userToUpdate.save();
      return res.status(200).json({ success: true, message: `Rol muvaffaqiyatli ${newRole}ga o'zgartirildi` });
    }


    if (currentAdminRole === 'admin') {

      if (userToUpdate.role === 'superAdmin' || userToUpdate.role === 'admin') {
        return next(CustomErrorHandler.forbidden("Siz admin yoki superAdmin rollarini boshqara olmaysiz"));
      }

      if (newRole === 'superAdmin' || newRole === 'admin') {
        return next(CustomErrorHandler.forbidden("Siz faqat user yoki seller rollarini bera olasiz"));
      }

      userToUpdate.role = newRole;
      await userToUpdate.save();
      return res.status(200).json({ success: true, message: `Rol muvaffaqiyatli ${newRole}ga o'zgartirildi` });
    }

    return next(CustomErrorHandler.forbidden("Ruxsat berilmadi"));
  } catch (error) {
    next(error);
  }
};