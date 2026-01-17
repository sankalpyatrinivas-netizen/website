import express from "express";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import { addStaff, getStaff, updateStaff, deleteStaff } from "../controllers/staff.controller";

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * components:
 *   schemas:
 *     Staff:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - phone
 *         - role
 *       properties:
 *         _id:
 *           type: string
 *           example: 65ab1234cd5678ef9012
 *         name:
 *           type: string
 *           example: Rahul Sharma
 *         email:
 *           type: string
 *           example: rahul@sankalpstays.com
 *         phone:
 *           type: string
 *           example: "9876543210"
 *         role:
 *           type: string
 *           enum: [admin, manager, staff]
 *           example: staff
 *         createdAt:
 *           type: string
 *           format: date-time
 */


// Admin-only operations
/**
 * @swagger
 * /api/staff:
 *   post:
 *     summary: Create new staff (Admin only)
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - phone
 *               - role
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, manager, staff]
 *               password:
 *                 type: string
 *                 example: Pass@123
 *     responses:
 *       201:
 *         description: Staff created successfully
 *       400:
 *         description: Staff already exists
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

router.post("/", authorizeRoles("admin"), addStaff);

/**
 * @swagger
 * /api/staff/{id}:
 *   put:
 *     summary: Update staff details (Admin only)
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [admin, manager, staff]
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Staff updated successfully
 *       404:
 *         description: Staff not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

router.put("/:id", authorizeRoles("admin"), updateStaff);

/**
 * @swagger
 * /api/staff/{id}:
 *   delete:
 *     summary: Delete staff (Admin only)
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Staff deleted successfully
 *       404:
 *         description: Staff not found
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

router.delete("/:id", authorizeRoles("admin"), deleteStaff);

// Admin + Manager can view staff
/**
 * @swagger
 * /api/staff:
 *   get:
 *     summary: Get all staff (Admin & Manager)
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of staff
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Staff'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */

router.get("/", authorizeRoles("admin", "manager"), getStaff);

export default router;
