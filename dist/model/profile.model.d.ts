import { Model } from "sequelize";
export declare class Profile extends Model {
    id: number;
    username: string;
    email: string;
    password: string;
    role: string;
    image?: string;
    otp: string;
    otpTime: Date;
    isVerified: boolean;
    refreshToken?: string | null;
}
//# sourceMappingURL=profile.model.d.ts.map