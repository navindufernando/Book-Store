const express = require('express')
const app = express()
const mongoose = require('mongoose');
require('dotenv').config()
const cors = require("cors");

const port = process.env.PORT || 5000;

// xDZtUUZuQAwY0Cqy

// middleware
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}))
// routes
const bookRoutes = require('./src/books/book.route');
const orderRoutes = require('./src/orders/order.route');
const userRoutes = require('./src/users/user.route');

app.use("/api/books", bookRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/auth", userRoutes)

async function main() {
  if (!process.env.DB_URL) throw new Error('DB_URL is not configured');
  await mongoose.connect(process.env.DB_URL);
  app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'Book Store API' })
})
}
main()
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(port, () => console.log(`API listening on port ${port}`));
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
