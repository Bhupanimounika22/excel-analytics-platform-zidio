import React, { useEffect, useState } from 'react';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';
import { adminAPI } from '../utils/api';

const AnalyticsPanel = () => {
  const [analytics, setAnalytics] = useState(null);
  const [userData, setUserData] = useState([]);
  const [uploadData, setUploadData] = useState([]);
  const [bugData, setBugData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAllAnalytics();
  }, []);

  const fetchAllAnalytics = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch all data in parallel
      const [analyticsRes, usersRes, uploadsRes, bugsRes] = await Promise.all([
        adminAPI.getAnalytics(),
        adminAPI.getUsers(),
        adminAPI.getAllUploads(),
        adminAPI.getBugReports()
      ]);

      setAnalytics(analyticsRes.data);
      
      // Process user data for charts
      const userChartData = processUserData(usersRes.data);
      setUserData(userChartData);
      
      // Process upload data for charts
      const uploadChartData = processUploadData(uploadsRes.data);
      setUploadData(uploadChartData);
      
      // Process bug data for charts
      const bugChartData = processBugData(bugsRes.data);
      setBugData(bugChartData);
      
    } catch (err) {
      console.error('Analytics fetch error:', err);
      setError('Failed to fetch analytics data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const processUserData = (users) => {
    // Group users by registration date (last 30 days)
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return d.toISOString().slice(0, 10);
    });

    const userCounts = days.map(day => ({
      date: day,
      users: users.filter(u => u.createdAt && u.createdAt.slice(0, 10) === day).length
    }));

    // User role distribution
    const roleData = users.reduce((acc, user) => {
      acc[user.role || 'user'] = (acc[user.role || 'user'] || 0) + 1;
      return acc;
    }, {});

    return {
      daily: userCounts,
      roles: Object.entries(roleData).map(([role, count]) => ({ role, count }))
    };
  };

  const processUploadData = (uploads) => {
    // Group uploads by date (last 30 days)
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return d.toISOString().slice(0, 10);
    });

    const uploadCounts = days.map(day => ({
      date: day,
      uploads: uploads.filter(u => (u.createdAt || u.uploadDate || '').slice(0, 10) === day).length
    }));

    // File type distribution
    const fileTypes = uploads.reduce((acc, upload) => {
      const ext = upload.originalName?.split('.').pop()?.toLowerCase() || 'unknown';
      acc[ext] = (acc[ext] || 0) + 1;
      return acc;
    }, {});

    return {
      daily: uploadCounts,
      fileTypes: Object.entries(fileTypes).map(([type, count]) => ({ type, count }))
    };
  };

  const processBugData = (bugs) => {
    // Group bugs by category
    const categoryData = bugs.reduce((acc, bug) => {
      acc[bug.category || 'General'] = (acc[bug.category || 'General'] || 0) + 1;
      return acc;
    }, {});

    // Bugs by date (last 30 days)
    const days = Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      return d.toISOString().slice(0, 10);
    });

    const bugCounts = days.map(day => ({
      date: day,
      bugs: bugs.filter(b => b.createdAt && b.createdAt.slice(0, 10) === day).length
    }));

    return {
      daily: bugCounts,
      categories: Object.entries(categoryData).map(([category, count]) => ({ category, count }))
    };
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="loading-spinner"></div>
        <p>Loading analytics data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="analytics-error">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading Analytics</h3>
        <p>{error}</p>
        <button onClick={fetchAllAnalytics} className="retry-btn">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="analytics-panel">
      <div className="analytics-header">
        <h2>System Analytics</h2>
        <p>Comprehensive overview of platform usage and performance</p>
      </div>

      {/* Summary Stats */}
      <div className="analytics-summary">
        <div className="summary-card">
          <div className="summary-icon">👥</div>
          <div className="summary-content">
            <h3>{analytics?.userCount || 0}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">📊</div>
          <div className="summary-content">
            <h3>{analytics?.uploadCount || 0}</h3>
            <p>Total Uploads</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">🐛</div>
          <div className="summary-content">
            <h3>{analytics?.bugCount || 0}</h3>
            <p>Bug Reports</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="analytics-charts">
        {/* User Analytics */}
        <div className="chart-section">
          <h3>User Analytics</h3>
          <div className="chart-grid">
            <div className="chart-card">
              <h4>User Registrations (Last 30 Days)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={userData.daily}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="users" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-card">
              <h4>User Role Distribution</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={userData.roles}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ role, percent }) => `${role} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {userData.roles.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Upload Analytics */}
        <div className="chart-section">
          <h3>Upload Analytics</h3>
          <div className="chart-grid">
            <div className="chart-card">
              <h4>File Uploads (Last 30 Days)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={uploadData.daily}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="uploads" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-card">
              <h4>File Type Distribution</h4>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={uploadData.fileTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {uploadData.fileTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bug Analytics */}
        <div className="chart-section">
          <h3>Bug Report Analytics</h3>
          <div className="chart-grid">
            <div className="chart-card">
              <h4>Bug Reports (Last 30 Days)</h4>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={bugData.daily}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="bugs" stroke="#ff7300" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-card">
              <h4>Bug Categories</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bugData.categories} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="category" type="category" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#ff7300" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel; 