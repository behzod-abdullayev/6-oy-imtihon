import jwt from "jsonwebtoken";
import CustomErrorHandler from "./custom-error-handler.js";
export const tokenGenerator = (payload) => {
    try {
        return jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
export const refreshToken = (payload) => {
    try {
        return jwt.sign(payload, process.env.REFRESH_TOKEN, { expiresIn: "15d" });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=token-generator.js.map