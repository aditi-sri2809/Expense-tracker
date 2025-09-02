import React, { useState } from 'react';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select, SelectContent, SelectGroup, SelectItem,
  SelectLabel, SelectTrigger, SelectValue,
} from "./ui/select";
import { Edit2, Loader2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { setExpenses } from '../redux/expenseSlice';

const UpdateExpense = ({ expense }) => {
  const dispatch = useDispatch();
  const { expense: expenses } = useSelector((store) => store.expense); // Redux state

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: ''
  });

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // When dialog opens, populate form
  const handleDialogOpen = () => {
    setFormData({
      description: expense.description || '',
      amount: expense.amount || '',
      category: expense.category || ''
    });
    setIsOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (value) => {
    setFormData(prev => ({ ...prev, category: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/expense/update/${expense._id}`,
        formData,
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );

      if (res.data.success) {
        const updatedExpenses = expenses.map(exp =>
          exp._id === res.data.expense._id
            ? { ...res.data.expense, done: exp.done } // keep 'done' status
            : exp
        );

        dispatch(setExpenses(updatedExpenses));
        toast.success(res.data.message);
        setIsOpen(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={handleDialogOpen}
          size='icon'
          className='rounded-full border border-green-600 text-green-600 hover:transparent'
          variant="outline"
        >
          <Edit2 />
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[455px]">
        <DialogHeader>
          <DialogTitle>Update Expense</DialogTitle>
          <DialogDescription>Edit your expense details here.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4 ml-[20px]">
            <div className="grid grid-cols-4 items-center gap-4 m-[10px]">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Description..."
                className="w-[250px]"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4 m-[10px]">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                name="amount"
                placeholder="xxx in ₹"
                className="w-[250px]"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

            <Select onValueChange={handleCategoryChange} value={formData.category}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Categories</SelectLabel>
                  <SelectItem value="rent">Rent</SelectItem>
                  <SelectItem value="salary">Salary</SelectItem>
                  <SelectItem value="shopping">Shopping</SelectItem>
                  <SelectItem value="food">Food</SelectItem>
                  <SelectItem value="others">Others</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="m-[20px]">
            {loading ? (
              <Button className='w-full my-4'>
                <Loader2 className='mr-2 h-4 animate-spin' />
                Please wait
              </Button>
            ) : (
              <Button type="submit" className="w-[80px] h-[30px] ml-[320px]">Update</Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateExpense;
