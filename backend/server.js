import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Setup paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create server
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "../frontend"))); // serves index.html

// Open (and initialize) DB
let db;
(async () => {
    db = await open({
        filename: path.join(__dirname, "grocery.db"),
        driver: sqlite3.Database
    });

    await db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1 CHECK(quantity > 0),
      category TEXT DEFAULT 'Other',
      purchased INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_items_purchased ON items(purchased);
  `);

    // Seed a few rows if empty
    const row = await db.get("SELECT COUNT(*) as c FROM items");
    if (row.c === 0) {
        await db.run(
            `INSERT INTO items (name, quantity, category, purchased)
       VALUES
        ('Milk', 1, 'Dairy', 0),
        ('Eggs', 12, 'Dairy', 0),
        ('Bananas', 6, 'Produce', 0),
        ('Bread', 1, 'Bakery', 1);`
        );
        console.log("Seeded initial items.");
    }

    // Start server *after* DB is ready
    app.listen(PORT, () => {
        console.log(`Grocery Shopping List listening on http://localhost:${PORT}`);
    });
})().catch(err => {
    console.error("Failed to open DB:", err);
    process.exit(1);
});

// ---------- REST API ----------

// GET all items (optionally filter by purchased)
app.get("/api/items", async (req, res) => {
    try {
        const { purchased } = req.query; // "0" | "1" | undefined
        let items;

        if (purchased === "0" || purchased === "1") {
            items = await db.all(
                "SELECT * FROM items WHERE purchased = ? ORDER BY created_at DESC",
                purchased
            );
        } else {
            items = await db.all(
                "SELECT * FROM items ORDER BY purchased ASC, created_at DESC"
            );
        }

        res.json(items);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to fetch items" });
    }
});

// POST create item
app.post("/api/items", async (req, res) => {
    try {
        const { name, quantity = 1, category = "Other" } = req.body;

        if (!name || typeof name !== "string") {
            return res.status(400).json({ error: "name is required" });
        }
        const qtyNum = Number(quantity);
        if (!Number.isInteger(qtyNum) || qtyNum <= 0) {
            return res.status(400).json({ error: "quantity must be a positive integer" });
        }

        const result = await db.run(
            `INSERT INTO items (name, quantity, category, purchased)
       VALUES (?, ?, ?, 0)`,
            name.trim(), qtyNum, String(category || "Other").trim()
        );
        const created = await db.get("SELECT * FROM items WHERE id = ?", result.lastID);
        res.status(201).json(created);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to create item" });
    }
});

// PUT update entire item
app.put("/api/items/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, quantity, category, purchased } = req.body;

        // Validate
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

        const current = await db.get("SELECT * FROM items WHERE id = ?", id);
        if (!current) return res.status(404).json({ error: "Item not found" });

        const next = {
            name: name !== undefined ? name.trim() : current.name,
            quantity: quantity !== undefined ? Number(quantity) : current.quantity,
            category: category !== undefined ? String(category).trim() : current.category,
            purchased:
                purchased !== undefined
                    ? (purchased === true || purchased === 1 ? 1 : 0)
                    : current.purchased
        };

        await db.run(
            `UPDATE items SET name=?, quantity=?, category=?, purchased=? WHERE id=?`,
            next.name, next.quantity, next.category, next.purchased, id
        );

        const updated = await db.get("SELECT * FROM items WHERE id = ?", id);
        res.json(updated);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to update item" });
    }
});

// PATCH toggle purchased
app.patch("/api/items/:id/toggle", async (req, res) => {
    try {
        const { id } = req.params;
        const item = await db.get("SELECT * FROM items WHERE id = ?", id);
        if (!item) return res.status(404).json({ error: "Item not found" });

        const next = item.purchased ? 0 : 1;
        await db.run("UPDATE items SET purchased=? WHERE id=?", next, id);
        const updated = await db.get("SELECT * FROM items WHERE id = ?", id);
        res.json(updated);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to toggle item" });
    }
});

// DELETE remove item
app.delete("/api/items/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db.run("DELETE FROM items WHERE id = ?", id);
        if (result.changes === 0) return res.status(404).json({ error: "Item not found" });
        res.status(204).end();
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to delete item" });
    }
});

// Health check
app.get("/api/health", (_req, res) => res.json({ ok: true }));