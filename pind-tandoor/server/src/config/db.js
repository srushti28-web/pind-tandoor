import mongoose from "mongoose";

const cached = globalThis.__mongooseCache ?? (globalThis.__mongooseCache = { conn: null, promise: null });

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) return cached.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing. Set it in environment variables.");

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then((m) => m).catch((err) => {
      cached.promise = null;
      throw err;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
