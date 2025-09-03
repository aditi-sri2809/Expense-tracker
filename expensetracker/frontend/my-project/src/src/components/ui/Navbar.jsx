import React from 'react'
import Logo from '../shared/Logo'
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './button';
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "./avatar";
import axios from 'axios';
import { toast } from 'sonner';



const Navbar = () => {
    const user = true;
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            const res = await axios.post("http://localhost:8000/api/v1/user/logout");
            if(res.data.success)
            {
                navigate("/login");
                toast.success(res.data.message);
            }

        }
        catch (error) {
            console.log(error);
            toast.error(error.response.data.message);

        }
    }
    return (
        <div className='border-b border-gray-300'>
            <div className='flex items-center justify-between max-w-4xl mx-auto h-16 ml-[10px]'>
                <Logo />
                {
                    user ? (

                        <Popover  >
                            <PopoverTrigger className="!ml-[700px] !w-[8%] !h-[10%]">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage
                                        src="https://github.com/shadcn.png"
                                        alt="@shadcn"
                                        className="!w-[70%] !h-[20%]  object-cover rounded-full"
                                    />
                                </Avatar>


                            </PopoverTrigger>
                            <PopoverContent>
                                
                                        <Button variant="link" onClick={handleLogout}>
                                            Logout
                                        </Button>
                                   

                            </PopoverContent>
                        </Popover>


                    ) :
                        (
                            <div className="!ml-[950px] !w-[8%] flex gap-[2px]">
                                <Link to="/login" ><Button variant="outline">Login</Button></Link>
                                <Link to="/signup"><Button>Signup</Button></Link>
                            </div>

                        )
                }
            </div>
        </div>
    )
}

export default Navbar
