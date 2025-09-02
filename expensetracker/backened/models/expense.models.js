// backened/models/expense.models.js
import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  done: { type: Boolean, default: false },
}, { timestamps: true });

export const Expense = mongoose.model("Expense", expenseSchema);
