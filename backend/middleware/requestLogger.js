import fs from "fs";
import { ACCESS_LOG_FILE, ERROR_LOG_FILE } from "../config/appConfig.js";

function appendLog(filePath, message) {
    fs.appendFile(filePath, `${message}\n`, (error) => {
        if (error) {
            console.error("Log write failed:", error);
        }
    });
}

export function requestLogger(req, res, next) {
    const start = Date.now();
    res.on("finish", () => {
        const userTag = req.user ? `${req.user.id}:${req.user.email}` : "anonymous";
        const duration = Date.now() - start;
        const line = `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | ${res.statusCode} | ${userTag} | ${duration}ms`;
        appendLog(ACCESS_LOG_FILE, line);
    });
    next();
}

export function logError(error, context = "") {
    const timestamp = new Date().toISOString();
    const message = [timestamp, context, error?.stack || error?.message || String(error)]
        .filter(Boolean)
        .join(" | ");
    appendLog(ERROR_LOG_FILE, message);
}
