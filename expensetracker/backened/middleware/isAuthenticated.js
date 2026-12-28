import jwt from "jsonwebtoken";
import mongoose from "mongoose";
export function isAuthenticated(req, res, next) {
  try {
    const token = req.cookies?.token;
    const { userId } = jwt.verify(token, process.env.SECRET_KEY, { algorithms: ["HS256"] });
    if (!mongoose.isValidObjectId(userId)) throw new Error("Invalid identity");
    req.userId = userId;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Please sign in to continue." });
  }
}
