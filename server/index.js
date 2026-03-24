const serverless = require("serverless-http");
const express = require("express");
const cors = require("cors");
require("dotenv").config(); // Load environment variables

const productController = require("./controllers/productController");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  return res.json(req.query.q);
});

// Start the server
app.get("/products", productController.getProduct);
// app.get("/products", (req, res) => {
//   return res.json(req.query.q);
// });

const PORT = 3001;

app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
