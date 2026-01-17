import { Request, Response } from "express";
import Guest from "../models/guest.model";

// Add Guest (Admin only)
export const addGuest = async (req: Request, res: Response) => {
  try {
    const guest = await Guest.create(req.body);
    res.status(201).json({ message: "Guest added", guest });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get Guests (Admin + Manager)
export const getGuests = async (req: Request, res: Response) => {
  try {
    const guests = await Guest.find();
    res.json(guests);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update Guest (Admin only)
export const updateGuest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const guest = await Guest.findByIdAndUpdate(id, req.body, { new: true });
    if (!guest) return res.status(404).json({ message: "Guest not found" });
    res.json({ message: "Guest updated", guest });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Delete Guest (Admin only)
export const deleteGuest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const guest = await Guest.findByIdAndDelete(id);
    if (!guest) return res.status(404).json({ message: "Guest not found" });
    res.json({ message: "Guest deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
