import express from "express";

const app = express();

// ==============================
// App Configuration
// ==============================
const PORT = process.env.PORT || 3000;

// In-memory storage (resets on server restart)
let products = [];
let currentId = 1;

// Middleware to parse incoming JSON requests
app.use(express.json());

// ==============================
// Middleware: Resolve Product Index
// ==============================
// - Validates product ID from URL
// - Finds product index in the array
// - Attaches index to req object for reuse
const resolveProductIndex = (req, res, next) => {
  const { id } = req.params;
  const parsedId = Number(id);

  // Validate ID
  if (Number.isNaN(parsedId)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  // Find product index
  const productIndex = products.findIndex((product) => product.id === parsedId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  // Attach index to request object
  req.productIndex = productIndex;
  next();
};

// ==============================
// Routes
// ==============================

// Welcome route (health check)
app.get("/", (req, res) => {
  res.send("Welcome to Products API");
});

// ------------------------------
// CREATE a product
// POST /products
// ------------------------------
app.post("/products", (req, res) => {
  const { name, price } = req.body;

  // Basic validation
  if (!name || price == null) {
    return res
      .status(400)
      .json({ message: "Product name and price are required" });
  }

  const newProduct = {
    id: currentId++,
    name,
    price,
  };

  products.push(newProduct);

  return res.status(201).json(newProduct);
});

// ------------------------------
// GET all products
// GET /products
// ------------------------------
app.get("/products", (req, res) => {
  return res.status(200).json(products);
});

// ------------------------------
// GET a product by ID
// GET /products/:id
// ------------------------------
app.get("/products/:id", resolveProductIndex, (req, res) => {
  return res.status(200).json(products[req.productIndex]);
});

// ------------------------------
// UPDATE a product
// PATCH /products/:id
// ------------------------------
app.patch("/products/:id", resolveProductIndex, (req, res) => {
  const updates = req.body;
  const index = req.productIndex;

  // Merge existing product with updates
  products[index] = {
    ...products[index],
    ...updates,
  };

  return res.status(200).json({
    message: "Product updated successfully",
    product: products[index],
  });
});

// ------------------------------
// DELETE a product
// DELETE /products/:id
// ------------------------------
app.delete("/products/:id", resolveProductIndex, (req, res) => {
  const index = req.productIndex;

  products.splice(index, 1);

  return res.status(200).json({ message: "Product deleted successfully" });
});

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
