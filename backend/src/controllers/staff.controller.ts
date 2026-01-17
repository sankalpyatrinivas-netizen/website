import { Request, Response } from "express";
import Staff, { IStaff } from "../models/staff.model";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendEmail } from "../utils/sendEmail";

// ===============================
// Create staff (Admin only)
// ===============================
export const addStaff = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, password, idProofNumber, idProofType } = req.body;
    const role = "staff";

    const existing = await Staff.findOne({ email });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Staff with this email already exists" });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔑 Generate verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hrs

    // ✅ Create staff
    const staff = await Staff.create({
      name,
      email,
      phone,
      role,
      password: hashedPassword,
      idProofNumber,
      idProofType,
      isVerified: false,
      verificationToken,
      verificationExpires,
    });

    
   // Verification link
    const verifyUrl = `${process.env.FRONTEND_URL}/api/auth/verify-email/${verificationToken}`;

    // Welcome + Credentials + Verification email
    await sendEmail(
      email,
      "Welcome to Sankalp Yatri Nivas – Verify Your Email",
      `
        <p>Dear ${name},</p>

        <p>Welcome to <strong>Sankalp Yatri Nivas</strong>! 🎉</p>

        <p>Your staff account has been successfully created. Please find your login details below:</p>

        <p>
          <strong>Username (Email):</strong> ${email}<br/>
          <strong>Password:</strong> ${password}
        </p>

        <p><strong>Important:</strong> To log in, you must first verify your email address.</p>

        <p>
          👉 <a href="${verifyUrl}"><strong>Click here to verify your email</strong></a>
        </p>

        <p>This verification link is valid for <strong>24 hours</strong>.</p>

        <p>After verification, you can log in using the credentials shared above.</p>

        <br/>
        <p>Warm regards,<br/>
        <strong>Sankalp Yatri Nivas Team</strong></p>
      `
    );

    res.status(201).json({
      message: "Staff created. Verification email sent.",
      staff: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
      },
    });
  } catch (error) {
    console.error("error...", error);
    res.status(500).json({ message: "Server error", error });
  }
};


// ===============================
// Get all staff
// ===============================
export const getStaff = async (req: Request, res: Response) => {
  try {
    const staff = await Staff.find().select("-password");
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ===============================
// Update staff (Admin only)
// ===============================
export const updateStaff = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const updateData: any = { ...req.body };

    /**
     * - PASSWORD UPDATE LOGIC
     * - If password is provided → hash & update
     * - If password is empty / undefined → do NOT touch password
     */
    if (updateData.password && updateData.password.trim() !== "") {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    } else {
      delete updateData.password;
    }

    const staff = await Staff.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.json({ message: "Staff updated", staff });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error });
  }
};

// ===============================
// Delete staff (Admin only)
// ===============================
export const deleteStaff = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const staff = await Staff.findByIdAndDelete(id);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.json({ message: "Staff deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
