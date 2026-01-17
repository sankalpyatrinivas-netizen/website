import express from "express";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import {
  createInvoice,
  getInvoices,
  getInvoiceByBooking,
  deleteInvoice
} from "../controllers/invoice.controller";

const router = express.Router();

router.use(protect);

// Admin only
router.post("/", authorizeRoles("admin"), createInvoice);
router.get("/", authorizeRoles("admin"), getInvoices);
router.get("/booking/:bookingId", authorizeRoles("admin"), getInvoiceByBooking);
router.delete("/:id", authorizeRoles("admin"), deleteInvoice);

export default router;
