import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "../shared/db.js";
import academicRoutes from "./routes/academicRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

connectDB();
// Enable CORS before registering routes so preflight (OPTIONS)
// requests and responses include the proper headers.
// Allow the frontend origin (adjust or use an env var in production).
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));

app.use("/api/academic", academicRoutes);
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Academic API running on port ${PORT}`));

