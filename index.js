const express = require("express");

const app = express();
app.use(express.json());

let nextId = 1;
const items = [];

// List all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Get one item
app.get("/items/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item)
    return res.status(404).json({ error: "Item not found in the items array" });
  res.json(item);
});

// Create an item
app.post("/items", (req, res) => {
  const { name, description, price } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required" });

  const item = {
    id: nextId++,
    name,
    description: description || "",
    price: price || null,
  };
  items.push(item);
  res.status(201).json(item);
});

// Replace an item (PUT)
app.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: "Item not found" });

  const { name, description, price } = req.body;
  if (!name) return res.status(400).json({ error: "Name is required for PUT" });

  items[idx] = {
    id,
    name,
    description: description || "",
    price: price || null,
  };
  res.json(items[idx]);
});

// Partial update (PATCH)
app.patch("/items/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ error: "Item not found" });

  const { name, description, price } = req.body;
  if (name !== undefined) item.name = name;
  if (description !== undefined) item.description = description;
  if (price !== undefined) item.price = price;

  res.json(item);
});

// Delete an item
app.delete("/items/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return res.status(404).json({ error: "Item not found" });

  items.splice(idx, 1);
  res.status(204).end();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
