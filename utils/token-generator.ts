import jwt from "jsonwebtoken"
import CustomErrorHandler from "./custom-error-handler.js"

export const tokenGenerator = (payload: any) => {
    try {
        return jwt.sign(payload, process.env.SECRET_KEY as string, {expiresIn: "1h"})
    } catch (error: any) {
        throw CustomErrorHandler.BadRequest(error.message)
    }
}

export const refreshToken = (payload: any) => {
    try {
        return jwt.sign(payload, process.env.REFRESH_TOKEN as string, {expiresIn: "15d"})
    } catch (error: any) {
       throw CustomErrorHandler.BadRequest(error.message)
    }
}

