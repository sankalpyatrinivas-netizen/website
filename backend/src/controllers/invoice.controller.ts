import { Request, Response } from "express";
import Invoice from "../models/invoice.model";
import Booking from "../models/Booking.model";

const generateInvoiceNumber = async () => {
  const count = await Invoice.countDocuments();
  return `SYN-${new Date().getFullYear()}-${count + 1}`;
};

// CREATE invoice (Admin only)
export const createInvoice = async (req: any, res: Response) => {
  try {
    const { bookingId, paidAmount, paymentMode, reference, remarks } = req.body;

    const booking = await Booking.findById(bookingId).populate("guest");
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const invoiceNumber = await generateInvoiceNumber();

    const invoice = await Invoice.create({
      invoiceNumber,
      booking: booking._id,
      guest: booking.guest,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      roomOrBed: booking.room,
      totalAmount: booking.amountPaid,
      paidAmount,
      balanceAmount: booking.amountPaid - paidAmount,
      paymentMode,
      reference,
      issuedBy: req.user.id,
      remarks
    });

    res.status(201).json({ message: "Invoice created", invoice });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET all invoices (Admin)
export const getInvoices = async (_req: Request, res: Response) => {
  try {
    const invoices = await Invoice.find()
      .populate("guest")
      .populate("booking")
      .populate("issuedBy", "name role");
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET invoice by booking
export const getInvoiceByBooking = async (req: Request, res: Response) => {
  try {
    const invoice = await Invoice.findOne({ booking: req.params.bookingId })
      .populate("guest")
      .populate("booking");

    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// DELETE invoice (Admin)
export const deleteInvoice = async (req: Request, res: Response) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.json({ message: "Invoice deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
