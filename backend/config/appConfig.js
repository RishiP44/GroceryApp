import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendRoot = path.join(__dirname, "..");
const projectRoot = path.join(backendRoot, "..");

export const PORT = process.env.PORT || 3000;
export const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/groceryapp";

// JWT_SECRET must be set in production
const nodeEnv = process.env.NODE_ENV || "development";
if (nodeEnv === "production" && !process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required in production");
}
export const JWT_SECRET = process.env.JWT_SECRET || "dev-jwt-secret-change-me";
export const TOKEN_EXPIRES_IN = "7d";
export const AUTO_SEED_TASKS = process.env.AUTO_SEED_TASKS === "true";

export const LOG_DIR = path.join(backendRoot, "logs");
export const ACCESS_LOG_FILE = path.join(LOG_DIR, "access.log");
export const ERROR_LOG_FILE = path.join(LOG_DIR, "error.log");
export const FALLBACK_DB_DIR = path.join(projectRoot, "data", "mongodb-fallback");
export const FRONTEND_DIR = path.join(projectRoot, "frontend");

fs.mkdirSync(LOG_DIR, { recursive: true });
fs.mkdirSync(FALLBACK_DB_DIR, { recursive: true });
