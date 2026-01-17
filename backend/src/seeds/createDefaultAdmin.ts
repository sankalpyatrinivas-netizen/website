import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Staff from "../models/staff.model";
import dotenv from "dotenv";

dotenv.config();

const createDefaultAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL || "admin1@sankalpstays.com";
    const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || "123";
    

    const existingAdmin = await Staff.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log("✅ Default admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await Staff.create({
      name: "Super Admin",
      email: adminEmail,
      phone: "9999999999",
      role: "admin",
      password: hashedPassword,
      isVerified: true,
      idProofType: "aadhaar", 
      idProofNumber :'fgfgfggffgfg'
    });

    console.log("🚀 Default admin created successfully");
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to create default admin", error);
    process.exit(1);
  }
};

createDefaultAdmin();
