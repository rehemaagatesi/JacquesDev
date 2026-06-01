import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

import routes from "./Routes/BookRoute.js";
import Route from "./Routes/MemberRoute.js";
import repRoute from "./Routes/reportRoute.js";
import route from "./Routes/SupplierRoute.js";
import authRoutes from "./Routes/authRoute.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api", Route);
app.use("/api", route);
app.use("/api", routes);
app.use("/api", repRoute);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL;

const startServer = async () => {
  try {
    if (!MONGO_URL) {
      throw new Error("MONGO_URL is not defined");
    }

    await mongoose.connect(MONGO_URL);
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
