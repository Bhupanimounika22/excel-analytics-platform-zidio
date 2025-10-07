import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BugReportPanel from '../components/BugReportPanel';
import ChartPanel from '../components/ChartPanel';
import ExcelUpload from '../components/ExcelUpload';
import FeedbackForm from '../components/FeedbackForm';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import UploadHistory from '../components/UploadHistory';
import UserAnalyticsPanel from '../components/UserAnalyticsPanel';
import '../styles/Dashboard.css';
import { uploadAPI } from '../utils/api';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('upload');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMoreCharts, setShowMoreCharts] = useState(false);
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalUploads: 0,
    totalCharts: 0,
    totalInsights: 0,
    recentActivity: []
  });
  const [parsedData, setParsedData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    const userObj = JSON.parse(userData);
    if (userObj.role === 'admin') {
      navigate('/admin');
      return;
    }

    setUser(userObj);
    fetchUserStats();
  }, [navigate]);

  useEffect(() => {
    if (activeTab === "history") {
      fetchUploadHistory();
    }
  }, [activeTab]);

  const fetchUserStats = async () => {
    try {
      // This would be implemented with actual API calls
      setStats({
        totalUploads: 12,
        totalCharts: 48,
        totalInsights: 24,
        recentActivity: [
          { type: 'upload', message: 'Sales Data Q4 2023 uploaded', time: '2 hours ago' },
          { type: 'chart', message: 'Revenue trend chart created', time: '1 day ago' },
          { type: 'insight', message: 'AI detected 15% growth in Q4', time: '2 days ago' }
        ]
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchUploadHistory = async () => {
    setLoading(true);
    try {
      const response = await uploadAPI.getUploads();
      setUploads(response.data);
    } catch (err) {
      console.error('Failed to fetch upload history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return (
          <>
            <ExcelUpload onUploadSuccess={fetchUploadHistory} onDataParsed={setParsedData} />
            {parsedData && parsedData.length > 1 && (
              <div className="chart-panel-wrapper">
                <h2>Visualize Your Data</h2>
                <ChartPanel data={parsedData} />
              </div>
            )}
          </>
        );
      case 'history':
        return <UploadHistory uploads={uploads} loading={loading} />;
      case 'analytics':
        return <UserAnalyticsPanel />;
      case 'feedback':
        return <FeedbackForm />;
      case 'bugs':
        return <BugReportPanel />;
      case 'profile':
        return <ProfileSection user={user} />;
      default:
        return <ExcelUpload onUploadSuccess={fetchUploadHistory} />;
    }
  };

  if (!user) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <Navbar 
        user={user} 
        onLogout={handleLogout}
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="dashboard-content">
        <Sidebar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="dashboard-main">
          <div className="dashboard-header">
            <h1>Welcome back, {user.name}!</h1>
            <p>Here's what's happening with your data analytics</p>
          </div>

          {activeTab === 'upload' && (
            <div className="dashboard-overview">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <h3>{stats.totalUploads}</h3>
                    <p>Files Uploaded</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📈</div>
                  <div className="stat-content">
                    <h3>{stats.totalCharts}</h3>
                    <p>Charts Created</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🤖</div>
                  <div className="stat-content">
                    <h3>{stats.totalInsights}</h3>
                    <p>AI Insights</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⚡</div>
                  <div className="stat-content">
                    <h3>99.9%</h3>
                    <p>Uptime</p>
                  </div>
                </div>
              </div>

              <div className="recent-activity">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  {stats.recentActivity.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-icon">
                        {activity.type === 'upload' && '📤'}
                        {activity.type === 'chart' && '📊'}
                        {activity.type === 'insight' && '💡'}
                      </div>
                      <div className="activity-content">
                        <p>{activity.message}</p>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="dashboard-content-area">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

// Profile Section Component
function ProfileSection({ user }) {
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    profession: user?.profession || '',
  });
  const [preferences, setPreferences] = useState({
    notifications: true,
    emailUpdates: true,
    theme: 'light',
    language: 'en',
  });
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [securityMsg, setSecurityMsg] = useState('');

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    // Implement profile update logic
    // ...
  };

  const handlePreferencesUpdate = async (e) => {
    e.preventDefault();
    // Implement preferences update logic
    // ...
  };

  const handleSecurityUpdate = async (e) => {
    e.preventDefault();
    setSecurityMsg('');
    if (security.newPassword !== security.confirmPassword) {
      setSecurityMsg('New passwords do not match.');
      return;
    }
    if (security.newPassword.length < 6) {
      setSecurityMsg('Password must be at least 6 characters.');
      return;
    }
    // Implement change password logic (API call)
    setSecurityMsg('Password changed successfully!');
  };

  return (
    <div className="profile-section">
      <div className="profile-header">
        <h2>Account Settings</h2>
        <p>Manage your profile, security, and preferences</p>
      </div>
      <div className="profile-tabs">
        <button className={tab === 'profile' ? 'active' : ''} onClick={() => setTab('profile')}>Profile</button>
        <button className={tab === 'security' ? 'active' : ''} onClick={() => setTab('security')}>Security</button>
        <button className={tab === 'preferences' ? 'active' : ''} onClick={() => setTab('preferences')}>Preferences</button>
      </div>
      <div className="profile-content">
        {tab === 'profile' && (
          <>
            <div className="profile-avatar">
              <img src="/assets/profile.png" alt="Profile" />
              <button className="change-avatar-btn">Change Photo</button>
            </div>
            <form className="profile-form" onSubmit={handleProfileUpdate}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Profession</label>
                <input
                  type="text"
                  value={profile.profession}
                  onChange={(e) => setProfile({...profile, profession: e.target.value})}
                  placeholder="e.g., Data Analyst, Student, Business Owner"
                />
              </div>
              <div className="profile-actions">
                <button type="submit" className="save-btn">Save Changes</button>
                <button type="button" className="cancel-btn">Cancel</button>
              </div>
            </form>
          </>
        )}
        {tab === 'security' && (
          <form className="profile-form" onSubmit={handleSecurityUpdate}>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={security.currentPassword}
                onChange={e => setSecurity({...security, currentPassword: e.target.value})}
                placeholder="Enter current password"
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={security.newPassword}
                onChange={e => setSecurity({...security, newPassword: e.target.value})}
                placeholder="Enter new password"
              />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={security.confirmPassword}
                onChange={e => setSecurity({...security, confirmPassword: e.target.value})}
                placeholder="Confirm new password"
              />
            </div>
            {securityMsg && <div className="error-message">{securityMsg}</div>}
            <div className="profile-actions">
              <button type="submit" className="save-btn">Change Password</button>
            </div>
          </form>
        )}
        {tab === 'preferences' && (
          <form className="profile-form" onSubmit={handlePreferencesUpdate}>
            <div className="preferences-section">
              <h3>Preferences</h3>
              <div className="preference-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={preferences.notifications}
                    onChange={e => setPreferences({...preferences, notifications: e.target.checked})}
                  />
                  <span>Enable push notifications</span>
                </label>
              </div>
              <div className="preference-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={preferences.emailUpdates}
                    onChange={e => setPreferences({...preferences, emailUpdates: e.target.checked})}
                  />
                  <span>Receive email updates</span>
                </label>
              </div>
              <div className="form-group">
                <label>Theme</label>
                <select
                  value={preferences.theme}
                  onChange={e => setPreferences({...preferences, theme: e.target.value})}
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              <div className="form-group">
                <label>Language</label>
                <select
                  value={preferences.language}
                  onChange={e => setPreferences({...preferences, language: e.target.value})}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
            <div className="profile-actions">
              <button type="submit" className="save-btn">Save Preferences</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
