import express from "express";
import cors from "cors";
import { readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "items.json");

const app = express();
app.use(cors());
app.use(express.json());

function readDB() {
  return JSON.parse(readFileSync(DB_PATH, "utf-8"));
}

function writeDB(data) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET all items
app.get("/api/items", (req, res) => {
  const { category } = req.query;
  let items = readDB();
  if (category && category !== "Todas") {
    items = items.filter((i) => i.category === category);
  }
  res.json(items);
});

// GET single item
app.get("/api/items/:id", (req, res) => {
  const items = readDB();
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

// POST create item
app.post("/api/items", (req, res) => {
  const items = readDB();
  const { name, description, price, category, image, available } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "name, price and category are required" });
  }

  const newItem = {
    id: items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1,
    name,
    description: description || "",
    price: Number(price),
    category,
    image: image || "https://placehold.co/80x80/2a2d31/fff?text=?",
    available: available !== undefined ? Boolean(available) : true,
  };

  items.push(newItem);
  writeDB(items);
  res.status(201).json(newItem);
});

// PATCH update item
app.patch("/api/items/:id", (req, res) => {
  const items = readDB();
  const idx = items.findIndex((i) => i.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Item not found" });

  items[idx] = { ...items[idx], ...req.body, id: items[idx].id };
  writeDB(items);
  res.json(items[idx]);
});

// DELETE item
app.delete("/api/items/:id", (req, res) => {
  let items = readDB();
  const exists = items.some((i) => i.id === Number(req.params.id));
  if (!exists) return res.status(404).json({ error: "Item not found" });

  items = items.filter((i) => i.id !== Number(req.params.id));
  writeDB(items);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
