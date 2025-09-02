// backend/routes/expense.route.js
import express from "express";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
import {
  addExpense,
  getAllExpense,
  markAsDoneOrUndone,
  removeExpense,
  updateExpense,
} from "../database/controllers/expense.controller.js";

const router = express.Router();

router.post("/add", isAuthenticated, addExpense);
router.get("/getAll", isAuthenticated, getAllExpense);
router.delete("/remove/:id", isAuthenticated, removeExpense);
router.put("/update/:id", isAuthenticated, updateExpense);
router.put("/:id/done", isAuthenticated, markAsDoneOrUndone);

export default router;
