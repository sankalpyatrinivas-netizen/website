import mongoose, { Schema, Document, Types } from "mongoose";

export interface IBooking extends Document {
  guest: Types.ObjectId;
  room: string;
  checkIn: Date;
  checkOut: Date;
  amountPaid: number;
  paymentMode: "Cash" | "UPI" | "Card";
  reference?: string;
  remarks?: string;
}

const BookingSchema = new Schema<IBooking>(
  {
    guest: {
      type: Schema.Types.ObjectId,
      ref: "Guest",
      required: true,
    },
    room: {
      type: String,
      required: true,
    },
    checkIn: {
      type: Date,
      required: true,
    },
    checkOut: {
      type: Date,
      required: true,
    },
    amountPaid: {
      type: Number,
      required: true,
    },
    paymentMode: {
      type: String,
      enum: ["Cash", "UPI", "Card"],
      required: true,
    },
    reference: {
      type: String,
    },
    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Prevent OverwriteModelError in dev / ts-node-dev / nodemon
 */
const Booking =
  mongoose.models.Booking ||
  mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
