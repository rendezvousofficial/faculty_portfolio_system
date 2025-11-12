import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "../shared/db.js";
import employmentRoutes from "./routes/employmentRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

connectDB();
// Enable CORS before registering routes so preflight (OPTIONS)
// requests and responses include the proper headers.
// Allow the frontend origin (adjust or use an env var in production).
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));

app.use("/api/employment", employmentRoutes);
const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`Employment API running on port ${PORT}`));

