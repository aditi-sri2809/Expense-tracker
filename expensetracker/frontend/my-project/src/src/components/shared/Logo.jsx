import React from "react";
import { Link } from "react-router-dom";
import expenseLogo from "../../../assets/expense.png";

const Logo = () => {
  return (
    <Link to="/" className="flex justify-center">
      <img 
        src={expenseLogo} 
        alt="Expense Logo" 
        className="h-4 w-[54px]" 
      />
    </Link>
  );
};

export default Logo;
