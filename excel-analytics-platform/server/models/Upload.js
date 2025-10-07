import mongoose from 'mongoose';

const uploadSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filePath: { type: String, required: true },
  originalName: { type: String, required: true },
  uploadDate: { type: Date, default: Date.now },
  analysisResult: { type: Object }, // e.g., chart data, summary
  aiSummary: { type: String },
}, { timestamps: true });

export default mongoose.model('Upload', uploadSchema); 