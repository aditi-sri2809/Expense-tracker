// backend/database/controllers/expense.controller.js
import { Expense } from "../../models/expense.models.js";

// ✅ Add Expense
export const addExpense = async (req, res) => {
  try {
    const { description, amount, category } = req.body;
    const userId = req.userId; // ✅ fixed

    if (!description || !amount || !category) {
      return res.status(400).json({
        message: "All fields are mandatory",
        success: false,
      });
    }

    const expense = await Expense.create({
      description,
      amount,
      category,
      userId,
    });

    return res.status(201).json({
      message: "Expense added successfully",
      success: true,
      expense,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};

// ✅ Get All expense (with filters)
export const getAllExpense = async (req, res) => {
  try {
    const userId = req.userId; // ✅ fixed
    let category = req.query.category || "";
    let done = req.query.done || "";

    const query = { userId };

    if (category.toLowerCase() !== "all" && category !== "") {
      query.category = { $regex: category, $options: "i" };
    }

    if (done.toLowerCase() === "done") {
      query.done = true;
    } else if (done.toLowerCase() === "undone") {
      query.done = false;
    }

    const expense = await Expense.find(query);

    return res.status(200).json({
      expense, // always return array
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};

// ✅ Mark Expense as Done/Undone
export const markAsDoneOrUndone = async (req, res) => {
  try {
    const expenseId = req.params.id;

    const expense = await Expense.findById(expenseId);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found", success: false });
    }

    expense.done = !expense.done; // toggle
    await expense.save();

    return res.status(200).json({
      message: `Expense marked as ${expense.done ? "done" : "undone"}`,
      success: true,
      expense,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};

// ✅ Remove Expense
export const removeExpense = async (req, res) => {
  try {
    const expenseId = req.params.id;
    await Expense.findByIdAndDelete(expenseId);

    return res.status(200).json({ message: "Expense removed", success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};

// ✅ Update Expense
export const updateExpense = async (req, res) => {
  try {
    const expenseId = req.params.id;
    const { description, amount, category } = req.body;

    const expense = await Expense.findByIdAndUpdate(
      expenseId,
      { description, amount, category },
      { new: true }
    );

    if (!expense) {
      return res.status(404).json({ message: "Expense not found", success: false });
    }

    return res.status(200).json({
      message: "Expense updated successfully",
      success: true,
      expense,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error", success: false });
  }
};
