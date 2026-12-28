import mongoose from "mongoose";

let connection;
export function mongoConfig(env = process.env) {
  const uri = env.MONGO_URI || env.MONGODB_URI;
  if (!uri) throw new Error("MONGO_URI or MONGODB_URI is not configured");
  const dbName = env.MONGODB_DB || (!env.MONGO_URI ? "expense_tracker" : undefined);
  return { uri, options: { serverSelectionTimeoutMS: 8000, maxPoolSize: 10, ...(dbName ? { dbName } : {}) } };
}
export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!connection) {
    const { uri, options } = mongoConfig();
    connection = mongoose.connect(uri, options)
      .catch(error => { connection = undefined; throw error; });
  }
  return connection;
}
