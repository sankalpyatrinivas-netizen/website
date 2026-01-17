import { Request, Response } from "express";
import Booking from "../models/booking.model";

// Add Booking (Admin + Staff)
export const addBooking = async (req: Request, res: Response) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json({ message: "Booking added", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all bookings
export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find().populate("guest");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update booking (Admin only)
export const updateBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndUpdate(id, req.body, { new: true }).populate("guest");
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking updated", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete booking (Admin only)
export const deleteBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
