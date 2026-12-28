import mongoose from "mongoose";

let connection;
export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000, maxPoolSize: 10 })
      .catch(error => { connection = undefined; throw error; });
  }
  return connection;
}
