import express from "express";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import { addGuest, getGuests, updateGuest, deleteGuest } from "../controllers/guest.controller";

const router = express.Router();

router.use(protect);

// Admin-only operations
router.post("/", authorizeRoles("admin"), addGuest);
router.put("/:id", authorizeRoles("admin"), updateGuest);
router.delete("/:id", authorizeRoles("admin"), deleteGuest);

// Admin + Manager can view guests
router.get("/", authorizeRoles("admin", "manager"), getGuests);

export default router;
