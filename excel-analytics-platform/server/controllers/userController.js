import bcrypt from "bcryptjs";
import BugReport from '../models/BugReport.js';
import User from "../models/User.js";

// GET /api/users/profile
export const getProfile = async (req, res) => {
    try {
        const user = req.user;
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch profile" });
    }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.profession = req.body.profession || user.profession;

    if (req.file) {
      user.profilePic = `/uploads/${req.file.filename}`;
    }

    const updatedUser = await user.save();

    res.json({
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      profession: updatedUser.profession,
      profilePic: updatedUser.profilePic,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile" });
  }
};



export const changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  try {
    const user = await User.findById(req.user._id);
    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error("Password update failed:", err);
    res.status(500).json({ message: "Password update failed" });
  }
};

// Admin: List all users
export const listUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

// Admin: Delete user
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete user' });
  }
};

// Admin: Disable user (set disabled flag)
export const disableUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.disabled = true;
    await user.save();
    res.json({ message: 'User disabled' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to disable user' });
  }
};

// Admin: Enable user (unset disabled flag)
export const enableUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.disabled = false;
    await user.save();
    res.json({ message: 'User enabled' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to enable user' });
  }
};

// User: Submit bug report
export const submitBugReport = async (req, res) => {
  try {
    const { message, category } = req.body;
    const bug = await BugReport.create({
      user: req.user._id,
      message,
      category
    });
    res.status(201).json(bug);
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit bug report' });
  }
};

// Admin: List all bug reports
export const listBugReports = async (req, res) => {
  try {
    const bugs = await BugReport.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(bugs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bug reports' });
  }
};

// Admin: Basic usage analytics
export const getAnalytics = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const uploadCount = await (await import('../models/Upload.js')).default.countDocuments();
    const bugCount = await BugReport.countDocuments();
    res.json({ userCount, uploadCount, bugCount });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
};

// Generate or return AI summary for an upload (placeholder)
export const getAISummary = async (req, res) => {
  try {
    const uploadId = req.params.id;
    const upload = await (await import('../models/Upload.js')).default.findById(uploadId);
    if (!upload) return res.status(404).json({ message: 'Upload not found' });
    // Placeholder: return static summary
    const summary = upload.aiSummary || 'This is a placeholder AI summary for your uploaded file.';
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch AI summary' });
  }
};
