import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import { PORT, AUTO_SEED_TASKS, FRONTEND_DIR, FALLBACK_DB_DIR } from "./config/appConfig.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { User } from "./models/User.js";
import { Task } from "./models/Task.js";
import { authRequired } from "./middleware/authRequired.js";
import { requestLogger, logError } from "./middleware/requestLogger.js";
import { createToken } from "./utils/auth.js";
import { asyncHandler } from "./utils/asyncHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(requestLogger);
app.use(express.static(FRONTEND_DIR));

async function seedInitialDataIfEnabled() {
    if (!AUTO_SEED_TASKS) {
        console.log("AUTO_SEED_TASKS is disabled. Startup skips default seed data.");
        return;
    }

    const seedEmail = "seed@example.com";
    let seedUser = await User.findOne({ email: seedEmail });
    if (!seedUser) {
        seedUser = await User.create({
            name: "Seed User",
            email: seedEmail,
            passwordHash: "$2a$10$eP4OHrW5Nn2LBOQ8mMwkJefY5i8MALC4Esli6z5IozQ5JIVhnkzJ2"
        });
    }

    const taskCount = await Task.countDocuments({ ownerUserId: seedUser._id });
    if (taskCount === 0) {
        await Task.insertMany([
            { ownerUserId: seedUser._id, name: "Milk", quantity: 1, category: "Dairy", purchased: false },
            { ownerUserId: seedUser._id, name: "Eggs", quantity: 12, category: "Dairy", purchased: false },
            { ownerUserId: seedUser._id, name: "Bananas", quantity: 6, category: "Produce", purchased: false },
            { ownerUserId: seedUser._id, name: "Bread", quantity: 1, category: "Bakery", purchased: true }
        ]);
        console.log("Seeded initial tasks.");
    }
}

app.get("/api", (_req, res) => {
    res.json({
        ok: true,
        routes: [
            "POST /api/auth/register",
            "POST /api/auth/login",
            "GET /api/auth/me",
            "GET /api/items",
            "POST /api/items",
            "GET /api/items/:id",
            "PUT /api/items/:id",
            "PATCH /api/items/:id/toggle",
            "DELETE /api/items/:id",
            "GET /api/health"
        ]
    });
});

app.post("/api/auth/register", asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ error: "name is required" });
    }
    if (!email || typeof email !== "string" || !email.trim()) {
        return res.status(400).json({ error: "email is required" });
    }
    if (!password || typeof password !== "string" || password.length < 6) {
        return res.status(400).json({ error: "password must be at least 6 characters" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
        return res.status(409).json({ error: "email already exists" });
    }

    const bcrypt = await import("bcryptjs");
    const passwordHash = await bcrypt.default.hash(password, 10);
    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        passwordHash
    });

    const token = createToken(user);
    return res.status(201).json({
        user: user.toJSON(),
        token,
        tokenType: "Bearer"
    });
}));

app.post("/api/auth/login", asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "email and password are required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
        return res.status(401).json({ error: "invalid credentials" });
    }

    const bcrypt = await import("bcryptjs");
    const valid = await bcrypt.default.compare(password, user.passwordHash);
    if (!valid) {
        return res.status(401).json({ error: "invalid credentials" });
    }

    const token = createToken(user);
    return res.json({
        user: user.toJSON(),
        token,
        tokenType: "Bearer"
    });
}));

app.get("/api/auth/me", authRequired, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }
    return res.json({ user: user.toJSON() });
}));

app.get("/api/items", authRequired, asyncHandler(async (req, res) => {
    const { purchased } = req.query;
    const filter = { ownerUserId: req.user.id };
    if (purchased === "0" || purchased === "1") {
        filter.purchased = purchased === "1";
    }

    const items = await Task.find(filter).sort({ purchased: 1, createdAt: -1 });
    return res.json(items);
}));

app.get("/api/items/:id", authRequired, asyncHandler(async (req, res) => {
    const item = await Task.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    if (item.ownerUserId.toString() !== req.user.id) {
        return res.status(403).json({ error: "Forbidden: not item owner" });
    }
    return res.json(item);
}));

app.post("/api/items", authRequired, asyncHandler(async (req, res) => {
    const { name, quantity = 1, category = "Other" } = req.body;

    if (!name || typeof name !== "string") {
        return res.status(400).json({ error: "name is required" });
    }

    const qtyNum = Number(quantity);
    if (!Number.isInteger(qtyNum) || qtyNum <= 0) {
        return res.status(400).json({ error: "quantity must be a positive integer" });
    }

    const item = await Task.create({
        ownerUserId: req.user.id,
        name: name.trim(),
        quantity: qtyNum,
        category: String(category || "Other").trim(),
        purchased: false
    });

    return res.status(201).json(item);
}));

app.put("/api/items/:id", authRequired, asyncHandler(async (req, res) => {
    const { name, quantity, category, purchased } = req.body;

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
        return res.status(400).json({ error: "name, if provided, must be a non-empty string" });
    }
    if (quantity !== undefined) {
        const q = Number(quantity);
        if (!Number.isInteger(q) || q <= 0) {
            return res.status(400).json({ error: "quantity must be a positive integer" });
        }
    }
    if (purchased !== undefined && !(purchased === 0 || purchased === 1 || purchased === true || purchased === false)) {
        return res.status(400).json({ error: "purchased must be boolean-ish (0/1/true/false)" });
    }

    const item = await Task.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    if (item.ownerUserId.toString() !== req.user.id) {
        return res.status(403).json({ error: "Forbidden: not item owner" });
    }

    if (name !== undefined) item.name = name.trim();
    if (quantity !== undefined) item.quantity = Number(quantity);
    if (category !== undefined) item.category = String(category).trim();
    if (purchased !== undefined) item.purchased = purchased === true || purchased === 1;

    await item.save();
    return res.json(item);
}));

app.patch("/api/items/:id/toggle", authRequired, asyncHandler(async (req, res) => {
    const item = await Task.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    if (item.ownerUserId.toString() !== req.user.id) {
        return res.status(403).json({ error: "Forbidden: not item owner" });
    }

    item.purchased = !item.purchased;
    await item.save();
    return res.json(item);
}));

app.delete("/api/items/:id", authRequired, asyncHandler(async (req, res) => {
    const item = await Task.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    if (item.ownerUserId.toString() !== req.user.id) {
        return res.status(403).json({ error: "Forbidden: not item owner" });
    }

    await item.deleteOne();
    return res.status(204).end();
}));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use((err, req, res, _next) => {
    logError(err, `${req.method} ${req.originalUrl}`);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Internal Server Error" });
});

app.get("*", (_req, res) => {
    const indexPath = path.join(FRONTEND_DIR, "index.html");
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).json({ error: "Frontend not found" });
    }
});

async function startServer() {
    try {
        const mongoUri = await connectDatabase();
        console.log(`Connected to MongoDB at ${process.env.MONGO_URI ? mongoUri : `MongoMemoryServer persistent fallback (${FALLBACK_DB_DIR})`}.`);
        await seedInitialDataIfEnabled();

        const server = app.listen(PORT, () => {
            console.log(`Grocery Shopping List listening on http://localhost:${PORT}`);
            console.log("Use the browser for http://localhost:3000 and PowerShell/Postman for POST/PUT/PATCH/DELETE API tests.");
        });

        server.on("error", (error) => {
            logError(error, `listen:${PORT}`);
            if (error.code === "EADDRINUSE") {
                console.error(`Port ${PORT} is already in use. Stop other server process or use a different PORT.`);
            } else {
                console.error("Server listen error:", error);
            }
            process.exit(1);
        });
    } catch (error) {
        logError(error, "Mongo startup failed");
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();

process.on("uncaughtException", (error) => {
    logError(error, "uncaughtException");
});

process.on("unhandledRejection", (reason) => {
    logError(reason, "unhandledRejection");
});

process.on("SIGINT", async () => {
    await disconnectDatabase();
    process.exit(0);
});
