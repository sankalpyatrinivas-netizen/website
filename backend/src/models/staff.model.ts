import mongoose, { Schema, Document } from "mongoose";

export interface IStaff extends Document {
  name: string;
  email: string;
  phone?: string;
  role: "admin" | "manager" | "staff";
  password: string;
  isVerified: boolean;
  // ID Proof Details
  idProofType: "aadhaar" | "pan" | "passport" | "driving_license" | "voter_id";
  idProofNumber: string;
  verificationToken?: string;
  verificationExpires?: Date;
}

const StaffSchema = new Schema<IStaff>({
  name: { type: String },
  email: { type: String, required: true, unique: true },
  phone: String,
  role: { type: String, enum: ["admin", "manager", "staff"], required: true },
  password: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  idProofType: { 
    type: String, 
    enum: ["aadhaar", "pan", "passport", "driving_license", "voter_id"], 
    required: true 
  },
  idProofNumber: { type: String, required: true },
  verificationToken: { type: String },
  verificationExpires: { type: Date },
}, { timestamps: true });


export default mongoose.model<IStaff>("Staff", StaffSchema);
