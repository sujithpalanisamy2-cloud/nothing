import dotenv from "dotenv";
// load environment variables as early as possible so imported modules
// that read process.env (like payments route) see configured values.
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import paymentsRoutes from "./routes/payments.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentsRoutes);

app.get("/", (req, res) => res.send({ status: "ok" }));

const PORT = process.env.PORT || 4000;

if (!process.env.MONGO_URI) {
  console.error(
    "Missing MONGO_URI environment variable. Please create a .env file in server/ with MONGO_URI and JWT_SECRET. See server/.env.example",
  );
  process.exit(1);
}

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });
