import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import AnalyticsPanel from '../components/AnalyticsPanel';
import BugReportPanel from '../components/BugReportPanel';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import UploadManagement from '../components/UploadManagement';
import UserManagement from '../components/UserManagement';
import '../styles/AdminDashboard.css';
import { adminAPI } from '../utils/api';

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    totalUploads: 0,
    totalCharts: 0,
    totalInsights: 0,
    activeUsers: 0,
    systemHealth: 'excellent',
    recentActivity: [],
    cpu: 0,
    memory: 0,
    disk: 0,
    bugCount: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [userChartData, setUserChartData] = useState([]);
  const [uploadChartData, setUploadChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    const userObj = JSON.parse(userData);
    console.log('User data:', userObj);
    console.log('User role:', userObj.role);
    console.log('Token exists:', !!token);
    
    if (userObj.role !== 'admin') {
      console.log('User is not admin, redirecting to dashboard');
      navigate('/dashboard');
      return;
    }

    setUser(userObj);
    
    // Initial data fetch
    const fetchInitialData = async () => {
      setIsLoading(true);
      try {
        await Promise.all([
          fetchAllStats(),
          fetchRecentActivity(),
          fetchUserUploadCharts()
        ]);
      } catch (error) {
        console.error('Error fetching initial data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchInitialData();

    // Dynamic updates: refresh stats every 10 seconds
    const interval = setInterval(() => {
      fetchAllStats();
      fetchRecentActivity();
      fetchUserUploadCharts();
    }, 10000);
    return () => clearInterval(interval);
  }, [navigate]);

  const fetchAllStats = async () => {
    try {
      console.log('Fetching analytics...');
      // Fetch analytics (users, uploads, bugs)
      const analyticsRes = await adminAPI.getAnalytics();
      console.log('Analytics response:', analyticsRes.data);
      
      console.log('Fetching system health...');
      // Fetch system health
      const healthRes = await adminAPI.getSystemHealth();
      console.log('Health response:', healthRes.data);
      
      setSystemStats(prev => ({
        ...prev,
        totalUsers: analyticsRes.data.userCount || 0,
        totalUploads: analyticsRes.data.uploadCount || 0,
        bugCount: analyticsRes.data.bugCount || 0,
        cpu: healthRes.data.cpu || 0,
        memory: healthRes.data.memory || 0,
        disk: healthRes.data.disk || 0,
      }));
    } catch (error) {
      console.error('Error fetching system stats:', error);
      console.error('Error details:', error.response?.data || error.message);
      // Set fallback values on error
      setSystemStats(prev => ({
        ...prev,
        totalUsers: 0,
        totalUploads: 0,
        bugCount: 0,
        cpu: 0,
        memory: 0,
        disk: 0,
      }));
    }
  };

  const fetchRecentActivity = async () => {
    try {
      console.log('Fetching recent activity...');
      const [usersRes, uploadsRes, bugsRes] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getAllUploads(),
        adminAPI.getBugReports(),
      ]);
      console.log('Recent activity data:', { users: usersRes.data.length, uploads: uploadsRes.data.length, bugs: bugsRes.data.length });
      
      const userEvents = usersRes.data.slice(-5).map(u => ({
        type: 'user',
        message: `New user registered: ${u.email}`,
        time: new Date(u.createdAt),
      }));
      const uploadEvents = uploadsRes.data.slice(-5).map(u => ({
        type: 'upload',
        message: `File uploaded: ${u.originalName}`,
        time: new Date(u.createdAt || u.uploadDate),
      }));
      const bugEvents = bugsRes.data.slice(-5).map(b => ({
        type: 'bug',
        message: `Bug reported: ${b.message.substring(0, 40)}${b.message.length > 40 ? '...' : ''}`,
        time: new Date(b.createdAt),
      }));
      // Combine and sort by time descending
      const allEvents = [...userEvents, ...uploadEvents, ...bugEvents]
        .sort((a, b) => b.time - a.time)
        .slice(0, 10)
        .map(e => ({ ...e, time: e.time.toLocaleString() }));
      setRecentActivity(allEvents);
    } catch (err) {
      console.error('Error fetching recent activity:', err);
      console.error('Error details:', err.response?.data || err.message);
      setRecentActivity([]);
    }
  };

  const fetchUserUploadCharts = async () => {
    try {
      console.log('Fetching chart data...');
      const [usersRes, uploadsRes] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getAllUploads(),
      ]);
      console.log('Chart data:', { users: usersRes.data.length, uploads: uploadsRes.data.length });
      
      // Aggregate by day for last 7 days
      const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d.toISOString().slice(0, 10);
      });
      const userCounts = days.map(day => ({
        date: day,
        count: usersRes.data.filter(u => u.createdAt && u.createdAt.slice(0, 10) === day).length
      }));
      const uploadCounts = days.map(day => ({
        date: day,
        count: uploadsRes.data.filter(u => (u.createdAt || u.uploadDate || '').slice(0, 10) === day).length
      }));
      setUserChartData(userCounts);
      setUploadChartData(uploadCounts);
    } catch (err) {
      console.error('Error fetching chart data:', err);
      console.error('Error details:', err.response?.data || err.message);
      setUserChartData([]);
      setUploadChartData([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <SystemOverview stats={systemStats} recentActivity={recentActivity} userChartData={userChartData} uploadChartData={uploadChartData} />;
      case 'users':
        return <UserManagement />;
      case 'uploads':
        return <UploadManagement />;
      case 'analytics':
        return <AnalyticsPanel />;
      case 'bugs':
        return <BugReportPanel />;
      case 'settings':
        return <SystemSettings />;
      default:
        return <SystemOverview stats={systemStats} recentActivity={recentActivity} userChartData={userChartData} uploadChartData={uploadChartData} />;
    }
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-dashboard-container">
      <Navbar 
        user={user} 
        onLogout={handleLogout}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        isAdmin={true}
      />
      
      <div className="admin-dashboard-content">
        <Sidebar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isAdmin={true}
        />
        
        <main className="admin-dashboard-main">
          <div className="admin-dashboard-header">
            <h1>Admin Dashboard</h1>
            <p>System overview and management controls</p>
          </div>

          <div className="admin-dashboard-content-area">
            {isLoading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading analytics data...</p>
              </div>
            ) : (
              renderContent()
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// System Overview Component
function SystemOverview({ stats, recentActivity, userChartData, uploadChartData }) {
  return (
    <div className="system-overview">
      <div className="overview-stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.totalUsers || 0}</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-chart">
            {userChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={userChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" hide />
                  <YAxis allowDecimals={false} hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" name="Users" stroke="#2563eb" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="no-data">No user data available</div>
            )}
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>{stats.totalUploads || 0}</h3>
            <p>Total Uploads</p>
          </div>
          <div className="stat-chart">
            {uploadChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={uploadChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" hide />
                  <YAxis allowDecimals={false} hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" name="Uploads" stroke="#10b981" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="no-data">No upload data available</div>
            )}
          </div>
        </div>
        <div className="stat-card info">
          <div className="stat-icon">🐛</div>
          <div className="stat-content">
            <h3>{stats.bugCount || 0}</h3>
            <p>Bug Reports</p>
          </div>
        </div>
      </div>

      <div className="overview-details">
        <div className="system-health">
          <h3>System Health</h3>
          <div className="health-indicator">
            <div className="health-metrics">
              <div className="metric">
                <span>CPU Usage</span>
                <span>{stats.cpu}%</span>
              </div>
              <div className="metric">
                <span>Memory Usage</span>
                <span>{stats.memory}%</span>
              </div>
              <div className="metric">
                <span>Disk Usage</span>
                <span>{stats.disk}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="recent-activity-section">
        <h3>Recent System Activity</h3>
        <div className="activity-timeline">
          {recentActivity.length === 0 && <div>No recent activity.</div>}
          {recentActivity.map((activity, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-icon">
                {activity.type === 'user' && '👤'}
                {activity.type === 'upload' && '📤'}
                {activity.type === 'bug' && '🐛'}
              </div>
              <div className="timeline-content">
                <p>{activity.message}</p>
                <span className="timeline-time">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// System Settings Component
function SystemSettings() {
  const [settings, setSettings] = useState({
    maintenanceMode: false,
    emailNotifications: true,
    autoBackup: true,
    maxFileSize: 10,
    allowedFileTypes: ['xlsx', 'xls', 'csv'],
    sessionTimeout: 30
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    // Implement settings save logic
    console.log('Settings saved:', settings);
  };

  return (
    <div className="system-settings">
      <div className="settings-header">
        <h2>System Settings</h2>
        <p>Configure system-wide settings and preferences</p>
      </div>

      <form className="settings-form" onSubmit={handleSaveSettings}>
        <div className="settings-section">
          <h3>General Settings</h3>
          
          <div className="setting-item">
            <label className="setting-label">
              <span>Maintenance Mode</span>
              <span className="setting-description">Temporarily disable user access for maintenance</span>
            </label>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.maintenanceMode}
                onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <label className="setting-label">
              <span>Email Notifications</span>
              <span className="setting-description">Send email notifications for system events</span>
            </label>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <label className="setting-label">
              <span>Auto Backup</span>
              <span className="setting-description">Automatically backup system data daily</span>
            </label>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={settings.autoBackup}
                onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>File Upload Settings</h3>
          
          <div className="setting-item">
            <label className="setting-label">
              <span>Maximum File Size (MB)</span>
              <span className="setting-description">Maximum allowed file size for uploads</span>
            </label>
            <input
              type="number"
              value={settings.maxFileSize}
              onChange={(e) => handleSettingChange('maxFileSize', parseInt(e.target.value))}
              min="1"
              max="100"
              className="setting-input"
            />
          </div>

          <div className="setting-item">
            <label className="setting-label">
              <span>Session Timeout (minutes)</span>
              <span className="setting-description">User session timeout duration</span>
            </label>
            <input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
              min="5"
              max="120"
              className="setting-input"
            />
          </div>
        </div>

        <div className="settings-actions">
          <button type="submit" className="save-settings-btn">Save Settings</button>
          <button type="button" className="reset-settings-btn">Reset to Default</button>
        </div>
      </form>
    </div>
  );
}

export default AdminDashboard; 