import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), "backend/.env") });

const JWT_SECRET = process.env.JWT_SECRET;

export default async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    console.error("❌ Missing or malformed Authorization header:", authHeader);
    return res.status(401).json({ success: false, message: "Token missing" });
  }

  const token = authHeader.split(" ")[1];

  if (!JWT_SECRET) {
    console.error("❌ JWT_SECRET is undefined. Check .env and restart backend.");
    return res.status(500).json({ success: false, message: "Server misconfigured" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    console.log("✅ Token verified. User ID:", payload.id);

    const user = await User.findById(payload.id).select("-password");
    if (!user) {
      console.error("❌ User not found in DB for ID:", payload.id);
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user;
    console.log("✅ Auth success:", req.user.id);
    next();
  } catch (err) {
    console.error("❌ JWT verification failed:", err.message, "Token:", token.slice(0, 20) + "...");
    return res.status(401).json({ success: false, message: "Token invalid or expired" });
  }
}
