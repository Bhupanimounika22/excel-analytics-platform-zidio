import express from "express";
import multer from 'multer';
import path from 'path';
import {
  changePassword,
  deleteUser,
  disableUser,
  enableUser,
  getAISummary,
  getAnalytics,
  getProfile,
  listBugReports,
  listUsers,
  submitBugReport,
  updateProfile
} from "../controllers/userController.js";
import protect, { adminOnly } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js"; // ✅ important
import Upload from '../models/Upload.js';

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, upload.single("profilePic"), updateProfile); // ✅ handles image
router.put("/password", protect, changePassword);

// Configure multer for Excel files
const excelStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  },
});
const excelFileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || file.mimetype === 'application/vnd.ms-excel') {
    cb(null, true);
  } else {
    cb(new Error('Only Excel files are allowed'), false);
  }
};
const excelUpload = multer({ storage: excelStorage, fileFilter: excelFileFilter });

// Upload Excel file
router.post('/upload', protect, excelUpload.single('file'), async (req, res) => {
  try {
    const upload = await Upload.create({
      user: req.user._id,
      filePath: req.file.path,
      originalName: req.file.originalname
    });
    res.status(201).json(upload);
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
});

// User: Get AI summary for an upload (MUST come before /uploads)
router.get('/uploads/:id/ai-summary', protect, getAISummary);

// Get user's upload history
router.get('/uploads', protect, async (req, res) => {
  try {
    const uploads = await Upload.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(uploads);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch uploads' });
  }
});

// Admin: get all uploads
router.get('/admin/uploads', protect, adminOnly, async (req, res) => {
  try {
    const uploads = await Upload.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(uploads);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch all uploads' });
  }
});

// Admin: List all users
router.get('/admin/users', protect, adminOnly, listUsers);

// Admin: Delete user
router.delete('/admin/users/:id', protect, adminOnly, deleteUser);

// Admin: Disable user
router.put('/admin/users/:id/disable', protect, adminOnly, disableUser);

// Admin: Enable user
router.put('/admin/users/:id/enable', protect, adminOnly, enableUser);

// User: Submit bug report
router.post('/bug-report', protect, submitBugReport);

// Admin: List all bug reports
router.get('/admin/bug-reports', protect, adminOnly, listBugReports);

// Admin: Usage analytics
router.get('/admin/analytics', protect, adminOnly, getAnalytics);

export default router;
    