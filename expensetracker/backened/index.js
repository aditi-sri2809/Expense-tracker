// index.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./database/db.js";
import userRoute from "./routes/user.route.js";
import expenseRoute from "./routes/expense.route.js";

dotenv.config();
console.log("MONGO_URI =", process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175" ], // dono allow karo
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
};
app.use(cors(corsOptions));

// API routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/expense", expenseRoute);

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Expense Tracker API is running...");
});

// Start server after DB connection
const startServer = async () => {
  try {
    await connectDB(); // connect to MongoDB
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error.message);
  }
};

startServer();
