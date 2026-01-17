import express from "express";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import { addBooking, updateBooking, deleteBooking, getBookings } from "../controllers/booking.controller";

const router = express.Router();

router.use(protect);

// Admin-only for delete
router.delete("/:id", authorizeRoles("admin"), deleteBooking);

// Admin + Manager + Staff for add/update/view
router.post("/", authorizeRoles("admin", "manager", "staff"), addBooking);
router.put("/:id", authorizeRoles("admin", "manager", "staff"), updateBooking);
router.get("/", authorizeRoles("admin", "manager", "staff"), getBookings);

export default router;
