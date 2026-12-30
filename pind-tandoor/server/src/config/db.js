import mongoose from "mongoose";

const cached = globalThis.__mongooseCache ??
  (globalThis.__mongooseCache = {
    conn: null,
    promise: null
  });

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing");
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10
    })
    .then((m) => m)
    .catch((error) => {
      cached.promise = null;
      cached.conn = null;
      throw error;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}