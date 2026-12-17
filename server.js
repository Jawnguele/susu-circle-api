import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./data/connectDB.js";
import { logger } from "./middleware/logger.js";
import { notFound, errorHandler } from "./middleware/errors.js";
import authRouter from "./routes/auth.js";
import groupsRouter from "./routes/groups.js";
import membersRouter from "./routes/members.js";
import contributionsRouter from "./routes/contributions.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/auth", authRouter);
app.use("/groups", groupsRouter);
app.use("/members", membersRouter);
app.use("/contributions", contributionsRouter);

app.use(notFound);
app.use(errorHandler);

await connectDB();
app.listen(PORT, () => console.log(`Susu Circle API on http://localhost:${PORT}`));
