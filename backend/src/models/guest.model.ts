import mongoose, { Schema, Document } from "mongoose";

export interface IGuest extends Document {
  name: string;
  contact: string;
  address?: string;
  idProofType?: string;
  idProofNo?: string;
  type: "solo" | "group" | "corporate" | "tourist";
  source?: string; // Walk-in, Website, Booking.com, Referral
  purpose?: string; // Tour, Business, Study, Transit
}

const GuestSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    contact: { type: String, required: true },
    address: { type: String },
    idProofType: { type: String },
    idProofNo: { type: String },
    type: { type: String, enum: ["solo", "group", "corporate", "tourist"], default: "solo" },
    source: { type: String },
    purpose: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IGuest>("Guest", GuestSchema);
