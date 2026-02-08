export interface RegisterAuthDto {
    username: string;
    email: string;
    password: string;
}
export interface VerifyAuthDto {
    email: string;
    otp: string;
}
export interface LoginAuthDto {
    email: string;
    password: string;
}
export interface ForgotPasswordAuthDto {
    email: string;
}
export interface ResetPasswordAuthDto {
    email: string;
    otp: string;
    newPassword: string;
    confirmPassword: string;
}
export interface ResendOtpAuthDto {
    email: string;
}
export interface LogoutAuthDto {
    refreshToken: string;
}
//# sourceMappingURL=auth.dto.d.ts.map