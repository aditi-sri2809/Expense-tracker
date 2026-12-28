import express from "express";
import { login, logout, register, me } from "../database/controllers/user.controller.js";
import { isAuthenticated } from "../middleware/isAuthenticated.js";
const router=express.Router();
router.post("/register",register);
router.post("/login",login);
router.get("/me",isAuthenticated,me);
router.post("/logout",logout);
export default router;
