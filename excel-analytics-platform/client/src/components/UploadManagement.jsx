import React, { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';

const UploadManagement = () => {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUploads();
  }, []);

  const fetchUploads = async () => {
    try {
      const response = await adminAPI.getAllUploads();
      setUploads(response.data);
    } catch (err) {
      setError('Failed to fetch uploads');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading uploads...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="upload-management">
      <h3>Upload Management</h3>
      <table>
        <thead>
          <tr>
            <th>File Name</th>
            <th>User</th>
            <th>Upload Date</th>
            <th>Analysis</th>
          </tr>
        </thead>
        <tbody>
          {uploads.map(upload => (
            <tr key={upload._id}>
              <td>{upload.originalName}</td>
              <td>{upload.user?.name || 'Unknown'}</td>
              <td>{new Date(upload.uploadDate).toLocaleDateString()}</td>
              <td>{upload.analysisResult ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UploadManagement; 