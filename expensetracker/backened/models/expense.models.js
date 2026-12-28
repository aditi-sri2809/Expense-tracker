import mongoose from "mongoose";
const expenseSchema = new mongoose.Schema({
  description: { type: String, required: true, trim: true, maxlength: 150 },
  amount: { type: Number, required: true, min: 0.01, max: 1000000000 },
  category: { type: String, required: true, trim: true, maxlength: 40 },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  done: { type: Boolean, default: false },
  date: { type: Date },
}, { timestamps: true });
expenseSchema.index({ userId: 1, createdAt: -1 });
export const Expense = mongoose.model("Expense", expenseSchema);
