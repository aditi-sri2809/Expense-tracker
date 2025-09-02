import React, { useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./dialog"
import { Button } from "./button"
import { Input } from "./input"
import { Label } from "./label"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "./select"
import { Loader2 } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setExpenses } from '../../redux/expenseSlice'
const CreateExpense = () => {
    const [formData, setFormData] = useState({
        description: "",
        amount: "",
        category: ""
    });
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const {expense} =useSelector(store=>store.expense);
    const handleEvent = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    const handleCategory = (value) => {
        setFormData((prevData) => ({
            ...prevData,
            category: value
        }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(formData);
        const res = await axios.post("http://localhost:8000/api/v1/expense/add", formData,{
            headers:{
                'Content-Type': 'application/json'
            },withCredentials: true
        });
        if(res.data.success){
            dispatch(setExpenses([...expense, res.data.expense]))
            toast.success(res.data.message);
            setIsOpen(false);
        }
        try {
            setLoading(true);

        }
        catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }
    return (

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <form>
                <DialogTrigger asChild>
                    <Button onClick={() => setIsOpen(true)} variant="outline">Add New Expense</Button>
                </DialogTrigger>
                <DialogContent className="w-[455px]">
                    <DialogHeader>
                        <DialogTitle>Add Expense</DialogTitle>
                        <DialogDescription>
                            Create Expense here
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit}>
                        <div className="grid gap-4 py-4 ml-[20px]">
                            <div className="grid grid-cols-4 items-center gap-4 m-[10px] ">
                                <Label htmlFor="name-1" >Description</Label>
                                <Input id="description" placeholder="description.." name="description" className="w-[250px]" value={formData.description} onChange={handleEvent} />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4 m-[10px] ">
                                <Label htmlFor="username-1" className="text-right">Amount</Label>
                                <Input id="amount" name="amount" placeholder="xxx in ₹" className="w-[250px]" value={formData.amount} onChange={handleEvent} />
                            </div>
                            <Select onValueChange={handleCategory}>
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
                            {
                                loading ? <Button className='w-full my-4'>
                                    <Loader2 className='mr-2 h-4 animate-spin'/>
                                    Please wait
                                </Button> :
                                    <Button type="submit" className="w-[80px] h-[30px] ml-[320px]">Add</Button>
                            }


                        </DialogFooter>
                    </form>
                </DialogContent>
            </form>
        </Dialog>
    )
}





export default CreateExpense
