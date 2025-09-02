import { Link, useNavigate } from "react-router-dom";
import Logo from "../shared/Logo";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";

import React, { useState } from "react";
import axios from "axios";

import { toast } from "sonner"

const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    // input change
    const handleInput = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    // submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(
                "http://localhost:8000/api/v1/user/register",
                input,
                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true,
                }
            );

            console.log("Signup Success:", res);

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/login");
            }
        } catch (error) {
            console.error("Signup Error:", error.response?.data || error.message);
            toast.error(error.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className="flex items-center justify-center w-screen h-screen">
            <form
                onSubmit={handleSubmit}
                className="w-1/3 max-w-lg px-12 py-10 bg-white shadow-lg rounded-lg border border-gray-200"
            >
                <div className="w-full flex justify-center mb-5">
                    <Logo />
                </div>

                <div className="mb-3">
                    <Label>Full name :</Label>
                    <Input
                        type="text"
                        name="fullname"
                        value={input.fullname}
                        onChange={handleInput}
                    />
                </div>

                <div className="mb-3">
                    <Label>Email :</Label>
                    <Input
                        type="email"
                        name="email"
                        value={input.email}
                        onChange={handleInput}
                    />
                </div>

                <div className="mb-3">
                    <Label>Password :</Label>
                    <Input
                        type="password"
                        name="password"
                        value={input.password}
                        onChange={handleInput}
                    />
                </div>

                <Button className="w-full my-5">Signup</Button>

                <p className="text-sm text-center">
                    Already have an account?{" "}
                    <Link to="/login" className="text-blue-600">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Signup;
