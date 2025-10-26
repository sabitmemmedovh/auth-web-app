import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

const limiter = rateLimit({ windowMs: 15*60*1000, max: 2000 });
app.use(limiter);

app.use("/api/auth", authRoutes);

app.get("/api/health", (req,res)=>res.json({ok:true}));

app.use(errorHandler);

export default app;
