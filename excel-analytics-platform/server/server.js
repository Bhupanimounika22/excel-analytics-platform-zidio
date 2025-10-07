import dotenv from 'dotenv';
dotenv.config(); // Load environment variables FIRST

import cors from 'cors';
import express from 'express';
import session from 'express-session';
import mongoose from 'mongoose';
import passport from 'passport';
import si from 'systeminformation';

import authRoutes from './routes/authRoutes.js';
import userRoutes from "./routes/userRoutes.js";

const app = express();

// CORS configuration for production
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? [process.env.FRONTEND_URL || 'https://your-app-name.vercel.app']
    : 'http://localhost:3000',
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-session-secret',
  resave: false,
  saveUninitialized: false,
}));
app.use(passport.initialize());
app.use(passport.session());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error("MongoDB connection failed", err));

// Load passport config AFTER environment variables and session setup
import('./passportConfig.js').then(() => {
  console.log('Passport config loaded successfully');
});

// Routes
app.use('/api/users', authRoutes);
app.use("/api/users", userRoutes);

// System health endpoint
app.get('/api/system/health', async (req, res) => {
  try {
    const cpu = await si.currentLoad();
    const mem = await si.mem();
    const diskArr = await si.fsSize();
    const disk = diskArr[0]; // first disk

    res.json({
      cpu: cpu.currentLoad.toFixed(1), // percent
      memory: ((mem.active / mem.total) * 100).toFixed(1), // percent
      disk: ((disk.used / disk.size) * 100).toFixed(1), // percent
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch system health', error: err.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});