import "dotenv/config";
import { connectDB } from "./data/connectDB.js";
import { app } from "./app.js";

const PORT = process.env.PORT || 4000;

await connectDB();
app.listen(PORT, () => console.log(`Susu Circle API on http://localhost:${PORT}`));
