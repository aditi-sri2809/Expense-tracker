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
                className="w-2/5  h-[300px] max-w-xl px-14 py-12 bg-white shadow-gray-10xl  border border-black-300"

            >
                <div className="w-full flex justify-center m-[10px]">
                    <Logo />
                </div>

                <div className="mb-3 flex ml-[50px]">
                    <Label>Full name :</Label>
                    <Input
                        type="text"
                        name="fullname"
                        value={input.fullname}
                        onChange={handleInput}
                        className="w-[300px] m-[5px]"
                    />
                </div>

                <div className="mb-3 flex ml-[50px]">
                    <Label>Email :</Label>
                    <Input
                        type="email"
                        name="email"
                        value={input.email}
                        onChange={handleInput}
                        className="w-[300px] m-[5px]"
                    />
                </div>

                <div className="mb-3 flex ml-[50px]">
                    <Label>Password :</Label>
                    <Input
                        type="password"
                        name="password"
                        value={input.password}
                        onChange={handleInput}
                        className="w-[300px] m-[5px]"
                    />
                </div>

                <Button className="w-[100px] ml-[220px] mt-[30px]">Signup</Button>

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
