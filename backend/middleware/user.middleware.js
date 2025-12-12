import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";

export const protect = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, no token found. Please log in.",
    });
  }

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "User associated with token no longer exists.",
        });
    }

    next(); 
} catch (error) {
    return res.status(401).json({
        success: false,
        message: "Not authorized, token failed or expired.",
        error: error.message
    });
}
};
