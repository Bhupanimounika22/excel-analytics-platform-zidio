import bcrypt from "bcryptjs";
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log("Admin already exists:", existingAdmin.email);
      process.exit(0);
    }

    // Check if user with this email exists
    const existingUser = await User.findOne({ email: 'mounika@admin.com' });
    if (existingUser) {
      console.log("User with email mounika@admin.com already exists");
      process.exit(0);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash('admin', 10);

    // Create admin user
    const adminUser = await User.create({
      name: 'Mounika Admin',
      email: 'mounika@admin.com',
      password: hashedPassword,
      role: 'admin',
      profession: 'System Administrator'
    });

    console.log("✅ Admin user created successfully!");
    console.log("Email: mounika@admin.com");
    console.log("Password: admin");
    console.log("Role: admin");
    console.log("User ID:", adminUser._id);

  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
    process.exit(0);
  }
};

createAdmin(); 