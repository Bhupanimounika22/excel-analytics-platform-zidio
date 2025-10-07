import React, { useState } from 'react';
import { uploadAPI } from '../utils/api';

const UploadHistory = ({ uploads, loading }) => {
  const [selectedUpload, setSelectedUpload] = useState(null);
  const [aiSummary, setAiSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  const getAiSummary = async (uploadId) => {
    setLoadingSummary(true);
    try {
      const response = await uploadAPI.getAISummary(uploadId);
      setAiSummary(response.data.summary);
      setSelectedUpload(uploadId);
    } catch (err) {
      console.error('Failed to fetch AI summary:', err);
      setAiSummary('Failed to load AI summary');
    } finally {
      setLoadingSummary(false);
    }
  };

  if (loading) return <div>Loading upload history...</div>;

  return (
    <div className="upload-history">
      <h3>Upload History</h3>
      {uploads.length === 0 ? (
        <p>No uploads found. Upload your first Excel file to get started!</p>
      ) : (
        <div className="uploads-list">
          {uploads.map(upload => (
            <div key={upload._id} className="upload-card">
              <div className="upload-info">
                <h4>{upload.originalName}</h4>
                <p>Uploaded: {new Date(upload.uploadDate).toLocaleDateString()}</p>
                <p>Status: {upload.analysisResult ? 'Analyzed' : 'Pending Analysis'}</p>
              </div>
              <div className="upload-actions">
                <button 
                  onClick={() => getAiSummary(upload._id)}
                  disabled={loadingSummary && selectedUpload === upload._id}
                >
                  {loadingSummary && selectedUpload === upload._id ? 'Loading...' : 'View AI Summary'}
                </button>
              </div>
              {selectedUpload === upload._id && aiSummary && (
                <div className="ai-summary">
                  <h5>AI Summary:</h5>
                  <p>{aiSummary}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadHistory; 