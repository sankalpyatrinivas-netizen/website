import "./config/env"; 
import express from "express";
import cors from "cors"; 
 
// routes
import authRoutes from "./routes/auth.routes"; 
import guestRoutes from "./routes/guest.routes";
import bookingRoutes from "./routes/booking.routes";
import invoiceRoutes from "./routes/invoice.routes";

import { swaggerSpec, swaggerUiMiddleware } from "./config/swagger";
import { connectDB } from "./config/db";
import staffRoutes from "./routes/staff.routes";

connectDB();
const app = express();
app.use(cors());
app.use(express.json()); 

app.use("/api/auth", authRoutes); 
app.use("/api/staff", staffRoutes);
app.use("/api/guests", guestRoutes);
app.use("/api/bookings", bookingRoutes); 
app.use("/api/invoices", invoiceRoutes);
// swagger
app.use(
  "/api-docs",
  swaggerUiMiddleware.serve,
  swaggerUiMiddleware.setup(swaggerSpec)
);


export default app;
