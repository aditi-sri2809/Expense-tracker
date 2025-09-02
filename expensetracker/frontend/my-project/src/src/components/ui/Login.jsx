import { Link, Navigate, useNavigate } from "react-router-dom";
import Logo from "../shared/Logo";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";

import React, { useState } from 'react';
import axios from "axios";

import { toast } from "sonner"

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: ""
    });
    const navigate = useNavigate();

    const handleInput = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });

    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                "http://localhost:8000/api/v1/user/login",
                input,
                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true,
                }
            );

            console.log("Signup Success:", res);

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/");
            }
        } catch (error) {
            console.error("Signup Error:", error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className="flex items-center justify-center w-screen h-screen">

            <form action="" onSubmit={handleSubmit} className="w-1/3 max-w-lg px-12 py-25 bg-white shadow-lg rounded-lg border border-gray-200">
                <div className="w-full flex justify-center mb-5">
                    <Logo />
                </div>
                <div>
                    <Label>Email :</Label>
                    <Input type="email" name="email" value={input.email} onChange={handleInput} />
                </div>
                <div>
                    <Label>Password :</Label>
                    <Input type="password" name="password" value={input.password} onChange={handleInput} />
                </div>
                <Button className="w-full my-5">Login</Button>
                <p className="text-sm text-center">Register Now
                    <Link to="/signup" className="text-blue-600">        Signup</Link>
                </p>
            </form>
        </div>
    )
}

export default Login
