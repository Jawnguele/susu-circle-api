import mongoose from "mongoose";

const WAIT_MS = 8000;

// Without a database there is nothing to serve, so stop and say why.
export async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    console.error("MONGO_URI is not set. Add it to .env, or to the variables on Render.");
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: WAIT_MS });
    console.log(`Connected to database "${mongoose.connection.name}"`);
  } catch (err) {
    // err.name only: the full message can contain the connection string.
    console.error(
      `Could not connect to MongoDB (${err.name}). Check MONGO_URI and Atlas Network Access.`,
    );
    process.exit(1);
  }
}
