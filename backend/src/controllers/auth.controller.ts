import { Request, Response } from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import Staff from "../models/staff.model";
import { sendEmail } from "../utils/sendEmail";
import { generateJwt } from "../utils/generateToken";


/**
 * Verify email
 * GET /api/auth/verify-email/:token
 */
export const verifyEmail = async (req: Request, res: Response) => {
  console.log('hhh');
  try {
    const { token } = req.params;

    const staff = await Staff.findOne({
      verificationToken: token,
      verificationExpires: { $gt: new Date() }
    });

    if (!staff) {
      return res.status(400).json({ message: "Invalid or expired verification token" });
    }

    staff.isVerified = true;
    staff.verificationToken = undefined;
    staff.verificationExpires = undefined;
    console.log('staff..........', staff);

    await staff.save();

    return res.json({ message: "Email verified successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * Login Staff
 * POST /api/auth/login
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const staff = await Staff.findOne({ email });
    if (!staff) {
      return res.status(404).json({ message: "Account not found" });
    }

    if (!staff.isVerified) {
      return res.status(401).json({ message: "Please verify your email first" });
    }

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateJwt({
      id: staff._id,
      role: staff.role
    });

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role
      }
    });
  } catch (error: any) {
    console.log('error....', error);
    return res.status(500).json({ message: "Server error" });
  }
};
