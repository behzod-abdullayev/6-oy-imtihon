import CustomErrorHandler from "../utils/custom-error-handler.js";
import { logger } from "../utils/logger.js";
import { forgotPasswordValidator, loginValidator, logoutValidator, registerValidator, resendOtpValidator, resetPasswordValidator, verifyValidator, } from "../validator/auth.validator.js";
import { Profile } from "../model/profile.model.js";
import bcrypt from "bcryptjs";
import { sendMessage } from "../utils/email.sender.js";
import { refreshToken, tokenGenerator } from "../utils/token-generator.js";
// 1. REGISTER
export const register = async (req, res, next) => {
    try {
        const { error, value } = registerValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { username, email, password } = value;
        const usernameExist = await Profile.findOne({ where: { username } });
        if (usernameExist)
            return next(CustomErrorHandler.conflict(`bu foydalanuchi nomi band`));
        const emailExist = await Profile.findOne({ where: { email } });
        if (emailExist)
            return next(CustomErrorHandler.conflict(`bu email band`));
        const hash = await bcrypt.hash(password, 12);
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expireTime = new Date(Date.now() + 1000 * 60 * 5);
        await Profile.create({
            username,
            email,
            password: hash,
            role: "user",
            otp: code,
            otpTime: expireTime,
            isVerified: false,
        });
        await sendMessage(email, `Emailni tasdiqlash kodi: ${code}`);
        console.log(code);
        return res.status(201).json({
            message: "emailingizga tasdiqlash kodi yuborildi",
        });
    }
    catch (error) {
        logger.error("register error", error);
        return next(error);
    }
};
// 2. VERIFY
export const verify = async (req, res, next) => {
    try {
        const { error, value } = verifyValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { email, otp } = value;
        const user = await Profile.findOne({ where: { email } });
        if (!user)
            return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));
        if (String(user.otp) !== String(otp)) {
            return next(CustomErrorHandler.BadRequest("Noto'g'ri kod kiritildiiiiiii"));
        }
        if (!user.otpTime)
            return next(CustomErrorHandler.BadRequest("Tasdiqlash muddati topilmadi"));
        const currentTime = Date.now();
        const expireTime = new Date(user.otpTime).getTime();
        if (currentTime > expireTime) {
            return next(CustomErrorHandler.BadRequest("Kodning amal qilish muddati tugagan"));
        }
        user.isVerified = true;
        user.otp = "";
        user.otpTime = null;
        await user.save();
        return res.status(200).json({
            message: "Email muvaffaqiyatli tasdiqlandi",
        });
    }
    catch (error) {
        logger.error("Verify error", error);
        return next(error);
    }
};
// 3. LOGIN
export const login = async (req, res, next) => {
    try {
        const { error, value } = loginValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { email, password } = value;
        const user = await Profile.findOne({ where: { email } });
        if (!user)
            return next(CustomErrorHandler.NotFound(`email yoki parol xato`));
        if (!user.isVerified)
            return next(CustomErrorHandler.UnAuthorized("avval emailingizni tasdiqlang"));
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return next(CustomErrorHandler.UnAuthorized("email yoki parol xato"));
        const accessToken = tokenGenerator({ id: user.id, role: user.role });
        const refresh_Token = refreshToken({ id: user.id, role: user.role });
        return res.status(200).json({
            accessToken,
            refreshToken: refresh_Token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch (error) {
        logger.error("Login error", error);
        return next(error);
    }
};
// 4. FORGOT PASSWORD
export const forgotPassword = async (req, res, next) => {
    try {
        const { error, value } = await forgotPasswordValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { email } = value;
        const user = await Profile.findOne({ where: { email } });
        if (!user)
            return next(CustomErrorHandler.NotFound("foydalanuvchi topilmadi"));
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        user.otp = code;
        user.otpTime = new Date(Date.now() + 1000 * 60 * 5);
        await user.save();
        await sendMessage(email, `Parolni tiklash uchun kod: ${code}`);
        return res.status(200).json({
            message: "Tiklash kodi yuborildi",
        });
    }
    catch (error) {
        logger.error("Forgot password error", error);
        return next(error);
    }
};
// 5. RESET PASSWORD
export const resetPassword = async (req, res, next) => {
    try {
        const { error, value } = resetPasswordValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { email, otp, newPassword, confirmPassword } = value;
        if (newPassword !== confirmPassword) {
            return next(CustomErrorHandler.BadRequest(`parollar mos kelmadi`));
        }
        const user = await Profile.findOne({ where: { email } });
        if (!user)
            return next(CustomErrorHandler.NotFound("foydalanuvchi topilmadi"));
        if (String(user.otp) !== String(otp)) {
            return next(CustomErrorHandler.BadRequest("tasdiqlash kodi notog'ri"));
        }
        const expireTime = new Date(user.otpTime).getTime();
        if (Date.now() > expireTime) {
            return next(CustomErrorHandler.BadRequest(`kodning amal qilish muddati tugagan`));
        }
        user.password = await bcrypt.hash(newPassword, 12);
        user.otp = "";
        user.otpTime = null;
        await user.save();
        return res.status(200).json({
            message: "parol muvaffaqiyatli yangilandi",
        });
    }
    catch (error) {
        logger.error("Reset password error", error);
        return next(error);
    }
};
// 6. RESEND OTP
export const resendOtp = async (req, res, next) => {
    try {
        const { error, value } = resendOtpValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { email } = value;
        const user = await Profile.findOne({ where: { email } });
        if (!user)
            return next(CustomErrorHandler.NotFound("foydalanuvchi topilmadi"));
        if (user.isVerified)
            return next(CustomErrorHandler.BadRequest(`bu foydalanuvchi tasdiqlangan`));
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        user.otp = code;
        user.otpTime = new Date(Date.now() + 1000 * 60 * 5);
        await user.save();
        await sendMessage(email, `Sizning yangi tasdiqlash kodingiz: ${code}`);
        return res.status(200).json({
            message: "tasdiqlash kodi emailingizga yuborildi",
        });
    }
    catch (error) {
        logger.error("Resend otp error", error);
        return next(error);
    }
};
// 7. LOGOUT
export const logout = async (req, res, next) => {
    try {
        const { error, value } = logoutValidator.validate(req.body);
        if (error)
            return next(CustomErrorHandler.BadRequest(error.message));
        const { refreshToken } = value;
        const user = await Profile.findOne({ where: { refreshToken: refreshToken } });
        if (!user) {
            return res.status(200).json({
                message: "muvaffaqiyatli chiqildi",
            });
        }
        user.refreshToken = null;
        await user.save();
        res.clearCookie("refreshToken");
        return res.status(200).json({
            message: "tizimdan muvaffaqiyatli chiqildi",
        });
    }
    catch (error) {
        logger.error("Logout error", error);
        return next(error);
    }
};
//# sourceMappingURL=auth.controller.js.map