import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import excelRoutes from "./routes/excelRoutes.js";
import fs from "fs";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

// Routes
app.use("/api/excel", excelRoutes);

// MongoDB connection
connectDB();

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
