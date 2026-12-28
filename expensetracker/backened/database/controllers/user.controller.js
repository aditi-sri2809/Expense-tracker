import { User } from "../../models/user.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const cookieOptions = () => ({ httpOnly:true, secure:process.env.NODE_ENV==="production" || Boolean(process.env.VERCEL), sameSite:"lax", path:"/" });
const publicUser = ({_id,fullname,email}) => ({_id,fullname,email});
const fail = (res,status,message) => res.status(status).json({success:false,message});
const normalizeEmail = email => typeof email==="string" ? email.trim().toLowerCase() : "";
export async function register(req,res,next) {
  const {fullname,password} = req.body || {};
  const email=normalizeEmail(req.body?.email);
  if (typeof fullname!=="string" || !fullname.trim() || fullname.trim().length>100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || typeof password!=="string" || password.length<8 || Buffer.byteLength(password,"utf8")>72) return fail(res,400,"Enter a valid name, email and password (at least 8 characters; maximum 72 bytes).");
  try {
    if (await User.exists({email})) return fail(res,409,"This email is already registered.");
    await User.create({fullname:fullname.trim(),email,password:await bcrypt.hash(password,12)});
    res.status(201).json({success:true,message:"Account created. Please sign in."});
  } catch(error) { if(error.code===11000) return fail(res,409,"This email is already registered."); next(error); }
}
export async function login(req,res,next) {
  const email=normalizeEmail(req.body?.email), password=req.body?.password;
  if (!email || typeof password!=="string" || Buffer.byteLength(password,"utf8")>72) return fail(res,400,"Enter your email and password.");
  try {
    const user=await User.findOne({email}).select("+password");
    if (!user || !(await bcrypt.compare(password,user.password))) return fail(res,401,"Incorrect email or password.");
    const token=jwt.sign({userId:user._id.toString()},process.env.SECRET_KEY,{algorithm:"HS256",expiresIn:"7d"});
    res.cookie("token",token,{...cookieOptions(),maxAge:7*24*60*60*1000}).json({success:true,user:publicUser(user),message:"Welcome back!"});
  } catch(error) { next(error); }
}
export async function me(req,res,next) {
  try {
    const user=await User.findById(req.userId);
    if (!user) return fail(res,401,"Session expired.");
    res.json({success:true,user:publicUser(user)});
  } catch(error) { next(error); }
}
export function logout(req,res) { res.clearCookie("token",cookieOptions()).json({success:true,message:"Signed out"}); }
