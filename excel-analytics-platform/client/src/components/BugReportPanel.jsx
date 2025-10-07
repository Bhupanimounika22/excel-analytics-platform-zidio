import React, { useEffect, useState } from 'react';
import { adminAPI } from '../utils/api';

const BugReportPanel = () => {
  const [bugReports, setBugReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBugReports();
  }, []);

  const fetchBugReports = async () => {
    try {
      const response = await adminAPI.getBugReports();
      setBugReports(response.data);
    } catch (err) {
      setError('Failed to fetch bug reports');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading bug reports...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="bug-report-panel">
      <h3>Bug Reports & Feedback</h3>
      <div className="bug-reports-list">
        {bugReports.map(bug => (
          <div key={bug._id} className="bug-report-card">
            <div className="bug-header">
              <span className="bug-category">{bug.category}</span>
              <span className={`bug-status ${bug.status}`}>{bug.status}</span>
            </div>
            <div className="bug-user">From: {bug.user?.name || 'Unknown'}</div>
            <div className="bug-message">{bug.message}</div>
            <div className="bug-date">{new Date(bug.createdAt).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BugReportPanel; 