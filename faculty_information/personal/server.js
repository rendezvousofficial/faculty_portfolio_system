import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "../shared/db.js";
import personalRoutes from "./routes/personalRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

connectDB();
// Enable CORS before registering routes so preflight (OPTIONS)
// requests and responses include the proper headers.
// Allow the frontend origin (adjust or use an env var in production).
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));

app.use("/api/personal", personalRoutes);
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Personal API running on port ${PORT}`));

