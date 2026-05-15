import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/appConfig.js";

export function authRequired(req, res, next) {
    const authHeader = req.headers.authorization || "";
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            error: "Missing or invalid Authorization header. Use: Authorization: Bearer <token>"
        });
    }

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        return next();
    } catch {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}
