import express from "express";
import cookieParser from "cookie-parser";
import connectDB from "./database/db.js";
import userRoute from "./routes/user.route.js";
import expenseRoute from "./routes/expense.route.js";
const app=express();
app.disable("x-powered-by");
app.use(express.json({limit:"32kb"}));
app.use(cookieParser());
app.use("/api", (_req,res,next)=>{res.set("Cache-Control","no-store");next();});
app.get("/api/health",(_req,res)=>res.json({success:true,status:"ok"}));
app.use("/api/v1", async(req,res,next)=>{
  if (!["GET","HEAD","OPTIONS"].includes(req.method)) {
    // Same-origin browser writes only. Direct clients with no Origin can still use the API.
    const origin=req.get("origin");
    if(origin) {
      try { if(new URL(origin).host!==req.get("host") && origin!==process.env.CLIENT_ORIGIN) return res.status(403).json({success:false,message:"Origin not allowed."}); }
      catch { return res.status(403).json({success:false,message:"Origin not allowed."}); }
    }
  }
  try { if(!process.env.SECRET_KEY || process.env.SECRET_KEY.length<32) throw new Error("SECRET_KEY is not configured"); await connectDB(); next(); }
  catch { res.status(503).json({success:false,message:"Service unavailable. Please try again later."}); }
});
app.use("/api/v1/user",userRoute);
app.use("/api/v1/expense",expenseRoute);
app.use("/api",(_req,res)=>res.status(404).json({success:false,message:"API endpoint not found."}));
app.use((error,_req,res,_next)=>{
  console.error("Request failed:",error.name);
  res.status(error.status===400?400:500).json({success:false,message:error.status===400?"Invalid request.":"Something went wrong. Please try again."});
});
export default app;
