import React from 'react'
import Navbar from './Navbar'
import CreateExpense from './CreateExpense'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,

    SelectTrigger,
    SelectValue,
} from "./select"
import { useDispatch } from 'react-redux'
import { setCategory, setMarkAsDone } from '../../redux/expenseSlice'
import ExpenseTable from '../ExpenseTable'
import useGetExpenses from '../../hooks/useGetExpenses'

const Home = () => {
    useGetExpenses();
    const dispatch = useDispatch();
    const handleCategory = (value) => {
        dispatch(setCategory(value));

    }
    const handleDone = (value) => {
        dispatch(setMarkAsDone(value));

    }
    return (
        <div>
            <Navbar />
            <div className='max-w-6xl mx-auto mt-6'>
                <div className='flex items-center justify-between mb-5 ml-[20px]'>
                    <h2>Expense</h2>
                    <CreateExpense />
                </div>
                <div className=' border border-black shadow-2xl shadow-gray-600/60 p-3 rounded-md w-[950px] ml-[150px]'>
                    <div className='flex items-center gap-[5px] my-[5px] ml-[90px] '>
                        <h4 className='font-medium text-lg '>Filter By:</h4>
                        <Select onValueChange={handleCategory}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>

                                    <SelectItem value="rent">Rent</SelectItem>
                                    <SelectItem value="salary">Salary</SelectItem>
                                    <SelectItem value="shopping">Shopping</SelectItem>
                                    <SelectItem value="food">Food</SelectItem>
                                    <SelectItem value="all">All</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Select onValueChange={handleDone}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Mark As" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>

                                    <SelectItem value="done">Done</SelectItem>
                                    <SelectItem value="undone">Undone</SelectItem>
                                    <SelectItem value="both">Both</SelectItem>

                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <ExpenseTable />
                </div>
            </div>
        </div>
    )
}

export default Home
