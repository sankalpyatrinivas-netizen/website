import mongoose, { Schema, Document } from "mongoose";

export interface IInvoice extends Document {
  invoiceNumber: string;
  booking: mongoose.Types.ObjectId;
  guest: mongoose.Types.ObjectId;

  checkIn: Date;
  checkOut: Date;
  roomOrBed: string;

  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;

  paymentMode: "Cash" | "UPI" | "Card";
  reference?: string;

  issuedBy: mongoose.Types.ObjectId; // staff/admin
  remarks?: string;
}

const InvoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: { type: String, required: true, unique: true },

    booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    guest: { type: Schema.Types.ObjectId, ref: "Guest", required: true },

    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    roomOrBed: { type: String, required: true },

    totalAmount: { type: Number, required: true },
    paidAmount: { type: Number, required: true },
    balanceAmount: { type: Number, required: true },

    paymentMode: { type: String, enum: ["Cash", "UPI", "Card"], required: true },
    reference: { type: String },

    issuedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    remarks: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<IInvoice>("Invoice", InvoiceSchema);
