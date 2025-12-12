import validator from "validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";

// ------------------------- SIGNUP -------------------------
export const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // Required fields check
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Email format check
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Check if user exists already
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists.",
      });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    // NOTE: You might want to generate and set a token here too for immediate login after signup.
    
    return res.status(201).json({
      success: true,
      message: "User created successfully.",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role, // Added role for completeness
      },
    });
  } catch (error) {
    // Check for mongoose validation error (e.g., minLength, maxLength)
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Validation failed.',
            error: error.message,
        });
    }
    return res.status(500).json({
      success: false,
      message: "Server error during signup.",
      error: error.message,
    });
  }
};

// ------------------------- LOGIN -------------------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Email format check
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Check if user exists, **EXPLICITLY SELECTING PASSWORD**
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials.", // Use generic message for security
      });
    }

    // Compare passwords
    // user.password is now available because of .select('+password')
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials.", // Use generic message for security
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production", // Best practice for production
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week
    });

    // Destructure to remove password before sending user object (though it's unselected in model, it was selected for comparison)
    const userWithoutPassword = {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
    };
    
    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: userWithoutPassword,
      token
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error during login.",
      error: error.message,
    });
  }
};

// ------------------------- LOGOUT -------------------------
export const logout = async (req, res) => {
  try {
    // Clear the token cookie
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0), // Set expiration to a past date
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error during logout.",
      error: error.message,
    });
  }
};


export const getUserProfile = async (req, res) => {
    try {

      const user = req.user; 
      
      if (user) {
          return res.status(200).json({
              success: true,
              user,
          });
      } else {
          return res.status(404).json({
              success: false,
              message: "User not found.",
          });
      }
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error.",
        error: error.message,
      });
    }
  };