import jwt from "jsonwebtoken";
import { JWT_SECRET, TOKEN_EXPIRES_IN } from "../config/appConfig.js";

export function buildAuthPayload(user) {
    return {
        id: user.id,
        email: user.email,
        name: user.name
    };
}

export function createToken(user) {
    return jwt.sign(buildAuthPayload(user), JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
}
