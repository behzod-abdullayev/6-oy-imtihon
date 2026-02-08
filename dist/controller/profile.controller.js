import { Profile } from "../model/profile.model.js";
import CustomErrorHandler from "../utils/custom-error-handler.js";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";
// 1. GET ME
export const getMe = async (req, res, next) => {
    try {
        const { id } = req.user;
        const user = await Profile.findByPk(id, {
            attributes: { exclude: ["password", "otp", "otpTime", "refreshToken"] },
        });
        if (!user)
            return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));
        return res.status(200).json(user);
    }
    catch (error) {
        next(error);
    }
};
// 2. UPDATE PROFILE
export const updateProfile = async (req, res, next) => {
    try {
        const { id } = req.user;
        const { username, email, password } = req.body;
        const user = await Profile.findByPk(id);
        if (!user)
            return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));
        if (email && email !== user.email) {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                if (req.file)
                    fs.unlinkSync(req.file.path);
                return next(CustomErrorHandler.BadRequest("Parol noto'g'ri, emailni o'zgartirib bo'lmaydi"));
            }
            user.isVerified = false;
        }
        if (req.file) {
            if (user.image) {
                const oldImagePath = path.join(process.cwd(), user.image);
                if (fs.existsSync(oldImagePath))
                    fs.unlinkSync(oldImagePath);
            }
            user.image = req.file.path;
        }
        user.username = username || user.username;
        user.email = email || user.email;
        await user.save();
        return res.status(200).json({ success: true, message: "Profil yangilandi", data: user });
    }
    catch (error) {
        if (req.file)
            fs.unlinkSync(req.file.path);
        next(error);
    }
};
// 3. CHANGE PASSWORD
export const changePassword = async (req, res, next) => {
    try {
        const { id } = req.user;
        const { currentPassword, newPassword } = req.body;
        const user = await Profile.findByPk(id);
        if (!user)
            return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch)
            return next(CustomErrorHandler.BadRequest("Hozirgi parol noto'g'ri"));
        user.password = await bcrypt.hash(newPassword, 12);
        await user.save();
        return res.status(200).json({ success: true, message: "Parol yangilandi" });
    }
    catch (error) {
        next(error);
    }
};
// 4. DELETE ACCOUNT
export const deleteAccount = async (req, res, next) => {
    try {
        const { id } = req.user;
        const { password } = req.body;
        const user = await Profile.findByPk(id);
        if (!user)
            return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return next(CustomErrorHandler.BadRequest("Parol noto'g'ri"));
        if (user.image) {
            const imagePath = path.join(process.cwd(), user.image);
            if (fs.existsSync(imagePath))
                fs.unlinkSync(imagePath);
        }
        await user.destroy();
        return res.status(200).json({ success: true, message: "Hisob o'chirildi" });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=profile.controller.js.map