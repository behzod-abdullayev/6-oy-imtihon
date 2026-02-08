export interface UpdateProfileDto {
    username?: string;
    email?: string;
    password?: string;
    image?: string;
}
export interface ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}
export interface DeleteAccountDto {
    password: string;
}
//# sourceMappingURL=profile.dto.d.ts.map