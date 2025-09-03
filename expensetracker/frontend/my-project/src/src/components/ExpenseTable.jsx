import { useSelector, useDispatch } from "react-redux";
import { Edit2, Trash } from "lucide-react";
import {
  Table, TableBody, TableCaption, TableCell,
  TableFooter, TableHead, TableHeader, TableRow
} from "./ui/table";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import UpdateExpense from "./UpdateExpense";
import { toast } from "sonner";
import axios from "axios";
import { useState } from "react";
import { setExpenses } from "../redux/expenseSlice";

const ExpenseTable = () => {
  const dispatch = useDispatch();
  const { expense: expenses } = useSelector((store) => store.expense); // ✅ using Redux directly
  const [checkedItems, setCheckedItems] = useState({});

  const handleCheckboxChange = async (expenseId) => {
    const newStatus = !checkedItems[expenseId];

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/expense/${expenseId}/done`,
        { done: newStatus },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        // Update Redux store with new 'done' value
        const updatedExpenses = expenses.map(exp =>
          exp._id === expenseId ? { ...exp, done: !exp.done } : exp
        );
        dispatch(setExpenses(updatedExpenses));

        // Update local checkbox status
        setCheckedItems((prev) => ({
          ...prev,
          [expenseId]: newStatus
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const removeExpenseHandler = async (expenseId) => {
    try {
      const res = await axios.delete(
        `http://localhost:8000/api/v1/expense/remove/${expenseId}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        const filteredExpenses = expenses.filter(exp => exp._id !== expenseId);
        dispatch(setExpenses(filteredExpenses));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const totalAmount = expenses.reduce((acc, exp) => {
    if (!checkedItems[exp._id]) {
      return acc + Number(exp.amount);
    }
    return acc;
  }, 0);

  return (
    <Table className="w-[800px] ml-[90px]">
      <TableCaption>A list of your recent expenses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Mark as Done</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {expenses.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-gray-500">
              Add your first Expense
            </TableCell>
          </TableRow>
        ) : (
          expenses.map((expense) => (
            <TableRow key={expense._id}>
              <TableCell className="font-medium">
                <Checkbox
                  checked={!!expense.done}
                  onCheckedChange={() => handleCheckboxChange(expense._id)}
                />
              </TableCell>
              <TableCell className={expense.done ? "line-through" : ""}>
                {expense.description}
              </TableCell>
              <TableCell className={expense.done ? "line-through" : ""}>
                ₹{expense.amount}
              </TableCell>
              <TableCell className={expense.done ? "line-through" : ""}>
                {expense.category}
              </TableCell>
              <TableCell className={expense.done ? "line-through" : ""}>
                {expense.createdAt?.split("T")[0]}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    size="icon"
                    onClick={() => removeExpenseHandler(expense._id)}
                    className="rounded-full border border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                    variant="outline"
                  >
                    <Trash className="h-4 w-4" />
                  </Button>

                  {/* ✅ Update dialog */}
                  <UpdateExpense expense={expense} />
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>

      <TableFooter>
        <TableRow>
          <TableCell colSpan={5} className="!font-bold !text-xl">
            Total
          </TableCell>
          <TableCell className="text-right">₹{totalAmount}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default ExpenseTable;
